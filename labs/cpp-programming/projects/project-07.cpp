#include <iostream>
#include <stdexcept>
class ATM {
    int b=1000;
    public:void withdraw(int n) {
        if(n<=0||n>b)throw std::runtime_error("Invalid withdrawal");
        b-=n;
    }
    int get()const {
        return b;
    }
};
int main() {
    ATM a;
    int n;
    std::cin>>n;
    try {
        a.withdraw(n);
        std::cout<<a.get()<<'\n';
    }catch(const std::exception& e) {
        std::cout<<e.what()<<'\n';
    }
}
