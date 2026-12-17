#include <stdio.h>
#define CAP 5
int main(void){int a[CAP],f=0,c=0,op,x;puts("1 join id; 2 serve; 3 next; 4 show; 0 exit");while(scanf("%d",&op)==1&&op){if(op==1){if(scanf("%d",&x)!=1)return 1;if(c==CAP)puts("Full");else{a[(f+c)%CAP]=x;c++;}}else if(op==2){if(!c)puts("Empty");else{printf("Served %d\n",a[f]);f=(f+1)%CAP;c--;}}else if(op==3){if(c)printf("Next %d\n",a[f]);else puts("Empty");}else if(op==4){for(int i=0;i<c;i++)printf("%d ",a[(f+i)%CAP]);puts("");}else return 1;}return 0;}
