"""Ic mekanlar: python args: boiler|corridor|stair|marconi [preview]"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from blib import *
A=sys.argv[sys.argv.index('--')+1:]; WHICH=A[0]; PREV='preview' in A
random.seed(7); reset(); b=Build(); R=random.random
WARM=(1,.70,.40); EMB=(1,.30,.07)
class small:
    def __enter__(s): b.small=True
    def __exit__(s,*a): b.small=False
def cagelamp(x,y,z,pw=70,rng=9,hang=.35):
    with small():
        b.tube('iron',[(x,y,z+hang),(x,y,z)],.02,5); b.push(tr(x,y,z)); b.lathe('iron',[(.03,.08),(.20,.0),(.21,-.02)],14); b.sphere('lamp',(0,0,-.10),.075,10)
        for i in range(6): q=pi*i/3; b.tube('iron',[(.10*cos(q),.10*sin(q),0),(.12*cos(q),.12*sin(q),-.13),(.03*cos(q),.03*sin(q),-.23)],.006,4)
        b.pop()
    b.lamp((x,y,z-.26),WARM,pw,.07,1,rng)
def pipe(pts,r,mat='iron',fl=True):
    with small():
        b.tube(mat,pts,r,12)
        if fl:
            for i in range(len(pts)-1):
                a,c=np.array(pts[i],float),np.array(pts[i+1],float); L=np.linalg.norm(c-a); n=int(L/2.2)
                for k in range(1,n+1): p=a+(c-a)*k/(n+1); d=(c-a)/L; b.tube(mat,[p-d*.03,p+d*.03],r*1.45,12,True)
def wheel(p,r=.26,axis='x',mat='red',s=1):
    with small():
        b.push(tr(*p)@(roty(pi/2) if axis=='x' else rotx(pi/2) if axis=='y' else np.eye(4))); b.tube(mat,[(r*cos(q),r*sin(q),0) for q in np.linspace(0,2*pi,21)[:-1]],.022,8,closed=True)
        for i in range(5): q=2*pi*i/5; b.tube(mat,[(0,0,0),(r*cos(q),r*sin(q),0)],.014,6)
        b.cyl('brass',(0,0,-.05),.05,.1,10); b.pop()
def gauge(p,r=.13,axis='x',s=1):
    with small():
        b.push(tr(*p)@(roty(s*pi/2) if axis=='x' else rotx(-s*pi/2))); b.lathe('brass',[(.01,-.05),(r*1.1,-.05),(r*1.15,.02),(r,.03),(r,.01)],20); b.cyl('cloth',(0,0,-.02),r,.025,20); b.box('black',(-.006,-.02,.008),(.006,r*.75,.012)); b.pop()

def boiler():
    """6 numarali kazan dairesi: x -11..11 , y 0(bas perde)..-34 ; zemin 0; yukseklik 9. Kapi y=-34 ardinda gecit ve 5 numara"""
    W=11;L=34;HH=9
    b.add([(-W,-L,0),(W,-L,0),(W,0,0),(-W,0,0)],[(0,1,2,3)],'plates'); b.col((-W,-L-16,-1),(W,0,0))
    # govde yan duvarlari + kaburgalar
    for s in(1,-1):
        b.add([(s*W,-L,0),(s*W,0,0),(s*W,0,HH),(s*W,-L,HH)],[(3,2,1,0) if s>0 else (0,1,2,3)],'iron'); b.col((s*W-.1 if s>0 else -W-1,-L,0),(W+1 if s>0 else -W+.1,0,HH))
        for y in np.arange(-1,-L,-1.6): b.box('iron',(s*W,y-.07,0),(s*(W-.32),y+.07,HH)); b.box('iron',(s*(W-.32),y-.16,0),(s*(W-.36),y+.16,HH))
        for z in(2.7,5.6): b.box('iron',(s*W,-L,z-.1),(s*(W-.42),0,z+.1))
    # tavan
    b.add([(-W,-L,HH),(W,-L,HH),(W,0,HH),(-W,0,HH)],[(3,2,1,0)],'iron')
    for y in np.arange(-2,-L,-3.2): b.box('iron',(-W,y-.12,HH-.45),(W,y+.12,HH))
    # perdeler
    def bulk(y,door,th=.18):
        if door:
            b.box('iron',(-W,y-th,0),(-1,y,HH),skip='we'); b.box('iron',(1,y-th,0),(W,y,HH),skip='we'); b.box('iron',(-1,y-th,2.2),(1,y,HH)); b.col((-W,y-th,0),(-1,y,HH)); b.col((1,y-th,0),(W,y,HH)); b.col((-1,y-th,2.3),(1,y,HH))
        else: b.box('iron',(-W,y,0),(W,y+th,HH)); b.col((-W,y,0),(W,y+th,HH))
        for x in np.arange(-W+1,W,1.25):
            if not(door and abs(x)<1.4): 
                for q in((0,.22) if not door else (-th-.22,-th),): b.box('iron',(x-.05,y+q[0]-(.22 if not door else 0),0),(x+.05,y+q[1]-(.22 if not door else 0),HH))
    bulk(0,False); bulk(-L,True)
    # su gecirmez kapi cercevesi
    for s in(1,-1): b.box('red',(s*1.0,-L+.0,0),(s*1.22,-L+.16,4.6),.02)
    b.box('red',(-1.22,-L,2.25),(1.22,-L+.16,2.45),.02); b.box('iron',(-1.3,-L,4.6),(1.3,-L+.3,4.9),.03); b.mark('door',(0,-L-.09,0)); b.mark('doorpos',(0,-L,0))
    # kazanlar: 2 sira x 2 (cift tarafli), ates kapaklari dunyaya (y yonunde)
    def blr(x,y0,y1,r=2.35):
        zc=r+.35; b.push(tr(x,y0,zc)@rotx(-pi/2)); Ln=y1-y0
        b.lathe('iron',[(r,0),(r,Ln)],40); 
        for z in(.05,Ln*.33,Ln*.66,Ln-.05): b.lathe('iron',[(r,z-.12),(r+.06,z-.10),(r+.06,z+.10),(r,z+.12)],40)
        b.pop(); b.col((x-r,y0,0),(x+r,y1,HH)); b.box('brick',(x-r*.8,y0+.3,0),(x+r*.8,y1-.3,1.0))
        for y,s in((y0,-1),(y1,1)):
            b.add([(x+r*cos(2*pi*i/40),y,zc+r*sin(2*pi*i/40)) for i in range(40)],[tuple(range(40))[::(1 if s<0 else -1)]],'iron',)
            with small():
                for i in range(36): q=2*pi*i/36; b.sphere('iron',(x+r*.94*cos(q),y,zc+r*.94*sin(q)),.045,6)
            for k,(dx,dz) in enumerate(((-1.38,-.55),(0,-1.12),(1.38,-.55))):
                fx,fz=x+dx,zc+dz; op=(k+int(abs(x)+abs(y)))%3==0
                b.push(tr(fx,y,fz)@rotx(pi/2 if s<0 else -pi/2)); b.lathe('iron',[(.60,-.02),(.60,.16),(.50,.18),(.44,.12)],24); 
                if op: b.cyl('ember',(0,0,-.02),.45,.02,24,smooth=False)
                else: 
                    b.cyl('iron',(0,0,.08),.45,.08,24)
                    with small():
                        for q in(-.2,0,.2): b.box('ember',(-.2,q-.022,.155),(.2,q+.022,.165))
                b.pop()
                if op:
                    b.lamp((fx,y+s*.5,fz),EMB,150,.35,2,8)
                    with small(): b.push(tr(fx+.52,y+s*.17,fz)@rotz(s*1.2)); b.cyl('iron',(.45,0,0),.01,.01,3); b.push(rotx(pi/2)); b.pop(); b.box('iron',(0,-.04,-.42),(.85,.04,.42),.03); b.pop()
                with small(): b.box('iron',(fx-.42,y+s*.02,fz-.95),(fx+.42,y+s*.2,fz-.66),.02); b.box('ember',(fx-.34,y+s*.2,fz-.88),(fx+.34,y+s*.205,fz-.84))
            gauge((x-.35,y+s*.08,zc+1.35),.15,'y',s); gauge((x+.35,y+s*.08,zc+1.35),.15,'y',s); 
            pipe([(x+1.0,y+s*.12,zc+1.2),(x+1.0,y+s*.12,zc+2.6),(x+1,y+s*.12,HH-.6)],.07,'brass')
        # duman kanali
        b.box('iron',(x-1.5,y0+.6,zc+r-.4),(x+1.5,y1-.6,HH),.1)
    for x in(-6.2,0,6.2): blr(x,-13.5,-6.2); blr(x,-27.5,-20.2)
    # komurlukler / komur
    for (x,y,w,d) in((-9.6,-17,1.4,2.2),(9.7,-16.5,1.3,1.8),(-9.7,-31,1.2,2.2),(9.6,-3.0,1.4,1.7)):
        P=[[(x+w*(u),y+d*(v),max(0,1.0*(1-(u*u+v*v)**.5*.98))*(.8+.35*R())) for u in np.linspace(-1,1,14)] for v in np.linspace(-1,1,14)]; b.grid('coal',P,flip=True); b.col((x-w*.6,y-d*.6,0),(x+w*.6,y+d*.6,.7))
    with small():
        for i in range(70): 
            s=.05+.09*R(); x=random.choice((-9,9.2,-8.6,8.9))+R()*1.6-.8; y=-34*R(); b.push(tr(x,y,s*.5)@rotz(R()*6)@rotx(R())); b.box('coal',(-s,-s*.8,-s*.6),(s,s*.8,s*.6),s*.3); b.pop()
        # el arabasi, kurekler
        for (x,y,a) in((3.2,-16.8,.4),(-3.6,-30.7,2.2),(3.0,-3.2,1.1)):
            b.push(tr(x,y,0)@rotz(a)); b.add([(-.35,-.5,.35),(.35,-.5,.35),(.35,.5,.35),(-.35,.5,.35),(-.5,-.75,.85),(.5,-.75,.85),(.5,.7,.85),(-.5,.7,.85)],[(3,2,1,0),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7),(0,1,2,3),(4,5,1,0),(5,6,2,1),(6,7,3,2),(7,4,0,3)],'iron'); b.push(tr(-.04,.75,.2)@roty(pi/2)); b.cyl('iron',(0,0,0),.2,.08,16); b.pop()
            for s in(-.4,.4): b.tube('oak',[(s*.6,.7,.25),(s,-.6,.6),(s,-1.4,.75)],.025,6)
            b.pop(); b.col((x-.5,y-.6,0),(x+.5,y+.6,.8))
        for (x,y) in((2.9,-5.9),(-2.9,-20),(8.8,-19.8)): b.tube('oak',[(x,y+.7,0.15),(x,y,1.35)],.02,6); b.push(tr(x,y+.78,.08)@rotx(.5)); b.box('steel',(-.14,-.2,0),(.14,.2,.02)); b.pop()
    # borular
    for z,r,x in((HH-1.1,.22,-3.1),(HH-1.1,.22,3.1),(HH-1.6,.13,-2.6),(HH-1.8,.10,2.5)): pipe([(x,-.2,z),(x,-L+.2,z)],r,'brass' if r<.12 else 'iron')
    for s in(1,-1): pipe([(s*10.3,-1,3.4),(s*10.3,-L+1,3.4)],.16); pipe([(s*10.35,-1,3.9),(s*10.35,-L+1,3.9)],.08,'brass')
    # vana istasyonlari (iki kisi) - y -16.8
    for i,s in enumerate((1,-1)):
        x=s*9.9; b.box('iron',(x-.25,-19.6,0),(x+.25,-19.1,1.0),.04); pipe([(x,-19.35,1),(x,-19.35,3.4)],.12,'red',True); b.mark('valve%d'%i,(x-s*.55,-19.35,1.3),0); b.col((x-.3,-19.7,0),(x+.3,-19,1.4)); gauge((x-s*.27,-19.35,1.85),.12,'x',-s)
    # merdiven/iskele: kacis icin basta
    with small():
        for s in(-.24,.24): b.tube('iron',[(-9.8+s,-.35,0),(-9.8+s,-.35,HH)],.03,6)
        for z in np.arange(.3,HH,.3): b.tube('iron',[(-10.04,-.35,z),(-9.56,-.35,z)],.014,5)
    # yirtik: bas sancak tarafinda su girisi
    b.mark('breach',(10.7,-6.5,1.2)); b.mark('breach2',(10.7,-22,1.5)); b.mark('beam',(-5.6,-30.6,0)); b.mark('start0',(1.6,-17.2,0)); b.mark('start1',(-1.4,-17.2,0)); b.mark('telegraph',(0,-33.2,3.3))
    for y in(-3,-16.9,-31): 
        for x in(-8.6,-3.1,3.1,8.6): cagelamp(x,y,5.4,110,11,HH-5.4-.4)
    with small(): b.sphere('redlamp',(0,-L+.35,3.4),.14,10); b.box('iron',(-.25,-L+.1,3.15),(.25,-L+.3,3.65),.03)
    b.lamp((0,-L+.8,3.4),(1,.12,.06),60,.12,3,10)
    # 2. kisim: gecit + sarmal iskele (y -34..-50)
    b.add([(-4,-L-16,0),(4,-L-16,0),(4,-L-.18,0),(-4,-L-.18,0)],[(0,1,2,3)],'plates')
    for s in(1,-1): b.add([(s*4,-L-16,0),(s*4,-L-.18,0),(s*4,-L-.18,HH),(s*4,-L-16,HH)],[(3,2,1,0) if s>0 else (0,1,2,3)],'iron'); b.col((min(s*4,s*5),-L-16,0),(max(s*4,s*5),-L-.18,HH))
    for s in(1,-1):
        for y in np.arange(-L-1.5,-L-16,-1.8): b.box('iron',(s*4,y-.06,0),(s*3.75,y+.06,HH))
    b.box('iron',(-4,-L-16.2,0),(4,-L-16,HH)); b.col((-4,-L-16.2,0),(4,-L-16,HH)); b.add([(-4,-L-16,HH),(4,-L-16,HH),(4,-L-.18,HH),(-4,-L-.18,HH)],[(3,2,1,0)],'iron')
    # duz merdiven yukari (y -40 -> -48), z 0->5.6
    n=26; z1=5.6; y0,y1=-L-4.5,-L-12.5
    for i in range(n): z=z1*(i+1)/n; y=y0+(y1-y0)*i/n; b.box('plates',(-1.1,y-.34,z-.05),(1.1,y,z),.01)
    for s in(1,-1):
        b.push(np.eye(4)); b.add([(s*1.1,y0,-.05),(s*1.1,y1,z1-.05),(s*1.1,y1,z1+.12),(s*1.1,y0,.22),(s*1.16,y0,-.05),(s*1.16,y1,z1-.05),(s*1.16,y1,z1+.12),(s*1.16,y0,.22)],[(0,1,2,3),(3,2,1,0),(4,5,6,7),(7,6,5,4),(3,2,6,7),(7,6,2,3)],'iron'); b.pop()
        with small():
            for i in range(0,n+1,4): z=z1*i/n; y=y0+(y1-y0)*i/n; b.tube('iron',[(s*1.13,y,z),(s*1.13,y,z+1)],.02,6)
            b.tube('steel',[(s*1.13,y0,1),(s*1.13,y1,z1+1),(s*1.13,y1-.1,z1+1)],.028,8)
        b.col((min(s*1.1,s*1.25),y1,0),(max(s*1.1,s*1.25),y0,z1+1))
    b.ramp(-1.1,y1,1.1,y0,z1,0,'y'); b.box('plates',(-4,-L-16,z1-.12),(4,y1,z1)); b.col((-4,-L-16,z1-.3),(4,y1,z1)); b.mark('exit',(0,-L-15,z1)); b.box('oak',(-.55,-L-16,z1),(.55,-L-15.93,z1+2.1),.02)
    for s in(1,-1):
        with small(): b.tube('steel',[(s*1.13,y1,z1+1),(s*4,y1,z1+1)],.028,8); b.tube('iron',[(s*2.6,y1,z1),(s*2.6,y1,z1+1)],.02,6)
        b.col((min(s*1.13,s*4),y1-.05,z1),(max(s*1.13,s*4),y1+.05,z1+1.2))
    cagelamp(0,-L-3,6,90,11,2.6); cagelamp(0,-L-13.8,8.2,60,8,.6); cagelamp(-2.8,-L-9,4,50,8,4.6)
    return [((8,-32.5,2.2),(-3,-14,2.2),75),((-9,-16.9,2),(8,-16.9,2.2),80),((0,-26,1.8) if 0 else (3.1,-33,2.4),(3.1,0,2.2),70),((3,-49,7.4),(0,-34,.5),75)]

def corridor():
    """Alt koridor (E guvertesi): x -1.7..1.7, y 0..-62; yan odalar"""
    W=1.75;L=62;HH=2.45
    b.add([(-W,-L,0),(W,-L,0),(W,0,0),(-W,0,0)],[(0,1,2,3)],'lino'); b.add([(-W,-L,HH),(W,-L,HH),(W,0,HH),(-W,0,HH)],[(3,2,1,0)],'paint'); b.col((-9,-L-6,-1),(9,1,0))
    rooms=[]
    def wall(s,y0,y1): 
        x=s*W; v=[(x,y0,0),(x,y1,0),(x,y1,HH),(x,y0,HH)]; b.add([(x,y0,1.05),(x,y1,1.05),(x,y1,HH),(x,y0,HH)],[(3,2,1,0) if s>0 else (0,1,2,3)],'paint'); b.add([(x,y0,0),(x,y1,0),(x,y1,1.05),(x,y0,1.05)],[(3,2,1,0) if s>0 else (0,1,2,3)],'paintgreen'); b.box('oak',(x,y0,1.02),(x-s*.03,y1,1.09)); b.box('oakdark',(x,y0,0),(x-s*.02,y1,.14))
        b.col((min(x,x+s*.15),y0,0),(max(x,x+s*.15),y1,HH))
    def cabdoor(s,y,op=False):
        x=s*W
        b.box('oak',(x-s*.05,y-.52,0),(x+s*.02,y-.44,2.1)); b.box('oak',(x-s*.05,y+.44,0),(x+s*.02,y+.52,2.1)); b.box('oak',(x-s*.05,y-.52,2.02),(x+s*.02,y+.52,2.12))
        if not op:
            b.box('paint',(x-s*.02,y-.44,0),(x+s*.02,y+.44,2.02))
            for z0,z1 in((.2,.9),(1.05,1.85)): b.box('paint',(x-s*.035,y-.32,z0),(x-s*.02,y+.32,z1),.01)
            with small(): b.sphere('brass',(x-s*.07,y+.36,1.0),.035,8); b.box('brass',(x-s*.04,y-.08,1.9),(x-s*.045,y+.08,1.97))
    def room(s,y,kind):
        """2.6 x 3.2 kamara, kapi y merkezinde"""
        x0=s*W;x1=s*(W+3.4); y0,y1=y-1.4,y+1.4; F=lambda f:f if s>0 else f[::-1]
        b.add([(x0,y0,0),(x1,y0,0),(x1,y1,0),(x0,y1,0)],[F((0,1,2,3))],'lino'); b.add([(x0,y0,HH),(x1,y0,HH),(x1,y1,HH),(x0,y1,HH)],[F((3,2,1,0))],'paint'); b.add([(x1,y0,0),(x1,y1,0),(x1,y1,HH),(x1,y0,HH)],[F((3,2,1,0))],'paint'); b.add([(x0,y0,0),(x1,y0,0),(x1,y0,HH),(x0,y0,HH)],[F((3,2,1,0))],'paint'); b.add([(x0,y1,0),(x1,y1,0),(x1,y1,HH),(x0,y1,HH)],[F((0,1,2,3))],'paint')
        for ya,yb in((y0,y-.45),(y+.45,y1)): b.add([(x0+s*.1,ya,0),(x0+s*.1,yb,0),(x0+s*.1,yb,HH),(x0+s*.1,ya,HH)],[F((0,1,2,3))],'paint')
        b.add([(x0+s*.1,y-.45,2.05),(x0+s*.1,y+.45,2.05),(x0+s*.1,y+.45,HH),(x0+s*.1,y-.45,HH)],[F((0,1,2,3))],'paint')
        b.col((min(x1,x1+s*.2),y0,0),(max(x1,x1+s*.2),y1,HH)); lo,hi=min(x0,x1),max(x0,x1); b.col((lo,y0-.15,0),(hi,y0,HH)); b.col((lo,y1,0),(hi,y1+.15,HH))
        if kind=='bunk':
            for z in(.45,1.45): b.box('oak',(x1-s*.95,y0+.02,z-.12),(x1,y1-.7,z),.02); b.box('cloth',(x1-s*.9,y0+.06,z),(x1-s*.05,y1-.74,z+.13),.05); b.box('cloth',(x1-s*.8,y0+.1,z+.13),(x1-s*.15,y0+.5,z+.24),.05); b.box('clothblue',(x1-s*.92,y0+.7,z+.02),(x1-s*.04,y1-.72,z+.16),.04)
            with small():
                for yy in(y0+.06,y1-.72): b.box('oak',(x1-s*.98,yy-.03,0),(x1-s*.92,yy+.03,1.9))
            b.col((min(x1,x1-s*.95),y0,0),(max(x1,x1-s*.95),y1-.7,1.6)); b.box('oak',(x0+s*.5,y1-.5,0),(x0+s*1.4,y1-.02,.95),.02); b.col((min(x0+s*.5,x0+s*1.4),y1-.5,0),(max(x0+s*.5,x0+s*1.4),y1,.95))
            with small(): b.box('leather',(x0+s*1.7,y1-.55,0),(x0+s*2.3,y1-.15,.38),.05); b.cyl('steel',(x0+s*.9,y1-.28,.95),.12,.06,14,.16)
        elif kind=='elec':
            b.box('iron',(x1-s*.25,y0+.3,.6),(x1,y1-.3,2.1),.03)
            with small():
                for i in range(4):
                    for j in range(2): yy=y0+.6+i*.5; zz=.95+j*.65; b.box('marble',(x1-s*.27,yy-.16,zz-.2),(x1-s*.25,yy+.16,zz+.2)); b.box('brass',(x1-s*.33,yy-.02,zz-.14),(x1-s*.27,yy+.02,zz+.14)); b.sphere('rubber',(x1-s*.36,yy,zz+.13),.035,8)
            b.mark('breaker',(x1-s*.9,y,1.3)); pipe([(x1-s*.12,y1-.5,2.1),(x1-s*.12,y1-.5,HH)],.04,'brass',False)
        elif kind=='store':
            for z in(.4,.95,1.5): b.box('oak',(x1-s*.5,y0+.05,z),(x1,y1-.05,z+.04))
            with small():
                for z in(.44,.99,1.54):
                    for i in range(6): yy=y0+.3+i*.42; w=.1+.08*R(); b.box(random.choice(('leather','canvas','oak','cloth')),(x1-s*.42,yy-w,z),(x1-s*.08,yy+w,z+.15+.25*R()),.02)
            b.col((min(x1,x1-s*.5),y0,0),(max(x1,x1-s*.5),y1,HH)); b.mark('locker',(x1-s*.95,y,1.2))
        cagelamp(x0+s*1.7,y,2.12,28,5,.3)
    ops={(1,-9):'bunk',(-1,-14):'store',(1,-23):'elec',(-1,-29):'bunk',(-1,-44):'bunk',(1,-49):'bunk'}
    for s in(1,-1):
        y=0; ds=[(-yy) for yy in range(4,62,5)] if s>0 else [(-yy) for yy in range(4,62,5)]
        cuts=sorted([k[1] for k in ops if k[0]==s],reverse=True); cur=0
        for c in cuts: wall(s,c+.45,cur); b.add([(s*W,c-.45,2.05),(s*W,c+.45,2.05),(s*W,c+.45,HH),(s*W,c-.45,HH)],[(3,2,1,0) if s>0 else (0,1,2,3)],'paint'); cabdoor(s,c,True); room(s,c,ops[s,c]); cur=c-.45
        wall(s,-L,cur)
        for d in ds:
            if (s,d) not in ops: cabdoor(s,d)
    # tavanda borular, kirisler
    for x,r,m in((-1.35,.09,'paint'),(-1.1,.06,'red'),(1.3,.10,'paint'),(1.05,.05,'brass')): pipe([(x,0,HH-.16),(x,-L,HH-.16)],r,m)
    for y in np.arange(-3,-L,-6.2): b.box('paint',(-W,y-.07,HH-.14),(W,y+.07,HH)); cagelamp(0,y-2.4,2.18,42,8,.25)
    # kafes kapilar cercevesi (y=-36) ve elektrik kablosu bolgesi (y=-18..-22)
    b.mark('gate',(0,-36,0)); b.mark('wire',(0,-19,0)); b.mark('crank',(-1.45,-35,1.1)); b.mark('latch',(1.4,-37,1.1))
    for s in(1,-1): b.box('iron',(s*W,-36.06,0),(s*(W-.12),-35.94,HH))
    b.box('iron',(-W,-36.06,HH-.12),(W,-35.94,HH))
    b.box('iron',(-W-.0,-35.2,.9),(-W+.18,-34.8,1.4),.02)
    # son: merdiven bosluklu yukari
    b.box('paint',(-W,.0,0),(W,.12,HH)); b.col((-W,0,0),(W,.2,HH)); b.box('oak',(-.5,-.05,0),(.5,0,2.05),.02)
    y0=-L;n=14; 
    for i in range(n): z=2.8*(i+1)/n; b.box('oak',(-W,y0-.3*(i+1),0),(W,y0-.3*i,z)); 
    b.ramp(-W,y0-4.2,W,y0,2.8,0,'y'); HT=5.6; b.box('plates',(-W,y0-7,2.6),(W,y0-4.2,2.8)); b.col((-W,y0-7,2.3),(W,y0-4.2,2.8))
    for s in(1,-1): b.add([(s*W,y0-7,0),(s*W,y0,0),(s*W,y0,HT),(s*W,y0-7,HT)],[(3,2,1,0) if s>0 else (0,1,2,3)],'paint'); b.col((min(s*W,s*2),y0-7,0),(max(s*W,s*2),y0,HT)); 
    with small(): 
        for s in(1,-1): b.tube('oak',[(s*(W-.08),y0,1),(s*(W-.08),y0-4.2,3.8),(s*(W-.08),y0-6,3.8)],.035,8)
    b.add([(-W,y0,HH),(W,y0,HH),(W,y0,HT),(-W,y0,HT)],[(0,1,2,3)],'paint'); b.box('paint',(-W,y0-7.12,0),(W,y0-7,HT)); b.col((-W,y0-7.2,0),(W,y0-7,HT)); b.box('oak',(-.5,y0-7,2.8),(.5,y0-6.95,4.9),.02); b.add([(-W,y0-7,HT),(W,y0-7,HT),(W,y0,HT),(-W,y0,HT)],[(3,2,1,0)],'paint'); b.mark('exit',(0,y0-6,2.8)); cagelamp(0,y0-3.5,5.1,60,8,.45)
    b.mark('start0',(.6,-2,0)); b.mark('start1',(-.6,-2,0)); b.mark('trap1',(4,-9,0)); b.mark('trap2',(-4,-44,0)); b.mark('trap3',(4,-49,0))
    with small():
        for x,y,m in((1.3,-6,'leather'),(-1.2,-26,'leather'),(1.25,-40,'canvas'),(-1.3,-52,'leather')): b.box(m,(x-.25,y-.35,0),(x+.25,y+.35,.42),.06); b.col((x-.25,y-.35,0),(x+.25,y+.35,.42))
    return [((0,-1,1.7),(0,-30,1.1),75),((0,-22,1.6),(4.5,-23.3,1.2),75),((0,-56,1.6),(0,-66,3),70),((1.2,-29,1.6),(-5,-29.3,.9),75)]

def stair():
    """Buyuk merdiven: A guvertesi holu z=0, sahanlik, filika guvertesi z=4.8; kubbe"""
    WX,WY=9.0,8.5; Z2=4.8; HT=8.2
    b.add([(-WX,-WY,0),(WX,-WY,0),(WX,WY,0),(-WX,WY,0)],[(0,1,2,3)],'tile'); b.col((-WX,-WY,-1),(WX,WY,0))
    # duvarlar (mese lambri)
    def lamb(p0,p1,z0,z1,n,win=None):
        """p0->p1 yonunde, iceri normal solda"""
        p0=np.array(p0,float);p1=np.array(p1,float); L=np.linalg.norm(p1-p0); a=atan2(p1[1]-p0[1],p1[0]-p0[0]); b.push(tr(p0[0],p0[1],0)@rotz(a)); h=z1-z0; b.rot=True
        b.add([(0,0,z0),(L,0,z0),(L,0,z1),(0,0,z1)],[(3,2,1,0)],'oak'); b.box('oakdark',(0,0,z0),(L,.05,z0+.22)); 
        w=L/n
        for i in range(n):
            x0=i*w+.14;x1=(i+1)*w-.14
            for za,zb in((z0+.32,z0+1.0),(z0+1.18,z1-.42)):
                f=.055; b.box('oakdark',(x0,0,za),(x1,.03,za+f),.01);b.box('oakdark',(x0,0,zb-f),(x1,.03,zb),.01);b.box('oakdark',(x0,0,za),(x0+f,.03,zb),.01);b.box('oakdark',(x1-f,0,za),(x1,.03,zb),.01); b.box('oak',(x0+.12,0,za+.12),(x1-.12,.022,zb-.12),.012)
            b.box('oak',(i*w-.07,0,z0+.22),(i*w+.07,.075,z1-.25),.015)
            with small(): b.box('gold',(i*w-.09,0,z1-.36),(i*w+.09,.10,z1-.25),.02)
        b.box('oak',(L-.07,0,z0+.22),(L,.075,z1-.25),.015); b.rot=False; b.box('oak',(0,0,z0+1.04),(L,.06,z0+1.12),.015); b.box('oak',(0,0,z1-.25),(L,.16,z1),.03); b.box('oakdark',(0,0,z1-.12),(L,.22,z1-.04),.02); b.pop()
    H1=Z2-.35
    for z0,z1 in((0,H1),(Z2,HT)):
        lamb((WX,-WY),(-WX,-WY),z0,z1,12) if 0 else None
        lamb((WX,WY),(-WX,WY),z0,z1,12) if 0 else None
    def walls(z0,z1):
        # ic normal: p yonunde saga/sola dikkat -> y ekseni +: ice
        lamb((-WX,-WY),(WX,-WY),z0,z1,12); lamb((WX,-WY),(WX,WY),z0,z1,11); lamb((WX,WY),(-WX,WY),z0,z1,12); lamb((-WX,WY),(-WX,-WY),z0,z1,11)
    walls(0,H1); walls(Z2,HT)
    for a,c in(((-WX-.3,-WY-.3,0),(WX+.3,-WY+.05,HT)),((-WX-.3,WY-.05,0),(WX+.3,WY+.3,HT)),((-WX-.3,-WY,0),(-WX+.05,WY,HT)),((WX-.05,-WY,0),(WX+.3,WY,HT))): b.col(a,c)
    # ust kat dosemesi: ortada bosluk x -4.6..4.6 , y -5..5.2
    OX,OY0,OY1=4.6,-4.6,5.4
    def slab(x0,y0,x1,y1):
        b.box('tile',(x0,y0,Z2-.02),(x1,y1,Z2)); b.box('paint',(x0,y0,H1),(x1,y1,Z2-.02)); b.col((x0,y0,H1),(x1,y1,Z2))
    slab(-WX,-WY,WX,OY0); slab(-WX,OY1,WX,WY); slab(-WX,OY0,-OX,OY1); slab(OX,OY0,WX,OY1)
    # alt kat tavan kasetleri
    for x in np.arange(-8,9,2):
        for y0,y1 in((-WY,OY0),(OY1,WY)): b.box('paint',(x-.06,y0,H1-.1),(x+.06,y1,H1),.02)
    # sutunlar
    for x in(-OX-.05,OX+.05):
        for y in(OY0,0.4,OY1):
            b.box('oak',(x-.22,y-.22,0),(x+.22,y+.22,.9),.03); b.push(tr(x,y,.9)); b.lathe('oak',[(.2,0),(.21,.05),(.16,.1),(.15,H1-1.35),(.17,H1-1.3)],18); b.pop(); b.box('gold',(x-.2,y-.2,H1-.42),(x+.2,y+.2,H1-.3),.03); b.box('oak',(x-.24,y-.24,H1-.3),(x+.24,y+.24,H1),.03); b.col((x-.22,y-.22,0),(x+.22,y+.22,H1))
            b.box('oak',(x-.16,y-.16,Z2),(x+.16,y+.16,HT),.03); b.box('gold',(x-.19,y-.19,HT-.5),(x+.19,y+.19,HT-.4),.02); b.col((x-.16,y-.16,Z2),(x+.16,y+.16,HT))
    # merdiven: alt kol y -3 -> 1.2 (z 0->2.6), sahanlik y 1.2..3.2 , yan kollar geri doner x +-  -> y 1.2 -> -3 (z 2.6 ->4.8)
    zl=2.6;y0,y1=-3.1,1.3; n=15; Wm=2.1
    for i in range(n):
        z=zl*(i+1)/n; ya=y0+(y1-y0)*i/n; fl=.9*max(0,1-i/4)**2; b.box('oak',(-Wm-fl,ya,0),(Wm+fl,y1,z)) if i%1==0 else 0; b.box('marble',(-Wm-fl-.03,ya-.04,z-.045),(Wm+fl+.03,ya+.31,z),.015); b.box('carpet',(-1.45,ya-.02,z),(1.45,ya+.30,z+.012))
        b.box('carpet',(-1.45,ya-.055,z-zl/n+.01),(1.45,ya-.04,z+.01))
    b.ramp(-Wm-.05,y0,Wm+.05,y1,0,zl,'y')
    b.box('oak',(-5-.0,y1,0),(5,3.6,zl-.03)) ; b.box('marble',(-4.6,y1,zl-.04),(4.6,3.6,zl)); b.box('carpet',(-1.45,y1,zl),(1.45,3.3,zl+.012)); b.col((-4.6,y1,0),(4.6,3.6,zl)); b.col((-4.6,3.4,zl),(4.6,3.7,HT))
    # arka duvar (saat panosu)
    b.rot=True; b.box('oak',(-4.6,3.4,0),(4.6,3.6,Z2+1.05)); b.rot=False
    for s in(1,-1):
        m=13
        for i in range(m):
            z=zl+(Z2-zl)*(i+1)/m; ya=y1-(4.4)*i/m; b.box('oak',(s*2.55,-3.1,z-.35 if i<m-1 else z-.4),(s*4.55,ya,z)) if 0 else b.box('oak',(s*2.55,ya-.36,z-.30),(s*4.55,ya,z)); b.box('marble',(s*2.52,ya-.35,z-.045),(s*4.58,ya+.04,z),.015); b.box('carpet',(s*2.85,ya-.33,z),(s*4.25,ya+.02,z+.012)); b.box('carpet',(s*2.85,ya+.04,z-(Z2-zl)/m),(s*4.25,ya+.055,z+.01))
        b.ramp(min(s*2.5,s*4.6),-3.1,max(s*2.5,s*4.6),y1,Z2,zl,'y'); lo,hi=sorted((s*2.4,s*2.55))
        # yan kol ici duvar (yanaklar)
        for xx in(2.5,4.55):
            b.add([(s*xx,y1,zl-.35),(s*xx,-3.1,Z2-.4),(s*xx,-3.1,Z2+.12),(s*xx,y1,zl+.16),(s*(xx+.08),y1,zl-.35),(s*(xx+.08),-3.1,Z2-.4),(s*(xx+.08),-3.1,Z2+.12),(s*(xx+.08),y1,zl+.16)],[(0,1,2,3),(3,2,1,0),(4,5,6,7),(7,6,5,4),(3,2,6,7),(7,6,2,3),(0,1,5,4),(4,5,1,0)],'oak')
        b.col((lo,-3.1,2.9),(hi,y1,Z2+1)); b.box('tile',(s*2.5,-4.6,Z2-.02),(s*4.6,-3.1,Z2)); b.box('paint',(s*2.5,-4.6,H1),(s*4.6,-3.1,Z2-.02)); b.col((min(s*2.5,s*4.6),-4.6,H1),(max(s*2.5,s*4.6),-3.1,Z2))
    # korkuluklar (ferforje + altin)
    def balus(p,q,h=.98,col=True):
        p=np.array(p,float);q=np.array(q,float); L=np.linalg.norm(q-p); n=max(1,round(L/.62)); up=np.array([0,0,1.]); d=(q-p)/n
        with small():
            b.tube('oak',[p+up*h,q+up*h],.05,10); b.tube('iron',[p+up*.1,q+up*.1],.018,6); b.tube('iron',[p+up*(h-.12),q+up*(h-.12)],.018,6)
            for i in range(n):
                a=p+d*i; c=a+d/2; 
                b.tube('iron',[a,a+up*h],.016,6)
                for sg in(1,-1):
                    pts=[c+d*sg*.42*cos(t)*(1-.45*t/pi)+up*(.5+.30*sin(t)*sg) for t in np.linspace(0,2.4*pi,14)]; b.tube('iron',pts,.011,5)
                b.push(tr(*(c+up*.52))); b.lathe('gold',[(.005,-.09),(.05,-.03),(.055,.03),(.005,.09)],10); b.pop(); b.sphere('gold',tuple(a+up*(h-.2)),.026,8)
        if col and abs(p[2]-q[2])<.1: lo=np.minimum(p,q)-.06;hi=np.maximum(p,q)+.06; b.col((lo[0],lo[1],p[2]),(hi[0],hi[1],p[2]+1.2))
    def newel(x,y,z,big=False):
        r=.15 if big else .1; b.box('oak',(x-r,y-r,z),(x+r,y+r,z+1.12),.025); b.box('oakdark',(x-r*1.25,y-r*1.25,z+1.12),(x+r*1.25,y+r*1.25,z+1.2),.02); b.push(tr(x,y,z+1.2)); 
        with small(): b.lathe('gold',[(r*.5,0),(r*.9,.08),(r*.8,.18),(r*.25,.28),(.01,.36)],14)
        b.pop()
    for s in(1,-1): 
        balus((s*(Wm+.05),y0+.2,.17),(s*(Wm+.05),y1,zl)); newel(s*(Wm+.35),y0-.05,0,True); newel(s*(Wm+.05),y1+.05,zl,True); b.col((s*(Wm+.05)-.08,y0,0),(s*(Wm+.05)+.08,y1,zl+1))
        balus((s*2.54,y1,zl+.16),(s*2.54,-3.1,Z2+.1)); newel(s*2.54,-3.15,Z2)
        balus((s*4.6,OY1,Z2),(s*4.6,1.3,Z2)); balus((s*4.6,1.3,Z2),(s*4.6,-3.1,Z2),col=True)
        balus((s*4.6,-4.6,Z2),(s*2.5,-4.6,Z2),col=False) if 0 else None
    balus((-2.5,-3.15,Z2),(-2.5,-4.6,Z2)); balus((2.5,-4.6,Z2),(2.5,-3.15,Z2)); balus((-2.5,-4.6,Z2),(2.5,-4.6,Z2)); balus((-4.6,OY1,Z2),(4.6,OY1,Z2))
    # melek kandil (soyut): ana direkte bronz lamba tasiyan figuratif olmayan kandil
    with small():
        for s in(1,-1): x=s*(Wm+.35); b.push(tr(x,y0-.05,1.2)); b.lathe('brass',[(.10,0),(.05,.1),(.035,.5),(.08,.56),(.03,.62)],12); b.pop()
        for s in(1,-1):
            x=s*(Wm+.35); b.push(tr(x,y0-.05,1.82)); b.sphere('lamp',(0,0,.12),.12,12); b.pop()
            for i in range(3): q=2*pi*i/3; b.tube('brass',[(x,y0-.05,1.65),(x+.16*cos(q),y0-.05+.16*sin(q),1.62),(x+.22*cos(q),y0-.05+.22*sin(q),1.78)],.014,6); b.sphere('lamp',(x+.22*cos(q),y0-.05+.22*sin(q),1.84),.05,8)
    for s in(1,-1): b.lamp((s*(Wm+.35),y0-.05,2.35),WARM,70,.12,1,8)
    # saat panosu
    with small():
        b.box('oakdark',(-1.0,3.3,zl+.9),(1.0,3.42,zl+3.1),.05); b.box('oak',(-.82,3.26,zl+1.02),(.82,3.34,zl+2.9),.04); b.push(tr(0,3.25,zl+2.05)@rotx(pi/2)); b.lathe('gold',[(.40,-.02),(.46,.03),(.40,.06),(.36,.03)],32); b.cyl('cloth',(0,0,0),.37,.02,32,smooth=False)
        for i in range(12): q=pi*i/6; b.push(rotz(q)); b.box('black',(-.012,.27,.02),(.012,.33,.026)); b.pop()
        b.pop()
        for s in(1,-1):
            b.push(tr(s*.62,3.25,zl+1.9)); b.lathe('gold',[(.05,-.6),(.09,-.4),(.05,-.1),(.10,.2),(.04,.5),(.01,.6)],10,sy=.5); b.pop()
            b.tube('gold',[(s*.75*cos(t)*(1-t/9),3.24,zl+2.62+.22*sin(t)) for t in np.linspace(0,2.6*pi,24)],.02,6)
        b.tube('gold',[(x,3.24,zl+1.25+.08*sin(x*9)) for x in np.linspace(-.7,.7,30)],.022,6)
    b.mark('clock',(0,3.18,zl+2.05))
    # kubbe
    b.add([(-WX,-WY,HT),(WX,-WY,HT),(WX,-4.2,HT),(-WX,-4.2,HT)],[(3,2,1,0)],'paint'); b.add([(-WX,4.9,HT),(WX,4.9,HT),(WX,WY,HT),(-WX,WY,HT)],[(3,2,1,0)],'paint'); b.add([(-WX,-4.2,HT),(-5.3,-4.2,HT),(-5.3,4.9,HT),(-WX,4.9,HT)],[(3,2,1,0)],'paint'); b.add([(5.3,-4.2,HT),(WX,-4.2,HT),(WX,4.9,HT),(5.3,4.9,HT)],[(3,2,1,0)],'paint')
    cy=.35; n=48
    def el(k,z,q): return (5.3*k*cos(q),cy+4.55*k*sin(q),z)
    def rc(q): c,s=cos(q),sin(q); m=min(5.3/abs(c) if abs(c)>1e-6 else 1e9,4.55/abs(s) if abs(s)>1e-6 else 1e9); return (m*c,cy+m*s,HT)
    qs=[2*pi*i/n for i in range(n)]; b.grid('paint',[[rc(q) for q in qs],[el(.93,HT,q) for q in qs]],closed=True,flip=False,smooth=False); b.grid('paint',[[el(.93,HT,q) for q in qs],[el(.93,HT+.55,q) for q in qs],[el(.88,HT+.62,q) for q in qs]],closed=True,flip=False)
    D=[[el(.88*cos(t),HT+.62+1.7*sin(t),q) for q in qs] for t in np.linspace(0,pi/2-.03,10)]; b.grid('domeglass',D,closed=True,flip=False); b.grid('domeglass',D,closed=True,flip=True)
    with small():
        for i in range(0,n,2): b.tube('iron',[el(.875*cos(t),HT+.62+1.68*sin(t),qs[i]) for t in np.linspace(0,pi/2-.05,9)],.03,5)
        for t in(.03,.35,.7,1.1): b.tube('gold' if t<.1 else 'iron',[el(.872*cos(t),HT+.62+1.67*sin(t),q) for q in qs],.035,6,closed=True)
        for i in range(0,n): b.push(tr(*el(.935,HT+.28,qs[i]))); b.lathe('gold',[(.01,-.16),(.07,-.05),(.05,.08),(.01,.18)],8); b.pop()
    for i in range(6): q=2*pi*i/6; b.lamp(el(.5,HT+1.0,q),(1,.86,.66),150,.5,1,13)
    # avize
    with small():
        b.tube('brass',[(0,cy,HT+2.2),(0,cy,HT-.6)],.025,6); b.push(tr(0,cy,HT-.6)); b.lathe('gold',[(.02,.2),(.2,.05),(.28,-.1),(.05,-.3),(.01,-.4)],16)
        for i in range(8): q=pi*i/4; b.tube('gold',[(.1*cos(q),.1*sin(q),-.05),(.5*cos(q),.5*sin(q),-.25),(.75*cos(q),.75*sin(q),-.05)],.018,6); b.sphere('lamp',(.75*cos(q),.75*sin(q),.05),.075,10)
        b.pop()
    b.lamp((0,cy,HT-1.0),WARM,160,.3,1,12); b.mark('chandelier',(0,cy,HT-.6))
    # apliklar
    def sconce(x,y,z,nx,ny):
        with small():
            b.sphere('gold',(x+nx*.05,y+ny*.05,z),.07,8); tx,ty=-ny,nx
            for s in(1,-1): p=(x+nx*.18+tx*s*.16,y+ny*.18+ty*s*.16,z+.05); b.tube('gold',[(x+nx*.06,y+ny*.06,z),(x+nx*.18+tx*s*.1,y+ny*.18+ty*s*.1,z-.08),p],.014,6); b.push(tr(p[0],p[1],p[2]+.03)); b.lathe('lamp',[(.03,0),(.075,.05),(.08,.12),(.05,.16),(.01,.17)],10); b.pop()
        b.lamp((x+nx*.4,y+ny*.4,z+.12),WARM,34,.12,1,7)
    for z in(2.3,Z2+2.0):
        for x in(-6,6): sconce(x,-WY,z,0,1); sconce(x,WY,z,0,-1)
        for y in(-5,0.4,5.6): sconce(-WX,y,z,1,0); sconce(WX,y,z,-1,0)
    # kapilar
    def ddoor(x,y,z,a,name):
        b.push(tr(x,y,z)@rotz(a)); b.box('oakdark',(-1.15,.0,0),(1.15,.14,2.75),.02)
        for s in(1,-1): b.box('oak',(0,.12,.02),(s*.92,.19,2.45),.02); b.box('winlit',(s*.2,.18,1.1),(s*.74,.2,2.2)); b.box('oakdark',(s*.18,.18,.25),(s*.76,.205,.9),.01)
        with small():
            for s in(1,-1): b.tube('brass',[(s*.1,.24,.95),(s*.1,.24,1.4)],.018,6)
            for s in(1,-1): b.tube('brass',[(s*.47,.21,1.1),(s*.47,.21,2.2)],.01,4)
        b.pop(); b.mark(name,(x-sin(a)*1.1,y+cos(a)*1.1,z))
    ddoor(0,-WY,0,0,'doorA'); ddoor(WX,-6.6,Z2,pi/2,'doorDeckS'); ddoor(-WX,-6.6,Z2,-pi/2,'doorDeckP'); ddoor(-WX,-6.6,0,-pi/2,'doorElec'); ddoor(WX,-6.6,0,pi/2,'doorC')
    # devre panosu (alt kat, arka sol) ve sema (ust kat)
    b.box('iron',(-8.95,2.2,.8),(-8.75,4.2,2.2),.03); b.mark('panel',(-8.75,3.2,1.5)); b.mark('schema',(7.2,8.4,Z2+1.55)); b.box('oakdark',(6.2,8.38,Z2+.95),(8.2,8.46,Z2+2.15),.02); b.box('cloth',(6.3,8.36,Z2+1.03),(8.1,8.39,Z2+2.07))
    # mobilya
    def sofa(x,y,a,z=0,L=1.9):
        b.push(tr(x,y,z)@rotz(a)); b.box('oak',(-L/2,-.4,.1),(L/2,.4,.28),.03); b.box('velvet',(-L/2+.05,-.38,.28),(L/2-.05,.36,.48),.07); b.box('velvet',(-L/2+.05,-.42,.45),(L/2-.05,-.22,1.05),.08); 
        for s in(1,-1): b.box('velvet',(s*(L/2-.16),-.4,.3),(s*L/2,.38,.72),.06)
        with small():
            for dx in(-L/2+.08,L/2-.08):
                for dy in(-.34,.34): b.cyl('oakdark',(dx,dy,0),.035,.12,8)
        b.pop(); c=np.array([[dx,dy,0,1] for dx in(-L/2,L/2) for dy in(-.42,.4)])@(tr(x,y)@rotz(a)).T; b.col((c[:,0].min(),c[:,1].min(),z),(c[:,0].max(),c[:,1].max(),z+.9))
    def palm(x,y,z=0):
        with small():
            b.push(tr(x,y,z)); b.lathe('brass',[(.18,0),(.24,.15),(.26,.4),(.22,.46),(.19,.44)],16); b.cyl('coal',(0,0,.38),.2,.02,14); b.tube('oakdark',[(0,0,.35),(.03,0,.9)],.04,6)
            for i in range(13):
                q=i*2.4;r=.55+.25*R(); h=1.1+.7*R(); mid=[(.03+r*.45*cos(q)*t*2,r*.45*sin(q)*t*2,.85+h*(t-t*t*.85)) for t in np.linspace(0,1,7)]; t_=np.array([-sin(q),cos(q),0]); P=[[tuple(np.array(p)+t_*w*.075*sin(pi*(.12+.86*k/6))-np.array([0,0,abs(w)*.03])) for w in(-1,0,1)] for k,p in enumerate(mid)]; b.grid('paintgreen',P); b.grid('paintgreen',P,flip=True)
            b.pop()
        b.col((x-.25,y-.25,z),(x+.25,y+.25,z+1.2))
    sofa(-6.8,8.0,pi); sofa(6.8,8.0,pi) if 0 else None; sofa(8.4,1.5,pi/2); sofa(-8.4,-2.2,-pi/2); sofa(-6.5,8.0,pi,Z2); sofa(8.4,2.4,pi/2,Z2); sofa(-8.4,2.4,-pi/2,Z2)
    for p in((8.3,-1,0),(-8.4,-.4,0),(8.3,7.8,0),(-8.3,7.8,0),(-8.3,7.8,Z2),(8.4,-.4,Z2),(-8.4,-.4,Z2)): palm(*p)
    b.box('carpet',(-3.2,-7.6,.0),(3.2,-4.2,.014)); 
    b.mark('start0',(1.2,-6.8,0)); b.mark('start1',(-1.2,-6.8,0))
    return [((0,-7.9,1.8),(0,3,2.9),82),((7.5,-7.6,6.6),(-3,2,3),75),((0,-4.2,6.5),(0,.4,10),70),((-4.5,-7.2,1.7),(6,5,2.2),72)]

def marconi():
    """Telsiz odasi: x -3..3 y -2.4..2.4 h 2.5 + sessiz oda"""
    X,Y,HH=3.1,2.5,2.5
    b.add([(-X,-Y,0),(X,-Y,0),(X,Y,0),(-X,Y,0)],[(0,1,2,3)],'lino'); b.col((-X,-Y,-1),(X,Y,0)); b.add([(-X,-Y,HH),(X,-Y,HH),(X,Y,HH),(-X,Y,HH)],[(3,2,1,0)],'paint')
    def w(p0,p1):
        a=atan2(p1[1]-p0[1],p1[0]-p0[0]);L=math.dist(p0,p1); b.push(tr(*p0)@rotz(a)); b.add([(0,0,1.1),(L,0,1.1),(L,0,HH),(0,0,HH)],[(3,2,1,0)],'paint'); b.rot=True; b.add([(0,0,0),(L,0,0),(L,0,1.1),(0,0,1.1)],[(3,2,1,0)],'oak'); n=int(L/.6)
        for i in range(n+1): b.box('oakdark',(i*L/n-.03,0,.1),(i*L/n+.03,.025,1.05),.008)
        b.rot=False; b.box('oak',(0,0,1.05),(L,.05,1.13),.012); b.box('oakdark',(0,0,0),(L,.03,.14)); b.box('paint',(0,0,HH-.12),(L,.08,HH),.02); b.pop()
    w((-X,-Y),(X,-Y));w((X,-Y),(X,Y));w((X,Y),(-X,Y));w((-X,Y),(-X,-Y))
    for a,c in(((-X-.2,-Y-.2,0),(X+.2,-Y,HH)),((-X-.2,Y,0),(X+.2,Y+.2,HH)),((-X-.2,-Y,0),(-X,Y,HH)),((X,-Y,0),(X+.2,Y,HH))): b.col(a,c)
    # masa (arka duvar y=+Y)
    b.box('oak',(-2.4,Y-.85,.74),(1.4,Y-.03,.79),.012); b.col((-2.4,Y-.85,0),(1.4,Y,.8))
    for x0 in(-2.35,.55): 
        b.box('oak',(x0,Y-.78,0),(x0+.8,Y-.05,.74),.01)
        with small():
            for i in range(3): b.box('oakdark',(x0+.05,Y-.8,.08+i*.215),(x0+.75,Y-.775,.27+i*.215),.008); b.tube('brass',[(x0+.32,Y-.82,.2+i*.215),(x0+.48,Y-.82,.2+i*.215)],.011,6)
    Z=.79
    with small():
        # mors anahtari
        b.box('oakdark',(-.62,Y-.72,Z),(-.34,Y-.52,Z+.025),.006); b.box('brass',(-.60,Y-.63,Z+.05),(-.38,Y-.60,Z+.065),.003); b.cyl('brass',(-.45,Y-.615,Z+.02),.02,.05,10); b.cyl('rubber',(-.60,Y-.615,Z+.06),.025,.03,12)
        # manyetik detektor (iki makara)
        b.box('oak',(-1.75,Y-.5,Z),(-.95,Y-.2,Z+.22),.012)
        for x in(-1.55,-1.15): b.cyl('oakdark',(x,Y-.35,Z+.22),.12,.05,20); b.cyl('brass',(x,Y-.35,Z+.27),.03,.03,10)
        b.tube('brass',[(-1.55,Y-.47,Z+.25),(-1.15,Y-.47,Z+.25)],.006,4)
        # ayarlayici
        b.box('oak',(-.2,Y-.45,Z),(.4,Y-.1,Z+.34),.012); 
        for x in(-.05,.12,.29): b.push(tr(x,Y-.455,Z+.2)@rotx(pi/2)); b.cyl('brass',(0,0,0),.055,.02,18); b.cyl('rubber',(0,0,.02),.025,.03,12); b.pop()
        # kulaklik
        b.tube('steel',[(-.95+.09*cos(t),Y-.62+.02*sin(t),Z+.03+.09*sin(t)) for t in np.linspace(0,pi,10)],.007,6); b.cyl('rubber',(-1.06,Y-.62,Z+.0),.04,.03,12); b.cyl('rubber',(-.84,Y-.62,Z+.0),.04,.03,12)
        # kagitlar, mesaj cubugu, lamba
        for i in range(8): b.push(tr(.75+.3*R(),Y-.55+.2*R(),Z+.002*i)@rotz(R()*1.2-.6)); b.box('cloth',(-.1,-.07,0),(.1,.07,.002)); b.pop()
        b.push(tr(.55,Y-.25,Z)); b.lathe('brass',[(.10,0),(.09,.02),(.015,.04),(.015,.32)],14); b.lathe('paintgreen',[(.16,.30),(.12,.38),(.03,.42)],16); b.sphere('lamp',(0,0,.31),.035,8); b.pop()
        # saatler
        for x in(-.9,-.4): 
            b.push(tr(x,Y-.03,1.75)@rotx(pi/2)); b.lathe('brass',[(.15,0),(.17,.03),(.15,.05),(.135,.03)],24); b.cyl('cloth',(0,0,.01),.137,.015,24); b.box('black',(-.005,0,.026),(.005,.1,.03)); b.box('black',(0,-.005,.026),(.07,.005,.03)); b.pop()
        b.box('oak',(.7,Y-.28,1.45),(2.2,Y-.03,1.48)); 
        for i in range(14): h=.18+.1*R(); x=.75+i*.1; b.box(random.choice(('leather','clothblue','velvet','leather')),(x,Y-.24,1.48),(x+.075,Y-.06,1.48+h),.006)
        b.tube('brass',[(1.9,Y-.05,.8),(1.9,Y-.05,2.4)],.05,12); b.box('red',(-2.75,Y-.04,1.3),(-2.35,Y-.02,1.7))
    b.lamp((.55,Y-.38,Z+.24),WARM,9,.05,1,3)
    # kivilcim vericisi (sag duvar)
    b.box('oak',(X-.75,-.9,0),(X-.02,1.3,.85),.015); b.col((X-.75,-.9,0),(X,1.3,1.6)); 
    with small():
        b.push(tr(X-.4,.75,1.25)@roty(-pi/2)); b.cyl('rubber',(0,0,-.03),.30,.06,24); 
        for i in range(12): q=pi*i/6; b.box('brass',(.27*cos(q)-.02,.27*sin(q)-.02,-.05),(.27*cos(q)+.02,.27*sin(q)+.02,.09))
        b.cyl('brass',(0,0,.03),.05,.06,12); b.pop(); b.box('marble',(X-.12,-.8,.95),(X-.04,.3,2.0),.01)
        for i in range(3): gauge((X-.14,-.6+i*.36,1.75),.12,'x',-1)
        for i in range(3): b.box('brass',(X-.2,-.62+i*.36,1.1),(X-.13,-.58+i*.36,1.4)); b.sphere('rubber',(X-.24,-.6+i*.36,1.4),.035,8)
        for i in range(5): b.tube('brass',[(X-.5+.13*cos(t),-.3+i*.05+t*.008,1.02+.13*sin(t)) for t in np.linspace(0,2*pi,18)],.014,6)
        for y in(-.65,.05): b.push(tr(X-.4,y,.85)); b.lathe('marble',[(.05,0),(.08,.05),(.05,.1),(.08,.15),(.05,.2),(.07,.25),(.02,.3)],12); b.pop()
        b.tube('brass',[(X-.4,.75,1.55),(X-.4,.75,2.45)],.012,6)
    b.mark('spark',(X-.4,.75,1.55)); b.mark('rheostat',(X-1.15,.0,1.2)); b.mark('key',(-.5,Y-1.2,1)); 
    wheel((X-.78,-.1,1.05),.2,'x','brass')
    # sandalye, yatak
    def chair(x,y,a):
        with small():
            b.push(tr(x,y,0)@rotz(a)); b.box('oak',(-.22,-.22,.44),(.22,.22,.48),.012); b.box('leather',(-.2,-.2,.48),(.2,.2,.51),.015)
            for sx in(-.19,.19): b.tube('oak',[(sx,.19,0),(sx,.19,.45)],.018,6); b.tube('oak',[(sx,-.2,0),(sx,-.2,.5),(sx,-.27,1.0)],.018,6)
            for z in(.62,.78,.94): b.box('oak',(-.19,-.27+(.94-z)*.1,z),(.19,-.25+(.94-z)*.1,z+.07),.005)
            b.pop()
    chair(-1.55,Y-1.15,.3)
    b.box('oak',(-X+.02,-Y+.1,0),(-X+.95,.0,.42),.02); b.box('cloth',(-X+.05,-Y+.12,.42),(-X+.92,-.05,.58),.05); b.box('clothblue',(-X+.04,-Y+.8,.44),(-X+.94,-.04,.62),.05); b.box('cloth',(-X+.15,-Y+.18,.58),(-X+.82,-Y+.55,.7),.05); b.col((-X,-Y,0),(-X+.95,0,.6))
    with small():
        b.box('oak',(-.45,-Y,0),(.45,-Y+.06,2.05),.02); b.box('oakdark',(-.32,-Y+.05,.2),(.32,-Y+.075,.95),.01); b.box('windark',(-.28,-Y+.05,1.15),(.28,-Y+.07,1.85)); b.sphere('brass',(.36,-Y+.12,1.02),.035,8)
        b.push(tr(X-.02,-1.6,1.6)@roty(-pi/2)); b.lathe('brass',[(.24,0),(.24,.06),(.18,.08),(.18,.02)],20); b.cyl('windark',(0,0,0),.18,.02,20); b.pop()
        b.box('canvas',(1.2,-Y+.02,1.2),(2.4,-Y+.03,2.1)); 
        for i in range(3): b.push(tr(1.9+.1*i,-Y+.5,.0+.3*i)); b.box('leather',(-.35,-.25,0),(.35,.25,.28),.04); b.pop()
    b.col((1.5,-Y,0),(2.4,-Y+.8,.9))
    b.mark('exit',(0,-Y+.9,0)); b.mark('start0',(.3,-1.2,0)); b.mark('start1',(-.6,-1.0,0))
    cagelamp(0,0,2.2,48,8,.28); cagelamp(-2.3,-1,2.2,18,5,.28)
    return [((2.0,-2.1,1.8),(-1,2.4,1.0),78),((-2.4,-2.2,1.7),(3,.6,1.1),75)]
C=dict(boiler=boiler,corridor=corridor,stair=stair,marconi=marconi)[WHICH]()
print(WHICH,'faces',len(b.f),'lamps',len(b.lamps),'boxes',len(b.boxes))
O=to_objects(b,lambda c:'m')
if PREV: make_lamps(b); world((.2,.3,.5),.05); shot(WHICH,C,24,(840,472),1.2 if WHICH!='boiler' else 1.4)
else:
    # A: tum lambalar, B: kor/kirmizi + cok hafif dolgu (karanlikta okunabilirlik)
    E_=[]
    for q in list(b.lamps):
        if q['g']!=1: continue
        E_.append(dict(q,g=9,c=(.35,.55,1.0),w=q['w']*.5,r=.5))
    b.lamps_all=b.lamps; b.lamps=b.lamps+E_
    keep=b.lamps_all
    L=[('A',[1],((0,0,0),0)),('B',[9],((0,0,0),0))]
    if WHICH=='boiler': L.append(('C',[2],((0,0,0),0)))
    bake_all(WHICH,b,O,L,2048 if WHICH in('marconi',) else 4096,160 if WHICH!='boiler' else 128)
