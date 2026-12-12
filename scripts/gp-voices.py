"""Build a local, redistributable Grand Prix voice bank from CC0 recording packs.
Run with Python 3 and ffmpeg. No keys, runtime downloads or online speech service.
"""
import base64,hashlib,io,json,pathlib,re,subprocess,urllib.request,zipfile
from urllib.parse import quote
sources = {
 "kenney": "Voiceover Pack.zip",
 "cicifyre": "RPG Voice Starter Pack.zip",
 "song": "RPG Male Adventurer.zip",
 "tim": "g_get_ready.wav",
 "sh": "welldone.wav"
}
def samples():
 for tag,name in sources.items():
  url="https://opengameart.org/sites/default/files/"+quote(name)
  try:
   with urllib.request.urlopen(url,timeout=30) as response:
    data=response.read(16000000)
   print(tag,hashlib.sha256(data).hexdigest())
   if name.endswith(".zip"):
    with zipfile.ZipFile(io.BytesIO(data)) as z:
     for f in z.infolist():
      if f.file_size<4000000 and f.filename.lower().endswith((".wav",".ogg",".mp3")) and not f.filename.startswith("__"):
       yield tag,f.filename,z.read(f)
   else: yield tag,name,data
  except Exception as e: print("Skipped",tag,str(e))
if __name__=="__main__":
 for i,(tag,name,data) in enumerate(samples()):print("TAKE",i,tag,name)
