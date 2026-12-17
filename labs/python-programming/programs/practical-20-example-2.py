a = sorted(map(int, input().split()))
target = int(input())
low, high = 0, len(a) - 1
position = -1
while low <= high:
    mid = (low + high) // 2
    if a[mid] == target:
        position = mid
        break
    if a[mid] < target:
        low = mid + 1
    else:
        high = mid - 1
print('Sorted:', a)
print('Index:', position)
