#include <iostream>
#include <stdexcept>
int main() {
    double a,b;
    std::cin>>a>>b;
    try {
        if(b==0)throw std::invalid_argument("Zero divisor");
        std::cout<<a/b<<'\n';
    }catch(const std::exception& e) {
        std::cout<<e.what()<<'\n';
    }
}
