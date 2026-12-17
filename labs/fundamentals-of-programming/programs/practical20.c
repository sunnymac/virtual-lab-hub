#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 50) return 1;
    int i=1,sum=0;
    again:
    if (i>n) goto done;
    sum += i;
    i++;
    goto again;
    done:
    printf("Sum = %d\n", sum);
    return 0;
}
