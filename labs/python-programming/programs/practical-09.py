from functools import reduce
start, end = map(int, input().split())
values = range(start, end + 1)
total = reduce(lambda a, b: a + b, values, 0)
print('Sum:', total)
