#include <stdio.h>

void swapValue(int x,int y) { int temp=x; x=y; y=temp; (void)x; (void)y; }
void swapAddress(int *x,int *y) { int temp=*x; *x=*y; *y=temp; }

int main(void) {
    int a,b;
    if (scanf("%d%d", &a, &b) != 2 || a < -10000 || a > 10000 || b < -10000 || b > 10000) return 1;
    swapValue(a,b);
    printf("After value: %d %d\n", a,b);
    swapAddress(&a,&b);
    printf("After address: %d %d\n", a,b);
    return 0;
}
