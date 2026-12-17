#include <iostream>
class Person { public: void identity(){std::cout<<"Person\n";} };
class Student:public Person { public: void study(){std::cout<<"Study\n";} };
class ResearchStudent:public Student { public: void research(){std::cout<<"Research\n";} };
int main(){Student s; s.identity(); ResearchStudent r; r.identity(); r.study(); r.research();}
