#include <iostream>
class Vehicle{public:virtual long long cost(int days)const=0;virtual ~Vehicle()=default;};
class Bike:public Vehicle{public:long long cost(int d)const override{return 300LL*d;}};
class Car:public Vehicle{public:long long cost(int d)const override{return 1000LL*d;}};
int main() {
    int d;
    std::cin>>d;
    if(d<=0)return 1;
    Bike b;
    Car c;
    Vehicle* v[]= {
        &b,&c
    };
    for(auto p:v)std::cout<<p->cost(d)<<'\n';
}
