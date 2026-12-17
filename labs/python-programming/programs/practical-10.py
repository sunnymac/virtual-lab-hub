def is_armstrong(n):
    if n < 0:
        return False
    digits = str(n)
    power = len(digits)
    powered = map(lambda d: int(d) ** power, digits)
    return sum(powered) == n

start, end = map(int, input().split())
result = [n for n in range(start, end + 1) if is_armstrong(n)]
print('Armstrong:', result)
