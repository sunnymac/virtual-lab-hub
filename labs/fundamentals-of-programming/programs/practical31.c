#include <stdio.h>

int main(void) {
    int n, a[10];
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) return 1;
    for (int i=0; i<n; i++) if (scanf("%d", &a[i]) != 1 || a[i] < -10000 || a[i] > 10000) return 1;
    int pos=0,neg=0,zero=0;
    for (int i=0;i<n;i++) {
        if (a[i]>0) pos++;
        else if (a[i]<0) neg++;
        else zero++;
    }
    printf("Positive = %d\nNegative = %d\nZero = %d\n", pos,neg,zero);
    return 0;
}
