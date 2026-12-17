#include <iostream>
template<class T> T maximum(T a,T b){return a>b?a:b;}
int main(){std::cout<<maximum(4,7)<<'\n'<<maximum(2.5,1.2)<<'\n';}
