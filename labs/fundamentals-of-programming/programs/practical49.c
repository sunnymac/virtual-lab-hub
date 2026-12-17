#include <stdio.h>

struct Employee { char name[41]; int salary; };
struct Employee getEmployee(void) {
    struct Employee e={"",-1};
    if (scanf("%40s%d", e.name,&e.salary)!=2 || e.salary<0 || e.salary>1000000) e.salary=-1;
    return e;
}
void showEmployee(struct Employee e) {
    printf("Employee = %s\nSalary = %d\n", e.name,e.salary);
}

int main(void) {
    struct Employee e=getEmployee();
    if (e.salary<0) return 1;
    showEmployee(e);
    return 0;
}
