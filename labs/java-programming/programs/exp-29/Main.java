import java.io.*;
import java.nio.file.*;
public class Main {
    public static void main(String[] args) throws Exception {
        Path source=Path.of("source.txt"), backup=Path.of("backup.txt");
        if(!Files.exists(source))Files.writeString(source,"Java backup demo");
        if(Files.exists(backup)){System.out.println("Backup exists");return;}
        long total=0;
        try(InputStream in=Files.newInputStream(source);OutputStream out=Files.newOutputStream(backup,StandardOpenOption.CREATE_NEW)){
            byte[] buf=new byte[4];int n;
            while((n=in.read(buf))!=-1){out.write(buf,0,n);total+=n;}
        }
        System.out.println("Copied bytes: "+total);
    }
}
