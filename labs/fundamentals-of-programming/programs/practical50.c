#include <stdio.h>

int main(void) {
    int x,value;
    if (scanf("%d%d", &x,&value)!=2 || x<-10000 || x>10000 || value<-10000 || value>10000) return 1;
    int *p=&x;
    printf("Before: x = %d, *p = %d\n", x,*p);
    *p=value;
    printf("After: x = %d, *p = %d\n", x,*p);
    return 0;
}
