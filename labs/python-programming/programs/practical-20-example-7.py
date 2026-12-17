def quick_sort(a):
    if len(a) <= 1:
        return a
    pivot = a[len(a)//2]
    left = [v for v in a if v < pivot]
    equal = [v for v in a if v == pivot]
    right = [v for v in a if v > pivot]
    return quick_sort(left) + equal + quick_sort(right)
a = list(map(int, input().split()))
print(quick_sort(a))
