#include <stdio.h>

int main(void) {
    int n, a[10];
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) return 1;
    for (int i=0; i<n; i++) if (scanf("%d", &a[i]) != 1 || a[i] < -10000 || a[i] > 10000) return 1;
    int even=0,odd=0;
    for (int i=0;i<n;i++) {
        if (a[i]%2==0) even++;
        else odd++;
    }
    printf("Even = %d\nOdd = %d\n", even,odd);
    return 0;
}
