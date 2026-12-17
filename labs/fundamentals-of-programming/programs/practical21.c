#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 999999) return 1;
    int rev=0;
    while (n>0) {
        int digit=n%10;
        rev=rev*10+digit;
        n/=10;
    }
    printf("Reverse = %d\n", rev);
    return 0;
}
