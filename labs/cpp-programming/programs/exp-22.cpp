#include <iostream>
class Person {public:int id=101;};
class Student:virtual public Person {};
class Employee:virtual public Person {};
class Assistant:public Student,public Employee {};
int main(){Assistant a; a.id=202; std::cout<<a.Student::id<<' '<<a.Employee::id<<'\n';}
