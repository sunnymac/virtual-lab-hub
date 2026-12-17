#include <stdio.h>
#include <stdlib.h>
typedef struct Node {int roll; struct Node *next;} Node;
int search(Node *h,int x){int pos=1;for(;h;h=h->next,pos++)if(h->roll==x)return pos;return 0;}
int insert(Node **h,int x,int pos){if(pos<1||search(*h,x))return 0;Node **p=h;for(int i=1;i<pos;i++){if(!*p)return 0;p=&(*p)->next;}Node *n=malloc(sizeof *n);if(!n)return 0;n->roll=x;n->next=*p;*p=n;return 1;}
int erase(Node **h,int x){while(*h && (*h)->roll!=x)h=&(*h)->next;if(!*h)return 0;Node *old=*h;*h=old->next;free(old);return 1;}
void show(Node *h){for(;h;h=h->next)printf("%d -> ",h->roll);puts("NULL");}
int main(void){Node *h=NULL;int op,x,p;puts("1 insert roll position; 2 delete roll; 3 search roll; 4 display; 0 exit");while(scanf("%d",&op)==1&&op){if(op==1&&scanf("%d%d",&x,&p)==2)printf("%s\n",insert(&h,x,p)?"Inserted":"Rejected");else if(op==2&&scanf("%d",&x)==1)printf("%s\n",erase(&h,x)?"Deleted":"Not found");else if(op==3&&scanf("%d",&x)==1)printf("Position (0=absent): %d\n",search(h,x));else if(op==4)show(h);else break;}while(h)erase(&h,h->roll);return 0;}
