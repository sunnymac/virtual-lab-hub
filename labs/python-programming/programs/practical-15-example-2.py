from pathlib import Path
Path('sample.txt').write_text('Hello world!', encoding='utf-8')
with open('sample.txt', encoding='utf-8') as f:
    print(repr(f.read(5)))
    print(repr(f.read(5)))
    print(repr(f.read()))
