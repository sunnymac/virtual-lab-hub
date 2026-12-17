#include <iostream>
class Cart {
    int amount;
    public:explicit Cart(int a):amount(a) {
    }
    Cart operator+(const Cart& c)const {
        return Cart(amount+c.amount);
    }
    int total()const {
        return amount;
    }
};
int main(){Cart a(250),b(350);std::cout<<(a+b).total()<<'\n';}
