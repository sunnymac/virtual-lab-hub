#include <stdio.h>
/* Input: mode (0 FIFO, 1 LRU), frame count, reference count, pages. */
int main(void) {
    int mode,n,m,page[8],stamp[8],used=0,faults=0;
    if(scanf("%d%d%d",&mode,&n,&m)!=3 || mode<0 || mode>1 ||
       n<1 || n>8 || m<1 || m>48) return 1;
    for(int i=0;i<m;i++) {
        int p,k=0;
        if(scanf("%d",&p)!=1 || p<0 || p>9999) return 1;
        while(k<used && page[k]!=p) k++;
        if(k==used) {
            faults++;
            if(used<n) used++;
            else {
                k=0;
                for(int j=1;j<n;j++) if(stamp[j]<stamp[k]) k=j;
            }
            page[k]=p;
            stamp[k]=i;
            printf("%d fault ",p);
        } else {
            if(mode==1) stamp[k]=i;
            printf("%d hit ",p);
        }
        for(int j=0;j<used;j++) printf("%d ",page[j]);
        puts("");
    }
    printf("Faults %d Hits %d\n",faults,m-faults);
    return 0;
}
