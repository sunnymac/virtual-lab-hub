#include <stdio.h>

int main(void) {
    FILE *fp=fopen("characters.txt","w");
    if (!fp) return 1;
    int ch;
    while ((ch=getchar())!=EOF) if (fputc(ch,fp)==EOF) { fclose(fp); return 1; }
    if (fclose(fp)==EOF) return 1;
    fp=fopen("characters.txt","r");
    if (!fp) return 1;
    while ((ch=fgetc(fp))!=EOF) putchar(ch);
    if (ferror(fp)) { fclose(fp); return 1; }
    fclose(fp);
    return 0;
}
