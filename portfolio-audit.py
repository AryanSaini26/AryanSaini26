"""Run Lighthouse against the public sitemap with default simulated throttling."""
import json, pathlib, subprocess, sys
device, group = sys.argv[1:]
pages = ["/","/work/stratum/","/work/myfinance/","/work/codetrials/","/notes/symbol-search/","/notes/bank-sync/","/notes/patch-review/","/notes/worker-throughput/","/notes/crash-recovery/","/notes/search-tradeoffs/","/notes/passing-patches/","/resume/"]
targets = pages[int(group)::3] if int(group)<3 else ['/']*10 if group=='10' else ['/']*5 if int(group)>=7 else [pages[int(group)-3]]*4
if int(group)>=11:
    targets = ['/','/resume/','/resume/','/'] if int(group)%2 else ['/resume/','/','/','/resume/']
folder = pathlib.Path("reports")
folder.mkdir(exist_ok=True)
errors = []
for index,path in enumerate(targets):
    name = path.strip('/').replace('/', '-') or 'home'
    stem = folder / (device + '-' + name + ('-repeat-'+str(index+2) if int(group)>=3 else ''))
    cmd = ['node_modules/.bin/lighthouse','https://aryansaini.dev'+path,
           '--quiet','--chrome-flags=--headless --no-sandbox --disable-dev-shm-usage',
           '--output=json','--output=html','--output-path='+str(stem),
           '--extra-headers={"DNT":"1"}']
    if device=='desktop':
        cmd.append('--preset=desktop')
    try:
        result = subprocess.run(cmd,timeout=150)
        file = next(folder.glob(stem.name+'*.json'))
        data = json.loads(file.read_text())
        assert not data.get("runtimeError"), data.get("runtimeError")
        audits=data['audits']
        scores={k:round(v['score']*100) for k,v in data['categories'].items()}
        metrics={k:round(audits[k]['numericValue'],4) for k in ('first-contentful-paint','largest-contentful-paint','total-blocking-time','cumulative-layout-shift','speed-index')}
        print('SCORE',json.dumps([path,device,scores,metrics,data['lighthouseVersion'],data['fetchTime'],data['finalDisplayedUrl']]),flush=True)
        assert data['finalDisplayedUrl']=='https://aryansaini.dev'+path
        print('STARTUP',json.dumps([path,device,data['fetchTime'],data['environment']['benchmarkIndex'],[(x['group'],round(x['duration'])) for x in audits['mainthread-work-breakdown']['details']['items']],audits['diagnostics']['details']['items'][0]['totalByteWeight']]))
        print('EDGE',json.dumps([path,device,sum('/cdn-cgi/challenge-platform/' in u['url'] for u in audits['network-requests']['details']['items'])]))
        for cat in data['categories'].values():
            for ref in cat['auditRefs']:
                k=ref['id']
                a=audits[k]
                if a.get('score') is None or a['score']==1:continue
                if cat['id']=='performance' and path!='/' and not ref['weight']:continue
                items=(a.get('details') or {}).get('items') or []
                items=(items if isinstance(items,list) else [items])[:18]
                msg=[(i.get('node',{}).get('selector',i.get('url',''))[:180],str(i.get('node',{}).get('explanation',i.get('description','')))[:260]) for i in items if isinstance(i,dict)]
                print('ISSUE',json.dumps([path,k,a.get('displayValue',''),msg])[:3500],flush=True)
        for k in ['deprecations','long-tasks','layout-shifts']:
            details = (audits[k].get('details') or {}).get('items',[])
            if k=='deprecations':
                details = [[x['value'],x.get('source',{}).get('url','').split('?')[0]] for x in details]
            elif k=='long-tasks':
                details = [[x['url'].split('?')[0],round(x['duration'])] for x in details[:5]]
            else:
                details = [[x['node'].get('selector'),x['score']] for x in details[:5] if 'node' in x]
            print('MORE',json.dumps([path,device,k,details]))
        if path=='/':
            print('TRANSFER',json.dumps([(x['url'][:95],x.get('transferSize'),round(x.get('networkEndTime',0))) for x in audits['network-requests']['details']['items']])[:4000])
    except Exception as exc:
        print('FAILED',path,repr(exc),flush=True)
        errors.append(path)
if errors:
    sys.exit(1)
