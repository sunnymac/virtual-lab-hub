from functools import reduce
start, end = map(int, input().split())
def combine(a, b):
    result = a + b
    print(a, '+', b, '=', result)
    return result
print('Total:', reduce(combine, range(start, end + 1), 0))
