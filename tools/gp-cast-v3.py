import parselmouth as pm
from parselmouth.praat import call
from scipy.signal import butter,sosfilt
import re,sys
import json, pathlib, base64, numpy as np, lameenc, time
from kokoro_onnx import Kokoro
out=pathlib.Path('previews')
out.mkdir(exist_ok=True)
model=Kokoro('kokoro.onnx','voices.bin')
banks=json.load(open('tools/gp-joy-lines.json'))
rates=dict(pass_=1.035,strike=1.045,hit=1.02,lead=1.04,lost=1.02,dodge=.96,finish=1.025,defeat=.93,grid=.96,go=1.07,drift=1.01,launch=1.03,block=1.02)
rates['pass']=rates.pop('pass_')
start=time.time()

def smile(x,hz,d,event,i,line):
    energy=dict(finish=1.0,lead=.93,strike=.91,go=.84,launch=.81,drift=.75,block=.73,**{'pass':.84},hit=.50,lost=.51,grid=.46,defeat=.12,dodge=.6)[event]
    a=energy*[1.04,1,.83,1,.85,1.03,1,.94][d]
    snd=pm.Sound(x,hz)
    m=call(snd,'To Manipulation',.01,85 if d in (1,3,5,6) else 65,500)
    pitch=call(m,'Extract pitch tier')
    count=call(pitch,'Get number of points')
    pts=np.array([(call(pitch,'Get time from index',j),call(pitch,'Get value at index',j)) for j in range(1,count+1)])
    if count<6:return x
    t,f=pts.T
    baseline=np.median(f)
    start,end=t[0],t[-1]
    # Fit the movement to the last voiced syllable, before the final consonant.
    tail=min(.29,(end-start)*.42)
    u=np.clip((t-end+tail)/tail,0,1)
    phase=(t-start)/(end-start)
    contour=np.clip(12*np.log2(f/baseline),-7,8)
    target=[6.6,5.4,7.0,4.8][i%4]+(1 if '?' in line[-2:] else 0)
    rise=u*u*(3-2*u)
    arc=np.sin(np.pi*u)
    melody=contour*(1+.11*a)+a*(2.65+2.25*np.sin(np.pi*phase*3+.4*i))
    melody+=a*rise*(target-melody)+a*arc*[2.3,-.4,1.5,3.2][i%4]
    if line in ('Woo hoo!','Woohoo!','Yes!','Yeah!','Oh yeah!'):
        melody=np.interp(phase,[0,.2,.42,.64,.89,1],[2,6,4,6,8,6])*a+.28*contour
    elif line=='Ha!':
        melody=a*(7-9*phase+2.3*(i%3))+.24*contour
    call(pitch,'Remove points between',0,snd.duration)
    for when,note in zip(t,melody):
        call(pitch,'Add point',float(when),float(np.clip(baseline*2**(note/12),68,480)))
    call([pitch,m],'Replace pitch tier')
    if energy>.65:
        duration=call(m,'Extract duration tier')
        for when,stretch in [(max(0,end-tail),1),(end-tail*.44,1+a*(.58 if line in ('Yes!','Woo hoo!','Woohoo!','Yeah!') else .48 if event=='finish' else .28)),(end,1)]:
            call(duration,'Add point',float(when),stretch)
        call([duration,m],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0]
    bright=sosfilt(butter(2,[1600,4700],btype='bandpass',fs=hz,output='sos'),y)
    return y+bright*.23*a

def phrase(b,d,event,i,line):
    speech=line.replace('Woohoo!','Woo hoo!').replace('Hahaha!', 'Ha ha ha!').replace('?!','?')
    speed=b['rate']*rates[event]*(1+(.025,-.014,.012)[i%3])
    if line in ('Yes!','Woo hoo!','Woohoo!','Yeah!','Oh yeah!'):speed=.99
    samples,hz=model.create(speech,voice=b['voice'],speed=speed,lang='en-gb' if b['voice'][0]=='b' else 'en-us')
    x=np.asarray(samples,dtype=float).flatten()
    active=np.where(abs(x)>.008)[0]
    assert len(active)>500 and np.isfinite(x).all(),line
    x=x[max(0,active[0]-460):active[-1]+900]
    x=smile(x,hz,d,event,i,line)
    assert np.isfinite(x).all()

    x-=x.mean()
    x=np.tanh(x*.153/max(.01,np.sqrt(np.mean(x*x))))*.92
    x[:180]*=np.linspace(0,1,180)
    x[-480:]*=np.linspace(1,0,480)
    return x,hz

def breath(length,hz,seed):
    air=np.random.default_rng(seed).normal(size=length)
    air=sosfilt(butter(2,[850,4200],btype='bandpass',fs=hz,output='sos'),air)
    return .013*air*np.sin(np.linspace(0,np.pi,length))**2

def render(b,d,event,i,line):
    parts=[]
    if event in ("dodge","finish","lead") and i%3==0:parts.append(breath(2850,24000,d*10+i))
    for j,part in enumerate(re.split(r'(?<=[!?.]) +',line)):
        if part=='Ha ha!':
            h,hz=phrase(b,d,event,i,'Ha!')
            peak=np.argmax(np.convolve(np.abs(h),np.ones(300),mode='same'))
            for k,(frac,gain) in enumerate([(.173,.8),(.128,.56),(.116,.24)]):
                if k:
                    h,hz=phrase(b,d,event,i+k,'Ha!')
                    peak=np.argmax(np.convolve(np.abs(h),np.ones(300),mode='same'))
                length=min(len(h),int(hz*frac))
                onset=max(0,min(len(h)-length,peak-int((.077-.009*k)*hz)))
                pulse=h[onset:onset+length].copy()
                pulse*=np.sin(np.linspace(0,np.pi,length))**1.35
                air=breath(length,hz,100*d+i+k)
                parts.extend([gain*(pulse+2.1*air),np.zeros(380+190*k)])
        else:
            y,hz=phrase(b,d,event,i+j,part)
            parts.append(y)
        parts.append(np.zeros(int(hz*(.044+.017*((i+j)%3)))))
    x=np.concatenate(parts[:-1])
    enc=lameenc.Encoder()
    enc.set_bit_rate(56)
    enc.set_in_sample_rate(hz)
    enc.set_channels(1)
    enc.set_quality(2)
    data=enc.encode((x*32767).astype('<i2').tobytes())+enc.flush()
    assert data[0]==255 and len(data)>1000
    return base64.b64encode(data).decode()


import inspect
print(inspect.signature(model.create),inspect.signature(model.tokenizer.phonemize),flush=True)
clips=[]
for text in ['Mochi makes a splash!','Moh-chee makes a splash!','Moe chee makes a splash!','Mo-chee makes a splash!','Mo Chi makes a splash!','Moe-chee makes a splash!','Moh chee makes a splash!','Mochie makes a splash!']:
    print(text,model.tokenizer.phonemize(text,lang='en-us'),flush=True)
    clips.append(render(banks[5],5,'strike',3,text))
(out/'audition.json').write_text(json.dumps(clips))
