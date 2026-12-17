values = tuple(map(int, input().split()))
targets = list(map(int, input().split()))
for target in targets:
    positions = [i for i, value in enumerate(values) if value == target]
    print(target, ':', positions)
