from ast import literal_eval
words = literal_eval(input())
matched = [w for w in words if len(w) >= 2 and w[0] == w[-1]]
print(matched)
print(len(matched))
