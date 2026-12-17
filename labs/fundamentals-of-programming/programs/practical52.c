#include <stdio.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    char *p=s;
    int count=0;
    while (*p!='\0') { count++; p++; }
    printf("Length = %d\n", count);
    return 0;
}
