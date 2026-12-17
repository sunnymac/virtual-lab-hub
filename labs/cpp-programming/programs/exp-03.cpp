#include <iostream>
int main() {
    int n; std::cin >> n;
    bool prime = n > 1;
    for (int d = 2; prime && d <= n/d; ++d) {
        if (n % d == 0) { prime = false; break; }
    }
    std::cout << (prime ? "Prime" : "Not prime") << '\n';
}
