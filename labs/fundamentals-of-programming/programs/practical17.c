#include <stdio.h>

int main(void) {
    int a,b,c;
    if (scanf("%d%d%d", &a,&b,&c)!=3 || a<-10000 || a>10000 || b<-10000 || b>10000 || c<-10000 || c>10000) return 1;
    int max=a;
    if (b>max) max=b;
    if (c>max) max=c;
    printf("Maximum = %d\n", max);
    return 0;
}
