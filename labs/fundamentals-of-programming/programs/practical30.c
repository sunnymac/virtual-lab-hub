#include <stdio.h>

int main(void) {
    int n, a[10];
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) return 1;
    for (int i=0; i<n; i++) if (scanf("%d", &a[i]) != 1 || a[i] < -10000 || a[i] > 10000) return 1;
    int min=a[0],max=a[0];
    for (int i=1;i<n;i++) {
        if (a[i]<min) min=a[i];
        if (a[i]>max) max=a[i];
    }
    printf("Maximum = %d\nMinimum = %d\n", max,min);
    return 0;
}
