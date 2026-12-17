#include <stdio.h>

int main(void) {
    int n;
    if (scanf("%d", &n) != 1 || n < 0 || n > 10000) return 1;
    int prime=n>=2;
    for (int i=2; prime && i<=n/i; i++) {
        if (n%i==0) { prime=0; break; }
    }
    puts(prime ? "Prime" : "Not prime");
    return 0;
}
