a = [int(x) for x in input().split()]
result = []
for value in a:
    if value not in result:
        result.append(value)
print('Unique:', result)
