#include <iostream>
int main() {
    int a, b;
    std::cin >> a >> b;
    if (b == 0) { std::cout << "Invalid divisor\n"; return 0; }
    const char grade = 'A';
    bool larger = a > b;
    std::cout << "Sum: " << a+b << "\nInteger: " << a/b
              << "\nDecimal: " << static_cast<double>(a)/b
              << "\nRemainder: " << a%b << "\nLarger: " << larger
              << "\nGrade: " << grade << '\n';
}
