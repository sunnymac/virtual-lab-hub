#include <stdio.h>
int findTopper(const int marks[], int n) {
    int max = marks[0];
    for (int i=1; i<n; i++) if (marks[i]>max) max=marks[i];
    return max;
}
int main(void) {
    int marks[10];
    for(int i=0;i<10;i++) if(scanf("%d", &marks[i])!=1 || marks[i]<0 || marks[i]>100) return 1;
    printf("Highest marks: %d\n",findTopper(marks,10));
    return 0;
}
