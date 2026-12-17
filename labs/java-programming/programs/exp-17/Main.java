public class Main {
    static class Patient {
        String name; Patient(String n){name=n;}
    }
    static class CovidParameters extends Patient {
        int ctScore,platelets; double dDimer;
        CovidParameters(String n,int ct,double d,int p){super(n);ctScore=ct;dDimer=d;platelets=p;}
        void display(){System.out.println(name+" CT="+ctScore+" D-dimer="+dDimer+" Platelets="+platelets);}
    }
    public static void main(String[] args) throws Exception {
        CovidParameters p=new CovidParameters("Demo",12,0.8,220000);
        p.display();
    }
}
