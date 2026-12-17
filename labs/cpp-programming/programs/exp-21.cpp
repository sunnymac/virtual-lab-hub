#include <iostream>
class Base {public:virtual void show()const{std::cout<<"Base\n";} virtual ~Base()=default;};
class Derived:public Base {public:void show()const override{std::cout<<"Derived\n";}};
int main(){Derived d; d.show(); d.Base::show(); Base& b=d; b.show();}
