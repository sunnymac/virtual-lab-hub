#include <iostream>
class Ticket {
    inline static int issued=0;
    int id;
public:
    Ticket(): id(++issued) {}
    int number() const { return id; }
    static int count() { return issued; }
};
int main() {
    Ticket a,b;
    std::cout << a.number() << ' ' << b.number() << '\n' << Ticket::count() << '\n';
}
