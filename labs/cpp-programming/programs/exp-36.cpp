#include <iostream>
#include <memory>
int main() {
    int* raw=new int(5);
    std::cout<<*raw<<'\n';
    delete raw;
    raw=nullptr;
    auto p=std::make_unique<int>(9);
    std::cout<<*p<<'\n';
}
