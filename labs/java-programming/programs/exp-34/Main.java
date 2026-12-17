import java.util.Locale;
public class Main {
    abstract static class Shape {abstract double area();}
    static class Circle extends Shape{double r;Circle(double r){this.r=r;}double area(){return Math.PI*r*r;}}
    static class Square extends Shape{double s;Square(double s){this.s=s;}double area(){return s*s;}}
    public static void main(String[] args) throws Exception {
        Shape[] shapes={new Circle(2),new Square(3)};for(Shape s:shapes)System.out.printf(Locale.US,"%.2f%n",s.area());
    }
}
