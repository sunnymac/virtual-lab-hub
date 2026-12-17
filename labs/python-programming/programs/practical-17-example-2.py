class Student:
    school = 'KSV'
a = Student()
b = Student()
a.school = 'VSITR'
print(a.school, b.school, Student.school)
