#include <iostream>
#include <array>
template<class T> class Stack {
    std::array<T,3> a{}; int n=0;
public:
    bool push(T v){if(n==3)return false;a[n++]=v;return true;}
    bool pop(T& v){if(n==0)return false;v=a[--n];return true;}
};
int main(){Stack<int> s; s.push(10);s.push(20);int x;while(s.pop(x))std::cout<<x<<'\n';}
