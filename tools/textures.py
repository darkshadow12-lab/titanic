"""Butun PBR dokularini matematikle uretir (numpy). Hepsi dosenebilir (tileable)."""
import numpy as np, os, sys
from PIL import Image
OUT=os.path.join(os.path.dirname(__file__),'..','public','assets','tex'); os.makedirs(OUT,exist_ok=True)
N=1024
Y,X=np.mgrid[0:N,0:N]/N
def noise(seed,beta=2.0,lo=1,hi=N/2,ax=1.0,ay=1.0,n=N):
    r=np.random.default_rng(seed); f=np.fft.fft2(r.standard_normal((n,n)))
    ky=np.fft.fftfreq(n)[:,None]*n; kx=np.fft.fftfreq(n)[None]*n
    k=np.sqrt((kx*ax)**2+(ky*ay)**2); a=np.zeros_like(k); m=(k>=lo)&(k<=hi); a[m]=k[m]**(-beta/2)
    o=np.fft.ifft2(f*a).real; o-=o.mean(); return o/(o.std()+1e-9)
def n01(x): return np.clip(x*0.2+0.5,0,1)
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def lerp(a,b,t): return a+(b-a)*t
def col(h): return np.array([int(h[i:i+2],16)/255 for i in (0,2,4)])
def mix(c1,c2,t): return col(c1)[None,None]*(1-t[...,None])+col(c2)[None,None]*t[...,None]
def blur(a,s):
    k=np.fft.fftfreq(N)*N; g=np.exp(-2*(np.pi*s/N)**2*(k[:,None]**2+k[None]**2)); return np.fft.ifft2(np.fft.fft2(a)*g).real
def cells(seed,g):
    r=np.random.default_rng(seed); px=(np.arange(g)[None]+r.random((g,g)))/g; py=(np.arange(g)[:,None]+r.random((g,g)))/g
    d1=np.full((N,N),9.); d2=np.full((N,N),9.); ci=np.floor(X*g).astype(int); cj=np.floor(Y*g).astype(int); idv=np.zeros((N,N)); rid=r.random((g,g))
    for dj in(-1,0,1):
        for di in(-1,0,1):
            i=ci+di;j=cj+dj; qx=px[j%g,i%g]+(i//g); qy=py[j%g,i%g]+(j//g); d=np.hypot(X-qx,Y-qy)*g
            c=d<d1; d2=np.where(c,d1,np.minimum(d2,d)); idv=np.where(c,rid[j%g,i%g],idv); d1=np.where(c,d,d1)
    return d1,d2,idv
def save(name,alb,h,rough,metal=0.0,strength=1.0,ao=None,size=N):
    """h: metre cinsinden degil, piksel cinsinden yukseklik"""
    dx=(np.roll(h,-1,1)-np.roll(h,1,1))*0.5*strength; dy=(np.roll(h,-1,0)-np.roll(h,1,0))*0.5*strength
    nn=np.stack([-dx,dy,np.ones_like(dx)],-1); nn/=np.linalg.norm(nn,axis=-1,keepdims=True)
    if ao is None: ao=np.clip(1-np.clip(blur(h,6)-h,0,9)*0.25*strength,0.3,1)
    orm=np.stack([ao,np.broadcast_to(rough,h.shape),np.broadcast_to(metal,h.shape)],-1)
    for suf,a,q in(('a',alb,90),('n',nn*0.5+0.5,94),('r',orm,88)):
        im=Image.fromarray((np.clip(a,0,1)*255+0.5).astype(np.uint8))
        if size!=N: im=im.resize((size,size),Image.LANCZOS)
        im.save(os.path.join(OUT,f'{name}_{suf}.webp'),quality=q,method=5)
    print(name,flush=True)

def planks(count,seed,gap=0.012,joint=2):
    """x boyunca uzanan tahtalar; id, kenar mesafesi"""
    r=np.random.default_rng(seed); row=np.floor(Y*count).astype(int)%count; fy=Y*count-np.floor(Y*count)
    off=r.random(count)[row]; xx=(X+off)*joint; seg=np.floor(xx).astype(int)%joint; fx=xx-np.floor(xx)
    idv=r.random((count,joint))[row,seg]; ey=np.minimum(fy,1-fy)/count; ex=np.minimum(fx,1-fx)/joint
    return idv,np.minimum(ey,ex),row,seg,fx,fy
def woodgrain(seed,idv,stretch=14,rings=9):
    n=noise(seed,2.4,2,300,1*stretch/4,1/ (stretch/8)) ; fine=noise(seed+1,1.0,20,512,stretch,1)
    sh=(idv*7.3); g=np.sin((n*1.1+sh+noise(seed+2,3,1,20,3,1)*.5)*rings*0.6)
    return g,fine

def deck():
    idv,e,row,seg,fx,fy=planks(12,3); g,f=woodgrain(11,idv)
    base=mix('9a7f5c','c4a981',np.clip(idv*.7+g*.10+f*.07+.18,0,1)); wear=n01(noise(5,2,1,40)); base*= (0.78+0.3*wear)[...,None]
    caulk=1-ss(0.0016,0.0032,e); a=base*(1-caulk[...,None])+col('17130f')*caulk[...,None]
    h=f*.25+g*.2-caulk*3.0; save('deck',a,h,np.clip(.62+f*.05-wear*.12+caulk*.2,.3,1))

def oak():
    idv=np.zeros((N,N)); g,f=woodgrain(41,idv,16,10); pores=ss(1.0,2.2,noise(44,.6,40,512,14,1))
    fl=ss(.9,2.2,noise(45,1.4,8,80,.8,3))*.25
    a=mix('4a2a14','8a5630',np.clip(.5+g*.2+f*.10+fl,0,1))*(1-pores*.35)[...,None]
    save('oak',a,f*.15-pores*.7,np.clip(.34+pores*.25+f*.03,.1,1))

def white():
    n=noise(51,2.2,1,60); o=noise(52,1.2,20,400); drip=ss(1.1,2.8,noise(53,1.8,3,200,1,.12))
    a=mix('d9d5c9','efece2',np.clip(.5+n*.2,0,1)); a=a*(1-drip[...,None]*.22)+col('8a6a45')*drip[...,None]*.10
    save('white',a,o*.35+n*.6,np.clip(.42+n*.05+drip*.15,.2,1))

def rivets(nx,ny,rad,lapx=2,lapy=4,seed=1):
    """levha birlesimleri + percin yukseklik haritasi"""
    h=np.zeros((N,N)); fy=Y*lapy-np.floor(Y*lapy); row=np.floor(Y*lapy).astype(int); xx=X*lapx+ (row%2)*.5; fx=xx-np.floor(xx)
    lap=ss(0,.012,fy)*2.2; h+=lap; seam=np.minimum(fx,1-fx)/lapx; h-=(1-ss(.0,.0025,seam))*2.5
    def dots(u,v,du,dv):
        cu=(u/du-np.floor(u/du)-.5)*du; return np.sqrt(np.clip(1-(cu**2+v**2)/rad**2,0,1))
    for o in(.045,.105): h+=dots(X,(fy-o)/lapy,1/nx,0)*2.8
    for o in(.012,.030):
        h+=dots(Y,seam-o,1/ny,0)*2.8*(ss(.16,.17,fy))
    return h,fy,seam
def hull():
    h,fy,seam=rivets(48,64,.0042); n=noise(61,2,1,80); s=ss(.6,2.6,noise(62,1.7,3,250,1,.10)); r=ss(1.4,2.6,noise(63,1.6,4,300))
    a=mix('101114','1c1e22',np.clip(.5+n*.25,0,1)); a=a*(1-r[...,None]*.6)+col('5a3018')*(r[...,None]*.5+s[...,None]*.12)
    save('hull',a,h+noise(64,1.4,30,500)*.25,np.clip(.42+r*.35+s*.12+n*.04,.2,1))
    a=mix('d8d3c6','ebe7dc',np.clip(.5+n*.25,0,1)); a=a*(1-r[...,None]*.25)+col('8d5a30')*(r[...,None]*.25+s[...,None]*.10)
    save('steelwhite',a,h+noise(65,1.4,30,500)*.2,np.clip(.45+r*.3+s*.1,.2,1))

def funnel():
    h,fy,seam=rivets(48,64,.0040,3,5); n=noise(66,2,1,80); s=ss(.4,2.6,noise(67,1.7,3,250,1,.10))
    a=mix('b57a3a','cb9150',np.clip(.5+n*.25,0,1))*(1-s*.28)[...,None]; save('buff',a,h,np.clip(.5+s*.2,.2,1))

def rust():
    h,fy,seam=rivets(40,48,.0052,2,3); n=noise(71,2,1,200); m=noise(72,1.7,2,500); r=ss(-.3,1.3,m)
    a=mix('23211f','3a3734',np.clip(.5+n*.2,0,1)); rr=mix('4a2411','8a4a22',np.clip(.5+noise(73,1.2,10,500)*.25,0,1)); a=a*(1-r[...,None]*.75)+rr*r[...,None]*.75
    save('iron',a,h*1.1+r*noise(74,1,40,512)*.8,np.clip(.42+r*.42,.2,1),np.clip(.85-r*.8,0,1))

def brass():
    s=noise(81,1,30,512,.3,6); n=noise(82,2,1,60); t=ss(.7,2.4,noise(83,1.7,3,200))
    a=mix('b98a3c','e0b868',np.clip(.5+n*.2+s*.06,0,1))*(1-t*.45)[...,None]; save('brass',a,s*.12,np.clip(.24+t*.3+s*.03,.08,1),1.0,size=512)

def steel():
    s=noise(84,1,30,512,.2,7); n=noise(85,2,1,60); t=ss(.8,2.4,noise(86,1.7,3,200)); a=mix('8b8d90','b9bbbe',np.clip(.5+n*.2+s*.07,0,1))*(1-t*.4)[...,None]
    save('steel',a,s*.15,np.clip(.3+t*.3,.08,1),1.0,size=512)

def carpet():
    a0=col('5a1418')[None,None]*np.ones((N,N,1)); u=(X*2)%1-.5; v=(Y*2)%1-.5
    def motif(u,v):
        r=np.hypot(u,v); t=np.arctan2(v,u); p=ss(.02,-.02,r-.20*(.72+.28*np.cos(t*8))); q=ss(.012,-.012,np.abs(r-.27-.02*np.cos(t*16))-.012); c=ss(.01,-.01,r-.06); return p,q,c
    p,q,c=motif(u,v); u2=(X*2+.5)%1-.5; v2=(Y*2+.5)%1-.5; p2,q2,c2=motif(u2*1.6,v2*1.6)
    vine=ss(.012,-.012,np.abs(np.abs(u)+np.abs(v)-.5+.018*np.sin(40*(u-v)))-.012)
    a=a0; 
    for m,c_ in((vine,'a8823e'),(p,'20304a'),(q,'c49a4e'),(c,'d8b878'),(p2,'2e4632'),(c2,'c49a4e')): a=a*(1-m[...,None])+col(c_)*m[...,None]
    w=np.sin(X*2*np.pi*160)*np.sin(Y*2*np.pi*160); f=noise(91,.5,60,512); a=a*(.86+.10*w+.06*f)[...,None]*(.95+.07*noise(92,2,1,20))[...,None]
    save('carpet',a,w*.8+f*.5,.95)

def tile():
    g=8; fx=(X*g)%1; fy=(Y*g)%1; ci=np.floor(X*g).astype(int);cj=np.floor(Y*g).astype(int); e=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy))
    dia=np.abs(fx-.5)+np.abs(fy-.5); chk=(ci+cj)%2; r=np.random.default_rng(4).random((g,g))[cj,ci]
    v=ss(.8,.0,np.abs(noise(95,2,2,200))*3); W=mix('d8d2c2','e9e4d6',np.clip(r+v*.2-.1,0,1))*(1-v*.10)[...,None]; B=mix('1a2430','2a3646',np.clip(r+v*.4,0,1)); R=col('7e2a22')*(.85+.3*r)[...,None]
    a=np.where(chk[...,None]==1,W,B); s=ss(.21,.20,dia); a=a*(1-s[...,None])+np.where(chk[...,None]==1,R,W)*s[...,None]
    gr=1-ss(.012,.028,e); a=a*(1-gr[...,None])+col('3a342c')*gr[...,None]; save('tile',a,-gr*2+noise(96,2,2,40)*.3,np.clip(.16+gr*.6+n01(noise(97,1.8,2,200))*.14,.05,1))

def marble():
    w=noise(101,2.2,1,200); v=np.abs(noise(102,2.4,1,120)+w*.35); v1=ss(.22,0,v); v2=ss(.10,0,np.abs(noise(103,2.2,2,200)+w*.2))
    a=mix('e8e3da','d5cfc4',np.clip(.4+w*.2,0,1)); a=a*(1-(v1*.45+v2*.25))[...,None]+col('6a645c')*(v1*.25)[...,None]; save('marble',a,w*0,.16,size=512)

def damask():
    u=(X*3)%1-.5; v=(Y*2)%1-.5; off=(np.floor(X*3)%2); v=((Y*2+off*.5)%1)-.5
    r=np.hypot(u*1.2,v); t=np.arctan2(v,u*1.2); m=ss(.02,-.02,r-.32*np.abs(np.cos(t*3))*(.7+.3*np.cos(t*2))); m2=ss(.01,-.01,np.abs(r-.38-.03*np.cos(t*12))-.01); m=np.clip(m+m2,0,1)
    a=mix('7d8a6a','a5ad86',m); a*=(.94+.05*noise(111,1,50,512,8,.4))[...,None]; save('damask',a,m*1.2,np.clip(.75-m*.3,.2,1))

def brick():
    ny=16;nx=6; row=np.floor(Y*ny).astype(int); xx=X*nx+(row%2)*.5; fx=xx%1; fy=(Y*ny)%1; e=np.minimum(np.minimum(fx,1-fx)/nx,np.minimum(fy,1-fy)/ny)
    r=np.random.default_rng(7).random((ny,nx))[row,np.floor(xx).astype(int)%nx]; n=noise(121,1.6,3,512); m=1-ss(.002,.006,e+n*.0006)
    a=mix('4a2018','8a4028',np.clip(r*.8+n*.1+.1,0,1))*(1-m[...,None])+col('55504a')*m[...,None]; soot=ss(-.5,1.8,noise(122,2,1,30)); a*=(1-soot*.6)[...,None]; save('brick',a,-m*4+n*.7,.9)

def coal():
    d1,d2,i=cells(5,26); d1b,d2b,ib=cells(6,60); h=(1-d1)*9+(1-d1b)*3+noise(131,1.4,10,512)*.6; a=mix('08080a','2a2a30',np.clip(i*.5+ib*.3,0,1)); save('coal',a,h,np.clip(.35+ib*.4,.2,1))

def plates():
    # baklava desenli makine dairesi zemini
    g=20; u=(X+Y)*g; v=(X-Y)*g; a1=np.hypot(((X*g)%1-.5)*1,((Y*g)%1-.5)*1)
    ck=(np.floor(X*g)+np.floor(Y*g))%2; fx=(X*g)%1-.5; fy=(Y*g)%1-.5; p=np.where(ck==1,(fx+fy)*.707,(fx-fy)*.707); q=np.where(ck==1,(fx-fy)*.707,(fx+fy)*.707); b=ss(.03,-.03,np.sqrt((p/.40)**2+(q/.11)**2)-1)
    n=noise(141,1.8,2,300); r=ss(.3,1.9,noise(142,1.7,2,300)); a=mix('2c2b2a','4d4b49',np.clip(.4+b*.25+n*.12,0,1)); a=a*(1-r[...,None]*.5)+col('5a3018')*r[...,None]*.45; save('plates',a,b*3+n*.3,np.clip(.40-b*.08+r*.3,.15,1),np.clip(.8-r*.6,0,1))

def lino():
    n=noise(151,1,40,512); g=8; fx=(X*g)%1;fy=(Y*g)%1; ck=(np.floor(X*g)+np.floor(Y*g))%2; e=np.minimum(np.minimum(fx,1-fx),np.minimum(fy,1-fy)); m=1-ss(.008,.02,e)
    a=np.where(ck[...,None]==1,mix('8a3a28','a04a34',n01(n)),mix('c9bda4','ddd2ba',n01(n)))*(1-m*.4)[...,None]; w=n01(noise(152,2,1,60)); a*=(.75+.3*w)[...,None]; save('lino',a,-m+n*.1,np.clip(.35+w*.2,.1,1))

def ice():
    d1,d2,i=cells(9,9); n=noise(161,2.3,1,512); c=ss(.10,0,np.abs(noise(162,2.4,1,200))); a=mix('b9d6e4','eef7fb',np.clip(.55+n*.2-c*.4,0,1)); save('ice',a,n*6+(d1)*7+noise(163,1.3,20,512),np.clip(.35+n01(n)*.4,.1,1))

def canvas():
    w=np.sin(X*2*np.pi*128)*.5+np.sin(Y*2*np.pi*128)*.5; n=noise(171,2,1,60); a=mix('b9ae94','d6ccb3',np.clip(.5+n*.2,0,1))*(.92+.06*w)[...,None]; save('canvas',a,w*.6+n*2,.9,size=512)

def wool():
    t=np.sin((X*96+Y*96)*2*np.pi); w=np.sin(Y*2*np.pi*192); f=noise(181,.8,30,512); a=np.repeat((.78+.10*t+.05*w+.06*f)[...,None],3,-1); save('wool',a,t*.8+w*.3+f*.6,np.clip(.9-.05*t,0,1),size=512)

def leather():
    d1,d2,i=cells(12,60); e=ss(0,.25,d2-d1); n=noise(191,1.6,2,200); a=mix('24140c','4a2a1a',np.clip(.35+e*.3+n*.12,0,1)); save('leather',a,e*2+n*.5,np.clip(.42-e*.08+n*.04,.1,1),size=512)

# su yuzeyi icin iki katmanli normal
def water():
    h=noise(201,3.0,2,256); h2=noise(202,2.6,4,400,1.0,1.7)
    for nm,hh,s in(('water1',h,5.0),('water2',h2,3.2)):
        dx=(np.roll(hh,-1,1)-np.roll(hh,1,1))*.5*s; dy=(np.roll(hh,-1,0)-np.roll(hh,1,0))*.5*s; nn=np.stack([-dx,dy,np.ones_like(dx)],-1); nn/=np.linalg.norm(nn,axis=-1,keepdims=True)
        Image.fromarray(((nn*.5+.5)*255+.5).astype(np.uint8)).save(os.path.join(OUT,nm+'.webp'),quality=95)
    ns=np.stack([n01(noise(203+i,b,1,400)) for i,b in enumerate((2.2,1.4,3.0))],-1); Image.fromarray((ns*255).astype(np.uint8)).save(os.path.join(OUT,'noise.webp'),quality=95)


JOBS=[deck,oak,white,hull,funnel,rust,brass,steel,carpet,tile,marble,damask,brick,coal,plates,lino,ice,canvas,wool,leather,water]
if __name__=='__main__':
    # kullanim: python textures.py [isim ...]  -> verilmezse hepsi, paralel
    from concurrent.futures import ProcessPoolExecutor
    want=sys.argv[1:]; jobs=[j for j in JOBS if not want or j.__name__ in want]
    with ProcessPoolExecutor(5) as ex:
        for f in [ex.submit(j) for j in jobs]: f.result()
