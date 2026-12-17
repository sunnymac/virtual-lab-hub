#include <iostream>
#include <string>
class Student {
    std::string name;
    double a,b,c;
    public:Student(std::string n,double x,double y,double z):name(n),a(x),b(y),c(z) {
    }
    double average()const {
        return(a+b+c)/3;
    }
    bool passed()const {
        return a>=40&&b>=40&&c>=40;
    }
    void report()const {
        std::cout<<name<<": "<<average()<<" "<<(passed()?"Pass":"Fail")<<'\n';
    }
};
int main() {
    std::string n;
    double a,b,c;
    if(std::cin>>n>>a>>b>>c&&a>=0&&a<=100&&b>=0&&b<=100&&c>=0&&c<=100)Student(n,a,b,c).report();
    else std::cout<<"Invalid marks\n";
}
