#include <stdio.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    int i=0;
    while (s[i]!='\0') i++;
    printf("Length = %d\n", i);
    return 0;
}
