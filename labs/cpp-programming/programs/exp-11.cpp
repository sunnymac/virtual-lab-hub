#include <iostream>
#include <string>
class Student {
    std::string name; int roll; double marks;
public:
    Student(std::string n, int r, double m): name(n), roll(r), marks(m) {}
    void display() const { std::cout << name << ' ' << roll << ' ' << marks << '\n'; }
};
int main() { Student a("Riya",101,85), b("Raj",102,92); a.display(); b.display(); }
