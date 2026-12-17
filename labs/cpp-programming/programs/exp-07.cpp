#include <iostream>
class Box {
    int width;
public:
    Box(int w): width(w) {}
    friend void show(const Box& b);
};
void show(const Box& b) { std::cout << b.width << '\n'; }
int main() { Box b(12); show(b); }
