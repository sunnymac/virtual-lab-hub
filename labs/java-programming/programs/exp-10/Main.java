import java.util.Scanner;
public class Main {
    static class Book {
        String title; double price;
        Book(String title,double price){this.title=title;this.price=price;}
    }
    public static void main(String[] args) throws Exception {
        Scanner sc=new Scanner(System.in);
        String title=sc.nextLine(); double price=sc.nextDouble();
        Book b=new Book(title,price);
        System.out.println(b.title+": "+b.price);
    }
}
