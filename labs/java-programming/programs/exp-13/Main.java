import java.util.*;
public class Main {
    public static void main(String[] args) throws Exception {
        Scanner sc=new Scanner(System.in);
        String p=sc.nextLine(), query=sc.nextLine();
        String[] words=p.trim().isEmpty()?new String[0]:p.trim().split("[^A-Za-z0-9_]+");
        long wc=Arrays.stream(words).filter(w->!w.isEmpty()).count();
        long sentences=Arrays.stream(p.split("[.!?]+")).filter(s->!s.trim().isEmpty()).count();
        Map<Character,Integer> freq=new TreeMap<>();
        for(char c:p.toCharArray()) if(!Character.isWhitespace(c)) freq.merge(c,1,Integer::sum);
        long matches=Arrays.stream(words).filter(w->w.equalsIgnoreCase(query)).count();
        System.out.println("Sentences: "+sentences+" Words: "+wc);
        System.out.println(freq); System.out.println("Matches: "+matches);
    }
}
