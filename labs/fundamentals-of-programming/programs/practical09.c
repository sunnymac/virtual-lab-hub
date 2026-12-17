#include <stdio.h>

int main(void) {
    int a,b;
    if (scanf("%d%d", &a, &b) != 2 || a < -10000 || a > 10000 || b < -10000 || b > 10000) return 1;
    a = a+b;
    b = a-b;
    a = a-b;
    printf("a = %d, b = %d\n", a,b);
    return 0;
}
