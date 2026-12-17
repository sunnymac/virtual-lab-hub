import java.util.ArrayList;
public class Main {
    public static void main(String[] args) throws Exception {
        ArrayList<String> fruits=new ArrayList<>();
        fruits.add("Apple");fruits.add("Mango");fruits.add("Banana");
        fruits.set(1,"Orange");fruits.remove("Apple");
        System.out.println(fruits);
    }
}
