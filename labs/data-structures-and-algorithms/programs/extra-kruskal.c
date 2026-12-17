/* Road network minimum spanning tree using disjoint sets. */
#include <stdio.h>
#include <stdlib.h>
#define N 50
#define M 500
typedef struct{int u,v,w;}Edge;
int parent[N];int root(int x){while(parent[x]!=x)x=parent[x];return x;}
int cmp(const void*a,const void*b){int x=((const Edge*)a)->w,y=((const Edge*)b)->w;return (x>y)-(x<y);}
int main(void){Edge e[M];int n,m,used=0;long long total=0;if(scanf("%d%d",&n,&m)!=2||n<1||n>N||m<0||m>M)return 1;for(int i=0;i<n;i++)parent[i]=i;for(int i=0;i<m;i++)if(scanf("%d%d%d",&e[i].u,&e[i].v,&e[i].w)!=3||e[i].u<0||e[i].v<0||e[i].u>=n||e[i].v>=n)return 1;qsort(e,m,sizeof *e,cmp);for(int i=0;i<m&&used<n-1;i++){int a=root(e[i].u),b=root(e[i].v);if(a!=b){parent[a]=b;used++;total+=e[i].w;printf("%d - %d: %d\n",e[i].u,e[i].v,e[i].w);}}printf("%s total: %lld\n",used==n-1?"MST":"Disconnected forest",total);return 0;}
