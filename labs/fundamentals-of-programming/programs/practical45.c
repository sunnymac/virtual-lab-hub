#include <stdio.h>

int sumN(int n) {
    int sum=0;
    for (int i=1;i<=n;i++) sum+=i;
    return sum;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 50) return 1;
    int result=sumN(n);
    printf("Sum = %d\n", result);
    return 0;
}
