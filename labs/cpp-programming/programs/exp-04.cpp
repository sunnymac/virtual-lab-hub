#include <iostream>
void byValue(int x) { x += 5; }
void byReference(int& x) { x += 5; }
int main() {
    int n; std::cin >> n;
    byValue(n); std::cout << "Value: " << n << '\n';
    byReference(n); std::cout << "Reference: " << n << '\n';
}
