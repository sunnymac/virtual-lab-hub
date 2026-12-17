#include <iostream>
class Animal {
    public: virtual void speak() const {
        std::cout << "Animal\n";
    }
    virtual ~Animal() = default;
};
class Dog : public Animal { public: void speak() const override { std::cout << "Bark\n"; } };
int main() { Dog d; Animal& a=d; a.speak(); }
