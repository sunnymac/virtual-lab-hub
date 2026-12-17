#include <iostream>
int main(){int x=10,y=20;int* p=&x;int& r=x;*p=15;r+=2;p=&y;*p=25;std::cout<<x<<' '<<y<<'\n';}
