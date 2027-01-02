# Operating System

A practical laboratory for [Virtual Lab Hub](https://github.com/sunnymac/virtual-lab-hub) by [Sanjay Makwana](https://github.com/sunnymac). Original lessons and code use the [MIT license](LICENSE). See the [dependency notices](../../THIRD_PARTY_NOTICES.md) before redistributing.

## Student workflow

Open [the directory](index.html). Select a practical, change a value and step through the model. The guide contains objectives, prerequisites, a worked example, error recovery and independent exercises. The Quiz grades all ten questions together. Use Next to review the answers. Viva is for oral practice. A visit or quiz score does not mark a practical complete. The shared progress and bookmark controls use the hub’s existing local record.

| Practical | Work |
|---|---|
| [1](practical-1.html) | Linux commands, files, permissions and pipelines |
| [2](practical-2.html) | Shell calculator, factorial, primality and sum |
| [3](practical-3.html) | Digits, statistics, palindromes and positional arguments |
| [4](practical-4.html) | Compare, translate, rename and concatenate |
| [5](practical-5.html) | Lines, word removal, file ends, counting and largest files |
| [6](practical-6.html) | Process creation, identifiers, exec and wait |
| [7](practical-7.html) | FCFS and non-preemptive SJF |
| [8](practical-8.html) | SRTF |
| [9](practical-9.html) | Round Robin and two priority policies |
| [10](practical-10.html) | First, Best and Worst Fit |
| [11](practical-11.html) | Address translation, FIFO and LRU |
| [12](practical-12.html) | Disk FCFS and SSTF |
| [13](practical-13.html) | SCAN and C-SCAN |
| [14](practical-14.html) | LOOK and C-LOOK, six-policy comparison |
| [15](practical-15.html) | Docker Simulation, architecture and a separate local procedure |

## [Linux workspace](practical-1.html#workspace)

1. Choose **Start Linux**. Wait for the prompt. Type `pwd`, `ls -la`, then `cat notes.txt`. The terminal is an interactive BusyBox ash session inside Linux. Use Up for previous commands, Tab for completion, Ctrl+C to interrupt and Escape to return to the controls.
2. Use **Refresh tree** after terminal changes. The tree reads the actual /work subtree. It shows permission strings, byte sizes and the current shell location. The preview models on the Simulation tab run independently. **Send sample files to Linux** replaces the matching files after confirmation. **Restart Linux** restores the original sample disk.
3. Edit the starter. Enter one argument per vertical-bar-separated field value, preserving spaces inside filenames. Type at the terminal by leaving Standard input empty. **Run** saves and invokes a shell script with sh. For direct execution try `chmod +x factorial.sh` and `./factorial.sh`. An explicit shell invocation works even without the execute bit.
4. For C use **Compile and Run**. **Compile** builds only. **Run** on C executes the last compiled binary. Changes require a fresh compile. For example, use `tcc -Wall ids.c -o ids` and `./ids` in /work. TinyCC is an i386 Linux compiler. GCC, Bash, manual pages, package installation and Docker Engine are outside this minimal guest.
5. Download an individual source file or export a JSON copy of visible text exercises. This export is for reading or extracting text, separate from dashboard progress. Supported editor paths are simple relative names inside /work. Limit files to 16 KiB UTF-8 text and use .c, .h, .sh, .txt, .md or .csv for uploads. The tree lists 64 regular files or directories up to three levels deep. Binary executables, symbolic links and unusual names are outside the text explorer. Use the prompt for those.

**Temporary storage.** The VM has 128 MiB RAM and no persistent disk. /work has an 8 MiB tmpfs, /tmp 4 MiB. Stop, restart, reload or navigating to another document can discard the whole session. Download work before leaving. Reset starter affects editor content. Simulation reset restores the first example and its default input. Quiz reset is independent. No terminal history, upload or edited source is saved to hub progress or sent to an execution service.

**Recovery.** Wait for the prompt before another run. Check pwd, use quotes around spaces, read the first compiler error and check that output filenames are unused. Use Interrupt for an input wait or loop. Stop terminates the entire worker even if the guest is unresponsive. Boot times out at 90 seconds. A missing guest file on localhost means the preparation step below is needed. Clipboard APIs need browser permission and a secure context such as localhost or HTTPS. On a low-memory phone, leave Linux off and use the interactive lessons. Terminal control keys are easiest with a hardware keyboard.

## Build and runtime

Use Python 3.11+, Node 22+ and curl from the repository root. A clean checkout requires the preparation command for Linux. GitHub Actions handles deployment assembly. No special COOP/COEP headers, service worker, account or server-side execution is needed.

```sh
python scripts/build.py
python scripts/os_runtime.py
python tests/validate.py
python scripts/preview.py
```

Open [localhost](http://127.0.0.1:8000/virtual-lab-hub/labs/operating-system/). For local verification install Playwright 1.56.0 with its Chromium build in a testing environment, then run the following.

```sh
python tests/browser.py
python tests/os_linux.py
python tests/os_browser.py
# Optional after installing Playwright Firefox
python tests/os_browser.py --firefox
python scripts/os_runtime.py --sources
```

The VM worker loads only when requested. A cold request for all terminal and VM assets is about 11.7 MB before transfer compression. All exercises use the same asset URLs and normal HTTP caching. A fresh document boots its own guest. Startup and JIT compilation require browser memory above guest RAM. Playwright Chromium and Firefox passed the editor, guest and lesson checks locally. WebKit, assistive devices and physical mobile hardware need release testing. See [capabilities and evidence](../../docs/OS-ACCEPTANCE.md).

The [v86 emulator](https://github.com/copy/v86) runs an Alpine x86 Linux kernel in WebAssembly. One serial port carries the terminal and a second carries bounded file operations inside the same guest. Both shells run as student, UID 1000. No virtual network adapter, host filesystem, host command execution API, 9p mount, authentication data, privileged socket or host clipboard bridge is configured. A worker is a resource and cancellation boundary. As with any emulator, the browser and emulator still need updates and trusted inputs. A busy guest can consume CPU and RAM. No isolation guarantee is made against browser defects.

### Rebuilding the guest

- The [assembler](../../scripts/os_runtime.py) verifies SHA-256 for the [Alpine 3.22.8 x86 virtual ISO](https://dl-cdn.alpinelinux.org/alpine/v3.22/releases/x86/alpine-virt-3.22.8-x86.iso.sha256) and the SeaBIOS image from v86 revision d7a5364d4c760cd9f758a3b5fe6654180f3c1e80. The ISO byte offsets are specific to that digest. The files are boot/vmlinuz-virt and apks/x86/busybox-1.37.0-r20.apk. A new ISO requires a fresh byte comparison, matching kernel sources and a new boot test.
- It builds a Linux newc initramfs from the BusyBox executable, applet list, [init](guest/init), [file bridge](guest/bridge) and [compiler bundle](guest/compiler.tar.gz). The /usr/lib/i386-linux-gnu symlink points at /usr/lib to resolve TinyCC startup objects. The VM can be rebuilt offline with the verified ISO and seabios.bin in .os-work. This directory is excluded from publication.
- [Provenance](guest/provenance.json) records exact APK hashes, Alpine aports revisions, npm integrity and vendored binary hashes. To refresh the compiler bundle use the matching main/musl and community/tcc recipes from [the build archive](guest/recipes.tar.gz) or the verified v3.22 x86 packages. Read APK members as concatenated gzip tar streams. Collect regular files and symbolic links under lib/ and usr/ in sorted package order, omitting usr/lib/libc.a. Retain symlink targets and mode bits, then create compiler.tar.gz. The included headers and objects use dynamic musl linking. Keep the unmodified [musl source](guest/musl-1.2.5.tar.gz), [TinyCC source](guest/tcc-f6385c05308f715bdd2c06336801193a21d69b50.tar.gz), [BusyBox source](guest/busybox-1.37.0.tar.bz2), [SeaBIOS source](guest/seabios.tar.gz), [configuration](guest/seabios.config) and licenses with the package.
- Release assembly verifies the [source hashes](guest/sources.json) from the Alpine recipes and adds the [Linux 6.12 source](runtime/sources/linux-6.12.tar.xz), [6.12.115 stable patch](runtime/sources/patch-6.12.115.patch.xz) and [assembly script](runtime/sources/os_runtime.py) alongside the guest. Use the linux-lts recipe with the x86 virt configuration and its included patches. Keep these large generated files out of Git. A development-only assembly lacks the release source directory. Never publish it by itself.
- Browser vendors are pinned in the provenance file. v86 uses build/libv86.mjs and build/v86.wasm. xterm.js and addon-fit use their lib browser bundles wrapped in a module-local CommonJS exports object and named ESM exports. This keeps terminal constructors out of window. Preserve [xterm.js](runtime/xterm-license.txt), [addon-fit](runtime/fit-license.txt) and [v86](runtime/v86-license.txt) notices. Verify updated artifacts before changing hashes.

Docker Simulation never connects to Docker. Practical 15 gives a downloadable Dockerfile and message plus a procedure for a local Linux or WSL2 system with a configured daemon. No real container claim is made.
