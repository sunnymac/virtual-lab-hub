#include <iostream>
int total(int price, int quantity=1, int shipping=20) { return price*quantity+shipping; }
int main() { std::cout << total(100) << '\n' << total(100,3) << '\n' << total(100,3,0) << '\n'; }
