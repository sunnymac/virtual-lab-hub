#include <stdio.h>

int main(void) {
    int a[5],sum=0;
    for (int i=0;i<5;i++) if (scanf("%d", &a[i])!=1 || a[i]<-10000 || a[i]>10000) return 1;
    for (int i=0;i<5;i++) sum+=a[i];
    printf("Sum = %d\nAverage = %.2f\n", sum,sum/5.0);
    return 0;
}
