#include <stdio.h>
#include <ctype.h>
#include <string.h>
int prec(char c){return c=='+'||c=='-'?1:c=='*'||c=='/'?2:0;}
int main(void){char s[256],st[256],out[256];int t=-1,k=0,expect=1;if(!fgets(s,sizeof s,stdin))return 1;for(int i=0;s[i];i++){char c=s[i];if(isspace((unsigned char)c))continue;if(isalnum((unsigned char)c)&&expect){out[k++]=c;expect=0;}else if(c=='('&&expect)st[++t]=c;else if(c==')'&&!expect){while(t>=0&&st[t]!='(')out[k++]=st[t--];if(t<0)return 1;t--;}else if(prec(c)&&!expect){while(t>=0&&prec(st[t])>=prec(c))out[k++]=st[t--];st[++t]=c;expect=1;}else return 1;}if(expect)return 1;while(t>=0){if(st[t]=='(')return 1;out[k++]=st[t--];}out[k]='\0';puts(out);return 0;}
