#include <stdio.h>

struct Marks { int total; };
struct Student { char name[41]; int roll; struct Marks marks; };

int main(void) {
    int n;
    struct Student s[5];
    if (scanf("%d", &n) != 1 || n < 1 || n > 5) return 1;
    for (int i=0;i<n;i++) {
        if (scanf("%40s%d%d", s[i].name,&s[i].roll,&s[i].marks.total)!=3 || s[i].roll<1 || s[i].roll>10000 || s[i].marks.total<0 || s[i].marks.total>100) return 1;
    }
    int best=0;
    for (int i=1;i<n;i++) if (s[i].marks.total>s[best].marks.total) best=i;
    printf("Highest = %s %d %d\n", s[best].name,s[best].roll,s[best].marks.total);
    return 0;
}
