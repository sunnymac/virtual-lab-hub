a = list(map(int, input().split()))
target = int(input())
position = -1
for i, value in enumerate(a):
    if value == target:
        position = i
        break
print('Index:', position)
