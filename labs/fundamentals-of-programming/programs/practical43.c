#include <stdio.h>
#include <ctype.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    for (int i=0;s[i]!='\0';i++) s[i]=(char)toupper((unsigned char)s[i]);
    printf("Uppercase = %s\n", s);
    return 0;
}
