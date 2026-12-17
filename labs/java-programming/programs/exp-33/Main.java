import java.io.*;
public class Main {
    static class Student implements Serializable {private static final long serialVersionUID=1L;String name;int marks;Student(String n,int m){name=n;marks=m;}}
    public static void main(String[] args) throws Exception {
        Student s=new Student("Asha",90);
        try(ObjectOutputStream out=new ObjectOutputStream(new FileOutputStream("student.bin"))){out.writeObject(s);}
        try(ObjectInputStream in=new ObjectInputStream(new FileInputStream("student.bin"))){Student copy=(Student)in.readObject();System.out.println(copy.name+": "+copy.marks);}
    }
}
