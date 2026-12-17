def merge_sort(a):
    if len(a) <= 1:
        return a
    mid = len(a)//2
    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            result.append(left[i]); i += 1
        else:
            result.append(right[j]); j += 1
    return result + left[i:] + right[j:]
a = list(map(int, input().split()))
print(merge_sort(a))
