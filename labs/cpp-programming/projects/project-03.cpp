#include <iostream>
#include <fstream>
#include <string>
class Book {
    std::string title;
    bool issued=false;
    public:Book(std::string t):title(t) {
    }
    bool issue() {
        if(issued)return false;
        return issued=true;
    }
    void giveBack() {
        issued=false;
    }
    void save(std::ostream& o)const {
        o<<title<<' '<<issued<<'\n';
    }
};
int main() {
    Book b("C++");
    b.issue();
    {
        std::ofstream f("library.txt");
        if(!f)return 1;
        b.save(f);
    }
    std::ifstream f("library.txt");
    std::string line;
    while(std::getline(f,line))std::cout<<line<<'\n';
}
