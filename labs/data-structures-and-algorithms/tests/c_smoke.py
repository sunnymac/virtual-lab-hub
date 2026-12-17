from pathlib import Path
import subprocess,tempfile
root=Path(__file__).resolve().parents[1]
cases={
'practical-01':('45 72 61 89 55 90 40 73 80 66','Highest marks: 90'),
'practical-02':('101 Asha 480000','48000.00'),
'practical-03':('C Rao 350 DSA Shah 650 Math Patel 500 OS Roy 720 DB Sen 420','DSA Shah 650.00'),
'practical-04':('Riya 19 37.0 38.2','Demo temperature alert'),
'practical-05':('1 11 1 1 22 2 1 15 2 4 2 22 3 15 4 0','11 -> 15 -> NULL'),
'practical-06':('1 10 1 20 1 30 3 2 4 2 25 2 5 0','25 10'),
'practical-07':('(A+B)*(C+D/E)-(F+G*H)','AB+CDE/+*FGH*+-'),
'practical-08':('2','Move disk 2: A -> C'),
'practical-09':('1 11 1 22 1 33 2 1 44 3 4 0','22 33 44'),
'practical-10':('4 42 18 91 7 91','Shelf position: 3'),
'practical-11':('5 Asha Dev Isha Kiran Neha Neha','Position: 5'),
'practical-12':('5 50 30 70 20 40 40','Found'),
'practical-13':('','Post: Recruit HR IT CEO'),
'practical-14':('5 4 0 1 0 2 1 3 2 4 0','0 1 3 2 4'),
'practical-15':('','A5,Quick,'),
'extra-history':('visit A\nvisit B\nback\nquit','Current: A'),
'extra-priority':('1 11 3 1 22 1 2 0','ID 22 priority 1'),
'extra-circular-list':('1 10 1 1 20 2 2 10 3 0','20 -> HEAD'),
'extra-hash-chain':('1 10 1 17 2 17 0','Found'),
'extra-bfs':('4 3 0 1 0 2 2 3 0','Node 3: distance 2'),
'extra-kruskal':('3 3 0 1 1 1 2 2 0 2 4','MST total: 3'),
'extra-maze':('2 3 0 S.. ##T','Moves: 3')}
with tempfile.TemporaryDirectory() as tmp:
 for p in sorted((root/'programs').glob('*.c')):
  exe=Path(tmp)/p.stem;subprocess.run(['gcc','-std=c11','-Wall','-Wextra','-Werror','-pedantic',str(p),'-o',str(exe)],check=True)
  inp,expect=cases[p.stem];res=subprocess.run([str(exe)],input=inp+'\n',text=True,capture_output=True,check=True,timeout=10);assert expect in res.stdout,(p.name,res.stdout)
  if p.stem=='practical-15':assert len(res.stdout.strip().splitlines())==26
 print(f'PASS: {len(cases)} C programs compiled and sample outputs verified.')
