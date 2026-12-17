#include <stdio.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    char dest[41];
    int i=0;
    while (s[i]!='\0') { dest[i]=s[i]; i++; }
    dest[i]='\0';
    printf("Copy = %s\n", dest);
    return 0;
}
