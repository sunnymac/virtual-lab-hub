#include <stdio.h>
#include <stdlib.h>
typedef struct N{int id;struct N*l,*r;}N;
N* ins(N*t,int x){if(!t){t=malloc(sizeof *t);if(!t)exit(1);*t=(N){x,NULL,NULL};}else if(x<t->id)t->l=ins(t->l,x);else if(x>t->id)t->r=ins(t->r,x);return t;}
int find(N*t,int x){while(t){if(x==t->id)return 1;t=x<t->id?t->l:t->r;}return 0;}
void release(N*t){if(t){release(t->l);release(t->r);free(t);}}
int main(void){N*t=NULL;int n,x;if(scanf("%d",&n)!=1||n<0||n>1000)return 1;for(int i=0;i<n;i++){if(scanf("%d",&x)!=1){release(t);return 1;}t=ins(t,x);}if(scanf("%d",&x)!=1){release(t);return 1;}puts(find(t,x)?"Found":"Not found");release(t);return 0;}
