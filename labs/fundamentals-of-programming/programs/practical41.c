#include <stdio.h>
#include <string.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    size_t n=strlen(s);
    for (size_t i=0;i<n/2;i++) {
        char temp=s[i]; s[i]=s[n-1-i]; s[n-1-i]=temp;
    }
    printf("Reverse = %s\n", s);
    return 0;
}
