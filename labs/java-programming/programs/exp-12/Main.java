import java.util.Scanner;
public class Main {
    static int fib(int n){if(n<=1)return n;return fib(n-1)+fib(n-2);}
    public static void main(String[] args) throws Exception {
        Scanner sc=new Scanner(System.in);
        int n=sc.nextInt();
        if(n<0||n>25){System.out.println("Use 0 to 25 terms");return;}
        for(int i=0;i<n;i++) System.out.print((i==0?"":" ")+fib(i));
        System.out.println();
    }
}
