import java.util.*;
public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        double meters = sc.nextDouble();
        double feet = meters * 3.280839895;
        System.out.printf(Locale.US, "%.2f feet%n", feet);
    }
}
