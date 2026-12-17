#include <iostream>
class Employee{public:virtual int pay()const=0;virtual ~Employee()=default;};
class Salaried:public Employee{public:int pay()const override{return 30000;}};
class Hourly:public Employee {
    int h,r;
    public:Hourly(int a,int b):h(a),r(b) {
    }
    int pay()const override {
        return h*r;
    }
};
int main() {
    Salaried s;
    Hourly h(80,200);
    Employee* e[]= {
        &s,&h
    };
    for(auto p:e)std::cout<<p->pay()<<'\n';
}
