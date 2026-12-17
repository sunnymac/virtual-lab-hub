#include <stdio.h>

int main(void) {
    int a,b,c,d,e;
    if (scanf("%d%d%d%d%d", &a,&b,&c,&d,&e)!=5 || a<-10000 || a>10000 || b<-10000 || b>10000 || c<-10000 || c>10000 || d<-10000 || d>10000 || e<-10000 || e>10000) return 1;
    int sum = a+b+c+d+e;
    double average = sum/5.0;
    printf("Average = %.2f\n", average);
    return 0;
}
