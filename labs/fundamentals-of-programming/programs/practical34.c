#include <stdio.h>

int main(void) {
    int r,c,a[4][4];
    if (scanf("%d%d", &r,&c)!=2 || r<1 || r>4 || c<1 || c>4) return 1;
    for (int i=0;i<r;i++) for (int j=0;j<c;j++) if (scanf("%d", &a[i][j])!=1 || a[i][j]<-10000 || a[i][j]>10000) return 1;
    puts("Original:");
    for (int i=0;i<r;i++) { for (int j=0;j<c;j++) printf("%s%d",j?" ":"",a[i][j]); puts(""); }
    puts("Transpose:");
    for (int j=0;j<c;j++) { for (int i=0;i<r;i++) printf("%s%d",i?" ":"",a[i][j]); puts(""); }
    return 0;
}
