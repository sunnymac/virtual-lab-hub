#include <stdio.h>

struct Student { char name[41]; int roll; char grade; };

int main(void) {
    struct Student s;
    if (scanf("%40s%d %c", s.name,&s.roll,&s.grade)!=3 || s.roll<1 || s.roll>10000) return 1;
    struct Student *p=&s;
    printf("Name = %s\nRoll = %d\nGrade = %c\n", s.name,s.roll,s.grade);
    printf("Through pointer: %s %d %c\n", p->name,p->roll,p->grade);
    return 0;
}
