// Grafik cekirdegi: paket yukleyici, isik haritali PBR malzeme, kapsul golgeleri, gokyuzu, okyanus, efekt zinciri
import * as THREE from 'three';
import {FullScreenQuad} from 'three/addons/postprocessing/Pass.js';
export const T=THREE; const V3=THREE.Vector3;
export const NL=10, NC=14;
export const U={ // tum malzemelerin paylastigi degerler
  uTime:{value:0}, uPow:{value:new THREE.Vector4(1,1,1,1)}, uLayer:{value:new THREE.Vector4(1,.25,1,1)},
  uLP:{value:Array.from({length:NL},()=>new THREE.Vector4(0,-999,0,0))}, uLC:{value:Array.from({length:NL},()=>new THREE.Vector4())}, uLDy:{value:new Array(NL).fill(0)},
  uCA:{value:Array.from({length:NC},()=>new THREE.Vector4(0,-999,0,0))}, uCB:{value:Array.from({length:NC},()=>new THREE.Vector4(0,-999,0,0))}, uCN:{value:0},
  uFog:{value:new THREE.Vector4(.02,.03,.05,.004)}, uAmb:{value:new THREE.Vector3(.02,.03,.05)}, uAmbUp:{value:new THREE.Vector3(.02,.03,.05)}, uKeyD:{value:new V3(.3,.6,.4).normalize()}, uKeyC:{value:new THREE.Vector3(0,0,0)},
  uWet:{value:-999}, uEnvI:{value:1}, uNoise:{value:null}, uWaterCaus:{value:0}
};
export const COMMON=/*glsl*/`
uniform float uTime; uniform vec4 uPow,uLayer; uniform vec4 uLP[${NL}]; uniform vec4 uLC[${NL}]; uniform float uLDy[${NL}]; uniform vec4 uCA[${NC}]; uniform vec4 uCB[${NC}]; uniform int uCN;
uniform vec4 uFog; uniform vec3 uAmb,uAmbUp,uKeyD,uKeyC; uniform float uWet,uEnvI,uWaterCaus; uniform sampler2D uNoise;
float capOcc(vec3 p,vec3 n,out float sh,vec3 L,float maxd){ // karakter kapsullerinden temas golgesi + yumusak yonlu golge
  float ao=1.; sh=1.;
  for(int i=0;i<${NC};i++){ if(i>=uCN)break; vec3 a=uCA[i].xyz,b=uCB[i].xyz; float r=uCA[i].w; vec3 ab=b-a,ap=p-a; float h=clamp(dot(ap,ab)/max(dot(ab,ab),1e-5),0.,1.); vec3 d=a+ab*h-p; float l=length(d); if(l>4.)continue; float q=r/max(l,r*.9); float o=q*q*clamp(dot(n,d/max(l,1e-4))*.6+.4,0.,1.); ao*=1.-min(o,.92)*.85;
    vec3 w0=a-p; float B=dot(L,ab),A=dot(ab,ab),D=dot(L,w0),E=dot(ab,w0); float den=A-B*B; float s=clamp((den>1e-5)?(A*D-B*E)/den:0.,0.,maxd); float t=clamp((B*s-E)/max(A,1e-5),0.,1.); s=clamp(dot(L,w0+ab*t),.02,maxd); float dd=length(p+L*s-(a+ab*t)); float pen=.04+s*.16; sh*=1.-smoothstep(r+pen,r-pen*.6,dd)*.85*smoothstep(3.6,1.4,s); }
  return ao; }
vec3 applyFog(vec3 c,vec3 wp){ float d=length(wp-cameraPosition); float f=1.-exp(-d*uFog.w); vec3 g=vec3(0.); vec3 rd=(wp-cameraPosition)/max(d,1e-3);
  for(int i=0;i<${NL};i++){ if(uLC[i].w<=0.)continue; vec3 q=cameraPosition-uLP[i].xyz; float b=dot(rd,q),cc=dot(q,q); float s=1./sqrt(max(cc-b*b,.02)); float l=s*(atan((d+b)*s)-atan(b*s)); g+=uLC[i].rgb*l*.0055; }
  return mix(c,uFog.rgb,f)+g*min(uFog.w*22.,1.); }
`;
const D_GGX=/*glsl*/`float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);} float smithV(float nl,float nv,float a){float k=a*.5+.0001;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
void lampLight(vec3 P,vec3 N,vec3 V,float rough,vec3 F0,inout vec3 diff,inout vec3 spec){ float a=max(rough*rough,.012); float nv=max(dot(N,V),.02);
 for(int i=0;i<${NL};i++){ float R=uLP[i].w; if(uLC[i].w<=0.)continue; vec3 l=uLP[i].xyz-P; float d2=dot(l,l),d=sqrt(d2); if(d>R)continue; l/=d; float nl=dot(N,l); float w=1.-pow(d/R,4.); w=w*w/(d2+.04); vec3 h=normalize(l+V); float nh=max(dot(N,h),0.); vec3 F=F0+(1.-F0)*pow(1.-max(dot(V,h),0.),5.); float nlc=max(nl,0.); float a2=clamp(a+uLC[i].w*.1/d,0.,1.); vec3 c=uLC[i].rgb*w; diff+=c*nlc/3.14159; spec+=c*nlc*min(ggx(nh,a2)*a*a/(a2*a2)*smithV(nlc,nv,a),60.)*F; } }`;
export {D_GGX};
const loader=new THREE.TextureLoader(); let aniso=8; const texC={};
export const mgr=THREE.DefaultLoadingManager;
export function tex(n,srgb=false){ const k=n+srgb; if(texC[k])return texC[k]; const t=loader.load('assets/tex/'+n+'.webp'); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.anisotropy=aniso; if(srgb)t.colorSpace=THREE.SRGBColorSpace; return texC[k]=t; }
export function lmTex(f){ const t=loader.load('assets/'+f); t.flipY=true; t.anisotropy=4; t.generateMipmaps=true; return t; }
let MD=null; export async function loadMats(){ MD=await (await fetch('assets/materials.json')).json(); U.uNoise.value=tex('noise'); }
export async function loadPack(f){ const b=await (await fetch('assets/'+f+'.pack')).arrayBuffer(); const n=new DataView(b).getUint32(0,true); const h=JSON.parse(new TextDecoder().decode(new Uint8Array(b,4,n))); const C={f4:Float32Array,i1:Int8Array,u1:Uint8Array,u2:Uint16Array,i2:Int16Array,u4:Uint32Array}; const A={}; for(const k in h.arrays){const [t,o,l]=h.arrays[k];const K=C[t];const s=4+n+o;A[k]=new K(b.slice(s,s+l*K.BYTES_PER_ELEMENT));} return {h,A}; }
// ---- isik haritali malzeme (kendi golgelendiricimiz)
const VS=/*glsl*/`
#ifdef VCOL
attribute vec3 aA,aB; varying vec3 vA,vB;
#else
attribute vec2 uv1; varying vec2 vUv1;
#endif
#ifdef THREEL
#ifdef VCOL
attribute vec3 aC; varying vec3 vC;
#endif
#endif
varying vec2 vUv; varying vec3 vP,vN,vL;
#include <clipping_planes_pars_vertex>
void main(){ vUv=uv;
#ifdef VCOL
vA=aA;vB=aB;
#ifdef THREEL
vC=aC;
#endif
#else
vUv1=uv1;
#endif
 mat4 M=modelMatrix;
#ifdef USE_INSTANCING
 M=M*instanceMatrix;
#endif
 vL=position; vec4 w=M*vec4(position,1.); vP=w.xyz; vN=normalize(mat3(M)*normal); vec4 mvPosition=viewMatrix*w; gl_Position=projectionMatrix*mvPosition;
 #include <clipping_planes_vertex>
}`;
const FS=COMMON+D_GGX+/*glsl*/`
varying vec2 vUv; varying vec3 vP,vN,vL; uniform vec3 uColor; uniform vec3 uRange; uniform float uRough,uMetal,uEmis; uniform int uGrp;
uniform samplerCube uEnv; uniform float uHasEnv;
#ifdef TEXD
uniform sampler2D tA,tN,tR;
#endif
#ifdef VCOL
varying vec3 vA,vB;
#ifdef THREEL
varying vec3 vC;
#endif
#else
varying vec2 vUv1; uniform sampler2D lA,lB,lC;
#endif
#include <clipping_planes_pars_fragment>
void main(){
 #include <clipping_planes_fragment>
 vec3 N=normalize(vN); if(!gl_FrontFacing)N=-N; vec3 G=N; vec3 V=normalize(cameraPosition-vP); vec3 alb=uColor; float rough=uRough,metal=uMetal,ao=1.;
#ifdef EMIS
 float pw=uGrp==1?uPow.x:uGrp==2?uPow.y:uGrp==3?uPow.z:1.; vec3 e=uColor*uEmis*pw; e+=uColor*.012; gl_FragColor=vec4(applyFog(e,vP),1.); return;
#endif
#ifdef TEXD
 vec4 ta=texture2D(tA,vUv); alb*=ta.rgb; vec3 r=texture2D(tR,vUv).rgb; ao=r.r; rough=clamp(r.g*uRough,.05,1.); metal=r.b;
 vec3 tn=texture2D(tN,vUv).xyz*2.-1.; vec3 q0=dFdx(vP),q1=dFdy(vP); vec2 s0=dFdx(vUv),s1=dFdy(vUv); vec3 S=q0*s1.y-q1*s0.y,TT=-q0*s1.x+q1*s0.x; float mx=max(dot(S,S),dot(TT,TT)); if(mx>1e-20){float iv=inversesqrt(mx); S*=iv*sign(dot(cross(S,TT),N));TT*=iv*sign(dot(cross(S,TT),N)); N=normalize(S*tn.x+TT*tn.y+N*max(tn.z,.2)); }
#endif
 vec3 la,lb,lc=vec3(0.);
#ifdef VCOL
 la=vA*vA*uRange.x; lb=vB*vB*uRange.y;
 #ifdef THREEL
 lc=vC*vC*uRange.z;
 #endif
#else
 la=texture2D(lA,vUv1).rgb; la*=la*uRange.x; lb=texture2D(lB,vUv1).rgb; lb*=lb*uRange.y;
 #ifdef THREEL
 lc=texture2D(lC,vUv1).rgb; lc*=lc*uRange.z;
 #endif
#endif
 vec3 E=la*uPow.x*uLayer.x+lb*uLayer.y+lc*uPow.y*uLayer.z;
 // islaklik (su cizgisi altinda koyu ve parlak)
 float wet=smoothstep(uWet+.22,uWet-.02,vP.y+texture2D(uNoise,vP.xz*.4).r*.12); if(uWet>-90.){alb*=mix(1.,.55,wet);rough=mix(rough,.12,wet*.85);}
 vec3 F0=mix(vec3(.04),alb,metal); vec3 dA=alb*(1.-metal);
 // en yakin lambaya dogru karakter golgesi
 vec3 L=normalize(uLP[0].xyz-vP+vec3(1e-4)); float sh; float o=capOcc(vP,G,sh,L,length(uLP[0].xyz-vP)); float shw=clamp(uLC[0].w>0.?1.:0.,0.,1.);
 E*=o*mix(1.,mix(.35,1.,sh),shw*uPow.x);
 vec3 dif=vec3(0.),spc=vec3(0.); lampLight(vP,N,V,rough,F0,dif,spc);
 // ayrinti normalini isik haritasina isle
 float nd=dot(N,L),gd=dot(G,L); float rel=clamp(1.+(nd-gd)*.9,.35,1.8);
 vec3 Rf=reflect(-V,N); vec3 env=uHasEnv>.5?textureLod(uEnv,vec3(Rf.x,Rf.y,Rf.z),rough*7.).rgb:mix(uAmb,uAmbUp,Rf.y*.5+.5);
 float nv=max(dot(N,V),0.); vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*pow(1.-nv,5.); float occ=clamp(dot(E,vec3(1.))*2.2/(dot(env,vec3(1.))+.15),0.,1.3);
 vec3 c=dA*E*rel*ao+env*F*occ*ao*uEnvI*(1.-rough*.55)+spc*o*mix(.5,1.,sh)*uPow.w;
 c+=dA*uKeyC*max(dot(N,uKeyD),0.);
#ifdef DYN
 c+=dA*dif;
#else
 for(int i=0;i<10;i++){if(uLDy[i]<.5)continue;vec3 l=uLP[i].xyz-vP;float d2=dot(l,l),d=sqrt(d2),R=uLP[i].w;if(d>R)continue;float w=1.-pow(d/R,4.);c+=dA*uLC[i].rgb*w*w/(d2+.06)*max(dot(N,l/d),0.)*.3183*ao;}
#endif
 if(uWaterCaus>0.){ float k=smoothstep(uWet+2.6,uWet,vP.y); vec2 u=vP.xz*.35+vP.y*.21; float q=texture2D(uNoise,u+uTime*.03).r+texture2D(uNoise,u*1.3-uTime*.024).r; c+=dA*E*pow(clamp(1.-abs(q-1.)*3.4,0.,1.),4.)*k*uWaterCaus*2.; }
 gl_FragColor=vec4(applyFog(c,vP),1.); }`;
export function makeMat(name,{vcol=false,lm=null,range=[1,1,1],three=false,env=null,dyn=false}={}){
  const d=MD[name]; const def={}; if(vcol)def.VCOL=1; if(three)def.THREEL=1; if(dyn)def.DYN=1; const u={...U,uColor:{value:new THREE.Color(d.emissive||d.color||'#fff')},uRange:{value:new THREE.Vector3(...range)},uRough:{value:d.tex?(d.rough||1):(d.roughc??.5)},uMetal:{value:d.metalc||0},uEmis:{value:d.power||0},uGrp:{value:d.grp||0},uEnv:{value:null},uHasEnv:{value:0}};
  if(env){u.uEnv=env.uEnv;u.uHasEnv=env.uHasEnv;} if(d.emissive)def.EMIS=1; else if(d.tex){def.TEXD=1;u.tA={value:tex(d.tex+'_a',true)};u.tN={value:tex(d.tex+'_n')};u.tR={value:tex(d.tex+'_r')};}
  if(lm){u.lA={value:lm[0]};u.lB={value:lm[1]};u.lC={value:lm[2]||null};}
  return new THREE.ShaderMaterial({name,vertexShader:VS,fragmentShader:FS,uniforms:u,defines:def,side:THREE.DoubleSide,clipping:true});
}
const packs={};
export function level(name){ return packs[name]??=(async()=>{ // statik mekan
  const {h,A}=await loadPack(name); const g=new THREE.Group(); g.name=name; const env={uEnv:{value:null},uHasEnv:{value:0}}; const sets={}; const three=h.layers.length>2;
  h.meshes.forEach((m,i)=>{ const G=new THREE.BufferGeometry(); G.setAttribute('position',new THREE.BufferAttribute(A['p'+i],3)); G.setAttribute('normal',new THREE.BufferAttribute(A['n'+i],3,true)); G.setAttribute('uv',new THREE.BufferAttribute(A['u'+i],2)); let lm=null;
    if(m.small)h.layers.forEach((l,j)=>G.setAttribute('a'+l,new THREE.BufferAttribute(A[`x${i}_${j}`],3,true))); else {G.setAttribute('uv1',new THREE.BufferAttribute(A[`x${i}_0`],2,true)); lm=h.layers.map(l=>lmTex(`${name}_${m.set}_${l}.webp`));}
    G.setIndex(new THREE.BufferAttribute(A['i'+i],1)); const mats=[]; m.groups.forEach(([mi,s,c],k)=>{G.addGroup(s,c,k);mats.push(makeMat(h.mats[mi],{vcol:m.small,lm,range:h.layers.map(l=>m.range[l]).concat([1,1]).slice(0,3),three,env}));}); G.computeBoundingSphere();
    const o=new THREE.Mesh(G,mats); (sets[m.set]??=new THREE.Group()).add(o); });
  if(name==='ship')for(const k in sets)sets[k].traverse(o=>[].concat(o.material||[]).forEach(m=>{if(m.name==='domeglass')m.uniforms.uEmis.value*=.16;}));
  if(name==='ship')cutAt(sets,27);
  for(const k in sets){sets[k].name=k;g.add(sets[k]);} return {name,group:g,sets,boxes:h.boxes,ramps:h.ramps,marks:h.marks,lamps:h.lamps,env}; })(); }
// kic parcasina ait olup kesit cizgisini asan ucgenleri tam cizgiden ikiye boler
function cutAt(sets,Z){ for(const o of sets.stern.children.slice()){ const g=o.geometry,ix=g.index.array,P=g.attributes.position.array,names=Object.keys(g.attributes); g.groups.forEach((gr,mi)=>{ const out=[[],[]]; for(let j=gr.start;j<gr.start+gr.count;j+=3){ const z=[0,1,2].map(k=>P[ix[j+k]*3+2]); if(Math.min(...z)>=Z-.3)continue; const poly=[0,1,2].map(k=>{const v={};for(const n of names){const a=g.attributes[n],s=a.itemSize;v[n]=Array.from(a.array.subarray(ix[j+k]*s,ix[j+k]*s+s));}return v;}); for(const side of[0,1]){ const r=[]; for(let k=0;k<3;k++){const A=poly[k],B=poly[(k+1)%3];const da=(A.position[2]-Z)*(side?1:-1),db=(B.position[2]-Z)*(side?1:-1);if(da>=0)r.push(A);if(da*db<0){const t=da/(da-db),v={};for(const n of names)v[n]=A[n].map((x,i)=>x+(B[n][i]-x)*t);r.push(v);}} for(let k=1;k+1<r.length;k++)out[side].push(r[0],r[k],r[k+1]); } ix[j+1]=ix[j+2]=ix[j]; }
   out.forEach((L,side)=>{ if(!L.length)return; const G=new THREE.BufferGeometry(); for(const n of names){const a=g.attributes[n];const arr=new a.array.constructor(L.length*a.itemSize);L.forEach((v,i)=>arr.set(v[n],i*a.itemSize));G.setAttribute(n,new THREE.BufferAttribute(arr,a.itemSize,a.normalized));} G.computeBoundingSphere(); sets[side?'stern':'bow'].add(new THREE.Mesh(G,o.material[mi])); }); }); } }
export function captureEnv(R,scene,lv,pos,size=128){ const rt=new THREE.WebGLCubeRenderTarget(size,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}); const c=new THREE.CubeCamera(.05,400,rt); c.position.copy(pos); const s=lv.env.uHasEnv.value; lv.env.uHasEnv.value=0; c.update(R,scene); lv.env.uEnv.value=rt.texture; lv.env.uHasEnv.value=1; return rt; }
// basit dinamik malzeme (kutu/prop) : lamba dizisi + ortam
export function propMat({color='#888',t=null,rough=.6,metal=0,emissive=null,power=1,scale=1,side=THREE.FrontSide,skin=false}={}){
  return new THREE.ShaderMaterial({side,clipping:true,uniforms:{...U,uColor:{value:new THREE.Color(emissive||color)},uE:{value:emissive?power:0},uRough:{value:rough},uMetal:{value:metal},tA:{value:t?tex(t+'_a',true):null},tN:{value:t?tex(t+'_n'):null},uS:{value:scale}},defines:{...(t?{TX:1}:{}),...(emissive?{EM:1}:{})},
  vertexShader:`varying vec3 vP,vN,vO,vNo; varying vec2 vUv;
  #include <clipping_planes_pars_vertex>
  void main(){vUv=uv;vO=position;vNo=normal;mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
  M=M*instanceMatrix;
  #endif
  vec4 w=M*vec4(position,1.);vP=w.xyz;vN=mat3(M)*normal;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
  #include <clipping_planes_vertex>
  }`,
  fragmentShader:COMMON+D_GGX+`
  #include <clipping_planes_pars_fragment>
  varying vec3 vP,vN,vO,vNo; varying vec2 vUv; uniform vec3 uColor; uniform float uE,uRough,uMetal,uS;
  #ifdef TX
  uniform sampler2D tA,tN;
  #endif
  void main(){
  #include <clipping_planes_fragment>
  vec3 N=normalize(vN); if(!gl_FrontFacing)N=-N; vec3 V=normalize(cameraPosition-vP); vec3 a=uColor;
  #ifdef EM
  gl_FragColor=vec4(applyFog(a*uE,vP),1.);return;
  #endif
  #ifdef TX
  vec3 w=pow(abs(normalize(vNo)),vec3(6.)); w/=w.x+w.y+w.z; vec3 q=vO*uS; a*=texture2D(tA,q.zy).rgb*w.x+texture2D(tA,q.xz).rgb*w.y+texture2D(tA,q.xy).rgb*w.z;
  #endif
  vec3 F0=mix(vec3(.04),a,uMetal),d=vec3(0.),s=vec3(0.); lampLight(vP,N,V,uRough,F0,d,s); float sh; float o=capOcc(vP,N,sh,vec3(0.,1.,0.),3.);
  vec3 am=mix(uAmb,uAmbUp,N.y*.5+.5); vec3 c=a*(1.-uMetal)*(d+am+uKeyC*max(dot(N,uKeyD),0.))+s+am*F0*2.; gl_FragColor=vec4(applyFog(c*o,vP),1.); }`}); }
// ---- gokyuzu: Samanyolu, yildizlar, hafif kutup isigi
export const SKY=/*glsl*/`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn3(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 stars(vec3 d,float sc,float th,float tw){vec3 q=d*sc,i=floor(q);float r=h13(i);if(r<th)return vec3(0.);vec3 o=vec3(h13(i+3.1),h13(i+7.7),h13(i+11.3))*.6+.2;float l=length(q-i-o);float m=(r-th)/(1.-th);float tk=1.+tw*sin(uTime*(2.+m*5.)+r*900.)*.45;vec3 c=mix(vec3(1.,.78,.6),vec3(.65,.8,1.),h13(i+5.));return c*smoothstep(.16,.0,l)*(.34+m*m*m*6.)*tk;}
vec3 skyCol(vec3 d,float dawn,float full){ float y=max(d.y,0.); vec3 c=mix(vec3(.013,.022,.040),vec3(.0022,.0042,.011),pow(y,.45)); c+=vec3(.010,.016,.022)*exp(-y*16.);
 vec3 ax=normalize(vec3(.45,.42,-.78)); float b=dot(d,ax); if(full>.5){ float mw=exp(-b*b*11.); float n=fb(d*4.2+2.),n2=fb(d*9.+n*2.); float dust=smoothstep(.42,.68,n2)*exp(-b*b*60.); c+=mw*(vec3(.026,.030,.044)*pow(n,1.6)*2.4+vec3(.05,.035,.03)*exp(-b*b*40.)*n)*(1.-dust*.8)*(1.-dawn); }
 float ext=smoothstep(.0,.16,d.y); vec3 st=stars(d,95.,.982,1.)*1.3+stars(d,210.,.986-.012*exp(-b*b*9.),.5)*.45; if(full>.5)st+=.0+stars(d,380.,.985-.03*exp(-b*b*14.),0.)*.22; c+=st*ext*(1.-dawn);
 if(full>.5&&d.y>.02&&d.z<.4){ vec2 p=d.xz/(d.y+.12); float w=sin(p.x*1.1+uTime*.05+2.*vn3(vec3(p*.7,uTime*.03))); float cur=exp(-pow((p.y+3.4+w*.6)*1.1,2.)); float ray=.5+.5*vn3(vec3(p.x*7.,p.y*.4,uTime*.16)); c+=mix(vec3(.02,.13,.075),vec3(.07,.03,.12),smoothstep(.12,.45,d.y))*cur*ray*.20*(1.-dawn)*smoothstep(.02,.14,d.y); }
 if(dawn>0.){ float az=max(dot(normalize(vec3(d.x,0.,d.z)+1e-4),normalize(vec3(.35,0.,-1.))),0.); vec3 dn=mix(vec3(.95,.42,.22),vec3(.18,.30,.52),smoothstep(0.,.42,y)); dn=mix(dn,vec3(.09,.16,.32),smoothstep(.3,.95,y)); dn+=vec3(1.4,.62,.22)*pow(az,14.)*exp(-y*9.); float cl=smoothstep(.45,.75,fb(vec3(d.x/(y+.12)*1.4,d.z/(y+.12)*.6,3.)))*exp(-y*3.); dn+=cl*vec3(.55,.22,.16)*(.4+az); c=mix(c,dn*.55,dawn); }
 return c; }`;
export function makeSky(){ const u={...U,uDawn:{value:0},uFull:{value:1}}; const m=new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:u,vertexShader:`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}`,fragmentShader:`uniform float uTime,uDawn,uFull;varying vec3 vD;`+SKY+`void main(){vec3 d=normalize(vD);if(d.y<0.)d.y=0.;gl_FragColor=vec4(skyCol(normalize(d),uDawn,uFull),1.);}`}); const s=new THREE.Mesh(new THREE.SphereGeometry(1,48,24),m); s.frustumCulled=false; s.renderOrder=-10; s.u=u; return s; }
// ---- okyanus / su basan mekan suyu : duzlemsel yansima
export class Water{
  constructor(size=1,opts={}){ this.o={indoor:false,res:1,...opts}; this.rt=new THREE.WebGLRenderTarget(16,16,{type:THREE.HalfFloatType,samples:0,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter}); this.vm=new THREE.PerspectiveCamera(); this.tm=new THREE.Matrix4();
    this.u={...U,tR:{value:this.rt.texture},tW:{value:tex('water1')},tW2:{value:tex('water2')},uTM:{value:this.tm},uDeep:{value:new THREE.Vector3(.0025,.0065,.010)},uAmp:{value:opts.indoor?1:1},uFlow:{value:new THREE.Vector2(.02,.01)},uDawn:{value:0},uFull:{value:0},uRip:{value:Array.from({length:6},()=>new THREE.Vector4(0,0,-99,0))},uAlpha:{value:opts.indoor?.75:1},uWake:{value:new THREE.Vector4(0,0,0,0)},uChaos:{value:0},uOff:{value:new THREE.Vector2()}};
    const g=opts.indoor?new THREE.PlaneGeometry(1,1,1,1):new THREE.CircleGeometry(6000,96); g.rotateX(-Math.PI/2);
    this.mat=new THREE.ShaderMaterial({uniforms:this.u,transparent:!!opts.indoor,defines:opts.indoor?{INDOOR:1}:{},side:opts.indoor?THREE.DoubleSide:THREE.FrontSide,vertexShader:`uniform mat4 uTM;varying vec4 vR;varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vR=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:COMMON+D_GGX+SKY+`uniform sampler2D tR,tW,tW2;uniform vec3 uDeep;uniform float uAmp,uDawn,uAlpha,uChaos;uniform vec2 uFlow,uOff;uniform vec4 uRip[6],uWake;varying vec4 vR;varying vec3 vP;
    void main(){ vec3 V=cameraPosition-vP;float d=length(V);V/=d; vec2 p=vP.xz;float t=uTime;
     vec2 n=vec2(0.);
     #ifdef INDOOR
     n+=(texture2D(tW,p*.16+t*uFlow).xy-.5)*.55+(texture2D(tW2,p*.42-t*uFlow*1.7).xy-.5)*.40+(texture2D(tW2,p*1.1+t*vec2(.05,-.04)).xy-.5)*.18; n*=uAmp*(1.+uChaos*2.2);
     for(int i=0;i<6;i++){ float a=t-uRip[i].z; if(a>0.&&a<3.){vec2 q=p-uRip[i].xy;float l=length(q);float f=sin(l*16.-a*20.)*exp(-pow((l-a*1.25)*2.2,2.))*exp(-a*1.3)*uRip[i].w;n+=q/max(l,.05)*f*.6;} }
     #else
     vec2 p0=p;p+=uOff;float f1=exp(-d*.012),f2=exp(-d*.0035),f3=exp(-d*.0008);
     n+=(texture2D(tW,p*.0045+t*.0011).xy-.5)*.10*f3+(texture2D(tW,p*.021+t*vec2(.0045,.003)).xy-.5)*.16*f2+(texture2D(tW2,p*.075-t*vec2(.007,.011)).xy-.5)*.15*f1+(texture2D(tW2,p*.31+t*vec2(.02,-.016)).xy-.5)*.10*f1; n*=uAmp;
     #endif
     vec3 N=normalize(vec3(n.x,1.,n.y)); float nv=max(dot(N,V),.0); float F=.02+.98*pow(1.-nv,5.);
     vec2 uvR=vR.xy/vR.w; float dist=clamp(d*.02,.15,1.); 
     #ifdef INDOOR
     vec2 off=N.xz*vec2(.13,.26); float lod=1.2;
     #else
     vec2 off=N.xz*vec2(.30,.95)*dist; float lod=1.0+clamp(d*.004,0.,1.6);
     #endif
     vec3 r=textureLod(tR,clamp(uvR+off,.002,.998),lod).rgb;
     #ifndef INDOOR
     r=r*.5+textureLod(tR,clamp(uvR+off*1.7+vec2(0.,.006),.002,.998),lod+1.2).rgb*.3+textureLod(tR,clamp(uvR+off*.4-vec2(0.,.004),.002,.998),lod+.6).rgb*.2; r=min(r,vec3(6.));
     #endif
     vec3 dfs=vec3(0.),sp=vec3(0.); lampLight(vP,N,V,.16,vec3(.02),dfs,sp);
     vec3 deep=uDeep*(1.+uDawn*7.); 
     #ifdef INDOOR
     vec3 am=uAmb+uAmbUp; vec3 body=(dfs*.55+am*.5)*vec3(.10,.17,.16)+uDeep*.6; float sh; float o=capOcc(vP,vec3(0.,1.,0.),sh,vec3(0.,1.,0.),2.); 
     float foam=smoothstep(.60,.80,texture2D(uNoise,p*.55+n*.12+t*uFlow*.7).r+uChaos*.14)*(.06+uChaos*.30); for(int i=0;i<${NC};i++){if(i>=uCN)break;vec3 a=uCA[i].xyz,b=uCB[i].xyz;float lo=min(a.y,b.y)-uCA[i].w,hi=max(a.y,b.y)+uCA[i].w;if(vP.y>lo&&vP.y<hi){float l=length(p-mix(a.xz,b.xz,.5));foam+=smoothstep(.10,.0,abs(l-.30-.06*sin(t*3.+float(i)))-.02)*.22*texture2D(uNoise,p*2.+t*.1).r;}}
     vec3 c=body*(1.-F)+r*F*1.0+sp*2.*uPow.w; c+=foam*(dfs*1.2+am+.004); float al=mix(uAlpha,1.,clamp(F*2.+foam*2.,0.,1.));
     gl_FragColor=vec4(applyFog(c,vP),al);
     #else
     vec3 c=deep*(1.-F)+r*F+sp; 
     if(uWake.w>0.){ vec2 q=p0-uWake.xy; float z=q.y; float hw=14.5+max(z-120.,0.)*.12; float e=smoothstep(9.,0.,abs(abs(q.x)-hw*smoothstep(-136.,-60.,z)))*step(-136.,z)*exp(-max(z,0.)*.0035); float tr=smoothstep(hw,0.,abs(q.x))*smoothstep(125.,150.,z)*exp(-(z-130.)*.0028); float f=texture2D(uNoise,p*.06+vec2(0.,t*.03)).r*texture2D(uNoise,p*.21-vec2(0.,t*.05)).g*2.6; c+=(e*.7+tr)*pow(f,2.2)*vec3(.045,.058,.065)*uWake.w*(1.+uDawn*8.); }
     float hz=1.-exp(-d*.00042); vec3 hd=normalize(vec3(-V.x,.004,-V.z)); c=mix(c,skyCol(hd,uDawn,0.),hz*hz); 
     vec3 g=applyFog(vec3(0.),vP)-applyFog(vec3(0.),vP)*0.; gl_FragColor=vec4(c+max(g-uFog.rgb,0.),1.);
     #endif
    }`}); this.mesh=new THREE.Mesh(g,this.mat); this.mesh.frustumCulled=false; this.mesh.renderOrder=opts.indoor?5:-5; this.ri=0; this.clip=new THREE.Plane(new V3(0,1,0),0); }
  ripple(x,z,w=1){ const r=this.u.uRip.value[this.ri++%6]; r.set(x,z,U.uTime.value,w); }
  reflect(R,scene,cam,W,H){ // ayna kamera
    const y=this.mesh.position.y; if(!this.mesh.visible||cam.position.y<y+.02){return;}
    const k=this.o.res; const w=Math.max(64,W*k|0),h=Math.max(64,H*k|0); if(this.rt.width!==w||this.rt.height!==h)this.rt.setSize(w,h);
    const c=this.vm; c.fov=cam.fov;c.aspect=cam.aspect;c.near=cam.near;c.far=cam.far; const e=cam.matrixWorld.elements; const p=new V3(e[12],2*y-e[13],e[14]); const f=new V3(-e[8],e[9],-e[10]); const up=new V3(e[4],-e[5],e[6]);
    c.position.copy(p); c.up.copy(up); c.lookAt(p.clone().add(f)); c.updateProjectionMatrix(); c.updateMatrixWorld();
    // yansimayi yatay cevir: up ters oldugundan doku matrisi dogrudan izdusum
    this.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    this.mesh.visible=false; this.clip.constant=-y+.03; const oc=R.clippingPlanes; R.clippingPlanes=[this.clip]; const ot=R.getRenderTarget(); const op=scene.userData.noReflect||[]; const vis=op.map(o=>o.visible); op.forEach(o=>o.visible=false);
    R.setRenderTarget(this.rt); R.clear(); R.render(scene,c); R.setRenderTarget(ot); R.clippingPlanes=oc; op.forEach((o,i)=>o.visible=vis[i]); this.mesh.visible=true; }
}
// ---- efekt zinciri: MSAA HDR -> SSAO -> bloom -> DOF -> renk
const qv=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const pass=(f,u,d={})=>new THREE.ShaderMaterial({vertexShader:qv,fragmentShader:'varying vec2 v;'+f,uniforms:u,defines:d,depthTest:false,depthWrite:false});
export class Post{
  constructor(R,q){ this.R=R;this.q=q; this.fs=new FullScreenQuad(); const u=(o)=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,{value:v}]));
    this.ao=pass(`uniform sampler2D tD;uniform mat4 uIP,uPr;uniform vec2 uR;uniform float uRad;
     vec3 vp(vec2 u){float z=texture2D(tD,u).x;vec4 p=uIP*vec4(vec3(u,z)*2.-1.,1.);return p.xyz/p.w;}
     void main(){float z0=texture2D(tD,v).x;if(z0>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vp(v);vec2 px=1./uR;vec3 r=vp(v+vec2(px.x,0.))-p,l=p-vp(v-vec2(px.x,0.)),t=vp(v+vec2(0.,px.y))-p,b=p-vp(v-vec2(0.,px.y));vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b;vec3 n=normalize(cross(dx,dy));
     float an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;float o=0.;float rs=uRad*uPr[1][1]/max(-p.z,.2)*.5;rs=min(rs,.18);
     for(int i=0;i<12;i++){float a=an+float(i)*2.399;float rr=sqrt((float(i)+.5)/12.);vec2 q=v+vec2(cos(a)*uR.y/uR.x,sin(a))*rr*rs;vec3 d=vp(q)-p;float L=length(d);o+=max(dot(n,d/max(L,1e-4))-.12,0.)*smoothstep(uRad*2.,uRad*.2,L);}
     gl_FragColor=vec4(clamp(1.-o/12.*2.6,0.,1.),-p.z,0.,1.);}`,u({tD:null,uIP:new THREE.Matrix4(),uPr:new THREE.Matrix4(),uR:new THREE.Vector2(),uRad:.6}));
    this.blur=pass(`uniform sampler2D t;uniform vec2 d;void main(){vec2 c=texture2D(t,v).xy;float s=c.x,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=texture2D(t,v+d*float(i)).xy;float k=exp(-abs(q.y-c.y)*8./max(c.y*.1,.05))*exp(-float(i*i)*.12);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/w,c.y,0.,1.);}`,u({t:null,d:new THREE.Vector2()}));
    this.down=pass(`uniform sampler2D t;uniform vec2 p;uniform float k;vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(40.));if(k>.5){float l=max(c.r,max(c.g,c.b));c*=1./(1.+l*.25);}return c;}void main(){vec3 a=s(vec2(0.))*4.;a+=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));a+=(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.5;gl_FragColor=vec4(a/10.,1.);}`,u({t:null,p:new THREE.Vector2(),k:0}));
    this.up=pass(`uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 a=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(2.-abs(float(x)))*(2.-abs(float(y)));a+=texture2D(t,v+vec2(float(x),float(y))*p).rgb*w;}gl_FragColor=vec4(texture2D(b,v).rgb+a/16.*k,1.);}`,u({t:null,b:null,p:new THREE.Vector2(),k:.85}));
    this.dof=pass(`uniform sampler2D t,tD;uniform mat4 uIP;uniform float uF,uA;uniform vec2 r;float z(vec2 u){vec4 p=uIP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return -p.z/p.w;}float coc(float d){float c=(d-uF)/d;return clamp(sign(c)*max(abs(c)-.16,0.)*uA*1.2,-1.,1.);}void main(){float c0=coc(z(v));vec3 s=texture2D(t,v).rgb;float w=1.;for(int i=1;i<72;i++){float a=float(i)*2.399963,q=sqrt(float(i)/72.);vec2 o=vec2(cos(a)*r.y/r.x,sin(a))*q*.013;float dc=coc(z(v+o));float m=(abs(dc)>=q&&dc<c0+.04)||(abs(c0)>=q&&dc>=c0-.1)?1.:0.;vec3 c=min(texture2D(t,v+o).rgb,vec3(12.));s+=c*m;w+=m;}gl_FragColor=vec4(s/w,1.);}`,u({t:null,tD:null,uIP:new THREE.Matrix4(),uF:4,uA:.5,r:new THREE.Vector2()}));
    this.fin=pass(`uniform sampler2D t,b,a;uniform float uE,uT,uV,uB,uFade,uAO,uCold,uUnder,uDmg,uSat;uniform vec2 uR;uniform vec3 uFadeC;
     vec3 agx(vec3 c){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);c=M*c;c=clamp(log2(max(c,1e-10)),-12.47393,4.026069);c=(c+12.47393)/16.5;vec3 x=c,x2=x*x,x4=x2*x2;c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.18));c=l+(c-l)*1.20;c=I*c;return pow(max(c,0.),vec3(2.2));}
     float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
     void main(){vec2 u=v;if(uUnder>0.)u+=vec2(sin(v.y*14.+uT*2.),cos(v.x*12.+uT*1.7))*.006*uUnder;vec2 cc=u-.5;float r2=dot(cc,cc);vec2 ca=cc*r2*.0045;vec3 c=vec3(texture2D(t,u-ca).r,texture2D(t,u).g,texture2D(t,u+ca).b);
      float o=texture2D(a,u).x;c*=mix(1.,o,uAO);c+=texture2D(b,u).rgb*uB;c*=uE;if(uUnder>0.)c=mix(c,vec3(.01,.05,.06)+c*vec3(.3,.7,.7),uUnder*.8);
      c=agx(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=mix(c,c*vec3(.86,.96,1.12),uCold);c*=1.-uV*smoothstep(.12,.72,r2*1.5);c=mix(c,vec3(.02,.05,.09),uDmg*smoothstep(.05,.5,r2)*.85);
      c=pow(max(c,0.),vec3(1./2.2));c+=(h(v*uR+fract(uT)*91.)-.5)*.022;c=mix(c,uFadeC,uFade);gl_FragColor=vec4(c,1.);}`,u({t:null,b:null,a:null,uE:1,uT:0,uV:.55,uB:.09,uFade:0,uAO:1,uCold:.15,uUnder:0,uDmg:0,uSat:1.05,uR:new THREE.Vector2(),uFadeC:new THREE.Vector3(0,0,0)}));
    this.fx=pass(`uniform sampler2D t;uniform vec2 p;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(t,v).rgb;float a=L(texture2D(t,v+vec2(-1.,-1.)*p).rgb),b=L(texture2D(t,v+vec2(1.,-1.)*p).rgb),c=L(texture2D(t,v+vec2(-1.,1.)*p).rgb),d=L(texture2D(t,v+p).rgb),e=L(m);float mi=min(e,min(min(a,b),min(c,d))),ma=max(e,max(max(a,b),max(c,d)));vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);q=clamp(q/(min(abs(q.x),abs(q.y))+r),-8.,8.)*p;vec3 A=.5*(texture2D(t,v+q*(1./3.-.5)).rgb+texture2D(t,v+q*(2./3.-.5)).rgb);vec3 B=A*.5+.25*(texture2D(t,v-q*.5).rgb+texture2D(t,v+q*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mi||l>ma?A:B,1.);}`,u({t:null,p:new THREE.Vector2()}));
    this.sets=new Map(); this.dofA=0;this.dofF=4; }
  set(W,H){ const k=W+'x'+H; let s=this.sets.get(k); if(s)return s; if(this.sets.size>3){for(const o of this.sets.values())o.all.forEach(r=>r.dispose());this.sets.clear();}
    const hf={type:THREE.HalfFloatType,depthBuffer:false}; const mk=(w,h,o=hf)=>new THREE.WebGLRenderTarget(Math.max(2,w|0),Math.max(2,h|0),o); s={main:mk(W,H,{type:THREE.HalfFloatType,samples:this.q.msaa}),dof:mk(W,H),ao:mk(W/2,H/2),ao2:mk(W/2,H/2),ldr:mk(W,H,{depthBuffer:false}),d:[],u:[]}; s.main.depthTexture=new THREE.DepthTexture(W,H,THREE.UnsignedIntType);
    let w=W/2,h=H/2; for(let i=0;i<6;i++){s.d.push(mk(w,h));s.u.push(mk(w,h));w/=2;h/=2;} s.all=[s.main,s.dof,s.ao,s.ao2,s.ldr,...s.d,...s.u]; this.sets.set(k,s); return s; }
  q_(m,rt){ this.fs.material=m; this.R.setRenderTarget(rt); this.fs.render(this.R); }
  render(scene,cam,W,H,vp,waters){ const R=this.R,s=this.set(W,H); for(const w of waters)w.reflect(R,scene,cam,W,H);
    R.setScissorTest(false); R.setRenderTarget(s.main); R.clear(); R.render(scene,cam); let src=s.main.texture;
    const px=(t)=>[1/t.width,1/t.height];
    if(this.q.ao){ const u=this.ao.uniforms; u.tD.value=s.main.depthTexture;u.uIP.value.copy(cam.projectionMatrixInverse);u.uPr.value.copy(cam.projectionMatrix);u.uR.value.set(s.ao.width,s.ao.height); this.q_(this.ao,s.ao); const b=this.blur.uniforms; b.t.value=s.ao.texture;b.d.value.set(px(s.ao)[0],0);this.q_(this.blur,s.ao2); b.t.value=s.ao2.texture;b.d.value.set(0,px(s.ao)[1]);this.q_(this.blur,s.ao); }
    if(this.dofA>.01&&this.q.dof){ const u=this.dof.uniforms;u.t.value=src;u.tD.value=s.main.depthTexture;u.uIP.value.copy(cam.projectionMatrixInverse);u.uF.value=this.dofF;u.uA.value=this.dofA;u.r.value.set(W,H);this.q_(this.dof,s.dof);src=s.dof.texture; }
    let p=src,pw=W,ph=H; for(let i=0;i<6;i++){const u=this.down.uniforms;u.t.value=p;u.p.value.set(1/pw,1/ph);u.k.value=i?0:1;this.q_(this.down,s.d[i]);p=s.d[i].texture;pw=s.d[i].width;ph=s.d[i].height;}
    let b=s.d[5]; for(let i=4;i>=0;i--){const u=this.up.uniforms;u.t.value=b.texture;u.b.value=s.d[i].texture;u.p.value.set(...px(b));this.q_(this.up,s.u[i]);b=s.u[i];}
    const f=this.fin.uniforms; f.t.value=src;f.b.value=b.texture;f.a.value=s.ao.texture;f.uAO.value=this.q.ao?1:0;f.uT.value=U.uTime.value;f.uR.value.set(W,H); this.q_(this.fin,s.ldr);
    this.fx.uniforms.t.value=s.ldr.texture;this.fx.uniforms.p.value.set(1/W,1/H); this.fs.material=this.fx; R.setRenderTarget(null); R.setViewport(vp[0],vp[1],vp[2],vp[3]); R.setScissor(vp[0],vp[1],vp[2],vp[3]); R.setScissorTest(true); this.fs.render(R); R.setScissorTest(false); }
}
// ---- parcaciklar (nefes, kivilcim, buhar, sicrama, duman, kar)
export class Particles{
  constructor(n=1400){ this.n=n;this.i=0; const g=new THREE.InstancedBufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)); g.setIndex([0,1,2,0,2,3]); const at=(k,s)=>{const a=new THREE.InstancedBufferAttribute(new Float32Array(n*s),s);a.setUsage(THREE.DynamicDrawUsage);g.setAttribute(k,a);return a;}; this.p=at('aP',4);this.v=at('aV',4);this.c=at('aCc',4);this.k=at('aK',4); for(let i=0;i<n;i++)this.p.array[i*4+3]=-999; g.instanceCount=n;
    this.mesh=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneMinusSrcAlphaFactor,uniforms:U,vertexShader:`attribute vec4 aP,aV,aCc,aK;varying vec2 q;varying vec4 C;varying float vA,vS;varying vec3 vP;uniform float uTime;void main(){float t=(uTime-aP.w)/aV.w;q=position.xy;if(t<0.||t>1.){gl_Position=vec4(2.,2.,2.,1.);return;}float s=t*aV.w;vec3 p=aP.xyz+aV.xyz*(1.-exp(-aK.z*s))/max(aK.z,.001)+vec3(0.,aK.y*s*s*.5,0.);float sz=mix(aK.x,aK.w,sqrt(t));vA=t;C=aCc;vS=fract(aP.w*7.13);vec4 m=viewMatrix*vec4(p,1.);if(aCc.a<0.){vec3 vv=mat3(viewMatrix)*(aV.xyz*exp(-aK.z*s)+vec3(0.,aK.y*s,0.));vec2 d=normalize(vv.xy+1e-5);float l=1.+min(length(vv)*.5,5.);m.xy+=(d*position.y*l+vec2(-d.y,d.x)*position.x)*sz;}else{float a=vS*6.3+s*(vS-.5)*.6;m.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*sz;}vP=p;gl_Position=projectionMatrix*m;}`,
    fragmentShader:COMMON+`varying vec2 q;varying vec4 C;varying float vA,vS;varying vec3 vP;void main(){float r=dot(q,q);if(r>1.)discard;if(C.a<0.){float a=(1.-r)*(1.-vA);gl_FragColor=vec4(C.rgb*a,a*step(-1.5,C.a)*0.);return;}float n=texture2D(uNoise,q*.22+vS*9.).r;float a=smoothstep(1.,.0,r+(n-.5)*.9)*sin(3.14159*pow(vA,.55))*C.a;vec3 l=uAmb+uAmbUp;for(int i=0;i<${NL};i++){if(uLC[i].w<=0.)continue;vec3 d=uLP[i].xyz-vP;l+=uLC[i].rgb/(dot(d,d)+.5)*.18;}gl_FragColor=vec4(C.rgb*l*a,a);}`})); this.mesh.frustumCulled=false;this.mesh.renderOrder=20; }
  emit(p,v,life,c,a,s0,s1,g=0,drag=.8){ const i=this.i++%this.n; this.p.array.set([p.x,p.y,p.z,U.uTime.value],i*4);this.v.array.set([v.x,v.y,v.z,life],i*4);this.c.array.set([c[0],c[1],c[2],a],i*4);this.k.array.set([s0,g,drag,s1],i*4);this.dirty=true; }
  flush(){ if(this.dirty){this.p.needsUpdate=this.v.needsUpdate=this.c.needsUpdate=this.k.needsUpdate=true;this.dirty=false;} } }
