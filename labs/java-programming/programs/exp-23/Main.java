import java.util.*;
public class Main {
    public static void main(String[] args) throws Exception {
        Queue<String> q=new ArrayDeque<>();
        q.offer("Asha");q.offer("Ravi");q.offer("Neha");
        System.out.println(q);System.out.println("Served: "+q.poll());System.out.println(q);
    }
}
