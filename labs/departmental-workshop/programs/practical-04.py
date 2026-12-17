text = input("Enter names separated by commas: ")
names = [name.strip() for name in text.split(",") if name.strip()]
ordered = sorted(names, key=str.casefold)
print("Original:", names)
print("Attendance list:")
for number, name in enumerate(ordered, 1):
    print(number, name)
