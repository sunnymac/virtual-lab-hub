#include <stdio.h>
#include <stdlib.h>
/* Input: mode (0 FCFS, 1 SSTF, 2 SCAN, 3 C-SCAN, 4 LOOK, 5 C-LOOK),
   minimum, maximum, head, direction (+1/-1), count, queue. */
int head,total;
void move(int target,const char *reason) {
    int distance=abs(target-head);
    printf("%s %d to %d: %d\n",reason,head,target,distance);
    total+=distance;
    head=target;
}
int main(void) {
    int mode,lo,hi,dir,n,a[32],served[32]={0};
    if(scanf("%d%d%d%d%d%d",&mode,&lo,&hi,&head,&dir,&n)!=6 ||
       mode<0 || mode>5 || lo<0 || hi<=lo || hi>9999 || head<lo || head>hi ||
       (dir!=1 && dir!=-1) || n<1 || n>32) return 1;
    for(int j=0;j<n;j++)
        if(scanf("%d",&a[j])!=1 || a[j]<lo || a[j]>hi) return 1;
    for(int left=n;left;) {
        int best=-1,far=-1;
        for(int j=0;j<n;j++) {
            if(served[j]) continue;
            if(far<0 || dir*(a[j]-a[far])<0) far=j;
            if(mode>=2 && dir*(a[j]-head)<0) continue;
            if(best<0 || (mode!=0 && abs(a[j]-head)<abs(a[best]-head))) best=j;
        }
        if(best>=0) {
            move(a[best],"Serve"); served[best]=1; left--;
        } else {
            if(mode<=3) move(dir>0?hi:lo,"Boundary");
            if(mode==3) move(dir>0?lo:hi,"Return");
            else if(mode==5) move(a[far],"Return");
            else dir=-dir;
        }
    }
    printf("Movement %d Average %.2f\n",total,(double)total/n);
    return 0;
}
