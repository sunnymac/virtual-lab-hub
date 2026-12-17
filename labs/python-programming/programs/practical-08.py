from math import isqrt

def is_prime(n):
    if n < 2:
        return False
    for d in range(2, isqrt(n) + 1):
        if n % d == 0:
            return False
    return True

start, end = map(int, input().split())
print('Primes:', list(filter(is_prime, range(start, end + 1))))
