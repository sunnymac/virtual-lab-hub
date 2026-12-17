import java.util.*;
import java.nio.file.*;
public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc=new Scanner(System.in);
        String line=sc.nextLine().trim();
        String[] words=line.isEmpty()?new String[0]:line.split("\\s+");
        Arrays.sort(words,Comparator.comparingInt(String::length).reversed().thenComparing(Comparator.naturalOrder()));
        String result=String.join(" ",words);
        Files.writeString(Path.of("sorted.txt"),result);
        System.out.println(result);
    }
}
