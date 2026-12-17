#include <stdio.h>

int main(void) {
    int marks;
    if (scanf("%d", &marks) != 1 || marks < 0 || marks > 100) return 1;
    char grade;
    if (marks>=90) grade='A';
    else if (marks>=75) grade='B';
    else if (marks>=60) grade='C';
    else if (marks>=40) grade='D';
    else grade='F';
    printf("Grade = %c\n", grade);
    return 0;
}
