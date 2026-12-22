"""Karakterler: SDF heykel -> ag -> iskelet agirliklari -> paket. args: elias|nora|gent|lady|officer|stoker|child [preview]"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from blib import *
import openvdb as vdb
A=sys.argv[sys.argv.index('--')+1:]; WHO=A[0]; reset(); F=np.float32
# ---------- SDF
def L3(x,y,z): return np.sqrt(x*x+y*y+z*z)
def ell(p,c,r):
    x,y,z=((p[i]-c[i])/r[i] for i in range(3)); k=L3(x,y,z); k2=L3(x/r[0],y/r[1],z/r[2]); return k*(k-1)/np.maximum(k2,1e-6)
def cap(p,a,b,ra,rb=None):
    rb=ra if rb is None else rb; ab=[b[i]-a[i] for i in range(3)]; d=sum(q*q for q in ab)+1e-12; t=np.clip(sum((p[i]-a[i])*ab[i] for i in range(3))/d,0,1); return L3(*(p[i]-a[i]-ab[i]*t for i in range(3)))-(ra+(rb-ra)*t)
def rbox(p,c,h,r):
    q=[np.abs(p[i]-c[i])-h[i]+r for i in range(3)]; return L3(*(np.maximum(v,0) for v in q))+np.minimum(np.maximum(np.maximum(q[0],q[1]),q[2]),0)-r
def su(a,b,k): h=np.clip(.5+.5*(b-a)/k,0,1); return b+(a-b)*h-k*h*(1-h)
def sm(a,b,k): return -su(-a,b,k)       # a - b
def si(a,b,k): return -su(-a,-b,k)
def sst(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def poly(p,pts,rs): 
    d=None
    for i in range(len(pts)-1): e=cap(p,pts[i],pts[i+1],rs[i],rs[i+1]); d=e if d is None else np.minimum(d,e)
    return d
_r=np.random.default_rng(3); _K=[( _r.normal(size=3), _r.random()*6.28) for _ in range(24)]
def wob(p,f,n=8,o=0):
    s=0
    for k,ph in _K[o:o+n]: s=s+np.sin((p[0]*k[0]+p[1]*k[1]+p[2]*k[2])*f+ph)
    return s/n**.5
ax=lambda p:np.abs(p[0])
# ---------- karakter tanimlari
def hexc(h): return np.array([int(h[i:i+2],16)/255 for i in(1,3,5)])
DEF=dict(h=1.80,sw=.168,hw=.095,fem=0,skin='#d9a184',lip='#b06a5c',hair='#7a3a1a',eye='#5a7a4a',brow=1.0,eyes=1.0,nose=1.0,jaw=1.0,belly=1.0,freck=0,lod=1.0)
CH={
'elias':dict(DEF,h=1.80,hair='#8a3f18',eye='#4f7f78',freck=1,skin='#dba385',outfit='mech',hat='flat',lod=1.0),
'nora':dict(DEF,h=1.69,sw=.142,hw=.09,fem=1,skin='#c98f6c',lip='#a8443e',hair='#17110f',eye='#4a2c18',brow=.75,eyes=1.13,nose=.80,jaw=.86,outfit='coat',hat=None,glasses=1,lod=1.0),
'gent':dict(DEF,h=1.78,skin='#d6a48a',hair='#4a4038',eye='#5a6a7a',outfit='gent',hat='bowler',beard=1,belly=1.12,lod=.42),
'lady':dict(DEF,h=1.66,sw=.142,hw=.09,fem=1,skin='#dcae95',lip='#a84a46',hair='#5e3c22',eye='#5a6a50',brow=.7,eyes=1.08,nose=.85,jaw=.88,outfit='dress',hat='wide',lod=.42),
'officer':dict(DEF,h=1.81,skin='#cf9a7c',hair='#3a2c20',eye='#4a6a8a',outfit='officer',hat='cap',beard=2,lod=.42),
'stoker':dict(DEF,h=1.77,skin='#b98262',hair='#201814',eye='#4a3a28',outfit='stoker',hat=None,sw=.18,lod=.42),
'child':dict(DEF,h=1.18,sw=.105,hw=.065,fem=.5,skin='#dfae92',hair='#9a6a34',eye='#4a6a8a',brow=.6,eyes=1.22,nose=.68,jaw=.8,outfit='child',hat='flat',lod=.42)}[WHO]
g=CH; S=g['h']/1.80; fem=g['fem']; child=WHO=='child'
HS=(1.05-.045*fem) if not child else .88          # kafa olcegi
if WHO=='nora' or WHO=='lady': HS=1.0
hz=g['h']-.118*HS                                 # goz hizasi
nk=hz-.150*HS-.02*S; sh=1.445*S if not child else .90; 
if child: J=dict(hips=.60,spine=.68,chest=.80,neck=.945,head=hz-.09)
else: J=dict(hips=.95*S,spine=1.08*S,chest=1.24*S,neck=1.495*S,head=hz-.085*HS)
ARM=radians(38); ad=(sin(ARM),0,-cos(ARM)); ua,fa,ha=.285*S,.255*S,.10*S
if child: ua,fa,ha=.18,.165,.065
SW=g['sw']; HW=g['hw']; kn,an=(.50*S,.085*S) if not child else (.31,.06)
def P3(a,d,l): return tuple(a[i]+d[i]*l for i in range(3))
SHL=(SW,-.012,sh); ELB=P3(SHL,ad,ua); fd=(sin(ARM-.05),.16,-cos(ARM-.05)); fd=tuple(np.array(fd)/np.linalg.norm(fd)); WR=P3(ELB,fd,fa); HN=P3(WR,fd,ha); FT=P3(HN,fd,.09*S)
HIP=(HW,0,J['hips']-.03); KNE=(HW+.008,.012,kn); ANK=(HW+.012,-.018,an); TOE=(HW+.022,.10*S,.03)
m_=lambda p:(-p[0],p[1],p[2])
BONES=[('root',-1,(0,0,0),(0,0,.1)),('hips',0,(0,0,J['hips']),(0,0,J['spine'])),('spine',1,(0,0,J['spine']),(0,0,J['chest'])),('chest',2,(0,0,J['chest']),(0,-.01,J['neck'])),('neck',3,(0,-.015,J['neck']),(0,.0,J['head'])),('head',4,(0,0,J['head']),(0,0,g['h']))]
for sd,f in(('L',m_),('R',lambda p:p)):
    i=len(BONES); c0=f((.03,-.01,sh+.01)); BONES+=[('clav'+sd,3,c0,f(SHL)),('uarm'+sd,i,f(SHL),f(ELB)),('farm'+sd,i+1,f(ELB),f(WR)),('hand'+sd,i+2,f(WR),f(HN)),('fing'+sd,i+3,f(HN),f(FT))]
for sd,f in(('L',m_),('R',lambda p:p)):
    i=len(BONES); BONES+=[('thigh'+sd,1,f(HIP),f(KNE)),('shin'+sd,i,f(KNE),f(ANK)),('foot'+sd,i+1,f(ANK),f(TOE)),('toe'+sd,i+2,f(TOE),f((TOE[0],TOE[1]+.07,.02)))]
BI={b_[0]:i for i,b_ in enumerate(BONES)}
# ---------- parcalar
parts=[]   # (ad, sdf, bbox, voksel, tri hedefi, renk fn, malzeme sinifi, kemikler)
def part(name,fn,lo,hi,vx,tris,color,cls,bones,keep=None): parts.append(dict(name=name,fn=fn,lo=lo,hi=hi,vx=vx,tris=int(tris*(g['lod'] if g['lod']==1 else .36)),color=color,cls=cls,bones=bones,keep=keep))
SKIN,CLOTH,HAIR,LEATH,METAL,EYE,WOOLC=0,1,2,3,4,5,6
def solid(h,var=.05,f=60):
    c=hexc(h)
    def fn(P,n): return c[None]*(1+var*wob(P.T,f,5)[:,None])
    return fn
hs=HS
def H(p): return [p[0]/hs,(p[1])/hs,(p[2]-hz)/hs]
eyx,eyy,eyz=.0315,.0665,.002; ER=.0122*(1+.55*(g['eyes']-1)); jw=g['jaw']; ns=g['nose']
def almond(q,op=1.0):
    """goz acikligi: iki dairenin kesisimi (x,z)"""
    x=(np.abs(q[0])-eyx-.0004)/g['eyes']; z=(q[2]-eyz-.0008-x*.10)/g['eyes']; R1,R2=.0181,.0240; h=.0140
    c1=(R1**2-h**2)**.5; c2=(R2**2-h**2)**.5 if R2>h else 0
    return np.maximum(np.sqrt(x*x+(z+c1)**2)-R1,np.sqrt(x*x+(z-c2)**2)-R2)*g['eyes']
def head_sdf(p):
    q=H(p); x=ax(q); a=[x,q[1],q[2]]
    d=ell(q,(0,-.014,.034),(.0755-.002*fem,.097,.087)); d=su(d,ell(q,(0,.020,-.034),(.0595*(.5+.5*jw),.068,.078)),.035)
    d=su(d,cap(a,(.047*jw,-.004,-.050),(.012,.064,-.099*(.6+.4*jw)),.019),.030); d=su(d,ell(q,(0,.069,-.0985*(.6+.4*jw)),(.020*jw,.0155,.0145)),.016)
    d=su(d,ell(a,(.040,.050,-.028),(.022,.024,.022)),.022)
    d=su(d,cap(a,(.010,.0835,.0205),(.047,.062,.0215),.0078*(.5+.5*g['brow']),.006),.014)
    d=sm(d,ell(a,(eyx,.0885,.001),(.0195,.0155,.0125)),.012)
    # goz kapaklari
    e=ell(a,(eyx,eyy,eyz),(ER+.0024,)*3); lid=e; crease=np.abs(L3(a[0]-eyx,a[1]-eyy,a[2]-eyz)-(ER+.003))
    d=su(d,lid,.0045)
    # burun
    d=su(d,cap(q,(0,.079,.014),(0,.079+.0255*ns,-.0265),.0066,.0085*(.4+.6*ns)),.011); d=su(d,ell(q,(0,.079+.0265*ns,-.0285),(.0098*(.3+.7*ns),.0090,.0080)),.009); d=su(d,ell(a,(.0098*(.3+.7*ns),.0895,-.0315),(.0062,.0092,.0056)),.0085); d=sm(d,ell(a,(.0052*(.3+.7*ns),.0945,-.0385),(.0030,.0052,.0034)),.002)
    # agiz
    d=su(d,ell(q,(0,.066,-.061),(.029,.022,.023)),.014); sx=np.clip(x/.0225,0,1); lipy=.0875-.013*sx**2; 
    ul=L3((q[1]-lipy),(q[2]+.0590+.0022*sx-.0012*np.exp(-(x/.0045)**2)*-1),0*x)-(.0046+.0012*fem)*np.clip(1-sx**2.2,0,1)**.6; tap=np.clip(1-sx**2.4,0,1)**.5; ll=L3((q[1]-lipy+.0008),(q[2]+.0700-.0020*sx),0*x)-(.0054+.0013*fem)*np.sqrt(np.clip(1-(x/.0195)**2,0,1))
    ins=x<.0225; d=np.where(ins,su(d,ul,.0040*tap+1e-5),d); d=np.where(ins,su(d,ll,.0040*tap+1e-5),d)
    cr=np.maximum(np.sqrt((q[2]+.0642+.0012*sx-.0022*sx**3)**2+(q[1]-lipy-.0045)**2*.12)-.0011,x-.0235); d=sm(d,cr,.0016)
    d=sm(d,cap(q,(0,.092,-.047),(0,.090,-.0535),.0022),.004)
    # kulak
    r=[(a[0]-.0765),(a[1]+.012),(a[2]+.006)]; c,s=cos(.28),sin(.28); r=[r[0]*c+r[1]*s,-r[0]*s+r[1]*c,r[2]]; ear=ell(r,(0,0,0),(.0075,.0175,.0305)); ear=sm(ear,ell(r,(.0065,.002,.002),(.0065,.0115,.021)),.004); ear=su(ear,ell(r,(.0,.006,-.002),(.005,.005,.006)),.004); d=su(d,ear,.006)
    # boyun
    nr=.050-.0085*fem; zb=(J['neck']-.05*S-hz)/hs; d=su(d,cap(q,(0,-.022,-.070),(0,-.030,zb),nr,nr*1.12),.022)
    d=su(d,cap(a,(.052,-.028,-.06),(.012,.018,zb+.02),.010,.008),.022)
    if not fem: d=su(d,ell(q,(0,.026,-.150),(.010,.012,.012)),.014)
    # acikligi en son kes: goz kuresi gorunsun
    cut=np.maximum(almond(q),-(q[1]-eyy)); d=np.where(q[1]>eyy,np.maximum(d,-np.maximum(cut,e-.004)),d)
    return d*hs
def head_col(P,n):
    q=H(P.T); x=np.abs(q[0]); c=np.repeat(hexc(g['skin'])[None],len(P),0); 
    def mx(c,h,t): return c*(1-t[:,None])+hexc(h)[None]*t[:,None]
    bl=np.exp(-((x-.040)**2+(q[2]+.026)**2)/.00032)*.34*(q[1]>.03)+np.exp(-((x)**2+(q[2]+.028)**2)/.00010)*.22*(q[1]>.09)+(x>.073)*.25; c=mx(c,'#c4553f',np.clip(bl,0,1)); c*=(1+.018*wob(P.T,180,8)[:,None])
    sx=np.clip(x/.0225,0,1); tp=np.clip(1-sx**2.4,0,1)**.55; cz=-.0642-.0012*sx+.0022*sx**3; dzl=q[2]-cz; L=np.where(dzl>0,1-dzl/(.0088*tp*(.80+.2*np.cos(x*260))+1e-5),1+dzl/(.0112*tp+1e-5)); L=np.clip(L,0,1)*(x<.0224)*(q[1]>.066); c=mx(c,g['lip'],sst(0,.30,L)*(.55+.27*fem)); 
    cr=np.exp(-((q[2]+.0642+.0012*sx-.0022*sx**3)/.0011)**2)*(x<.0232)*(q[1]>.066); c=mx(c,'#3a1410',np.clip(cr,0,1)*.92)
    # kas
    ex=(x-.030); bz=q[2]-(.0238+.0035*(1-(ex/.021)**2)-.0*x); br=np.exp(-(bz/(.0026+.0012*g['brow']))**2)*sst(.0235,.018,np.abs(ex))*(q[1]>.03)*(.80+.20*np.sin(x*900+q[2]*700)); c=mx(c,g['hair'],np.clip(br,0,1)*.88)
    # goz kenari
    al=almond(q); lash=np.exp(-(al/.0011)**2)*(q[1]>eyy-.002)*np.where(q[2]>eyz+.0005,1,.45); c=mx(c,'#1c0f0b',np.clip(lash,0,1)*(.8+.15*fem)); c=mx(c,'#c98a7c',sst(-.0006,-.0016,al)*(q[1]>eyy-.004)*.9); sh_=np.exp(-((x-eyx)**2/.0003+(q[2]-.009)**2/.00006))*.28*(q[1]>.04); c=mx(c,'#6b3a2c',sh_)
    if g['freck']: r=np.random.default_rng(5); 
    if g['freck']:
        fr=0
        for _ in range(110): fx,fz=r.normal(0,.030),r.normal(-.020,.013); fr=fr+np.exp(-((q[0]-fx)**2+(q[2]-fz)**2)/(.0000011+r.random()*.0000012))
        c=mx(c,'#a35a34',np.clip(fr,0,1)*.42*(q[1]>.045))
    if g.get('beard') or WHO in('stoker',): 
        t=sst(-.032,-.055,q[2])*sst(-.03,.0,q[1])*sst(-.17,-.115,q[2]); t=t*(1-np.clip(sst(0,.3,L),0,1)); c=mx(c,g['hair'],np.clip(t,0,1)*.30)
    if WHO=='elias': t=sst(-.036,-.060,q[2])*sst(-.03,.0,q[1])*sst(-.15,-.11,q[2])*(1-sst(0,.3,L)); c=mx(c,'#8a4a2a',t*.20); 
    if WHO in('elias','stoker'): t=sst(.7,1.9,wob(P.T,38,6,8))*.28; c=mx(c,'#2a211c',t*(q[1]>-.05))
    return np.clip(c,0,1)
hr=.115*hs
part('head',head_sdf,(-.1*hs,-.13*hs,J['neck']-.07*S),(.1*hs,.118*hs,hz+.13*hs),.00155 if g['lod']==1 else .0023,30000,head_col,SKIN,['neck','head'],keep=lambda P:(P[:,1]>.045*hs)&(P[:,2]>hz-.085*hs)&(P[:,2]<hz+.03*hs))
def strands(q,f,amp): 
    th=np.arctan2(q[0],q[1]+.02); return amp*(np.sin(th*f+6*wob(q,22,4))+.5*np.sin(th*f*2.3+q[2]*140+8*wob(q,18,4,5)))
# ---- sac
if WHO in('elias','gent','officer','stoker','child'):
    def hair(p):
        q=H(p); x=ax(q); d=ell(q,(0,-.017,.039),(.0795,.1015,.0895)); d=su(d,ell([x,q[1],q[2]],(.0655,-.024,.002),(.0135,.032,.036)),.018); d=su(d,ell(q,(0,-.082,-.014),(.052,.022,.040)),.02)
        if WHO=='elias': d=su(d,ell(q,(.022,.068,.080),(.048,.030,.024)),.022)
        if WHO=='stoker': d=su(d,ell(q,(-.01,.060,.088),(.058,.034,.024)),.022)
        if WHO=='child': d=su(d,ell([x,q[1],q[2]],(.060,.0,-.02),(.028,.055,.055)),.03)
        d=d+strands(q,34,.0011)+.0026*wob(q,62,6)
        if g['hat']: d=sm(d,np.minimum(ell(q,(0,-.012,.115),(.2,.2,.045)),9),.004); d=su(d,ell(q,(.026,.074,.054),(.034,.014,.016)),.012) if WHO in('elias','child') else d
        line=.050+.012*np.cos(x*40)-.55*np.clip(-(q[1]-.055),0,.055)*1.2-.9*np.clip(x-.055,0,.03)*(q[1]>.02); front=np.maximum(line-q[2],q[1]-.0); d=np.maximum(d,np.where(q[1]>.018,(line-q[2])*.8,-9)); ear=ell([x,q[1],q[2]],(.080,-.006,-.006),(.016,.021,.031)); d=sm(d,ear,.004); return d*hs
    part('hair',hair,(-.12*hs,-.14*hs,hz-.09*hs),(.12*hs,.115*hs,hz+.15*hs),.0016 if g['lod']==1 else .0024,9000,lambda P,n:hexc(g['hair'])[None]*(1+.28*wob(P.T,150,8)[:,None]),HAIR,['head'])
else:
    def hair(p):
        q=H(p); x=ax(q); d=ell(q,(0,-.020,.041),(.0865,.109,.0955)); d=su(d,ell([x,q[1],q[2]],(.064,-.012,.016),(.026,.052,.046)),.02); d=su(d,ell(q,(0,-.105,-.018),(.052,.040,.044)),.03)
        px=q[0]-.022; d=d+.0028*np.exp(-(px/.005)**2)*(q[2]>.05); th=np.arctan2(q[0]-.02,q[2]-.0); d=d+.0013*np.sin((np.where(q[0]>.022,1,-1)*q[1]*2+q[2]*1.2+np.abs(px)*.8)*330+5*wob(q,20,4))+.0010*wob(q,75,6)
        side=np.clip(-.012+1.05*(q[1]+.002),-.052,.060); front=.079-6.5*px**2-.10*np.clip(x-.05,0,1); k=sst(.022,.062,q[1]); line=side*(1-k)+front*k; d=np.maximum(d,(line-q[2])*.72); ear=ell([x,q[1],q[2]],(.080,-.008,-.004),(.014,.020,.031)); d=sm(d,ear,.004); return d*hs
    part('hair',hair,(-.12*hs,-.17*hs,hz-.10*hs),(.12*hs,.12*hs,hz+.15*hs),.0016 if g['lod']==1 else .0024,11000,lambda P,n:hexc(g['hair'])[None]*(1+.30*wob(P.T,150,8)[:,None]),HAIR,['head'])
    if WHO=='nora':
        z0=hz-.03; path=[(-.030,-.118,z0),(-.066,-.105,z0-.075),(-.094,-.045,z0-.145),(-.098,.055,z0-.200),(-.088,.112,z0-.270),(-.082,.132,z0-.350),(-.080,.132,z0-.430)]
        from mathutils import Vector; from mathutils.geometry import interpolate_bezier
        pts=[]; PP=[np.array(q) for q in path]
        for i in range(len(PP)-1):
            a,b_,c,d_=PP[max(0,i-1)],PP[i],PP[i+1],PP[min(len(PP)-1,i+2)]
            for t in np.linspace(0,1,8,endpoint=False): pts.append(.5*((2*b_)+(-a+c)*t+(2*a-5*b_+4*c-d_)*t*t+(-a+3*b_-3*c+d_)*t**3))
        pts=np.array(pts)
        def braid(p):
            d=np.full(np.broadcast(p[0],p[1],p[2]).shape,9.,F); L=0; N=len(pts)
            for i in range(0,N-1,1):
                t=pts[i+1]-pts[i]; t/=np.linalg.norm(t); o=np.array([0,1,.0]) if i>18 else np.array([-1,0,0]); sd=np.cross(t,o); sd/=np.linalg.norm(sd); o=np.cross(sd,t); r=.0165*(1-.45*max(0,(i-N*.72)/(N*.28)))
                k=(i%3-1) if False else (1 if i%2 else -1); c=pts[i]+sd*k*r*.55+o*.002; a=c-sd*k*r*.55-t*.012; b2=c+sd*k*r*.35+t*.010; e=cap(p,a,b2,r*.60,r*.72); d=su(d,e,.0035)
            e=ell(p,tuple(pts[-1]+np.array([0,0,-.022])),(.013,.012,.036)); d=np.minimum(d,e+.0015*np.sin(np.arctan2(p[0]-pts[-1][0],p[1]-pts[-1][1])*11)); return d+.0007*wob(p,260,6)
        lo=pts.min(0)-.035;hi=pts.max(0)+.035; lo[2]-=.05; part('braid',braid,tuple(lo),tuple(hi),.0017,9000,lambda P,n:hexc(g['hair'])[None]*(1+.30*wob(P.T,190,8)[:,None]),HAIR,['head','neck','chest'])
        rb=pts[-1]; part('ribbon',lambda p:np.minimum(cap(p,tuple(rb+[-.004,0,.004]),tuple(rb+[.004,0,.004]),.012),su(ell(p,tuple(rb+[-.018,.006,.004]),(.015,.006,.010)),ell(p,tuple(rb+[.018,.006,.004]),(.015,.006,.010)),.004)),tuple(rb-.06),tuple(rb+.06),.0016,900,solid('#c8922e'),CLOTH,['chest'])
if g.get('beard')==1:
    part('must',lambda p:(lambda q:(ell([ax(q),q[1],q[2]],(.013,.089,-.0505),(.0165,.0075,.0062))+strands(q,60,.0004))*hs)(H(p)),(-.05,.05,hz-.09),(.05,.12,hz-.02),.0014,900,solid(g['hair'],.2,200),HAIR,['head'])
if g.get('beard')==2:
    def bd(p):
        q=H(p);x=ax(q); d=head_sdf(p)/hs-.006; m=np.maximum(q[2]+.040+.25*np.clip(.045-x,0,.05)*0,-q[1]+.004); d=si(d,m,.006); d=sm(d,ell(q,(0,.092,-.064),(.021,.02,.0085)),.004); return (d+.0012*wob(q,120,8))*hs
    part('must',bd,(-.09,-.02,hz-.15),(.09,.125,hz-.02),.0018,3000,solid(g['hair'],.25,200),HAIR,['head'])
# ---- govde temel
CZ=J['chest']; PZ=J['hips']; zs=sh
def torso(p,o=0):
    x=ax(p); a=[x,p[1],p[2]]; k=SW/.168; T=(J['neck']-J['hips'])/.545; bz=g['belly']
    d=ell(p,(0,-.004,CZ+.045*T),((.158-.012*fem)*k+o,.108*k+o,.185*T+o)); d=su(d,cap(p,(-SW*.88,-.014,zs-.004),(SW*.88,-.014,zs-.004),.054*k+o),.05)
    d=su(d,ell(p,(0,.004,J['spine']+.02*T),((.140-.026*fem)*k*bz+o,(.098-.014*fem)*k*bz+o,.15*T+o)),.05); d=su(d,ell(p,(0,-.008,PZ),((.150+.012*fem)*k*bz+o,.108*k*bz+o,.105*T+o)),.05)
    if fem==1: d=su(d,ell(a,(.058,.074,CZ+.035),(.052+o,.050+o,.055+o)),.035)
    d=su(d,cap(p,(0,-.02,zs+.01),(0,-.025,J['neck']),.062*k+o,.050*k+o),.03); return d
def armf(p,r0,r1,r2,to=1.0,o=0):
    a=[ax(p),p[1],p[2]]; W2=P3(ELB,fd,fa*to); d=su(cap(a,SHL,ELB,r0*S+o,r1*S+o),cap(a,ELB,W2,r1*S+o,r2*S+o),.02); return d
def ncut(p,o=0): return (p[2]-(J['neck']+o+1.4*np.clip(ax(p)-.075,0,1)))*.6
def folds(p,amp,f=42): 
    return amp*(wob([p[0],p[1],p[2]*1.25],f,7)+.4*wob([p[0]*1.2,p[1]*1.2,p[2]*2.0],f*1.7,6,9))
def elbowf(p,amp): # dirsek ve bilek kiristirma
    a=[ax(p),p[1],p[2]]; t=sum((a[i]-ELB[i])*fd[i] for i in range(3)); w=np.exp(-(t/.07)**2); return amp*w*np.sin(t*230+2.5*wob(p,30,4))
def legs(p,o=0,r0=.082,r1=.056,r2=.045,flare=0):
    a=[ax(p),p[1],p[2]]; d=cap(a,HIP,KNE,r0*S+o,r1*S+o); d=su(d,cap(a,(KNE[0],KNE[1]-.012,KNE[2]),(ANK[0],ANK[1],ANK[2]+flare*0),r1*S+o,r2*S+o),.03); d=su(d,ell(a,(KNE[0]+.002,KNE[1]-.04,kn-.13*S),(.047*S+o,.048*S+o,.11*S+o)),.03); return d
B_arm=lambda *x:[b_+s for b_ in x for s in 'LR']
def hands():
    dn=np.array(fd); e1=np.array([1,0,0])-dn*dn[0]; e1/=np.linalg.norm(e1); e2=np.cross(dn,e1)  # e1: disa, e2: geri/ileri
    # avuc govdeye bakar: genislik ekseni y'ye yakin
    wy=e2 if e2[1]>0 else -e2; k=S*(1-.12*fem) if not child else .62
    def P(l,w,o=0): return tuple(np.array(WR)+dn*l*k+wy*w*k+e1*o*k)
    seg=[]
    for i,(w,l) in enumerate(((.030,.070),(.0095,.079),(-.0105,.074),(-.029,.058))): seg.append((P(.088,w),P(.088+l*.45,w*1.08,-.006),P(.088+l*.78,w*1.08,-.020),P(.088+l,w*1.05,-.036),.0088 if i<3 else .0076))
    def fn(p):
        a=[ax(p),p[1],p[2]]; d=su(cap(a,tuple(np.array(WR)-dn*.02),P(.03,0),.027*k,.028*k),cap(a,P(.045,.021),P(.085,.027),.0175*k,.0125*k),.02)
        for w in(.006,-.010,-.025): d=su(d,cap(a,P(.040,w*.8),P(.086,w),.0165*k,.0118*k),.012)
        for A_,B2,C_,D_,r in seg: f=su(su(cap(a,A_,B2,r*k*1.08,r*k),cap(a,B2,C_,r*k,r*k*.93),.003),cap(a,C_,D_,r*k*.93,r*k*.78),.003); d=su(d,f,.006)
        th=su(cap(a,P(.022,.022,-.006),P(.058,.050,-.018),.0145*k,.0112*k),cap(a,P(.058,.050,-.018),P(.096,.052,-.034),.0108*k,.0082*k),.004); return su(d,th,.010)
    return fn
armlo=(-(HN[0]+.10),-.14,FT[2]-.06); armhi=(HN[0]+.10,.20,sh+.12)
def skincol(P,n): return np.clip(hexc(g['skin'])[None]*(1+.03*wob(P.T,120,8)[:,None])*np.where((P[:,2]<FT[2]+.09)[:,None],np.array([[1.0,.93,.9]]),1),0,1)
HB=B_arm('farm','hand','fing')
def mirror_part(name,fn,lo,hi,*a,**k):  # her iki kol ayri kutuda (bellek)
    part(name+'R',fn,lo,hi,*a,**k); part(name+'L',fn,(-hi[0],lo[1],lo[2]),(-lo[0],hi[1],hi[2]),*a,**k)
mirror_part('hand',hands(),(WR[0]-.10,-.05,FT[2]-.05),(HN[0]+.10,.20,WR[2]+.05),.0017 if g['lod']==1 else .0026,3800,skincol,SKIN,HB)
def boots(h,col='#2a1a10',tris=2600,heel=.0):
    def fn(p):
        a=[ax(p),p[1],p[2]]; d=cap(a,(ANK[0],ANK[1],h),(ANK[0],ANK[1],an),.050*S,.043*S); d=su(d,cap(a,(ANK[0],ANK[1]-.012,.045*S),(TOE[0],TOE[1],.034*S),.042*S,.036*S),.03); d=su(d,ell(a,(TOE[0],TOE[1]+.028*S,.036*S),(.044*S,.052*S,.034*S)),.02); d=np.maximum(d,h-.0-a[2] if False else a[2]-h)
        sole=np.maximum(np.maximum(d-.005,a[2]-.018),-a[2]); d=np.maximum(d,-a[2]+.004); d=np.minimum(d,sole); lace=(np.abs(np.mod(a[2],.022)-.011)-.002); d=d+.0012*np.sin(a[2]*290)*(a[1]>ANK[1]+.028)*(a[2]>.07); return d+.0008*wob(p,60,5)
    part('boots',fn,(-(ANK[0]+.08),-.11,-.004),(ANK[0]+.08,.21*S,h+.012),.0034,tris,lambda P,n:np.where((P[:,2]<.019)[:,None],hexc('#0d0a08')[None],hexc(col)[None]*(1+.12*wob(P.T,40,5)[:,None])),LEATH,B_arm('shin','foot','toe'))
def buttons(xs,fy,zs_,r=.0085,col='#c49a4a',bones=('chest','spine','hips'),cls=METAL):
    def fn(p):
        d=9
        for z in zs_:
            for x in xs: y=fy(x,z); d=np.minimum(d,ell(p,(x,y,z),(r,r*.45,r)))
        return d
    Y=[fy(x,z) for x in xs for z in zs_]; part('btn',fn,(min(xs)-.02,min(Y)-.02,min(zs_)-.02),(max(xs)+.02,max(Y)+.02,max(zs_)+.02),.0016 if len(zs_)<7 else .002,500,solid(col,.03),cls,list(bones))
def surf_y(fn,x,z):
    ys=np.linspace(.0,.32,320); d=fn([np.full(320,x,F),ys.astype(F),np.full(320,z,F)]); i=np.nonzero(d>0)[0]; return float(ys[i[0]]) if len(i) else .1
def skirt(z0,z1,rx0,ry0,rx1,ry1,pl=11,amp=.05,th=.006,split=None,cy0=0,cy1=-.01):
    """z0 ust, z1 alt"""
    def fn(p):
        t=np.clip((z0-p[2])/(z0-z1),0,1); e=t**.85; rx=rx0+(rx1-rx0)*e; ry=ry0+(ry1-ry0)*e; cy=cy0+(cy1-cy0)*t; X=p[0];Y=p[1]-cy; an_=np.arctan2(X/rx,Y/ry); w=1+amp*t*(np.sin(an_*pl+1.2*np.sin(an_*2+1)+t*1.3)+.35*np.sin(an_*pl*2.1+2)); r=np.sqrt((X/rx)**2+(Y/ry)**2); k=np.minimum(rx,ry); d=(r-w)*k*.85; d=np.abs(d+th)-th if th else d; d=np.maximum(d,p[2]-z0); d=np.maximum(d,z1-p[2])
        if split: d=sm(d,(np.abs(p[0]-split[0])-split[1]*np.clip((split[2]-p[2])/.3,0,1.5))*np.where(p[1]>0,1,1)+np.where(p[1]>0,0,9),.008)
        return d
    return fn
SKB=['hips']+B_arm('thigh','shin')
O=g['outfit']
def collar(z,h,r,col,th=.004,tilt=.012,cls=CLOTH,open_=0):
    def fn(p):
        zz=p[2]-z+p[1]*.18; rr=np.sqrt(p[0]**2+((p[1]+.018)*.98)**2); d=np.abs(rr-(r+np.clip(zz/h,0,1)*tilt))-th; d=np.maximum(d,np.maximum(-zz,zz-h)); 
        if open_: d=sm(d,cap(p,(0,.09,z-.03),(0,.09,z+h+.05),.018+open_),.006)
        return d
    part('collar',fn,(-r-.05,-r-.07,z-.05),(r+.05,r+.05,z+h+.05),.0022,1500,solid(col,.03),cls,['neck','chest'])
if O=='mech':
    sh_f=lambda p:su(torso(p,.004)+folds(p,.0022),armf(p,.052,.046,.043,.42,.002)+folds(p,.0030,60)+elbowf(p,.0022),.03)
    def shirt(p):
        a=[ax(p),p[1],p[2]]; d=sh_f(p); W2=P3(ELB,fd,fa*.40); t=sum((a[i]-W2[i])*fd[i] for i in range(3)); L=np.sqrt(np.maximum(sum((a[i]-W2[i])**2 for i in range(3))-t*t,0)); cuff=np.maximum(np.abs(t+.022)-.024,np.abs(L-.049*S)-.0065)-.002; d=np.maximum(d,np.where(a[0]>.15,t,-9)); d=np.minimum(d,cuff); d=np.maximum(d,PZ-.02-p[2]); d=np.maximum(d,ncut(p,-.008)); return d
    part('shirt',shirt,(-(ELB[0]+.13),-.17,PZ-.03),(ELB[0]+.13,.19,sh+.10),.0036,12000,lambda P,n:hexc('#8fa3ae')[None]*(1+.05*wob(P.T,40,6)[:,None])*(1-.10*(np.sin(P[:,0]*420)>.72))[:,None],CLOTH,['hips','spine','chest','neck']+B_arm('clav','uarm','farm'))
    vf=lambda p:torso(p,.0125)+folds(p,.0014,34)
    def vest(p):
        x=ax(p); d=vf(p); d=np.maximum(d,-(torso(p,.004))); neck=np.where(p[1]>-.02,(x-.075*np.clip((p[2]-(CZ+.005))/.20,0,1)**.9-.004),9); d=sm(d,np.maximum(-neck*-1,-(p[2]-(CZ+.0)))*1. if False else np.maximum(neck,CZ-p[2]),.004); d=sm(d,cap([x,p[1],p[2]],(SW*.99,-.012,sh-.075),(SW*1.10,-.012,sh+.10),.078*S),.006); hem=PZ+.055-.045*np.exp(-(x/.05)**2)*(p[1]>0); d=np.maximum(d,hem-p[2]); d=np.maximum(d,p[2]-sh-.052); d=d+.004*np.exp(-(np.abs(p[0]+.008)/.0022)**2)*(p[1]>0)
        for pz,px in((CZ-.105,.078),(CZ+.05,-.088)): d=d+.0028*np.exp(-((p[2]-pz)/.0026)**2)*(np.abs(p[0]-px)<.034)*(p[1]>0)+(.0028*np.exp(-((p[2]-pz)/.0026)**2)*(np.abs(p[0]+px)<.034)*(p[1]>0) if pz<CZ else 0)
        return d
    part('vest',vest,(-.23,-.17,PZ-.01),(.23,.19,sh+.07),.0032,11000,lambda P,n:np.where((P[:,1]<-.03)[:,None],hexc('#3b3430')[None],hexc('#5b3d28')[None])*(1+.06*wob(P.T,50,6)[:,None]),WOOLC,['hips','spine','chest']+B_arm('clav'))
    buttons([.004],lambda x,z:surf_y(vf,x,z)+.001,[CZ-.015-.045*i for i in range(5)],.0075)
    # atki/fular
    def ker(p):
        d=ell(p,(0,-.010,J['neck']-.012),(.080,.082,.030)); d=sm(d,ell(p,(0,-.016,J['neck']+.022),(.056,.058,.040)),.008); d=su(d,ell(p,(0,.066,J['neck']-.034),(.020,.015,.018)),.012); d=su(d,cap(p,(.004,.080,J['neck']-.045),(.030,.108,J['neck']-.115),.010,.020),.010); d=su(d,cap(p,(-.004,.080,J['neck']-.045),(-.022,.108,J['neck']-.100),.010,.017),.010); return d+.0026*np.sin(p[2]*260+p[0]*60+3*wob(p,30,4))
    part('kerchief',ker,(-.11,-.12,J['neck']-.16),(.11,.15,J['neck']+.05),.0026,4200,lambda P,n:hexc('#b8441f')[None]*(1+.06*wob(P.T,60,6)[:,None])*(1+.5*((np.sin(P[:,0]*330)*np.sin(P[:,2]*330))>.80)[:,None]),CLOTH,['neck','chest'])
    def tr_(p):
        d=su(ell(p,(0,-.008,PZ-.01),(.158,.117,.11)),legs(p,.012,.084,.062,.050),.03)+folds([p[0],p[1],p[2]*.42],.0036,30); a=[ax(p),p[1],p[2]]; d=d+.004*np.exp(-((p[2]-kn)/.05)**2)*np.sin(p[2]*170+3*wob(p,24,4))+.004*np.exp(-((p[2]-.22*S)/.07)**2)*np.sin(p[2]*150+4*wob(p,24,4,6)); d=sm(d,np.maximum(np.abs(p[0])-.004-.02*np.clip((PZ-.13-p[2]),0,.4),p[2]-(PZ-.115)),.02); d=np.maximum(d,p[2]-(PZ+.07)); return np.maximum(d,.155*S-p[2])
    part('trous',tr_,(-(ANK[0]+.12),-.17,.14*S),(ANK[0]+.12,.17,PZ+.08),.0042,9000,lambda P,n:hexc('#2f3136')[None]*(1+.10*wob(P.T,30,6)[:,None])*(1-.25*sst(.8,2,wob(P.T,17,6,7)))[:,None],WOOLC,['hips','spine']+B_arm('thigh','shin'))
    bz_=PZ+.045
    def belt(p):
        d=np.maximum(np.abs(torso(p,.014))-.004,np.abs(p[2]-bz_+.04*p[0])-.019); d=np.minimum(d,rbox(p,(.158,.035,bz_-.075),(.030,.055,.062),.012)); d=np.minimum(d,rbox(p,(.166,.035,bz_-.035),(.030,.058,.022),.010))
        for y,h in((.01,.05),(.045,.035)): d=np.minimum(d,cap(p,(.160,y,bz_-.05),(.165,y,bz_+h),.0075))
        return d
    part('belt',belt,(-.19,-.16,bz_-.16),(.21,.16,bz_+.08),.003,3600,lambda P,n:np.where(((P[:,2]>bz_-.012)&(P[:,0]>.145)&(P[:,2]>bz_+.012))[:,None],hexc('#8a2a1c')[None],hexc('#5a351c')[None])*(1+.1*wob(P.T,60,6)[:,None]),LEATH,['hips','spine'])
    y=surf_y(lambda p:torso(p,.018),0,bz_); part('buckle',lambda p:np.maximum(rbox(p,(0,y,bz_),(.026,.006,.022),.004),-rbox(p,(0,y,bz_),(.017,.02,.013),.003)),(-.04,y-.02,bz_-.03),(.04,y+.02,bz_+.03),.0016,500,solid('#c8a050',.03),METAL,['hips'])
    mirror_part('fore',lambda p:su(armf(p,.043,.042,.029,1.03),ell([ax(p),p[1],p[2]],P3(ELB,fd,.07),(.040*S,.041*S,.07*S)),.03)*1.0+np.where(sum(([ax(p),p[1],p[2]][i]-ELB[i])*fd[i] for i in range(3))<fa*.33,.03,0),(ELB[0]-.03,-.08,WR[2]-.03),(WR[0]+.06,.12,ELB[2]+.03),.003,1800,skincol,SKIN,B_arm('uarm','farm','hand'))
    boots(.25*S,'#3a2415')
if O=='coat':
    cf=lambda p:su(torso(p,.014)+folds(p,.0016,34),armf(p,.050,.043,.037,.97,.004)+folds(p,.0026,56)+elbowf(p,.0026),.028)
    zw=J['spine']+.012; col='#17505a'
    top_y=lambda z:0
    def coat(p):
        x=ax(p); d=cf(p); d=np.maximum(d,zw-.03-p[2]); neck=np.where(p[1]>-.03,x-.085*np.clip((p[2]-(CZ+.045))/.17,0,1),9); d=sm(d,np.maximum(neck,CZ+.045-p[2]),.004); a=[x,p[1],p[2]]; W2=P3(ELB,fd,fa*.93); t=sum((a[i]-W2[i])*fd[i] for i in range(3)); L=np.sqrt(np.maximum(sum((a[i]-W2[i])**2 for i in range(3))-t*t,0)); d=np.maximum(d,np.where(a[0]>.16,t-.012,-9)); d=np.minimum(d,np.maximum(np.abs(t+.018)-.030,np.abs(L-.043*S)-.006)-.002); d=np.maximum(d,ncut(p,-.004)); d=d+.004*np.exp(-((p[0]-.048)/.0024)**2)*(p[1]>0)*(p[2]<CZ+.06); return d
    part('coat',coat,(-(WR[0]+.09),-.17,zw-.05),(WR[0]+.09,.19,sh+.10),.0034,14000,solid(col,.05,45),WOOLC,['spine','chest','neck']+B_arm('clav','uarm','farm'))
    ks=skirt(zw,kn-.10,.118,.094,.255,.245,9,.075,.006,(.048,.0,zw-.10)); 
    part('coatskirt',lambda p:ks(p)-.003,(-.31,-.31,kn-.12),(.31,.31,zw+.01),.0044,9000,solid(col,.05,45),WOOLC,SKB)
    # yaka
    def lap(p):
        x=ax(p); a=[x,p[1],p[2]]; b0=torso(p,.021); m=np.maximum(np.abs(x-(.018+.085*np.clip((p[2]-(CZ+.03))/.17,0,1.2))-.024)-.026*np.clip((p[2]-CZ-.02)/.07,.0,1),-(p[2]-(CZ+.03))); d=np.maximum(np.abs(b0)-.004,m); d=np.where(p[1]>-.01,d,9); d=np.maximum(d,p[2]-(sh+.045)); c=np.abs(np.sqrt(p[0]**2+(p[1]+.02)**2)-(.078+.25*np.clip(J['neck']+.018-p[2],0,.1)))-.0045; c=np.maximum(c,np.abs(p[2]-J['neck']+.004-.12*np.clip(-p[1],-.1,.1))-.026); c=np.where(p[1]<.045,c,9); return np.minimum(d,c)-.0008
    part('lapel',lap,(-.17,-.13,CZ-.0),(.17,.18,J['neck']+.05),.0024,5200,solid('#0f3a42',.04),WOOLC,['chest','neck','spine']+B_arm('clav'))
    buttons([.075,.012],lambda x,z:surf_y(cf,x,z)+.001,[CZ-.0-.052*i for i in range(4)],.0095)
    bl=lambda p:np.maximum(ax(p)-.088,np.maximum(torso(p,.004)+.0012*np.sin(p[0]*330),np.maximum(CZ-.01-p[2],p[2]-J['neck']+.01))); part('blouse',bl,(-.12,.0,CZ-.02),(.12,.17,J['neck']+.01),.0026,2200,solid('#efe6d2',.02),CLOTH,['chest','neck'])
    collar(J['neck']-.028,.058,.052,'#efe6d2',.003,-.004)
    sk=skirt(zw-.05,.105,.120,.098,.262,.262,13,.055,.005); part('skirt',sk,(-.32,-.32,.095),(.32,.32,zw-.04),.0046,8000,lambda P,n:hexc('#4a2436')[None]*(1+.05*wob(P.T,40,6)[:,None])*np.where((np.abs(P[:,2]-.145)<.006)[:,None],1.9,1),WOOLC,SKB)
    # kemer
    part('belt',lambda p:np.maximum(np.abs(torso(p,.021))-.004,np.abs(p[2]-zw)-.017),(-.17,-.15,zw-.03),(.17,.15,zw+.03),.0028,1600,solid('#0f3a42',.04),WOOLC,['spine'])
    y=surf_y(lambda p:torso(p,.025),.02,zw); part('buckle',lambda p:np.maximum(rbox(p,(.02,y,zw),(.022,.005,.021),.004),-rbox(p,(.02,y,zw),(.014,.02,.013),.003)),(-.01,y-.02,zw-.03),(.05,y+.02,zw+.03),.0016,500,solid('#c8a050',.03),METAL,['spine'])
    # canta ve kayis
    bx=(.185,-.02,PZ-.09)
    def strap(p): 
        pl=(p[0]+SW*.55)*.0+ (p[2]-(sh+.03)) + (p[0]+SW*.52)*((sh+.03-bx[2]-.05)/(bx[0]-.02+SW*.52)); nrm=1/np.sqrt(1+((sh+.03-bx[2]-.05)/(bx[0]-.02+SW*.52))**2); d=np.maximum(np.abs(cf(p)-.004)-.0028,np.abs(pl*nrm)-.013); return np.maximum(d,bx[2]+.08-p[2])
    part('strap',strap,(-.17,-.16,bx[2]+.07),(.2,.18,sh+.08),.003,3400,solid('#6a3f20',.08),LEATH,['hips','spine','chest']+B_arm('clav'))
    part('bag',lambda p:np.minimum(rbox(p,bx,(.036,.105,.080),.016),rbox(p,(bx[0]+.012,bx[1],bx[2]+.028),(.032,.110,.056),.014)),(.13,-.15,bx[2]-.1),(.26,.11,bx[2]+.1),.003,1500,lambda P,n:hexc('#7a4a26')[None]*(1+.12*wob(P.T,50,6)[:,None]),LEATH,['hips'])
    boots(.24*S,'#1c1210')
if O in('gent','officer'):
    col,lc=('#2a2a30','#17171b') if O=='gent' else ('#141a2c','#0e1322')
    cf=lambda p:su(torso(p,.016)+folds(p,.0018,34),armf(p,.056,.049,.043,.97,.004)+folds(p,.0026,56),.03)
    def coat(p):
        x=ax(p); d=cf(p); d=np.maximum(d,PZ-.05-p[2]); lim=CZ+(.0 if O=='gent' else .09); neck=np.where(p[1]>-.03,x-.08*np.clip((p[2]-lim)/.2,0,1),9); d=sm(d,np.maximum(neck,lim-p[2]),.004); a=[x,p[1],p[2]]; W2=P3(ELB,fd,fa*.97); t=sum((a[i]-W2[i])*fd[i] for i in range(3)); d=np.maximum(d,np.where(a[0]>.17,t,-9)); return np.maximum(d,ncut(p,-.002))
    part('coat',coat,(-(WR[0]+.09),-.18,PZ-.07),(WR[0]+.09,.2,sh+.10),.005,13000,solid(col,.05),WOOLC,['hips','spine','chest','neck']+B_arm('clav','uarm','farm'))
    ks=skirt(PZ+.01,kn-.02,.166*g["belly"],.124*g["belly"],.235,.20,7,.04,.006,(.0,.02,PZ-.05)); part('coatskirt',ks,(-.29,-.26,kn-.04),(.29,.26,PZ+.02),.006,6000,solid(col,.05),WOOLC,SKB)
    part('blouse',lambda p:np.maximum(np.maximum(torso(p,.004),CZ-.06-p[2]),p[2]-J['neck']+.01),(-.12,.0,CZ-.07),(.12,.18,J['neck']+.01),.004,1500,solid('#e9e4d8',.02),CLOTH,['chest','neck']); collar(J['neck']-.03,.05,.060,'#f1ede2',.003,0)
    part('tie',lambda p:np.minimum(ell(p,(0,.052,J['neck']-.022),(.016,.012,.013)),np.maximum(np.abs(torso(p,.010))-.004,np.maximum(ax(p)-.02,np.maximum(CZ-p[2],p[2]-J['neck']+.03)))),(-.03,.02,CZ-.01),(.03,.18,J['neck']+.0),.0026,900,solid('#5a1a22' if O=='gent' else '#0c0e16',.04),CLOTH,['chest','neck'])
    if O=='officer': buttons([.062,-.062],lambda x,z:surf_y(cf,x,z)+.001,[CZ+.06-.075*i for i in range(5)],.011)
    if O=='officer': mirror_part('stripe',lambda p:(lambda a,t:np.maximum(np.abs(armf(p,.056,.049,.043,.97,.0075))-.002,np.abs(np.mod(t+.06,.02)-.01)-.004 +np.where((t>-.06)&(t<-.015),0,9)))([ax(p),p[1],p[2]],sum(([ax(p),p[1],p[2]][i]-P3(ELB,fd,fa*.97)[i])*fd[i] for i in range(3))),(WR[0]-.1,-.08,WR[2]-.05),(WR[0]+.08,.13,WR[2]+.12),.003,900,solid('#c8a050',.03),METAL,B_arm('farm'))
    part('trous',lambda p:np.maximum(legs(p,.010,.080,.060,.052)+folds(p,.003,30),np.maximum(p[2]-PZ+.02,.05*S-p[2])),(-(ANK[0]+.12),-.17,.03),(ANK[0]+.12,.17,PZ),.006,3600,solid('#26262a' if O=='gent' else '#141828',.06),WOOLC,['hips']+B_arm('thigh','shin')); boots(.16*S,'#0f0c0a',1800)
if O=='dress':
    col='#6b3246'; cf=lambda p:su(torso(p,.010)+folds(p,.0016,34),armf(p,.050,.042,.036,.97,.004)+folds(p,.0026,56),.028); zw=J['spine']+.03
    def top(p):
        a=[ax(p),p[1],p[2]]; W2=P3(ELB,fd,fa*.96); t=sum((a[i]-W2[i])*fd[i] for i in range(3)); d=np.maximum(cf(p),zw-.03-p[2]); d=np.maximum(d,np.where(a[0]>.16,t,-9)); return np.maximum(d,ncut(p,-.004))
    part('coat',top,(-(WR[0]+.09),-.17,zw-.05),(WR[0]+.09,.2,sh+.10),.005,10000,solid(col,.05),WOOLC,['spine','chest','neck']+B_arm('clav','uarm','farm')); collar(J['neck']-.03,.055,.052,'#efe6d2',.003,-.004)
    part('skirt',skirt(zw,.03,.118,.098,.30,.30,13,.06,.006),(-.36,-.36,.02),(.36,.36,zw+.01),.0065,8000,lambda P,n:hexc(col)[None]*(1+.05*wob(P.T,40,6)[:,None])*np.where((np.abs(P[:,2]-.09)<.012)[:,None],.5,1),WOOLC,SKB)
    part('belt',lambda p:np.maximum(np.abs(torso(p,.018))-.005,np.abs(p[2]-zw)-.03),(-.17,-.16,zw-.04),(.17,.16,zw+.04),.004,1200,solid('#2a1420',.04),CLOTH,['spine']); 
    def stole(p): d=np.maximum(np.abs(torso(p,.030))-.018,np.maximum(CZ+.07-p[2]-.10*np.clip(p[1],0,.1)*10*(ax(p)<.09),p[2]-sh-.055)); return d+.004*wob(p,90,8)
    part('stole',stole,(-.27,-.2,CZ-.06),(.27,.23,sh+.09),.0055,6000,solid('#3a2a20',.3,90),HAIR,['chest','neck']+B_arm('clav'))
if O=='stoker':
    cf=lambda p:su(torso(p,.005)+folds(p,.0024),armf(p,.056,.050,.045,.05,.003),.03)
    part('shirt',lambda p:np.maximum(np.maximum(np.maximum(cf(p),PZ-.02-p[2]),ncut(p,-.04)),np.where(ax(p)>.17,ax(p)*.62-p[2]*.78-(SHL[0]*.62-SHL[2]*.78)-.17*S,-9)),(-(ELB[0]+.1),-.18,PZ-.03),(ELB[0]+.1,.2,sh+.1),.0052,7000,lambda P,n:hexc('#a39a88')[None]*(1+.08*wob(P.T,40,6)[:,None])*(1-.5*sst(.2,1.8,wob(P.T,13,6,7)))[:,None],CLOTH,['hips','spine','chest','neck']+B_arm('clav','uarm'))
    mirror_part('fore',lambda p:armf(p,.050,.045,.031,1.03),(SHL[0]+.02,-.08,WR[2]-.03),(WR[0]+.06,.12,SHL[2]-.05),.004,2600,lambda P,n:skincol(P,n)*(1-.35*sst(.2,1.8,wob(P.T,22,6,7)))[:,None],SKIN,B_arm('uarm','farm','hand'))
    part('trous',lambda p:np.maximum(su(ell(p,(0,-.008,PZ-.01),(.162,.12,.11)),legs(p,.014,.086,.064,.055),.03)+folds(p,.004,30),np.maximum(p[2]-PZ-.05,.13*S-p[2])),(-(ANK[0]+.13),-.17,.12),(ANK[0]+.13,.17,PZ+.06),.006,5000,solid('#23201e',.12),WOOLC,['hips']+B_arm('thigh','shin')); boots(.2*S,'#1a120c',1800)
if O=='child':
    cf=lambda p:su(torso(p,.016)+folds(p,.0018,40),armf(p,.056,.050,.044,.97,.004)+folds(p,.0022,60),.028)
    part('coat',lambda p:np.maximum(np.maximum(cf(p),J['spine']-.03-p[2]),ncut(p,-.002)),(-(WR[0]+.09),-.18,J['spine']-.05),(WR[0]+.09,.2,sh+.08),.004,8000,solid('#7a5a2c',.05),WOOLC,['hips','spine','chest','neck']+B_arm('clav','uarm','farm')); part('coatskirt',skirt(J['spine'],kn+.02,.115,.092,.165,.15,8,.05,.006),(-.21,-.2,kn),(.21,.2,J['spine']+.01),.0045,4000,solid('#7a5a2c',.05),WOOLC,SKB)
    buttons([.0],lambda x,z:surf_y(cf,x,z)+.001,[CZ+.03-.05*i for i in range(4)],.008); part('trous',lambda p:np.maximum(legs(p,.012,.085,.066,.056),np.maximum(p[2]-PZ+.02,.06-p[2])),(-(ANK[0]+.09),-.13,.05),(ANK[0]+.09,.13,PZ),.005,2200,solid('#2c2a2c',.06),WOOLC,['hips']+B_arm('thigh','shin')); boots(.13,'#22150e',1200)
    def scf(p): d=su(ell(p,(0,-.012,J['neck']+.0),(.085,.085,.034)),cap(p,(.02,.08,J['neck']-.02),(.04,.112,J['neck']-.15),.022,.026),.02); return d+.002*np.sin(p[2]*220+p[0]*90)
    part('scarf',scf,(-.12,-.13,J['neck']-.2),(.12,.16,J['neck']+.05),.0032,2600,lambda P,n:np.where((np.sin(P[:,2]*140+P[:,0]*40)>.3)[:,None],hexc('#b83a2a')[None],hexc('#e8dcc0')[None]),WOOLC,['neck','chest'])
# ---- sapkalar
hb=lambda fn:(lambda p:fn(H(p))*hs)
hlo=lambda z:(-.21*hs,-.2*hs,hz+z*hs); hhi=lambda z:(.21*hs,.2*hs,hz+z*hs)
if g['hat']=='flat':
    hc='#6b6a5e' if WHO=='elias' else '#5a4a3a'
    def cap_(q):
        r=[q[0],q[1]*cos(.10)+(q[2]-.08)*sin(.10),-(q[1])*sin(.10)+(q[2]-.08)*cos(.10)]; d=ell(r,(0,-.012,.020),(.103,.122,.040)); d=su(d,ell(r,(0,-.02,-.004),(.090,.110,.034)),.02); br=np.maximum(np.maximum(np.abs(r[2]+.010+r[0]**2*3.2+np.clip(r[1]-.07,0,1)*.32)-.0035,np.sqrt((r[0]/.078)**2+((r[1]-.060)/.088)**2)*.08-.08),-(r[1]-.06)); d=np.maximum(d,-(ell(q,(0,-.018,.040),(.080,.101,.088))+.0)); th=np.arctan2(r[0],r[1]+.012); d=d+.0014*np.exp(-(np.mod(th*8/(2*pi),1)-.5)**2/.0006)*(r[2]>.0)+.0012*wob(q,40,5); d=su(d,ell(r,(0,-.012,.060),(.008,.008,.004)),.004); return np.minimum(d,br-.0008)
    part('hat',hb(cap_),hlo(.03),hhi(.17),.0024,6000,lambda P,n:hexc(hc)[None]*(1+.05*wob(P.T,60,6)[:,None])*(1-.16*((np.sin(P[:,0]*300)>.86)|(np.sin(P[:,1]*300)>.86)))[:,None],WOOLC,['head'])
if g['hat']=='bowler':
    def bow(q): d=ell(q,(0,-.014,.072),(.086,.108,.078)); d=np.maximum(d,.062-q[2]); r=np.sqrt((q[0]/.92)**2+(q[1]+.014)**2); br=np.maximum(np.abs(q[2]-.064-.9*np.clip(np.abs(q[0])-.07,0,1)**1.3*.55)-.004,r-.142); return su(d,br,.008)
    part('hat',hb(bow),hlo(.04),hhi(.17),.003,3000,lambda P,n:np.where(((P[:,2]>hz+.069*hs)&(P[:,2]<hz+.090*hs))[:,None],hexc('#0c0c0e')[None],hexc('#1d1c1f')[None]),WOOLC,['head'])
if g['hat']=='wide':
    def wd(q): r=np.sqrt((q[0])**2+(q[1]+.01)**2); th=np.arctan2(q[0],q[1]); d=np.maximum(ell(q,(0,-.014,.070),(.094,.112,.070)),.05-q[2]); br=np.maximum(np.abs(q[2]-.066+.018*np.cos(th*2)*(r/.19)**2)-.0045,r-.19); d=su(d,br,.012); fl=ell(q,(.085,.03,.105),(.04,.04,.032))+.006*np.sin(th*22+q[2]*200); return np.minimum(d,fl)
    part('hat',hb(wd),hlo(.03),hhi(.17),.0034,5000,lambda P,n:np.where(((P[:,0]>.045)&(P[:,2]>hz+.078))[:,None],hexc('#d8c0b0')[None],hexc('#2f1a24')[None]),CLOTH,['head'])
if g['hat']=='cap':
    def oc(q): d=ell(q,(0,-.010,.104),(.112,.125,.022)); d=su(d,np.maximum(ell(q,(0,-.014,.06),(.088,.108,.09)),np.maximum(.058-q[2],q[2]-.1)),.01); br=np.maximum(np.maximum(np.abs(q[2]-.056+np.clip(q[1]-.06,0,1)*.55+q[0]**2*2)-.003,np.sqrt((q[0]/.075)**2+((q[1]-.062)/.072)**2)*.08-.08),-(q[1]-.06)); return np.minimum(d,br)
    part('hat',hb(oc),hlo(.02),hhi(.15),.003,3600,lambda P,n:np.where(((np.abs(P[:,0])<.02)&(P[:,1]>.06)&(P[:,2]>hz+.066)&(P[:,2]<hz+.092))[:,None],hexc('#d0a850')[None],np.where((P[:,2]>hz+.088*hs)[:,None],hexc('#e8e6de')[None],hexc('#0e1322')[None])),WOOLC,['head'])
if g.get('glasses'):
    gy=.0925;gr=.0195
    def gl(q):
        x=ax(q); r=np.sqrt((x-eyx-.0012)**2+(q[2]-.0005)**2); yy=gy-.35*np.clip(x-.03,0,1)*(x>.03); d=np.sqrt((r-gr)**2+(q[1]-yy)**2)-.00125; d=np.minimum(d,cap([x,q[1],q[2]-.004+18*x*x],(0,gy+.001,.0),(.0122,gy,.0),.0012)); return np.minimum(d,cap([x,q[1],q[2]],(eyx+.0205,gy-.008,.004),(.079,-.004,.012),.0012))
    part('glasses',hb(gl),(-.09*hs,-.02*hs,hz-.03*hs),(.09*hs,.10*hs,hz+.03*hs),.0009,5200,solid('#b08a3c',.02),METAL,['head'])
if 'face' in A: parts=[q_ for q_ in parts if q_['name'] in('head','hair','hat','glasses','must','braid','ribbon','kerchief','collar','blouse')]
# ---------- uret
def mesh_part(pt):
    lo=np.array(pt['lo'],float);hi=np.array(pt['hi'],float);vx=pt['vx']; n=np.ceil((hi-lo)/vx).astype(int)+1
    ax_=[(lo[i]+vx*np.arange(n[i])).astype(F) for i in range(3)]; d=np.broadcast_to(pt['fn']([ax_[0][:,None,None],ax_[1][None,:,None],ax_[2][None,None,:]]),n).astype(F); d=np.clip(d,-vx*4,vx*4)
    gr=vdb.FloatGrid(vx*4); gr.copyFromArray(d); gr.transform=vdb.createLinearTransform(vx); P,T,Q=gr.convertToPolygons(0.0,0.0); P=np.asarray(P)+lo
    T=np.concatenate([np.asarray(T).reshape(-1,3),np.asarray(Q)[:,[0,1,2]],np.asarray(Q)[:,[0,2,3]]]) if len(Q) else np.asarray(T)
    me=bpy.data.meshes.new(pt['name']); me.from_pydata(P.tolist(),[],T.tolist()); me.update(); o=bpy.data.objects.new(pt['name'],me); bpy.context.collection.objects.link(o)
    if len(T)>pt['tris']:
        m=o.modifiers.new('d','DECIMATE'); ra=pt['tris']/len(T); m.ratio=ra
        if False: vg=o.vertex_groups.new(name='k'); k=pt['keep'](P); vg.add([int(i) for i in np.nonzero(~k)[0]],1.0,'REPLACE'); m.vertex_group='k'; m.vertex_group_factor=.6
        dg=bpy.context.evaluated_depsgraph_get(); m2=bpy.data.meshes.new_from_object(o.evaluated_get(dg))
    else: m2=me
    P=np.zeros(len(m2.vertices)*3,'f'); m2.vertices.foreach_get('co',P); P=P.reshape(-1,3).astype('f8'); m2.calc_loop_triangles(); T=np.zeros(len(m2.loop_triangles)*3,'i'); m2.loop_triangles.foreach_get('vertices',T); T=T.reshape(-1,3); bpy.data.objects.remove(o)
    f=lambda Q:np.broadcast_to(np.asarray(pt['fn']([Q[:,0],Q[:,1],Q[:,2]]),'f8'),(len(Q),)); e=vx*.6; 
    def grad(P): return np.stack([f(P+np.eye(3)[i]*e)-f(P-np.eye(3)[i]*e) for i in range(3)],1)/(2*e)
    for _ in range(2):
        G=grad(P); L=np.maximum((G**2).sum(1),.25); st=np.clip(f(P)/L,-vx*.7,vx*.7); P=P-G*st[:,None]
    G=grad(P); nr=G/np.maximum(np.linalg.norm(G,axis=1,keepdims=True),1e-6)
    fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]]); 
    if (np.einsum('ij,ij->i',fn,nr[T[:,0]])).sum()<0: T=T[:,::-1]; fn=-fn
    vn=np.zeros_like(P); 
    for i in range(3): np.add.at(vn,T[:,i],fn)
    vn/=np.maximum(np.linalg.norm(vn,axis=1,keepdims=True),1e-12); bad=np.einsum('ij,ij->i',vn,nr)<.35; nr[bad]=vn[bad]
    return P,nr,T
RAD=dict(hips=.095,spine=.085,chest=.115,neck=.045,clavL=.045,clavR=.045,uarmL=.042,uarmR=.042,thighL=.065,thighR=.065,shinL=.045,shinR=.045)
seg=[(np.array(b_[2],float),np.array(b_[3],float)) for b_ in BONES]
def weights(P,bones,name):
    ids=[BI[b_] for b_ in bones]; D=[]
    if name in('skirt','coatskirt'):
        z0=P[:,2].max(); t=np.clip((z0-P[:,2])/(z0-.1),0,1); sd=sst(-.13,.13,P[:,0]); low=sst(kn+.12*S,kn-.22*S,P[:,2])*.65; w=np.zeros((len(P),len(ids)),'f'); th=np.clip(t*2.4,0,1)*.80
        ix={b_:i for i,b_ in enumerate(bones)}; w[:,ix['hips']]=1-th; w[:,ix['thighR']]=th*sd*(1-low); w[:,ix['thighL']]=th*(1-sd)*(1-low); w[:,ix['shinR']]=th*sd*low; w[:,ix['shinL']]=th*(1-sd)*low
    else:
        for i in ids:
            a,b_=seg[i]; ab=b_-a; t=np.clip(((P-a)@ab)/(ab@ab+1e-12),0,1); d=np.linalg.norm(P-a-ab*t[:,None],axis=1); 
            nm=BONES[i][0]
            if nm[-1] in 'LR' and nm not in('L','R') and nm[:-1] in('clav','uarm','farm','hand','fing','thigh','shin','foot','toe'):
                s=1 if nm[-1]=='R' else -1; d=d+np.clip(-s*P[:,0],0,1)*(6 if nm[:-1] not in('clav',) else 2)
                if nm[:-1]=='clav': d=d*1.35
            D.append(np.maximum(d-(RAD.get(nm,.0)*S if name in('coat','shirt','vest','lapel','blouse','trous','strap','stole') else 0),.012*S if name in('coat','shirt','vest','lapel','blouse','trous','strap','stole') else .004))
        D=np.stack(D,1); p=3.2 if name in('coat','shirt','vest','lapel','blouse','trous','strap','stole') else 5; w=(1/D**p); 
        if name=='head': w=np.zeros((len(P),2),'f'); t=sst(J['head']-.075*hs,J['head']-.005,P[:,2]+P[:,1]*-.35); w[:,1]=t; w[:,0]=1-t
        if name=='braid': t=sst(hz-.05,hz-.20,P[:,2]); w=np.stack([1-t,0*t,t],1)
    w/=w.sum(1,keepdims=True); k=min(4,w.shape[1]); o=np.argsort(-w,1)[:,:k]; ww=np.take_along_axis(w,o,1); ww/=ww.sum(1,keepdims=True); I=np.array(ids)[o]
    if k<4: I=np.pad(I,((0,0),(0,4-k))); ww=np.pad(ww,((0,0),(0,4-k)))
    return I,ww
AP,AN,AC,AK,AI,AW,AT=[],[],[],[],[],[],[]; M={'blink':[],'open':[],'smile':[]}; off=0
for pt in parts:
    P,nr,T=mesh_part(pt); C=np.clip(np.broadcast_to(pt['color'](P,nr),P.shape),0,1); I,W=weights(P,pt['bones'],pt['name']); mb=np.zeros_like(P);mo=np.zeros_like(P);ms=np.zeros_like(P)
    if pt['name']=='head':
        q=np.stack(H(P.T),1); x=np.abs(q[:,0]); sg=np.sign(q[:,0])
        dx=x-eyx; dz=q[:,2]-eyz; ed=np.sqrt(dx**2+dz**2+(q[:,1]-eyy)**2); al=almond(q.T); reg=(q[:,1]>eyy-.001)&(ed<ER+.0075)&(np.abs(dx)<.0165)
        xx=(dx-.0004)/g['eyes']; R1,R2,h=.0181,.0240,.0140; zt=(np.sqrt(np.maximum(R1**2-xx**2,0))-(R1**2-h**2)**.5)*g['eyes']+.0008+dx*.10; zt=np.maximum(zt,.0002); HH_=.0128
        up=reg&(dz>zt-.0022)&(dz<HH_); t=np.clip((dz-zt)/(HH_-zt),0,1); nz=-.0012+t*(HH_+.0012); rr=np.maximum(ed,ER+.0014); ny=eyy+np.sqrt(np.maximum(rr**2-dx**2-nz**2,1e-7)); fl=1-sst(.6,1,t); mb[up,2]=(nz-dz)[up]; mb[up,1]=((ny-q[:,1])*fl)[up]
        jw_=sst(-.0642+.0004,-.0642-.0012,q[:,2]+.0012*np.clip(x/.0225,0,1))*sst(.062,.030,x)*sst(-.01,.045,q[:,1])*sst(-.155,-.115,q[:,2]); an_=-.17*jw_; c,s=np.cos(an_),np.sin(an_); py,pz=q[:,1]-.0,q[:,2]+.03; mo[:,1]=py*c-pz*s-py; mo[:,2]=py*s+pz*c-pz; ul=np.exp(-((q[:,2]+.058)/.005)**2)*sst(.024,.01,x)*(q[:,1]>.07); mo[:,2]+=.0011*ul
        co=np.exp(-((x-.0225)**2+(q[:,2]+.063)**2)/.00013)*(q[:,1]>.03); ms[:,0]=sg*co*.0048; ms[:,2]=co*.0050; ms[:,1]=-co*.0025; ck=np.exp(-((x-.040)**2+(q[:,2]+.026)**2)/.00030)*(q[:,1]>.03); ms[:,2]+=ck*.0032; ms[:,1]+=ck*.0022; ll=up*0+(reg&(dz<-.002)); ms[:,2]+=ll*.0010
        mb*=hs;mo*=hs;ms*=hs
    AP.append(P);AN.append(nr);AC.append(C);AK.append(np.full(len(P),pt['cls'],'u1'));AI.append(I);AW.append(W);AT.append(T+off);M['blink'].append(mb);M['open'].append(mo);M['smile'].append(ms); off+=len(P); print(pt['name'],len(P),len(T),flush=True)
# gozler
ec=hexc(g['eye'])
for s in(1,-1):
    n,m=(56,64) if g['lod']==1 else (24,28); V=[];C=[]
    for i in range(n+1):
        a=pi*(i/n)**1.35*.60
        for j in range(m):
            q=2*pi*j/m; d=np.array([sin(a)*cos(q),cos(a),sin(a)*sin(q)]); V.append(d); r=a/.50
            if r<.40: c=np.array([.008]*3)
            elif r<1: f=.65+.35*sin(q*23+3*sin(q*7))*(.5+.5*r); c=ec*(f*(1.5-.5*r)) if r<.88 else ec*.22
            else: c=np.array([.86,.83,.80])*(1-.25*max(0,(a-.6)))
            C.append(c)
    V=np.array(V); T=[[i*m+j,i*m+(j+1)%m,(i+1)*m+(j+1)%m] for i in range(n) for j in range(m)]+[[i*m+j,(i+1)*m+(j+1)%m,(i+1)*m+j] for i in range(n) for j in range(m)]; T=np.array(T); fn=np.cross(V[T[-1][1]]-V[T[-1][0]],V[T[-1][2]]-V[T[-1][0]]); T=T if fn@V[T[-1][0]]>0 else T[:,::-1]
    P=V*ER*hs+np.array([s*eyx*hs,eyy*hs,hz+eyz*hs]); AP.append(P);AN.append(V.copy());AC.append(np.clip(np.array(C),0,1));AK.append(np.full(len(P),EYE,'u1')); AI.append(np.tile([BI['head'],0,0,0],(len(P),1)));AW.append(np.tile([1.,0,0,0],(len(P),1)));AT.append(T+off); off+=len(P)
    for k in M: M[k].append(np.zeros_like(P))
P,Nn,C,K,I,W,T=[np.concatenate(a) for a in(AP,AN,AC,AK,AI,AW,AT)]
# ortam kapanmasi (AO): tum parcalarin SDF'i
ao=np.ones(len(P))
for r in(.012,.035,.08):
    Q=P+Nn*r; d=np.full(len(P),9.)
    for pt in parts:
        lo=np.array(pt['lo'])-r;hi=np.array(pt['hi'])+r; m=((Q>lo)&(Q<hi)).all(1)
        if m.any(): q=Q[m]; d[m]=np.minimum(d[m],np.broadcast_to(np.asarray(pt['fn']([q[:,0],q[:,1],q[:,2]]),'f8'),(len(q),)))
    ao*=1-.42*np.clip(1-d/r,0,1)
ao[K==EYE]=np.maximum(ao[K==EYE],.0)*.55+.42
to3=lambda a:np.stack([a[:,0],a[:,2],-a[:,1]],1)
print(WHO,'VERT',len(P),'TRI',len(T),'bones',len(BONES))
if 'preview' in A:
    me=bpy.data.meshes.new('ch'); me.from_pydata(P.tolist(),[],T.tolist()); ca=me.color_attributes.new('C','FLOAT_COLOR','POINT'); lin=np.where(C<=.04045,C/12.92,((C+.055)/1.055)**2.4); ca.data.foreach_set('color',np.concatenate([lin*ao[:,None],np.ones((len(P),1))],1).astype('f').ravel()); me.normals_split_custom_set_from_vertices(Nn.tolist()); o=bpy.data.objects.new('ch',me); bpy.context.collection.objects.link(o)
    m=bpy.data.materials.new('m'); m.use_nodes=True; nt=m.node_tree; p=next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'); a=nt.nodes.new('ShaderNodeVertexColor'); a.layer_name='C'; nt.links.new(a.outputs[0],p.inputs['Base Color']); p.inputs['Roughness'].default_value=.55; me.materials.append(m); world((.5,.6,.8),.35)
    for loc,e,c in(((1.6,2.2,2.6),90,(1,.85,.7)),((-2,1.2,2.0),40,(.6,.75,1)),((0,-2.2,2.6),70,(.8,.9,1))): l=bpy.data.lights.new('l','AREA'); l.energy=e;l.color=c;l.size=1; lo=bpy.data.objects.new('l',l); lo.location=loc; from mathutils import Vector; lo.rotation_euler=(Vector((0,0,1.3*S))-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.collection.objects.link(lo)
    z=hz; FC=[((.10,.72,z+.01),(0,0,z-.03),30),((-.50,.50,z+.02),(0,0,z-.03),30),((.72,.05,z+.02),(0,0,z-.03),30),((-.3,-.65,z+.1),(0,0,z-.03),30)]; shot('ch_'+WHO,FC if 'face' in A else [((.10,.62,z+.01),(0,0,z-.025),30),((-.42,.46,z+.02),(0,0,z-.03),30),((.9,3.6,g['h']*.62),(0,0,g['h']*.51),32),((-1.6,-3.2,g['h']*.65),(0,0,g['h']*.51),32)],20,(760,760),0)
else:
    q=lambda a,s:np.clip(np.round(a*s),-32767,32767).astype('i2'); hd=np.nonzero((np.abs(M_:=np.concatenate([np.concatenate(M['blink']),np.concatenate(M['open']),np.concatenate(M['smile'])],1)).max(1)>1e-6))[0]
    head=dict(name=WHO,height=g['h'],eye=[hz,eyx*hs,eyy*hs],bones=[dict(n=b_[0],p=b_[1],h=[b_[2][0],b_[2][2],-b_[2][1]],t=[b_[3][0],b_[3][2],-b_[3][1]]) for b_ in BONES],morphs=['blink','open','smile'])
    wq=np.round(W*255).astype(int); wq[:,0]+=255-wq.sum(1)
    write_pack(os.path.join(ASSET,'ch_'+WHO+'.pack'),head,dict(p=to3(P).astype('f'),n=np.round(to3(Nn)*127).astype('i1'),c=np.concatenate([(C*255+.5).astype('u1'),K[:,None]],1),ao=(np.clip(ao,0,1)*255).astype('u1'),si=I.astype('u1'),sw=np.clip(wq,0,255).astype('u1'),i=T.astype('u4').ravel(),mi=hd.astype('u4'),mb=q(to3(np.concatenate(M['blink'])[hd]),1e5),mo=q(to3(np.concatenate(M['open'])[hd]),1e5),ms=q(to3(np.concatenate(M['smile'])[hd]),1e5)))
