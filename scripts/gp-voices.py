import json,base64,lameenc,numpy as np
from kokoro_onnx import Kokoro
engine=Kokoro("kokoro-v1.0.onnx","voices-v1.0.bin")
for d,driver in enumerate(json.load(open("scripts/gp-dialogue.json"))):
    voice=driver['voice']
    clips=[]
    for i,line in enumerate(driver['lines']):
        samples,rate=engine.create(line,voice=voice,speed=[1.04,1.09,1.02,1.07][i%4],lang="en-gb" if voice[0]=='b' else "en-us")
        live=np.where(abs(samples)>.009)[0]
        y=samples[max(0,live[0]-700):live[-1]+1500].copy()
        assert rate==24000 and len(y)>2800
        y=np.tanh(y*(.145/np.sqrt(np.mean(y*y))))*.91
        y[:100]*=np.linspace(0,1,100)
        y[-180:]*=np.linspace(1,0,180)
        enc=lameenc.Encoder()
        enc.set_bit_rate(56)
        enc.set_in_sample_rate(rate)
        enc.set_channels(1)
        enc.set_quality(2)
        raw=enc.encode((y*32767).astype('<i2').tobytes())+enc.flush()
        clips.append(base64.b64encode(raw).decode())
        print("GPCLIP",d,i,clips[-1])
    json.dump(dict(voice=voice,clips=clips),open(f'gp-dialogue{d}.json','w'))
