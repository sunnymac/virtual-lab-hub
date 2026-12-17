import java.util.*;
public class Main {
    public static void main(String[] args) throws Exception {
        List<Thread> workers=new ArrayList<>();
        for(int i=1;i<=3;i++){final int id=i;Thread t=new Thread(()->System.out.println("Handled request "+id));workers.add(t);t.start();}
        for(Thread t:workers)t.join();System.out.println("Server stopped");
    }
}
