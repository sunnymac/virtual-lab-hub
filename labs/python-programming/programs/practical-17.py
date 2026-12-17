class Student:
    school = 'KSV'

    def __init__(self, name, marks):
        self.name = name
        self.marks = marks

    def show(self):
        bonus = 5
        print(self.name, self.school, self.marks + bonus)

m1, m2 = map(int, input().split())
a = Student('Asha', m1)
b = Student('Ravi', m2)
a.show()
b.show()
Student.school = 'VSITR'
a.show()
b.show()
