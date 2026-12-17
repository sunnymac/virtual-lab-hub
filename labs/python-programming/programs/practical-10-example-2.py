n = int(input())
if n < 0:
    print('Not Armstrong')
else:
    digits = str(n)
    powers = list(map(lambda d: int(d) ** len(digits), digits))
    print(powers)
    print(sum(powers) == n)
