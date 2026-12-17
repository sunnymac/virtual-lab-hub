#include <fstream>
#include <iostream>
int main(){
    int a[]={10,20,30};
    {
        std::ofstream f("numbers.bin",std::ios::binary);
        f.write(reinterpret_cast<const char*>(a),sizeof a);
    }
    std::fstream f("numbers.bin",std::ios::in|std::ios::out|std::ios::binary);
    int v=99; f.seekp(sizeof(int));f.write(reinterpret_cast<const char*>(&v),sizeof v);
    f.seekg(sizeof(int)); f.read(reinterpret_cast<char*>(&v),sizeof v);
    if(f)std::cout<<v<<'\n';
}
