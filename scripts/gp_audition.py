"""Compare pitch of original, unmodified voice clips. No DSP on shipped files."""
import urllib.request, subprocess, array, statistics, concurrent.futures, base64
revision='2f90f86585f3a37ea6fd2c3a09eef609ee78c175'
hw='078e15ae38d3c05438205c19cd56102ede5a0856'
def test(key):
    actor,phrase=key.split('/')
    url=(f'hedgewars/hw/{hw}/share/hedgewars/Data/Sounds/voices/{key}' if actor[0].isupper() else f'xonotic/xonotic-data.pk3dir/{revision}/sound/player/{actor}/coms/{phrase}')+'.ogg'
    try:
        data=urllib.request.urlopen('https://raw.githubusercontent.com/'+url,timeout=12).read(300000)
        assert data.startswith(b'OggS')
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
def run():
    actors='carni-lycan fricka insurrectionist marine pyria-skadi reptilian robot soldier specop torus'.split()
    keys=[a+'/'+p for a in actors for p in 'attack defend incoming taunt1 taunt2 taunt3 taunt4 freelance1 freelance2'.split()]
    keys.extend(a+'/'+p for a in 'British Classic Default HillBilly Mobster Pirate Robot Russian Singer Surfer'.split() for p in 'Gonnagetyou Illgetyou Justyouwait Youllregretthat Comeonthen'.split())
    with concurrent.futures.ThreadPoolExecutor(4) as pool:
        for key,hz,data in pool.map(test,keys):
            print('PITCH',key,hz,len(data) if hz>=0 else data)
            if 0<hz<=160:
                src=base64.b64encode(data).decode()
                for i in range(0,len(src),6000):print('VOICE',key,i,src[i:i+6000])
if __name__=='__main__':run()
