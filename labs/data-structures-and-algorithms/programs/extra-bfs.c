/* Social network: BFS discovery levels and parent links. */
#include <stdio.h>
#define N 30
int main(void){int g[N][N]={0},dist[N],parent[N],q[N],n,m,u,v,s,f=0,r=0;if(scanf("%d%d",&n,&m)!=2||n<1||n>N||m<0||m>N*N)return 1;for(int i=0;i<n;i++)dist[i]=parent[i]=-1;for(int i=0;i<m;i++){if(scanf("%d%d",&u,&v)!=2||u<0||v<0||u>=n||v>=n)return 1;g[u][v]=g[v][u]=1;}if(scanf("%d",&s)!=1||s<0||s>=n)return 1;dist[s]=0;q[r++]=s;while(f<r){u=q[f++];printf("Node %d: distance %d parent %d\n",u,dist[u],parent[u]);for(v=0;v<n;v++)if(g[u][v]&&dist[v]<0){dist[v]=dist[u]+1;parent[v]=u;q[r++]=v;}}return 0;}
