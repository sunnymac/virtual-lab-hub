#include <stdio.h>
typedef struct { char name[60]; int age; double temperature; } Patient;
int input(Patient *p){ return scanf("%59s %d %lf",p->name,&p->age,&p->temperature)==3; }
void display(const Patient *p){ printf("%s %d %.1f C\n",p->name,p->age,p->temperature); }
void update(Patient *p,double t){p->temperature=t; if(t>=38.0) puts("Demo temperature alert");}
int main(void){Patient p; double t; if(!input(&p)||scanf("%lf",&t)!=1) return 1; display(&p); update(&p,t); display(&p); return 0;}
