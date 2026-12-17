import java.util.Scanner;
public class Main {
    static class Person {
        String name; int age;
        Person(String n,int a){name=n;age=a;}
        void display(){System.out.println(name+": "+age);}
    }
    public static void main(String[] args) throws Exception {
        Scanner sc = new Scanner(System.in);
        String name = sc.next(); int age = sc.nextInt();
        Person p = new Person(name,age);
        p.display();
    }
}
