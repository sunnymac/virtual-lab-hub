"""Assemble the Pages Linux guest without executing downloaded code. Run from repo root."""
import gzip
import hashlib
import io
import json
from pathlib import Path
import shutil
import subprocess
import sys
import tarfile

lab = Path('labs/operating-system')
guest = lab / 'guest'
out = lab / 'runtime'
cache = Path('.os-work')
cache.mkdir(exist_ok=True)
iso_name = 'alpine-virt-3.22.8-x86.iso'
bios_root = 'https://raw.githubusercontent.com/copy/v86/d7a5364d4c760cd9f758a3b5fe6654180f3c1e80/bios/'
manifest = json.loads((guest / 'provenance.json').read_text(encoding='utf-8'))
for path, digest in manifest['bundle_sha256'].items():
    if hashlib.sha256((lab / path).read_bytes()).hexdigest() != digest:
        raise ValueError('Unexpected runtime asset. Review the version and digest of ' + path)


def obtain(name, digest, *urls):
    path = cache / name
    for url in (None, *urls):
        if url:
            if subprocess.run(['curl.exe' if sys.platform == 'win32' else 'curl',
                               '-fsSL', '--retry', '2', '--max-time', '420', url, '-o', str(path)]).returncode:
                continue
        if path.is_file():
            with path.open('rb') as stream:
                if hashlib.file_digest(stream, 'sha512' if len(digest) == 128 else 'sha256').hexdigest() == digest:
                    return path
    raise ValueError('Missing or incorrect digest for ' + name)


def initramfs(apk):
    files = {}

    def add(path, body=b'', mode=0o100755):
        if '/' in path:
            parent = path.rsplit('/', 1)[0]
            if parent not in files:
                add(parent, mode=0o40755)
        files[path] = (body, mode)

    with tarfile.open(fileobj=io.BytesIO(apk), ignore_zeros=True) as archive:
        add('bin/busybox', archive.extractfile('bin/busybox').read())
        for name in archive.extractfile('etc/busybox-paths.d/busybox').read().decode().splitlines():
            if name != 'bin/busybox':
                add(name, b'/bin/busybox', 0o120777)
    with tarfile.open(guest / 'compiler.tar.gz') as archive:
        for member in archive:
            if member.issym():
                add(member.name, member.linkname.encode(), 0o120777)
            elif member.isfile():
                add(member.name, archive.extractfile(member).read(), member.mode | 0o100000)
    for name in ['dev', 'tmp', 'proc', 'sys', 'work', 'root', 'run']:
        add(name, mode=0o40755)
    add('usr/lib/i386-linux-gnu', b'/usr/lib', 0o120777)
    add('etc/passwd', b'root:x:0:0:root:/root:/bin/sh\nstudent:x:1000:1000:student:/work:/bin/sh\n')
    add('etc/group', b'root:x:0:\nstudent:x:1000:\n')
    for name in ('init', 'bridge'):
        add(name, (guest / name).read_text(encoding='utf-8').encode())
    add('TRAILER!!!', mode=0)
    # Linux newc archive with deterministic inode numbers, zero times and 4-byte padding.
    buf = bytearray()
    for i, (name, (data, mode)) in enumerate(files.items(), 1):
        key = name.encode() + b'\0'
        fields = (i, mode, 0, 0, 1, 0, len(data), 0, 0, 0, 0, len(key), 0)
        buf += b'070701' + b''.join(b'%08x' % x for x in fields) + key
        buf += bytes(-len(buf) % 4)
        buf += data
        buf += bytes(-len(buf) % 4)
    return gzip.compress(buf, mtime=0)


# The two byte ranges correspond to boot/vmlinuz-virt and apks/x86/busybox-1.37.0-r20.apk
# in this exact ISO. Verify the complete release before reading either range.
iso = obtain(iso_name, '6f47c45a324f636c0d35ddbe1c8f494b93f146e08cf574c5eb78e492df0d3f17',
             'https://dl-cdn.alpinelinux.org/alpine/v3.22/releases/x86/' + iso_name).read_bytes()
bios = obtain('seabios.bin', 'abbce549d75a0cfe9c2b920002c03a08ffa4de3a9cb76b8cd7704d29700b489b',
              bios_root + 'seabios.bin')
shutil.copyfile(bios, out / 'guest-bios.bin')
(out / 'guest-linux.bin').write_bytes(iso[43190272:43190272 + 7700992])
(out / 'guest-root.bin').write_bytes(initramfs(iso[1777664:1777664 + 509024]))
print('Guest ready', sum(f.stat().st_size for f in out.glob('guest-*')), 'bytes')

if '--sources' in sys.argv:
    sources = out / 'sources'
    sources.mkdir(exist_ok=True)
    shutil.copyfile(__file__, sources / 'os_runtime.py')
    for name, digest in json.loads((guest / 'sources.json').read_text(encoding='utf-8')).items():
        if (guest / name).exists():
            assert hashlib.sha512((guest / name).read_bytes()).hexdigest() == digest
            continue
        urls = ['https://distfiles.alpinelinux.org/distfiles/v3.22/' + name]
        if name.endswith('.xz'):
            urls.insert(0, 'https://cdn.kernel.org/pub/linux/kernel/v6.x/' + name.replace('.patch.xz', '.xz'))
        shutil.copyfile(obtain(name, digest, *urls), sources / name)
    print('Verified source package')
