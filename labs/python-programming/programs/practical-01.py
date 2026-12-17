marks = [int(x) for x in input().split()]
# Built-in functions work on the collection
average = sum(marks) / len(marks)
passed = [m for m in marks if m >= 40]
print('Average:', round(average, 2))
print('Highest:', max(marks))
print('Passed:', len(passed))
