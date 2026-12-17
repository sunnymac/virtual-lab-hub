#include <iostream>
class Point {
    int x;
public:
    Point(): x(0) {}
    Point(int a): x(a) {}
    Point(const Point& p): x(p.x) {}
    void show() const { std::cout << x << '\n'; }
};
int main() { Point a; Point b(7); Point c(b); a.show(); b.show(); c.show(); }
