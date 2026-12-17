#include <stdio.h>
int linear(const int a[],int n,int key){for(int i=0;i<n;i++)if(a[i]==key)return i;return -1;}
int main(void){int a[100],n,key;if(scanf("%d",&n)!=1||n<1||n>100)return 1;for(int i=0;i<n;i++)if(scanf("%d",&a[i])!=1)return 1;if(scanf("%d",&key)!=1)return 1;int i=linear(a,n,key);if(i<0)puts("Not available");else printf("Shelf position: %d\n",i+1);return 0;}
