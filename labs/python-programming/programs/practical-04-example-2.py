nested = [1, [2, 3], [4, 5, 6]]
result = []
for item in nested:
    if isinstance(item, list):
        result.extend(item)
    else:
        result.append(item)
print(result)
