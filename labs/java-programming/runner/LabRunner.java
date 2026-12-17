import javax.tools.*;
import java.io.*;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.net.*;
import java.util.*;
import java.lang.reflect.*;

/** Browser-side bridge. Uses the JDK compiler, never a source-code simulation. */
public final class LabRunner {
    static final int LIMIT = 100_000;
    static class Bounded extends OutputStream {
        final ByteArrayOutputStream data = new ByteArrayOutputStream();
        boolean truncated;
        public synchronized void write(int b) { if(data.size()<LIMIT) data.write(b); else truncated=true; }
        public synchronized void write(byte[] b,int o,int n) {int k=Math.min(n,LIMIT-data.size()); if(k>0)data.write(b,o,k); if(k<n)truncated=true;}
        public synchronized String text(){return data.toString(StandardCharsets.UTF_8)+(truncated?"\n[Output truncated]":"");}
    }
    public static String run(String[] names,String[] sources,String input,String[] args) {
        PrintStream oldOut=System.out,oldErr=System.err; InputStream oldIn=System.in;
        Bounded b=new Bounded(); Path work=null; String status="Runtime error";
        try(PrintStream capture=new PrintStream(b,true,StandardCharsets.UTF_8)) {
            System.setOut(capture);System.setErr(capture);
            work=Files.createTempDirectory("java-lab-");
            Path classes=Files.createDirectory(work.resolve("classes"));
            JavaCompiler compiler=ToolProvider.getSystemJavaCompiler();
            if(compiler==null) throw new IllegalStateException("JDK compiler is not available in this runtime");
            List<String> options=new ArrayList<>(List.of("-encoding","UTF-8","-proc:none","-d",classes.toString()));
            if(names.length!=sources.length)throw new IllegalArgumentException("Source mismatch");
            for(int i=0;i<names.length;i++){
                if(!names[i].matches("(?:[A-Za-z_$][A-Za-z0-9_$]*/)*[A-Za-z_$][A-Za-z0-9_$]*\\.java"))throw new IllegalArgumentException("Invalid source filename");
                Path path=work.resolve(names[i]);Files.createDirectories(path.getParent());Files.writeString(path,sources[i]);options.add(path.toString());
            }
            int exit=compiler.run(null,capture,capture,options.toArray(new String[0]));
            if(exit!=0) return "Compilation failed\n"+b.text();
            System.setIn(new ByteArrayInputStream(input.getBytes(StandardCharsets.UTF_8)));
            try(URLClassLoader loader=new URLClassLoader(new URL[]{classes.toUri().toURL()},LabRunner.class.getClassLoader())){
                Thread.currentThread().setContextClassLoader(loader);
                Class<?> main=Class.forName("Main",true,loader);
                main.getMethod("main",String[].class).invoke(null,(Object)args);
                status="Process finished successfully";
            }catch(InvocationTargetException e){e.getCause().printStackTrace(capture);}
        }catch(Throwable e){e.printStackTrace(new PrintStream(b,true,StandardCharsets.UTF_8));}
        finally{System.setOut(oldOut);System.setErr(oldErr);System.setIn(oldIn);Thread.currentThread().setContextClassLoader(LabRunner.class.getClassLoader());if(work!=null)try(var paths=Files.walk(work)){paths.sorted(Comparator.reverseOrder()).forEach(p->{try{Files.deleteIfExists(p);}catch(IOException ignored){}});}catch(IOException ignored){}}
        return status+"\n"+b.text();
    }
}
