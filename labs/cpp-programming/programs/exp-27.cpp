#include <iostream>
#include <fstream>
#include <string>
int main(){
    {std::ofstream out("notes.txt"); if(!out)return 1; out<<"Learning C++\n";}
    std::ifstream in("notes.txt"); if(!in)return 1;
    std::string line; while(std::getline(in,line))std::cout<<line<<'\n';
}
