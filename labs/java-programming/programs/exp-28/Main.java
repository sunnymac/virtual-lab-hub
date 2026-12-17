import java.io.*;
public class Main {
    public static void main(String[] args) throws Exception {
        try(BufferedReader in=new BufferedReader(new InputStreamReader(System.in))){
            String name=in.readLine();int age=Integer.parseInt(in.readLine());
            if(name==null||name.isBlank()||name.contains("|")||age<0||age>120)throw new IllegalArgumentException("Invalid details");
            try(BufferedWriter w=new BufferedWriter(new FileWriter("records.txt",true))){w.write(name+"|"+age);w.newLine();}
            try(BufferedReader r=new BufferedReader(new FileReader("records.txt"))){String line;while((line=r.readLine())!=null)System.out.println(line);}
        }catch(IOException|IllegalArgumentException e){System.out.println("Error: "+e.getMessage());}
    }
}
