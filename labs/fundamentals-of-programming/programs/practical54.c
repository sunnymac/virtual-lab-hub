#include <stdio.h>

int main(void) {
    int n,x;
    if (scanf("%d", &n) != 1 || n < 1 || n > 10) return 1;
    FILE *fp=fopen("integers.txt","w");
    if (!fp) return 1;
    for (int i=0;i<n;i++) {
        if (scanf("%d",&x)!=1 || fprintf(fp,"%d\n",x)<0) { fclose(fp); return 1; }
    }
    if (fclose(fp)==EOF) return 1;
    fp=fopen("integers.txt","r");
    if (!fp) return 1;
    while (fscanf(fp,"%d",&x)==1) printf("%d\n",x);
    fclose(fp);
    return 0;
}
