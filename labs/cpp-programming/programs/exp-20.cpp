#include <iostream>
class Learner {public:void study(){std::cout<<"Study\n";}};
class Teacher {public:void teach(){std::cout<<"Teach\n";}};
class Assistant:public Learner,public Teacher {};
int main(){Assistant a; a.study(); a.teach();}
