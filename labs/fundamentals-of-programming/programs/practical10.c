#include <stdio.h>

int main(void) {
    int a,b;
    if (scanf("%d%d", &a, &b) != 2 || a < -10000 || a > 10000 || b < -10000 || b > 10000) return 1;
    int max = a>b ? a : b;
    int min = a<b ? a : b;
    printf("Maximum = %d\nMinimum = %d\n", max,min);
    return 0;
}
