a = [int(x) for x in input().split()]
left, right = 0, len(a) - 1
palindrome = True
while left < right:
    if a[left] != a[right]:
        palindrome = False
        break
    left += 1
    right -= 1
print('Palindrome:', palindrome)
