"""Rebuild the cadence set from the reviewed MP3s, never from previous edits."""
import base64, io, json, re, sys
from pathlib import Path
import lameenc
import numpy as np
import parselmouth as pm
from parselmouth.praat import call
import pyloudnorm as pyln
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
import soundfile as sf
import torch, torchaudio

torch.set_num_threads(2)
bundle=torchaudio.pipelines.WAV2VEC2_ASR_BASE_960H
net=bundle.get_model().eval()
symbols=bundle.get_labels()
sr=24000
meter=pyln.Meter(sr)
d=int(sys.argv[1])
bank=json.load(open('tools/gp-cast-v3-lines.json'))[d]
directions=json.load(open('tools/gp-cast-v3-direction.json'))[d]
out=Path('previews')
out.mkdir(exist_ok=True)
def pcm(clip):
    x,rate=sf.read(io.BytesIO(base64.b64decode(clip)))
    assert rate==sr
    return x

@torch.inference_mode()
def align(x,words):
    wave=torch.from_numpy(resample_poly(x,2,3).astype('float32'))
    emission=net(wave[None])[0].log_softmax(-1)
    labels=[symbols.index(c) for c in '|'.join(words)]
    assert len(labels)<emission.shape[1], words
    path,scores=torchaudio.functional.forced_align(emission,torch.tensor([labels],dtype=torch.int32))
    seg=torchaudio.functional.merge_tokens(path[0],scores[0].exp())
    assert len(seg)==len(labels)
    times=[]; pos=0
    for w in words:
        chars=seg[pos:pos+len(w)]
        times.append(np.mean([(c.start+c.end)*.01 for c in chars]))
        pos+=len(w)+1
    return np.array(times),round(float(np.mean([s.score for s in seg])),3)

# Speaking pace, expressed as a duration multiplier. A reaction is short;
# a victory needs space to land. The second value sets the clause break.
events={'pass':(.98,.094),'strike':(.975,.085),'hit':(.99,.112),
'lead':(1.02,.115),'lost':(1,.105),'dodge':(1.035,.134),
'finish':(1.075,.145),'defeat':(1.04,.155),'grid':(1,.116),
'go':(.968,.068),'drift':(.995,.081),'launch':(1.01,.088),'block':(.97,.078)}
light=set("A AN THE AS AT I ME IT I'M MY TO AND THAT IS WE YOU DID DO WAS IT'S THIS OF IN ON OUT UP SO ARE ONE WHAT HOW IF FOR YOUR".split())
priority=set('WON WIN DID FIRST HIT GOT THROUGH THREW TOOK LEAD FLY FLYING FLEW SCORE SCORED COUNTS CLOSE MADE TIGHT TARGET MARK SHOT GAP VICTORY TROPHY YES PASSED PASS TOGETHER AHEAD SPEED SPOT SPLASH'.split())
def encode(y):
    enc=lameenc.Encoder()
    enc.set_bit_rate(80);enc.set_in_sample_rate(sr);enc.set_channels(1);enc.set_quality(2)
    return base64.b64encode(enc.encode((np.clip(y,-.995,.995)*32767).astype('<i2').tobytes())+enc.flush()).decode()

def cadence(x,event,line,ix):
    raw=line.replace('’',"'").split()
    words=[re.sub("[^A-Z']","",w.upper()) for w in raw]
    assert all(words)
    centers,confidence=align(x,words)
    snd=pm.Sound(x,sr)
    t_end=snd.duration
    manipulation=call(snd,'To Manipulation',.01,85 if d in [1,3,5,6] else 65,510)
    pitch=call(manipulation,'Extract pitch tier')
    duration=call(manipulation,'Extract duration tier')
    n=call(pitch,'Get number of points')
    assert n>5
    times,freq=np.array([(call(pitch,'Get time from index',k),call(pitch,'Get value at index',k)) for k in range(1,n+1)]).T
    rms=np.sqrt(np.maximum(0,uniform_filter1d(x*x,481)))
    grid=np.arange(0,t_end,.008)
    pace,pause=events[event]
    pace*=[.99,1.012,1.024,.99,1.026,.982,.987,1.008][d]
    pause*=[.88,1.02,.96,.94,1.04,.85,.9,1.21][d]
    # Rein in unusually fast or drawn-out phrases without flattening personalities.
    syll=sum(max(1,len(re.findall('[AEIOUY]+',w))) for w in words)
    pace*=np.clip(1+.023*(syll/max(.6,t_end-.10)-4.3),.945,1.09)
    speed=np.full_like(grid,pace)
    notes=np.zeros_like(times)
    level=np.zeros_like(grid)
    boundaries=[k for k,w in enumerate(raw) if k==len(raw)-1 or re.search('[!.?,]$',w)]
    a=0; breaks=[]
    for z in boundaries:
        focus=max(range(a,z+1),key=lambda k:(
            (3 if words[k]==directions[ix][0] else 0)+(2 if words[k] in priority else 0)
            -(3 if words[k] in light else 0)+.25*(k-a)))
        left=(centers[focus-1]+centers[focus])*.5 if focus else .01
        right=(centers[focus]+centers[focus+1])*.5 if focus+1<len(words) else t_end
        mask=(times>=left)&(times<=right)
        voiced=times[mask]
        if len(voiced):
            values=rms[np.minimum(len(x)-1,(voiced*sr).astype(int))]
            peak=voiced[np.argmax(values/np.max(values+.00001)-2*np.abs(voiced-centers[focus]))]
        else:peak=centers[focus]
        spread=np.clip((right-left)*.29,.045,.12)
        def bump(axis,where,width):return np.exp(-.5*((axis-where)/width)**2)
        weight=1 if z==len(raw)-1 else .68
        speed+=weight*(.23 if event in ['finish','lead','dodge'] else .15)*bump(grid,peak,spread)
        level+=.105*weight*bump(grid,peak,spread)
        notes+=weight*(.65 if event in ['defeat','grid'] else 1.38)*bump(times,peak,spread)
        for k in range(a,z+1):
            if k!=focus and words[k] in light:speed-=.075*bump(grid,centers[k],.047)
        # Question tags rise, open questions crest before resolving. Give
        # a setup less weight than its payoff. Never stretch consonant noise.
        end=min(t_end,(centers[z]+centers[z+1])/2 if z+1<len(raw) else t_end)
        vowels=times[(times>=centers[z]-.095)&(times<end)&(freq>np.median(freq)*.62)&(freq<np.median(freq)*1.8)]
        if len(vowels):
            last=vowels[-1]
            question='?' in raw[z]
            open_q=words[a] in ('WHAT','HOW','WHO','WHERE','WHEN','WHY')
            lift=(.55 if open_q else 2.15) if question else (-.75 if event=='defeat' else .85 if z<len(raw)-1 else .25)
            notes+=lift*bump(times,last-.018,.073)
            speed+=.07*bump(grid,last-.03,.063)
        if z+1<len(raw):
            lo=int((centers[z]+.025)*sr);hi=int((centers[z+1]-.025)*sr)
            if hi-lo>480:
                center=lo+np.argmin(rms[lo:hi])
                l=r=center
                while l>lo and rms[l]<.013:l-=1
                while r<hi and rms[r]<.013:r+=1
                gap=(r-l)/sr
                desired=pause*(.58 if raw[z].endswith(',') else 1.16 if '?' in raw[z] else 1)
                if gap>.022:breaks.append((l,r,desired))
                else:speed+=.08*bump(grid,center/sr,.04)
        a=z+1
    speed=np.clip(speed,.85,1.35)
    for t,v in zip(grid,speed):call(duration,'Add point',float(t),float(v))
    call([duration,manipulation],'Replace duration tier')
    call(pitch,'Remove points between',0,t_end)
    for t,hz,note in zip(times,freq,notes):
        call(pitch,'Add point',float(t),float(hz*2**(np.clip(note,-1,2.6)/12)))
    call([pitch,manipulation],'Replace pitch tier')
    y=call(manipulation,'Get resynthesis (overlap-add)').values[0].copy()
    mapped=(np.cumsum(speed)-speed*.5)*.008
    mapped-=mapped[0]
    y*=1+np.interp(np.arange(len(y))/sr,mapped,level)
    for l,r,desired in reversed(breaks):
        left,right=np.rint(np.interp([l/sr,r/sr],grid,mapped)*sr).astype(int)
        # Replace only the quiet center, taper both sides. Protect releases.
        left+=150;right-=150
        if right-left<250 or np.max(abs(y[left:right]))>.07:continue
        length=int(np.clip(desired*sr-300,250,4500))
        y[left-110:left]*=np.linspace(1,0,110)
        y[right:right+110]*=np.linspace(0,1,110)
        y=np.r_[y[:left],np.zeros(length),y[right:]]
    y-=np.mean(y)
    y*=min(10**((-18.4-meter.integrated_loudness(y))/20),.85/max(abs(y)))
    y[:300]*=np.linspace(0,1,300);y[-300:]*=np.linspace(1,0,300)
    assert np.isfinite(y).all() and .6<len(y)/len(x)<1.65
    return encode(y),confidence,len(breaks)

def measure(x):
    rms=np.sqrt(np.mean(x[:len(x)//240*240].reshape(-1,240)**2,axis=1))
    idx=np.where(rms>.007)[0]
    assert len(idx)>15
    loud=meter.integrated_loudness(x)
    assert -25<loud<-14 and np.max(abs(x))<1.05
    return [round(float(loud)*10),int(idx[0]),len(rms)-int(idx[-1])-1,len(rms)]

lines=[(event,s) for event,batch in bank['lines'].items() for s in batch]
for j in range(5):
    clips=json.loads(Path(f'assets/gp-cast-v3/{d}-{j}.json').read_text())
    results=[]; diagnostics=[]
    for k,c in enumerate(clips):
        ix=j*30+k
        output,conf,pauses=cadence(pcm(c),*lines[ix],ix)
        results.append(output)
        diagnostics.append([*measure(pcm(output)),conf,pauses])
    assert len(set(results))==30
    print('CADENCE',d,j,json.dumps(diagnostics),flush=True)
    (out/f'{d}-{j}.json').write_text(json.dumps(results))
