/* Stable priority scheduling; lower priority number is served first. */
#include <stdio.h>
#define CAP 50
typedef struct{int id,p;}Case;
int main(void){Case q[CAP];int n=0,op,id,p;puts("1 enqueue id priority; 2 serve; 3 peek; 4 show; 0 quit");while(scanf("%d",&op)==1&&op){if(op==1){if(scanf("%d%d",&id,&p)!=2)return 1;if(n==CAP){puts("Full");continue;}int i=n++;while(i>0&&q[i-1].p>p){q[i]=q[i-1];i--;}q[i]=(Case){id,p};}else if(op==2||op==3){if(!n)puts("Empty");else{printf("ID %d priority %d\n",q[0].id,q[0].p);if(op==2){for(int i=1;i<n;i++)q[i-1]=q[i];n--;}}}else if(op==4){for(int i=0;i<n;i++)printf("%d:%d ",q[i].id,q[i].p);puts("");}else return 1;}return 0;}
