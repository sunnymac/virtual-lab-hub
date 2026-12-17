#include <stdio.h>

int main(void) {
    int a,b,temp;
    if (scanf("%d%d", &a, &b) != 2 || a < -10000 || a > 10000 || b < -10000 || b > 10000) return 1;
    temp = a;
    a = b;
    b = temp;
    printf("a = %d, b = %d\n", a,b);
    return 0;
}
