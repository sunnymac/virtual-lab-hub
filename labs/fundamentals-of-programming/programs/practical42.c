#include <stdio.h>
#include <string.h>

int main(void) {
    char s[41];
    if (scanf("%40s", s) != 1) return 1;
    size_t n=strlen(s);
    int palindrome=1;
    for (size_t i=0;i<n/2;i++) {
        if (s[i]!=s[n-1-i]) { palindrome=0; break; }
    }
    puts(palindrome ? "Palindrome" : "Not palindrome");
    return 0;
}
