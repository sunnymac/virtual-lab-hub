#include <stdio.h>
#define MAX 30
int g[MAX][MAX],seen[MAX],n;
void dfs(int u){seen[u]=1;printf("%d ",u);for(int v=0;v<n;v++)if(g[u][v]&&!seen[v])dfs(v);}
int main(void){int m,u,v,s;if(scanf("%d%d",&n,&m)!=2||n<1||n>MAX||m<0||m>MAX*MAX)return 1;for(int i=0;i<m;i++){if(scanf("%d%d",&u,&v)!=2||u<0||v<0||u>=n||v>=n)return 1;g[u][v]=g[v][u]=1;}if(scanf("%d",&s)!=1||s<0||s>=n)return 1;dfs(s);puts("");return 0;}
