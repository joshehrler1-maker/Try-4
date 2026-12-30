"""Build a local, redistributable Grand Prix voice bank from CC0 recording packs.
Run with Python 3 and ffmpeg. No keys, runtime downloads or online speech service.
"""
import base64,hashlib,io,json,pathlib,re,subprocess,urllib.request,zipfile
from urllib.parse import quote
sources = {
 "kenney": "Voiceover Pack.zip",
 "cicifyre": "RPG Voice Starter Pack.zip",
 "song": "RPG Male Adventurer.zip"
}
pinned={"kenney":"2ff0c8c51a959a754df698c4ee1e7c2db007c4abde4d600fd19545a1aea9d835","cicifyre":"6ad46457e66c25e1318f2d45251afc549df22c3cab05b553dd6717ca2a1c7d04","song":"eb874f027758ccf9eca0449d09dc3220dc44eb4095e8b0da93351d276e176f7f"}
def samples():
 for tag,name in sources.items():
  url="https://opengameart.org/sites/default/files/"+quote(name)
  try:
   with urllib.request.urlopen(url,timeout=30) as response:
    data=response.read(16000000)
   if hashlib.sha256(data).hexdigest()!=pinned[tag]:raise ValueError("Source digest changed")
   if name.endswith(".zip"):
    with zipfile.ZipFile(io.BytesIO(data)) as z:
     for f in z.infolist():
      if f.file_size<4000000 and f.filename.lower().endswith((".wav",".ogg",".mp3")) and not f.filename.startswith("__"):
       yield tag,f.filename,z.read(f)
   else: yield tag,name,data
  except Exception as e: print("Skipped",tag,str(e))
# Order: preview, launch, impact, boost, item, finish, alternate launch and impact.
takes=[[202,193,201,191,211,185,184,187],[141,147,135,125,139,143,148,136],[73,81,82,72,62,58,64,60],[26,34,36,25,16,12,17,14],[90,62,82,64,78,93,72,60],[111,117,105,95,109,113,118,106],[171,177,165,155,169,173,178,166],[184,187,196,218,213,186,191,194]]
def encode(data):
 filters="highpass=f=80,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.035,areverse,silenceremove=start_periods=1:start_threshold=-52dB:start_silence=0.07,areverse,loudnorm=I=-17:TP=-2:LRA=7"
 mp3=subprocess.run(["ffmpeg","-v","error","-i","pipe:0","-af",filters,"-t","2.8","-ar","32000","-ac","1","-b:a","80k","-f","mp3","pipe:1"],input=data,stdout=subprocess.PIPE,check=True).stdout
 if len(mp3)<1500:raise ValueError("Empty voice take")
 return base64.b64encode(mp3).decode()

def offer(key,data):
 if not data.startswith(b'OggS'):
  data=subprocess.check_output(['ffmpeg','-v','error','-i','pipe:0','-map_metadata','-1','-c:a','libvorbis','-q:a','6','-f','ogg','pipe:1'],input=data)
 src=base64.b64encode(data).decode()
 for i in range(0,len(src),6000):print('VOICE',key,i,src[i:i+6000])

import concurrent.futures
def scan(tag):
 slug=tag+('-announcer-audio-pack' if tag=='dragon' else '-video-game-announcer')
 try:
  page=urllib.request.urlopen('https://opengameart.org/content/'+slug,timeout=15).read().decode()
  print('PAGE',slug,re.findall(r'creativecommons.org/[^\'"]+|/users/[\w\-]+',page)[:6],re.findall(r'.{0,30}Attribution Instructions.{0,420}',page))
  import tempfile,html,shutil
  urls=list(dict.fromkeys(html.unescape(u) for u in re.findall(r'https?://opengameart.org/sites/default/files/[^"\'<> ]+',page) if re.search(r'(?i)\.(7z|rar|zip|ogg|mp3|wav)',u)))
  files=[u for u in urls if u.lower().endswith('.wav')]
  print('FILES',tag,[u.split('/')[-1] for u in files])
  for i in {'warlord':[5,6,24],'dragon':[9,10,23],'droid':[0,5,16]}[tag]:
   print('SAMPLE',tag,i,files[i])
   offer('oga/'+tag+'/v'+str(i),urllib.request.urlopen(files[i],timeout=15).read(5000000))
 except Exception as e:print('ERROR',slug,str(e))
for tag in ['dragon','warlord','droid']:scan(tag)
for tag,f,data in samples():
 if tag=='kenney' and f.startswith('Male/'):
  print('FILES',f)
  if any(w in f for w in ['round_2','round_two','round_3','round_three','go.','fight','hurry','start.']):offer('oga/kenney/'+f[5:-4].replace('_',''),data)
rev='2f90f86585f3a37ea6fd2c3a09eef609ee78c175'
for actor in ['reptilian','soldier','fricka','torus']:
 for phrase in ['taunt2','attack','taunt4','freelance1','defend']:
  try:offer('xo/'+actor+'/'+phrase,urllib.request.urlopen(f'https://raw.githubusercontent.com/xonotic/xonotic-data.pk3dir/{rev}/sound/player/{actor}/coms/{phrase}.ogg',timeout=8).read())
  except Exception:pass
