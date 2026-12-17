#include <iostream>
class Bill {
    int units;
    public:Bill(int u):units(u) {
    }
    long long amount()const {
        return units<=100?3LL*units:300+5LL*(units-100);
    }
};
int main(){int n;std::cin>>n;if(n<0)std::cout<<"Invalid\n";else std::cout<<Bill(n).amount()<<'\n';}
