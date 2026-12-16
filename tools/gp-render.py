import json, pathlib, base64, numpy as np, lameenc, time
from kokoro_onnx import Kokoro
out=pathlib.Path('previews')
out.mkdir(exist_ok=True)
model=Kokoro('kokoro.onnx','voices.bin')
banks=json.load(open('tools/gp-lines.json'))
rates=dict(pass_=1.035,strike=1.045,hit=1.02,lead=1.04,lost=1.02,dodge=.96,finish=1.025,defeat=.93,grid=.96,go=1.07,drift=1.01,launch=1.03,block=1.02)
rates['pass']=rates.pop('pass_')
start=time.time()
for d,b in enumerate(banks):
    clips=[]
    for event,lines in b['lines'].items():
        for i,line in enumerate(lines):
            speed=b['rate']*rates[event]*(1+(.014,-.018,0)[i%3])
            samples,hz=model.create(line,voice=b['voice'],speed=speed,lang='en-gb' if b['voice'][0]=='b' else 'en-us')
            x=np.asarray(samples,dtype=float).flatten()
            active=np.where(abs(x)>.008)[0]
            assert len(active)>500 and np.isfinite(x).all(),line
            x=x[max(0,active[0]-1200):active[-1]+2900]
            x-=x.mean()
            x=np.tanh(x*.153/max(.01,np.sqrt(np.mean(x*x))))*.92
            x[:180]*=np.linspace(0,1,180)
            x[-480:]*=np.linspace(1,0,480)
            enc=lameenc.Encoder()
            enc.set_bit_rate(56)
            enc.set_in_sample_rate(hz)
            enc.set_channels(1)
            enc.set_quality(2)
            data=enc.encode((x*32767).astype('<i2').tobytes())+enc.flush()
            assert data[0]==255 and len(data)>1000
            clips.append(base64.b64encode(data).decode())
            if len(clips)%30==0:
                n=len(clips)//30-1
                (out/f'{d}-{n}.json').write_text(json.dumps(clips[-30:]))
                print(b['name'],len(clips),round(time.time()-start),flush=True)
    assert len(clips)==150
