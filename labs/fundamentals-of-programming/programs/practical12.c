#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < -10000 || n > 10000) return 1;
    if (n%2 == 0) printf("Even\n");
    else printf("Odd\n");
    return 0;
}
