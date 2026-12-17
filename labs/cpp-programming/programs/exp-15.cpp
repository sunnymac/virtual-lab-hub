#include <iostream>
class Complex {
    int re, im;
    public: Complex(int r,int i):re(r),im(i) {
    }
    Complex operator+(const Complex& b) const {
        return Complex(re+b.re,im+b.im);
    }
    void show() const {
        std::cout<<re<<" + ("<<im<<")i\n";
    }
};
int main(){ Complex a(2,3),b(4,5); Complex c=a+b; c.show(); }
