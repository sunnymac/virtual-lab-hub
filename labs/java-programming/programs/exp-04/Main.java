import java.util.Scanner;
public class Main {
    public static void main(String[] args) throws Exception {
        for (int n = 0; n < 16; n++) {
            int[] bits = new int[4];
            for (int j = 0; j < 4; j++) bits[j] = (n >> (3-j)) & 1;
            System.out.printf("%2d: %d%d%d%d%n", n,bits[0],bits[1],bits[2],bits[3]);
        }
        Scanner sc = new Scanner(System.in);
        int a = sc.nextInt(), b = sc.nextInt();
        System.out.println("Sum: " + (a+b));
        System.out.println("AND: " + (a&b) + " OR: " + (a|b) + " XOR: " + (a^b));
    }
}
