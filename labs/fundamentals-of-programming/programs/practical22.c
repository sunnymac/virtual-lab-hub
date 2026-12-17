#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 999999) return 1;
    int copy=n,digits=0,sum=0;
    do { digits++; copy/=10; } while (copy>0);
    copy=n;
    do {
        int d=copy%10,p=1;
        for (int j=0;j<digits;j++) p*=d;
        sum+=p;
        copy/=10;
    } while (copy>0);
    puts(sum==n ? "Armstrong" : "Not Armstrong");
    return 0;
}
