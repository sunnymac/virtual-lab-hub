#include <iostream>
#include <stdexcept>
struct InvalidAge:std::runtime_error{using std::runtime_error::runtime_error;};
void validate(int age) {
    try {
        if(age<0)throw InvalidAge("Negative age");
        if(age>120)throw std::out_of_range("Age too high");
    }catch(const InvalidAge&) {
        std::cout<<"Forwarding\n";
        throw;
    }
}
int main() {
    int age;
    std::cin>>age;
    try {
        validate(age);
        std::cout<<"Valid\n";
    }catch(const InvalidAge& e) {
        std::cout<<e.what()<<'\n';
    }catch(const std::exception& e) {
        std::cout<<e.what()<<'\n';
    }
}
