#include <iostream>
class Centimetres {
    double v;
    public: explicit Centimetres(double x):v(x) {
    }
    double get()const {
        return v;
    }
};
class Metres {
    double v;
    public: explicit Metres(const Centimetres& c):v(c.get()/100.0) {
    }
    void show()const {
        std::cout<<v<<" m\n";
    }
};
int main(){Centimetres c(250); Metres m(c); m.show();}
