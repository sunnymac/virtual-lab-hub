#include <stdio.h>
#include <ctype.h>

int main(void) {
    char ch;
    if (scanf(" %c", &ch)!=1) return 1;
    if (!isalpha((unsigned char)ch)) { puts("Not a letter"); return 0; }
    switch (tolower((unsigned char)ch)) {
    case 'a': case 'e': case 'i': case 'o': case 'u': puts("Vowel"); break;
    default: puts("Consonant");
    }
    return 0;
}
