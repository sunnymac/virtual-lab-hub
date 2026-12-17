import java.util.Scanner;
public class Main {
    static class Student {
        String name; int marks;
        Student(String n,int m){name=n;marks=m;}
    }
    static Student higher(Student a,Student b){return a.marks>=b.marks?a:b;}
    public static void main(String[] args) throws Exception {
        Scanner sc=new Scanner(System.in);
        Student a=new Student(sc.next(),sc.nextInt());
        Student b=new Student(sc.next(),sc.nextInt());
        Student best=higher(a,b);
        System.out.println(best.name+": "+best.marks);
    }
}
