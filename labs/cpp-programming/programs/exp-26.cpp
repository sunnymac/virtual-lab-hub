#include <iostream>
int area(int side){return side*side;}
int area(int w,int h){return w*h;}
int main(){std::cout<<area(5)<<'\n'<<area(4,6)<<'\n';}
