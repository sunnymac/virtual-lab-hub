import java.util.Scanner;
public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        double a = sc.nextDouble(), b = sc.nextDouble();
        String op = sc.next();
        switch (op) {
            case "+": System.out.println(a + b); break;
            case "-": System.out.println(a - b); break;
            case "%": System.out.println(b == 0 ? "Invalid divisor" : a % b); break;
            case "^": System.out.println(Math.pow(a, b)); break;
            case "sqrt": System.out.println(a < 0 ? "Invalid square root" : Math.sqrt(a)); break;
            default: System.out.println("Invalid operator");
        }
    }
}
