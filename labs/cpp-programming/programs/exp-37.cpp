#include <iostream>
#include <vector>
#include <string>
int main() {
    std::vector<std::string> names {
        "Riya","Raj"
    };
    names.push_back("Amit");
    for(const auto& n:names)std::cout<<n<<'\n';
    std::cout<<"Count: "<<names.size()<<'\n';
}
