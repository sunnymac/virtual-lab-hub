#include <stdio.h>
#include <string.h>

int main(void) {
    char a[41], b[41];
    if (scanf("%40s%40s", a, b) != 2) return 1;
    int result=strcmp(a,b);
    if (result==0) puts("Equal");
    else if (result<0) puts("First comes before second");
    else puts("First comes after second");
    return 0;
}
