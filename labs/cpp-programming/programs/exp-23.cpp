#include <iostream>
class Shape {public:virtual void draw()const{std::cout<<"Shape\n";}virtual ~Shape()=default;};
class Circle:public Shape {public:void draw()const override{std::cout<<"Circle\n";}};
class Square:public Shape {public:void draw()const override{std::cout<<"Square\n";}};
int main(){Circle c;Square s;Shape* p=&c;p->draw();p=&s;p->draw();}
