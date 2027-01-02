#include <stdio.h>
#include <unistd.h>
#include <stdlib.h>
#include <sys/wait.h>
#include <errno.h>

int main(void) {
    int n = 2;
    for (int i = 0; i < n; i++) {
        fflush(stdout);
        pid_t child = fork();
        if (child < 0) { perror("fork"); return 1; }
        if (child == 0) {
            const char *program = i ? "ls" : "who";
            puts(program);
            fflush(stdout);
            execlp(program, program, (char *)0);
            perror("exec");
            _exit(127);
        }
        printf("parent %d created %d\n", (int)getpid(), (int)child);
        int status;
        pid_t result;
        do { result = waitpid(child, &status, 0); }
        while (result == -1 && errno == EINTR);
        if (result == -1) { perror("waitpid"); return 1; }
        if (!WIFEXITED(status)) { puts("Abnormal termination"); return 1; }
        printf("reaped %d, status %d\n", (int)result, WEXITSTATUS(status));
        if (WEXITSTATUS(status) != 0) return 1;
    }
    return 0;
}
