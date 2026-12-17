from ast import literal_eval
items = literal_eval(input())
checks = [not d for d in items]
print('Empty checks:', checks)
print('All empty:', all(checks))
