#include <stdio.h>
#include <ctype.h>

int main(void) {
    char ch;
    if (scanf(" %c", &ch)!=1) return 1;
    char upper = (char)toupper((unsigned char)ch);
    printf("Uppercase = %c\n", upper);
    return 0;
}
