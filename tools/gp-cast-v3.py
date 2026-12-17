import parselmouth as pm
from parselmouth.praat import call
from scipy.signal import butter,sosfilt
import soundfile as sf,io
import re,sys
import json, pathlib, base64, numpy as np, lameenc, time
from kokoro_onnx import Kokoro
out=pathlib.Path('previews')
out.mkdir(exist_ok=True)
model=Kokoro('kokoro.onnx','voices.bin')
banks=json.load(open('tools/gp-cast-v3-lines.json'))
rates=dict(pass_=1.035,strike=1.045,hit=1.02,lead=1.04,lost=1.02,dodge=.96,finish=1.025,defeat=.93,grid=.96,go=1.07,drift=1.01,launch=1.03,block=1.02)
rates['pass']=rates.pop('pass_')
directions=json.load(open('tools/gp-cast-v3-direction.json'))
start=time.time()

def smile(x,hz,d,event,i,line,cue):
    word,priority,finish,old_span,old_tail=cue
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
    if end-start<.08:return x
    words=re.findall("[a-z']+",line.lower())
    weights=np.array([max(2,len(w))**.65 for w in words])
    loc=words.index(word.lower()) if word.lower() in words else 0
    aim=(weights[:loc].sum()+.47*weights[loc])/weights.sum()
    phase=(t-start)/(end-start)
    # Anchor emphasis to a voiced energy peak near the scripted stress.
    level=np.sqrt(np.convolve(x*x,np.ones(481)/481,'same').clip(0))
    power=level[np.clip((t*hz).astype(int),0,len(level)-1)]
    center=t[np.argmax(power/(power.max()+1e-6)*.19-abs(phase-aim))]
    accent=np.exp(-.5*((t-center)/.085)**2)
    opening=np.exp(-.5*((t-start-.115)/.105)**2)
    tail=min(.28,(end-start)*.41)
    u=np.clip((t-end+tail)/tail,0,1)
    rise=u*u*(3-2*u)
    arc=np.sin(np.pi*u)
    pitch_st=12*np.log2(f/baseline)
    # Reject octave jumps without forcing an accent on consonants.
    contour=np.clip(np.where(abs(pitch_st)>10,pitch_st-12*np.sign(pitch_st),pitch_st),-7,8)
    boost=1.36 if old_span<4 else 1.05
    strength=a*(1.19 if priority<=2 else 1)
    if d in (3,6):strength*=1.12
    crest=[2.45,2.15,1.45,2.5,1.7,2.85,2.7,1.65][d]
    melody=contour*boost+strength*(1.85+crest*opening+3.3*accent)
    # Contrast a question, a released smile and a sustained cheer.
    question='?' in line[-2:]
    release=any(x in finish.lower() for x in ['settle','release','ease','grounded','relax','taper'])
    goal=6.5 if question else (2.55 if release else [4.8,3.95,5.7][(i+d)%3])
    if -9<old_tail<=-2 and energy>.66:goal+=.7
    melody+=a*(rise*(goal-melody)+arc*(1.9 if release else .68))
    if event=='defeat':melody=contour*.83+.9*accent-.35*rise
    if event=='dodge':melody=contour*.85+2.6*opening+1.5*accent-.75*rise
    if energy>.65:
        melody+=a*(1.35*np.sin(np.pi*phase*2.6)+.85)
    if event=='finish' or 'Woo hoo' in line:
        melody+=a*np.interp(phase,[0,.16,.42,.74,.92,1],[.4,1.5,-.7,.8,1.9,1.35])
    melody=np.clip(melody,-6,10.5)
    call(pitch,'Remove points between',0,snd.duration)
    for when,note in zip(t,melody):
        call(pitch,'Add point',float(when),float(np.clip(baseline*2**(note/12),68,480)))
    call([pitch,m],'Replace pitch tier')
    if energy>.65:
        duration=call(m,'Extract duration tier')
        middle=np.clip(center,start+.025,end-.025)
        amount=(.34 if event=='finish' else .19)*a
        for when,stretch in [(max(start,middle-.11),1),(middle,1+amount),(min(end,middle+.12),1)]:
            call(duration,'Add point',float(when),stretch)
        call([duration,m],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0]
    bright=sosfilt(butter(2,[1600,4700],btype='bandpass',fs=hz,output='sos'),y)
    env=np.interp(np.arange(len(y))/hz,t,1+strength*(.085*opening+.18*accent))
    return (y+bright*.18*a)*env

def phrase(b,d,event,i,line,cue):
    speech=line.replace('Mochi','Moh-chee').replace('Woohoo!','Woo hoo!').replace('?!','?').replace('’',"'")
    if d!=7 and event not in ['hit','lost','defeat']:
        speech=re.sub(r'! +',', ',speech)
    if 'Mochi' in line:
        assert 'mˈoʊtʃˈiː' in model.tokenizer.phonemize(speech,lang='en-us'),speech
    speed=b['rate']*rates[event]*(1+(.025,-.014,.012)[i%3])
    speed*=[1.01,.98,.97,1.02,1.025,.965,1.02,.975][d]
    if event=='finish':speed*=.84
    elif d in (0,5,6):speed*=.953
    samples,hz=model.create(speech,voice=b['voice'],speed=speed,lang='en-gb' if b['voice'][0]=='b' else 'en-us')
    x=np.asarray(samples,dtype=float).flatten()
    active=np.where(abs(x)>.008)[0]
    assert len(active)>500 and np.isfinite(x).all(),line
    x=x[max(0,active[0]-460):active[-1]+900]
    x=smile(x,hz,d,event,i,line,cue)
    assert np.isfinite(x).all()

    x-=x.mean()
    x=np.tanh(x*.153/max(.01,np.sqrt(np.mean(x*x))))*.92
    x[:180]*=np.linspace(0,1,180)
    x[-480:]*=np.linspace(1,0,480)
    return x,hz

def render(b,d,event,i,line,cue):
    x,hz=phrase(b,d,event,i,line,cue)
    assert .22<len(x)/hz<6 and np.max(abs(x))<1
    enc=lameenc.Encoder()
    enc.set_bit_rate(56)
    enc.set_in_sample_rate(hz)
    enc.set_channels(1)
    enc.set_quality(2)
    data=enc.encode((x*32767).astype('<i2').tobytes())+enc.flush()
    assert data[0]==255 and len(data)>1000
    z,sr=sf.read(io.BytesIO(data))
    assert sr==24000 and len(z)>=len(x) and np.isfinite(z).all() and np.max(abs(z))>.1
    f=pm.Sound(z,sr).to_pitch(time_step=.01,pitch_floor=75,pitch_ceiling=530).selected_array['frequency']
    notes=12*np.log2(f[f>0])
    assert len(notes)>10,line
    print('V3CHECK',d,event,i,round(len(z)/sr,2),round(float(np.percentile(notes,90)-np.percentile(notes,10)),1),round(float(np.median(notes[-5:])-np.median(notes[-20:-9])),1))
    return base64.b64encode(data).decode()


d=int(sys.argv[1])
b=banks[d]
clips=[]
for event,lines in b['lines'].items():
    for i,line in enumerate(lines):
        clips.append(render(b,d,event,i,line,directions[d][len(clips)]))
        if len(clips)%30==0:
            n=len(clips)//30-1
            (out/f'{d}-{n}.json').write_text(json.dumps(clips[-30:]))
            print(b['name'],len(clips),round(time.time()-start),flush=True)
assert len(clips)==150 and len(set(clips))==150
