#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
#define N 1000
void swap(int*a,int*b){int t=*a;*a=*b;*b=t;}
void bubble(int*a,int n){for(int i=n-1;i>0;i--){int changed=0;for(int j=0;j<i;j++)if(a[j]>a[j+1]){swap(a+j,a+j+1);changed=1;}if(!changed)break;}}
void selection(int*a,int n){for(int i=0;i<n-1;i++){int m=i;for(int j=i+1;j<n;j++)if(a[j]<a[m])m=j;if(m!=i)swap(a+i,a+m);}}
void insertion(int*a,int n){for(int i=1;i<n;i++){int k=a[i],j=i-1;while(j>=0&&a[j]>k){a[j+1]=a[j];j--;}a[j+1]=k;}}
void msort(int*a,int*t,int l,int r){if(l>=r)return;int m=l+(r-l)/2;msort(a,t,l,m);msort(a,t,m+1,r);int i=l,j=m+1,k=l;while(i<=m&&j<=r)t[k++]=a[i]<=a[j]?a[i++]:a[j++];while(i<=m)t[k++]=a[i++];while(j<=r)t[k++]=a[j++];for(i=l;i<=r;i++)a[i]=t[i];}
void merge(int*a,int n){int t[N];msort(a,t,0,n-1);}
void qs(int*a,int l,int r){if(l>=r)return;int p=a[r],i=l;for(int j=l;j<r;j++)if(a[j]<=p){swap(a+i,a+j);i++;}swap(a+i,a+r);qs(a,l,i-1);qs(a,i+1,r);}
void quick(int*a,int n){qs(a,0,n-1);}
int main(void){int src[N],a[N],small[]={9,2,5,1,8,4,3,7,6,0};int sizes[]={10,100,1000,1000,1000};void(*f[])(int*,int)={bubble,selection,insertion,merge,quick};const char*names[]={"Bubble","Selection","Insertion","Merge","Quick"};srand(42);puts("Dataset,Algorithm,Mean_ms");for(int d=0;d<5;d++){int n=sizes[d];for(int i=0;i<n;i++)src[i]=d==0?small[i]:d==1?1+rand()%1000:d==2?1+rand()%10000:d==3?i+1:n-i;if(d==3)for(int i=n-1;i>950;i--)swap(src+i,src+950+rand()%(i-949));for(int k=0;k<5;k++){double elapsed=0;for(int rep=0;rep<20;rep++){memcpy(a,src,n*sizeof *a);clock_t start=clock();f[k](a,n);elapsed+=(double)(clock()-start)*1000/CLOCKS_PER_SEC;for(int j=1;j<n;j++)if(a[j]<a[j-1])return 1;}printf("A%d,%s,%.6f\n",d+1,names[k],elapsed/20);}}return 0;}
