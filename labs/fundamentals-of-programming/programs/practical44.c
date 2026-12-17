#include <stdio.h>

void showParity(int x) {
    if (x%2==0) puts("Even");
    else puts("Odd");
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < -10000 || n > 10000) return 1;
    showParity(n);
    return 0;
}
