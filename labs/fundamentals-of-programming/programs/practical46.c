#include <stdio.h>

double averageN(int n) {
    int sum=0;
    for (int i=1;i<=n;i++) sum+=i;
    return (double)sum/n;
}

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 1 || n > 50) return 1;
    printf("Average = %.2f\n", averageN(n));
    return 0;
}
