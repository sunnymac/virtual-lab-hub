#include <stdio.h>
#include <string.h>
int search(char a[][60],int n,const char *key){int l=0,h=n-1;while(l<=h){int m=l+(h-l)/2,c=strcmp(a[m],key);if(!c)return m;if(c<0)l=m+1;else h=m-1;}return -1;}
int main(void){char a[100][60],key[60];int n;if(scanf("%d",&n)!=1||n<1||n>100)return 1;for(int i=0;i<n;i++){if(scanf("%59s",a[i])!=1)return 1;if(i&&strcmp(a[i-1],a[i])>0){puts("List must be sorted");return 1;}}if(scanf("%59s",key)!=1)return 1;int i=search(a,n,key);if(i<0)puts("Guest not invited");else printf("Position: %d\n",i+1);return 0;}
