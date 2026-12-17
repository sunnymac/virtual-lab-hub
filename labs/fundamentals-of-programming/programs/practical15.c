#include <stdio.h>

int main(void) {
    int month,days;
    if (scanf("%d", &month) != 1 || month < 1 || month > 12) return 1;
    switch (month) {
    case 2: days=28; break;
    case 4: case 6: case 9: case 11: days=30; break;
    default: days=31;
    }
    printf("Days = %d\n", days);
    return 0;
}
