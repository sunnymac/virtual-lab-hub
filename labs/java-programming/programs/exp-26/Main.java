import java.util.Scanner;
public class Main {
    static class InvalidNumber extends Exception {InvalidNumber(){super("Invalid number");}}
    static class ZeroDivisor extends Exception {ZeroDivisor(){super("Division by zero");}}
    static class MathFunctions {
        double mean(double... x) throws InvalidNumber {if(x.length==0)throw new InvalidNumber();double sum=0;for(double v:x){if(!Double.isFinite(v))throw new InvalidNumber();sum+=v;}return sum/x.length;}
        double divide(double a,double b) throws InvalidNumber,ZeroDivisor {if(!Double.isFinite(a)||!Double.isFinite(b))throw new InvalidNumber();if(b==0)throw new ZeroDivisor();return a/b;}
    }
    public static void main(String[] args) throws Exception {
        Scanner sc=new Scanner(System.in);double a=sc.nextDouble(),b=sc.nextDouble();
        MathFunctions math=new MathFunctions();
        try {System.out.println("Mean: "+math.mean(a,b));System.out.println("Division: "+math.divide(a,b));}
        catch(InvalidNumber|ZeroDivisor ex){System.out.println(ex.getMessage());}
    }
}
