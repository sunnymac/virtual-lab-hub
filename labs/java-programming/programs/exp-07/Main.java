import java.util.Scanner;
public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt(); int[] a = new int[n];
        for (int i=0;i<n;i++) a[i]=sc.nextInt();
        for (int i=0;i<n;i++) {
            long sum=0;
            for (int j=i;j<n;j++) {
                sum+=a[j];
                if(sum==0){System.out.println("Found: "+i+" to "+j); return;}
            }
        }
        System.out.println("Not found");
    }
}
