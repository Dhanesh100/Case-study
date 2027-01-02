"""Cuts the walk's sounds from the original recordings (see SOUNDS.md) into home/v3/line/audio/.
   python3 audio.py <folder with the BigSoundBank mp3s, named by number>"""
import sys,os,wave,audioop,math,subprocess,array,tempfile
SRC=sys.argv[1]; OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../home/v3/line/audio/'); SR=32000; TMP=tempfile.mkdtemp()
def load(k):
    w=os.path.join(TMP,k+'.wav'); subprocess.run(['afconvert','-f','WAVE','-d',f'LEI16@{SR}','-c','1',os.path.join(SRC,k+'.mp3'),w],check=True); f=wave.open(w); return array.array('h',f.readframes(f.getnframes()))
def rms(a): return max(1,audioop.rms(a.tobytes(),2))
def db(v): return 32768*10**(v/20)
def soft(x): # keeps peaks under the top without a hard edge
    y=x/32768; return int(32767*(y if abs(y)<.7 else math.copysign(.7+.28*math.tanh((abs(y)-.7)/.28),y)))
def level(a,v): g=db(v)/rms(a); return array.array('h',[soft(x*g) for x in a])
def steady(a,sec): # the calmest stretch: the one whose half-second levels vary least
    n=int(sec*SR); s=SR//2; r=[20*math.log10(rms(a[i:i+s])) for i in range(0,len(a)-s,s)]; k=int(sec*2); best=None
    for i in range(0,len(r)-k,2):
        w=r[i:i+k]; m=sum(w)/k; v=sum((q-m)**2 for q in w)/k+max(0,max(w)-m)*.8
        if best is None or v<best[0]: best=(v,i)
    return a[best[1]*s:best[1]*s+n]
def highpass(a,hz): # takes out rumble a laptop can't play
    k=math.exp(-2*math.pi*hz/SR); o=array.array('h',bytes(len(a)*2)); px=y=0.
    for i,x in enumerate(a): y=k*(y+x-px); px=x; o[i]=max(-32767,min(32767,int(y)))
    return o
def mix(*t):
    n=min(len(a) for a,_ in t); return array.array('h',[max(-32767,min(32767,int(sum(a[i]*g for a,g in t)))) for i in range(n)])
def loop(a,x=1.5): # the end is folded into the start, then the start is repeated after the end so a player can loop anywhere
    k=int(x*SR); n=len(a)-k; b=array.array('h',a[:n])
    for i in range(k): t=i/k; b[i]=max(-32767,min(32767,int(a[i]*math.sin(t*math.pi/2)+a[n+i]*math.cos(t*math.pi/2))))
    return b+b[:SR//2]
def save(name,a,rate=56000):
    w=os.path.join(TMP,name+'_o.wav'); f=wave.open(w,'wb'); f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes(a.tobytes()); f.close()
    subprocess.run(['afconvert','-f','m4af','-d','aac','-b',str(rate),w,OUT+name+'.m4a'],check=True); print(name,round(len(a)/SR,2),'s',round(20*math.log10(rms(a)/32768),1),'dB',os.path.getsize(OUT+name+'.m4a')//1024,'KB')
def onsets(a,gap,floor):
    s=SR//200; e=[rms(a[i:i+s]) for i in range(0,len(a)-s,s)]; o=[]; last=-9999
    for i in range(4,len(e)):
        if e[i]>floor*max(e) and e[i]>1.7*max(1,min(e[i-4:i])) and i-last>gap*200: o.append(i*s); last=i
    return o
def hits(a,k,length,gap,floor): # the k cleanest single steps, loudest first thrown away
    o=[i for i in onsets(a,gap,floor) if i+int(length*SR)<len(a)]; o.sort(key=lambda i:-rms(a[i:i+SR//8])); o=o[1:k+1] if len(o)>k else o[:k]; r=[]
    for i in o:
        c=a[max(0,i-SR//250):i+int(length*SR)]; n=len(c); c=level(c,-17); f=int(n*.45); r.append(array.array('h',[int(x*(1 if j<n-f else (n-j)/f)) for j,x in enumerate(c)]))
    print('   ',len(onsets(a,gap,floor)),'found,',len(r),'kept'); return r
if __name__=='__main__':
    T=18
    save('city',level(loop(mix((level(highpass(steady(load('0608'),T+1.5),180),-21),.8),(level(highpass(steady(load('0526'),T+1.5),150),-20),1))),-19))
    save('hills',level(loop(steady(highpass(load('0222'),300),T+1.5)),-21))
    r=load('2679'); save('rain',level(loop(mix((level(r[9*SR:25*SR],-20),1),(level(steady(load('1290'),16),-22),.6))),-19))
    save('bazaar',level(loop(mix((level(highpass(steady(load('2728'),T+1.5),150),-20),1),(level(highpass(steady(load('2968'),T+1.5),150),-22),.8))),-19))
    w=load('0147'); save('snow',level(loop(highpass(w[38*SR:58*SR],120),2.5),-20))
    save('sea',level(loop(steady(load('0266'),T+1.5)),-20)); save('talk',level(loop(highpass(steady(load('2968'),T+1.5),200)),-21))
    m=load('0281'); save('engine',level(loop(highpass(m[int(4.2*SR):int(10*SR)],90),.8),-18)); c=load('0140'); save('wheel',level(loop(c[2*SR:9*SR],.8),-22)); p=load('0436'); save('purr',level(loop(p[int(3.2*SR):int(9.6*SR)],.6),-20))
    # one file of single sounds: a slot every 0.6 s, six steps on each ground, then the cat and the bell
    L=int(.6*SR); out=array.array('h')
    for k,(n_,ln,gap,fl) in {'road':('0514',.34,.22,.25),'dirt':('0510',.42,.3,.2),'wet':('0690',.5,.4,.25),'snow':('3363',.5,.4,.3)}.items():
        h=hits(highpass(load(n_),90),6,ln,gap,fl); assert len(h)==6,(k,len(h))
        for q in h: out+=q+array.array('h',bytes(2*(L-len(q))))
    b=load('0098'); o=onsets(b,.5,.3)[:3]; print('mew',[round(i/SR,2) for i in o])
    for i in o: q=level(b[max(0,i-200):i+int(.56*SR)],-20); out+=q+array.array('h',bytes(2*(L-len(q))))
    b=load('0028'); q=level(b[:int(.58*SR)],-20); out+=q+array.array('h',bytes(2*(L-len(q)))); save('steps',out,72000)
