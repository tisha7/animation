import numpy as np, wave
R=48000; rng=np.random.default_rng(7)
t=lambda d:np.arange(int(R*d))/R
def lp(x,f):
    a=1-np.exp(-2*np.pi*f/R); y=np.zeros_like(x); p=0
    for i,v in enumerate(x): p+=a*(v-p); y[i]=p
    return y
def verb(x):
    y=np.concatenate([x,np.zeros(int(.04*R))])
    for d,g in((.011,.18),(.019,.12),(.029,.07)):
        n=int(d*R); y[n:n+len(x)]+=g*x
    return y
def save(name,x,peak,cut=6000):
    x=verb(lp(x,cut)); a=int(.003*R); b=int(.02*R)
    x[:a]*=np.linspace(0,1,a); x[-b:]*=np.linspace(1,0,b)
    x*=peak/np.abs(x).max()
    with wave.open(f'public/sfx/{name}.wav','wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(R); w.writeframes((x*32767).astype('<i2').tobytes())
    print(name,f'{len(x)/R:.2f}s peak={np.abs(x).max():.2f} clipped={(np.abs(x)>=.999).sum()}')
sweep=lambda d,f0,f1,k:np.sin(2*np.pi*np.cumsum(f1+(f0-f1)*np.exp(-t(d)*k))/R)
x=t(.14); save('pop',sweep(.14,620,230,35)*np.exp(-x*32),.7,3500)
x=t(.05); n=rng.standard_normal(len(x)); save('click',(n-lp(n,2500))*np.exp(-x*140),.55,7000)
def noise(d,f0,f1):
    x=t(d); n=rng.standard_normal(len(x)); c=f0+(f1-f0)*np.sin(np.pi*x/d); y=np.zeros_like(n); l=b=0
    for i in range(len(n)):
        f=2*np.sin(np.pi*c[i]/R); l+=f*b; h=n[i]-l-.7*b; b+=f*h; y[i]=b
    return y*np.sin(np.pi*x/d)**2
save('whoosh',noise(.4,350,1800),.6,4500)
save('swipe',noise(.55,250,1300),.65,3500)
x=t(.45); save('chime',sum(a*np.sin(2*np.pi*f*x)*np.exp(-x*k) for f,a,k in((659,1,9),(988,.5,11),(1319,.2,14))),.6,5000)
x=t(.28); save('thud',sweep(.28,130,58,22)*np.exp(-x*16),.7,900)
