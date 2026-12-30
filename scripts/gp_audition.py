import urllib.request,re,io,zipfile,__main__,concurrent.futures
def scan(key):
 try:
  page=urllib.request.urlopen('https://opengameart.org/'+key,timeout=10).read().decode()
  print('PAGE',key,re.findall(r'href="([^"]+(?:\.zip|\.rar|\.7z|publicdomain/[^"]*|licenses/[^"]*))"',page)[:10],re.findall(r'href="(/content/[^"]+)"',page)[:40])
  for url in re.findall(r'href="(https://opengameart.org/sites/default/files/[^"]+\.zip)"',page)[:1]:
   z=zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(url,timeout=20).read(45000000)))
   print('PACK',key,z.namelist()[:65])
 except Exception as e:print('SKIP',key,str(e))
def run():
 with concurrent.futures.ThreadPoolExecutor(3) as pool:list(pool.map(scan,['users/tim-rockk']+['content/'+k for k in ['orc-voice','demon-lord-voice','demon-lord','video-game-voice','orc-voice-pack']]))
 for tag,f,data in __main__.samples():
  if tag!='kenney' and 'Type 2' not in f and 'Type 3' not in f:print('TAKE',tag,f)
