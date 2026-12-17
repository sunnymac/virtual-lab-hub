#include <iostream>
class Shape {public:virtual double area()const=0;virtual ~Shape()=default;};
class Rectangle:public Shape {
    double w,h;
    public:Rectangle(double a,double b):w(a),h(b) {
    }
    double area()const override {
        return w*h;
    }
};
int main(){Rectangle r(4,5);Shape& s=r;std::cout<<s.area()<<'\n';}
