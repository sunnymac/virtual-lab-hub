#include <stdio.h>

int main(void) {
    int n, a[10];
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) return 1;
    for (int i=0; i<n; i++) if (scanf("%d", &a[i]) != 1 || a[i] < -10000 || a[i] > 10000) return 1;
    for (int pass=0;pass<n-1;pass++) {
        for (int j=0;j<n-1-pass;j++) {
            if (a[j]>a[j+1]) {
                int temp=a[j]; a[j]=a[j+1]; a[j+1]=temp;
            }
        }
    }
    for (int i=0;i<n;i++) printf("%s%d", i?" ":"", a[i]);
    putchar('\n');
    return 0;
}
