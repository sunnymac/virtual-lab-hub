/* Circular playlist: append, insert by position, remove ID, traverse once. */
#include <stdio.h>
#include <stdlib.h>
typedef struct N{int id;struct N*next;}N;
N*tail=NULL;int len=0;
int insert(int id,int pos){if(pos<1||pos>len+1)return 0;N*n=malloc(sizeof *n);if(!n)return 0;n->id=id;if(!tail){n->next=n;tail=n;}else{N*p=tail;for(int i=1;i<pos;i++)p=p->next;n->next=p->next;p->next=n;if(pos==len+1)tail=n;}len++;return 1;}
int erase(int id){if(!tail)return 0;N*p=tail;for(int i=0;i<len;i++,p=p->next){N*n=p->next;if(n->id==id){if(n==p)tail=NULL;else{p->next=n->next;if(n==tail)tail=p;}free(n);len--;return 1;}}return 0;}
void show(void){if(!tail){puts("Empty");return;}N*p=tail->next;do{printf("%d -> ",p->id);p=p->next;}while(p!=tail->next);puts("HEAD");}
int main(void){int op,id,pos;puts("1 insert ID POS; 2 remove ID; 3 show; 0 exit");while(scanf("%d",&op)==1&&op){if(op==1&&scanf("%d%d",&id,&pos)==2)puts(insert(id,pos)?"Inserted":"Rejected");else if(op==2&&scanf("%d",&id)==1)puts(erase(id)?"Removed":"Absent");else if(op==3)show();else break;}while(tail)erase(tail->id);return 0;}
