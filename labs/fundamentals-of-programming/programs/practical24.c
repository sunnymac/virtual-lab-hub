#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 20) return 1;
    unsigned long long f=1;
    for (int i=1;i<=n;i++) f*=i;
    printf("Factorial = %llu\n", f);
    return 0;
}
