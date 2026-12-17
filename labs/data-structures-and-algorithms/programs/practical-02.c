#include <stdio.h>
typedef struct { int id; char name[60]; double salary; } Employee;
double annualBonus(Employee e) { return e.salary*0.10; }
int main(void) {
    Employee e;
    if(scanf("%d %59s %lf", &e.id,e.name,&e.salary)!=3 || e.salary<0) return 1;
    printf("%s bonus: %.2f\n",e.name,annualBonus(e));
    return 0;
}
