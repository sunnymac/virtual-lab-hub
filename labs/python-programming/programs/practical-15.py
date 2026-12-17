from pathlib import Path
text = input().replace('\\n', '\n')
Path('sample.txt').write_text(text, encoding='utf-8')
with open('sample.txt', 'r', encoding='utf-8') as f:
    print('read():', repr(f.read()))
    f.seek(0)
    print('readline():', repr(f.readline()))
    print('Next line:', repr(f.readline()))
    f.seek(0)
    print('readlines():', f.readlines())
