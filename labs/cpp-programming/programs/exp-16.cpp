#include <iostream>
class Counter {
    int n;
    public: Counter(int x):n(x) {
    }
    Counter& operator++() {
        ++n;
        return *this;
    }
    Counter& operator--() {
        --n;
        return *this;
    }
    int get()const {
        return n;
    }
};
int main(){Counter c(5); ++c; std::cout<<c.get()<<'\n'; --c; std::cout<<c.get()<<'\n';}
