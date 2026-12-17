#include <iostream>
class Payment{public:virtual void pay()const=0;virtual ~Payment()=default;};
class Cash:public Payment{public:void pay()const override{std::cout<<"Cash\n";}};
class Card:public Payment{public:void pay()const override{std::cout<<"Card\n";}};
int main(){Cash c;Card d;Payment* list[]={&c,&d};for(auto p:list)p->pay();}
