#include <stdio.h>
typedef struct { char title[80], author[80]; double price; } Book;
int main(void) {
    Book b[5]; int count=0;
    for(int i=0;i<5;i++) if(scanf("%79s %79s %lf",b[i].title,b[i].author,&b[i].price)!=3 || b[i].price<0) return 1;
    for(int i=0;i<5;i++) if(b[i].price>500) {
        printf("%s %s %.2f\n",b[i].title,b[i].author,b[i].price); count++;
    }
    if(!count) puts("No matching books");
    return 0;
}
