#include <iostream>
#include <string>
class Item {
    std::string name;
    public: Item(std::string n):name(n) {
        std::cout<<"Create "<<name<<'\n';
    }
    ~Item() {
        std::cout<<"Destroy "<<name<<'\n';
    }
};
int main(){ Item a("A"); { Item b("B"); } std::cout<<"Outside block\n"; }
