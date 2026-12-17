/* Syllabus-aligned lessons. Simulators model the supplied example, not arbitrary C. */
(function(root){
'use strict';
const lessons=[];
const main=(body,headers='',prefix='')=>'#include <stdio.h>\n'+(headers?headers+'\n':'')+'\n'+(prefix?prefix+'\n\n':'')+'int main(void) {\n'+body.trim().split('\n').map(x=>'    '+x).join('\n')+'\n    return 0;\n}\n';
const R=String.raw;
function add(id,title,aim,topic,concept,input,sample,alternate,steps,body,simulate,why,pitfall,challenge,headers='',prefix=''){
  lessons.push({id,title,aim,topic,concept,input,sample,alternate,steps:steps.split('|'),source:main(body,headers,prefix),simulate,why,pitfall,challenge});
}
const bad=()=>{throw Error('Invalid input. Follow the input format and bounds shown above.')};
function nums(s,n,min=-10000,max=10000,integer=true){const raw=s.trim().split(/\s+/);if(integer&&raw.some(x=>!/^[-+]?\d+$/.test(x)))bad();const a=raw.map(Number);if(!s.trim()||a.length!==n||a.some(x=>!Number.isFinite(x)||x<min||x>max||(integer&&!Number.isInteger(x))))bad();return a}
const N=(s,min=0,max=10000)=>nums(s,1,min,max)[0];
const fmt=x=>Number(x).toFixed(2);
const char=s=>{if(!/^[!-~]$/.test(s.trim()))bad();return s.trim()};
const word=s=>{s=s.trim();if(!/^[!-~]{1,40}$/.test(s))bad();return s};
const words=(s,n)=>{const a=s.trim().split(/\s+/);if(a.length!==n)bad();return a.map(word)};
const line=(s,max=80)=>{if(s.length>max||!/^[\x20-\x7e]*$/.test(s))bad();return s};
const out=(t,v)=>t('Print result',String(v),String(v)+'\n','printf');
const getArray=s=>{const raw=s.trim().split(/\s+/);if(raw.some(x=>!/^[-+]?\d+$/.test(x)))bad();const a=raw.map(Number);const n=a.shift();if(!Number.isInteger(n)||n<1||n>10||a.length!==n||a.some(x=>!Number.isInteger(x)||Math.abs(x)>10000))bad();return a};
const readInt=(v,lo,hi)=>R`if (scanf("%d", &${v}) != 1 || ${v} < ${lo} || ${v} > ${hi}) return 1;`;
const readPair=R`if (scanf("%d%d", &a, &b) != 2 || a < -10000 || a > 10000 || b < -10000 || b > 10000) return 1;`;
const arrayBody=R`int n, a[10];
if (scanf("%d", &n) != 1 || n < 1 || n > 10) return 1;
for (int i=0; i<n; i++) if (scanf("%d", &a[i]) != 1 || a[i] < -10000 || a[i] > 10000) return 1;`;
const stringBody=R`char s[41];
if (scanf("%40s", s) != 1) return 1;`;
const twoStrings=R`char a[41], b[41];
if (scanf("%40s%40s", a, b) != 2) return 1;`;
const no='No input. Click Run simulation.';
add(2,'Average of five variables','Write a program to perform average of five variables.','Variables and arithmetic','An average is the sum divided by the number of values. Using double permits fractional values; division by 5.0 avoids integer truncation. scanf stores input in variables through their addresses.','Five integers separated by spaces (−10000 to 10000).','10 20 30 40 51','1 2 3 4 6','Read five values|Add them|Divide the sum by 5.0|Display average',R`int a,b,c,d,e;
if (scanf("%d%d%d%d%d", &a,&b,&c,&d,&e)!=5 || a<-10000 || a>10000 || b<-10000 || b>10000 || c<-10000 || c>10000 || d<-10000 || d>10000 || e<-10000 || e>10000) return 1;
int sum = a+b+c+d+e;
double average = sum/5.0;
printf("Average = %.2f\n", average);`,(s,t)=>{let a=nums(s,5),sum=a.reduce((x,y)=>x+y,0);t('Read variables',a.join(' | '),'','scanf');t('Addition',`${a.join(' + ')} = ${sum}`,'','int sum');t('Division',`${sum} / 5.0 = ${sum/5}`,'','double average');out(t,'Average = '+fmt(sum/5))},'5.0 forces floating-point division; %.2f prints two digits after the decimal.','Using sum/5 truncates the fractional part before assignment to double.','Modify the program to calculate the average of three marks.');
add(3,'Area of circle, rectangle and square','Write a program to print area of circle, rectangle and square.','Expressions and constants','Area measures surface. A circle uses πr², a rectangle uses length × width, and a square uses side². Use one constant for π and double for fractional results.','Four nonnegative integers: radius length width side (0–100).','3 5 4 6','0 2 8 3','Read dimensions|Calculate each area|Display all three',R`int r,l,w,s;
const double PI = 3.141592653589793;
if (scanf("%d%d%d%d", &r,&l,&w,&s)!=4 || r<0 || l<0 || w<0 || s<0 || r>100 || l>100 || w>100 || s>100) return 1;
printf("Circle = %.2f\n", PI*r*r);
printf("Rectangle = %d\n", l*w);
printf("Square = %d\n", s*s);`,(s,t)=>{let [r,l,w,a]=nums(s,4,0,100);t('Circle',`π × ${r} × ${r}`,'Circle = '+fmt(Math.PI*r*r)+'\n','PI*r*r');t('Rectangle',`${l} × ${w}`,'Rectangle = '+l*w+'\n','l*w');t('Square',`${a} × ${a}`,'Square = '+a*a+'\n','s*s')},'Each shape has a different formula. Multiplication is evaluated before printing.','In C ^ is XOR, not exponentiation. Use r*r.','Add a triangle area using base and height.');
add(4,'Convert years into minutes','Write a program to convert years into minutes.','Unit conversion','Assume a year contains 365 days for this exercise. A day has 24 hours and an hour has 60 minutes. Multiplying step by step converts units. long long keeps the result within range for the allowed input.','One integer number of years (0–10000).','2','0','Read years|Multiply by 365|Multiply by 24|Multiply by 60|Display minutes',R`int years;
${readInt('years',0,10000)}
long long days = years*365LL;
long long hours = days*24;
long long minutes = hours*60;
printf("Minutes = %lld\n", minutes);`,(s,t)=>{let n=N(s);t('Days',`${n} × 365 = ${n*365}`,'','days =');t('Hours',`${n*365} × 24 = ${n*8760}`,'','hours =');t('Minutes',`${n*8760} × 60 = ${n*525600}`,'','minutes =');out(t,'Minutes = '+n*525600)},'365LL starts the arithmetic in long long; %lld matches the resulting type.','Real calendar years may contain 366 days; this is a stated approximation.','Convert minutes to seconds and hours.');
add(5,'Arithmetic operations','Write a program to perform all the arithmetic operations together in a single program.','Arithmetic operators','Addition, subtraction, multiplication, division and remainder operate on numbers. Integer division truncates toward zero. Remainder has the sign of the dividend when nonzero. Never divide by zero.','Two integers a b (−10000 to 10000).','17 5','9 0','Read a and b|Compute sum, difference and product|Check whether b is zero|Calculate quotient and remainder if possible',R`int a,b;
${readPair}
printf("Sum = %d\n", a+b);
printf("Difference = %d\n", a-b);
printf("Product = %d\n", a*b);
if (b != 0) {
    printf("Quotient = %d\n", a/b);
    printf("Remainder = %d\n", a%b);
} else printf("Division undefined\n");`,(s,t)=>{let [a,b]=nums(s,2);for(let [label,v,expr] of [['Sum',a+b,'a+b'],['Difference',a-b,'a-b'],['Product',a*b,'a*b']])t(label,`${a}, ${b} → ${v}`,`${label} = ${v}\n`,expr);t('Check divisor',`b != 0 is ${b!==0}`,'','if (b');if(b){t('Integer division',`${a}/${b} → ${Math.trunc(a/b)}`,`Quotient = ${Math.trunc(a/b)}\n`,'a/b');t('Remainder',`${a}%${b} → ${a%b}`,`Remainder = ${a%b}\n`,'a%b')}else t('Skip division','Zero divisor','Division undefined\n','else')},'The % operator gives the remainder; it is not a percentage operator.','Division and remainder by zero are undefined.','Add floating-point division with a cast.');
add(6,'Print an entered character','Write a program to print a character entered by user.','Character input/output','A char stores one character code. scanf with %c reads a character; a leading space in the format skips whitespace. printf with %c displays the character.','One printable non-space ASCII character.','G','7','Declare a char|Read one character|Print the character',R`char ch;
if (scanf(" %c", &ch)!=1) return 1;
printf("Character = %c\n", ch);`,(s,t)=>{let c=char(s);t('Input',`ch = '${c}' (ASCII ${c.charCodeAt(0)})`,'','scanf');out(t,'Character = '+c)},'%c prints the character rather than its numeric code.','Use single quotes for character literals and double quotes for strings.','Display both the character and its integer code.');
add(7,'Lowercase to uppercase','Write a program to convert small letter case to upper letter case.','Character conversion','The ctype.h function toupper converts a lowercase letter to its uppercase equivalent; other characters are unchanged. Cast to unsigned char before calling character classification/conversion functions.','One printable non-space ASCII character.','g','Z','Read character|Convert with toupper|Display result',R`char ch;
if (scanf(" %c", &ch)!=1) return 1;
char upper = (char)toupper((unsigned char)ch);
printf("Uppercase = %c\n", upper);`,(s,t)=>{let c=char(s);t('Read',`ch = '${c}'`,'','scanf');t('Convert',`${c} → ${c.toUpperCase()}`,'','toupper');out(t,'Uppercase = '+c.toUpperCase())},'toupper handles both lowercase and already-uppercase letters without changing digits.','Subtracting 32 blindly changes characters that are not lowercase.','Add the reverse conversion using tolower.','#include <ctype.h>');
add(8,'Swap with a third variable','Write a program to swap the values of two variables using third variable.','Assignment and memory','Assignment copies the value on the right into the variable on the left. Store the original a in temp before overwriting it; otherwise its original value is lost.','Two integers a b (−10000 to 10000).','10 20','-3 8','Read a and b|Copy a into temp|Copy b into a|Copy temp into b|Print final values',R`int a,b,temp;
${readPair}
temp = a;
a = b;
b = temp;
printf("a = %d, b = %d\n", a,b);`,(s,t)=>{let [a,b]=nums(s,2);t('Initial memory',{a,b,temp:'uninitialized'},'','scanf');let temp=a;t('Save a',{a,b,temp},'','temp = a');a=b;t('Overwrite a',{a,b,temp},'','a = b');b=temp;t('Restore saved value',{a,b,temp},'','b = temp');out(t,`a = ${a}, b = ${b}`)},'temp preserves the original value until it can be assigned to b.','Writing a=b; b=a; makes both variables equal.','Trace the same logic using three variables in a cyclic rotation.');
add(9,'Swap without a third variable','Write a program to swap the values of two variables without using third variable.','Arithmetic assignment','The addition/subtraction technique encodes both values in a sum. Subtraction reconstructs each original value. This works only when intermediate arithmetic stays within range; our input bound guarantees it.','Two integers a b (−10000 to 10000).','12 7','-5 3','Read a and b|Store a+b in a|Recover old a in b|Recover old b in a|Print',R`int a,b;
${readPair}
a = a+b;
b = a-b;
a = a-b;
printf("a = %d, b = %d\n", a,b);`,(s,t)=>{let [a,b]=nums(s,2);t('Initial',{a,b},'','scanf');a+=b;t('Sum',{a,b},'','a = a+b');b=a-b;t('Recover old a',{a,b},'','b = a-b');a-=b;t('Recover old b',{a,b},'','a = a-b');out(t,`a = ${a}, b = ${b}`)},'After storing a+b, subtracting original b yields original a.','The sum can overflow for unrestricted signed integers; prefer temp in production.','Compare this method with the temporary-variable solution.');
add(10,'Maximum and minimum using conditional operator','Write a program to find maximum and minimum numbers from two numbers by using Conditional operator.','Ternary operator','The expression condition ? value_if_true : value_if_false evaluates the condition and selects one expression. It returns a value that can be assigned to a variable.','Two integers (−10000 to 10000).','19 4','6 6','Read a and b|Evaluate a>b|Select maximum|Select minimum|Display results',R`int a,b;
${readPair}
int max = a>b ? a : b;
int min = a<b ? a : b;
printf("Maximum = %d\nMinimum = %d\n", max,min);`,(s,t)=>{let [a,b]=nums(s,2);t('Maximum condition',`${a} > ${b}: ${a>b}`,'','int max');t('Minimum condition',`${a} < ${b}: ${a<b}`,'','int min');out(t,`Maximum = ${Math.max(a,b)}\nMinimum = ${Math.min(a,b)}`)},'Only the selected operand of ?: is evaluated. Equal inputs give the same maximum and minimum.','Do not confuse assignment = with equality ==.','Use a ternary expression to return the absolute value of an integer.');
add(11,'Demonstrate bitwise operators','Write a program to demonstrate bitwise operator.','Binary and bitwise operations','Bitwise AND, OR and XOR combine corresponding bits. Complement flips every bit, left shift moves bits toward higher positions and right shift moves them lower. Here values are limited to 8 bits; masking with 255 keeps complement and left shift within 8 bits.','Two integers from 0 to 255.','12 10','255 1','Read two values|Represent them in binary|Apply AND, OR, XOR|Apply masked complement and shifts|Display decimal results',R`unsigned a,b;
if (scanf("%u%u", &a,&b)!=2 || a>255 || b>255) return 1;
printf("AND = %u\n", a&b);
printf("OR = %u\n", a|b);
printf("XOR = %u\n", a^b);
printf("NOT a (8-bit) = %u\n", (~a)&255u);
printf("Left shift = %u\n", (a<<1)&255u);
printf("Right shift = %u\n", a>>1);`,(s,t)=>{let [a,b]=nums(s,2,0,255),bits=x=>x.toString(2).padStart(8,'0');for(let [label,v,expr] of [['AND',a&b,'a&b'],['OR',a|b,'a|b'],['XOR',a^b,'a^b'],['NOT a (8-bit)',~a&255,'(~a)'],['Left shift',a<<1&255,'a<<1'],['Right shift',a>>1,'a>>1']])t(label,`${bits(a)} ${bits(b)} → ${bits(v)} (${v})`,`${label} = ${v}\n`,expr)},'& and | are bitwise; && and || are logical operators.','Do not use signed shifts on negative numbers when learning bit manipulation.','Use AND with 1 to test whether an unsigned number is odd.');
add(12,'Odd or even using if-else','Write a program to check whether the entered number is odd or even by using if else statement.','Decision-making','An even integer is divisible by two with remainder zero. if executes the true branch and else executes the alternative branch. This also works for negative integers.','One integer (−10000 to 10000).','14','-7','Read number|Compute n%2|If zero print Even|Otherwise print Odd',R`int n;
${readInt('n',-10000,10000)}
if (n%2 == 0) printf("Even\n");
else printf("Odd\n");`,(s,t)=>{let n=N(s,-10000,10000);t('Decision',`${n}%2 = ${n%2}; condition ${n%2===0}`,'','if (n%2');out(t,n%2===0?'Even':'Odd')},'The comparison == tests the remainder; it does not modify n.','A negative odd number can have remainder -1, so test for zero instead of remainder equal to 1.','Classify a number as even/odd and positive/negative.');
add(13,'Classify a character','Write a program to check whether entered character is alphabet, digit or special symbol.','If-else ladder','Check alphabetic characters first using isalpha, then digits using isdigit. All other allowed input characters are special symbols. An if-else ladder selects the first true condition.','One printable non-space ASCII character.','A','@','Read ch|Check alphabet|Otherwise check digit|Otherwise classify as special',R`char ch;
if (scanf(" %c", &ch)!=1) return 1;
if (isalpha((unsigned char)ch)) printf("Alphabet\n");
else if (isdigit((unsigned char)ch)) printf("Digit\n");
else printf("Special symbol\n");`,(s,t)=>{let c=char(s),a=/[A-Za-z]/.test(c),d=/[0-9]/.test(c);t('isalpha',`${c}: ${a}`,'','isalpha');if(!a)t('isdigit',`${c}: ${d}`,'','isdigit');out(t,a?'Alphabet':d?'Digit':'Special symbol')},'ctype.h provides classification functions; any nonzero return means true.','Comparing to a string such as "A" is not a character comparison.','Further classify alphabetic input as uppercase or lowercase.','#include <ctype.h>');
add(14,'Leap year','Write a program to find whether entered year is leap year or not.','Logical conditions','In the Gregorian calendar, a year divisible by 400 is a leap year. Other century years are not. Non-century years divisible by 4 are leap years. Combine conditions with && and ||.','One year (1–9999).','2000','1900','Read year|Check divisibility by 400|Check divisibility by 4 and not 100|Combine conditions|Print result',R`int year;
${readInt('year',1,9999)}
if (year%400==0 || (year%4==0 && year%100!=0)) printf("Leap year\n");
else printf("Not a leap year\n");`,(s,t)=>{let y=N(s,1,9999),a=y%400===0,b=y%4===0,c=y%100!==0;t('Century rule',`${y}%400 = ${y%400}; ${a}`,'','year%400');t('Non-century rule',`divisible by 4: ${b}; not divisible by 100: ${c}`,'','year%4');t('Combine',`${a} OR (${b} AND ${c})`,'','if (year');out(t,a||b&&c?'Leap year':'Not a leap year')},'Century years need the 400-year exception; parentheses clarify the compound condition.','Testing only year%4 misclassifies 1900.','Test 2024, 2100 and 2400.');
add(15,'Days in a month using switch','Write a program to check how many days are there in entered month by using switch case.','Switch and grouped cases','switch compares an integer expression with case labels. Several months share the same day count, so cases can be grouped. February is treated as 28 days for an ordinary year. break exits the switch.','One month number from 1 to 12.','2','11','Read month|Match case label|Choose day count|Break and display',R`int month,days;
${readInt('month',1,12)}
switch (month) {
case 2: days=28; break;
case 4: case 6: case 9: case 11: days=30; break;
default: days=31;
}
printf("Days = %d\n", days);`,(s,t)=>{let m=N(s,1,12),d=m===2?28:[4,6,9,11].includes(m)?30:31;t('Select case',`month = ${m}; ${d===28?'case 2':d===30?'grouped 30-day case':'default'}`,'','switch');t('Assign days',{month:m,days:d},'',d===28?'case 2':d===30?'case 4':'default');out(t,'Days = '+d)},'Grouped cases deliberately fall through to a shared statement; break prevents accidental continuation.','February may have 29 days in a leap year; here the ordinary-year assumption is explicit.','Read a year too and calculate February correctly.');
add(16,'Vowel or consonant using switch','Write a program to check whether entered character is vowel or consonant by using switch statement.','Switch with characters','A character is an integer-like value and may be used in switch. Normalize case with tolower, match a/e/i/o/u, and classify other alphabetic characters as consonants. Nonletters are handled separately.','One printable non-space ASCII character.','E','z','Read character|Reject nonletters|Convert to lowercase|Select vowel cases or default',R`char ch;
if (scanf(" %c", &ch)!=1) return 1;
if (!isalpha((unsigned char)ch)) { puts("Not a letter"); return 0; }
switch (tolower((unsigned char)ch)) {
case 'a': case 'e': case 'i': case 'o': case 'u': puts("Vowel"); break;
default: puts("Consonant");
}`, (s,t)=>{let c=char(s),l=c.toLowerCase();t('Check alphabet',`${c}: ${/[a-z]/.test(l)}`,'','isalpha');if(!/[a-z]/.test(l)){out(t,'Not a letter');return}t('Normalize',`${c} → ${l}`,'','switch');t('Match case',`${l}: ${'aeiou'.includes(l)?'vowel case':'default'}`,'', 'aeiou'.includes(l)?'case':'default');out(t,'aeiou'.includes(l)?'Vowel':'Consonant')},'Case labels use character literals; multiple labels can share the same body.','Do not classify digits or punctuation as consonants.','Count vowels in a whole word.','#include <ctype.h>');
add(17,'Maximum among three numbers','Write a program to get maximum number among three.','Nested decisions','Keep a candidate maximum, compare it with each remaining number, and update it when a larger value is found. Starting with the first value handles negative inputs and ties.','Three integers (−10000 to 10000).','8 21 14','-8 -2 -2','Read a, b, c|Assume a is maximum|Compare b with maximum|Compare c with maximum|Display maximum',R`int a,b,c;
if (scanf("%d%d%d", &a,&b,&c)!=3 || a<-10000 || a>10000 || b<-10000 || b>10000 || c<-10000 || c>10000) return 1;
int max=a;
if (b>max) max=b;
if (c>max) max=c;
printf("Maximum = %d\n", max);`,(s,t)=>{let [a,b,c]=nums(s,3),m=a;t('Initialize',{max:m},'','int max');for(let [k,v] of [['b',b],['c',c]]){let old=m;m=Math.max(m,v);t('Compare '+k,`${v} > ${old}: ${v>old}; max = ${m}`,'',`if (${k}`)}out(t,'Maximum = '+m)},'The two independent if statements both need to be considered.','Initializing max to zero fails if every number is negative.','Find the minimum of three using the same approach.');
add(18,'Grade from marks','Write a program to calculate grade of given marks.','If-else ladder and ranges','An if-else ladder is useful for mutually exclusive ranges. For this example, grades are A ≥ 90, B ≥ 75, C ≥ 60, D ≥ 40, F otherwise. These are demonstration thresholds, not official university rules.','One integer mark (0–100).','76','39','Read marks|Check thresholds from highest to lowest|Select first matching grade|Display grade',R`int marks;
${readInt('marks',0,100)}
char grade;
if (marks>=90) grade='A';
else if (marks>=75) grade='B';
else if (marks>=60) grade='C';
else if (marks>=40) grade='D';
else grade='F';
printf("Grade = %c\n", grade);`,(s,t)=>{let m=N(s,0,100),g='F';for(let [v,k] of [[90,'A'],[75,'B'],[60,'C'],[40,'D']]){t('Test threshold',`${m} >= ${v}: ${m>=v}`,'',`marks>=${v}`);if(m>=v){g=k;break}}out(t,'Grade = '+g)},'Descending thresholds stop at the first matching range.','Checking marks>=40 first would incorrectly classify high marks as D.','Test 39, 40, 59, 60, 74, 75, 89 and 90.');
add(19,'Print first ten integers using goto','Write a program to print first 10 integers by using go to statement.','Labels and goto','A label names a statement location. goto transfers control directly to that label. Here a counter begins at 1 and increases until it exceeds 10. Structured loops are generally clearer, but goto is required by the syllabus. ',no,'','','Initialize i=1|Print i at the label|Increment i|Jump back while i<=10|Stop',R`int i=1;
again:
printf("%d\n", i);
i++;
if (i<=10) goto again;`,(s,t)=>{for(let i=1;i<=10;i++){t('Visit label again',{i},i+'\n','printf');t('Increment and test',`i = ${i+1}; jump: ${i+1<=10}`,'','if (i<=10)')}},'The test after increment controls whether execution returns to the label.','Without incrementing i, goto may create an infinite loop.','Rewrite the program with a for loop.');
add(20,'Sum of first n numbers using goto','Write a program to print addition of first n numbers by using go to statement.','Accumulator and goto','An accumulator holds a running total. Begin with sum=0, add i on every visit, increment i, and jump back until i exceeds n. A check before adding supports n=0.','One integer n (0–50).','5','0','Initialize i and sum|Test i<=n|Add i to sum|Increment and jump back|Display total',R`int n;
${readInt('n',0,50)}
int i=1,sum=0;
again:
if (i>n) goto done;
sum += i;
i++;
goto again;
done:
printf("Sum = %d\n", sum);`,(s,t)=>{let n=N(s,0,50),sum=0;for(let i=1;i<=n;i++){sum+=i;t('Accumulate',{i,sum},'','sum += i')}t('Exit condition',`${n+1} > ${n}`,'','if (i>n)');out(t,'Sum = '+sum)},'The accumulator is initialized once and updated repeatedly; the label does not reinitialize it.','Initializing sum inside the repeated block loses the previous total.','Compare the loop result with n*(n+1)/2.');
add(21,'Reverse a number','Write a program to find reverse of given numbers. (Example 132-231)','Digit extraction','Integer remainder by 10 extracts the last decimal digit. Integer division by 10 removes it. Multiply the accumulated reverse by 10 before adding each new digit. Leading zeros in the reversed integer disappear.','One nonnegative integer (0–999999).','132','1200','Read n|Extract last digit with %10|Append digit to reverse|Remove digit using /10|Repeat until n=0',R`int n;
${readInt('n',0,999999)}
int rev=0;
while (n>0) {
    int digit=n%10;
    rev=rev*10+digit;
    n/=10;
}
printf("Reverse = %d\n", rev);`,(s,t)=>{let n=N(s,0,999999),r=0;while(n){let d=n%10;r=r*10+d;t('Append digit',{n,digit:d,rev:r},'','rev=rev*10');n=Math.trunc(n/10);t('Remove digit',{n},'','n/=10')}out(t,'Reverse = '+r)},'Multiplication by 10 shifts all existing decimal digits one place left.','Using n/10.0 produces a fractional value instead of removing a digit.','Reverse 10001 and explain why 1200 reverses to 21.');
add(22,'Armstrong number','Write a program to check whether entered number is Armstrong or not.','Digit counting and powers','An Armstrong number equals the sum of each digit raised to the number of digits. For 153, 1³+5³+3³=153. Count digits first; then use integer multiplication to avoid floating rounding. Zero has one digit.','One nonnegative integer (0–999999).','153','123','Count digits|Extract each digit|Raise digit to digit count|Add powers|Compare sum with original',R`int n;
${readInt('n',0,999999)}
int copy=n,digits=0,sum=0;
do { digits++; copy/=10; } while (copy>0);
copy=n;
do {
    int d=copy%10,p=1;
    for (int j=0;j<digits;j++) p*=d;
    sum+=p;
    copy/=10;
} while (copy>0);
puts(sum==n ? "Armstrong" : "Not Armstrong");`,(s,t)=>{let n=N(s,0,999999),ds=String(n).length,k=n,sum=0;t('Count digits',{digits:ds},'','do { digits');do{let d=k%10,p=d**ds;sum+=p;t('Digit power',{digit:d,power:p,sum},'','sum+=p');k=Math.trunc(k/10)}while(k);t('Compare',`${sum} == ${n}: ${sum===n}`,'','puts');out(t,sum===n?'Armstrong':'Not Armstrong')},'The exponent is the number of digits, not always 3.','Do not overwrite the original number before comparison.','Test 0, 9, 370, 9474 and 9475.');
add(23,'Palindrome number','Write a program to check whether entered number is palindrome or not.','Reverse and compare','A palindrome reads the same in both directions. Reverse the digits of a copy and compare that result with the original. 121 is a palindrome; 123 is not.','One nonnegative integer (0–999999).','121','123','Copy original|Reverse digits using loop|Compare reverse and original|Display classification',R`int n;
${readInt('n',0,999999)}
int copy=n,rev=0;
while (copy>0) {
    rev=rev*10+copy%10;
    copy/=10;
}
puts(n==rev ? "Palindrome" : "Not palindrome");`,(s,t)=>{let n=N(s,0,999999),k=n,r=0;while(k){r=r*10+k%10;k=Math.trunc(k/10);t('Reverse step',{copy:k,rev:r},'','rev=rev*10')}t('Compare',`${n} == ${r}: ${n===r}`,'','puts');out(t,n===r?'Palindrome':'Not palindrome')},'Keep a separate copy because the digit extraction loop consumes its input.','Comparing the reverse against the consumed copy (zero) gives wrong answers.','Try 0, 11, 101, 10 and 1001.');
add(24,'Factorial','Write a program to print factorial of a given number.','For loop and product accumulator','n! is the product of integers from 1 through n. 0! is defined as 1, the empty product. Use unsigned long long and limit n to 20 to avoid overflow.','One integer n (0–20).','5','0','Initialize factorial=1|Loop i=1 through n|Multiply accumulator by i|Display factorial',R`int n;
${readInt('n',0,20)}
unsigned long long f=1;
for (int i=1;i<=n;i++) f*=i;
printf("Factorial = %llu\n", f);`,(s,t)=>{let n=N(s,0,20),f=1n;t('Initial product',{f:'1'},'','f=1');for(let i=1;i<=n;i++){f*=BigInt(i);t('Multiply',{i,f:String(f)},'','f*=i')}out(t,'Factorial = '+f)},'Starting at 1 is essential for multiplicative accumulation; n=0 skips the loop.','Initializing factorial to 0 makes every result zero.','Implement factorial with a while loop and then with recursion.');
add(25,'Prime number','Write a program to check whether entered number is prime or not.','Loop with break','A prime is an integer greater than one with no positive divisors other than 1 and itself. Test potential divisors from 2 while i<=n/i; a composite number has at least one factor at or below its square root.','One integer (0–10000).','29','21','Reject n<2|Try divisors from 2 to square root|Stop when a factor is found|Display result',R`int n;
${readInt('n',0,10000)}
int prime=n>=2;
for (int i=2; prime && i<=n/i; i++) {
    if (n%i==0) { prime=0; break; }
}
puts(prime ? "Prime" : "Not prime");`,(s,t)=>{let n=N(s),p=n>=2;t('Initial condition',{n,prime:p},'','prime=n');for(let i=2;p&&i<=Math.trunc(n/i);i++){let r=n%i;t('Test divisor',{i,remainder:r},'','if (n%i');if(!r){p=false;t('Break',`Found factor ${i}`,'','break')}}out(t,p?'Prime':'Not prime')},'A factor pair guarantees one factor is at most sqrt(n).','1 is neither prime nor composite; it is not prime.','List primes between 1 and 100 using a nested loop.');
add(26,'Print different patterns using for loop','Write a program to print Different pattern using For Loop.','Nested loops','The outer loop chooses the row; the inner loop controls how many characters are printed in that row. This program demonstrates a growing triangle, decreasing triangle and square. Each row ends with a newline.','Two integers: pattern (1=growing, 2=decreasing, 3=square) and rows (1–10).','1 5','2 4','Read pattern and rows|Loop over rows|Calculate number of stars|Print stars with inner loop|Print newline',R`int type,n;
if (scanf("%d%d", &type,&n)!=2 || type<1 || type>3 || n<1 || n>10) return 1;
for (int i=1;i<=n;i++) {
    int count=type==1 ? i : type==2 ? n-i+1 : n;
    for (int j=1;j<=count;j++) putchar('*');
    putchar('\n');
}`, (s,t)=>{let [p,n]=nums(s,2,1,10);if(p>3)bad();for(let i=1;i<=n;i++){let c=p===1?i:p===2?n-i+1:n;t('Prepare row',{row:i,count:c},'','int count');for(let j=1;j<=c;j++)t('Inner loop',{i,j},'*','putchar(\'*\')');t('End row',{i},'\n',"putchar('\\n')")}},'The row variable determines the number of inner-loop iterations.','Printing a newline inside the inner loop places every star on its own line.','Add a right-aligned triangle with spaces before stars.');
add(27,'Print 1 to 5 using array','Write a program to print 1 to 5 numbers using array.','Array initialization and indices','An array stores several values of the same type in consecutive elements. Indexing begins at zero; a five-element array has valid indices 0 through 4. An initializer supplies the initial values.',no,'','','Initialize array|Set i=0|Print a[i]|Increment until i=5',R`int a[5]={1,2,3,4,5};
for (int i=0;i<5;i++) printf("%d\n", a[i]);`,(s,t)=>{let a=[1,2,3,4,5];for(let i=0;i<5;i++)t('Read array element',{i,array:a,value:a[i]},a[i]+'\n','printf')},'a[i] selects the element at index i, not the i-th one-based position.','a[5] is outside this array and must not be accessed.','Initialize an array of five multiples of ten.');
add(28,'Print array in reverse','Write a program to print 1 to 5 reverse numbers using array.','Reverse traversal','To display an array in reverse, begin at the last valid index n-1 and decrease the index. The array itself is not modified. Here the elements are 1 through 5.',no,'','','Initialize array|Start i=4|Print a[i]|Decrement until i<0',R`int a[5]={1,2,3,4,5};
for (int i=4;i>=0;i--) printf("%d\n", a[i]);`,(s,t)=>{let a=[1,2,3,4,5];for(let i=4;i>=0;i--)t('Reverse index',{i,array:a,value:a[i]},a[i]+'\n','printf')},'Reverse traversal changes the order of access, not the stored values.','Starting at 5 accesses outside the array; use n-1.','Modify the program to reverse the elements in memory by swapping.');
add(29,'Sum and average of five array elements','Write a program to find sum and average of five numbers.','Array traversal and accumulation','Use an array to read five numbers, then visit them in order to add them. Average is the total divided by the count as a floating-point operation.','Five integers (−10000 to 10000).','1 2 3 4 6','-5 0 5 10 15','Read five elements|Initialize sum|Add each element|Divide by 5.0|Display both results',R`int a[5],sum=0;
for (int i=0;i<5;i++) if (scanf("%d", &a[i])!=1 || a[i]<-10000 || a[i]>10000) return 1;
for (int i=0;i<5;i++) sum+=a[i];
printf("Sum = %d\nAverage = %.2f\n", sum,sum/5.0);`,(s,t)=>{let a=nums(s,5),sum=0;for(let i=0;i<a.length;i++){sum+=a[i];t('Accumulate',{array:a,i,sum},'','sum+=a[i]')}out(t,`Sum = ${sum}\nAverage = ${fmt(sum/5)}`)},'Using a loop avoids declaring and adding five separate variables.','Forgetting to initialize sum causes use of an indeterminate value.','Read n elements (up to 10) and calculate their average.');
add(30,'Maximum and minimum in an array','Write a program to find maximum and minimum number from given array.','Array search','Initialize min and max from the first element. Visit remaining elements; update min if a value is smaller and max if it is larger. This scans each value once.','n (1–10), followed by n integers (−10000 to 10000).','5 8 3 15 -2 7','3 -9 -2 -5','Read array|Initialize min=max=a[0]|Scan indices 1 through n-1|Update extremes|Print both',R`${arrayBody}
int min=a[0],max=a[0];
for (int i=1;i<n;i++) {
    if (a[i]<min) min=a[i];
    if (a[i]>max) max=a[i];
}
printf("Maximum = %d\nMinimum = %d\n", max,min);`,(s,t)=>{let a=getArray(s),min=a[0],max=a[0];t('Initialize',{array:a,min,max},'','int min');for(let i=1;i<a.length;i++){min=Math.min(min,a[i]);max=Math.max(max,a[i]);t('Compare element',{array:a,i,value:a[i],min,max},'','if (a[i]<min)')}out(t,`Maximum = ${max}\nMinimum = ${min}`)},'Starting with a real element works for both all-negative and all-positive arrays.','An empty array has no first element; n must be at least 1.','Also report the index of the maximum.');
add(31,'Count positive, negative and zero values','Write a program to find number of positive, negative and zero from given array.','Array classification','Three counters start at zero. For every element, choose one of three mutually exclusive categories based on comparison with zero. The final counters must sum to n.','n (1–10), followed by n integers (−10000 to 10000).','6 1 -2 0 5 0 -7','3 0 0 0','Read array|Initialize three counters|Classify each element|Increment exactly one counter|Display counts',R`${arrayBody}
int pos=0,neg=0,zero=0;
for (int i=0;i<n;i++) {
    if (a[i]>0) pos++;
    else if (a[i]<0) neg++;
    else zero++;
}
printf("Positive = %d\nNegative = %d\nZero = %d\n", pos,neg,zero);`,(s,t)=>{let a=getArray(s),pos=0,neg=0,zero=0;for(let i=0;i<a.length;i++){if(a[i]>0)pos++;else if(a[i]<0)neg++;else zero++;t('Classify',{array:a,i,value:a[i],pos,neg,zero},'','if (a[i]>0)')}out(t,`Positive = ${pos}\nNegative = ${neg}\nZero = ${zero}`)},'Each element enters exactly one branch of the ladder.','Using >=0 counts zero as positive.','Calculate the percentage of each category.');
add(32,'Count odd and even values','Write a program to find number of odd and even from given array.','Array filtering','The remainder modulo 2 identifies even values. Iterate over the array and increment either the even or odd counter. Zero is even and negative integers follow the same rule.','n (1–10), followed by n integers (−10000 to 10000).','6 1 2 3 4 0 -7','4 2 4 6 8','Read array|Initialize counters|Evaluate each remainder|Increment corresponding counter|Print',R`${arrayBody}
int even=0,odd=0;
for (int i=0;i<n;i++) {
    if (a[i]%2==0) even++;
    else odd++;
}
printf("Even = %d\nOdd = %d\n", even,odd);`,(s,t)=>{let a=getArray(s),even=0,odd=0;for(let i=0;i<a.length;i++){if(a[i]%2===0)even++;else odd++;t('Classify',{array:a,i,remainder:a[i]%2,even,odd},'','if (a[i]%2')}out(t,`Even = ${even}\nOdd = ${odd}`)},'The counters sum to n because each integer is odd or even.','Do not test odd using remainder == 1 for negative inputs.','Create a separate array containing only the even values.');
add(33,'Sort n numbers using array','Write a program to sort given n number using array.','Bubble sort','Bubble sort compares adjacent elements and swaps them when they are out of order. After each full pass the largest unsorted value reaches its final position. The inner bound shrinks on subsequent passes.','n (1–10), followed by n integers (−10000 to 10000).','5 50 20 40 10 30','4 -1 2 -1 0','Read array|Repeat passes|Compare adjacent pair|Swap if left is greater|Display sorted array',R`${arrayBody}
for (int pass=0;pass<n-1;pass++) {
    for (int j=0;j<n-1-pass;j++) {
        if (a[j]>a[j+1]) {
            int temp=a[j]; a[j]=a[j+1]; a[j+1]=temp;
        }
    }
}
for (int i=0;i<n;i++) printf("%s%d", i?" ":"", a[i]);
putchar('\n');`,(s,t)=>{let a=getArray(s);for(let p=0;p<a.length-1;p++)for(let j=0;j<a.length-1-p;j++){let swap=a[j]>a[j+1];t('Compare adjacent elements',{array:[...a],pass:p+1,i:j,j:j+1,swap},'','if (a[j]>');if(swap){[a[j],a[j+1]]=[a[j+1],a[j]];t('Swap',{array:[...a],i:j,j:j+1},'','int temp')}}out(t,a.join(' '))},'After pass p, the last p elements are already in their final positions.','Using j<n in the inner loop reads a[j+1] outside the array.','Change the comparison to sort in descending order.');
add(34,'Read matrix and display transpose','Write a program to read matrix, display original and transpose of matrix.','Two-dimensional arrays','A matrix stores rows and columns. Transposing swaps their roles: the element at row i, column j of the original becomes row j, column i in the transpose. A 2×3 matrix becomes 3×2.','Rows r, columns c (1–4 each), then r*c integers in row-major order (−10000 to 10000).','2 3 1 2 3 4 5 6','3 1 7 8 9','Read dimensions|Read matrix row by row|Print original|Swap loop order and indices|Print transpose',R`int r,c,a[4][4];
if (scanf("%d%d", &r,&c)!=2 || r<1 || r>4 || c<1 || c>4) return 1;
for (int i=0;i<r;i++) for (int j=0;j<c;j++) if (scanf("%d", &a[i][j])!=1 || a[i][j]<-10000 || a[i][j]>10000) return 1;
puts("Original:");
for (int i=0;i<r;i++) { for (int j=0;j<c;j++) printf("%s%d",j?" ":"",a[i][j]); puts(""); }
puts("Transpose:");
for (int j=0;j<c;j++) { for (int i=0;i<r;i++) printf("%s%d",i?" ":"",a[i][j]); puts(""); }`,(s,t)=>{let raw=s.trim().split(/\s+/);if(raw.some(x=>!/^[-+]?\d+$/.test(x)))bad();let v=raw.map(Number),r=v.shift(),c=v.shift();if(!Number.isInteger(r)||!Number.isInteger(c)||r<1||r>4||c<1||c>4||v.length!==r*c||v.some(x=>!Number.isInteger(x)||Math.abs(x)>10000))bad();let a=Array.from({length:r},(_,i)=>v.slice(i*c,(i+1)*c));t('Original matrix',{matrix:a},'Original:\n'+a.map(x=>x.join(' ')).join('\n')+'\n','puts("Original');let b=Array.from({length:c},()=>[]);t('Start transpose',{matrix:a},'Transpose:\n','puts("Transpose');for(let j=0;j<c;j++){for(let i=0;i<r;i++){b[j].push(a[i][j]);t('Move element',{i,j,matrix:b.map(row=>[...row]),value:a[i][j]},(i?' ':'')+a[i][j],'printf("%s%d",i?')}t('End row',{j},'\n','puts("")')}},'Transpose uses a[i][j] while traversing columns first.','Do not assume the matrix must be square.','Store the transpose in a second array instead of printing it directly.');
add(35,'Copy one string to another','Write a program to copy one string to another string.','strcpy and null terminator','A C string is a char array terminated by the null character (\\0). strcpy copies the characters including that terminator. The destination must be large enough for all characters plus one.', 'One word, 1–40 printable ASCII characters, no spaces.','Hello','C','Read source string|Reserve destination storage|Copy using strcpy|Print destination',R`${stringBody}
char dest[41];
strcpy(dest,s);
printf("Copy = %s\n", dest);`,(s,t)=>{s=word(s);t('Source memory',{array:[...s,'\\0']},'','scanf');t('Copy including terminator',{source:s,destination:s,array:[...s,'\\0']},'','strcpy');out(t,'Copy = '+s)},'strcpy returns the destination pointer and copies through the terminating null.','A destination of length strlen(s) alone is too small.','Copy into another array and change its first character to verify the source is unchanged.','#include <string.h>');
add(36,'Concatenate two strings','Write a program to concatenate two strings.','strcat and capacity','Concatenation appends one string to the end of another. strcat replaces the first string’s terminating null with the first character of the second and writes a new null at the end. Destination capacity must fit both strings.','Two words, each 1–40 printable ASCII characters, separated by a space.','Hello World','C Lab','Read two strings|Locate end of first|Append second string|Write final null|Print combined string',R`char a[81],b[41];
if (scanf("%40s%40s",a,b)!=2) return 1;
strcat(a,b);
printf("Combined = %s\n", a);`,(s,t)=>{let [a,b]=words(s,2);t('Initial destination',{array:[...a,'\\0'],second:b},'','scanf');t('Append',{array:[...a,...b,'\\0'],length:a.length+b.length},'','strcat');out(t,'Combined = '+a+b)},'strcat does not automatically insert a space between words.','Using a 41-byte destination would be unsafe for two 40-character strings.','Join two words with an underscore between them.','#include <string.h>');
add(37,'String length using library function','Write a program to find length of given string.','strlen','strlen counts the characters before the first null terminator and returns size_t. It does not count the null itself. %zu is the correct printf format for size_t.','One word, 1–40 printable ASCII characters, no spaces.','Programming','A','Read string|Call strlen|Store size_t result|Print length',R`${stringBody}
size_t length=strlen(s);
printf("Length = %zu\n", length);`,(s,t)=>{s=word(s);t('String storage',{array:[...s,'\\0']},'','scanf');t('Count before terminator',{length:s.length},'','strlen');out(t,'Length = '+s.length)},'strlen gives the length of the string, not the capacity of the array.','sizeof(s) is 41 for this array, regardless of how many characters were entered.','Compare strlen(s) with sizeof(s).','#include <string.h>');
add(38,'String length without library function','Write a program to find length of given string without using string function.','Character traversal','A string ends at the first null character. Start a counter at zero and advance while s[i] is not null. The index at termination is the length.','One word, 1–40 printable ASCII characters, no spaces.','Computer','Z','Read string|Initialize i=0|Test current character|Increment until null|Print i',R`${stringBody}
int i=0;
while (s[i]!='\0') i++;
printf("Length = %d\n", i);`,(s,t)=>{s=word(s);let a=[...s,'\\0'];for(let i=0;i<s.length;i++)t('Count character',{array:a,i,character:s[i],count:i+1},'','while');t('Stop at null',{array:a,i:s.length},'','while');out(t,'Length = '+s.length)},'The loop stops before counting the null terminator.','Testing for the character \'0\' is different from testing for \'\\0\'.','Count the number of vowels during traversal.');
add(39,'String copy without library function','Write a program to copy one string to another string without using string function.','Manual copying','Copy one character at a time from the source into the destination at the same index. After the loop, explicitly write the null terminator so the destination is a valid C string.','One word, 1–40 printable ASCII characters, no spaces.','Learn','C','Read source|Copy characters one by one|Write null terminator|Print destination',R`${stringBody}
char dest[41];
int i=0;
while (s[i]!='\0') { dest[i]=s[i]; i++; }
dest[i]='\0';
printf("Copy = %s\n", dest);`,(s,t)=>{s=word(s);let a=[];for(let i=0;i<s.length;i++){a.push(s[i]);t('Copy one character',{i,source:s,array:[...a]},'','dest[i]=s[i]')}a.push('\\0');t('Terminate destination',{array:a},'','dest[i]=');out(t,'Copy = '+s)},'Copying the terminator is essential for safe string printing.','Without a terminating null, printf may read beyond the array.','Write a version that copies only the first three characters.');
add(40,'Compare two strings','Write a program to compare two strings.','strcmp and lexicographic order','strcmp compares corresponding unsigned character values until they differ or both reach the null terminator. It returns zero for equal strings, a negative value if the first precedes the second, and positive otherwise.','Two words, each 1–40 printable ASCII characters.','apple apply','same same','Read strings|Compare corresponding characters|Determine sign of strcmp|Report ordering',R`${twoStrings}
int result=strcmp(a,b);
if (result==0) puts("Equal");
else if (result<0) puts("First comes before second");
else puts("First comes after second");`,(s,t)=>{let [a,b]=words(s,2);for(let i=0;i<=Math.min(a.length,b.length);i++){let x=a[i]||'\\0',y=b[i]||'\\0';t('Compare characters',{i,first:x,second:y},'','strcmp');if(x!==y||i===Math.min(a.length,b.length))break}out(t,a===b?'Equal':a<b?'First comes before second':'First comes after second')},'Only the sign of strcmp is specified, not an exact return value such as -1.','Using a==b compares array addresses after decay, not text content.','Make a case-insensitive comparison using lowercase copies.','#include <string.h>');
add(41,'Reverse a string','Write a program to reverse a given string.','String indexing and swaps','Find the length, then swap characters at opposite ends. Move the left index forward and right index backward until they meet. Keep the null terminator at the original end.','One word, 1–40 printable ASCII characters.','hello','A','Read word|Find length|Swap opposite characters|Stop at midpoint|Print reversed string',R`${stringBody}
size_t n=strlen(s);
for (size_t i=0;i<n/2;i++) {
    char temp=s[i]; s[i]=s[n-1-i]; s[n-1-i]=temp;
}
printf("Reverse = %s\n", s);`,(s,t)=>{let a=[...word(s)],n=a.length;for(let i=0;i<Math.floor(n/2);i++){let j=n-1-i;[a[i],a[j]]=[a[j],a[i]];t('Swap opposite characters',{i,j,array:[...a,'\\0']},'','char temp')}out(t,'Reverse = '+a.join(''))},'The last character is at index n-1, not n, because n is the null index.','strrev is not a standard C library function.','Reverse only the first half of a word.','#include <string.h>');
add(42,'String palindrome','Write a program to find given string is palindrome or not.','Symmetric comparison','A string is a palindrome if corresponding characters from each end are equal. Compare only half of the string; if any pair differs, stop early. This example is case-sensitive.','One word, 1–40 printable ASCII characters.','madam','hello','Read word|Compute length|Compare symmetric pairs|Break on mismatch|Report result',R`${stringBody}
size_t n=strlen(s);
int palindrome=1;
for (size_t i=0;i<n/2;i++) {
    if (s[i]!=s[n-1-i]) { palindrome=0; break; }
}
puts(palindrome ? "Palindrome" : "Not palindrome");`,(s,t)=>{s=word(s);let p=true;for(let i=0;i<Math.floor(s.length/2);i++){let j=s.length-1-i;p=s[i]===s[j];t('Compare pair',{array:[...s,'\\0'],i,j,equal:p},'','if (s[i]!=');if(!p)break}out(t,p?'Palindrome':'Not palindrome')},'Comparing symmetric pairs avoids allocating a second reversed string.','Case matters: Madam is not equal to madaM under this rule.','Ignore case by applying tolower to each compared character.','#include <string.h>');
add(43,'Convert a string to uppercase','Write a program to convert a given string into upper case string.','Character conversion loop','Traverse the string until its null terminator and apply toupper to each character. The conversion is done in place, so the array now contains the modified string.','One word, 1–40 printable ASCII characters.','cLab123','ABC','Read word|Visit each character|Apply toupper|Stop at null|Print updated string',R`${stringBody}
for (int i=0;s[i]!='\0';i++) s[i]=(char)toupper((unsigned char)s[i]);
printf("Uppercase = %s\n", s);`,(s,t)=>{let a=[...word(s)];for(let i=0;i<a.length;i++){let old=a[i];a[i]=old.toUpperCase();t('Convert character',{i,before:old,after:a[i],array:[...a,'\\0']},'','toupper')}out(t,'Uppercase = '+a.join(''))},'toupper leaves digits, punctuation and uppercase letters unchanged.','Do not use nonstandard strupr if portability matters.','Write a lowercase conversion loop.','#include <ctype.h>');
add(44,'Odd or even using user-defined function','Write a user defined function (UDF) to print whether entered number is odd or even.','Function declaration, definition and call','A user-defined function groups reusable behavior under a name. The parameter receives a copy of the caller’s argument. Here showParity returns void because its purpose is printing, not returning a value.','One integer (−10000 to 10000).','12','-9','Read integer in main|Call showParity(n)|Test remainder inside function|Print classification|Return to main',R`int n;
${readInt('n',-10000,10000)}
showParity(n);`,(s,t)=>{let n=N(s,-10000,10000);t('Call function',{stack:['main','showParity'],parameter:n},'','showParity(n)');t('Evaluate remainder',{remainder:n%2},'','if (x%2');t('Function output','Return to main',(n%2===0?'Even':'Odd')+'\n','puts')},'The function receives a copy of n; its parameter x is local.','Calling a function with the wrong number or type of arguments is incorrect.','Change the function to return 1 for even and 0 for odd instead of printing.','',R`void showParity(int x) {
    if (x%2==0) puts("Even");
    else puts("Odd");
}`);
add(45,'Sum of first n numbers using UDF','Write a program to add first n numbers using user defined function (UDF).','Returning values','A function can take n as an argument, calculate a sum in local variables and return the result. main can then use the returned integer without knowing the internal implementation.','One integer n (0–50).','6','0','Read n|Call sumN(n)|Accumulate inside function|Return sum|Print in main',R`int n;
${readInt('n',0,50)}
int result=sumN(n);
printf("Sum = %d\n", result);`,(s,t)=>{let n=N(s,0,50),sum=0;t('Function call',{stack:['main','sumN'],n},'','sumN(n)');for(let i=1;i<=n;i++){sum+=i;t('Local accumulation',{i,sum},'','sum+=i')}t('Return value',{result:sum,stack:['main']},'','return sum');out(t,'Sum = '+sum)},'return transfers the value back to the caller.','A function declared int must return an appropriate integer value.','Implement a recursive sumN with base case n==0.','',R`int sumN(int n) {
    int sum=0;
    for (int i=1;i<=n;i++) sum+=i;
    return sum;
}`);
add(46,'Average of first n numbers using UDF','Write a program to find out average of first n numbers using user defined function (UDF).','Function return type and casting','The first n positive integers have a sum that can be calculated in a loop. Dividing by n yields the average. The return type double preserves fractions; a cast ensures floating-point division. n must be at least 1.','One integer n (1–50).','6','1','Read positive n|Call averageN|Accumulate values|Cast sum to double and divide|Return and print',R`int n;
${readInt('n',1,50)}
printf("Average = %.2f\n", averageN(n));`,(s,t)=>{let n=N(s,1,50),sum=0;t('Call averageN',{stack:['main','averageN'],n},'','averageN(n)');for(let i=1;i<=n;i++){sum+=i;t('Add',{i,sum},'','sum+=i')}t('Return double',`${sum}/${n} = ${sum/n}`,'','return (double)');out(t,'Average = '+fmt(sum/n))},'Casting the numerator before division avoids integer truncation.','n=0 is invalid because division by zero is undefined.','Reuse sumN from Practical 45 inside averageN.','',R`double averageN(int n) {
    int sum=0;
    for (int i=1;i<=n;i++) sum+=i;
    return (double)sum/n;
}`);
add(47,'Declare and access student structure','Write a program to declare structure student having member’s grade, name and roll number and access them in various ways.','Structure members and arrow operator','A structure groups heterogeneous fields into one type. Access a member through a structure variable with the dot operator. If a pointer points to a structure, use -> to access its members.','Name (one word, 1–40 ASCII chars), roll (1–10000), grade (one non-space ASCII character).','Asha 12 A','Ravi 7 B','Declare struct Student|Read members|Access with dot|Create pointer|Access with arrow',R`struct Student s;
if (scanf("%40s%d %c", s.name,&s.roll,&s.grade)!=3 || s.roll<1 || s.roll>10000) return 1;
struct Student *p=&s;
printf("Name = %s\nRoll = %d\nGrade = %c\n", s.name,s.roll,s.grade);
printf("Through pointer: %s %d %c\n", p->name,p->roll,p->grade);`,(s,t)=>{let [name,r,grade]=words(s,3),roll=N(r,1,10000);grade=char(grade);t('Student record',{name,roll,grade},'','scanf');t('Dot access',{name,roll,grade},`Name = ${name}\nRoll = ${roll}\nGrade = ${grade}\n`,'s.name,s.roll');t('Pointer alias',{p:'&s',name,roll,grade},`Through pointer: ${name} ${roll} ${grade}\n`,'p->name')},'p->name is shorthand for (*p).name.','The structure tag alone does not allocate a student record.','Add a marks member and display it using both access forms.','',R`struct Student { char name[41]; int roll; char grade; };`);
add(48,'Highest marks using nested structures','Write a program using structure to get name, roll number, and marks of a student’s of a class and find out who got highest marks. Use concept of structure within structure.','Nested structures and array of records','An outer Student structure contains an inner Marks structure. Store several students in an array, then compare each nested marks.total field. In a tie, this program reports the first student with the highest marks.','n (1–5), then n records: name (one word), roll (1–10000), marks (0–100).','3 Asha 1 78 Ravi 2 92 Mira 3 85','2 A 1 80 B 2 80','Read number of records|Read nested member fields|Initialize best index|Compare marks|Print highest-scoring student',R`int n;
struct Student s[5];
${readInt('n',1,5)}
for (int i=0;i<n;i++) {
    if (scanf("%40s%d%d", s[i].name,&s[i].roll,&s[i].marks.total)!=3 || s[i].roll<1 || s[i].roll>10000 || s[i].marks.total<0 || s[i].marks.total>100) return 1;
}
int best=0;
for (int i=1;i<n;i++) if (s[i].marks.total>s[best].marks.total) best=i;
printf("Highest = %s %d %d\n", s[best].name,s[best].roll,s[best].marks.total);`,(s,t)=>{let a=s.trim().split(/\s+/),n=N(a.shift(),1,5);if(a.length!==n*3)bad();let records=[];for(let i=0;i<n;i++){let name=word(a[i*3]),roll=N(a[i*3+1],1,10000),marks=N(a[i*3+2],0,100);records.push({name,roll,marks});t('Read nested record',{i,name,roll,marks},'','scanf')}let best=0;for(let i=1;i<n;i++){if(records[i].marks>records[best].marks)best=i;t('Compare marks',{i,best,highest:records[best].marks},'','if (s[i].marks')}let b=records[best];out(t,`Highest = ${b.name} ${b.roll} ${b.marks}`)},'Use consecutive dot operators to access a nested field: s[i].marks.total.','Using >= instead of > changes the tie policy to the last matching record.','Report every student tied for the highest marks.','',R`struct Marks { int total; };
struct Student { char name[41]; int roll; struct Marks marks; };`);
add(49,'Employee structure with functions','Write a program to create an employee structure having member’s name, salary, Get data in employee structure through one function and display data using another function. Use concept of struct and function.','Returning and passing structures','A function can return a structure by value, and another can receive a copy as an argument. Here getEmployee reads a record into a local variable, returns it, and showEmployee prints the members.','Name (one word, 1–40 ASCII chars), salary (integer 0–1000000).','Neha 25000','Raj 0','Call getEmployee|Read name and salary|Return employee record|Call showEmployee|Display fields',R`struct Employee e=getEmployee();
if (e.salary<0) return 1;
showEmployee(e);`,(s,t)=>{let [name,x]=words(s,2),salary=N(x,0,1000000);t('Input function',{stack:['main','getEmployee'],name,salary},'','scanf');t('Return structure',{name,salary},'','return e');t('Display function',{stack:['main','showEmployee'],name,salary},`Employee = ${name}\nSalary = ${salary}\n`,'printf')},'Passing a structure by value copies its member values.','A local struct can safely be returned by value, but a pointer to that local object would be invalid after return.','Add an employee ID and a function that computes annual salary.','',R`struct Employee { char name[41]; int salary; };
struct Employee getEmployee(void) {
    struct Employee e={"",-1};
    if (scanf("%40s%d", e.name,&e.salary)!=2 || e.salary<0 || e.salary>1000000) e.salary=-1;
    return e;
}
void showEmployee(struct Employee e) {
    printf("Employee = %s\nSalary = %d\n", e.name,e.salary);
}`);
add(50,'Declare and use pointer variables','Write a program to declare and use pointer variables.','Address and dereference','A pointer stores an address. &x produces the address of x; int *p declares a pointer to int; *p accesses the object pointed to. Writing through p changes x. The simulator uses symbolic addresses, not actual machine addresses.','Two integers: initial x and new value (−10000 to 10000).','10 25','-5 0','Read x and new value|Store &x in p|Read *p|Write new value through p|Observe x',R`int x,value;
if (scanf("%d%d", &x,&value)!=2 || x<-10000 || x>10000 || value<-10000 || value>10000) return 1;
int *p=&x;
printf("Before: x = %d, *p = %d\n", x,*p);
*p=value;
printf("After: x = %d, *p = %d\n", x,*p);`,(s,t)=>{let [x,v]=nums(s,2);t('Address binding',{x,p:'&x',dereference:x},'','int *p');t('Read through pointer',{x,p:'&x'},`Before: x = ${x}, *p = ${x}\n`,'printf');x=v;t('Write through pointer',{x,p:'&x',dereference:x},'','*p=value');t('Read again',{x,p:'&x'},`After: x = ${x}, *p = ${x}\n`,'printf("After')},'p and *p have different meanings: address versus pointed-to value.','Dereferencing an uninitialized or null pointer is invalid.','Create a second pointer to x and observe both aliases.');
add(51,'Swap by value and through pointers','Write a program to swap two values with help of call by value and call by reference.','Function arguments and pointer parameters','C passes all arguments by value. A function receiving ordinary integers changes only local copies. Passing copies of addresses allows a function to modify the caller’s objects through dereferencing; this is commonly called call by reference in introductory C courses.','Two integers a b (−10000 to 10000).','10 20','-1 0','Read a and b|Call swapValue with copies|Observe caller unchanged|Call swapAddress with addresses|Observe caller swapped',R`int a,b;
${readPair}
swapValue(a,b);
printf("After value: %d %d\n", a,b);
swapAddress(&a,&b);
printf("After address: %d %d\n", a,b);`,(s,t)=>{let [a,b]=nums(s,2);t('Call by value',{caller:[a,b],local:[a,b]},'','swapValue(a,b)');t('Swap local copies',{caller:[a,b],local:[b,a]},'','int temp=x');t('Return to caller',{a,b},`After value: ${a} ${b}\n`,'printf("After value');t('Pass addresses',{x:'&a',y:'&b'},'','swapAddress(&a');[a,b]=[b,a];t('Write through pointers',{a,b},'','int temp=*x');t('Return to caller',{a,b},`After address: ${a} ${b}\n`,'printf("After address')},'The pointer itself is copied, but both copies refer to the same caller object.','Passing a and b to a function expecting int* is a type error.','Write a function that updates both minimum and maximum using pointers.','',R`void swapValue(int x,int y) { int temp=x; x=y; y=temp; (void)x; (void)y; }
void swapAddress(int *x,int *y) { int temp=*x; *x=*y; *y=temp; }`);
add(52,'Find string length using pointer','Write a program to find length of string using pointer and without using string functions.','Pointer traversal','In most expressions an array name converts to a pointer to its first element. Incrementing a char pointer advances to the next character. Stop when the dereferenced character is the terminating null.','One word, 1–40 printable ASCII characters.','Pointer','X','Read word|Set pointer to first char|Check *p against null|Increment pointer and count|Print length',R`${stringBody}
char *p=s;
int count=0;
while (*p!='\0') { count++; p++; }
printf("Length = %d\n", count);`,(s,t)=>{s=word(s);for(let i=0;i<s.length;i++)t('Dereference and advance',{array:[...s,'\\0'],i,p:`&s[${i}]`,value:s[i],count:i+1},'','while (*p');t('Stop at null',{p:`&s[${s.length}]`,count:s.length},'','while (*p');out(t,'Length = '+s.length)},'p++ advances by the size of the pointed-to type; for char this is one byte.','Do not increment the array name itself; use a pointer variable.','Use a pointer to count the digits in a string.');
add(53,'Write and read characters from file','Write a program to write the characters into file from standard input and then read the characters.','Text file and EOF','A FILE* refers to a stream. Open in w mode to create or truncate a file, write characters from standard input until EOF, close it, reopen in r mode and read until EOF. fgetc returns int so it can represent all unsigned char values and EOF.','One line of printable ASCII text, up to 80 characters (empty allowed). Input is treated as ending at EOF; no trailing newline is added.','Hello C lab','C','Open text file for writing|Read stdin until EOF|Write each character|Close and reopen for reading|Read and display characters',R`FILE *fp=fopen("characters.txt","w");
if (!fp) return 1;
int ch;
while ((ch=getchar())!=EOF) if (fputc(ch,fp)==EOF) { fclose(fp); return 1; }
if (fclose(fp)==EOF) return 1;
fp=fopen("characters.txt","r");
if (!fp) return 1;
while ((ch=fgetc(fp))!=EOF) putchar(ch);
if (ferror(fp)) { fclose(fp); return 1; }
fclose(fp);`,(s,t)=>{s=line(s);let file='';t('Open w',{file:'characters.txt',contents:''},'','fopen("characters.txt","w")');for(let c of s){file+=c;t('Write character',{character:c,file: 'characters.txt',contents:file},'','fputc')}t('Close and reopen r',{file:'characters.txt',contents:file},'','fopen("characters.txt","r")');for(let c of file)t('Read character',{character:c,file:'characters.txt',contents:file},c,'fgetc');t('EOF','Close file','','fclose')},'EOF is a sentinel, not a character to store in the file.','Using char for the return value of fgetc may confuse valid byte values with EOF.','Count how many characters were written.');
add(54,'Write and read integers from file','Write a program to write the integers into file from standard input and then read the integers.','Formatted file I/O','fprintf writes integers as text, separated by whitespace. fscanf reads integers back from a file. Always check the return value; a successful conversion of one integer returns 1.','n (1–10), then n integers (−10000 to 10000).','4 12 -5 0 8','1 42','Read count|Open file in w mode|Write integers with fprintf|Close and reopen r|Read with fscanf and print',R`int n,x;
${readInt('n',1,10)}
FILE *fp=fopen("integers.txt","w");
if (!fp) return 1;
for (int i=0;i<n;i++) {
    if (scanf("%d",&x)!=1 || fprintf(fp,"%d\n",x)<0) { fclose(fp); return 1; }
}
if (fclose(fp)==EOF) return 1;
fp=fopen("integers.txt","r");
if (!fp) return 1;
while (fscanf(fp,"%d",&x)==1) printf("%d\n",x);
fclose(fp);`,(s,t)=>{let a=getArray(s),f='';t('Open w',{file:'integers.txt',contents:''},'','fopen("integers.txt","w")');for(let x of a){f+=x+'\n';t('Write integer',{x,file:'integers.txt',contents:f},'','fprintf')}t('Reopen r',{file:'integers.txt',contents:f},'','fopen("integers.txt","r")');for(let x of a)t('Read integer',{x,file:'integers.txt',contents:f},x+'\n','fscanf')},'The file contains human-readable digits, not binary int representations.','Do not use while(!feof(fp)); it tests too late to know whether a read succeeded.','Read the file again and calculate its sum.');
add(55,'Store n student records','Write a program that creates the structure of student and Scan the data of n students and store.','Structures and persistent storage','A student structure holds name, roll and marks. An array stores n records in memory. This solution also writes the records to a text file so that they persist beyond program termination; the syllabus does not specify a storage format.','n (1–5), then n records: name (one word), roll (1–10000), marks (0–100).','2 Asha 1 85 Ravi 2 92','1 Mira 3 100','Declare record type|Read n records into array|Open students.txt|Write each record|Close and confirm storage',R`int n;
struct Student s[5];
${readInt('n',1,5)}
for (int i=0;i<n;i++) if (scanf("%40s%d%d",s[i].name,&s[i].roll,&s[i].marks)!=3 || s[i].roll<1 || s[i].roll>10000 || s[i].marks<0 || s[i].marks>100) return 1;
FILE *fp=fopen("students.txt","w");
if (!fp) return 1;
for (int i=0;i<n;i++) if (fprintf(fp,"%s %d %d\n",s[i].name,s[i].roll,s[i].marks)<0) { fclose(fp); return 1; }
if (fclose(fp)==EOF) return 1;
printf("Stored %d records\n",n);`,(s,t)=>{let a=s.trim().split(/\s+/),n=N(a.shift(),1,5);if(a.length!==n*3)bad();let r=[];for(let i=0;i<n;i++){let name=word(a[i*3]),roll=N(a[i*3+1],1,10000),marks=N(a[i*3+2],0,100);r.push({name,roll,marks});t('Read student',{i,name,roll,marks},'','scanf')}let f='';t('Open file',{file:'students.txt',contents:f},'','fopen');for(let q of r){f+=`${q.name} ${q.roll} ${q.marks}\n`;t('Write record',{...q,file:'students.txt',contents:f},'','fprintf')}out(t,`Stored ${n} records`)},'An array of structures organizes many records; text serialization makes them readable later.','Opening with w replaces old content. Use a separate append feature if retention is needed.','Add a function to read the stored records and display them.','',R`struct Student { char name[41]; int roll,marks; };`);
add(56,'Copy contents of one file into another','Write a program that copies the contents of one file into another.','File copying and binary streams','Open the existing source in rb mode and the destination in wb mode. Copy one byte at a time until EOF. Binary mode preserves bytes without text newline translation. The simulator provides a virtual source file; the actual C program needs source.txt in its working directory.','Virtual source.txt contents: one printable ASCII line, up to 80 characters.','C programming','Copy me','Open source for reading|Open destination for writing|Read and write each byte|Check read/write errors|Close files',R`FILE *src=fopen("source.txt","rb");
if (!src) return 1;
FILE *dst=fopen("destination.txt","wb");
if (!dst) { fclose(src); return 1; }
int ch;
while ((ch=fgetc(src))!=EOF) if (fputc(ch,dst)==EOF) { fclose(src); fclose(dst); return 1; }
int failed=ferror(src);
if (fclose(src)==EOF) failed=1;
if (fclose(dst)==EOF) failed=1;
if (failed) return 1;
puts("Copy complete");`,(s,t)=>{let source=line(s),dest='';t('Open streams',{source,destination:dest},'','fopen');for(let c of source){dest+=c;t('Copy byte',{character:c,source,destination:dest},'','fputc')}t('EOF and close',{source,destination:dest},'','fclose');out(t,'Copy complete')},'wb truncates the destination; use distinct source and destination filenames.','Opening the same file as both source and destination can destroy its contents.','Count the copied bytes and report the count.');
add(57,'Append contents of one file to another','Write a program that appends the content of file at the end of the other.','Append mode and file position','Append mode ab writes each new byte at the end of the destination without removing existing content. Read the source byte by byte and append it. No separator is inserted automatically. The real program reads source.txt and appends to destination.txt.','Two lines: existing destination content, then source content; each up to 80 printable ASCII characters.','Hello\n World','C\n Lab','Open source in rb|Open destination in ab|Preserve old content|Append each byte|Close and confirm',R`FILE *src=fopen("source.txt","rb");
if (!src) return 1;
FILE *dst=fopen("destination.txt","ab");
if (!dst) { fclose(src); return 1; }
int ch;
while ((ch=fgetc(src))!=EOF) if (fputc(ch,dst)==EOF) { fclose(src); fclose(dst); return 1; }
int failed=ferror(src);
if (fclose(src)==EOF) failed=1;
if (fclose(dst)==EOF) failed=1;
if (failed) return 1;
puts("Append complete");`,(s,t)=>{let a=s.split('\n');if(a.length!==2)bad();let dest=line(a[0]),source=line(a[1]);t('Open append',{source,destination:dest},'','fopen');for(let c of source){dest+=c;t('Append byte',{character:c,source,destination:dest},'','fputc')}t('Close files',{source,destination:dest},'','fclose');out(t,'Append complete')},'ab preserves old content and does not automatically add spaces or newlines.','Using wb instead of ab overwrites existing data. Never append a file to itself.','Insert a newline between old and new content before appending.');
const first={id:1,title:'Print your address',aim:'Write a program to print your address.',topic:'Program structure and printf',concept:'Display a fictional postal address with printf and newline escape sequences.'};
const all=[first,...lessons];
const groups=[['Basic C programming',1,11],['Decision-making',12,18],['Loops and patterns',19,26],['Arrays and matrices',27,34],['Strings',35,43],['Functions',44,46],['Structures',47,49],['Pointers',50,52],['File handling',53,57]];
function trace(l,input){const frames=[{label:'Ready',state:'Before the modeled operation',output:'',line:-1}];let output='';const code=l.source.trimEnd().split('\n');l.simulate(input,(label,state,append='',hint='')=>{output+=append;let index=hint?code.findIndex(x=>x.includes(hint)):-1;if(label==='Print result'&&hint==='printf'){const matches=code.map((x,i)=>/\b(?:printf|puts|putchar)\(/.test(x)?i:-1).filter(i=>i>=0);index=matches.length===1?matches[0]:-1;}frames.push({label,state:typeof state==='object'?JSON.parse(JSON.stringify(state)):state,output,line:index})});return frames}
const api={all,groups,trace};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.FOP=api;
})(typeof window!=='undefined'?window:globalThis);
