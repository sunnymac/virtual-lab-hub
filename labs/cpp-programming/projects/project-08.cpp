#include <iostream>
#include <fstream>
#include <string>
struct Question{std::string prompt;char correct;bool check(char c)const{return c==correct;}};
int main() {
    Question q[]= {
        {
            "1+1? A:2 B:3",'A'
        }, {
            "2+2? A:3 B:4",'B'
        }
    };
    int score=0;
    for(auto& x:q) {
        char a;
        std::cout<<x.prompt<<'\n';
        if(std::cin>>a&&x.check(a))++score;
    }
    std::ofstream f("score.txt");
    f<<score;
    std::cout<<"Score: "<<score<<'\n';
}
