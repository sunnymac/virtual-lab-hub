#include <stdio.h>
#include <string.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    size_t length=strlen(s);
    printf("Length = %zu\n", length);
    return 0;
}
