#include <stdio.h>
typedef struct N{const char *name;struct N*l,*r;}N;
void pre(N*t){if(t){printf("%s ",t->name);pre(t->l);pre(t->r);}}
void in(N*t){if(t){in(t->l);printf("%s ",t->name);in(t->r);}}
void post(N*t){if(t){post(t->l);post(t->r);printf("%s ",t->name);}}
int main(void){N recruit={"Recruit",NULL,NULL},hr={"HR",&recruit,NULL},it={"IT",NULL,NULL},ceo={"CEO",&hr,&it};printf("Pre: ");pre(&ceo);printf("\nIn: ");in(&ceo);printf("\nPost: ");post(&ceo);puts("");return 0;}
