#include <iostream>
int add(int a, int b) { return a+b; }
double add(double a, double b) { return a+b; }
int add(int a, int b, int c) { return a+b+c; }
int main() {
    std::cout << add(2,3) << '\n' << add(2.5,3.1) << '\n' << add(1,2,3) << '\n';
}
