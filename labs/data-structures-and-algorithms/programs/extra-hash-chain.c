/* Contact ID index using separate chaining. */
#include <stdio.h>
#include <stdlib.h>
#define M 7
typedef struct N{int key;struct N*next;}N;N*table[M];
int hash(int k){return (k%M+M)%M;}
int find(int k){for(N*p=table[hash(k)];p;p=p->next)if(p->key==k)return 1;return 0;}
int main(void){int op,k;puts("1 insert ID; 2 search ID; 3 display; 0 exit");while(scanf("%d",&op)==1&&op){if(op==1&&scanf("%d",&k)==1){if(find(k))continue;N*n=malloc(sizeof *n);if(!n)return 1;int h=hash(k);*n=(N){k,table[h]};table[h]=n;}else if(op==2&&scanf("%d",&k)==1)puts(find(k)?"Found":"Absent");else if(op==3){for(int i=0;i<M;i++){printf("%d: ",i);for(N*p=table[i];p;p=p->next)printf("%d -> ",p->key);puts("NULL");}}else break;}for(int i=0;i<M;i++)while(table[i]){N*n=table[i];table[i]=n->next;free(n);}return 0;}
