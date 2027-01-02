#include <stdio.h>
/* Input: 0 first, 1 best, 2 worst; block count, request count, blocks, requests. */
int main(void) {
    int mode,n,m,freeSpace[16],used=0,total=0;
    if(scanf("%d%d%d",&mode,&n,&m)!=3 || mode<0 || mode>2 ||
       n<1 || n>16 || m<1 || m>24) return 1;
    for(int j=0;j<n;j++) {
        if(scanf("%d",&freeSpace[j])!=1 || freeSpace[j]<1 || freeSpace[j]>9999) return 1;
        total+=freeSpace[j];
    }
    for(int i=0;i<m;i++) {
        int size,choice=-1;
        if(scanf("%d",&size)!=1 || size<1 || size>9999) return 1;
        for(int j=0;j<n;j++) {
            if(freeSpace[j]<size) continue;
            if(choice<0 || (mode==1 && freeSpace[j]<freeSpace[choice]) ||
               (mode==2 && freeSpace[j]>freeSpace[choice])) choice=j;
        }
        if(choice<0) { printf("%d failed\n",size); continue; }
        freeSpace[choice]-=size;
        used+=size;
        printf("%d -> B%d, hole %d\n",size,choice+1,freeSpace[choice]);
    }
    printf("Used %d Free %d\n",used,total-used);
    return 0;
}
