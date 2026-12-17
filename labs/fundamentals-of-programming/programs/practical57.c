#include <stdio.h>

int main(void) {
    FILE *src=fopen("source.txt","rb");
    if (!src) return 1;
    FILE *dst=fopen("destination.txt","ab");
    if (!dst) { fclose(src); return 1; }
    int ch;
    while ((ch=fgetc(src))!=EOF) if (fputc(ch,dst)==EOF) { fclose(src); fclose(dst); return 1; }
    int failed=ferror(src);
    if (fclose(src)==EOF) failed=1;
    if (fclose(dst)==EOF) failed=1;
    if (failed) return 1;
    puts("Append complete");
    return 0;
}
