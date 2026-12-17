#include <iostream>
#include <fstream>
#include <string>
struct Contact{std::string name,phone;void save(std::ostream& o)const{o<<name<<' '<<phone<<'\n';}};
int main() {
    {
        std::ofstream f("contacts.txt");
        Contact {
            "Riya","12345"
        }
        .save(f);
        Contact {
            "Raj","67890"
        }
        .save(f);
    }
    std::string key;
    std::cin>>key;
    std::ifstream f("contacts.txt");
    Contact c;
    bool found=false;
    while(f>>c.name>>c.phone)if(c.name==key) {
        std::cout<<c.phone<<'\n';
        found=true;
    }
    if(!found)std::cout<<"Not found\n";
}
