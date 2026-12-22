import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from blib import *
random.seed(12); reset(); b=Build(); R=random.random
SPLIT=-27.0
ZC,ZB,ZA,ZD=8.9,11.6,14.4,17.2   # C, B, A, filika guvertesi
ss=lambda a,c,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(c-a))))
def sheer(y): return 2.6*max(0,(y-55)/79.5)**1.8 + 1.2*max(0,(-y-60)/74.5)**1.8
def half(y,z):
    """govde yari genisligi"""
    zt=(z+10.5)/21; W=14.1
    # pruva
    stem=134.2+min(0,(z+3))*0.35 if z<-3 else 134.2
    f=max(0,(stem-y)); lenb=lerp(78,46,min(1,max(0,zt))); s=min(1,f/lenb); bow=sin(pi/2*s)**(lerp(1.05,.62,min(1,max(0,zt)))) if s>0 else 0
    # kic (counter stern)
    e=ss(-9,4.5,z); sy=lerp(-112,-134.4,ss(-3.5,5.5,z)) ; g=max(0,y-sy); lens=lerp(75,26,e); s2=min(1,g/lens); st=(1-(1-s2)**2)**.5 if e>.75 else sin(pi/2*s2)**lerp(1.25,.6,e)
    w=W*min(bow,1)*min(st,1)
    # karina kavisi
    d=z+10.5; 
    if d<3.2: w*= max(.0,1-(1-d/3.2)**2*.38)
    return w
def lerp(a,c,t): return a+(c-a)*t
def topz(y):
    base=ZB if (y>92 or y<-101) else (ZC if (77<y<=92 or -101<=y<-86) else ZB)
    return base+sheer(y)
# ---- govde kabugu
ys=sorted(set([134.2,133.9,133.4,132.6,131.5,130]+list(np.arange(128,-128,-2.0))+[-128,-129.5,-131,-132.2,-133.2,-133.9,-134.3]+[92.01,91.99,77.01,76.99,-86.01,-85.99,-101.01,-100.99,SPLIT]),reverse=True)
bands=[('red',[-10.5,-10.1,-9.3,-8,-6,-4,-2,-.6,.35]),('paint',[.35,.62]),('hull',[.62,2,3.6,5.2,6.8,8.0]),('gold',[8.0,8.16]),('white',[8.16,8.9,10.2,11.6])]
def shear(y,z): return z+sheer(y)*ss(-2,8,z)
for side in(1,-1):
    for mat,zs in bands:
        P=[];U=[]
        for y in ys:
            P.append([(side*half(y,z),y,min(shear(y,z),topz(y))) for z in zs]); U.append([(y,shear(y,z)) for z in zs])
        b.grid(mat,P,U,flip=side<0)
    # kupeste (bulwark)
    for a,c in((134.2,92),(-101,-134.3)):
        yy=[y for y in ys if c<=y<=a]; b.grid('white',[[(side*half(y,11.6),y,topz(y)),(side*(half(y,11.6)+.02),y,topz(y)+(1.15 if a>0 else .25))] for y in yy],[[(y,0),(y,1.15)] for y in yy],flip=side<0); b.grid('white',[[(side*(half(y,11.6)-.12),y,topz(y)),(side*(half(y,11.6)-.10),y,topz(y)+(1.15 if a>0 else .25))] for y in yy],[[(y,0),(y,1.15)] for y in yy],flip=side>0)
        b.small=True; b.tube('oak',[(side*(half(y,11.6)-.04),y,topz(y)+(1.2 if a>0 else .3)) for y in yy],.09,6); b.small=False
# guverteler
def deckstrip(y0,y1,zf,mat='deck'):
    yy=[y for y in ys if y0<=y<=y1]; yy=sorted(set(yy+[y0,y1]),reverse=True)
    b.grid(mat,[[(-half(y,11.6)+.05,y,zf(y)),(0,y,zf(y)+.12),(half(y,11.6)-.05,y,zf(y))] for y in yy],[[(y,-half(y,11.6)),(y,0),(y,half(y,11.6))] for y in yy],flip=True)
deckstrip(92,134.1,topz); deckstrip(77,91.98,lambda y:ZC+sheer(y)); deckstrip(-100.98,-86.02,lambda y:ZC+sheer(y)); deckstrip(-134.2,-101.02,topz)
for y,sg in((92,-1),(77,1),(-86,-1),(-101,1)):
    w=half(y,11.6)-.05; z0=ZC+sheer(y); z1=ZB+sheer(y); v=[(-w,y,z0),(w,y,z0),(w,y,z1),(-w,y,z1)]; b.add(v,[(0,1,2,3) if sg<0 else (3,2,1,0)],'white')
    b.small=True
    for i in range(-4,5): b.cyl('windark',(i*2.4,y+sg*-.02,z0+1.5),.001,.001,3)
    b.small=False
# ---- lombozlar
b.small=True
def porthole(y,z,side,lit,r=.19):
    e=.05; w=half(y,z); w1=half(y+e,z); w2=half(y,z+e); zz=shear(y,z)
    n=np.cross(np.array([side*w1-side*w,e,0]),np.array([side*w2-side*w,0,e])); n/=np.linalg.norm(n); n=n if n[0]*side>0 else -n
    t=np.cross((0,0,1),n); t/=np.linalg.norm(t); u=np.cross(n,t); c=np.array([side*w,y,zz]); k=10; o=n*.045
    ring=lambda rr,off:[c+n*off+rr*(cos(2*pi*i/k)*t+sin(2*pi*i/k)*u) for i in range(k)]
    v=ring(r*1.45,.0)+ring(r*1.35,.05)+ring(r,.05)+ring(r,.02); F=[(a*k+i,a*k+(i+1)%k,(a+1)*k+(i+1)%k,(a+1)*k+i) for a in(0,1,2) for i in range(k)]
    b.add(v,F,'brass'); b.add(ring(r,.02),[tuple(range(k))],'winlit' if lit else 'windark')
for side in(1,-1):
    for z,y0,y1,st,pl in((2.6,-104,112,3.1,.45),(5.2,-112,122,2.5,.6),(7.4,-118,124,2.5,.62),(9.9,-84,75,2.3,.68),(9.9,95,122,2.6,.5),(9.9,-128,-103,2.6,.5)):
        y=y0
        while y<y1:
            porthole(y+(R()<.3)*.7,z,side,R()<pl); y+=st*(1 if R()<.8 else 1.7)
b.small=False
# ---- ust yapi B ve A
def panel_wall(x,y0,y1,z0,z1,side,win,pl=.7,step=2.2,ww=1.05,wh=1.35,wz=.95,mat='white'):
    """yan duvar + pencereler"""
    b.add([(x,y0,z0),(x,y1,z0),(x,y1,z1),(x,y0,z1)],[(0,1,2,3) if side>0 else (3,2,1,0)],mat)
    if not win: return
    b.small=True; n=int((y1-y0)/step)
    for i in range(n):
        y=y0+(i+.5)*(y1-y0)/n; s=side; lit=R()<pl; f=.07
        b.box('paint',(x,y-ww/2-f,z0+wz-f),(x+s*.05,y+ww/2+f,z0+wz+wh+f)); b.box('winlit' if lit else 'windark',(x+s*.045,y-ww/2,z0+wz),(x+s*.058,y+ww/2,z0+wz+wh)); b.box('paint',(x+s*.05,y-.025,z0+wz),(x+s*.075,y+.025,z0+wz+wh)); b.box('paint',(x+s*.05,y-ww/2,z0+wz+wh*.68),(x+s*.075,y+ww/2,z0+wz+wh*.68+.05))
    b.small=False
SF,SA=77,-86; W=14.05
for s in(1,-1):
    for y0,y1 in((SPLIT,SF),(SA,SPLIT)):
        panel_wall(s*W,y0,y1,ZB,ZA-.25,s,True,.72,2.0)
        b.box('white',(s*(W-.05),y0,ZA-.25),(s*(W+.12),y1,ZA)); 
    # A guvertesi gezinti: on yarisi kapali, arkasi acik sutunlu
    panel_wall(s*W,20,SF-9,ZA,ZD-.3,s,True,.85,1.9,1.35,1.3,.95); panel_wall(s*(W-3.6),SA+4,20,ZA,ZD-.3,s,True,.8,3.1,1.4,1.5)
    b.small=True
    for y in np.arange(SA+4,20,3.1): b.box('paint',(s*W-.09,y-.09,ZA),(s*W+.09,y+.09,ZD-.3))
    for z in(.35,.62,.89): b.tube('steel',[(s*W,SA+4,ZA+z),(s*W,20,ZA+z)],.022,5)
    b.tube('oak',[(s*W,SA+4,ZA+1.12),(s*W,20,ZA+1.12)],.05,6); b.small=False
    for y in np.arange(SA+8,20,9.3): b.lamp((s*(W-1.8),y,ZD-.55),power=55); b.small=True; b.sphere('lamp',(s*(W-1.8),y,ZD-.5),.10,8); b.small=False
b.add([(-W,SA,ZA),(W,SA,ZA),(W,20,ZA),(-W,20,ZA)],[(0,1,2,3)],'deck')
def front(y,x0,x1,z0,z1,sg,n,mat='white',pl=.7,wh=1.3,ww=1.0,wz=.95):
    b.add([(x0,y,z0),(x1,y,z0),(x1,y,z1),(x0,y,z1)],[(3,2,1,0) if sg>0 else (0,1,2,3)],mat); b.small=True
    for i in range(n):
        x=x0+(i+.5)*(x1-x0)/n; b.box('paint',(x-ww/2-.07,y,z0+wz-.07),(x+ww/2+.07,y+sg*.05,z0+wz+wh+.07)); b.box('winlit' if R()<pl else 'windark',(x-ww/2,y+sg*.045,z0+wz),(x+ww/2,y+sg*.06,z0+wz+wh)); b.box('paint',(x-.025,y+sg*.05,z0+wz),(x+.025,y+sg*.08,z0+wz+wh))
    b.small=False
front(SF,-W,W,ZB,ZA,1,11); b.add([(-W,SF-9,ZA),(W,SF-9,ZA),(W,SF,ZA),(-W,SF,ZA)],[(0,1,2,3)],'deck'); front(SF-9,-W,W,ZA,ZD,1,12,pl=.85); front(SA,-W,W,ZB,ZA,-1,9); front(SA+4,-W+3.6,W-3.6,ZA,ZD-.3,-1,8)
# ---- filika guvertesi
YF,YA=68,-82
b.box('white',(-W-.35,YA,ZD-.3),(W+.35,SPLIT,ZD-.04),skip=''); b.box('white',(-W-.35,SPLIT,ZD-.3),(W+.35,YF,ZD-.04))
for y0,y1 in((YA,SPLIT),(SPLIT,YF)): b.add([(-W-.3,y0,ZD),(W+.3,y0,ZD),(W+.3,y1,ZD),(-W-.3,y1,ZD)],[(0,1,2,3)],'deck')
b.col((-W-.35,YA,ZD-1),(W+.35,YF,ZD))
H=2.75; ZR=ZD+H
def house(x0,x1,y0,y1,h=H,lamps=True,step=2.6,pl=.65,doors=(),roof=True,trim=True):
    z=ZD
    panel_wall(x1,y0,y1,z,z+h,1,True,pl,step,.85,1.0,1.15); panel_wall(x0,y0,y1,z,z+h,-1,True,pl,step,.85,1.0,1.15)
    n=max(2,int((x1-x0)/2.6)); front(y1,x0,x1,z,z+h,1,n,pl=pl,wh=1,ww=.85,wz=1.15); front(y0,x0,x1,z,z+h,-1,n,pl=pl,wh=1,ww=.85,wz=1.15)
    b.box('white',(x0-.28,y0-.28,z+h),(x1+.28,y1+.28,z+h+.14)); b.col((x0,y0,z),(x1,y1,z+h+.1)); b.small=True
    b.box('oak',(x0-.05,y0-.05,z),(x1+.05,y1+.05,z+.22)); b.small=False
    if lamps:
        k=max(1,int((y1-y0)/7.5))
        for i in range(k):
            y=y0+(i+.5)*(y1-y0)/k
            for x,s in((x1,1),(x0,-1)): walllamp(x,y,z+2.32,s)
def walllamp(x,y,z,s,axis='x',pw=42):
    b.small=True
    if axis=='x': b.box('brass',(x,y-.06,z-.06),(x+s*.12,y+.06,z+.06)); p=(x+s*.22,y,z)
    else: b.box('brass',(x-.06,y,z-.06),(x+.06,y+s*.12,z+.06)); p=(x,y+s*.22,z)
    b.sphere('lamp',p,.095,10); b.push(tr(p[0],p[1],p[2]+.05)); b.lathe('brass',[(.17,.0),(.13,.06),(.02,.10)],10); b.pop(); b.small=False; b.lamp((p[0]+(s*.1 if axis=='x' else 0),p[1]+(s*.1 if axis=='y' else 0),p[2]-.05),power=pw,r=.07,rng=10)
# kopru + subay kamaralari
house(-7.2,7.2,31.5,58,step=2.9)
# telsiz odasi kapisi isareti ve kapilar
def door(x,y,s,axis='x',label=None):
    b.small=True
    if axis=='x': b.box('oak',(x,y-.45,ZD+.05),(x+s*.07,y+.45,ZD+2.1),.02); b.box('oakdark',(x+s*.06,y-.32,ZD+.25),(x+s*.09,y+.32,ZD+.95),.02); b.box('winlit',(x+s*.06,y-.28,ZD+1.15),(x+s*.085,y+.28,ZD+1.85)); b.sphere('brass',(x+s*.12,y+.36,ZD+1.05),.04,8)
    else: b.box('oak',(x-.45,y,ZD+.05),(x+.45,y+s*.07,ZD+2.1),.02); b.box('winlit',(x-.28,y+s*.06,ZD+1.15),(x+.28,y+s*.085,ZD+1.85))
    b.small=False
door(7.2,44.4,1); door(-7.2,44.4,-1); b.mark('radio',(8.3,44.4,ZD),0)
# kaptan koprusu (wheelhouse) ve kanatlar
panel_wall(9.5,58,64,ZD,ZR+.1,1,True,.4,1.3,.95,1.05,1.05); panel_wall(-9.5,58,64,ZD,ZR+.1,-1,True,.4,1.3,.95,1.05,1.05); front(64,-9.5,9.5,ZD,ZR+.1,1,13,pl=.35,wh=1.05,ww=1.1,wz=1.05); front(58,-9.5,-7.2,ZD,ZR+.1,-1,1); front(58,7.2,9.5,ZD,ZR+.1,-1,1); b.box('white',(-9.9,57.6,ZR+.1),(9.9,64.4,ZR+.24)); b.col((-9.5,58,ZD),(9.5,64,ZR))
for s in(1,-1):
    x=s*12.9; b.box('white',(x-1.15,61.2,ZD),(x+1.15,61.3,ZR)); b.box('white',(x-1.15,63.7,ZD),(x+1.15,63.8,ZD+1.1)); b.box('white',(x+s*1.1,61.2,ZD),(x+s*1.2,63.8,ZD+1.1)); b.box('white',(x-1.3,61.0,ZR),(x+1.3,64,ZR+.12)); b.col((x-1.2,61.2,ZD),(x+1.2,63.8,ZR)); b.small=True
    b.box('redlamp' if s<0 else 'greenlamp',(x+s*1.22,62.3,ZD+1.6),(x+s*1.42,62.7,ZD+1.9)); 
    for dx in(-1.1,1.1): b.box('white',(x+dx-.05,63.7,ZD+1.1),(x+dx+.05,63.8,ZR))
    b.small=False
for s in(1,-1): b.lamp((s*13,62.5,ZR-.3),power=18)
# buyuk merdiven girisi + kubbe
house(-6.4,6.4,18.5,27.5,step=2.3,pl=.95); door(6.4,23,1); door(-6.4,23,-1); b.mark('stair',(7.6,23,ZD),0)
b.box('white',(-4.4,20,ZR+.14),(4.4,26,ZR+.9)); b.push(tr(0,23,ZR+.9)); b.lathe('domeglass',[(4.0*cos(a),1.7*sin(a)) for a in np.linspace(0,pi/2-.02,8)],28,sy=.68); b.small=True
for i in range(14):
    q=2*pi*i/14; b.tube('white',[(4.03*cos(a)*cos(q),4.03*cos(a)*sin(q)*.68,1.73*sin(a)) for a in np.linspace(0,pi/2,8)],.045,5)
b.small=False; b.pop()
# jimnastik (sancak) + ofisler
house(2.6,7.4,8.5,17.2,step=2.0,pl=.8); door(7.4,12.4,1); house(-7.4,-2.6,8.5,17.2,step=2.0)
# salon catisi (yukseltilmis) ve pusula platformu
b.box('white',(-6.2,-10,ZD),(6.2,7,ZD+1.0)); b.col((-6.2,-10,ZD),(6.2,7,ZD+4)); b.box('deck',(-6.35,-10.15,ZD+1.0),(6.35,7.15,ZD+1.08))
for y in(-6.5,-2.2,2.2): 
    b.small=True; b.box('white',(-3.5,y-.9,ZD+1.08),(3.5,y+.9,ZD+1.5)); b.add([(-3.5,y-.9,ZD+1.5),(3.5,y-.9,ZD+1.5),(3.5,y,ZD+2.1),(-3.5,y,ZD+2.1),(3.5,y+.9,ZD+1.5),(-3.5,y+.9,ZD+1.5)],[(0,1,2,3),(3,2,4,5)],'domeglass'); b.small=False
b.push(tr(0,5.2,ZD+1.08)); 
b.small=True
for a in range(4): b.box('white',(-1.6 if a&1 else 1.5,-1.6 if a&2 else 1.5,0),(-1.5 if a&1 else 1.6,-1.5 if a&2 else 1.6,2.6))
b.box('oak',(-1.8,-1.8,2.6),(1.8,1.8,2.7)); b.cyl('brass',(0,0,2.7),.22,1.1,12); b.sphere('brass',(0,0,3.85),.24,12); b.small=False; b.pop()
house(-6,6,-22.5,-11.8,step=2.5); house(-5.6,5.6,-37,-28.2,step=2.5,pl=.8); house(-6,6,-50,-46.5); house(-5.8,5.8,-76,-55,step=2.7,pl=.8)
for s in(1,-1): door(s*6,-17,s); door(s*5.6,-32.5,s); door(s*5.8,-66,s)
# ---- bacalar
def funnel(y,i):
    rk=.13; h=19.5; rx,ry=2.95,3.75; z0=ZR+.14 if i!=1 else ZD+1; P=[];n=36
    def ring(z,k=1): 
        dy=-(z-z0)*rk; return [(rx*k*cos(2*pi*j/n),y+dy+ry*k*sin(2*pi*j/n),z) for j in range(n)]
    pr=2*pi*3.35
    def tubeg(mat,zs,k,fl=False): b.grid(mat,[ring(z,k) for z in zs],None,closed=True,flip=not fl) if False else b.add(np.concatenate([ring(z,k) for z in zs]),[((q*n+j),(q*n+(j+1)%n),((q+1)*n+(j+1)%n),((q+1)*n+j))[::-1 if fl else 1] for q in range(len(zs)-1) for j in range(n)],mat,[[(pr*j/n,zs[q]),(pr*(j+1)/n,zs[q]),(pr*(j+1)/n,zs[q+1]),(pr*j/n,zs[q+1])][::-1 if fl else 1] for q in range(len(zs)-1) for j in range(n)],True)
    tubeg('buff',np.linspace(z0,z0+h*.76,9),1); tubeg('black',np.linspace(z0+h*.76,z0+h,4),1.004); tubeg('black',np.linspace(z0+h-5,z0+h,3),.95,True)
    lip=np.array(ring(z0+h,1.004)+ring(z0+h,.95)); b.add(lip,[(j,(j+1)%n,(j+1)%n+n,j+n) for j in range(n)],'black'); b.add(ring(z0+h-5,.95),[tuple(range(n))],'coal')
    b.small=True
    for z in(.3,.5,.76,.995): b.tube('buff' if z<.75 else 'black',ring(z0+h*z,1.012),.06,5,closed=True)
    # duduk + boru + merdiven
    for dx in(-.9,.9): b.tube('steel',[(dx,y+ry+.25-(q)*rk,z0+q) for q in np.linspace(0,h*.8,6)],.16,8)
    for q in range(3): b.cyl('brass',(-.35+q*.35,y+ry+.55-h*.62*rk,z0+h*.62),.12,.75,10)
    # gergi halatlari
    for s in(1,-1):
        for k,(dy) in enumerate((-9,-4.5,4.5,9)): b.tube('steel',[(s*rx*.9,y-(h*.74)*rk+dy*.18,z0+h*.74),(s*5.4,y+dy*1.05,ZD+1.0),],.022,4)
    b.small=False
FY=[44,8.5-.2,-17,-42.5]; FY=[45,12.8,-17,-41.8]
for i,y in enumerate(FY): funnel(y,i)
b.box('white',(-4.6,-46.5,ZD),(4.6,-37,ZR)); b.col((-4.6,-46.5,ZD),(4.6,-37,ZR)); b.box('white',(-2.6,8.5,ZD),(2.6,17.2,ZR+.14)); b.col((-2.6,8.5,ZD),(2.6,17.2,ZR))
for s in(1,-1):
    for y in(-44,-39.5): walllamp(s*4.6,y,ZD+2.3,s)
    for y in(-7,-1.5,4): b.small=True; b.cyl('brass',(s*6.2,y,ZD),.05,2.3,8); b.sphere('lamp',(s*6.2,y,ZD+2.4),.11,10); b.small=False; b.lamp((s*6.45,y,ZD+2.3),power=42)
# ---- havalandirma bacalari
def cowl(x,y,z,h,r,a=0):
    b.small=True; b.push(tr(x,y,z)@rotz(a)); pts=[(0,0,0),(0,0,h)]+[(0,(r*1.5)*(1-cos(t)),h+(r*1.5)*sin(t)) for t in np.linspace(.3,1.35,5)]; b.tube('white',pts,[r*.62]*2+[r*.65,r*.72,r*.82,r*.95,r*1.12],16)
    p=np.array(pts[-1]); b.push(tr(*p)@rotx(-1.35)); b.lathe('red',[(.01,-.28),(r*.75,-.25),(r*1.08,.02)],16); b.lathe('brass',[(r*1.09,-.02),(r*1.17,0),(r*1.09,.03)],16); b.pop(); b.pop(); b.small=False; b.col((x-r*.7,y-r*.7,z),(x+r*.7,y+r*.7,z+h))
for x,y,h,r in((9.6,29.8,1.7,.42),(-9.6,29.8,1.7,.42),(8.6,18.0,1.6,.4),(-8.6,18,1.6,.4),(8.2,-10.8,2.1,.5),(-8.2,-10.8,2.1,.5),(8.4,-24.5,2.2,.55),(-8.4,-24.5,2.2,.55),(7.6,-38,1.9,.45),(-7.6,-38,1.9,.45),(7.9,-48,2,.5),(-7.9,-48,2,.5),(8,-78,1.8,.5),(-8,-78,1.8,.5)): cowl(x,y,ZD,h,r,0)
for x,y in((5,40),(-5,40),(5,34),(-5,34),(4.4,-24),(-4.4,-24),(3.4,-52),(-3.4,-52)): cowl(x,y,ZR if abs(x)<7 and y>30 else ZD,1.6,.45)
# ---- filikalar
def lifeboat(x,y,z,L=9.1,B_=2.75,D=1.25,cover=True,open_=False):
    b.small=True; b.push(tr(x,y,z)); n=15;m=8
    def pt(i,j,k=1,dz=0):
        t=-1+2*i/(n-1); q=j/(m-1); w=B_/2*(1-abs(t)**2.6)**.75*k; sh=.42*t*t; ang=(q)*pi/2; return (w*sin(ang)**.7,t*L/2,-D*cos(ang)**.9*(1-.25*t*t)+sh+dz)
    for s in(1,-1):
        P=[[(s*pt(i,j)[0],)+pt(i,j)[1:] for j in range(m)] for i in range(n)]; b.grid('paint',P,flip=s>0)
        P=[[(s*pt(i,j,.93,.04)[0],)+pt(i,j,.93,.04)[1:] for j in range(m)] for i in range(n)]; b.grid('oak',P,flip=s<0)
        b.tube('oak',[(s*pt(i,m-1)[0],)+pt(i,m-1)[1:] for i in range(n)],.055,6); b.tube('rope',[(s*(pt(i,m-1)[0]+.05),pt(i,m-1)[1],pt(i,m-1)[2]-.28-.09*(i%2)) for i in range(n)],.018,4)
        for q in(3,5): b.tube('paint',[(s*(pt(i,q)[0]+.01),)+pt(i,q)[1:] for i in range(n)],.02,4)
    if cover:
        P=[[(u*pt(i,m-1)[0]*1.02,pt(i,m-1)[1],pt(i,m-1)[2]+.05+.42*(1-u*u)*(1-(abs(-1+2*i/(n-1)))**4)) for u in np.linspace(-1,1,7)] for i in range(n)]; b.grid('canvas',P,flip=True)
    else:
        for t in(-.6,-.3,0,.3,.6): i=(t+1)/2*(n-1); w=pt(i,m-1)[0]*.95; b.box('oak',(-w,t*L/2-.13,-.32+.42*t*t),(w,t*L/2+.13,-.27+.42*t*t))
    b.box('oak',(-.04,-L/2-.03,-.95),(.04,-L/2+.06,.5)); b.box('oak',(-.04,L/2-.06,-.95),(.04,L/2+.03,.5)); b.pop(); b.small=False
def davit(x,y,s):
    b.small=True; b.box('white',(x-.25,y-.22,ZD),(x+.25,y+.22,ZD+.75),.04); p=[(x-s*.15,y,ZD+.5),(x-s*.35,y,ZD+1.4),(x-s*.25,y,ZD+2.4),(x+s*.25,y,ZD+3.15),(x+s*.95,y,ZD+3.45),(x+s*1.55,y,ZD+3.3)]; b.tube('white',p,[.15,.14,.13,.11,.09,.07],8,True); b.tube('steel',[(x-s*.5,y,ZD+.3),(x-s*.3,y,ZD+2.1)],.05,6); b.small=False
BOATS=[]
for s in(1,-1):
    for y in(53,41.5,30,18.5,-33,-45,-57,-69):
        x=s*13.05; gone=(s>0 and y==18.5); BOATS.append((x,y))
        for d in(-3.6,3.6): davit(s*13.9,y+d,s)
        if not gone:
            lifeboat(x,y,ZD+1.95); b.small=True
            for d in(-2.6,2.6): b.box('oak',(x-.7,y+d-.12,ZD),(x+.7,y+d+.12,ZD+.72),.02)
            for d in(-3.6,3.6): b.tube('rope',[(s*15.35,y+d,ZD+3.3),(x,y+d*1.05,ZD+2.3)],.025,5)
            b.small=False; b.col((x-1.35,y-4.5,ZD),(x+1.35,y+4.5,ZD+2.4))
b.mark('boatslot',(13.05,18.5,ZD),0)
# korkuluklar
def rail(pts,h=1.08,mat='white',st=1.6,col=True):
    b.small=True; P=[np.array(p,float) for p in pts]
    for k in range(len(P)-1):
        a,c=P[k],P[k+1]; L=np.linalg.norm(c-a); n=max(1,int(L/st))
        for i in range(n+1): q=a+(c-a)*i/n; b.tube(mat,[q,q+np.array([0,0,h])],.026,5)
        if col: 
            lo=np.minimum(a,c)-.08; hi=np.maximum(a,c)+.08; b.col((lo[0],lo[1],a[2]),(hi[0],hi[1],a[2]+h+.4))
    for z in(.3,.56,.82): b.tube(mat,[p+np.array([0,0,z]) for p in P],.017,5)
    b.tube('oak',[p+np.array([0,0,h]) for p in P],.04,6); b.small=False
X=14.2
for s in(1,-1):
    for y0,y1 in((58.2,61.1),(24.5,35.9-12),(13,-27.5+.2),(-74.5,-81.8)):
        if abs(y0-y1)>1: rail([(s*X,y0,ZD),(s*X,y1,ZD)])
    for y0,y1 in((48.4,46.2),(36.9,34.7),(25.4,23.2),(-37.6,-40.4),(-49.6,-52.4),(-61.6,-64.4)): rail([(s*X,y0,ZD),(s*X,y1,ZD)])
    for y in(53,41.5,30,18.5,-33,-45,-57,-69): b.col((s*14.2-.1,y-4.6,ZD),(s*14.2+.1,y+4.6,ZD+1.6))
rail([(-X,YA+.1,ZD),(X,YA+.1,ZD)]); 
for s in(1,-1): rail([(s*9.5,63.9,ZD),(s*11.7,63.9,ZD)]); 
for y in(-101.1,): rail([(-13,y,ZB+sheer(y)),(13,y,ZB+sheer(y))],col=False)
rail([(-13.2,91.9,ZB+sheer(92)),(13.2,91.9,ZB+sheer(92))],col=False)
for s in(1,-1): rail([(s*(half(y,11.6)-.1),y,topz(y)+.25) for y in(-101,-106,-111,-116,-120,-124,-127,-130,-132,-133.6)],.95,col=False,st=2)
# banklar
def bench(x,y,a=0):
    b.small=True; b.push(tr(x,y,ZD)@rotz(a))
    for i in range(4): b.box('oak',(-.9,.02+i*.12,.44),(.9,.11+i*.12,.475),.01)
    for i in range(4): b.box('oak',(-.9,-.02-.03*i,.56+i*.12),(.9,.02-.03*i,.65+i*.12),.01)
    for dx in(-.8,0,.8): b.tube('iron',[(dx,.42,0),(dx,.40,.42),(dx,0,.43),(dx,-.14,1.02)],.025,6); b.tube('iron',[(dx,-.12,0),(dx,.02,.43)],.025,6)
    b.pop(); b.small=False; c=np.array([[dx,dy,0,1] for dx in(-.9,.9) for dy in(-.15,.5)])@(tr(x,y)@rotz(a)).T; b.col((c[:,0].min(),c[:,1].min(),ZD),(c[:,0].max(),c[:,1].max(),ZD+.9))
for s in(1,-1):
    for y in(37,21,-3.5,1.2,-20,-31,-59,-71): bench(s*{37:7.45,21:6.65,-3.5:6.5,1.2:6.5,-20:6.25,-31:5.85,-59:6.05,-71:6.05}[y],y,-pi/2*s)
# ---- baskasara / kic donanimi
b.small=True
def winch(x,y,z):
    b.box('iron',(x-.9,y-.6,z),(x+.9,y+.6,z+.18)); b.push(tr(x,y,z+.62)@roty(pi/2)); b.cyl('iron',(0,0,-1.1),.32,2.2,14); b.cyl('rope',(0,0,-.5),.42,1,14)
    for q in(-1.1,-.55,.5,1.05): b.cyl('iron',(0,0,q),.52,.07,16)
    b.pop()
for x,y in((3.5,96),(-3.5,96),(3.5,80),(-3.5,80),(4,-89),(-4,-89),(4,-104),(-4,-104)): winch(x,y,(ZB if y>92 or y<-101 else ZC)+sheer(y))
for y in(118,112,-124,-118):
    for s in(1,-1):
        z=topz(y)
        for d in(-.45,.45): b.push(tr(s*(half(y,11.6)-1.6),y+d,z)); b.lathe('iron',[(.24,0),(.2,.1),(.2,.55),(.28,.62),(.26,.75),(.01,.78)],14); b.pop()
        b.box('iron',(s*(half(y,11.6)-1.6)-.4,y-.9,z),(s*(half(y,11.6)-1.6)+.4,y+.9,z+.08))
for s in(1,-1): z=topz(121); b.push(tr(s*2.4,121,z)); b.lathe('iron',[(.9,0),(.8,.25),(.5,.4),(.42,.9),(.62,1.15),(.6,1.3),(.01,1.35)],18); b.pop(); b.tube('iron',[(s*2.4,121.8,z+.35),(s*2.2,125,z+.12),(s*2.6,128,topz(128)+.12),(s*(half(129,9)-.1),129.6,topz(129)-.2)],.13,6)
b.box('white',(-2.6,99,topz(99)),(2.6,104,topz(99)+1.1)); b.box('canvas',(-2.7,98.9,topz(99)+1.1),(2.7,104.1,topz(99)+1.2)); b.box('white',(-2.4,82,ZC),(2.4,89,ZC+1.3)); b.box('canvas',(-2.5,81.9,ZC+1.3),(2.5,89.1,ZC+1.4)); b.box('white',(-2.4,-97,ZC),(2.4,-91,ZC+1.3)); b.box('canvas',(-2.5,-97.1,ZC+1.3),(2.5,-90.9,ZC+1.4))
# capalar
for s in(1,-1):
    y=127; z=shear(y,7.0); x=s*(half(y,7.0)+.15); b.tube('iron',[(x,y,z+1.2),(x,y,z-1.4)],.2,8,True); b.tube('iron',[(x+s*.1,y-1.3,z-.5),(x+s*.12,y-.8,z-1.3),(x+s*.1,y,z-1.55),(x+s*.12,y+.8,z-1.3),(x+s*.1,y+1.3,z-.5)],[.08,.2,.24,.2,.08],8)
z=topz(130); b.tube('white',[(0,129,z),(0,129,z+2.2)],.22,10,True); b.tube('white',[(0,129,z+2.1),(0,133.8,z+4)],[.2,.1],8,True)
# direkler ve halatlar
def mast(y,h,z): 
    top=(0,y-h*.09,z+h); b.tube('buff',[(0,y,z),(0,y-h*.045,z+h*.5),top],[.42,.34,.14],14,True); return top
m1=mast(90.5,45,ZC+sheer(90)); m2=mast(-93,43,ZC); 
b.push(tr(0,90.5-1.75+.45,ZC+17)); b.lathe('white',[(.05,-.05),(.75,0),(.85,1.15)],16); b.lathe('white',[(.80,1.15),(.70,.05),(.05,.02)],16); b.pop(); b.mark('nest',(0,90.6,ZC+17.2)); b.cyl('brass',(0,90.9,ZC+19),.16,.25,12,.05)
b.sphere('lamp',(0,88.2,ZC+27),.16,8); b.lamp((0,88.6,ZC+27),power=120,color=(1,.9,.75),rng=16)
for s in(1,-1):
    for d in(-6,-3.5,-1.5): b.tube('steel',[(0,90.5-3,ZC+38),(s*12.6,88+d,ZC+sheer(88)+.6)],.03,4); b.tube('steel',[(0,-95.6,ZC+36),(s*12.8,-95+d,ZC+.8)],.03,4)
    for d in(-.9,.9): b.tube('steel',[(s*(.4+d*.0)+d*1.6*0+s*.6*abs(d),m1[1],m1[2]-.6),(s*.6*abs(d),-3,m1[2]-6.5),(s*.6*abs(d),m2[1],m2[2]-.6)],.018,4)
b.tube('steel',[m1,(0,133.9,topz(133)+4)],.03,4); b.tube('steel',[m2,(0,-133.5,topz(-133)+1.5)],.03,4); b.tube('buff',[(0,-133.2,topz(-133)),(0,-134.6,topz(-133)+5)],[.09,.05],8)
# elektrikli vincler
for x,y in((9,84),(-9,84),(9,-93),(-9,-93),(9,-108),(-9,-108)): z=(ZC if y>-101 else ZB)+sheer(y); b.cyl('white',(x,y,z),.55,1.6,14); b.box('white',(x-.7,y-.9,z+1.6),(x+.7,y+.9,z+2.9),.06); b.tube('white',[(x,y+.6,z+2),(x*.9,y+(5 if y>0 else -5),z+7.5)],[.2,.09],8)
# kic koprusu
b.box('white',(-12.5,-112.5,ZB+3.2),(12.5,-109.5,ZB+3.32)); 
for x in(-12,-6,0,6,12): 
    for y in(-112.3,-109.7): b.box('white',(x-.08,y-.08,ZB),(x+.08,y+.08,ZB+3.2))
b.small=False
house_z=ZD
def poophouse(): 
    global ZD
    ZD=ZB+sheer(-106); house(-6,6,-108,-103.5,2.5); ZD=ZC; house(-7,7,-90,-86.2,2.4,lamps=False); ZD=house_z
n0=len(b.boxes); poophouse(); b.boxes=b.boxes[:n0]
# ---- pervaneler, dumen
b.small=True
for x,y,r,n in((0,-117.5,2.5,4),(8.2,-108,3.5,3),(-8.2,-108,3.5,3)):
    z=-6.2; b.push(tr(x,y,z)@rotx(pi/2)); b.lathe('brass',[(.55,-1.3),(.6,0),(.5,.6),(.01,1.1)],14)
    for k in range(n):
        b.push(rotz(2*pi*k/n)); P=[[(r*q,w*(.55 if q<.3 else 1)*sin(pi*min(1,.18+q*.86))*r*.30,w*r*.22*(1-q*.4)) for w in(-1,-.5,0,.5,1)] for q in np.linspace(.12,1,9)]; b.grid('brass',P); b.grid('brass',P,flip=True); b.pop()
    b.pop(); 
    if x: b.tube('red',[(x,y+1,z),(x*.86,y+20,z+.3)],[.55,.9],12); b.box('red',(min(x,x*.3),y+3,z-.12),(max(x,x*.3),y+6,z+.35))
b.small=False
b.prism('red',[(-.35,-125.5),(.35,-125.5),(.35,-119.5),(-.35,-119.5)],-10.2,1.5); b.prism('red',[(-.45,-119.4),(.45,-119.4),(1.2,-100),(-1.2,-100)],-10.4,-1)
# ---- kirilma kesiti: guverteler arasi (her iki yaka)
random.seed(5)
for sg in(1,-1):
    y=SPLIT; d=-sg*.02
    for z0,z1 in((-10.2,-4),(-4,-1),(-1,1.7),(1.7,4.3),(4.3,6.7),(6.7,ZC),(ZC,ZB),(ZB,ZA),(ZA,ZD)):
        w=min(half(y,(z0+z1)/2),W)-.15; n=8; dep=3+3*R()
        b.add([(-w,y+sg*dep,z0),(w,y+sg*dep,z0),(w,y+sg*dep,z1),(-w,y+sg*dep,z1)],[(0,1,2,3) if sg>0 else (3,2,1,0)],'iron' if z1<4 else 'oak')
        ed=[(-w+2*w*i/24,y+sg*(R()**2*2.2),z1) for i in range(25)]; bk=[(-w+2*w*i/24,y+sg*dep,z1) for i in range(25)]
        b.grid('iron',[[p,q] for p,q in zip(ed,bk)],flip=False); b.grid('iron',[[(p[0],p[1],p[2]-.2),(q[0],q[1],q[2]-.2)] for p,q in zip(ed,bk)],flip=True)
        b.small=True
        for i in range(5): x=-w+2*w*R(); b.tube('iron',[(x,y+sg*2.5,z1-.1),(x+R(),y-sg*.5*R(),z1-.2),(x+2*R()-1,y-sg*(1+R()),z1-.8-R())],.07,5)
        if z0>1: 
            for i in range(3): x=-w+2*w*R(); b.box('winlit',(x,y+sg*(dep-.06),z0+.6),(x+.7,y+sg*(dep-.02),z0+1.6))
        b.small=False
b.mark('elias0',(9.5,-60,ZD)); b.mark('nora0',(9.8,34.5,ZD)); b.mark('meet',(11.6,-4,ZD)); 
def setof(c):
    h='bow' if c[1]>SPLIT-.001 else 'stern'
    return h
if __name__=='__main__':
    # kesit parcalarini dogru yariya ayir: sg=1 -> bow. (y>SPLIT) otomatik.
    print('faces',len(b.f),'lamps',len(b.lamps),'boxes',len(b.boxes))
    O=to_objects(b,setof)
    if 'preview' in sys.argv:
        make_lamps(b); world((.35,.5,.8),.5 if 'day' in sys.argv else .08); s=bpy.context.scene
        me=bpy.data.meshes.new('sea'); me.from_pydata([(-3000,-3000,0),(3000,-3000,0),(3000,3000,0),(-3000,3000,0)],[],[(0,1,2,3)]); m=bpy.data.materials.new('sea'); m.use_nodes=True; p=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); p.inputs['Base Color'].default_value=(.004,.01,.018,1); p.inputs['Roughness'].default_value=.12; me.materials.append(m); s.collection.objects.link(bpy.data.objects.new('sea',me))
        shot('ship',[((95,190,14),(0,20,14),50),((11.5,-14,18.9),(9,60,18.2),70),((150,0,20),(0,0,10),75),((-60,-175,8),(0,-60,8),50)],24,(960,540),1.0)
    else:
        bake_all('ship',b,O,[('A',[1],((0,0,0),0)),('B',[9],((.30,.45,.75),1.0))],4096,96)
