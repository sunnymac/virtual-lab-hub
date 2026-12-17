class Student:
    def __init__(self, name):
        self.name = name
    @classmethod
    def from_text(cls, text):
        return cls(text.strip().title())
s = Student.from_text('  asha  ')
print(s.name)
