#include <stdio.h>
#include <string.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    char dest[41];
    strcpy(dest,s);
    printf("Copy = %s\n", dest);
    return 0;
}
