#include <stdio.h>
#include <string.h>

int main(void) {
    char a[81],b[41];
    if (scanf("%40s%40s",a,b)!=2) return 1;
    strcat(a,b);
    printf("Combined = %s\n", a);
    return 0;
}
