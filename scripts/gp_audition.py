"""Compare pitch of original, unmodified voice clips. No DSP on shipped files."""
import urllib.request, subprocess, array, statistics, concurrent.futures, base64
revision='2f90f86585f3a37ea6fd2c3a09eef609ee78c175'
hw='078e15ae38d3c05438205c19cd56102ede5a0856'
import io,zipfile,re,__main__
def test(key,data):
    try:
        audio=array.array('h',subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-ar','4000','-ac','1','-f','s16le','pipe:1'],input=data))
        freq=[]
        for i in range(0,len(audio)-240,100):
            x=audio[i:i+160]
            power=sum(u*u for u in x)
            if power<160*200**2:continue
            corr=[2*sum(a*b for a,b in zip(x,audio[i+d:i+d+160]))/(power+sum(b*b for b in audio[i+d:i+d+160])) for d in range(12,81)]
            peak=max(corr)
            if peak<.5:continue
            d=next((j for j in range(1,len(corr)-1) if corr[j]>.9*peak and corr[j-1]<corr[j]>=corr[j+1]),corr.index(peak))
            freq.append(4000/(12+d))
        return key,round(statistics.median(freq)) if freq else 0,data
    except Exception as e:return key,-1,str(e)

def offer(key,data):
 key,hz,_=test(key,data)
 print('NOTE',key,hz)
 data=subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-map_metadata','-1','-c:a','libvorbis','-q:a','7','-f','ogg','pipe:1'],input=data)
 src=base64.b64encode(data).decode()
 for i in range(0,len(src),6000):print('VOICE',key,i,src[i:i+6000])
def run():
 for tag in ['orc','demon','game']:
  try:
   page=urllib.request.urlopen('https://opengameart.org/content/'+tag+'-voice',timeout=12).read().decode()
   print('LICENSE',tag,[l.strip()[:450] for l in page.splitlines() if re.search('(?i)CC0|CC-BY|publicdomain|license-name|attribution|creativecommons.org',l)][:10])
   for url in re.findall(r'href="(https://opengameart.org/sites/default/files/[^"]+\.zip)"',page)[:1]:
    z=zipfile.ZipFile(io.BytesIO(urllib.request.urlopen(url,timeout=25).read(50000000)))
    print('PACK',tag,url,z.namelist()[:80])
    for i,f in enumerate(z.namelist()[:70]):
     if f.endswith(('.wav','.ogg','.mp3')) and (i in [0,3,4,5,14,15,21,25] if tag=='orc' else re.search('(?i)fight|begin|laugh|victory|better|run|ready|stop|power|weak|fool|challenge|escape|win|great|fear|defeat|try|go |come|growl|game over|time',f)):
      offer('oga/'+tag+'/v'+str(i),z.read(f))
  except Exception as e:print('SKIP',tag,str(e))
 for tag,f,data in __main__.samples():
  if tag=='cicifyre' and f.split('/')[-1].split('.')[0] in ['blizzard','freeze','water','aqua','wind','cyclone','twister','hex','curse','fire','burn','tornado']:
   offer('oga/type'+'ABC'[int(f.split('Type ')[1][0])-1]+'/'+f.split('/')[-1].split('.')[0],data)
  if tag=='song' and f.split('/')[-1] in ['victory0.wav','victory1.wav','greet0.wav','gameover0.wav']:offer('oga/hero/'+f.split('/')[-1].split('.')[0],data)
