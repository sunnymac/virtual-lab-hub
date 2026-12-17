import shop.*;
public class Main {
    public static void main(String[] args) throws Exception {
        Customer c=new Customer("Asha"); Product p=new Product("Book",200);
        Order o=new Order(c,p,2); System.out.println(o.summary());
    }
}
