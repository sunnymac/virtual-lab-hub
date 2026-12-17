from math import isqrt
n = int(input())
if n < 2:
    print('Not prime')
else:
    for d in range(2, isqrt(n) + 1):
        print(d, n % d)
        if n % d == 0:
            print('Not prime')
            break
    else:
        print('Prime')
