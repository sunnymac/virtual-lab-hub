#include <stdio.h>

struct Student { char name[41]; int roll,marks; };

int main(void) {
    int n;
    struct Student s[5];
    if (scanf("%d", &n) != 1 || n < 1 || n > 5) return 1;
    for (int i=0;i<n;i++) if (scanf("%40s%d%d",s[i].name,&s[i].roll,&s[i].marks)!=3 || s[i].roll<1 || s[i].roll>10000 || s[i].marks<0 || s[i].marks>100) return 1;
    FILE *fp=fopen("students.txt","w");
    if (!fp) return 1;
    for (int i=0;i<n;i++) if (fprintf(fp,"%s %d %d\n",s[i].name,s[i].roll,s[i].marks)<0) { fclose(fp); return 1; }
    if (fclose(fp)==EOF) return 1;
    printf("Stored %d records\n",n);
    return 0;
}
