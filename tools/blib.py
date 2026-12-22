"""Son Sinyal - Blender insa kutuphanesi: geometri, isik pisirme, ozel paket formati.
Koordinat: X sancak, Y pruva, Z yukari (metre). Oyuna (x, z, -y) olarak aktarilir."""
import bpy, numpy as np, math, json, os, sys, struct, random, time
from math import sin,cos,pi,radians,sqrt,atan2
ROOT=os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')); ASSET=os.path.join(ROOT,'public','assets')
MATS=json.load(open(os.path.join(ASSET,'materials.json'),encoding='utf8')); MN=list(MATS)
SCR=os.environ.get('SCR',os.path.join(ROOT,'assets'))
def rotz(a): c,s=cos(a),sin(a); return np.array([[c,-s,0,0],[s,c,0,0],[0,0,1,0],[0,0,0,1.]])
def rotx(a): c,s=cos(a),sin(a); return np.array([[1,0,0,0],[0,c,-s,0],[0,s,c,0],[0,0,0,1.]])
def roty(a): c,s=cos(a),sin(a); return np.array([[c,0,s,0],[0,1,0,0],[-s,0,c,0],[0,0,0,1.]])
def tr(x,y,z=0): m=np.eye(4); m[:3,3]=(x,y,z); return m
def sc(x,y,z): return np.diag([x,y,z,1.])

class Build:
    def __init__(s):
        s.v=[];s.nv=0;s.f=[];s.mat=[];s.uv=[];s.vc=[];s.sm=[];s.M=[np.eye(4)];s.small=False;s.rot=False
        s.boxes=[];s.ramps=[];s.lamps=[];s.marks={}
    def push(s,m): s.M.append(s.M[-1]@m)
    def pop(s): s.M.pop()
    def add(s,vs,fs,mat,uvs=None,smooth=False):
        vs=np.asarray(vs,float); m=s.M[-1]; w=vs@m[:3,:3].T+m[:3,3]; flip=np.linalg.det(m[:3,:3])<0
        t=MATS[mat].get('tile',1); mi=MN.index(mat)
        for k,f in enumerate(fs):
            f=list(f); 
            if uvs is not None: u=[(a/t,b/t) for a,b in uvs[k]]
            else:
                p=vs[f]; n=np.zeros(3)
                for i in range(len(f)): n+=np.cross(p[i],p[(i+1)%len(f)])
                ax=int(np.argmax(np.abs(n)*(1,1,1.001)))
                a,b=((1,2),(0,2),(1,0))[ax]
                if s.rot: a,b=b,a
                u=[(q[a]/t,q[b]/t) for q in p]
            if flip: f.reverse();u.reverse()
            s.f.append([i+s.nv for i in f]);s.uv.append(u);s.mat.append(mi);s.vc.append(s.small);s.sm.append(smooth)
        s.v.append(w);s.nv+=len(w)
    # --- temel sekiller
    def box(s,mat,a,b,bev=0,col=False,skip=''):
        x0,y0,z0=(min(p,q) for p,q in zip(a,b)); x1,y1,z1=(max(p,q) for p,q in zip(a,b))
        if bev<=0:
            v=[(x0,y0,z0),(x1,y0,z0),(x1,y1,z0),(x0,y1,z0),(x0,y0,z1),(x1,y0,z1),(x1,y1,z1),(x0,y1,z1)]
            F={'b':(0,3,2,1),'t':(4,5,6,7),'s':(0,1,5,4),'n':(2,3,7,6),'e':(1,2,6,5),'w':(3,0,4,7)}
            s.add(v,[f for k,f in F.items() if k not in skip],mat)
        else:
            c=min(bev,(x1-x0)*.49,(y1-y0)*.49,(z1-z0)*.49); v=[];ix={}
            for i,x in enumerate((x0,x1)):
                for j,y in enumerate((y0,y1)):
                    for k,z in enumerate((z0,z1)):
                        sx,sy,sz=(1-2*i),(1-2*j),(1-2*k)
                        for ax,p in enumerate(((x,y+sy*c,z+sz*c),(x+sx*c,y,z+sz*c),(x+sx*c,y+sy*c,z))): ix[i,j,k,ax]=len(v);v.append(p)
            I=lambda i,j,k,a:ix[i,j,k,a]; F=[]
            def q(f,n):
                p=np.array([v[i] for i in f]); nn=np.cross(p[1]-p[0],p[2]-p[0]); F.append(f if np.dot(nn,n)>0 else f[::-1])
            for i in(0,1): q([I(i,0,0,0),I(i,1,0,0),I(i,1,1,0),I(i,0,1,0)],(2*i-1,0,0)); q([I(0,i,0,1),I(1,i,0,1),I(1,i,1,1),I(0,i,1,1)],(0,2*i-1,0)); q([I(0,0,i,2),I(1,0,i,2),I(1,1,i,2),I(0,1,i,2)],(0,0,2*i-1))
            for i in(0,1):
                for j in(0,1):
                    q([I(i,j,0,0),I(i,j,1,0),I(i,j,1,1),I(i,j,0,1)],(2*i-1,2*j-1,0)); q([I(i,0,j,0),I(i,1,j,0),I(i,1,j,2),I(i,0,j,2)],(2*i-1,0,2*j-1)); q([I(0,i,j,1),I(1,i,j,1),I(1,i,j,2),I(0,i,j,2)],(0,2*i-1,2*j-1))
                    for k in(0,1): q([I(i,j,k,0),I(i,j,k,1),I(i,j,k,2)],(2*i-1,2*j-1,2*k-1))
            s.add(v,F,mat)
        if col: s.col((x0,y0,z0),(x1,y1,z1))
    def col(s,a,b):
        m=s.M[-1]; c=np.array([[x,y,z] for x in(a[0],b[0]) for y in(a[1],b[1]) for z in(a[2],b[2])],float)@m[:3,:3].T+m[:3,3]; lo=c.min(0);hi=c.max(0)
        s.boxes.append([round(float(q),3) for q in(lo[0],lo[2],-hi[1],hi[0],hi[2],-lo[1])])
    def ramp(s,x0,y0,x1,y1,za,zb,axis):
        """axis 'y': z y0'da za, y1'de zb ; axis 'x' benzer (dunya koordinati)"""
        s.ramps.append([x0,-y1,x1,-y0,za,zb,0 if axis=='x' else 1])
    def lathe(s,mat,prof,n=20,smooth=True,sx=1,sy=1,a0=0,a1=2*pi):
        full=abs(a1-a0-2*pi)<1e-6; m=n if full else n+1; v=[];F=[];U=[]
        L=[0]
        for i in range(1,len(prof)): L.append(L[-1]+math.dist(prof[i],prof[i-1]))
        R=max(p[0] for p in prof)
        for r,z in prof:
            for j in range(m): a=a0+(a1-a0)*j/n; v.append((r*cos(a)*sx,r*sin(a)*sy,z))
        for i in range(len(prof)-1):
            for j in range(n):
                j1=(j+1)%m; F.append((i*m+j,i*m+j1,(i+1)*m+j1,(i+1)*m+j)); ua=(a1-a0)*R*j/n; ub=(a1-a0)*R*(j+1)/n; U.append([(ua,L[i]),(ub,L[i]),(ub,L[i+1]),(ua,L[i+1])])
        s.add(v,F,mat,U,smooth)
    def cyl(s,mat,c,r,h,n=16,r2=None,caps=True,smooth=True):
        s.push(tr(*c)); r2=r if r2 is None else r2; s.lathe(mat,[(r,0),(r2,h)],n,smooth)
        if caps:
            for z,rr,o in((0,r,-1),(h,r2,1)):
                if rr>1e-4: s.add([(rr*cos(2*pi*i/n),rr*sin(2*pi*i/n),z) for i in range(n)],[tuple(range(n))[::o]],mat)
        s.pop()
    def tube(s,mat,pts,r,n=8,caps=False,closed=False):
        P=[np.array(p,float) for p in pts]; N=len(P); v=[];F=[];U=[]; up=np.array([0,0,1.]); prev=None; L=0;Ls=[]
        for i in range(N):
            a=P[(i-1)%N] if (i>0 or closed) else P[i]; b=P[(i+1)%N] if (i<N-1 or closed) else P[i]; t=b-a; t/=np.linalg.norm(t)+1e-12
            if prev is None: e=np.cross(t,up); e=np.cross(t,(1,0,0)) if np.linalg.norm(e)<1e-3 else e
            else: e=prev-t*np.dot(prev,t)
            e/=np.linalg.norm(e)+1e-12; prev=e; g=np.cross(e,t); rr=r[i] if hasattr(r,'__len__') else r
            if i: L+=np.linalg.norm(P[i]-P[i-1])
            Ls.append(L)
            for j in range(n): q=2*pi*j/n; v.append(P[i]+rr*(cos(q)*e+sin(q)*g))
        for i in range(N if closed else N-1):
            k=(i+1)%N
            for j in range(n):
                l=(j+1)%n; F.append((i*n+j,k*n+j,k*n+l,i*n+l)); rr=(r[i] if hasattr(r,'__len__') else r)*2*pi/n; lb=Ls[k] if k else Ls[i]+.1; U.append([(Ls[i],j*rr),(lb,j*rr),(lb,(j+1)*rr),(Ls[i],(j+1)*rr)])
        # yon duzelt
        a,b,c=np.array(v[F[0][0]]),np.array(v[F[0][1]]),np.array(v[F[0][2]])
        if np.dot(np.cross(b-a,c-a),(a+c)/2-(P[0]+P[1])/2)<0: F=[f[::-1] for f in F];U=[u[::-1] for u in U]
        s.add(v,F,mat,U,True)
        if caps:
            for i,q in((0,1),(N-1,-1)):
                f=[i*n+j for j in range(n)]; p=np.array(v)[f]; d=P[i]-P[i+q]; nn=np.cross(p[1]-p[0],p[2]-p[0]); s.add(p,[tuple(range(n)) if np.dot(nn,d)>0 else tuple(range(n))[::-1]],mat)
    def sphere(s,mat,c,r,n=12,sz=1):
        s.push(tr(*c)@sc(1,1,sz)); s.lathe(mat,[(max(1e-4,r*sin(pi*i/(n//2+2))),-r*cos(pi*i/(n//2+2))) for i in range(n//2+3)],n); s.pop()
    def prism(s,mat,poly,z0,z1,top=None):
        """xy cokgeni (ccw) z yonunde cek"""
        n=len(poly); v=[(x,y,z0) for x,y in poly]+[(x,y,z1) for x,y in poly]
        s.add(v,[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)],mat); s.add(v,[tuple(range(n,2*n))],top or mat); s.add(v,[tuple(range(n))[::-1]],mat)
    def grid(s,mat,P,uv=None,smooth=True,flip=False,closed=False):
        """P[i][j] nokta izgarasi"""
        P=np.asarray(P,float); a,b=P.shape[:2]; F=[];U=[] if uv is not None else None
        for i in range(a-1):
            for j in range(b if closed else b-1):
                l=(j+1)%b; f=[(i,j),(i+1,j),(i+1,l),(i,l)]
                if flip: f=f[::-1]
                F.append([p*b+q for p,q in f]); 
                if uv is not None: U.append([tuple(uv[p][q]) for p,q in f])
        s.add(P.reshape(-1,3),F,mat,U,smooth)
    def lamp(s,p,color=(1,.72,.42),power=40,r=.08,grp=1,rng=9):
        m=s.M[-1]; w=np.array(p,float)@m[:3,:3].T+m[:3,3]; s.lamps.append(dict(p=[float(q) for q in w],c=color,w=power,r=r,g=grp,d=rng))
    def mark(s,name,p,yaw=0): s.marks[name]=[p[0],p[2],-p[1],yaw]

# ---------- sahneye cevir
def to_objects(b,lmsets):
    """lmsets(centroid)->set adi. Her set icin LM ve VC nesnesi"""
    V=np.concatenate(b.v); out=[]
    fc=np.array([V[f].mean(0) for f in b.f]); sets=np.array([lmsets(c) for c in fc]); vc=np.array(b.vc)
    for S in sorted(set(sets)):
        for small in(False,True):
            ids=np.nonzero((sets==S)&(vc==small))[0]
            if not len(ids): continue
            used=np.unique(np.concatenate([b.f[i] for i in ids])); re=np.full(len(V),-1); re[used]=np.arange(len(used))
            me=bpy.data.meshes.new(S); lens=np.array([len(b.f[i]) for i in ids]); loops=re[np.concatenate([b.f[i] for i in ids])]
            me.vertices.add(len(used)); me.vertices.foreach_set('co',V[used].astype('f').ravel()); me.loops.add(len(loops)); me.loops.foreach_set('vertex_index',loops.astype('i')); me.polygons.add(len(ids))
            me.polygons.foreach_set('loop_start',np.concatenate([[0],np.cumsum(lens)[:-1]]).astype('i')); 
            for n in MN: me.materials.append(blmat(n))
            me.polygons.foreach_set('material_index',np.array(b.mat)[ids].astype('i')); me.update(calc_edges=True)
            u=me.uv_layers.new(name='UV0'); u.data.foreach_set('uv',np.concatenate([np.array(b.uv[i]) for i in ids]).astype('f').ravel())
            me.polygons.foreach_set('use_smooth',np.ones(len(ids),bool)); me.set_sharp_from_angle(angle=radians(38)); me.validate()
            o=bpy.data.objects.new(f'{S}_{"vc" if small else "lm"}',me); bpy.context.collection.objects.link(o); o['set']=S;o['small']=small; out.append(o)
    return out
_m={}
def srgb(h): c=[int(h[i:i+2],16)/255 for i in(1,3,5)]; return [(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4) for x in c]+[1]
def blmat(n):
    if n in _m: return _m[n]
    d=MATS[n]; m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; p=nt.nodes.get('Principled BSDF') or next(x for x in nt.nodes if x.type=='BSDF_PRINCIPLED'); c=srgb(d.get('color','#ffffff'))
    if 'emissive' in d:
        p.inputs['Emission Color'].default_value=srgb(d['emissive']); p.inputs['Emission Strength'].default_value=d['power']; p.inputs['Base Color'].default_value=(.02,.02,.02,1)
    elif 'tex' in d:
        def im(s,cs):
            f=os.path.join(ASSET,'tex',f"{d['tex']}_{s}.webp"); i=bpy.data.images.load(f,check_existing=True); i.colorspace_settings.name=cs; t=nt.nodes.new('ShaderNodeTexImage'); t.image=i; uv=nt.nodes.new('ShaderNodeUVMap'); uv.uv_map='UV0'; nt.links.new(uv.outputs[0],t.inputs[0]); return t
        a=im('a','sRGB'); mx=nt.nodes.new('ShaderNodeVectorMath'); mx.operation='MULTIPLY'; mx.inputs[1].default_value=c[:3]; nt.links.new(a.outputs[0],mx.inputs[0]); nt.links.new(mx.outputs[0],p.inputs['Base Color'])
        r=im('r','Non-Color'); sp=nt.nodes.new('ShaderNodeSeparateColor'); nt.links.new(r.outputs[0],sp.inputs[0]); nt.links.new(sp.outputs[1],p.inputs['Roughness']); nt.links.new(sp.outputs[2],p.inputs['Metallic'])
        nn=im('n','Non-Color'); nm=nt.nodes.new('ShaderNodeNormalMap'); nm.uv_map='UV0'; nt.links.new(nn.outputs[0],nm.inputs[1]); nt.links.new(nm.outputs[0],p.inputs['Normal'])
    else: p.inputs['Base Color'].default_value=c; p.inputs['Roughness'].default_value=d.get('roughc',.5)
    _m[n]=m; return m
def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene; s.render.engine='CYCLES'
    pr=bpy.context.preferences.addons['cycles'].preferences; pr.compute_device_type='OPTIX'; pr.get_devices()
    for d in pr.devices: d.use=d.type=='OPTIX'
    s.cycles.device='GPU'; s.view_settings.view_transform='AgX'
    w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; return s
def world(c,st):
    bg=next(x for x in bpy.context.scene.world.node_tree.nodes if x.type=='BACKGROUND'); bg.inputs[0].default_value=(*c,1); bg.inputs[1].default_value=st
def make_lamps(b,grps=None):
    L=[]
    for q in b.lamps:
        if grps and q['g'] not in grps: continue
        l=bpy.data.lights.new('l','POINT'); l.color=q['c'];l.energy=q['w'];l.shadow_soft_size=q['r']; o=bpy.data.objects.new('l',l); o.location=q['p']; bpy.context.collection.objects.link(o); L.append(o)
    return L
def shot(name,cams,samples=32,res=(960,540),exposure=0):
    s=bpy.context.scene; s.cycles.samples=samples; s.cycles.use_denoising=True; s.render.resolution_x,s.render.resolution_y=res; s.view_settings.exposure=exposure
    from mathutils import Vector
    for i,(p,t,f) in enumerate(cams):
        c=bpy.data.cameras.new('c'); c.lens_unit='FOV'; c.angle=radians(f); c.clip_end=2000; o=bpy.data.objects.new('c',c); s.collection.objects.link(o); o.location=p; o.rotation_euler=(Vector(t)-Vector(p)).to_track_quat('-Z','Y').to_euler(); s.camera=o
        s.render.filepath=os.path.join(SCR,f'{name}_{i}.png'); bpy.ops.render.render(write_still=True); print('SHOT',s.render.filepath,flush=True)

# ---------- paket yaz: [u32 json uzunlugu][json][ikili]
def write_pack(path,head,arrs):
    off=0; bl=[]; head['arrays']={}
    for k,a in arrs.items():
        a=np.ascontiguousarray(a); pad=(-off)%8; bl.append(b'\0'*pad); off+=pad; head['arrays'][k]=[a.dtype.str[1:],off,int(a.size)]; d=a.tobytes(); bl.append(d); off+=len(d)
    j=json.dumps(head,separators=(',',':')).encode(); j+=b' '*((-len(j)-4)%8)
    os.makedirs(os.path.dirname(path),exist_ok=True); open(path,'wb').write(struct.pack('<I',len(j))+j+b''.join(bl)); print('PACK',path,round(os.path.getsize(path)/1e6,2),'MB',flush=True)
def mesh_arrays(o,cols=None):
    me=o.data; me.calc_loop_triangles(); nt=len(me.loop_triangles); tl=np.zeros(nt*3,'i'); me.loop_triangles.foreach_get('loops',tl); tm=np.zeros(nt,'i'); me.loop_triangles.foreach_get('material_index',tm)
    nl=len(me.loops); lv=np.zeros(nl,'i'); me.loops.foreach_get('vertex_index',lv); co=np.zeros(len(me.vertices)*3,'f'); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)[lv]
    nr=np.zeros(nl*3,'f'); me.corner_normals.foreach_get('vector',nr); nr=nr.reshape(-1,3); uv=np.zeros(nl*2,'f'); me.uv_layers['UV0'].data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
    P=np.stack([co[:,0],co[:,2],-co[:,1]],1); Nn=np.clip(np.round(np.stack([nr[:,0],nr[:,2],-nr[:,1]],1)*127),-127,127).astype('i1')
    ex=[]
    if 'UV1' in me.uv_layers: u1=np.zeros(nl*2,'f'); me.uv_layers['UV1'].data.foreach_get('uv',u1); ex.append(np.clip(u1.reshape(-1,2)*65535,0,65535).astype('u2'))
    if cols is not None: ex+=cols
    key=np.concatenate([np.round(P*2000).astype('i8'),Nn.astype('i8'),np.round(uv*4096).astype('i8')]+[e.astype('i8') for e in ex],1)
    key=np.ascontiguousarray(key); vw=key.view([('',key.dtype)]*key.shape[1]).ravel(); _,fi,inv=np.unique(vw,return_index=True,return_inverse=True); inv=inv.ravel()
    return P[fi],Nn[fi],uv[fi],[e[fi] for e in ex],inv[tl].reshape(-1,3),tm

def denoise_save(arr,path,size,quality=92):
    """arr float HxWx3 (kapsanan) -> OIDN -> sqrt kodlu webp; aralik doner"""
    import OpenImageIO as oiio
    s=bpy.data.scenes.new('dn'); s.render.resolution_x=s.render.resolution_y=size; s.render.resolution_percentage=100
    im=bpy.data.images.new('dnsrc',size,size,float_buffer=True,alpha=False); im.colorspace_settings.name='Non-Color'; a4=np.ones((size,size,4),'f'); a4[...,:3]=arr; im.pixels.foreach_set(a4.ravel()); im.update()
    p0=path+'.src.exr'; im.filepath_raw=p0; im.file_format='OPEN_EXR'; im.save()
    res=None
    try:
        ng=bpy.data.node_groups.new('cmp','CompositorNodeTree'); s.compositing_node_group=ng; ng.interface.new_socket('Image',in_out='OUTPUT',socket_type='NodeSocketColor')
        i=ng.nodes.new('CompositorNodeImage'); i.image=bpy.data.images.load(p0); i.image.colorspace_settings.name='Non-Color'; d=ng.nodes.new('CompositorNodeDenoise'); go=ng.nodes.new('NodeGroupOutput'); ng.links.new(i.outputs[0],d.inputs[0]); ng.links.new(d.outputs[0],go.inputs[0])
        s.view_settings.view_transform='Raw'; s.render.image_settings.file_format='OPEN_EXR'; s.render.image_settings.color_depth='32'; s.render.filepath=path+'.dn.exr'; s.render.use_compositing=True
        c=bpy.data.cameras.new('dc'); co=bpy.data.objects.new('dc',c); s.collection.objects.link(co); s.camera=co; s.render.engine='BLENDER_EEVEE'
        bpy.ops.render.render(write_still=True,scene=s.name); r=oiio.ImageInput.open(path+'.dn.exr'); res=np.array(r.read_image('float'))[...,:3]; r.close(); res=res[::-1] ; 
        if res.shape[0]!=size or not np.isfinite(res).all() or res.max()<=0: res=None
    except Exception as e: print('DENOISE FAIL',e)
    if res is None: print('denoise atlandi'); res=arr
    for p in(p0,path+'.dn.exr'):
        if os.path.exists(p): os.remove(p)
    bpy.data.scenes.remove(s)
    rng=float(np.percentile(res.max(-1),99.85))+1e-6; e=np.sqrt(np.clip(res/rng,0,1)); out=(e[::-1]*255+.5).astype('u1')
    o=oiio.ImageOutput.create(path); sp=oiio.ImageSpec(size,size,3,'uint8'); sp.attribute('Compression',f'webp:{quality}'); o.open(path,sp); o.write_image(np.ascontiguousarray(out)); o.close(); print('LM',path,'range',round(rng,3),flush=True); return rng

def bake_all(name,b,objs,layers,size=2048,samples=128,extra=None):
    """layers: [(ad, isik gruplari, (dunya rengi, guc))]"""
    t0=time.time(); sc=bpy.context.scene; vl=bpy.context.view_layer; sc.cycles.samples=samples; sc.cycles.use_denoising=False; sc.cycles.max_bounces=6; sc.render.bake.margin=6; sc.cycles.sample_clamp_indirect=8
    lampmats=[(m,n) for n,m in _m.items() if 'emissive' in MATS[n]]
    lm={}
    for o in objs:
        if o['small']:
            for k in layers: o.data.color_attributes.new(k[0],'FLOAT_COLOR','CORNER')
        else:
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); vl.objects.active=o; u=o.data.uv_layers.new(name='UV1'); o.data.uv_layers.active=u
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=radians(60),island_margin=0.0008,scale_to_bounds=False,correct_aspect=False); bpy.ops.object.mode_set(mode='OBJECT')
            print('UV',o.name,len(o.data.polygons),round(time.time()-t0),'s',flush=True)
    ranges={}
    for ln,grps,wd in layers:
        L=make_lamps(b,grps); world(*wd)
        for m,n in lampmats:
            p=next(x for x in m.node_tree.nodes if x.type=='BSDF_PRINCIPLED'); p.inputs['Emission Strength'].default_value=0
        for o in objs:
            bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); vl.objects.active=o
            if o['small']:
                o.data.color_attributes.active_color=o.data.color_attributes[ln]; sc.render.bake.target='VERTEX_COLORS'
            else:
                img=bpy.data.images.new(f'{o.name}_{ln}',size,size,float_buffer=True); img.colorspace_settings.name='Non-Color'; sc.render.bake.target='IMAGE_TEXTURES'; o.data.uv_layers.active=o.data.uv_layers['UV1']
                for m in _m.values():
                    t=m.node_tree.nodes.get('BK') or m.node_tree.nodes.new('ShaderNodeTexImage'); t.name='BK'; t.image=img; m.node_tree.nodes.active=t
            bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'})
            if not o['small']:
                a=np.zeros(size*size*4,'f'); img.pixels.foreach_get(a); lm[o.name,ln]=a.reshape(size,size,4)[...,:3]; 
            print('BAKE',o.name,ln,round(time.time()-t0),'s',flush=True)
        for l in L: bpy.data.objects.remove(l)
    head=dict(name=name,layers=[l[0] for l in layers],meshes=[],boxes=b.boxes,ramps=b.ramps,marks=b.marks,lamps=[dict(p=[q['p'][0],q['p'][2],-q['p'][1]],c=q['c'],w=q['w'],g=q['g'],d=q['d']) for q in b.lamps if q['g']!=9],mats=MN,lm={}); head.update(extra or {}); arrs={}
    for o in objs:
        S=o['set']; cols=None; rg={}
        if o['small']:
            cols=[]
            for ln,_,_ in layers:
                c=np.zeros(len(o.data.loops)*4,'f'); o.data.color_attributes[ln].data.foreach_get('color',c); c=c.reshape(-1,4)[:,:3]; r=float(np.percentile(c.max(-1),99.5))+1e-6; rg[ln]=r; cols.append((np.sqrt(np.clip(c/r,0,1))*255+.5).astype('u1'))
        else:
            for ln,_,_ in layers: rg[ln]=denoise_save(lm[o.name,ln],os.path.join(ASSET,f'{name}_{S}_{ln}.webp'),size)
        P,Nn,uv,ex,tri,tm=mesh_arrays(o,cols); od=np.argsort(tm,kind='stable'); tri=tri[od];tm=tm[od]; g=[]
        for m in np.unique(tm): w=np.nonzero(tm==m)[0]; g.append([int(m),int(w[0]*3),int(len(w)*3)])
        i=len(head['meshes']); head['meshes'].append(dict(set=S,small=bool(o['small']),groups=g,range=rg)); arrs.update({f'p{i}':P.astype('f'),f'n{i}':Nn,f'u{i}':uv.astype('f'),f'i{i}':tri.astype('u4').ravel()})
        for j,e in enumerate(ex): arrs[f'x{i}_{j}']=e
        print('MESH',o.name,'v',len(P),'t',len(tri),flush=True)
    write_pack(os.path.join(ASSET,name+'.pack'),head,arrs)
