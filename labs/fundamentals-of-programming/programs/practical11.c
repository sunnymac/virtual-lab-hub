#include <stdio.h>

int main(void) {
    unsigned a,b;
    if (scanf("%u%u", &a,&b)!=2 || a>255 || b>255) return 1;
    printf("AND = %u\n", a&b);
    printf("OR = %u\n", a|b);
    printf("XOR = %u\n", a^b);
    printf("NOT a (8-bit) = %u\n", (~a)&255u);
    printf("Left shift = %u\n", (a<<1)&255u);
    printf("Right shift = %u\n", a>>1);
    return 0;
}
