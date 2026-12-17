#include <iostream>
#include <array>
class Train {
    std::array<bool,3> used {
    };
    public:bool reserve(int n) {
        if(n<1||n>3||used[n-1])return false;
        return used[n-1]=true;
    }
    void show()const {
        for(bool b:used)std::cout<<(b?"Booked":"Free")<<' ';
        std::cout<<'\n';
    }
};
int main() {
    Train t;
    int a,b;
    std::cin>>a>>b;
    std::cout<<(t.reserve(a)?"OK":"Rejected")<<'\n'<<(t.reserve(b)?"OK":"Rejected")<<'\n';
    t.show();
}
