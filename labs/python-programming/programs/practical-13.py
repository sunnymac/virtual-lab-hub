from ast import literal_eval
data = literal_eval(input())
key = input()
if key in data:
    removed = data.pop(key)
    print('Removed:', removed)
else:
    print('Key not found')
print('Updated:', data)
