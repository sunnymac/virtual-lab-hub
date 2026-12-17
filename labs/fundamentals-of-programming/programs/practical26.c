#include <stdio.h>

int main(void) {
    int type,n;
    if (scanf("%d%d", &type,&n)!=2 || type<1 || type>3 || n<1 || n>10) return 1;
    for (int i=1;i<=n;i++) {
        int count=type==1 ? i : type==2 ? n-i+1 : n;
        for (int j=1;j<=count;j++) putchar('*');
        putchar('\n');
    }
    return 0;
}
