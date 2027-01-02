#include <stdio.h>
#include <string.h>
/* mode: 0 FCFS, 1 SJF, 2 SRTF, 3 RR, 4 priority, 5 preemptive priority.
   Input: mode, count, quantum, then ID arrival burst priority per job. */
typedef struct { char id[9]; int a, b, priority, left, start, end; } Job;
Job jobs[10];
int mode;
int key(int i) {
    if (mode == 1 || mode == 2) return jobs[i].left;
    if (mode >= 4) return jobs[i].priority;
    return jobs[i].a;
}
int before(int i, int j) {
    if (key(i) != key(j)) return key(i) < key(j);
    if (jobs[i].a != jobs[j].a) return jobs[i].a < jobs[j].a;
    return i < j;
}
int main(void) {
    int n, q, ready[10], len = 0, current = -1, slice = 0, done = 0;
    if (scanf("%d%d%d",&mode,&n,&q)!=3 || mode<0 || mode>5 ||
        n<1 || n>10 || q<1 || q>100) return 1;
    for (int i=0;i<n;i++) {
        Job *p=&jobs[i];
        if (scanf("%8s%d%d%d",p->id,&p->a,&p->b,&p->priority)!=4 ||
            p->b<1 || p->b>60 || p->a<0 || p->a>100 ||
            p->priority<0 || p->priority>99) return 1;
        for(int j=0;j<i;j++) if(!strcmp(jobs[j].id,p->id)) return 1;
        p->left=p->b;
        p->start=-1;
    }
    for (int t=0;done<n;t++) {
        for(int i=0;i<n;i++) if(jobs[i].a==t) ready[len++]=i;
        /* Boundary arrivals join before a time-expired process. */
        if (current>=0 && (mode==2 || mode==5 || (mode==3 && slice==q))) {
            ready[len++]=current;
            current=-1;
        }
        if(current<0 && len) {
            int best=0;
            if(mode!=3)
                for(int j=1;j<len;j++) if(before(ready[j],ready[best])) best=j;
            current=ready[best];
            len--;
            for(int j=best;j<len;j++) ready[j]=ready[j+1];
            slice=0;
        }
        if(current<0) { printf("Idle "); continue; }
        Job *p=&jobs[current];
        printf("%s ",p->id);
        if(p->start<0) p->start=t;
        slice++;
        if(--p->left==0) { p->end=t+1; done++; current=-1; }
    }
    puts("\nID CT TAT WT RT");
    int w=0,ta=0,r=0;
    for(int i=0;i<n;i++) {
        Job p=jobs[i];
        int turn=p.end-p.a;
        printf("%s %d %d %d %d\n",p.id,p.end,turn,turn-p.b,p.start-p.a);
        w+=turn-p.b; ta+=turn; r+=p.start-p.a;
    }
    printf("Mean WT TAT RT %.2f %.2f %.2f\n",(double)w/n,(double)ta/n,(double)r/n);
    return 0;
}
