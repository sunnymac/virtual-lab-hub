import java.util.*;
public class Main {
    static class Area {
        double areaCircle(double r) { return Math.PI*r*r; }
    }
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        Area a = new Area();
        double r=sc.nextDouble();
        if(r<0) {System.out.println("Invalid radius"); return;}
        System.out.printf(Locale.US,"Area: %.2f%n",a.areaCircle(r));
    }
}
