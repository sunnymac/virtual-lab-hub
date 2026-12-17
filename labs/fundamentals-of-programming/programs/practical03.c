#include <stdio.h>

int main(void) {
    int r,l,w,s;
    const double PI = 3.141592653589793;
    if (scanf("%d%d%d%d", &r,&l,&w,&s)!=4 || r<0 || l<0 || w<0 || s<0 || r>100 || l>100 || w>100 || s>100) return 1;
    printf("Circle = %.2f\n", PI*r*r);
    printf("Rectangle = %d\n", l*w);
    printf("Square = %d\n", s*s);
    return 0;
}
