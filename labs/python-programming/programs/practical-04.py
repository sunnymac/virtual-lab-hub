from ast import literal_eval

def flatten(items):
    result = []
    for item in items:
        if isinstance(item, list):
            result.extend(flatten(item))
        else:
            result.append(item)
    return result

nested = literal_eval(input())
print(flatten(nested))
