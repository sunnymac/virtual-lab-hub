from pathlib import Path
import sys,json,sqlite3,subprocess,time,urllib.request
ROOT=Path(__file__).resolve().parents[1];sys.path.insert(0,str(ROOT));import serve
D=json.loads((ROOT/'assets/data.js').read_text().removeprefix('window.DBMS_DATA=').strip().removesuffix(';'))
count=0
for lesson in D['lessons']:
    db=serve.new_db()
    for ex in lesson['examples']:
        result=serve.run(db,ex['sql'])['results']
        assert any('error' in x for x in result)==ex['expect_error'],(lesson['n'],ex['label'],result)
        # Compare all row outputs against verified previews.
        actual=[(r['columns'],r['values']) for r in result if 'columns' in r]
        expected=[(r['columns'],r['values']) for r in ex['preview'] if 'columns' in r]
        assert json.loads(json.dumps(actual))==json.loads(json.dumps(expected)),(lesson['n'],ex['label'])
        count+=1
    db.close()
print(f'PASS: {count} SQL examples across {len(D["lessons"])} lessons, including intentional errors.')
db=serve.new_db();assert 'error' in serve.run(db,"ATTACH DATABASE 'test.db' AS other;")['results'][0];db.close()
print('PASS: local engine blocks ATTACH.')
