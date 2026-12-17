#include <fstream>
#include <iostream>
#include <string>
int main(){
    {std::ofstream f("log.txt");f<<"First\n";}
    {std::ofstream f("log.txt",std::ios::app);f<<"Second\n";}
    {std::ofstream f("byte.dat",std::ios::binary);char c='A';f.write(&c,1);}
    std::ifstream f("log.txt");std::string s;while(std::getline(f,s))std::cout<<s<<'\n';
}
