import java.util.Scanner;
public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        String s = sc.next();
        if (!s.matches("[A-Za-z]")) System.out.println("Invalid letter");
        else if ("aeiou".indexOf(Character.toLowerCase(s.charAt(0))) >= 0)
            System.out.println("Vowel");
        else System.out.println("Consonant");
    }
}
