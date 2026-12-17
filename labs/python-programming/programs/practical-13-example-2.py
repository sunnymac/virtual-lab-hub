d = {'a': 1, 'b': 2}
if 'a' in d:
    del d['a']
print(d.pop('missing', 'Not found'))
print(d)
