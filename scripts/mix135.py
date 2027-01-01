import json, base64, subprocess as sp, os, numpy as np, wave
ff=os.environ['FF']
R=48000
mix=np.zeros((45*R,2))
rng=np.random.default_rng(133)
def track(file,t,gain,limit,pan=0):
    pcm=sp.check_output([ff,'-loglevel','error','-i',file,'-t',str(limit),'-ar',str(R),'-ac','2','-f','f32le','-'])
    a=np.frombuffer(pcm,dtype='<f4').reshape(-1,2)
    print('audio',file,len(a)/R)
    a=a*gain/max(.001,np.sqrt(np.mean(a**2)))
    a[-2400:]*=np.linspace(1,0,min(2400,len(a)))[:,None]
    a[:500]*=np.linspace(0,1,min(len(a),500))[:,None]
    mix[round(t*R):round(t*R)+len(a)]+=a*[1-pan,1+pan]
# Reorchestrate the game's starting-grid motif in time with the shot changes.
import mido, re, ast
from mido import MidiFile,MidiTrack,Message,MetaMessage
game=open('assets/gp.js').read().split('function buildIntro()')[1]
motif=ast.literal_eval(re.search(r'const notes=(\[[^\]]+\])',game).group(1))
mid=MidiFile(ticks_per_beat=480)
events=[]
def add(b,msg):
    events.append((int(b*480),msg))
def note(ch,b,n,len_,vel):
    add(b,Message('note_on',channel=ch,note=n,velocity=min(123,int(vel))))
    add(b+len_,Message('note_off',channel=ch,note=n,velocity=0))
# first and second violins, 'celli, low strings, horn choir, brass, bells, timpani, drums
for ch,(pc,level,pan) in enumerate([(48,88,37),(45,103,81),(42,87,88),(43,96,72),(60,110,51),(61,96,77),(9,75,86),(47,106,59),(46,88,45),(0,105,64),(52,75,69),(56,86,40),(49,76,32)]):
    add(0,Message('program_change',channel=ch,program=pc))
    for cc,value in [(7,level),(10,pan),(91,34 if ch!=9 else 14)]:
        add(0,Message('control_change',channel=ch,control=cc,value=value))
for j in range(15):
    b=j*8
    for half in range(2):
        start=b+half*4
        ph=[0,0,0,1,2,3,0,1,2,3,0,1,2,3,0,3,1,1,1,1,2,3,0,1,2,3,0,3,0,0][j*2+half]
        seq=motif[ph*8:ph*8+8]
        root=[36,33,41,31][ph]
        chord=[[48,52,55],[45,48,52],[41,45,48],[43,47,50]][ph]
        suspense=8<=j<10
        level=([48,55,73,95,97,90,90,96,60,70,92,100,89,110,115][j])
        if suspense:chord=[45,48,51];root=33
        if j==14 and half:continue
        length=6.5 if j==14 else 3.91
        note(3,start,root,length,level*.91)
        note(2,start,root+12,length,level*.68)
        for i,n in enumerate(chord):
            note(12,start+.017*i,n+12,length,level*.66)
            if j in [11,12,13,14]:note(10,start+.04*i,n+12,length,level*.68)
            if j==14:note(5,start+.013*i,n+12,length,level*.87)
        if j==14:
            note(0,start,84,5.7,86);note(6,start,84,2,89);note(4,start,60,5.4,107)
        elif not suspense:
            for i,n in enumerate(seq):
                when=start+i*.5
                note(1,when,n+60,.38,level*(.88 if i%2==0 else .67))
                if j in (1,2,5,6,7,11,12,13):note(8,when,72+n,.44,level*.64)
                if j>=2:
                    note(2,when,root+12+(7 if i%4==3 else 0),.29,level*(.88 if i%2==0 else .58))
                if j in [3,4,5,6,7,11,12,13] and i in (0,3,5,6):
                    length2={0:1.42,3:.93,5:.43,6:.92}[i]
                    note(4,when,60+n,length2,level)
                    note(0,when+.012,72+n,length2,level*.8)
                    if j in [3,7,11,13]:note(11,when,60+n,length2,level*.73)
                if j in (0,1) and i in (0,3,6):note(6,when,72+n,1,46+i*4)
        else:
            for i in range(8):
                note(2,start+i*.5,45 if i%2==0 else 51,.37,level)
            for n in chord:note(5,start,n,1.3,level)
        if j>=2 and not suspense and j!=14:
            for beat in [0,1.5,2,3.5]:
                note(9,start+beat,36,.25,113 if beat==0 else 90)
            for beat in [1,3]:
                note(9,start+beat,38,.19,94)
                note(9,start+beat+.03,40,.14,64)
            for i in range(8):note(9,start+i*.5,42,.1,52+i%2*13)
        if half==0:
            note(7,start,root+12,.92,105)
            if j in (3,5,8,11,13,14):note(9,start,49,.7,100)
    if j in (2,10,13):
        for i in range(16):
            note(9,b+4+i*.25,38,.19,44+4*i)
            if i%2==0:note(7,b+4+i*.25,43,.28,67+3*i)
track0=MidiTrack();mid.tracks.append(track0);track0.append(MetaMessage('set_tempo',tempo=mido.bpm2tempo(160)))
prev=0
for tick,msg in sorted(events,key=lambda z:z[0]):
    msg.time=tick-prev;track0.append(msg);prev=tick
mid.save('race.mid')
sp.run(['fluidsynth','-ni','-g','.58','-r','48000','-F','arrangement.wav','/usr/share/sounds/sf2/FluidR3_GM.sf2','race.mid'],check=True)
track('arrangement.wav',0,.111,45)

T=np.arange(len(mix))/R
for t in (3.16,8.89,24.57,36.17):
    mix[:]*=(1-.59*np.exp(-((T-t-.47)/.95)**4))[:,None]
mix[:]*=np.clip((T-1.6)/1.8,.05,1)[:,None]
for d,n,t in [(0,0,3.12),(1,1,8.83),(1,0,36.02)]:
    clip=json.load(open('assets/gp-cast-%s.json'%d))['clips'][n]
    open('driver.mp3','wb').write(base64.b64decode(clip.split(',')[-1]))
    track('driver.mp3',t,.141,2.3,.17 if not d else -.17)
track('assets/guardian-voices/xo/carni-lycan/incoming.ogg',24.53,.165,3.5)
def fx(start,dur,kind,vol=.15,pos=0):
    n=round(R*dur);t=np.arange(n)/R;u=t/dur
    raw=rng.normal(size=n)
    def noise(w):return np.convolve(raw,np.ones(w)/np.sqrt(w),'same')
    def osc(hz):return np.sin(np.cumsum(2*np.pi*hz/R))
    env=np.sin(np.pi*u)**.64
    if kind=='motor':
        f=53+80*u+9*np.sin(9*u)+1.7*np.sin(35*u)
        a=(osc(f)+.56*osc(2*f)+.31*osc(4*f)+.2*noise(43))*env
    if kind=='boom':
        a=(osc(31+88*np.exp(-9*u))+.69*noise(64)+.31*raw*np.exp(-13*u))*np.exp(-4*u)*np.clip(t*230,0,1)
    if kind=='wind':a=(noise(35)+.17*noise(5))*env**3
    if kind=='arc':a=(osc(86+93*u+15*np.sin(t*14))+.35*raw+.4*osc(424+43*np.sin(17*t)))*env*(.67+.33*np.sin(89*t))
    if kind=='skid':a=(.73*noise(7)+osc(1040+98*np.sin(5*u)+32*np.sin(87*u)+raw*290))*env
    if kind=='pass':
        a=(osc(225-96*u+17*np.sin(4*u))+osc(105-45*u)+.45*noise(25))*env**2
    if kind=='crowd':
        a=noise(17)-noise(91)*.39
        for i in range(45):
            slope=rng.uniform(-50,70);base=rng.uniform(265,814)
            a+=.16*osc(base+slope*t+16*np.sin(t*13+i))*np.maximum(0,np.sin(u*12+i))
        a=a*env
    p=pos*(2*u-1)
    mix[round(start*R):round(start*R)+n]+=vol*np.stack((a*(1-p),a*(1+p)),axis=1)
for t in [0,3.95,6.26,8.78,11.38,13.84,16.67,19.72,22.12,29.9,32.72,39.2,41.82]:fx(t,2.28,'motor',.067)
for t in [.66,1.13,7.6,8.17,8.6,9,24,26.26,28.71,31.22,33,39,42.29]:fx(t,1.34,'boom',.33 if t in [9,24,31.22,42.29] else .14)
for t in [5.55,8.45,10.73,14.46,17.34,20.42,23.54,26.23,28.8,30.65,32.55,34.63,35.38,38.34,41.47]:fx(t,1.31,'wind',.078,.95)
for i,t in enumerate([9.21,15,18,21,39,39.6,40.43]):fx(t,1.97,'pass',.074,(-1)**i*.94)
for t in [7,38.4]:
    fx(t,3.7,'crowd',.036,.67);fx(t+.27,3.53,'crowd',.039,-.6)
fx(11,2.89,'skid',.054,.7);fx(6.32,1.26,'skid',.046,-.73)
fx(33,3,'arc',.072,-.68);fx(41.53,1.15,'arc',.078,.76)
mix*=np.clip((45-T)/.65,0,1)[:,None]*np.clip(T/.22,0,1)[:,None]
with wave.open('mix.wav','w') as out:
    out.setparams((2,2,R,0,'NONE','NONE'))
    out.writeframes((np.tanh(mix*1.38)*30600).astype('<i2').tobytes())
