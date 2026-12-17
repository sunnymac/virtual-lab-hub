import java.util.Stack;
public class Main {
    public static void main(String[] args) throws Exception {
        Stack<String> history=new Stack<>();
        history.push("Home");history.push("Courses");history.push("Java");
        System.out.println("Current: "+history.peek());
        if(history.size()>1)history.pop();
        System.out.println("Back: "+history.peek());
    }
}
