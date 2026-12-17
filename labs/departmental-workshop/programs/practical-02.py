rolls = [int(x) for x in input("Roll numbers: ").split()]
odd = []
even = []
for roll in rolls:
    if roll <= 0:
        raise ValueError("Roll numbers must be positive")
    if roll % 2 == 0:
        even.append(roll)
    else:
        odd.append(roll)
print("Odd:", odd)
print("Even:", even)
