#include <fstream>
#include <iostream>
#include <type_traits>
struct Record { int roll; int marks; };
static_assert(std::is_trivially_copyable_v<Record>);
int main(){
    Record r{101,85}, copy{};
    {
        std::ofstream f("record.bin",std::ios::binary);
        if(!f.write(reinterpret_cast<const char*>(&r),sizeof r))return 1;
    }
    std::ifstream f("record.bin",std::ios::binary);
    if(f.read(reinterpret_cast<char*>(&copy),sizeof copy))std::cout<<copy.roll<<' '<<copy.marks<<'\n';
}
