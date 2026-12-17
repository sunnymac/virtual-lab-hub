#include <stdio.h>

int main(void) {
    int years;
    if (scanf("%d", &years) != 1 || years < 0 || years > 10000) return 1;
    long long days = years*365LL;
    long long hours = days*24;
    long long minutes = hours*60;
    printf("Minutes = %lld\n", minutes);
    return 0;
}
