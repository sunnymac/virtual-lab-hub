#include <iostream>
inline int square(int x) { return x*x; }
int main() {
    int n; std::cin >> n;
    std::cout << square(n) << '\n';
}
