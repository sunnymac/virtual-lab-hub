#include <iostream>
#include <fstream>
#include <vector>
template<class T>class Inventory {
    std::vector<T> v;
    public:void add(T x) {
        v.push_back(x);
    }
    void save(std::ostream& o)const {
        for(const auto& x:v)o<<x<<'\n';
    }
};
int main() {
    Inventory<int> i;
    i.add(10);
    i.add(25);
    {
        std::ofstream f("stock.txt");
        i.save(f);
    }
    std::ifstream f("stock.txt");
    int n;
    while(f>>n)std::cout<<n<<'\n';
}
