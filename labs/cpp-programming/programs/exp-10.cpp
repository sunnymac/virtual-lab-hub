#include <iostream>
namespace A { int score=10; }
namespace B { int score=20; }
int score=30;
int main() {
    int score=40;
    std::cout << A::score << ' ' << B::score << ' ' << ::score << ' ' << score << '\n';
}
