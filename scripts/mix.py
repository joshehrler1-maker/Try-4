import json, base64, subprocess as sp, os, numpy as np, wave
ff=os.environ['FF']
R=48000
mix=np.zeros((30*R,2))
rng=np.random.default_rng(133)
def track(file,t,gain,limit,pan=0):
    pcm=sp.check_output([ff,'-loglevel','error','-i',file,'-t',str(limit),'-ar',str(R),'-ac','2','-f','f32le','-'])
    a=np.frombuffer(pcm,dtype='<f4').reshape(-1,2)
    print('audio',file,len(a)/R)
    a=a*gain/max(.001,np.sqrt(np.mean(a**2)))
    a[-2400:]*=np.linspace(1,0,min(2400,len(a)))[:,None]
    a[:500]*=np.linspace(0,1,min(len(a),500))[:,None]
    mix[round(t*R):round(t*R)+len(a)]+=a*[1-pan,1+pan]
track('assets/gp-music/9.mp3',0,.098,30)
T=np.arange(len(mix))/R
for t in (2.65,7.95,14.15,24.2):
    mix[:]*=(1-.59*np.exp(-((T-t-.47)/.95)**4))[:,None]
mix[:]*=np.clip((T-1.6)/1.8,.05,1)[:,None]
for d,n,t in [(0,0,2.43),(1,1,7.72),(1,0,24.05)]:
    clip=json.load(open('assets/gp-cast-%s.json'%d))['clips'][n]
    open('driver.mp3','wb').write(base64.b64decode(clip.split(',')[-1]))
    track('driver.mp3',t,.141,2.3,.17 if not d else -.17)
track('assets/guardian-voices/xo/carni-lycan/incoming.ogg',14.18,.165,3.5)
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
    p=pos*(2*u-1)
    mix[round(start*R):round(start*R)+n]+=vol*np.stack((a*(1-p),a*(1+p)),axis=1)
for t in [0,3.67,5.65,7.92,9.3,11.7,19.8,26]:fx(t,2.28,'motor',.086)
for t in [.66,1.13,6.2,6.8,7.32,8,14,16.26,19.62,21,27]:fx(t,1.34,'boom',.32 if t in [8,14,19.62,27] else .17)
for t in [4.65,7.4,9.44,13.42,16.74,18.48,20.48,22.4,23.78,25.58,26.28]:fx(t,1.31,'wind',.089,.94)
fx(10,2.56,'skid',.054,.7)
fx(21,3,'arc',.069,-.68)
mix*=np.clip((30-T)/.57,0,1)[:,None]
with wave.open('mix.wav','w') as out:
    out.setparams((2,2,R,0,'NONE','NONE'))
    out.writeframes((np.tanh(mix*1.38)*30600).astype('<i2').tobytes())
