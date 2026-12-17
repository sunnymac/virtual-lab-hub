#include <stdio.h>
#define CAP 5
int a[CAP],top=-1;
int main(void){int op,x,p;puts("1 push id; 2 pop; 3 inspect pos; 4 replace pos id; 5 show; 0 exit");while(scanf("%d",&op)==1&&op){switch(op){case 1:if(scanf("%d",&x)!=1)return 1;if(top==CAP-1)puts("Overflow");else a[++top]=x;break;case 2:if(top<0)puts("Underflow");else printf("Served %d\n",a[top--]);break;case 3:if(scanf("%d",&p)!=1)return 1;if(p<1||p>top+1)puts("Invalid position");else printf("Cup %d\n",a[top-p+1]);break;case 4:if(scanf("%d%d",&p,&x)!=2)return 1;if(p<1||p>top+1)puts("Invalid position");else a[top-p+1]=x;break;case 5:for(int i=top;i>=0;i--)printf("%d ",a[i]);puts("");break;default:return 1;}}return 0;}
