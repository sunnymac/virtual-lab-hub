#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 999999) return 1;
    int copy=n,rev=0;
    while (copy>0) {
        rev=rev*10+copy%10;
        copy/=10;
    }
    puts(n==rev ? "Palindrome" : "Not palindrome");
    return 0;
}
