class Student:
    pass_mark = 40

    def __init__(self, marks):
        self.marks = marks

    def passed(self):
        return self.marks >= self.pass_mark

    @classmethod
    def set_pass_mark(cls, value):
        cls.pass_mark = value

    @staticmethod
    def valid_marks(value):
        return 0 <= value <= 100

marks, threshold = map(int, input().split())
s = Student(marks)
print('Valid:', Student.valid_marks(marks))
print('Passed before:', s.passed())
Student.set_pass_mark(threshold)
print('Passed after:', s.passed())
