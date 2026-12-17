/* Two stacks: browser navigation or text editor history. */
#include <stdio.h>
#include <string.h>
#define CAP 50
#define LEN 100
int main(void){char back[CAP][LEN],forward[CAP][LEN],current[LEN]="Home",line[LEN+16];int b=0,f=0;puts("visit TEXT / edit TEXT, back / undo, forward / redo, quit");while(fgets(line,sizeof line,stdin)){line[strcspn(line,"\n")]=0;if(!strcmp(line,"quit"))break;if(!strncmp(line,"visit ",6)||!strncmp(line,"edit ",5)){char *s=line+(line[0]=='v'?6:5);if(b==CAP||strlen(s)>=LEN||!*s){puts("Rejected");continue;}strcpy(back[b++],current);strcpy(current,s);f=0;}else if(!strcmp(line,"back")||!strcmp(line,"undo")){if(b&&f<CAP){strcpy(forward[f++],current);strcpy(current,back[--b]);}else puts("No previous state");}else if(!strcmp(line,"forward")||!strcmp(line,"redo")){if(f&&b<CAP){strcpy(back[b++],current);strcpy(current,forward[--f]);}else puts("No next state");}else {puts("Unknown command");continue;}printf("Current: %s\n",current);}return 0;}
