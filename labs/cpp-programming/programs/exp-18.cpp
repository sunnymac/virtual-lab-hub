#include <iostream>
class Score {
    int value;
    public: explicit Score(int v):value(v) {
    }
    explicit operator int()const {
        return value;
    }
};
int main(){Score s(85); int n=static_cast<int>(s); std::cout<<n<<'\n';}
