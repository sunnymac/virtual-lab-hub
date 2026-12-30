#!/usr/bin/env python3
"""Append Machine Learning to the existing hub catalogue. Dry-run by default.
No network access, dependency installation, deletion or changes to existing lab records.
"""
import argparse, copy, json, re, sys
from pathlib import Path

SLUG = 'machine-learning'

def register(config, meta):
    if isinstance(config, list): records = config
    elif isinstance(config, dict):
        keys = [k for k in ('laboratories','labs','entries','items') if isinstance(config.get(k),list)]
        if len(keys) != 1: raise ValueError('Unrecognized catalogue shape; inspect config/laboratories.json manually.')
        records = config[keys[0]]
    else: raise ValueError('Catalogue must be an array or an object containing an array.')
    if not records: raise ValueError('No existing lab records to use as a format reference.')
    if all(isinstance(r,str) for r in records):
        if any(SLUG in r for r in records): return None
        exemplar=next((x for x in records if 'python-programming' in x),None)
        if not exemplar: raise ValueError('Could not identify the Python lab reference.')
        new=exemplar.replace('python-programming',SLUG)
    elif all(isinstance(r,dict) for r in records):
        idkeys=('id','slug','key','labId','lab_id')
        if any(any(r.get(k)==SLUG for k in idkeys) or any(isinstance(v,str) and re.search(r'(^|/)machine-learning(/|$)',v) for v in r.values()) for r in records): return None
        exemplar=next((r for r in records if any(isinstance(v,str) and 'python-programming' in v for v in r.values())),None)
        if not exemplar: raise ValueError('Could not identify a Python lab record; do not guess the schema.')
        new={}
        for key,value in exemplar.items():
            k=key.lower().replace('_','').replace('-','')
            if k in ('id','slug','key','labid') and isinstance(value,str): new[key]=SLUG
            elif k in ('title','name','label','displayname') and isinstance(value,str): new[key]=meta['title']
            elif k in ('description','summary','subtitle') and isinstance(value,str): new[key]=meta['description']
            elif k in ('category','group') and isinstance(value,str): new[key]=meta['category']
            elif k in ('mark','short','initials','abbreviation') and isinstance(value,str): new[key]=meta['mark']
            elif k in ('icon','iconpath','iconurl','image','imagepath','thumbnail','favicon') and isinstance(value,str):
                if 'python-programming' in value: new[key]=value.replace('python-programming',SLUG)
                elif value in ('PY','Py','py'): new[key]=meta['mark']
                else: raise ValueError(f'Unrecognized icon format: {key}. Register manually.')
            elif isinstance(value,str) and 'python-programming' in value and k in ('path','url','href','directory','dir','folder','root','basepath','manifest','metadata','metapath','metadatafile','manifestpath','labjson','file','index','entry','entrypoint','route','source','location','home','labpath'):
                new[key]=value.replace('python-programming',SLUG)
            elif k in ('order','sortorder','position','rank') and isinstance(value,int) and not isinstance(value,bool):
                nums=[r.get(key) for r in records];new[key]=max(v for v in nums if isinstance(v,int) and not isinstance(v,bool))+1
            elif k in ('count','practicals','practicalcount','itemcount','activitycount','primarycount','totalpracticals','totalcount') and isinstance(value,int) and not isinstance(value,bool): new[key]=len(meta['items'])
            elif k in ('extras','extracount','additionalcount','additionalactivities') and isinstance(value,int) and not isinstance(value,bool): new[key]=0
            elif k in ('enabled','active','published','visible') and isinstance(value,bool): new[key]=True
            elif k in ('status',) and value in ('active','published','ready','available'):new[key]=value
            elif k in ('tags','keywords') and isinstance(value,list) and all(isinstance(x,str) for x in value): new[key]=['Machine Learning','Python','AI','PROLOG']
            elif k=='keywords' and isinstance(value,str): new[key]='Machine Learning Python regression classification NLP PROLOG A*'
            else: raise ValueError(f'Unrecognized catalogue field {key!r}; inspect the existing format manually instead of copying unrelated values.')
    else: raise ValueError('Mixed or unsupported catalogue record types.')
    records.append(new)
    return new

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root',type=Path,default=Path(__file__).resolve().parent,help='Existing Virtual Lab Hub checkout')
    parser.add_argument('--apply',action='store_true',help='Write the appended record; default is preview only')
    args=parser.parse_args();root=args.root.resolve()
    cfg=root/'config/laboratories.json'; lab=root/'labs'/SLUG/'lab.json'
    if not cfg.is_file() or not lab.is_file(): raise ValueError('Extract the package into the existing repository root first; config/laboratories.json and the new lab.json must exist.')
    original=cfg.read_text(encoding='utf-8-sig');data=json.loads(original); meta=json.loads(lab.read_text(encoding='utf-8')); assert meta['id']==SLUG
    for x in meta['items']:
        if not (lab.parent/x['path']).is_file(): raise ValueError('Missing practical: '+x['path'])
    new=register(data,meta)
    if new is None: print('Machine Learning is already registered; no changes made.');return
    print('Proposed catalogue record:\n'+json.dumps(new,ensure_ascii=False,indent=2))
    if not args.apply: print('Dry run only. Rerun with --apply after reviewing the entry.');return
    tmp=cfg.with_name(cfg.name+'.machine-learning-tmp')
    if tmp.exists(): raise ValueError('Temporary registration file already exists; inspect it before retrying.')
    # Preserve the current file until the updated JSON has been fully written.
    try:
        tmp.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
        tmp.replace(cfg)
    finally:
        if tmp.exists(): tmp.unlink()
    print('Registered Machine Learning; existing lab records are unchanged. Run the hub’s documented catalogue build and validation before committing.')
if __name__=='__main__':
    try:main()
    except (OSError,ValueError,AssertionError) as e:sys.exit('Registration stopped: '+str(e))
