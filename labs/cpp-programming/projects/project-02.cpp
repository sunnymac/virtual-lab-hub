#include <iostream>
class Account {
    int balance=1000;
    public:bool deposit(int n) {
        if(n<=0||n>1000000)return false;
        balance+=n;
        return true;
    }
    bool withdraw(int n) {
        if(n<=0||n>balance)return false;
        balance-=n;
        return true;
    }
    int get()const {
        return balance;
    }
};
int main() {
    Account a;
    int d,w;
    std::cin>>d>>w;
    std::cout<<(a.deposit(d)?"Deposited":"Rejected")<<'\n'<<(a.withdraw(w)?"Withdrawn":"Rejected")<<'\n'<<a.get()<<'\n';
}
