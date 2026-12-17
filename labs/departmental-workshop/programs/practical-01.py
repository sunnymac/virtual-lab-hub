marks = []
for i in range(5):
    value = float(input(f"Subject {i + 1} marks: "))
    if not 0 <= value <= 100:
        raise ValueError("Marks must be between 0 and 100")
    marks.append(value)

total = sum(marks)
percent = total / 500 * 100
if percent >= 90:
    grade = "A+"
elif percent >= 80:
    grade = "A"
elif percent >= 70:
    grade = "B"
elif percent >= 60:
    grade = "C"
elif percent >= 50:
    grade = "D"
elif percent >= 35:
    grade = "E"
else:
    grade = "F"
print(f"Total: {total:g}/500")
print(f"Percentage: {percent:.2f}%")
print("Grade:", grade)
