#include <stdio.h>

int main(void) {
    int a,b;
    if (scanf("%d%d", &a, &b) != 2 || a < -10000 || a > 10000 || b < -10000 || b > 10000) return 1;
    printf("Sum = %d\n", a+b);
    printf("Difference = %d\n", a-b);
    printf("Product = %d\n", a*b);
    if (b != 0) {
        printf("Quotient = %d\n", a/b);
        printf("Remainder = %d\n", a%b);
    } else printf("Division undefined\n");
    return 0;
}
