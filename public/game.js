var Lp=Object.defineProperty;var ai=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var Dp=(n,t)=>{for(var e in t)Lp(n,e,{get:t[e],enumerable:!0})};function Np(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function kp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function tr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qd(){let n=tr("canvas");return n.style.display="block",n}function Uu(...n){let t="THREE."+n.shift();er?er("log",t,...n):console.log(t,...n)}function tf(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=tf(n);let t="THREE."+n.shift();if(er)er("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Xt(...n){n=tf(n);let t="THREE."+n.shift();if(er)er("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function ui(...n){let t=n.join(" ");t in Bh||(Bh[t]=!0,Ht(...n))}function ef(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Ss(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(on[n&255]+on[n>>8&255]+on[n>>16&255]+on[n>>24&255]+"-"+on[t&255]+on[t>>8&255]+"-"+on[t>>16&15|64]+on[t>>24&255]+"-"+on[e&63|128]+on[e>>8&255]+"-"+on[e>>16&255]+on[e>>24&255]+on[i&255]+on[i>>8&255]+on[i>>16&255]+on[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function Fp(n,t){return(n%t+t)%t}function Sc(n,t,e){return(1-e)*n+e*t}function Fl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ku(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Bp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ku(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}function zp(){let n={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ii?Gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ai]:{primaries:t,whitePoint:i,transfer:Gr,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:i,transfer:Se,toXYZ:Gh,fromXYZ:Hh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),n}function Ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function Ac(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ao.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}function Lc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}function zc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=t.dot(us),c=e.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}function im(n,t,e,i,s,r,a,o){let l;if(t.side===nn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Jn,o),l===null)return null;io.copy(o),io.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(io);return c<e.near||c>e.far?null:{distance:c,point:io.clone(),object:n}}function so(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Za),n.getVertexAttribute("position",l,Ja),n.getVertexAttribute("position",c,ja);let u=im(n,t,e,i,Za,Ja,ja,nd);if(u){let h=new L;Xr.getBarycoord(nd,Za,Ja,ja,h),s&&(n.getVertexAttribute("uv",o,Qa),n.getVertexAttribute("uv",l,to),n.getVertexAttribute("uv",c,eo),u.uv=new st().addScaledVector(Qa,h.x).addScaledVector(to,h.y).addScaledVector(eo,h.z)),r&&(n.getVertexAttribute("uv1",o,Qa),n.getVertexAttribute("uv1",l,to),n.getVertexAttribute("uv1",c,eo),u.uv1=new st().addScaledVector(Qa,h.x).addScaledVector(to,h.y).addScaledVector(eo,h.z)),a&&(n.getVertexAttribute("normal",o,Qh),n.getVertexAttribute("normal",l,td),n.getVertexAttribute("normal",c,ed),u.normal=new L().addScaledVector(Qh,h.x).addScaledVector(td,h.y).addScaledVector(ed,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new L,materialIndex:0};Xr.getNormal(Za,Ja,ja,f.normal),u.face=f,u.barycoord=h}return u}function Fu(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,h){let f=(a-r)/c-(o-r)/(c+u)+(o-a)/u,p=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}function hd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function am(n,t){let e=1-n;return e*e*t}function om(n,t){return 2*(1-n)*n*t}function lm(n,t){return n*n*t}function Or(n,t,e,i){return am(n,t)+om(n,e)+lm(n,i)}function cm(n,t){let e=1-n;return e*e*e*t}function um(n,t){let e=1-n;return 3*e*e*n*t}function hm(n,t){return 3*(1-n)*n*n*t}function dm(n,t){return n*n*n*t}function Br(n,t,e,i,s){return cm(n,t)+um(n,e)+hm(n,i)+dm(n,s)}function fm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=rf(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=xm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let u=o,h=l;for(let f=e;f<s;f+=e){let p=n[f],m=n[f+1];p<o&&(o=p),m<l&&(l=m),p>u&&(u=p),m>h&&(h=m)}c=Math.max(u-o,h-l),c=c!==0?32767/c:0}return sa(r,a,e,o,l,c,0),a}function rf(n,t,e,i,s){let r;if(s===Cm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=dd(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=dd(a/i|0,n[a],n[a+1],r);return r&&cr(r,r.next)&&(aa(r),r=r.next),r}function _s(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(cr(e,e.next)||Ue(e.prev,e,e.next)===0)){if(aa(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function sa(n,t,e,i,s,r,a){if(!n)return;!a&&r&&wm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?mm(n,i,s,r):pm(n)){t.push(l.i,n.i,c.i),aa(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=gm(_s(n),t),sa(n,t,e,i,s,r,2)):a===2&&vm(n,t,e,i,s,r):sa(_s(n),t,e,i,s,r,1);break}}}function pm(n){let t=n.prev,e=n,i=n.next;if(Ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,u=Math.min(s,r,a),h=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),m=i.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&Fr(s,o,r,l,a,c,m.x,m.y)&&Ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function mm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ue(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,h=r.y,f=a.y,p=Math.min(o,l,c),m=Math.min(u,h,f),y=Math.max(o,l,c),v=Math.max(u,h,f),g=iu(p,m,t,e,i),_=iu(y,v,t,e,i),S=n.prevZ,T=n.nextZ;for(;S&&S.z>=g&&T&&T.z<=_;){if(S.x>=p&&S.x<=y&&S.y>=m&&S.y<=v&&S!==s&&S!==a&&Fr(o,u,l,h,c,f,S.x,S.y)&&Ue(S.prev,S,S.next)>=0||(S=S.prevZ,T.x>=p&&T.x<=y&&T.y>=m&&T.y<=v&&T!==s&&T!==a&&Fr(o,u,l,h,c,f,T.x,T.y)&&Ue(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;S&&S.z>=g;){if(S.x>=p&&S.x<=y&&S.y>=m&&S.y<=v&&S!==s&&S!==a&&Fr(o,u,l,h,c,f,S.x,S.y)&&Ue(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;T&&T.z<=_;){if(T.x>=p&&T.x<=y&&T.y>=m&&T.y<=v&&T!==s&&T!==a&&Fr(o,u,l,h,c,f,T.x,T.y)&&Ue(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function gm(n,t){let e=n;do{let i=e.prev,s=e.next.next;!cr(i,s)&&of(i,e,e.next,s)&&ra(i,s)&&ra(s,i)&&(t.push(i.i,e.i,s.i),aa(e),aa(e.next),e=n=s),e=e.next}while(e!==n);return _s(e)}function vm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Tm(a,o)){let l=lf(a,o);a=_s(a,a.next),l=_s(l,l.next),sa(a,t,e,i,s,r,0),sa(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function xm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=rf(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Em(c))}s.sort(ym);for(let r=0;r<s.length;r++)e=_m(s[r],e);return e}function ym(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function _m(n,t){let e=bm(n,t);if(!e)return t;let i=lf(e,n);return _s(i,i.next),_s(e,e.next)}function bm(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(cr(n,e))return e;do{if(cr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&af(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);ra(e,n)&&(h<u||h===u&&(e.x>a.x||e.x===a.x&&Mm(a,e)))&&(a=e,u=h)}e=e.next}while(e!==o);return a}function Mm(n,t){return Ue(n.prev,n,t.prev)<0&&Ue(t.next,n,n.next)<0}function wm(n,t,e,i){let s=n;do s.z===0&&(s.z=iu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sm(s)}function Sm(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function iu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Em(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function af(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Fr(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&af(n,t,e,i,s,r,a,o)}function Tm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Am(n,t)&&(ra(n,t)&&ra(t,n)&&Rm(n,t)&&(Ue(n.prev,n,t.prev)||Ue(n,t.prev,t))||cr(n,t)&&Ue(n.prev,n,n.next)>0&&Ue(t.prev,t,t.next)>0)}function Ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function cr(n,t){return n.x===t.x&&n.y===t.y}function of(n,t,e,i){let s=lo(Ue(n,t,e)),r=lo(Ue(n,t,i)),a=lo(Ue(e,i,n)),o=lo(Ue(e,i,t));return!!(s!==r&&a!==o||s===0&&oo(n,e,t)||r===0&&oo(n,i,t)||a===0&&oo(e,n,i)||o===0&&oo(e,t,i))}function oo(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function lo(n){return n>0?1:n<0?-1:0}function Am(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&of(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ra(n,t){return Ue(n.prev,n,n.next)<0?Ue(n,t,n.next)>=0&&Ue(n,n.prev,t)>=0:Ue(n,t,n.prev)<0||Ue(n,n.next,t)<0}function Rm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function lf(n,t){let e=su(n.i,n.x,n.y),i=su(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function dd(n,t,e,i){let s=su(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function aa(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function su(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Cm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function fd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function pd(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}function Im(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}function Es(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(md(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(md(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hn(n){let t={};for(let e=0;e<n.length;e++){let i=Es(n[e]);for(let s in i)t[s]=i[s]}return t}function md(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Lm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ou(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ve.workingColorSpace}function Ys(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function co(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function uf(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Um(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function km(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=uf(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Um(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}function gd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function vd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}function xd(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}function Gu(n,t,e,i){let s=Xm(i);switch(e){case Tu:return n*t;case Ru:return n*t/s.components*s.byteLength;case sl:return n*t/s.components*s.byteLength;case $i:return n*t*2/s.components*s.byteLength;case rl:return n*t*2/s.components*s.byteLength;case Au:return n*t*3/s.components*s.byteLength;case Gn:return n*t*4/s.components*s.byteLength;case al:return n*t*4/s.components*s.byteLength;case xa:case ya:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _a:case ba:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ll:case ul:return Math.max(n,16)*Math.max(t,8)/4;case ol:case cl:return Math.max(n,8)*Math.max(t,8)/2;case hl:case dl:case pl:case ml:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case fl:case Ma:case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Il:case Ll:case Dl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Nl:case Ul:return Math.ceil(n/4)*Math.ceil(t/4)*8;case wa:case kl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Xm(n){switch(n){case In:case Mu:return{byteLength:1,components:1};case pr:case wu:case un:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case Ln:case el:case wn:return{byteLength:4,components:1};case Su:case Eu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var bd,lu,Md,fa,wd,dr,Jn,nn,Qe,bs,fr,pa,cu,uu,jo,Ms,Sd,Ed,Td,Ad,Rd,Qo,Cd,Pd,hu,ma,Id,Ld,Dd,Nd,Ud,kd,Fd,Od,Bd,vo,xo,yo,js,_o,bo,Mo,wo,du,zd,Gd,pi,fu,pu,mu,gu,vu,xu,yu,Jc,Hd,_u,Pi,Ki,ga,va,Qs,ci,So,ke,tl,bu,mn,Vd,mi,In,Mu,wu,pr,el,Ln,wn,un,nl,il,ws,Su,Eu,Tu,Au,Gn,hi,gi,Ru,sl,$i,rl,al,xa,ya,_a,ba,ol,ll,cl,ul,hl,dl,fl,pl,ml,Ma,gl,vl,xl,yl,_l,bl,Ml,wl,Sl,El,Tl,Al,Rl,Cl,Pl,Il,Ll,Dl,Nl,Ul,wa,kl,zr,Eo,po,jc,Qc,tu,eu,Wd,Cu,Xd,Ii,pn,Ai,Gr,Se,mo,qd,Yd,Kd,$d,Pu,Zd,Jd,Iu,Lu,jd,Du,Nu,Bn,Hr,Up,Bh,er,nf,di,on,wc,To,st,$e,L,Ec,zh,jt,Tc,Gh,Hh,ve,Fs,Ao,Gp,nr,Hp,Rc,gn,ie,Ro,cn,Vr,Co,fe,Os,Xn,Vp,Wp,Fi,Ba,Tn,Vh,Wh,fi,Wr,Xp,Xh,Bs,bi,za,Ir,qp,Yp,qh,Yh,Kh,$h,Kp,zs,Cc,Pc,Ic,$n,Ce,$p,ir,sf,qn,ls,xe,ln,ps,Yn,Mi,Dc,wi,Gs,Hs,Zh,Nc,Uc,kc,Fc,Oc,Bc,Xr,Ri,Si,Kn,Ga,Vs,Ws,Xs,Oi,Bi,cs,Lr,Ha,Va,us,Zp,qe,Wa,Jp,Ee,ms,gs,pe,jp,Dr,Gc,Gi,Qp,On,Hc,qs,An,Nr,oi,Xa,qa,Pe,Vc,tm,em,Rn,nm,vs,Ei,Wc,Ya,Ka,qr,sr,Jh,hs,$a,jh,Za,Ja,ja,Qh,td,ed,Qa,to,eo,Xc,no,nd,io,Ne,Ur,id,sd,rd,kr,ro,qc,ad,Yc,Yr,rr,Kr,od,sm,$r,ar,ds,rm,ao,xs,ld,Po,Zr,Zn,Jr,jr,zn,ys,Mn,Io,Cn,or,Lo,cd,ud,Kc,$c,Zc,Do,Qr,No,ta,Uo,ea,ko,na,nu,Fo,ia,lr,ru,fs,oa,Pm,la,Ci,Hi,Vi,cf,Dm,Nm,Ve,Oo,Bo,zo,Wi,Go,Ho,Vo,Wo,Pn,Xi,Xo,qo,Yo,ca,qi,Ko,go,$o,Ol,ur,Ks,Zo,ua,uo,ho,li,ha,zi,yd,_d,Ye,hr,da,$s,Zs,Yi,Jo,Bu,Fm,zu,Om,Bm,zm,Gm,Hm,Vm,Wm,fo,au,De,A_,ou,Hu=ai(()=>{bd=0,lu=1,Md=2,fa=1,wd=2,dr=3,Jn=0,nn=1,Qe=2,bs=0,fr=1,pa=2,cu=3,uu=4,jo=5,Ms=100,Sd=101,Ed=102,Td=103,Ad=104,Rd=200,Qo=201,Cd=202,Pd=203,hu=204,ma=205,Id=206,Ld=207,Dd=208,Nd=209,Ud=210,kd=211,Fd=212,Od=213,Bd=214,vo=0,xo=1,yo=2,js=3,_o=4,bo=5,Mo=6,wo=7,du=0,zd=1,Gd=2,pi=0,fu=1,pu=2,mu=3,gu=4,vu=5,xu=6,yu=7,Jc="attached",Hd="detached",_u=300,Pi=301,Ki=302,ga=303,va=304,Qs=1e3,ci=1001,So=1002,ke=1003,tl=1004,bu=1005,mn=1006,Vd=1007,mi=1008,In=1009,Mu=1010,wu=1011,pr=1012,el=1013,Ln=1014,wn=1015,un=1016,nl=1017,il=1018,ws=1020,Su=35902,Eu=35899,Tu=1021,Au=1022,Gn=1023,hi=1026,gi=1027,Ru=1028,sl=1029,$i=1030,rl=1031,al=1033,xa=33776,ya=33777,_a=33778,ba=33779,ol=35840,ll=35841,cl=35842,ul=35843,hl=36196,dl=37492,fl=37496,pl=37488,ml=37489,Ma=37490,gl=37491,vl=37808,xl=37809,yl=37810,_l=37811,bl=37812,Ml=37813,wl=37814,Sl=37815,El=37816,Tl=37817,Al=37818,Rl=37819,Cl=37820,Pl=37821,Il=36492,Ll=36494,Dl=36495,Nl=36283,Ul=36284,wa=36285,kl=36286,zr=2300,Eo=2301,po=2302,jc=2303,Qc=2400,tu=2401,eu=2402,Wd=3200,Cu=0,Xd=1,Ii="",pn="srgb",Ai="srgb-linear",Gr="linear",Se="srgb",mo=7680,qd=519,Yd=512,Kd=513,$d=514,Pu=515,Zd=516,Jd=517,Iu=518,Lu=519,jd=35044,Du=35048,Nu="300 es",Bn=2e3,Hr=2001;Up={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Up.Float16Array=Float16Array);Bh={},er=null;nf={[vo]:vo,[yo]:Mo,[_o]:_o,[js]:bo,[xo]:xo,[Mo]:yo,[wo]:wo,[bo]:js},di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},on=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wc=Math.PI/180,To=180/Math.PI;st=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],m=r[a+2],y=r[a+3];if(h!==y||l!==f||c!==p||u!==m){let v=l*f+c*p+u*m+h*y;v<0&&(f=-f,p=-p,m=-m,y=-y,v=-v);let g=1-o;if(v<.9995){let _=Math.acos(v),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,h=h*g+y*o}else{l=l*g+f*o,c=c*g+p*o,u=u*g+m*o,h=h*g+y*o;let _=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=_,c*=_,u*=_,h*=_}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+u*h+l*p-c*f,t[e+1]=l*m+u*f+c*h-o*p,t[e+2]=c*m+u*p+o*f-l*h,t[e+3]=u*m-o*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),h=o(r/2),f=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h+f*p*m;break;case"YZX":this._x=f*u*h+c*p*m,this._y=c*p*h+f*u*m,this._z=c*u*m-f*p*h,this._w=c*u*h-f*p*m;break;case"XZY":this._x=f*u*h-c*p*m,this._y=c*p*h-f*u*m,this._z=c*u*m+f*p*h,this._w=c*u*h+f*p*m;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(zh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(zh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*u,this.y=i+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ec.copy(this).projectOnVector(t),this.sub(Ec)}reflect(t){return this.sub(Ec.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ec=new L,zh=new $e,jt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],m=i[8],y=s[0],v=s[3],g=s[6],_=s[1],S=s[4],T=s[7],A=s[2],b=s[5],x=s[8];return r[0]=a*y+o*_+l*A,r[3]=a*v+o*S+l*b,r[6]=a*g+o*T+l*x,r[1]=c*y+u*_+h*A,r[4]=c*v+u*S+h*b,r[7]=c*g+u*T+h*x,r[2]=f*y+p*_+m*A,r[5]=f*v+p*S+m*b,r[8]=f*g+p*T+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=u*a-o*c,f=o*l-u*r,p=c*r-a*l,m=e*h+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=h*y,t[1]=(s*c-u*i)*y,t[2]=(o*i-s*a)*y,t[3]=f*y,t[4]=(u*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=p*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ui("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return ui("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return ui("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Tc=new jt,Gh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ve=zp();Ao=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fs===void 0&&(Fs=tr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Fs}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ti(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ti(e[i]/255)*255):e[i]=Ti(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Gp=0,nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ss(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ac(s[a].image)):r.push(Ac(s[a]))}else r=Ac(s);i.url=r}return e||(t.images[this.uuid]=i),i}};Hp=0,Rc=new L,gn=class n extends di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ci,s=ci,r=mn,a=mi,o=Gn,l=In,c=n.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ss(),this.name="",this.source=new nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rc).x}get height(){return this.source.getSize(Rc).y}get depth(){return this.source.getSize(Rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qs:t.x=t.x-Math.floor(t.x);break;case ci:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qs:t.y=t.y-Math.floor(t.y);break;case ci:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=_u;gn.DEFAULT_ANISOTROPY=1;ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],m=l[9],y=l[2],v=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-y)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+y)<.1&&Math.abs(m+v)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,T=(p+1)/2,A=(g+1)/2,b=(u+f)/4,x=(h+y)/4,w=(m+v)/4;return S>T&&S>A?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=x/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=b/s,r=w/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=x/r,s=w/r),this.set(i,s,r,e),this}let _=Math.sqrt((v-m)*(v-m)+(h-y)*(h-y)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(v-m)/_,this.y=(h-y)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ie(0,0,t,e),this.scissorTest=!1,this.viewport=new ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new nr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},cn=class extends Ro{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Vr=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Co=class extends gn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}},fe=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,c,u,h,f,p,m,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,u,h,f,p,m,y,v)}set(t,e,i,s,r,a,o,l,c,u,h,f,p,m,y,v){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=m,g[11]=y,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let f=a*u,p=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+m*c,e[5]=f-y*c,e[9]=-o*l,e[2]=y-f*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*u,p=l*h,m=c*u,y=c*h;e[0]=f+y*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=p*o-m,e[6]=y+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*u,p=l*h,m=c*u,y=c*h;e[0]=f-y*o,e[4]=-a*h,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*u,e[9]=y-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*u,p=a*h,m=o*u,y=o*h;e[0]=l*u,e[4]=m*c-p,e[8]=f*c+y,e[1]=l*h,e[5]=y*c+f,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=y-f*h,e[8]=m*h+p,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=p*h+m,e[10]=f-y*h}else if(t.order==="XZY"){let f=a*l,p=a*c,m=o*l,y=o*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+y,e[5]=a*u,e[9]=p*h-m,e[2]=m*h-p,e[6]=o*u,e[10]=y*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vp,t,Wp)}lookAt(t,e,i){let s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),Fi.crossVectors(i,Tn),Fi.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),Fi.crossVectors(i,Tn)),Fi.normalize(),Ba.crossVectors(Tn,Fi),s[0]=Fi.x,s[4]=Ba.x,s[8]=Tn.x,s[1]=Fi.y,s[5]=Ba.y,s[9]=Tn.y,s[2]=Fi.z,s[6]=Ba.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],m=i[2],y=i[6],v=i[10],g=i[14],_=i[3],S=i[7],T=i[11],A=i[15],b=s[0],x=s[4],w=s[8],I=s[12],C=s[1],U=s[5],F=s[9],k=s[13],O=s[2],H=s[6],Y=s[10],V=s[14],Q=s[3],X=s[7],tt=s[11],ft=s[15];return r[0]=a*b+o*C+l*O+c*Q,r[4]=a*x+o*U+l*H+c*X,r[8]=a*w+o*F+l*Y+c*tt,r[12]=a*I+o*k+l*V+c*ft,r[1]=u*b+h*C+f*O+p*Q,r[5]=u*x+h*U+f*H+p*X,r[9]=u*w+h*F+f*Y+p*tt,r[13]=u*I+h*k+f*V+p*ft,r[2]=m*b+y*C+v*O+g*Q,r[6]=m*x+y*U+v*H+g*X,r[10]=m*w+y*F+v*Y+g*tt,r[14]=m*I+y*k+v*V+g*ft,r[3]=_*b+S*C+T*O+A*Q,r[7]=_*x+S*U+T*H+A*X,r[11]=_*w+S*F+T*Y+A*tt,r[15]=_*I+S*k+T*V+A*ft,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],m=t[3],y=t[7],v=t[11],g=t[15],_=l*p-c*f,S=o*p-c*h,T=o*f-l*h,A=a*p-c*u,b=a*f-l*u,x=a*h-o*u;return e*(y*_-v*S+g*T)-i*(m*_-v*A+g*b)+s*(m*S-y*A+g*x)-r*(m*T-y*b+v*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],m=t[12],y=t[13],v=t[14],g=t[15],_=e*o-i*a,S=e*l-s*a,T=e*c-r*a,A=i*l-s*o,b=i*c-r*o,x=s*c-r*l,w=u*y-h*m,I=u*v-f*m,C=u*g-p*m,U=h*v-f*y,F=h*g-p*y,k=f*g-p*v,O=_*k-S*F+T*U+A*C-b*I+x*w;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/O;return t[0]=(o*k-l*F+c*U)*H,t[1]=(s*F-i*k-r*U)*H,t[2]=(y*x-v*b+g*A)*H,t[3]=(f*b-h*x-p*A)*H,t[4]=(l*C-a*k-c*I)*H,t[5]=(e*k-s*C+r*I)*H,t[6]=(v*T-m*x-g*S)*H,t[7]=(u*x-f*T+p*S)*H,t[8]=(a*F-o*C+c*w)*H,t[9]=(i*C-e*F-r*w)*H,t[10]=(m*b-y*T+g*_)*H,t[11]=(h*T-u*b-p*_)*H,t[12]=(o*I-a*U-l*w)*H,t[13]=(e*U-i*I+s*w)*H,t[14]=(y*S-m*A-v*_)*H,t[15]=(u*A-h*S+f*_)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,h=o+o,f=r*c,p=r*u,m=r*h,y=a*u,v=a*h,g=o*h,_=l*c,S=l*u,T=l*h,A=i.x,b=i.y,x=i.z;return s[0]=(1-(y+g))*A,s[1]=(p+T)*A,s[2]=(m-S)*A,s[3]=0,s[4]=(p-T)*b,s[5]=(1-(f+g))*b,s[6]=(v+_)*b,s[7]=0,s[8]=(m+S)*x,s[9]=(v-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xn.copy(this);let c=1/a,u=1/o,h=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=u,Xn.elements[5]*=u,Xn.elements[6]*=u,Xn.elements[8]*=h,Xn.elements[9]*=h,Xn.elements[10]*=h,e.setFromRotationMatrix(Xn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Bn,l=!1){let c=this.elements,u=2*r/(e-t),h=2*r/(i-s),f=(e+t)/(e-t),p=(i+s)/(i-s),m,y;if(l)m=r/(a-r),y=a*r/(a-r);else if(o===Bn)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Hr)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Bn,l=!1){let c=this.elements,u=2/(e-t),h=2/(i-s),f=-(e+t)/(e-t),p=-(i+s)/(i-s),m,y;if(l)m=1/(a-r),y=a/(a-r);else if(o===Bn)m=-2/(a-r),y=-(a+r)/(a-r);else if(o===Hr)m=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Os=new L,Xn=new fe,Vp=new L(0,0,0),Wp=new L(1,1,1),Fi=new L,Ba=new L,Tn=new L,Vh=new fe,Wh=new $e,fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wh.setFromEuler(this),this.setFromQuaternion(Wh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,Xh=new L,Bs=new $e,bi=new fe,za=new L,Ir=new L,qp=new L,Yp=new $e,qh=new L(1,0,0),Yh=new L(0,1,0),Kh=new L(0,0,1),$h={type:"added"},Kp={type:"removed"},zs={type:"childadded",child:null},Cc={type:"childremoved",child:null},Pc=!0,Ic=!0,$n=class n extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new fi,i=new $e,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new jt}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=Pc,this.matrixWorldAutoUpdate=Ic,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(qh,t)}rotateY(t){return this.rotateOnAxis(Yh,t)}rotateZ(t){return this.rotateOnAxis(Kh,t)}translateOnAxis(t,e){return Xh.copy(t).applyQuaternion(this.quaternion),this.position.add(Xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qh,t)}translateY(t){return this.translateOnAxis(Yh,t)}translateZ(t){return this.translateOnAxis(Kh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?za.copy(t):za.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ir.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Ir,za,this.up):bi.lookAt(za,Ir,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(bi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Xt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),zs.child=t,this.dispatchEvent(zs),zs.child=null):Xt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kp),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ir,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Pc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ui('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ic=t}};$n.DEFAULT_UP=new L(0,1,0);Ce=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},$p={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let v=e.getJointPose(y,i),g=this._getHandJoint(c,y);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;c.inputState.pinching&&f>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent($p)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},ls={h:0,s:0,l:0};xe=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ve.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ve.workingColorSpace){return this.r=t,this.g=e,this.b=i,ve.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ve.workingColorSpace){if(t=Fp(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Lc(a,r,t+1/3),this.g=Lc(a,r,t),this.b=Lc(a,r,t-1/3)}return ve.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let i=sf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}copyLinearToSRGB(t){return this.r=Js(t.r),this.g=Js(t.g),this.b=Js(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ve.workingToColorSpace(ln.copy(this),t),Math.round(de(ln.r*255,0,255))*65536+Math.round(de(ln.g*255,0,255))*256+Math.round(de(ln.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ve.workingColorSpace){ve.workingToColorSpace(ln.copy(this),e);let i=ln.r,s=ln.g,r=ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=ve.workingColorSpace){return ve.workingToColorSpace(ln.copy(this),e),t.r=ln.r,t.g=ln.g,t.b=ln.b,t}getStyle(t=pn){ve.workingToColorSpace(ln.copy(this),t);let e=ln.r,i=ln.g,s=ln.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(ls),qn.s===0&&(qn.h=ls.h),ls.s===0&&(ls.h=qn.h);let i=Sc(qn.h,ls.h,e),s=Sc(qn.s,ls.s,e),r=Sc(qn.l,ls.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ln=new xe;xe.NAMES=sf;ps=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentIntensity=1,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Yn=new L,Mi=new L,Dc=new L,wi=new L,Gs=new L,Hs=new L,Zh=new L,Nc=new L,Uc=new L,kc=new L,Fc=new ie,Oc=new ie,Bc=new ie,Xr=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Yn.subVectors(t,e),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Yn.subVectors(s,e),Mi.subVectors(i,e),Dc.subVectors(t,e);let a=Yn.dot(Yn),o=Yn.dot(Mi),l=Yn.dot(Dc),c=Mi.dot(Mi),u=Mi.dot(Dc),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(c*l-o*u)*f,m=(a*u-o*l)*f;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(a,wi.y),l.addScaledVector(o,wi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Fc.setScalar(0),Oc.setScalar(0),Bc.setScalar(0),Fc.fromBufferAttribute(t,e),Oc.fromBufferAttribute(t,i),Bc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Fc,r.x),a.addScaledVector(Oc,r.y),a.addScaledVector(Bc,r.z),a}static isFrontFacing(t,e,i,s){return Yn.subVectors(i,e),Mi.subVectors(t,e),Yn.cross(Mi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Yn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),Yn.cross(Mi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,i),Hs.subVectors(r,i),Nc.subVectors(t,i);let l=Gs.dot(Nc),c=Hs.dot(Nc);if(l<=0&&c<=0)return e.copy(i);Uc.subVectors(t,s);let u=Gs.dot(Uc),h=Hs.dot(Uc);if(u>=0&&h<=u)return e.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(i).addScaledVector(Gs,a);kc.subVectors(t,r);let p=Gs.dot(kc),m=Hs.dot(kc);if(m>=0&&p<=m)return e.copy(r);let y=p*c-l*m;if(y<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Hs,o);let v=u*m-p*h;if(v<=0&&h-u>=0&&p-m>=0)return Zh.subVectors(r,s),o=(h-u)/(h-u+(p-m)),e.copy(s).addScaledVector(Zh,o);let g=1/(v+y+f);return a=y*g,o=f*g,e.copy(i).addScaledVector(Gs,a).addScaledVector(Hs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Kn):Kn.fromBufferAttribute(r,a),Kn.applyMatrix4(t.matrixWorld),this.expandByPoint(Kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Kn),Kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Lr),Ha.subVectors(this.max,Lr),Vs.subVectors(t.a,Lr),Ws.subVectors(t.b,Lr),Xs.subVectors(t.c,Lr),!zc(Zp,Vs,Ws,Xs,Ha)))return!1;Oi.subVectors(Ws,Vs),Bi.subVectors(Xs,Ws),cs.subVectors(Vs,Xs);let e=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-cs.z,cs.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,cs.z,0,-cs.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-cs.y,cs.x,0];return zc(e,Vs,Ws,Xs,Ha)?(Va.crossVectors(Oi,Bi),e=[Va.x,Va.y,Va.z],zc(e,Vs,Ws,Xs,Ha)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Si[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Si[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Si[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Si[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Si[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Si[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Si[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Si[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Si),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Si=[new L,new L,new L,new L,new L,new L,new L,new L],Kn=new L,Ga=new Ri,Vs=new L,Ws=new L,Xs=new L,Oi=new L,Bi=new L,cs=new L,Lr=new L,Ha=new L,Va=new L,us=new L,Zp=[1,0,0,0,1,0,0,0,1];qe=new L,Wa=new st,Jp=0,Ee=class extends di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=jd,this.updateRanges=[],this.gpuType=wn,this.version=0,this._normalizationScale=t!==void 0?ku(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.array)}},ms=class extends Ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}},gs=class extends Ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}},pe=class extends Ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},jp=new Ri,Dr=new L,Gc=new L,Gi=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):jp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);let e=Dr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Dr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Gc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Gc)),this.expandByPoint(Dr.copy(t.center).sub(Gc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qp=0,On=new fe,Hc=new $n,qs=new L,An=new Ri,Nr=new Ri,oi=new L,Xa=new L,qa=new L,Pe=class n extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?gs:ms)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new jt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return On.makeRotationFromQuaternion(t),this.applyMatrix4(On),this}rotateX(t){return On.makeRotationX(t),this.applyMatrix4(On),this}rotateY(t){return On.makeRotationY(t),this.applyMatrix4(On),this}rotateZ(t){return On.makeRotationZ(t),this.applyMatrix4(On),this}translate(t,e,i){return On.makeTranslation(t,e,i),this.applyMatrix4(On),this}scale(t,e,i){return On.makeScale(t,e,i),this.applyMatrix4(On),this}lookAt(t){return Hc.lookAt(t),Hc.updateMatrix(),this.applyMatrix4(Hc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Xa.addVectors(this.boundingBox.min,An.min),qa.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Xa),this.boundingBox.expandByPoint(qa)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Nr.setFromBufferAttribute(o),this.morphTargetsRelative?(Xa.addVectors(An.min,Nr.min),qa.addVectors(An.max,Nr.max),An.expandByPoint(Xa),An.expandByPoint(qa)):(An.expandByPoint(Nr.min),An.expandByPoint(Nr.max))}An.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)oi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(oi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)oi.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(t,c),oi.add(qs)),s=Math.max(s,i.distanceToSquared(oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ee(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new L,l[I]=new L;let u=new L,h=new L,f=new L,p=new st,m=new st,y=new st,v=new L,g=new L;function _(I,C,U){c[I]=c[C]=c[U]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,U),h.sub(u),f.sub(u),m.sub(p),y.sub(p);let F=1/(m.x*y.y-y.x*m.y);isFinite(F)&&(v.copy(h).multiplyScalar(y.y).addScaledVector(f,-m.y).multiplyScalar(F),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-y.x).multiplyScalar(F),o[I].add(v),o[C].add(v),o[U].add(v),l[I].add(g),l[C].add(g),l[U].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,C=S.length;I<C;++I){let U=S[I],F=U.start,k=U.count;for(let O=F,H=Math.min(t.count,F+k);O<H;O+=3)_(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let T=new L,A=new L,b=new L,x=new L;function w(I){b.fromBufferAttribute(s,I),x.copy(b);let C=o[I];T.copy(C),T.sub(b.multiplyScalar(b.dot(C))).normalize(),T.lengthSq()===0&&(Math.abs(x.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(x,T).normalize()),A.crossVectors(x,C);let F=A.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,F)}for(let I=0,C=i.count;I<C;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,u=new L,h=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let m=t.getX(f+0),y=t.getX(f+1),v=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,v),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)oi.fromBufferAttribute(t,e),oi.normalize(),t.setXYZ(e,oi.x,oi.y,oi.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),p=0,m=0;for(let y=0,v=l.length;y<v;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*u;for(let g=0;g<u;g++)f[m++]=c[p++]}return new Ee(f,u,h)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=t(f,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Vc=new L,tm=new L,em=new jt,Rn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Vc.subVectors(i,e).cross(tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Vc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||em.getNormalMatrix(t),s=this.coplanarPoint(Vc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nm=0,vs=class extends di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ss(),this.name="",this.type="Material",this.blending=fr,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hu,this.blendDst=ma,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=mo,this.stencilZFail=mo,this.stencilZPass=mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Rn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ei=new L,Wc=new L,Ya=new L,Ka=new L,qr=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Wc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Ka.copy(this.origin).sub(Wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ya),o=Ka.dot(this.direction),l=-Ka.dot(Ya),c=Ka.lengthSq(),u=Math.abs(1-a*a),h,f,p,m;if(u>0)if(h=a*l-o,f=a*o-l,m=r*u,h>=0)if(f>=-m)if(f<=m){let y=1/u;h*=y,f*=y,p=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=m?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Wc).addScaledVector(Ya,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,h=t.x-a.x,f=t.y-a.y,p=t.z-a.z,m=e.x-a.x,y=e.y-a.y,v=e.z-a.z,g=i.x-a.x,_=i.y-a.y,S=i.z-a.z,T=Math.abs(l),A=Math.abs(c),b=Math.abs(u),x,w,I,C,U,F,k,O,H,Y,V,Q;if(T>=A&&T>=b?(I=l,F=h,H=m,Q=g,l>=0?(x=c,w=u,C=f,U=p,k=y,O=v,Y=_,V=S):(x=u,w=c,C=p,U=f,k=v,O=y,Y=S,V=_)):A>=b?(I=c,F=f,H=y,Q=_,c>=0?(x=u,w=l,C=p,U=h,k=v,O=m,Y=S,V=g):(x=l,w=u,C=h,U=p,k=m,O=v,Y=g,V=S)):(I=u,F=p,H=v,Q=S,u>=0?(x=l,w=c,C=h,U=f,k=m,O=y,Y=g,V=_):(x=c,w=l,C=f,U=h,k=y,O=m,Y=_,V=g)),I===0)return null;let X=x/I,tt=w/I,ft=1/I,Et=C-X*F,Qt=U-tt*F,K=k-X*H,yt=O-tt*H,Ct=Y-X*Q,zt=V-tt*Q,_t=Ct*yt-zt*K,Gt=Et*zt-Qt*Ct,Ie=K*Qt-yt*Et;if(s){if(_t<0||Gt<0||Ie<0)return null}else if((_t<0||Gt<0||Ie<0)&&(_t>0||Gt>0||Ie>0))return null;let Vt=_t+Gt+Ie;if(Vt===0)return null;let oe=ft*(_t*F+Gt*H+Ie*Q);return(Vt>0?oe<0:oe>0)?null:this.at(oe/Vt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sr=class extends vs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=du,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new fe,hs=new qr,$a=new Gi,jh=new L,Za=new L,Ja=new L,ja=new L,Qh=new L,td=new L,ed=new L,Qa=new st,to=new st,eo=new st,Xc=new ie,no=new ie,nd=new L,io=new L,Ne=class extends $n{constructor(t=new Pe,e=new sr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){no.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=l[c];h!==0&&(Xc.fromBufferAttribute(a[c],e),o?no.addScaledVector(Xc,h):no.addScaledVector(Xc.sub(i),h))}i.add(no)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(r),hs.copy(t.ray).recast(t.near),!($a.containsPoint(hs.origin)===!1&&(hs.intersectSphere($a,jh)===null||hs.origin.distanceToSquared(jh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),hs.copy(t.ray).applyMatrix4(Jh),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,hs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let v=f[m],g=a[v.materialIndex],_=Math.max(v.start,p.start),S=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let T=_,A=S;T<A;T+=3){let b=o.getX(T),x=o.getX(T+1),w=o.getX(T+2);s=so(this,g,t,i,c,u,h,b,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let v=m,g=y;v<g;v+=3){let _=o.getX(v),S=o.getX(v+1),T=o.getX(v+2);s=so(this,a,t,i,c,u,h,_,S,T),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,y=f.length;m<y;m++){let v=f[m],g=a[v.materialIndex],_=Math.max(v.start,p.start),S=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let T=_,A=S;T<A;T+=3){let b=T,x=T+1,w=T+2;s=so(this,g,t,i,c,u,h,b,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let v=m,g=y;v<g;v+=3){let _=v,S=v+1,T=v+2;s=so(this,a,t,i,c,u,h,_,S,T),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};Ur=new ie,id=new ie,sd=new ie,rd=new ie,kr=new ie,ro=new L,qc=new Gi,ad=new fe,Yc=new qr,Yr=class extends Ne{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jc,this.bindMatrix=new fe,this.bindMatrixInverse=new fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ri),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ro),this.boundingBox.expandByPoint(ro)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,ro),this.boundingSphere.expandByPoint(ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qc.copy(this.boundingSphere),qc.applyMatrix4(s),t.ray.intersectsSphere(qc)!==!1&&(ad.copy(s).invert(),Yc.copy(t.ray).applyMatrix4(ad),!(this.boundingBox!==null&&Yc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Yc)))}getVertexAttribute(t,e,i){return super.getVertexAttribute(t,e,i),t==="position"?this.applyBoneTransform(e,i):(t==="normal"||t==="tangent")&&(kr.set(i.x,i.y,i.z,0),this.applyBoneTransform(e,kr),i.x=kr.x,i.y=kr.y,i.z=kr.z),i}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new ie,e=this.geometry.attributes.skinWeight;for(let i=0,s=e.count;i<s;i++){t.fromBufferAttribute(e,i);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():Ht("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let i=this.skeleton,s=this.geometry;id.fromBufferAttribute(s.attributes.skinIndex,t),sd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Ur.copy(e),e.set(0,0,0,0)):(Ur.set(e.x,e.y,e.z,1),e.set(0,0,0)),Ur.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sd.getComponent(r);if(a!==0){let o=id.getComponent(r);rd.copy(Ur).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),e.addScaledVector(rd,a)}}return e.isVector4&&(e.w=Ur.w),e.applyMatrix4(this.bindMatrixInverse)}},rr=class extends $n{constructor(){super(),this.isBone=!0,this.type="Bone"}},Kr=class extends gn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=ke,u=ke,h,f){super(null,a,o,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},od=new fe,sm=new fe,$r=class n{constructor(t=[],e=[]){this.uuid=Ss(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Ht("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new fe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let i=new fe;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let t=this.bones,e=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:sm;od.multiplyMatrices(o,e[r]),od.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let i=new Kr(e,t,t,Gn,wn);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,s=t.bones.length;i<s;i++){let r=t.bones[i],a=e[r];a===void 0&&(Ht("Skeleton: No bone found with UUID:",r),a=new rr),this.bones.push(a),this.boneInverses.push(new fe().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,i=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=i[s];t.boneInverses.push(o.toArray())}return t}},ar=class extends Ee{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ds=new Gi,rm=new st(.5,.5),ao=new L,xs=class{constructor(t=new Rn,e=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Bn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],y=r[9],v=r[10],g=r[11],_=r[12],S=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-a,p-u,g-m,A-_).normalize(),s[1].setComponents(c+a,p+u,g+m,A+_).normalize(),s[2].setComponents(c+o,p+h,g+y,A+S).normalize(),s[3].setComponents(c-o,p-h,g-y,A-S).normalize(),i)s[4].setComponents(l,f,v,T).normalize(),s[5].setComponents(c-l,p-f,g-v,A-T).normalize();else if(s[4].setComponents(c-l,p-f,g-v,A-T).normalize(),e===Bn)s[5].setComponents(c+l,p+f,g+v,A+T).normalize();else if(e===Hr)s[5].setComponents(l,f,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(t){ds.center.set(0,0,0);let e=rm.distanceTo(t.center);return ds.radius=.7071067811865476+e,ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ld=new fe,Po=class n{constructor(){this.coordinateSystem=Bn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new xs),i[s].setFromProjectionMatrix(ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new xs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}},Zr=class extends gn{constructor(t=[],e=Pi,i,s,r,a,o,l,c,u){super(t,e,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zn=class extends gn{constructor(t,e,i=Ln,s,r,a,o=ke,l=ke,c,u=hi,h=1){if(u!==hi&&u!==gi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:h};super(f,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Jr=class extends Zn{constructor(t,e=Ln,i=Pi,s,r,a=ke,o=ke,l,c=hi){let u={width:t,height:t,depth:1},h=[u,u,u,u,u,u];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},jr=class extends gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class n extends Pe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(h,2));function m(y,v,g,_,S,T,A,b,x,w,I){let C=T/x,U=A/w,F=T/2,k=A/2,O=b/2,H=x+1,Y=w+1,V=0,Q=0,X=new L;for(let tt=0;tt<Y;tt++){let ft=tt*U-k;for(let Et=0;Et<H;Et++){let Qt=Et*C-F;X[y]=Qt*_,X[v]=ft*S,X[g]=O,c.push(X.x,X.y,X.z),X[y]=0,X[v]=0,X[g]=b>0?1:-1,u.push(X.x,X.y,X.z),h.push(Et/x),h.push(1-tt/w),V+=1}}for(let tt=0;tt<w;tt++)for(let ft=0;ft<x;ft++){let Et=f+ft+H*tt,Qt=f+ft+H*(tt+1),K=f+(ft+1)+H*(tt+1),yt=f+(ft+1)+H*tt;l.push(Et,Qt,yt),l.push(Qt,K,yt),Q+=6}o.addGroup(p,Q,I),p+=Q,f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ys=class n extends Pe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,u=new st;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=e;h++,f+=3){let p=i+h/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Mn=class n extends Pe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],m=0,y=[],v=i/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new pe(h,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function _(){let T=new L,A=new L,b=0,x=(e-t)/i;for(let w=0;w<=r;w++){let I=[],C=w/r,U=C*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,O=k*l+o,H=Math.sin(O),Y=Math.cos(O);A.x=U*H,A.y=-C*i+v,A.z=U*Y,h.push(A.x,A.y,A.z),T.set(H,x,Y).normalize(),f.push(T.x,T.y,T.z),p.push(k,1-C),I.push(m++)}y.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let C=y[I][w],U=y[I+1][w],F=y[I+1][w+1],k=y[I][w+1];(t>0||I!==0)&&(u.push(C,U,k),b+=3),(e>0||I!==r-1)&&(u.push(U,F,k),b+=3)}c.addGroup(g,b,0),g+=b}function S(T){let A=m,b=new st,x=new L,w=0,I=T===!0?t:e,C=T===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,v*C,0),f.push(0,C,0),p.push(.5,.5),m++;let U=m;for(let F=0;F<=s;F++){let O=F/s*l+o,H=Math.cos(O),Y=Math.sin(O);x.x=I*Y,x.y=v*C,x.z=I*H,h.push(x.x,x.y,x.z),f.push(0,C,0),b.x=H*.5+.5,b.y=Y*.5*C+.5,p.push(b.x,b.y),m++}for(let F=0;F<s;F++){let k=A+F,O=U+F;T===!0?u.push(O,O+1,k):u.push(O+1,O,k),w+=3}c.addGroup(g,w,T===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Io=class n extends Pe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),u(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let S=new L,T=new L,A=new L;for(let b=0;b<e.length;b+=3)p(e[b+0],S),p(e[b+1],T),p(e[b+2],A),l(S,T,A,_)}function l(_,S,T,A){let b=A+1,x=[];for(let w=0;w<=b;w++){x[w]=[];let I=_.clone().lerp(T,w/b),C=S.clone().lerp(T,w/b),U=b-w;for(let F=0;F<=U;F++)F===0&&w===b?x[w][F]=I:x[w][F]=I.clone().lerp(C,F/U)}for(let w=0;w<b;w++)for(let I=0;I<2*(b-w)-1;I++){let C=Math.floor(I/2);I%2===0?(f(x[w][C+1]),f(x[w+1][C]),f(x[w][C])):(f(x[w][C+1]),f(x[w+1][C+1]),f(x[w+1][C]))}}function c(_){let S=new L;for(let T=0;T<r.length;T+=3)S.x=r[T+0],S.y=r[T+1],S.z=r[T+2],S.normalize().multiplyScalar(_),r[T+0]=S.x,r[T+1]=S.y,r[T+2]=S.z}function u(){let _=new L;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let T=v(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;a.push(T,1-A)}m(),h()}function h(){for(let _=0;_<a.length;_+=6){let S=a[_+0],T=a[_+2],A=a[_+4],b=Math.max(S,T,A),x=Math.min(S,T,A);b>.9&&x<.1&&(S<.2&&(a[_+0]+=1),T<.2&&(a[_+2]+=1),A<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,S){let T=_*3;S.x=t[T+0],S.y=t[T+1],S.z=t[T+2]}function m(){let _=new L,S=new L,T=new L,A=new L,b=new st,x=new st,w=new st;for(let I=0,C=0;I<r.length;I+=9,C+=6){_.set(r[I+0],r[I+1],r[I+2]),S.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),b.set(a[C+0],a[C+1]),x.set(a[C+2],a[C+3]),w.set(a[C+4],a[C+5]),A.copy(_).add(S).add(T).divideScalar(3);let U=v(A);y(b,C+0,_,U),y(x,C+2,S,U),y(w,C+4,T,U)}}function y(_,S,T,A){A<0&&_.x===1&&(a[S]=_.x-1),T.x===0&&T.z===0&&(a[S]=A/2/Math.PI+.5)}function v(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ht("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new st:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new fe;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(de(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(de(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends Cn{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*u-p*h+this.aX,c=f*h+p*u+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Lo=class extends or{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};cd=new L,ud=new L,Kc=new Fu,$c=new Fu,Zc=new Fu,Do=class extends Cn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(ud.subVectors(s[0],s[1]).add(s[0]),c=ud);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(cd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=cd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(h),p),y=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);y<1e-4&&(y=1),m<1e-4&&(m=y),v<1e-4&&(v=y),Kc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,m,y,v),$c.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,m,y,v),Zc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,m,y,v)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),$c.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Zc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Kc.calc(l),$c.calc(l),Zc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};Qr=class extends Cn{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends Cn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Br(t,s.x,r.x,a.x,o.x),Br(t,s.y,r.y,a.y,o.y),Br(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ta=class extends Cn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends Cn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends Cn{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Cn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Or(t,s.x,r.x,a.x),Or(t,s.y,r.y,a.y),Or(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},na=class extends Cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(hd(o,l.x,c.x,u.x,h.x),hd(o,l.y,c.y,u.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},nu=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Do,CubicBezierCurve:Qr,CubicBezierCurve3:No,EllipseCurve:or,LineCurve:ta,LineCurve3:Uo,QuadraticBezierCurve:ea,QuadraticBezierCurve3:ko,SplineCurve:na}),Fo=class extends Cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(e.push(u),i=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new nu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ia=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ta(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ea(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Qr(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new na(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new or(t,e,i,s,r,a,o,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class extends ia{constructor(t){super(t),this.uuid=Ss(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ia().fromJSON(s))}return this}};ru=class{static triangulate(t,e,i=2){return fm(t,e,i)}},fs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];fd(t),pd(i,t);let a=t.length;e.forEach(fd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,pd(i,e[l]);let o=ru.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};oa=class n extends Pe{constructor(t=new lr([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new pe(s,3)),this.setAttribute("uv",new pe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,h=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Pm,S,T=!1,A,b,x,w;if(g){S=g.getSpacedPoints(u),T=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,j),b=new L,x=new L,w=new L}f||(v=0,p=0,m=0,y=0);let I=o.extractPoints(c),C=I.shape,U=I.holes;!fs.isClockWise(C)&&(C=C.reverse());for(let j=0,ht=U.length;j<ht;j++){let ot=U[j];fs.isClockWise(ot)&&(U[j]=ot.reverse())}function k(j){let ot=10000000000000001e-36,Rt=j[0];for(let vt=1;vt<=j.length;vt++){let te=vt%j.length,kt=j[te],ce=kt.x-Rt.x,me=kt.y-Rt.y,be=ce*ce+me*me,N=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(Rt.x),Math.abs(Rt.y)),We=ot*N*N;if(be<=We){j.splice(te,1),vt--;continue}Rt=kt}}k(C),U.forEach(k);let O=U.length,H=C;for(let j=0;j<O;j++){let ht=U[j];C=C.concat(ht)}function Y(j,ht,ot){return ht||Xt("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ht,ot)}let V=C.length;function Q(j,ht,ot){let Rt,vt,te,kt=j.x-ht.x,ce=j.y-ht.y,me=ot.x-j.x,be=ot.y-j.y,N=kt*kt+ce*ce,We=kt*be-ce*me;if(Math.abs(We)>Number.EPSILON){let ue=Math.sqrt(N),Te=Math.sqrt(me*me+be*be),ct=ht.x-ce/ue,Be=ht.y+kt/ue,Wt=ot.x-be/Te,Jt=ot.y+me/Te,R=((Wt-ct)*be-(Jt-Be)*me)/(kt*be-ce*me);Rt=ct+kt*R-j.x,vt=Be+ce*R-j.y;let M=Rt*Rt+vt*vt;if(M<=2)return new st(Rt,vt);te=Math.sqrt(M/2)}else{let ue=!1;kt>Number.EPSILON?me>Number.EPSILON&&(ue=!0):kt<-Number.EPSILON?me<-Number.EPSILON&&(ue=!0):Math.sign(ce)===Math.sign(be)&&(ue=!0),ue?(Rt=-ce,vt=kt,te=Math.sqrt(N)):(Rt=kt,vt=ce,te=Math.sqrt(N/2))}return new st(Rt/te,vt/te)}let X=[];for(let j=0,ht=H.length,ot=ht-1,Rt=j+1;j<ht;j++,ot++,Rt++)ot===ht&&(ot=0),Rt===ht&&(Rt=0),X[j]=Q(H[j],H[ot],H[Rt]);let tt=[],ft,Et=X.concat();for(let j=0,ht=O;j<ht;j++){let ot=U[j];ft=[];for(let Rt=0,vt=ot.length,te=vt-1,kt=Rt+1;Rt<vt;Rt++,te++,kt++)te===vt&&(te=0),kt===vt&&(kt=0),ft[Rt]=Q(ot[Rt],ot[te],ot[kt]);tt.push(ft),Et=Et.concat(ft)}let Qt;if(v===0)Qt=fs.triangulateShape(H,U);else{let j=[],ht=[];for(let ot=0;ot<v;ot++){let Rt=ot/v,vt=p*Math.cos(Rt*Math.PI/2),te=m*Math.sin(Rt*Math.PI/2)+y;for(let kt=0,ce=H.length;kt<ce;kt++){let me=Y(H[kt],X[kt],te);Gt(me.x,me.y,-vt),Rt===0&&j.push(me)}for(let kt=0,ce=O;kt<ce;kt++){let me=U[kt];ft=tt[kt];let be=[];for(let N=0,We=me.length;N<We;N++){let ue=Y(me[N],ft[N],te);Gt(ue.x,ue.y,-vt),Rt===0&&be.push(ue)}Rt===0&&ht.push(be)}}Qt=fs.triangulateShape(j,ht)}let K=Qt.length,yt=m+y;for(let j=0;j<V;j++){let ht=f?Y(C[j],Et[j],yt):C[j];T?(x.copy(A.normals[0]).multiplyScalar(ht.x),b.copy(A.binormals[0]).multiplyScalar(ht.y),w.copy(S[0]).add(x).add(b),Gt(w.x,w.y,w.z)):Gt(ht.x,ht.y,0)}for(let j=1;j<=u;j++)for(let ht=0;ht<V;ht++){let ot=f?Y(C[ht],Et[ht],yt):C[ht];T?(x.copy(A.normals[j]).multiplyScalar(ot.x),b.copy(A.binormals[j]).multiplyScalar(ot.y),w.copy(S[j]).add(x).add(b),Gt(w.x,w.y,w.z)):Gt(ot.x,ot.y,h/u*j)}for(let j=v-1;j>=0;j--){let ht=j/v,ot=p*Math.cos(ht*Math.PI/2),Rt=m*Math.sin(ht*Math.PI/2)+y;for(let vt=0,te=H.length;vt<te;vt++){let kt=Y(H[vt],X[vt],Rt);Gt(kt.x,kt.y,h+ot)}for(let vt=0,te=U.length;vt<te;vt++){let kt=U[vt];ft=tt[vt];for(let ce=0,me=kt.length;ce<me;ce++){let be=Y(kt[ce],ft[ce],Rt);T?Gt(be.x,be.y+S[u-1].y,S[u-1].x+ot):Gt(be.x,be.y,h+ot)}}}Ct(),zt();function Ct(){let j=s.length/3;if(f){let ht=0,ot=V*ht;for(let Rt=0;Rt<K;Rt++){let vt=Qt[Rt];Ie(vt[2]+ot,vt[1]+ot,vt[0]+ot)}ht=u+v*2,ot=V*ht;for(let Rt=0;Rt<K;Rt++){let vt=Qt[Rt];Ie(vt[0]+ot,vt[1]+ot,vt[2]+ot)}}else{for(let ht=0;ht<K;ht++){let ot=Qt[ht];Ie(ot[2],ot[1],ot[0])}for(let ht=0;ht<K;ht++){let ot=Qt[ht];Ie(ot[0]+V*u,ot[1]+V*u,ot[2]+V*u)}}i.addGroup(j,s.length/3-j,0)}function zt(){let j=s.length/3,ht=0;_t(H,ht),ht+=H.length;for(let ot=0,Rt=U.length;ot<Rt;ot++){let vt=U[ot];_t(vt,ht),ht+=vt.length}i.addGroup(j,s.length/3-j,1)}function _t(j,ht){let ot=j.length;for(;--ot>=0;){let Rt=ot,vt=ot-1;vt<0&&(vt=j.length-1);for(let te=0,kt=u+v*2;te<kt;te++){let ce=V*te,me=V*(te+1),be=ht+Rt+ce,N=ht+vt+ce,We=ht+vt+me,ue=ht+Rt+me;Vt(be,N,We,ue)}}}function Gt(j,ht,ot){l.push(j),l.push(ht),l.push(ot)}function Ie(j,ht,ot){oe(j),oe(ht),oe(ot);let Rt=s.length/3,vt=_.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);ye(vt[0]),ye(vt[1]),ye(vt[2])}function Vt(j,ht,ot,Rt){oe(j),oe(ht),oe(Rt),oe(ht),oe(ot),oe(Rt);let vt=s.length/3,te=_.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);ye(te[0]),ye(te[1]),ye(te[3]),ye(te[1]),ye(te[2]),ye(te[3])}function oe(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function ye(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Im(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nu[s.type]().fromJSON(s)),new n(i,t.options)}},Pm={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],u=t[s*3+1];return[new st(r,a),new st(o,l),new st(c,u)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],u=t[i*3+1],h=t[i*3+2],f=t[s*3],p=t[s*3+1],m=t[s*3+2],y=t[r*3],v=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new st(a,1-l),new st(c,1-h),new st(f,1-m),new st(y,1-g)]:[new st(o,1-l),new st(u,1-h),new st(p,1-m),new st(v,1-g)]}};la=class n extends Io{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ci=class n extends Pe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,h=t/o,f=e/l,p=[],m=[],y=[],v=[];for(let g=0;g<u;g++){let _=g*f-a;for(let S=0;S<c;S++){let T=S*h-r;m.push(T,-_,0),y.push(0,0,1),v.push(S/o),v.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,T=_+c*(g+1),A=_+1+c*(g+1),b=_+1+c*g;p.push(S,T,b),p.push(T,A,b)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Hi=class n extends Pe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new L,f=new L,p=[],m=[],y=[],v=[];for(let g=0;g<=i;g++){let _=[],S=g/i,T=a+S*o,A=t*Math.cos(T),b=Math.sqrt(t*t-A*A),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,C=s+I*r;h.x=-b*Math.cos(C),h.y=A,h.z=b*Math.sin(C),m.push(h.x,h.y,h.z),f.copy(h).normalize(),y.push(f.x,f.y,f.z),v.push(I+x,1-S),_.push(c++)}u.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let S=u[g][_+1],T=u[g][_],A=u[g+1][_],b=u[g+1][_+1];(g!==0||a>0)&&p.push(S,T,b),(g!==i-1||l<Math.PI)&&p.push(T,A,b)}this.setIndex(p),this.setAttribute("position",new pe(m,3)),this.setAttribute("normal",new pe(y,3)),this.setAttribute("uv",new pe(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Vi=class n extends Pe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],u=[],h=[],f=new L,p=new L,m=new L;for(let y=0;y<=i;y++){let v=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(v))*Math.cos(_),p.y=(t+e*Math.cos(v))*Math.sin(_),p.z=e*Math.sin(v),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(y/i)}}for(let y=1;y<=i;y++)for(let v=1;v<=s;v++){let g=(s+1)*y+v-1,_=(s+1)*(y-1)+v-1,S=(s+1)*(y-1)+v,T=(s+1)*y+v;l.push(g,_,T),l.push(_,S,T)}this.setIndex(l),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(u,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};cf={clone:Es,merge:hn},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ve=class extends vs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Nm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Es(t.uniforms),this.uniformsGroups=Lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new jt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Oo=class extends Ve{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Bo=class extends vs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends vs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};Wi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends Wi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qc,endingEnd:Qc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case tu:r=t,o=2*e-i;break;case eu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case tu:a=t,l=2*i-e;break;case eu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),y=m*m,v=y*m,g=-f*v+2*f*y-f*m,_=(1+f)*v+(-1.5-2*f)*y+(-.5+f)*m+1,S=(-1-p)*v+(1.5+p)*y+.5*m,T=p*v-p*y;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+_*a[c+A]+S*a[l+A]+T*a[h+A];return r}},Ho=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(i-e)/(s-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},Vo=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wo=class extends Wi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-e)/(s-e),y=1-m;for(let v=0;v!==o;++v)r[v]=a[c+v]*y+a[l+v]*m;return r}let f=o*2,p=t-1;for(let m=0;m!==o;++m){let y=a[c+m],v=a[l+m],g=p*f+m*2,_=h[g],S=h[g+1],T=t*f+m*2,A=u[T],b=u[T+1],x=km(i,e,_,A,s);r[m]=uf(x,y,S,b,v)}return r}};Pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ys(e,this.TimeBufferType),this.values=Ys(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ys(t.times,Array),values:Ys(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),co(t.settings)&&(i.settings={inTangents:Ys(t.settings.inTangents,Array),outTangents:Ys(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case zr:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case po:e=this.InterpolantFactoryMethodSmooth;break;case jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zr;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return po;case this.InterpolantFactoryMethodBezier:return jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;co(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;co(this.settings)&&(vd(this.settings.inTangents,t),vd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Xt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Xt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Xt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Xt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Xt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===po,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,f=h-i,p=h+i;for(let m=0;m!==i;++m){let y=e[h+m];if(y!==e[f+m]||y!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[h+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Eo;Xi=class extends Pn{constructor(t,e,i){super(t,e,i)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=zr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;Xo=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Xo.prototype.ValueTypeName="color";qo=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};qo.prototype.ValueTypeName="number";Yo=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)$e.slerpFlat(r,0,a,c-o,a,c,l);return r}},ca=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;qi=class extends Pn{constructor(t,e,i){super(t,e,i)}};qi.prototype.ValueTypeName="string";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=zr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;Ko=class extends Pn{constructor(t,e,i,s){super(t,e,i,s)}};Ko.prototype.ValueTypeName="vector";go={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(xd(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!xd(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};$o=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],m=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ol=new $o,ur=class{constructor(t){this.manager=t!==void 0?t:Ol,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ur.DEFAULT_MATERIAL_NAME="__DEFAULT";Ks=new WeakMap,Zo=class extends ur{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=go.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let h=Ks.get(a);h===void 0&&(h=[],Ks.set(a,h)),h.push({onLoad:e,onError:s})}return a}let o=tr("img");function l(){u(),e&&e(this);let h=Ks.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}Ks.delete(this),r.manager.itemEnd(t)}function c(h){u(),s&&s(h),go.remove(`image:${t}`);let f=Ks.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(h)}Ks.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),go.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}},ua=class extends ur{constructor(t){super(t)}load(t,e,i,s){let r=new gn,a=new Zo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}},uo=new L,ho=new $e,li=new L,ha=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=Bn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(uo,ho,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,ho,li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(uo,ho,li),li.x===1&&li.y===1&&li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uo,ho,li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},zi=new L,yd=new st,_d=new st,Ye=class extends ha{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=To*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return To*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,yd,_d),e.subVectors(_d,yd)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},hr=class extends ha{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},da=class extends Pe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},$s=-90,Zs=1,Yi=class extends $n{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ye($s,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Ye($s,Zs,t,e);r.layers=this.layers,this.add(r);let a=new Ye($s,Zs,t,e);a.layers=this.layers,this.add(a);let o=new Ye($s,Zs,t,e);o.layers=this.layers,this.add(o);let l=new Ye($s,Zs,t,e);l.layers=this.layers,this.add(l);let c=new Ye($s,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Hr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Jo=class extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Bu="\\[\\]\\.:\\/",Fm=new RegExp("["+Bu+"]","g"),zu="[^"+Bu+"]",Om="[^"+Bu.replace("\\.","")+"]",Bm=/((?:WC+[\/:])*)/.source.replace("WC",zu),zm=/(WCOD+)?/.source.replace("WCOD",Om),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zu),Hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zu),Vm=new RegExp("^"+Bm+zm+Gm+Hm+"$"),Wm=["material","materials","bones","map"],fo=["__proto__","constructor","prototype"],au=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fm,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(fo.includes(i)||fo.includes(e.objectIndex)||fo.includes(s)||fo.includes(r)){Xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=au;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];A_=new Float32Array(1),ou=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function Lf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Qm(n){let t=new WeakMap;function e(l,c){let u=l.array,h=l.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,u,h),l.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let y=f[p],v=f[m];v.start<=y.start+y.count+1?y.count=Math.max(y.count,v.start+v.count-y.start):(++p,f[p]=v)}f.length=p+1;for(let m=0,y=f.length;m<y;m++){let v=f[m];n.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}function Hl(n,t,e){return new Ts(n,{minFilter:mi,generateMipmaps:t,type:un,colorSpace:Ai,depthBuffer:e})}function vr(n,t,e){return new Ve({name:n,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:nn,blending:bs,depthTest:!1,depthWrite:!1})}function hf(n){return vr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function df(n){return vr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function Uv(){return vr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function Fv(n,t,e,i,s,r){let a=new xe(0),o=s===!0?0:1,l,c,u=null,h=0,f=null,p=new WeakMap,m=null;function y(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Pi||x===Ki||x===ga||x===va)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=v(A):b=t.get(b)}return b}function v(A){let b=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let w=A.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Xu(n)),x.renderTarget=m.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(A){let b=!1,x=y(A);x===null?S(a,o):x&&x.isColor&&(S(x,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,b){let x=y(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ne(new zn(1,1,1),new Ve({name:"BackgroundCubeMaterial",uniforms:Es(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(kv.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Df),c.material.toneMapped=ve.getTransfer(x.colorSpace)!==Se,(u!==x||h!==x.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ne(new Ci(2,2),new Ve({name:"BackgroundMaterial",uniforms:Es(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ve.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||h!==x.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=x,h=x.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function S(A,b){A.getRGB(Bl,Ou(n)),e.buffers.color.setClear(Bl.r,Bl.g,Bl.b,b,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,S(a,o)},render:g,addToRenderList:_,dispose:T}}function Ov(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(U,F,k,O,H){let Y=!1,V=h(U,O,k,F);r!==V&&(r=V,c(r.object)),Y=p(U,O,k,H),Y&&m(U,O,k,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,T(U,F,k,O),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function h(U,F,k,O){let H=O.wireframe===!0,Y=i[F.id];Y===void 0&&(Y={},i[F.id]=Y);let V=U.isInstancedMesh===!0?U.id:0,Q=Y[V];Q===void 0&&(Q={},Y[V]=Q);let X=Q[k.id];X===void 0&&(X={},Q[k.id]=X);let tt=X[H];return tt===void 0&&(tt=f(l()),X[H]=tt),tt}function f(U){let F=[],k=[],O=[];for(let H=0;H<e;H++)F[H]=0,k[H]=0,O[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:O,object:U,attributes:{},index:null}}function p(U,F,k,O){let H=r.attributes,Y=F.attributes,V=0,Q=k.getAttributes();for(let X in Q)if(Q[X].location>=0){let ft=H[X],Et=Y[X];if(Et===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(Et=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(Et=U.instanceColor)),ft===void 0||ft.attribute!==Et||Et&&ft.data!==Et.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function m(U,F,k,O){let H={},Y=F.attributes,V=0,Q=k.getAttributes();for(let X in Q)if(Q[X].location>=0){let ft=Y[X];ft===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(ft=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(ft=U.instanceColor));let Et={};Et.attribute=ft,ft&&ft.data&&(Et.data=ft.data),H[X]=Et,V++}r.attributes=H,r.attributesNum=V,r.index=O}function y(){let U=r.newAttributes;for(let F=0,k=U.length;F<k;F++)U[F]=0}function v(U){g(U,0)}function g(U,F){let k=r.newAttributes,O=r.enabledAttributes,H=r.attributeDivisors;k[U]=1,O[U]===0&&(n.enableVertexAttribArray(U),O[U]=1),H[U]!==F&&(n.vertexAttribDivisor(U,F),H[U]=F)}function _(){let U=r.newAttributes,F=r.enabledAttributes;for(let k=0,O=F.length;k<O;k++)F[k]!==U[k]&&(n.disableVertexAttribArray(k),F[k]=0)}function S(U,F,k,O,H,Y,V){V===!0?n.vertexAttribIPointer(U,F,k,H,Y):n.vertexAttribPointer(U,F,k,O,H,Y)}function T(U,F,k,O){y();let H=O.attributes,Y=k.getAttributes(),V=F.defaultAttributeValues;for(let Q in Y){let X=Y[Q];if(X.location>=0){let tt=H[Q];if(tt===void 0&&(Q==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),Q==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let ft=tt.normalized,Et=tt.itemSize,Qt=t.get(tt);if(Qt===void 0)continue;let K=Qt.buffer,yt=Qt.type,Ct=Qt.bytesPerElement,zt=yt===n.INT||yt===n.UNSIGNED_INT||tt.gpuType===el;if(tt.isInterleavedBufferAttribute){let _t=tt.data,Gt=_t.isInterleavedBuffer===!0?_t.stride:_t.itemSize,Ie=tt.offset;if(_t.isInstancedInterleavedBuffer||_t.isInstancedBufferAttribute){for(let Vt=0;Vt<X.locationSize;Vt++)g(X.location+Vt,_t.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Vt=0;Vt<X.locationSize;Vt++)v(X.location+Vt);n.bindBuffer(n.ARRAY_BUFFER,K);for(let Vt=0;Vt<X.locationSize;Vt++)S(X.location+Vt,Et/X.locationSize,yt,ft,Gt*Ct,(Ie+Et/X.locationSize*Vt)*Ct,zt)}else{if(tt.isInstancedBufferAttribute){for(let _t=0;_t<X.locationSize;_t++)g(X.location+_t,tt.meshPerAttribute);U.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let _t=0;_t<X.locationSize;_t++)v(X.location+_t);n.bindBuffer(n.ARRAY_BUFFER,K);for(let _t=0;_t<X.locationSize;_t++)S(X.location+_t,Et/X.locationSize,yt,ft,Et*Ct,Et/X.locationSize*_t*Ct,zt)}}else if(V!==void 0){let ft=V[Q];if(ft!==void 0)switch(ft.length){case 2:n.vertexAttrib2fv(X.location,ft);break;case 3:n.vertexAttrib3fv(X.location,ft);break;case 4:n.vertexAttrib4fv(X.location,ft);break;default:n.vertexAttrib1fv(X.location,ft)}}}}_()}function A(){I();for(let U in i){let F=i[U];for(let k in F){let O=F[k];for(let H in O){let Y=O[H];for(let V in Y)u(Y[V].object),delete Y[V];delete O[H]}}delete i[U]}}function b(U){if(i[U.id]===void 0)return;let F=i[U.id];for(let k in F){let O=F[k];for(let H in O){let Y=O[H];for(let V in Y)u(Y[V].object),delete Y[V];delete O[H]}}delete i[U.id]}function x(U){for(let F in i){let k=i[F];for(let O in k){let H=k[O];if(H[U.id]===void 0)continue;let Y=H[U.id];for(let V in Y)u(Y[V].object),delete Y[V];delete H[U.id]}}}function w(U){for(let F in i){let k=i[F],O=U.isInstancedMesh===!0?U.id:0,H=k[O];if(H!==void 0){for(let Y in H){let V=H[Y];for(let Q in V)u(V[Q].object),delete V[Q];delete H[Y]}delete k[O],Object.keys(k).length===0&&delete i[F]}}}function I(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:v,disableUnusedAttributes:_}}function Bv(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),e.update(c,i,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let p=0;p<u;p++)f+=c[p];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function zv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Gn&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==In&&x!==wn&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ht("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:T,maxSamples:A,samples:b}}function Gv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Rn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,y=h.clipIntersection,v=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||r&&!v)r?u(null):c();else{let _=r?0:i,S=_*4,T=g.clippingState||null;l.value=T,T=u(m,f,S,p);for(let A=0;A!==S;++A)T[A]=e[A];g.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,m){let y=h!==null?h.length:0,v=null;if(y!==0){if(v=l.value,m!==!0||v===null){let g=p+y*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(v===null||v.length<g)&&(v=new Float32Array(g));for(let S=0,T=p;S!==y;++S,T+=4)a.copy(h[S]).applyMatrix4(_,o),a.normal.toArray(v,T),v[T+3]=a.constant}l.value=v,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,v}}function Yv(){return vr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Nf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Kv(){return vr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $v(){return vr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Vv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Zv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ga||p===va)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let y=new Ts(m.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",c),o(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===ga||p===va,y=p===Pi||p===Ki;if(m||y){let v=e.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Vl(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,e.set(f,v),v.texture;if(v!==void 0)return v.texture;{let _=f.image;return m&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Vl(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,e.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function o(f,p){return p===ga?f.mapping=Pi:p===va&&(f.mapping=Ki),f}function l(f){let p=0,m=6;for(let y=0;y<m;y++)f[y]!==void 0&&p++;return p===m}function c(f){let p=f.target;p.removeEventListener("dispose",c);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Jv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ui("WebGLRenderer: "+i+" extension not supported."),s}}}function jv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let v in m.attributes)t.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(m){let y=m.attributes;for(let v in y)t.update(y[v],n.ARRAY_BUFFER)}function h(m){let y=m.index,v=m.attributes.position,g=0;if(v===void 0)return;let _=y!==null?y.count:v.count-1,S=v.count>=65535?gs:ms,T=new S(Math.ceil(_/3)*6,1),A=T.array;if(y!==null){let x=y.array;g=y.version;for(let w=0,I=0;w<_;w+=3){let C=x[w+0],U=x[w+1],F=x[w+2];A[I++]=C,A[I++]=U,A[I++]=U,A[I++]=F,A[I++]=F,A[I++]=C}}else{g=v.version;for(let x=0,w=0;x<_;x+=3){let I=x+0,C=x+1,U=x+2;A[w++]=I,A[w++]=C,A[w++]=C,A[w++]=U,A[w++]=U,A[w++]=I}}T.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,T)}function f(m){let y=r.get(m);if(y){let v=m.index;v!==null&&y.version<v.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:u,getWireframeAttribute:f,dispose:p}}function Qv(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,r,h*a),e.update(f,i,1)}function c(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),e.update(f,i,p))}function u(h,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let y=0;for(let v=0;v<p;v++)y+=f[v];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function tx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function ex(n,t,e){let i=new WeakMap,s=new ie;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;p===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let T=o.attributes.position.count*S,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let b=new Float32Array(T*A*4*h),x=new Vr(b,T,A,h);x.type=wn,x.needsUpdate=!0;let w=S*4;for(let C=0;C<h;C++){let U=v[C],F=g[C],k=_[C],O=T*A*4*C;for(let H=0;H<U.count;H++){let Y=H*w;p===!0&&(s.fromBufferAttribute(U,H),b[O+Y+0]=s.x,b[O+Y+1]=s.y,b[O+Y+2]=s.z,b[O+Y+3]=0),m===!0&&(s.fromBufferAttribute(F,H),b[O+Y+4]=s.x,b[O+Y+5]=s.y,b[O+Y+6]=s.z,b[O+Y+7]=0),y===!0&&(s.fromBufferAttribute(k,H),b[O+Y+8]=s.x,b[O+Y+9]=s.y,b[O+Y+10]=s.z,b[O+Y+11]=k.itemSize===4?s.w:1)}}f={count:h,texture:x,size:new st(T,A)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function nx(n,t,e,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,f=t.get(c,h);if(r.get(f)!==u&&(t.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}function sx(n,t,e,i,s,r){let a=new cn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Pe;u.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new pe([0,2,0,0,2,0],2));let h=new Oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ne(u,h),p=new hr(-1,1,1,-1,0,1),m=null,y=null,v=!1,g,_=null,S=[],T=!1,A=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<S.length;w++){let I=S[w];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){S=b,T=S.length>0&&S[0].isRenderPass===!0;let x=a.width,w=a.height;S.length>0&&o===null&&(o=new cn(x,w,{type:un,depthBuffer:!1,stencilBuffer:!1}),l=new cn(x,w,{type:un,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(C=>C.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Zn(x,w),r===!0&&(c.format=gi,c.type=ws)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let C=0;C<S.length;C++){let U=S[C];U.setSize&&U.setSize(x,w),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,x){if(v||b.toneMapping===pi&&S.length===0)return!1;if(_=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return T===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=pi,!0},this.hasRenderPass=function(){return T},this.end=function(b){b.toneMapping=g,v=!0;let x=performance.now(),w=(x-A)/1e3;A=x;let I=a,C=o;for(let U=0;U<S.length;U++){let F=S[U];F.enabled!==!1&&(F.render(b,C,I,w),F.needsSwap!==!1&&(I=C,C=C===o?l:o))}if(m!==b.outputColorSpace||y!==b.toneMapping){m=b.outputColorSpace,y=b.toneMapping,h.defines={},ve.getTransfer(m)===Se&&(h.defines.SRGB_TRANSFER="");let U=ix[y];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(_),b.render(f,p),_=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}function xr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=mf[s];if(r===void 0&&(r=new Float32Array(s),mf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ze(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Wl(n,t){let e=gf[t];e===void 0&&(e=new Int32Array(t),gf[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function rx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ax(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2fv(this.addr,t),Je(e,t)}}function ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ze(e,t))return;n.uniform3fv(this.addr,t),Je(e,t)}}function lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4fv(this.addr,t),Je(e,t)}}function cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;yf.set(i),n.uniformMatrix2fv(this.addr,!1,yf),Je(e,i)}}function ux(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;xf.set(i),n.uniformMatrix3fv(this.addr,!1,xf),Je(e,i)}}function hx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ze(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Je(e,t)}else{if(Ze(e,i))return;vf.set(i),n.uniformMatrix4fv(this.addr,!1,vf),Je(e,i)}}function dx(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function fx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2iv(this.addr,t),Je(e,t)}}function px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3iv(this.addr,t),Je(e,t)}}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4iv(this.addr,t),Je(e,t)}}function gx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ze(e,t))return;n.uniform2uiv(this.addr,t),Je(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ze(e,t))return;n.uniform3uiv(this.addr,t),Je(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ze(e,t))return;n.uniform4uiv(this.addr,t),Je(e,t)}}function Xl(n){return n.version===0&&(n.compareFunction=Lu,n.needsUpdate=!0),n}function _x(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Xl(Ff):r=kf,e.setTexture2D(t||r,s)}function bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||zf,s)}function Mx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Xl(Of):r=Gf,e.setTextureCube(t||r,s)}function wx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Bf,s)}function Sx(n){switch(n){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return ux;case 35676:return hx;case 5124:case 35670:return dx;case 35667:case 35671:return fx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return vx;case 36295:return xx;case 36296:return yx;case 35678:case 36198:case 36298:case 36306:case 35682:return _x;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return wx}}function Ex(n,t){n.uniform1fv(this.addr,t)}function Tx(n,t){let e=xr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ax(n,t){let e=xr(t,this.size,3);n.uniform3fv(this.addr,e)}function Rx(n,t){let e=xr(t,this.size,4);n.uniform4fv(this.addr,e)}function Cx(n,t){let e=xr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Px(n,t){let e=xr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Ix(n,t){let e=xr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Lx(n,t){n.uniform1iv(this.addr,t)}function Dx(n,t){n.uniform2iv(this.addr,t)}function Nx(n,t){n.uniform3iv(this.addr,t)}function Ux(n,t){n.uniform4iv(this.addr,t)}function kx(n,t){n.uniform1uiv(this.addr,t)}function Fx(n,t){n.uniform2uiv(this.addr,t)}function Ox(n,t){n.uniform3uiv(this.addr,t)}function Bx(n,t){n.uniform4uiv(this.addr,t)}function zx(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Xl(Ff):a=kf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Gx(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zf,r[a])}function Hx(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Xl(Of):a=Gf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Vx(n,t,e){let i=this.cache,s=t.length,r=Wl(e,s);Ze(i,r)||(n.uniform1iv(this.addr,r),Je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function Wx(n){switch(n){case 5126:return Ex;case 35664:return Tx;case 35665:return Ax;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Ix;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Nx;case 35669:case 35673:return Ux;case 5125:return kx;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Gx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Vx}}function _f(n,t){n.seq.push(t),n.map[t.id]=t}function Xx(n,t,e){let i=n.name,s=i.length;for(Vu.lastIndex=0;;){let r=Vu.exec(i),a=Vu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_f(e,c===void 0?new qu(o,n,t):new Yu(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new Ku(o),_f(e,h)),e=h}}}function bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}function Kx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function $x(n){ve._getMatrix(Mf,ve.workingColorSpace,n);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(ve.getTransfer(n)){case Gr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function wf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Kx(n.getShaderSource(t),o)}else return r}function Zx(n,t){let e=$x(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function jx(n,t){let e=Jx[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Qx(){ve.getLuminanceCoefficients(zl);let n=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ty(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function ey(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ny(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ea(n){return n!==""}function Sf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}function $u(n){return n.replace(iy,sy)}function sy(n,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}function Tf(n){return n.replace(ry,ay)}function ay(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Af(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function ly(n){return oy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function uy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":cy[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function dy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":hy[n.combine]||"ENVMAP_BLENDING_NONE"}function fy(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ly(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=uy(e),h=dy(e),f=ty(e),p=ey(r),m=s.createProgram(),y,v,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ea).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ea).join(`
`),v.length>0&&(v+=`
`)):(y=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),v=[Af(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==pi?"#define TONE_MAPPING":"",e.toneMapping!==pi?ae.tonemapping_pars_fragment:"",e.toneMapping!==pi?jx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Zx("linearToOutputTexel",e.outputColorSpace),Qx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ea).join(`
`)),a=$u(a),a=Sf(a,e),a=Ef(a,e),o=$u(o),o=Sf(o,e),o=Ef(o,e),a=Tf(a),o=Tf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",e.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let _=g+y+a,S=g+v+o,T=bf(s,s.VERTEX_SHADER,_),A=bf(s,s.FRAGMENT_SHADER,S);s.attachShader(m,T),s.attachShader(m,A),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(T)||"",k=s.getShaderInfoLog(A)||"",O=U.trim(),H=F.trim(),Y=k.trim(),V=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,A);else{let X=wf(s,T,"vertex"),tt=wf(s,A,"fragment");Xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+X+`
`+tt)}else O!==""?Ht("WebGLProgram: Program Info Log:",O):(H===""||Y==="")&&(Q=!1);Q&&(C.diagnostics={runnable:V,programLog:O,vertexShader:{log:H,prefix:y},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(T),s.deleteShader(A),x=new mr(s,m),w=ny(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,qx)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}function my(n){return n===$i||n===Ma||n===wa}function gy(n,t,e,i,s,r){let a=new Wr,o=new Zu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,I,C,U,F){let k=C.fog,O=U.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||H,Y),Q=f[x.type],X=i.precision;x.precision!==null&&(X=i.getMaxPrecision(x.precision),X!==x.precision&&Ht("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let tt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ft=tt!==void 0?tt.length:0,Et=0;O.morphAttributes.position!==void 0&&(Et=1),O.morphAttributes.normal!==void 0&&(Et=2),O.morphAttributes.color!==void 0&&(Et=3);let Qt,K,yt,Ct;if(Q){let Mt=xi[Q];Qt=Mt.vertexShader,K=Mt.fragmentShader}else{Qt=x.vertexShader,K=x.fragmentShader;let Mt=o.getVertexShaderStage(x),re=o.getFragmentShaderStage(x);o.update(x,Mt,re),yt=Mt.id,Ct=re.id}let zt=n.getRenderTarget(),_t=n.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Ie=U.isBatchedMesh===!0,Vt=!!x.map,oe=!!x.matcap,ye=!!V,j=ye&&V.isPMREMTexture===!0,ht=!!x.aoMap,ot=!!x.lightMap,Rt=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,te=!!x.displacementMap,kt=!!x.emissiveMap,ce=!!x.metalnessMap,me=!!x.roughnessMap,be=x.anisotropy>0,N=x.clearcoat>0,We=x.diffuseRoughness>0,ue=x.dispersion>0,Te=x.retroreflectivity>0,ct=x.iridescence>0,Be=x.sheen>0,Wt=x.transmission>0,Jt=be&&!!x.anisotropyMap,R=N&&!!x.clearcoatMap,M=N&&!!x.clearcoatNormalMap,B=N&&!!x.clearcoatRoughnessMap,et=We&&!!x.diffuseRoughnessMap,J=ct&&!!x.iridescenceMap,ut=ct&&!!x.iridescenceThicknessMap,pt=Be&&!!x.sheenColorMap,$=Be&&!!x.sheenRoughnessMap,Z=!!x.specularMap,dt=!!x.specularColorMap,Pt=!!x.specularIntensityMap,P=Wt&&!!x.transmissionMap,q=Wt&&!!x.thicknessMap,nt=!!x.gradientMap,rt=!!x.alphaMap,xt=x.alphaTest>0,bt=!!x.alphaHash,Yt=!!x.extensions,it=pi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(it=n.toneMapping);let se=j?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ut={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Qt,fragmentShader:K,defines:x.defines,customVertexShaderID:yt,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:Ie,batchingColor:Ie&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:ve.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Vt,matcap:oe,envMap:ye,envMapMode:ye&&V.mapping,envMapPMREM:j,envMapMaxLod:j?se.length-1:null,envMapSize:j?se[0].width:null,aoMap:ht,lightMap:ot,bumpMap:Rt,normalMap:vt,displacementMap:te,emissiveMap:kt,normalMapObjectSpace:vt&&x.normalMapType===Xd,normalMapTangentSpace:vt&&x.normalMapType===Cu,packedNormalMap:vt&&x.normalMapType===Cu&&my(x.normalMap.format),metalnessMap:ce,roughnessMap:me,anisotropy:be,anisotropyMap:Jt,clearcoat:N,clearcoatMap:R,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:We,diffuseRoughnessMap:et,dispersion:ue,retroreflection:Te,iridescence:ct,iridescenceMap:J,iridescenceThicknessMap:ut,sheen:Be,sheenColorMap:pt,sheenRoughnessMap:$,specularMap:Z,specularColorMap:dt,specularIntensityMap:Pt,transmission:Wt,transmissionMap:P,thicknessMap:q,gradientMap:nt,opaque:x.transparent===!1&&x.blending===fr&&x.alphaToCoverage===!1,alphaMap:rt,alphaTest:xt,alphaHash:bt,combine:x.combine,mapUv:Vt&&p(x.map.channel),aoMapUv:ht&&p(x.aoMap.channel),lightMapUv:ot&&p(x.lightMap.channel),bumpMapUv:Rt&&p(x.bumpMap.channel),normalMapUv:vt&&p(x.normalMap.channel),displacementMapUv:te&&p(x.displacementMap.channel),emissiveMapUv:kt&&p(x.emissiveMap.channel),metalnessMapUv:ce&&p(x.metalnessMap.channel),roughnessMapUv:me&&p(x.roughnessMap.channel),anisotropyMapUv:Jt&&p(x.anisotropyMap.channel),clearcoatMapUv:R&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:et&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:J&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(x.sheenRoughnessMap.channel),specularMapUv:Z&&p(x.specularMap.channel),specularColorMapUv:dt&&p(x.specularColorMap.channel),specularIntensityMapUv:Pt&&p(x.specularIntensityMap.channel),transmissionMapUv:P&&p(x.transmissionMap.channel),thicknessMapUv:q&&p(x.thicknessMap.channel),alphaMapUv:rt&&p(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(vt||be),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!O.attributes.uv&&(Vt||rt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:_t,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:Et,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Mt=>Mt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:it,decodeVideoTexture:Vt&&x.map.isVideoTexture===!0&&ve.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&ve.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qe,flipSided:x.side===nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=l.has(1),Ut.vertexUv2s=l.has(2),Ut.vertexUv3s=l.has(3),l.clear(),Ut}function y(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(v(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function v(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=f[x.type],I;if(w){let C=xi[w];I=cf.clone(C.uniforms)}else I=x.uniforms;return I}function S(x,w){let I=u.get(w);return I!==void 0?++I.usedTimes:(I=new fy(n,w,x,s),c.push(I),u.set(w,I)),I}function T(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function A(x){o.remove(x)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:b}}function vy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function xy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Rf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Cf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,y,v,g){let _=n[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:v,group:g},n[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=m,_.materialVariant=a(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=v,_.group=g),t++,_}function l(f,p,m,y,v,g,_){_.reversedDepth===!0&&(v=-v);let S=o(f,p,m,y,v,g);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(f,p,m,y,v,g){let _=o(f,p,m,y,v,g);m.transmission>0?i.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function u(f,p){e.length>1&&e.sort(f||xy),i.length>1&&i.sort(p||Rf),s.length>1&&s.sort(p||Rf)}function h(){for(let f=t,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:u}}function yy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Cf,n.set(i,[a])):s>=r.length?(a=new Cf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _y(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new xe};break;case"SpotLight":e={position:new L,direction:new L,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new xe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":e={color:new xe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function by(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}function wy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sy(n){let t=new _y,e=by(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new fe,a=new fe;function o(c){let u=0,h=0,f=0,p=0,m=0,y=0,v=0,g=0,_=0,S=0,T=0,A=0,b=0,x=0,w=0,I=0;c.sort(wy);for(let U=0,F=c.length;U<F;U++){let k=c[U],O=k.color,H=k.intensity,Y=k.distance,V=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===$i?V=k.shadow.map.texture:V=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=O.r*H,h+=O.g*H,f+=O.b*H;else if(k.isSunLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,tt=e.get(k);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=tt,i.sunShadowMap[m]=V;let ft=X.getViewportCount();for(let Et=0;Et<ft;Et++)i.sunShadowMatrix[y+Et]=X.getMatrix(Et),i.sunShadowCascade[y+Et]=X._cascadeData[Et];y+=ft,m++}i.sun[p]=Q,p++}else if(k.isDirectionalLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let X=k.shadow,tt=e.get(k);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.directionalShadow[v]=tt,i.directionalShadowMap[v]=V,i.directionalShadowMatrix[v]=k.shadow.matrix,A++}i.directional[v]=Q,v++}else if(k.isSpotLight){let Q=t.get(k);Q.position.setFromMatrixPosition(k.matrixWorld),Q.color.copy(O).multiplyScalar(H),Q.distance=Y,Q.coneCos=Math.cos(k.angle),Q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Q.decay=k.decay,i.spot[_]=Q;let X=k.shadow;if(k.map&&(i.spotLightMap[w]=k.map,w++,X.updateMatrices(k),k.castShadow&&I++),i.spotLightMatrix[_]=X.matrix,k.castShadow){let tt=e.get(k);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,i.spotShadow[_]=tt,i.spotShadowMap[_]=V,x++}_++}else if(k.isRectAreaLight){let Q=t.get(k);Q.color.copy(O).multiplyScalar(H),Q.halfWidth.set(k.width*.5,0,0),Q.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=Q,S++}else if(k.isPointLight){let Q=t.get(k);if(Q.color.copy(k.color).multiplyScalar(k.intensity),Q.distance=k.distance,Q.decay=k.decay,k.castShadow){let X=k.shadow,tt=e.get(k);tt.shadowIntensity=X.intensity,tt.shadowBias=X.bias,tt.shadowNormalBias=X.normalBias,tt.shadowRadius=X.radius,tt.shadowMapSize=X.mapSize,tt.shadowCameraNear=X.camera.near,tt.shadowCameraFar=X.camera.far,i.pointShadow[g]=tt,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=k.shadow.matrix,b++}i.point[g]=Q,g++}else if(k.isHemisphereLight){let Q=t.get(k);Q.skyColor.copy(k.color).multiplyScalar(H),Q.groundColor.copy(k.groundColor).multiplyScalar(H),i.hemi[T]=Q,T++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=wt.LTC_FLOAT_1,i.rectAreaLTC2=wt.LTC_FLOAT_2):(i.rectAreaLTC1=wt.LTC_HALF_1,i.rectAreaLTC2=wt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let C=i.hash;(C.sunLength!==p||C.directionalLength!==v||C.pointLength!==g||C.spotLength!==_||C.rectAreaLength!==S||C.hemiLength!==T||C.numSunShadows!==m||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==w)&&(i.sun.length=p,i.directional.length=v,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=T,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,C.sunLength=p,C.directionalLength=v,C.pointLength=g,C.spotLength=_,C.rectAreaLength=S,C.hemiLength=T,C.numSunShadows=m,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=w,i.version=My++)}function l(c,u){let h=0,f=0,p=0,m=0,y=0,v=0,g=u.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let T=c[_];if(T.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),h++}else if(T.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(T.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){let A=i.hemi[v];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Pf(n){let t=new Sy(n),e=[],i=[],s=[];function r(h){u.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){t.setupView(e,h)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ey(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Pf(n),t.set(s,[o])):r>=a.length?(o=new Pf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}function Py(n,t,e){let i=new xs,s=new st,r=new st,a=new ie,o=new Bo,l=new zo,c={},u=e.maxTextureSize,h={[Jn]:nn,[nn]:Jn,[Qe]:Qe},f=new Ve({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Ty,fragmentShader:Ay}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Pe;m.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ne(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fa;let g=this.type;this.render=function(b,x,w){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;this.type===wd&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fa);let I=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),F=n.state;F.setBlending(bs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(H=>H.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,H=b.length;O<H;O++){let Y=b[O],V=Y.shadow;if(V===void 0){Ht("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Q=V.getFrameExtents();s.multiply(Q),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,V.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=X,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===dr){if(Y.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new cn(s.x,s.y,{format:$i,type:un,minFilter:mn,magFilter:mn,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new Zn(s.x,s.y,wn),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=hi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke}else Y.isPointLight?(V.map=new Ts(s.x),V.map.depthTexture=new Jr(s.x,Ln)):(V.map=new cn(s.x,s.y),V.map.depthTexture=new Zn(s.x,s.y,Ln)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=hi,this.type===fa?(V.map.depthTexture.compareFunction=X?Iu:Pu,V.map.depthTexture.minFilter=mn,V.map.depthTexture.magFilter=mn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=ke,V.map.depthTexture.magFilter=ke);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let tt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,w);let ft=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let Et=0;Et<tt;Et++){let Qt=V.getCamera(Et);if(Y.isPointLight){let K=V.camera,yt=V.matrix,Ct=Y.distance||K.far;Ct!==K.far&&(K.far=Ct,K.updateProjectionMatrix()),Sa.setFromMatrixPosition(Y.matrixWorld),K.position.copy(Sa),Wu.copy(K.position),Wu.add(Ry[Et]),K.up.copy(Cy[Et]),K.lookAt(Wu),K.updateMatrixWorld(),yt.makeTranslation(-Sa.x,-Sa.y,-Sa.z),If.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),V._frustum.setFromProjectionMatrix(If,K.coordinateSystem,K.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Et),n.clear();else{Et===0&&(n.setRenderTarget(V.map),n.clear());let K=V.getViewport(Et);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),F.viewport(a)}i=V.getFrustum(Et),T(x,w,Qt,Y,ft,this.type)}V.isPointLightShadow!==!0&&this.type===dr&&_(V,w),V.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(I,C,U)};function _(b,x){let w=t.update(y);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new cn(s.x,s.y,{format:$i,type:un}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,w,f,y,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,w,p,y,null)}function S(b,x,w,I){let C=null,U=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)C=U;else if(C=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=C.uuid,k=x.uuid,O=c[F];O===void 0&&(O={},c[F]=O);let H=O[k];H===void 0&&(H=C.clone(),O[k]=H,x.addEventListener("dispose",A)),C=H}if(C.visible=x.visible,C.wireframe=x.wireframe,I===dr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,w.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=n.properties.get(C);F.light=w}return C}function T(b,x,w,I,C,U){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===dr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let O=t.update(b),H=b.material;if(Array.isArray(H)){let Y=O.groups;for(let V=0,Q=Y.length;V<Q;V++){let X=Y[V],tt=H[X.materialIndex];if(tt&&tt.visible){let ft=S(b,tt,I,U);b.onBeforeShadow(n,b,x,w,O,ft,X),n.renderBufferDirect(w,null,O,ft,b,X),b.onAfterShadow(n,b,x,w,O,ft,X)}}}else if(H.visible){let Y=S(b,H,I,U);b.onBeforeShadow(n,b,x,w,O,Y,null),n.renderBufferDirect(w,null,O,Y,b,null),b.onAfterShadow(n,b,x,w,O,Y,null)}}let k=b.children;for(let O=0,H=k.length;O<H;O++)T(k[O],x,w,I,C,U)}function A(b){b.target.removeEventListener("dispose",A);for(let w in c){let I=c[w],C=b.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function Iy(n,t){function e(){let P=!1,q=new ie,nt=null,rt=new ie(0,0,0,0);return{setMask:function(xt){nt!==xt&&!P&&(n.colorMask(xt,xt,xt,xt),nt=xt)},setLocked:function(xt){P=xt},setClear:function(xt,bt,Yt,it,se){se===!0&&(xt*=it,bt*=it,Yt*=it),q.set(xt,bt,Yt,it),rt.equals(q)===!1&&(n.clearColor(xt,bt,Yt,it),rt.copy(q))},reset:function(){P=!1,nt=null,rt.set(-1,0,0,0)}}}function i(){let P=!1,q=!1,nt=null,rt=null,xt=null;return{setReversed:function(bt){if(q!==bt){let Yt=t.get("EXT_clip_control");bt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),q=bt;let it=xt;xt=null,this.setClear(it)}},getReversed:function(){return q},setTest:function(bt){bt?_t(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(bt){nt!==bt&&!P&&(n.depthMask(bt),nt=bt)},setFunc:function(bt){if(q&&(bt=nf[bt]),rt!==bt){switch(bt){case vo:n.depthFunc(n.NEVER);break;case xo:n.depthFunc(n.ALWAYS);break;case yo:n.depthFunc(n.LESS);break;case js:n.depthFunc(n.LEQUAL);break;case _o:n.depthFunc(n.EQUAL);break;case bo:n.depthFunc(n.GEQUAL);break;case Mo:n.depthFunc(n.GREATER);break;case wo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}rt=bt}},setLocked:function(bt){P=bt},setClear:function(bt){xt!==bt&&(xt=bt,q&&(bt=1-bt),n.clearDepth(bt))},reset:function(){P=!1,nt=null,rt=null,xt=null,q=!1}}}function s(){let P=!1,q=null,nt=null,rt=null,xt=null,bt=null,Yt=null,it=null,se=null;return{setTest:function(Ut){P||(Ut?_t(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Ut){q!==Ut&&!P&&(n.stencilMask(Ut),q=Ut)},setFunc:function(Ut,Mt,re){(nt!==Ut||rt!==Mt||xt!==re)&&(n.stencilFunc(Ut,Mt,re),nt=Ut,rt=Mt,xt=re)},setOp:function(Ut,Mt,re){(bt!==Ut||Yt!==Mt||it!==re)&&(n.stencilOp(Ut,Mt,re),bt=Ut,Yt=Mt,it=re)},setLocked:function(Ut){P=Ut},setClear:function(Ut){se!==Ut&&(n.clearStencil(Ut),se=Ut)},reset:function(){P=!1,q=null,nt=null,rt=null,xt=null,bt=null,Yt=null,it=null,se=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,u={},h={},f={},p=new WeakMap,m=[],y=null,v=!1,g=null,_=null,S=null,T=null,A=null,b=null,x=null,w=new xe(0,0,0),I=0,C=!1,U=null,F=null,k=null,O=null,H=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=Q>=2);let tt=null,ft={},Et=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),K=new ie().fromArray(Et),yt=new ie().fromArray(Qt);function Ct(P,q,nt,rt){let xt=new Uint8Array(4),bt=n.createTexture();n.bindTexture(P,bt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Yt=0;Yt<nt;Yt++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,rt,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(q+Yt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return bt}let zt={};zt[n.TEXTURE_2D]=Ct(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=Ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_t(n.DEPTH_TEST),a.setFunc(js),vt(!1),te(lu),_t(n.CULL_FACE),ot(bs);function _t(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function Gt(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function Ie(P,q){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===q&&f[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),f[n.DRAW_FRAMEBUFFER]=q,f[n.READ_FRAMEBUFFER]=q,!0):f[P]===q?!1:(n.bindFramebuffer(P,q),f[P]=q,!0)}function Vt(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function oe(P,q){let nt=m,rt=!1;if(P){nt=p.get(q),nt===void 0&&(nt=[],p.set(q,nt));let xt=P.textures;if(nt.length!==xt.length||nt[0]!==n.COLOR_ATTACHMENT0){for(let bt=0,Yt=xt.length;bt<Yt;bt++)nt[bt]=n.COLOR_ATTACHMENT0+bt;nt.length=xt.length,rt=!0}}else nt[0]!==n.BACK&&(nt[0]=n.BACK,rt=!0);rt&&n.drawBuffers(nt)}function ye(P){return y!==P?(n.useProgram(P),y=P,!0):!1}let j={[Ms]:n.FUNC_ADD,[Sd]:n.FUNC_SUBTRACT,[Ed]:n.FUNC_REVERSE_SUBTRACT};j[Td]=n.MIN,j[Ad]=n.MAX;let ht={[Rd]:n.ZERO,[Qo]:n.ONE,[Cd]:n.SRC_COLOR,[hu]:n.SRC_ALPHA,[Ud]:n.SRC_ALPHA_SATURATE,[Dd]:n.DST_COLOR,[Id]:n.DST_ALPHA,[Pd]:n.ONE_MINUS_SRC_COLOR,[ma]:n.ONE_MINUS_SRC_ALPHA,[Nd]:n.ONE_MINUS_DST_COLOR,[Ld]:n.ONE_MINUS_DST_ALPHA,[kd]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Od]:n.CONSTANT_ALPHA,[Bd]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(P,q,nt,rt,xt,bt,Yt,it,se,Ut){if(P===bs){v===!0&&(Gt(n.BLEND),v=!1);return}if(v===!1&&(_t(n.BLEND),v=!0),P!==jo){if(P!==g||Ut!==C){if((_!==Ms||A!==Ms)&&(n.blendEquation(n.FUNC_ADD),_=Ms,A=Ms),Ut)switch(P){case fr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFunc(n.ONE,n.ONE);break;case cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case uu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Xt("WebGLState: Invalid blending: ",P);break}else switch(P){case fr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case pa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case cu:Xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uu:Xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xt("WebGLState: Invalid blending: ",P);break}S=null,T=null,b=null,x=null,w.set(0,0,0),I=0,g=P,C=Ut}return}xt=xt||q,bt=bt||nt,Yt=Yt||rt,(q!==_||xt!==A)&&(n.blendEquationSeparate(j[q],j[xt]),_=q,A=xt),(nt!==S||rt!==T||bt!==b||Yt!==x)&&(n.blendFuncSeparate(ht[nt],ht[rt],ht[bt],ht[Yt]),S=nt,T=rt,b=bt,x=Yt),(it.equals(w)===!1||se!==I)&&(n.blendColor(it.r,it.g,it.b,se),w.copy(it),I=se),g=P,C=!1}function Rt(P,q){P.side===Qe?Gt(n.CULL_FACE):_t(n.CULL_FACE);let nt=P.side===nn;q&&(nt=!nt),vt(nt),P.blending===fr&&P.transparent===!1?ot(bs):ot(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let rt=P.stencilWrite;o.setTest(rt),rt&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ce(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?_t(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(P){U!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),U=P)}function te(P){P!==bd?(_t(n.CULL_FACE),P!==F&&(P===lu?n.cullFace(n.BACK):P===Md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),F=P}function kt(P){P!==k&&(V&&n.lineWidth(P),k=P)}function ce(P,q,nt){P?(_t(n.POLYGON_OFFSET_FILL),(O!==q||H!==nt)&&(O=q,H=nt,a.getReversed()&&(q=-q,nt=-nt),n.polygonOffset(q,nt))):Gt(n.POLYGON_OFFSET_FILL)}function me(P){P?_t(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function be(P){P===void 0&&(P=n.TEXTURE0+Y-1),tt!==P&&(n.activeTexture(P),tt=P)}function N(P,q,nt){nt===void 0&&(tt===null?nt=n.TEXTURE0+Y-1:nt=tt);let rt=ft[nt];rt===void 0&&(rt={type:void 0,texture:void 0},ft[nt]=rt),(rt.type!==P||rt.texture!==q)&&(tt!==nt&&(n.activeTexture(nt),tt=nt),n.bindTexture(P,q||zt[P]),rt.type=P,rt.texture=q)}function We(){let P=ft[tt];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function ue(){try{n.compressedTexImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function Te(){try{n.compressedTexImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function ct(){try{n.texSubImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function Be(){try{n.texSubImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function Wt(){try{n.compressedTexSubImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function Jt(){try{n.compressedTexSubImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function R(){try{n.texStorage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function B(){try{n.texImage2D(...arguments)}catch(P){Xt("WebGLState:",P)}}function et(){try{n.texImage3D(...arguments)}catch(P){Xt("WebGLState:",P)}}function J(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function ut(P,q){h[P]!==q&&(n.pixelStorei(P,q),h[P]=q)}function pt(P){K.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),K.copy(P))}function $(P){yt.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),yt.copy(P))}function Z(P,q){let nt=c.get(q);nt===void 0&&(nt=new WeakMap,c.set(q,nt));let rt=nt.get(P);rt===void 0&&(rt=n.getUniformBlockIndex(q,P.name),n.uniformBlockBinding(q,rt,rt),nt.set(P,rt))}function dt(P,q,nt){let xt=c.get(q).get(P);l[xt]!==nt&&(n.bindBufferBase(n.UNIFORM_BUFFER,xt,nt),l[xt]=nt)}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},tt=null,ft={},f={},l={},p=new WeakMap,m=[],y=null,v=!1,g=null,_=null,S=null,T=null,A=null,b=null,x=null,w=new xe(0,0,0),I=0,C=!1,U=null,F=null,k=null,O=null,H=null,K.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:_t,disable:Gt,bindFramebuffer:Ie,getBoundFramebuffer:Vt,drawBuffers:oe,useProgram:ye,setBlending:ot,setMaterial:Rt,setFlipSided:vt,setCullFace:te,setLineWidth:kt,setPolygonOffset:ce,setScissorTest:me,activeTexture:be,bindTexture:N,unbindTexture:We,compressedTexImage2D:ue,compressedTexImage3D:Te,texImage2D:B,texImage3D:et,pixelStorei:ut,getParameter:J,updateUBOMapping:Z,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:M,texSubImage2D:ct,texSubImage3D:Be,compressedTexSubImage2D:Wt,compressedTexSubImage3D:Jt,scissor:pt,viewport:$,reset:Pt}}function Ly(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,u=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,y=new FinalizationRegistry(R=>m.delete(R)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,M){return v?new OffscreenCanvas(R,M):tr("canvas")}function _(R,M,B){let et=1,J=Jt(R);if((J.width>B||J.height>B)&&(et=B/Math.max(J.width,J.height)),et<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ut=Math.floor(et*J.width),pt=Math.floor(et*J.height);f===void 0&&(f=g(ut,pt));let $=M?g(ut,pt):f;return $.width=ut,$.height=pt,$.getContext("2d").drawImage(R,0,0,ut,pt),Ht("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+ut+"x"+pt+")."),$}else return"data"in R&&Ht("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),R;return R}function S(R){return R.type===wn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function T(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,M,B,et,J,ut=!1){if(R!==null){if(n[R]!==void 0)return n[R];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pt;et&&(pt=t.get("EXT_texture_norm16"),pt||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=M;if(M===n.RED&&(B===n.FLOAT&&($=n.R32F),B===n.HALF_FLOAT&&($=n.R16F),B===n.UNSIGNED_BYTE&&($=n.R8),B===n.UNSIGNED_SHORT&&pt&&($=pt.R16_EXT),B===n.SHORT&&pt&&($=pt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.R8UI),B===n.UNSIGNED_SHORT&&($=n.R16UI),B===n.UNSIGNED_INT&&($=n.R32UI),B===n.BYTE&&($=n.R8I),B===n.SHORT&&($=n.R16I),B===n.INT&&($=n.R32I)),M===n.RG&&(B===n.FLOAT&&($=n.RG32F),B===n.HALF_FLOAT&&($=n.RG16F),B===n.UNSIGNED_BYTE&&($=n.RG8),B===n.UNSIGNED_SHORT&&pt&&($=pt.RG16_EXT),B===n.SHORT&&pt&&($=pt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RG8UI),B===n.UNSIGNED_SHORT&&($=n.RG16UI),B===n.UNSIGNED_INT&&($=n.RG32UI),B===n.BYTE&&($=n.RG8I),B===n.SHORT&&($=n.RG16I),B===n.INT&&($=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGB8UI),B===n.UNSIGNED_SHORT&&($=n.RGB16UI),B===n.UNSIGNED_INT&&($=n.RGB32UI),B===n.BYTE&&($=n.RGB8I),B===n.SHORT&&($=n.RGB16I),B===n.INT&&($=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&($=n.RGBA8UI),B===n.UNSIGNED_SHORT&&($=n.RGBA16UI),B===n.UNSIGNED_INT&&($=n.RGBA32UI),B===n.BYTE&&($=n.RGBA8I),B===n.SHORT&&($=n.RGBA16I),B===n.INT&&($=n.RGBA32I)),M===n.RGB&&(B===n.UNSIGNED_SHORT&&pt&&($=pt.RGB16_EXT),B===n.SHORT&&pt&&($=pt.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),M===n.RGBA){let Z=ut?Gr:ve.getTransfer(J);B===n.FLOAT&&($=n.RGBA32F),B===n.HALF_FLOAT&&($=n.RGBA16F),B===n.UNSIGNED_BYTE&&($=Z===Se?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&pt&&($=pt.RGBA16_EXT),B===n.SHORT&&pt&&($=pt.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(R,M){let B;return R?M===null||M===Ln||M===ws?B=n.DEPTH24_STENCIL8:M===wn?B=n.DEPTH32F_STENCIL8:M===pr&&(B=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ln||M===ws?B=n.DEPTH_COMPONENT24:M===wn?B=n.DEPTH_COMPONENT32F:M===pr&&(B=n.DEPTH_COMPONENT16),B}function w(R,M){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==ke&&R.minFilter!==mn?Math.log2(Math.max(M.width,M.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?M.mipmaps.length:1}function I(R){let M=new WeakRef(R);i.get(R).__ref=M,m.add(M),y.register(R,M,M)}function C(R){let M=i.get(R).__ref;M!==void 0&&(m.delete(M),y.unregister(M))}function U(R){k(R.target)}function F(R){O(R.target)}function k(R){R.removeEventListener("dispose",U),C(R),Y(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&h.delete(R)}function O(R){R.removeEventListener("dispose",F),C(R),Q(R)}function H(){for(let R of m){let M=R.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):k(M))}m.clear(),h.clear()}function Y(R){let M=i.get(R);if(M.__webglInit===void 0)return;let B=R.source,et=p.get(B);if(et){let J=et[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(R),Object.keys(et).length===0&&p.delete(B)}i.remove(R)}function V(R){let M=i.get(R);n.deleteTexture(M.__webglTexture);let B=R.source,et=p.get(B);delete et[M.__cacheKey],a.memory.textures--}function Q(R){let M=i.get(R);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&k(B),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(M.__webglFramebuffer[J]))for(let ut=0;ut<M.__webglFramebuffer[J].length;ut++)n.deleteFramebuffer(M.__webglFramebuffer[J][ut]);else n.deleteFramebuffer(M.__webglFramebuffer[J]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[J])}else{if(Array.isArray(M.__webglFramebuffer))for(let J=0;J<M.__webglFramebuffer.length;J++)n.deleteFramebuffer(M.__webglFramebuffer[J]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let J=0;J<M.__webglColorRenderbuffer.length;J++)M.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[J]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let et=R.textures;for(let J=0,ut=et.length;J<ut;J++){let pt=i.get(et[J]);pt.__webglTexture&&(n.deleteTexture(pt.__webglTexture),a.memory.textures--),i.remove(et[J])}i.remove(R)}let X=0;function tt(){X=0}function ft(){return X}function Et(R){X=R}function Qt(){let R=X;return R>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,R}function K(R){let M=[];return M.push(R.wrapS),M.push(R.wrapT),M.push(R.wrapR||0),M.push(R.magFilter),M.push(R.minFilter),M.push(R.anisotropy),M.push(R.internalFormat),M.push(R.format),M.push(R.type),M.push(R.generateMipmaps),M.push(R.mipmapsAutoUpdate),M.push(R.premultiplyAlpha),M.push(R.flipY),M.push(R.unpackAlignment),M.push(R.colorSpace),M.join()}function yt(R,M){let B=i.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let et=R.image;if(et===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(B,R,M);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function Ct(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ot(B,R,M);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function zt(R,M){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ot(B,R,M);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function _t(R,M){let B=i.get(R);if(R.version>0&&B.__version!==R.version){Rt(B,R,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let Gt={[Qs]:n.REPEAT,[ci]:n.CLAMP_TO_EDGE,[So]:n.MIRRORED_REPEAT},Ie={[ke]:n.NEAREST,[tl]:n.NEAREST_MIPMAP_NEAREST,[bu]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Vd]:n.LINEAR_MIPMAP_NEAREST,[mi]:n.LINEAR_MIPMAP_LINEAR},Vt={[Yd]:n.NEVER,[Lu]:n.ALWAYS,[Kd]:n.LESS,[Pu]:n.LEQUAL,[$d]:n.EQUAL,[Iu]:n.GEQUAL,[Zd]:n.GREATER,[Jd]:n.NOTEQUAL};function oe(R,M){let B=M.magFilter,et=M.minFilter;if(M.type===wn&&M.format!==hi&&M.format!==gi&&t.has("OES_texture_float_linear")===!1&&((B!==ke||et!==ke&&et!==tl)&&ui("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=ke,et=et!==ke&&et!==mn&&M.mipmaps.length>0?tl:ke),n.texParameteri(R,n.TEXTURE_WRAP_S,Gt[M.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Gt[M.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Gt[M.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ie[B]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ie[et]),M.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,Vt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===ke||M.minFilter!==bu&&M.minFilter!==mi||M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ye(R,M){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,M.addEventListener("dispose",U),I(M));let et=M.source,J=p.get(et);J===void 0&&(J={},p.set(et,J));let ut=K(M);if(ut!==R.__cacheKey){J[ut]===void 0&&(J[ut]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),J[ut].usedTimes++;let pt=J[R.__cacheKey];pt!==void 0&&(J[R.__cacheKey].usedTimes--,pt.usedTimes===0&&V(M)),R.__cacheKey=ut,R.__webglTexture=J[ut].texture}return B}function j(R,M,B){return Math.floor(Math.floor(R/B)/M)}function ht(R,M,B,et){let ut=R.updateRanges;if(ut.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,B,et,M.data);else{ut.sort((Pt,P)=>Pt.start-P.start);let pt=0;for(let Pt=1;Pt<ut.length;Pt++){let P=ut[pt],q=ut[Pt],nt=P.start+P.count,rt=j(q.start,M.width,4),xt=j(P.start,M.width,4);q.start<=nt+1&&rt===xt&&j(q.start+q.count-1,M.width,4)===rt?P.count=Math.max(P.count,q.start+q.count-P.start):(++pt,ut[pt]=q)}ut.length=pt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Z=e.getParameter(n.UNPACK_SKIP_PIXELS),dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Pt=0,P=ut.length;Pt<P;Pt++){let q=ut[Pt],nt=Math.floor(q.start/4),rt=Math.ceil(q.count/4),xt=nt%M.width,bt=Math.floor(nt/M.width),Yt=rt,it=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(n.TEXTURE_2D,0,xt,bt,Yt,it,B,et,M.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Z),e.pixelStorei(n.UNPACK_SKIP_ROWS,dt)}}function ot(R,M,B){let et=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(et=n.TEXTURE_3D);let J=ye(R,M),ut=M.source;e.bindTexture(et,R.__webglTexture,n.TEXTURE0+B);let pt=i.get(ut);if(ut.version!==pt.__version||J===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let it=ve.getPrimaries(ve.workingColorSpace),se=M.colorSpace===Ii?null:ve.getPrimaries(M.colorSpace),Ut=M.colorSpace===Ii||it===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let Z=_(M.image,!1,s.maxTextureSize);Z=Wt(M,Z);let dt=r.convert(M.format,M.colorSpace),Pt=r.convert(M.type),P=b(M.internalFormat,dt,Pt,M.normalized,M.colorSpace,M.isVideoTexture);oe(et,M);let q,nt=M.mipmaps,rt=M.isVideoTexture!==!0,xt=pt.__version===void 0||J===!0,bt=ut.dataReady,Yt=w(M,Z);if(M.isDepthTexture)P=x(M.format===gi,M.type),xt&&(rt?e.texStorage2D(n.TEXTURE_2D,1,P,Z.width,Z.height):e.texImage2D(n.TEXTURE_2D,0,P,Z.width,Z.height,0,dt,Pt,null));else if(M.isDataTexture)if(nt.length>0){rt&&xt&&e.texStorage2D(n.TEXTURE_2D,Yt,P,nt[0].width,nt[0].height);for(let it=0,se=nt.length;it<se;it++)q=nt[it],rt?bt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,dt,Pt,q.data):e.texImage2D(n.TEXTURE_2D,it,P,q.width,q.height,0,dt,Pt,q.data);M.generateMipmaps=!1}else rt?(xt&&e.texStorage2D(n.TEXTURE_2D,Yt,P,Z.width,Z.height),bt&&ht(M,Z,dt,Pt)):e.texImage2D(n.TEXTURE_2D,0,P,Z.width,Z.height,0,dt,Pt,Z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){rt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,P,nt[0].width,nt[0].height,Z.depth);for(let it=0,se=nt.length;it<se;it++)if(q=nt[it],M.format!==Gn)if(dt!==null)if(rt){if(bt)if(M.layerUpdates.size>0){let Ut=Gu(q.width,q.height,M.format,M.type);for(let Mt of M.layerUpdates){let re=q.data.subarray(Mt*Ut/q.data.BYTES_PER_ELEMENT,(Mt+1)*Ut/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,Mt,q.width,q.height,1,dt,re)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,dt,q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,it,P,q.width,q.height,Z.depth,0,q.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,it,0,0,0,q.width,q.height,Z.depth,dt,Pt,q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,it,P,q.width,q.height,Z.depth,0,dt,Pt,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{rt&&xt&&e.texStorage2D(n.TEXTURE_2D,Yt,P,nt[0].width,nt[0].height);for(let it=0,se=nt.length;it<se;it++)q=nt[it],M.format!==Gn?dt!==null?rt?bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,dt,q.data):e.compressedTexImage2D(n.TEXTURE_2D,it,P,q.width,q.height,0,q.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?bt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,q.width,q.height,dt,Pt,q.data):e.texImage2D(n.TEXTURE_2D,it,P,q.width,q.height,0,dt,Pt,q.data)}else if(M.isDataArrayTexture)if(rt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Yt,P,Z.width,Z.height,Z.depth),bt)if(M.layerUpdates.size>0){let it=Gu(Z.width,Z.height,M.format,M.type);for(let se of M.layerUpdates){let Ut=Z.data.subarray(se*it/Z.data.BYTES_PER_ELEMENT,(se+1)*it/Z.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,se,Z.width,Z.height,1,dt,Pt,Ut)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,dt,Pt,Z.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,P,Z.width,Z.height,Z.depth,0,dt,Pt,Z.data);else if(M.isData3DTexture)rt?(xt&&e.texStorage3D(n.TEXTURE_3D,Yt,P,Z.width,Z.height,Z.depth),bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,dt,Pt,Z.data)):e.texImage3D(n.TEXTURE_3D,0,P,Z.width,Z.height,Z.depth,0,dt,Pt,Z.data);else if(M.isFramebufferTexture){if(xt)if(rt)e.texStorage2D(n.TEXTURE_2D,Yt,P,Z.width,Z.height);else{let it=Z.width,se=Z.height;for(let Ut=0;Ut<Yt;Ut++)e.texImage2D(n.TEXTURE_2D,Ut,P,it,se,0,dt,Pt,null),it>>=1,se>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let it=n.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==it){it.appendChild(Z),h.add(M),it.onpaint=re=>{let Xe=re.changedElements;for(let Vn of h)Xe.includes(Vn.image)&&(Vn.needsUpdate=!0)},it.requestPaint();return}let se;try{se=it.getElementImageDefaultSize(Z)}catch(re){if(re.name!=="InvalidStateError")throw re;it.requestPaint();return}let Ut=Math.ceil(se.width),Mt=Math.ceil(se.height);if(Ut===0||Mt===0)return;(xt||R.__width!==Ut||R.__height!==Mt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ut,Mt,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ut,R.__height=Mt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Z,{width:Ut,height:Mt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(nt.length>0){if(rt&&xt){let it=Jt(nt[0]);e.texStorage2D(n.TEXTURE_2D,Yt,P,it.width,it.height)}for(let it=0,se=nt.length;it<se;it++)q=nt[it],rt?bt&&e.texSubImage2D(n.TEXTURE_2D,it,0,0,dt,Pt,q):e.texImage2D(n.TEXTURE_2D,it,P,dt,Pt,q);M.generateMipmaps=!1}else if(rt){if(xt){let it=Jt(Z);e.texStorage2D(n.TEXTURE_2D,Yt,P,it.width,it.height)}bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Pt,Z)}else e.texImage2D(n.TEXTURE_2D,0,P,dt,Pt,Z);S(M)&&M.mipmapsAutoUpdate===!0&&T(et),pt.__version=ut.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function Rt(R,M,B){if(M.image.length!==6)return;let et=ye(R,M),J=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let ut=i.get(J);if(J.version!==ut.__version||et===!0){e.activeTexture(n.TEXTURE0+B);let pt=ve.getPrimaries(ve.workingColorSpace),$=M.colorSpace===Ii?null:ve.getPrimaries(M.colorSpace),Z=M.colorSpace===Ii||pt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let dt=M.isCompressedTexture||M.image[0].isCompressedTexture,Pt=M.image[0]&&M.image[0].isDataTexture,P=[];for(let Mt=0;Mt<6;Mt++)!dt&&!Pt?P[Mt]=_(M.image[Mt],!0,s.maxCubemapSize):P[Mt]=Pt?M.image[Mt].image:M.image[Mt],P[Mt]=Wt(M,P[Mt]);let q=P[0],nt=r.convert(M.format,M.colorSpace),rt=r.convert(M.type),xt=b(M.internalFormat,nt,rt,M.normalized,M.colorSpace),bt=M.isVideoTexture!==!0,Yt=ut.__version===void 0||et===!0,it=J.dataReady,se=w(M,q);oe(n.TEXTURE_CUBE_MAP,M);let Ut;if(M.isDepthTexture){if(xt=x(M.format===gi,M.type),Yt)if(bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,q.width,q.height);else for(let Mt=0;Mt<6;Mt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,q.width,q.height,0,nt,rt,null)}else if(dt){bt&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,se,xt,q.width,q.height);for(let Mt=0;Mt<6;Mt++){Ut=P[Mt].mipmaps;for(let re=0;re<Ut.length;re++){let Xe=Ut[re];M.format!==Gn?nt!==null?bt?it&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,0,0,Xe.width,Xe.height,nt,Xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,xt,Xe.width,Xe.height,0,Xe.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,0,0,Xe.width,Xe.height,nt,rt,Xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re,xt,Xe.width,Xe.height,0,nt,rt,Xe.data)}}}else{if(Ut=M.mipmaps,bt&&Yt){Ut.length>0&&se++;let Mt=Jt(P[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,se,xt,Mt.width,Mt.height)}for(let Mt=0;Mt<6;Mt++)if(Pt){bt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,P[Mt].width,P[Mt].height,nt,rt,P[Mt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,P[Mt].width,P[Mt].height,0,nt,rt,P[Mt].data);for(let re=0;re<Ut.length;re++){let Vn=Ut[re].image[Mt].image;bt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,0,0,Vn.width,Vn.height,nt,rt,Vn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,xt,Vn.width,Vn.height,0,nt,rt,Vn.data)}}else{bt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,0,0,nt,rt,P[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,0,xt,nt,rt,P[Mt]);for(let re=0;re<Ut.length;re++){let Xe=Ut[re];bt?it&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,0,0,nt,rt,Xe.image[Mt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Mt,re+1,xt,nt,rt,Xe.image[Mt])}}}S(M)&&M.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),ut.__version=J.version,M.onUpdate&&M.onUpdate(M)}R.__version=M.version}function vt(R,M,B,et,J,ut){let pt=r.convert(B.format,B.colorSpace),$=r.convert(B.type),Z=b(B.internalFormat,pt,$,B.normalized,B.colorSpace),dt=i.get(M),Pt=i.get(B);if(Pt.__renderTarget=M,!dt.__hasExternalTextures){let P=Math.max(1,M.width>>ut),q=Math.max(1,M.height>>ut);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,ut,Z,P,q,M.depth,0,pt,$,null):e.texImage2D(J,ut,Z,P,q,0,pt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,J,Pt.__webglTexture,0,Te(M)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,J,Pt.__webglTexture,ut),e.bindFramebuffer(n.FRAMEBUFFER,null)}function te(R,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),M.depthBuffer){let et=M.depthTexture,J=et&&et.isDepthTexture?et.type:null,ut=x(M.stencilBuffer,J),pt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ct(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(M),ut,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(M),ut,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ut,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pt,n.RENDERBUFFER,R)}else{let et=M.textures;for(let J=0;J<et.length;J++){let ut=et[J],pt=r.convert(ut.format,ut.colorSpace),$=r.convert(ut.type),Z=b(ut.internalFormat,pt,$,ut.normalized,ut.colorSpace);ct(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Te(M),Z,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Te(M),Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(R,M,B){let et=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let J=i.get(M.depthTexture);J.__renderTarget=M;let ut=et?M.depthTexture.image[0]:M.depthTexture.image;(!J.__webglTexture||ut.width!==M.width||ut.height!==M.height)&&(ut.width=M.width,ut.height=M.height,M.depthTexture.needsUpdate=!0),et?_t(M.depthTexture,0):yt(M.depthTexture,0);let pt=J.__webglTexture,$=Te(M),Z=et?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,dt=M.depthTexture.format===gi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===hi)ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Z,pt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Z,pt,0);else if(M.depthTexture.format===gi)ct(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,dt,Z,pt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,dt,Z,pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ce(R){let M=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==R.depthTexture){let et=R.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),et){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,et.removeEventListener("dispose",J)};et.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=et}if(R.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let et=0;et<6;et++)kt(M.__webglFramebuffer[et],R,et);else R.texture.mipmaps.length>0?kt(M.__webglFramebuffer[0],R,0):kt(M.__webglFramebuffer,R,0);else if(B){M.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[et]),M.__webglDepthbuffer[et]===void 0)M.__webglDepthbuffer[et]=n.createRenderbuffer(),te(M.__webglDepthbuffer[et],R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer[et];n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ut)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),te(M.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ut=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ut),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,ut)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function me(R,M,B){let et=i.get(R);M!==void 0&&vt(et.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ce(R)}function be(R){let M=R.texture,B=i.get(R),et=i.get(M);R.addEventListener("dispose",F),I(R);let J=R.textures,ut=R.isWebGLCubeRenderTarget===!0,pt=J.length>1;if(pt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=M.version,a.memory.textures++),ut){B.__webglFramebuffer=[];for(let $=0;$<6;$++)if(M.mipmaps.length>0){B.__webglFramebuffer[$]=[];for(let Z=0;Z<M.mipmaps.length;Z++)B.__webglFramebuffer[$][Z]=n.createFramebuffer()}else B.__webglFramebuffer[$]=n.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let $=0;$<M.mipmaps.length;$++)B.__webglFramebuffer[$]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(pt)for(let $=0,Z=J.length;$<Z;$++){let dt=i.get(J[$]);dt.__webglTexture===void 0&&(dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&ct(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let $=0;$<J.length;$++){let Z=J[$];B.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[$]);let dt=r.convert(Z.format,Z.colorSpace),Pt=r.convert(Z.type),P=b(Z.internalFormat,dt,Pt,Z.normalized,Z.colorSpace,R.isXRRenderTarget===!0),q=Te(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,P,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,B.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),te(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ut){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),oe(n.TEXTURE_CUBE_MAP,M);for(let $=0;$<6;$++)if(M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)vt(B.__webglFramebuffer[$][Z],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Z);else vt(B.__webglFramebuffer[$],R,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);S(M)?T(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(pt){for(let $=0,Z=J.length;$<Z;$++){let dt=J[$],Pt=i.get(dt),P=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(P=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(P,Pt.__webglTexture),oe(P,dt),vt(B.__webglFramebuffer,R,dt,n.COLOR_ATTACHMENT0+$,P,0),S(dt)&&T(P)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,et.__webglTexture),oe($,M),M.mipmaps.length>0)for(let Z=0;Z<M.mipmaps.length;Z++)vt(B.__webglFramebuffer[Z],R,M,n.COLOR_ATTACHMENT0,$,Z);else vt(B.__webglFramebuffer,R,M,n.COLOR_ATTACHMENT0,$,0);S(M)?T($):M.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&ce(R)}function N(R){let M=R.textures;for(let B=0,et=M.length;B<et;B++){let J=M[B];if(S(J)&&J.mipmapsAutoUpdate===!0){let ut=A(R),pt=i.get(J).__webglTexture;e.bindTexture(ut,pt),T(ut),e.unbindTexture()}}}let We=[];function ue(R){if(R.samples>0){if(ct(R)===!1){let M=R.textures,B=R.width,et=R.height,J=n.COLOR_BUFFER_BIT,ut=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pt=i.get(R),$=M.length>1;if($)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,pt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Pt=i.get(M[dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Pt,0)}n.blitFramebuffer(0,0,B,et,0,0,B,et,J,n.NEAREST),l===!0&&(We.length=0,We.push(n.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&We.push(ut),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,pt.__webglColorRenderbuffer[dt]);let Pt=i.get(M[dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,Pt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,pt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let M=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Te(R){return Math.min(s.maxSamples,R.samples)}function ct(R){let M=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Be(R){let M=a.render.frame;u.get(R)!==M&&(u.set(R,M),R.update())}function Wt(R,M){let B=R.colorSpace,et=R.format,J=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==Ai&&B!==Ii&&(ve.getTransfer(B)===Se?(et!==Gn||J!==In)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xt("WebGLTextures: Unsupported texture color space:",B)),M}function Jt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=tt,this.getTextureUnits=ft,this.setTextureUnits=Et,this.setTexture2D=yt,this.setTexture2DArray=Ct,this.setTexture3D=zt,this.setTextureCube=_t,this.rebindTextures=me,this.setupRenderTarget=be,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ue,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ct,this.dispose=H}function Dy(n,t){function e(i,s=Ii){let r,a=ve.getTransfer(s);if(i===In)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Su)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Eu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mu)return n.BYTE;if(i===wu)return n.SHORT;if(i===pr)return n.UNSIGNED_SHORT;if(i===el)return n.INT;if(i===Ln)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===un)return n.HALF_FLOAT;if(i===Tu)return n.ALPHA;if(i===Au)return n.RGB;if(i===Gn)return n.RGBA;if(i===hi)return n.DEPTH_COMPONENT;if(i===gi)return n.DEPTH_STENCIL;if(i===Ru)return n.RED;if(i===sl)return n.RED_INTEGER;if(i===$i)return n.RG;if(i===rl)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===xa||i===ya||i===_a||i===ba)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ya)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ol||i===ll||i===cl||i===ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hl||i===dl||i===fl||i===pl||i===ml||i===Ma||i===gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hl||i===dl)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===pl)return r.COMPRESSED_R11_EAC;if(i===ml)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ma)return r.COMPRESSED_RG11_EAC;if(i===gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vl||i===xl||i===yl||i===_l||i===bl||i===Ml||i===wl||i===Sl||i===El||i===Tl||i===Al||i===Rl||i===Cl||i===Pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===xl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===El)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Il||i===Ll||i===Dl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Il)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nl||i===Ul||i===wa||i===kl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ws?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}function Fy(n,t){function e(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Ou(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,_,S,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),h(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),f(v,g),g.isMeshPhysicalMaterial&&p(v,g,T)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),y(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?l(v,g,_,S):g.isSpriteMaterial?c(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,e(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===nn&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,e(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===nn&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,e(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,e(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,T=_.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(ky.makeRotationFromEuler(T)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Hf),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function l(v,g,_,S){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*_,v.scale.value=S*.5,g.map&&(v.map.value=g.map,e(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function c(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,e(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,e(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function h(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,_){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===nn&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function y(v,g){let _=t.get(g).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Oy(n,t,e,i){let s={},r={};function a(_,S){let T=S.program;i.uniformBlockBinding(_,T,s[_.id])}function o(_,S){let T=s[_.id];T===void 0&&(m(_),T=l(_),s[_.id]=T,_.addEventListener("dispose",v));let A=S.program;i.updateUBOMapping(_,A);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let S=n.createBuffer(),T=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],T=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,x=T.length;b<x;b++){let w=T[b];if(Array.isArray(w))for(let I=0,C=w.length;I<C;I++)u(w[I],b,I,A);else u(w,b,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,S,T,A){if(f(_,S,T,A)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let C=x[I],U=y(C,!0);h(C,_.__data,w),w+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function h(_,S,T){typeof _=="number"||typeof _=="boolean"?S[T]=_:_.isMatrix3?(S[T]=_.elements[0],S[T+1]=_.elements[1],S[T+2]=_.elements[2],S[T+3]=0,S[T+4]=_.elements[3],S[T+5]=_.elements[4],S[T+6]=_.elements[5],S[T+7]=0,S[T+8]=_.elements[6],S[T+9]=_.elements[7],S[T+10]=_.elements[8],S[T+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-T),T):_.toArray(S,T)}function f(_,S,T,A){let b=_.value,x=S+"_"+T;if(Array.isArray(b)){A[x]===void 0&&(A[x]=[]);let w=A[x],I=!1;for(let C=0;C<b.length;C++)p(b[C],w,C)===!0&&(I=!0);return I}return p(b,A,x)}function p(_,S,T){if(S[T]===void 0)return typeof _=="number"||typeof _=="boolean"?S[T]=_:ArrayBuffer.isView(_)?S[T]=_.slice():S[T]=_.clone(),!0;{let A=S[T];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return S[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function m(_){let S=_.uniforms,T=0,A=16;for(let x=0,w=S.length;x<w;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,U=I.length;C<U;C++){let F=I[C],k=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(S[x])||Array.isArray(F.value),H=T;for(let V=0,Q=k.length;V<Q;V++){let X=k[V],tt=y(X,O),ft=T%A,Et=ft%tt.boundary,Qt=ft+Et;T+=Et,Qt!==0&&A-Qt<tt.storage&&(T+=A-Qt),V===0&&(H=T),T+=tt.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((T-H)/Float32Array.BYTES_PER_ELEMENT),F.__offset=H}}let b=T%A;return b>0&&(T+=A-b),_.__size=T,_.__cache={},this}function y(_,S){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function v(_){let S=_.target;S.removeEventListener("dispose",v),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}function zy(){return vi===null&&(vi=new Kr(By,16,16,$i,un),vi.name="DFG_LUT",vi.minFilter=mn,vi.magFilter=mn,vi.wrapS=ci,vi.wrapT=ci,vi.generateMipmaps=!1,vi.needsUpdate=!0),vi}var t0,e0,n0,i0,s0,r0,a0,o0,l0,c0,u0,h0,d0,f0,p0,m0,g0,v0,x0,y0,_0,b0,M0,w0,S0,E0,T0,A0,R0,C0,P0,I0,L0,D0,N0,U0,k0,F0,O0,B0,z0,G0,H0,V0,W0,X0,q0,Y0,K0,$0,Z0,J0,j0,Q0,tg,eg,ng,ig,sg,rg,ag,og,lg,cg,ug,hg,dg,fg,pg,mg,gg,vg,xg,yg,_g,bg,Mg,wg,Sg,Eg,Tg,Ag,Rg,Cg,Pg,Ig,Lg,Dg,Ng,Ug,kg,Fg,Og,Bg,zg,Gg,Hg,Vg,Wg,Xg,qg,Yg,Kg,$g,Zg,Jg,jg,Qg,tv,ev,nv,iv,sv,rv,av,ov,lv,cv,uv,hv,dv,fv,pv,mv,gv,vv,xv,yv,_v,bv,Mv,wv,Sv,Ev,Tv,Av,Rv,Cv,Pv,Iv,Lv,ae,Ts,Gl,Dv,ff,Nv,Xu,wt,xi,Bl,kv,Df,pf,Hv,Vv,Nf,Uf,Wv,Xv,qv,Vl,ix,kf,Ff,Of,Bf,zf,Gf,mf,gf,vf,xf,yf,qu,Yu,Ku,Vu,mr,qx,Yx,Mf,Jx,zl,iy,ry,oy,cy,hy,py,Zu,Ju,My,Ty,Ay,Ry,Cy,If,Sa,Wu,Ny,Uy,ju,Qu,ky,Hf,By,vi,gr,Zi=ai(()=>{Hu();Hu();t0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,n0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,o0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,c0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,u0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,f0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,p0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,g0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,_0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,b0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,M0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,w0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,S0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,E0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C0="gl_FragColor = linearToOutputTexel( gl_FragColor );",P0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,I0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,L0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,F0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,O0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,B0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,z0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,G0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,H0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,X0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,J0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,j0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Q0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,tg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,cg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,pg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ng=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ug=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,kg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Bg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Vg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Yg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Kg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,jg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tv=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,av=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ov=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,lv=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hv=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dv=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,fv=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,pv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,mv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,gv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,vv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,xv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yv=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,_v=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Sv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ev=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Av=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Iv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Lv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:t0,alphahash_pars_fragment:e0,alphamap_fragment:n0,alphamap_pars_fragment:i0,alphatest_fragment:s0,alphatest_pars_fragment:r0,aomap_fragment:a0,aomap_pars_fragment:o0,batching_pars_vertex:l0,batching_vertex:c0,begin_vertex:u0,beginnormal_vertex:h0,bsdfs:d0,iridescence_fragment:f0,bumpmap_pars_fragment:p0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:g0,clipping_planes_pars_vertex:v0,clipping_planes_vertex:x0,color_fragment:y0,color_pars_fragment:_0,color_pars_vertex:b0,color_vertex:M0,common:w0,defaultnormal_vertex:S0,displacementmap_pars_vertex:E0,displacementmap_vertex:T0,emissivemap_fragment:A0,emissivemap_pars_fragment:R0,colorspace_fragment:C0,colorspace_pars_fragment:P0,envmap_fragment:I0,envmap_common_pars_fragment:L0,envmap_pars_fragment:D0,envmap_pars_vertex:N0,envmap_physical_pars_fragment:X0,envmap_vertex:U0,fog_vertex:k0,fog_pars_vertex:F0,fog_fragment:O0,fog_pars_fragment:B0,gradientmap_pars_fragment:z0,lightmap_pars_fragment:G0,lights_lambert_fragment:H0,lights_lambert_pars_fragment:V0,lights_pars_begin:W0,lights_toon_fragment:q0,lights_toon_pars_fragment:Y0,lights_phong_fragment:K0,lights_phong_pars_fragment:$0,lights_physical_fragment:Z0,lights_physical_pars_fragment:J0,lights_fragment_begin:j0,lights_fragment_maps:Q0,lights_fragment_end:tg,lightprobes_pars_fragment:eg,logdepthbuf_fragment:ng,logdepthbuf_pars_fragment:ig,logdepthbuf_pars_vertex:sg,logdepthbuf_vertex:rg,map_fragment:ag,map_pars_fragment:og,map_particle_fragment:lg,map_particle_pars_fragment:cg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:hg,morphinstance_vertex:dg,morphcolor_vertex:fg,morphnormal_vertex:pg,morphtarget_pars_vertex:mg,morphtarget_vertex:gg,normal_fragment_begin:vg,normal_fragment_maps:xg,normal_pars_fragment:yg,normal_pars_vertex:_g,normal_vertex:bg,normalmap_pars_fragment:Mg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Tg,opaque_fragment:Ag,packing:Rg,premultiplied_alpha_fragment:Cg,project_vertex:Pg,dithering_fragment:Ig,dithering_pars_fragment:Lg,roughnessmap_fragment:Dg,roughnessmap_pars_fragment:Ng,shadowmap_pars_fragment:Ug,shadowmap_pars_vertex:kg,shadowmap_vertex:Fg,shadowmask_pars_fragment:Og,skinbase_vertex:Bg,skinning_pars_vertex:zg,skinning_vertex:Gg,skinnormal_vertex:Hg,specularmap_fragment:Vg,specularmap_pars_fragment:Wg,tonemapping_fragment:Xg,tonemapping_pars_fragment:qg,transmission_fragment:Yg,transmission_pars_fragment:Kg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:jg,background_vert:Qg,background_frag:tv,backgroundCube_vert:ev,backgroundCube_frag:nv,cube_vert:iv,cube_frag:sv,depth_vert:rv,depth_frag:av,distance_vert:ov,distance_frag:lv,equirect_vert:cv,equirect_frag:uv,linedashed_vert:hv,linedashed_frag:dv,meshbasic_vert:fv,meshbasic_frag:pv,meshlambert_vert:mv,meshlambert_frag:gv,meshmatcap_vert:vv,meshmatcap_frag:xv,meshnormal_vert:yv,meshnormal_frag:_v,meshphong_vert:bv,meshphong_frag:Mv,meshphysical_vert:wv,meshphysical_frag:Sv,meshtoon_vert:Ev,meshtoon_frag:Tv,points_vert:Av,points_frag:Rv,shadow_vert:Cv,shadow_frag:Pv,sprite_vert:Iv,sprite_frag:Lv},Ts=class extends cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Zr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new zn(5,5,5),r=new Ve({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:nn,blending:bs});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=mn),new Yi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Gl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Yi(1,10,null),this._boxMesh=new Ne(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Pi||t.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=df(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Dv=256,ff=256,Nv=512,Xu=class{constructor(t){this._cubeMapGenerator=new Gl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Fl(6/r),16),Dv),o=Math.min(2*a,ff),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Hl(a,!1,!1),i.texture.minFilter=mn);let h=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Uv());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Pi||t.mapping===Ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Fl(s),ff),Nv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};wt={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},xi={basic:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:hn([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:hn([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:hn([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new xe(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:hn([wt.points,wt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:hn([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:hn([wt.common,wt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:hn([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:hn([wt.sprite,wt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:hn([wt.common,wt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:hn([wt.lights,wt.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};xi.physical={uniforms:hn([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new jt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};Bl={r:0,b:0,g:0},kv=new fe,Df=new jt;Df.set(-1,0,0,0,1,0,0,0,1);pf=256,Hv=3,Vv=20,Nf=256,Uf=16,Wv=3,Xv=new L,qv=new xe,Vl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Xv}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(qv));let v=new Yi(i,s,u);return v.position.copy(o),v.update(l,t),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=m,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(pf,Fl(t))}_fromTexture(t,e){t.mapping===Pi||t.mapping===Ki?this._setSize(t.image.length===0?pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Hl(t,!1,!1),i=Math.log2(t)-Hv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Hl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Yv(),this._integrationMaterial=Kv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Uf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Wv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Nf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=$v());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};ix={[fu]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[mu]:"CINEON_TONE_MAPPING",[gu]:"ACES_FILMIC_TONE_MAPPING",[xu]:"AGX_TONE_MAPPING",[yu]:"NEUTRAL_TONE_MAPPING",[vu]:"CUSTOM_TONE_MAPPING"};kf=new gn,Ff=new Zn(1,1),Of=new Jr(1),Bf=new Vr,zf=new Co,Gf=new Zr,mf=[],gf=[],vf=new Float32Array(16),xf=new Float32Array(9),yf=new Float32Array(4);qu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sx(e.type)}},Yu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wx(e.type)}},Ku=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Vu=/(\w+)(\])?(\[|\.)?/g;mr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Xx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};qx=37297,Yx=0;Mf=new jt;Jx={[fu]:"Linear",[pu]:"Reinhard",[mu]:"Cineon",[gu]:"ACESFilmic",[xu]:"AgX",[yu]:"Neutral",[vu]:"Custom"};zl=new L;iy=/^[ \t]*#include +<([\w\d./]+)>/gm;ry=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;oy={[fa]:"SHADOWMAP_TYPE_PCF",[dr]:"SHADOWMAP_TYPE_VSM"};cy={[Ki]:"ENVMAP_MODE_REFRACTION"};hy={[du]:"ENVMAP_BLENDING_MULTIPLY",[zd]:"ENVMAP_BLENDING_MIX",[Gd]:"ENVMAP_BLENDING_ADD"};py=0,Zu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ju(t),e.set(t,i)),i}},Ju=class{constructor(t){this.id=py++,this.code=t,this.usedTimes=0}};My=0;Ty=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ay=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ry=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],Cy=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],If=new fe,Sa=new L,Wu=new L;Ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Uy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ju=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ve({vertexShader:Ny,fragmentShader:Uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ne(new Ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qu=class extends di{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,m=null,y=typeof XRWebGLBinding<"u",v=new ju,g={},_=e.getContextAttributes(),S=null,T=null,A=[],b=[],x=new st,w=null,I=null,C=new Ye;C.viewport=new ie;let U=new Ye;U.viewport=new ie;let F=[C,U],k=new Jo,O=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let yt=A[K];return yt===void 0&&(yt=new ir,A[K]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(K){let yt=A[K];return yt===void 0&&(yt=new ir,A[K]=yt),yt.getGripSpace()},this.getHand=function(K){let yt=A[K];return yt===void 0&&(yt=new ir,A[K]=yt),yt.getHandSpace()};function Y(K){let yt=b.indexOf(K.inputSource);if(yt===-1)return;let Ct=A[yt];Ct!==void 0&&(Ct.update(K.inputSource,K.frame,c||a),Ct.dispatchEvent({type:K.type,data:K.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<A.length;K++){let yt=b[K];yt!==null&&(b[K]=null,A[K].disconnect(yt))}O=null,H=null,v.reset();for(let K in g)delete g[K];if(t.setRenderTarget(S),p=null,f=null,h=null,s=null,T=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&y&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,zt=null,_t=null;_.depth&&(_t=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=_.stencil?gi:hi,zt=_.stencil?ws:Ln);let Gt={colorFormat:e.RGBA8,depthFormat:_t,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(Gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),T=new cn(f.textureWidth,f.textureHeight,{format:Gn,type:In,depthTexture:new Zn(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new cn(p.framebufferWidth,p.framebufferHeight,{format:Gn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(K){for(let yt=0;yt<K.removed.length;yt++){let Ct=K.removed[yt],zt=b.indexOf(Ct);zt>=0&&(b[zt]=null,A[zt].disconnect(Ct))}for(let yt=0;yt<K.added.length;yt++){let Ct=K.added[yt],zt=b.indexOf(Ct);if(zt===-1){for(let Gt=0;Gt<A.length;Gt++)if(Gt>=b.length){b.push(Ct),zt=Gt;break}else if(b[Gt]===null){b[Gt]=Ct,zt=Gt;break}if(zt===-1)break}let _t=A[zt];_t&&_t.connect(Ct)}}function X(K,yt){yt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(yt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let yt=K.near,Ct=K.far;v.texture!==null&&(v.depthNear>0&&(yt=v.depthNear),v.depthFar>0&&(Ct=v.depthFar)),k.near=U.near=C.near=yt,k.far=U.far=C.far=Ct,(O!==k.near||H!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),O=k.near,H=k.far),k.layers.mask=K.layers.mask|6,C.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let zt=K.parent,_t=k.cameras;X(k,zt);for(let Gt=0;Gt<_t.length;Gt++)X(_t[Gt],zt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),tt(K,k,zt)};function tt(K,yt,Ct){Ct===null?K.matrix.copy(yt.matrixWorld):(K.matrix.copy(Ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(yt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(yt.projectionMatrix),K.projectionMatrixInverse.copy(yt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=To*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(K){l=K,f!==null&&(f.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(k)},this.getCameraTexture=function(K){return g[K]};let ft=null;function Et(K,yt){if(u=yt.getViewerPose(c||a),m=yt,u!==null){let Ct=u.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let zt=!1;Ct.length!==k.cameras.length&&(k.cameras.length=0,zt=!0);for(let Vt=0;Vt<Ct.length;Vt++){let oe=Ct[Vt],ye=null;if(p!==null)ye=p.getViewport(oe);else{let ht=h.getViewSubImage(f,oe);ye=ht.viewport,Vt===0&&(t.setRenderTargetTextures(T,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(T))}let j=F[Vt];j===void 0&&(j=new Ye,j.layers.enable(Vt),j.viewport=new ie,F[Vt]=j),j.matrix.fromArray(oe.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(oe.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(ye.x,ye.y,ye.width,ye.height),Vt===0&&(k.matrix.copy(j.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),zt===!0&&k.cameras.push(j)}let _t=s.enabledFeatures;if(_t&&_t.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){h=i.getBinding();let Vt=h.getDepthInformation(Ct[0]);Vt&&Vt.isValid&&Vt.texture&&v.init(Vt,s.renderState)}if(_t&&_t.includes("camera-access")&&y){t.state.unbindTexture(),h=i.getBinding();for(let Vt=0;Vt<Ct.length;Vt++){let oe=Ct[Vt].camera;if(oe){let ye=g[oe];ye||(ye=new jr,g[oe]=ye);let j=h.getCameraImage(oe);ye.sourceTexture=j}}}}for(let Ct=0;Ct<A.length;Ct++){let zt=b[Ct],_t=A[Ct];zt!==null&&_t!==void 0&&_t.update(zt,yt,c||a)}ft&&ft(K,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),m=null}let Qt=new Lf;Qt.setAnimationLoop(Et),this.setAnimationLoop=function(K){ft=K},this.dispose=function(){}}},ky=new fe,Hf=new jt;Hf.set(-1,0,0,0,1,0,0,0,1);By=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vi=null;gr=class{constructor(t={}){let{canvas:e=Qd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=In}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let y=p,v=new Set([al,rl,sl]),g=new Set([In,Ln,pr,ws,nl,il]),_=new Uint32Array(4),S=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,F=null,k=null,O=null,H=null;this._outputColorSpace=pn;let Y=0,V=0,Q=null,X=-1,tt=null,ft=new ie,Et=new ie,Qt=null,K=new xe(0),yt=0,Ct=e.width,zt=e.height,_t=1,Gt=null,Ie=null,Vt=new ie(0,0,Ct,zt),oe=new ie(0,0,Ct,zt),ye=!1,j=new xs,ht=new Po,ot=!1,Rt=!1,vt=new fe,te=new L,kt=new ie,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},me=!1;function be(){return Q===null?_t:1}let N=i;function We(E,D){return e.getContext(E,D)}let ue,Te,ct,Be,Wt,Jt,R,M,B,et,J,ut,pt,$,Z,dt,Pt,P,q,nt,rt,xt,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),N===null){let D="webgl2";if(N=We(D,E),N===null)throw We(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(E){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Xt("WebGLRenderer: "+E.message),E}function Yt(){ue=new Jv(N),ue.init(),rt=new Dy(N,ue),Te=new zv(N,ue,t,rt),ct=new Iy(N,ue),Te.reversedDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),k=N.createFramebuffer(),O=N.createFramebuffer(),H=N.createFramebuffer(),Be=new tx(N),Wt=new vy,Jt=new Ly(N,ue,ct,Wt,Te,rt,Be),R=new Zv(C),M=new Qm(N),xt=new Ov(N,M),B=new jv(N,M,Be,xt),et=new nx(N,B,M,xt,Be),P=new ex(N,Te,Jt),Z=new Gv(Wt),J=new gy(C,R,ue,Te,xt,Z),ut=new Fy(C,Wt),pt=new yy,$=new Ey(ue),Pt=new Fv(C,R,ct,et,m,l),dt=new Py(C,et,Te),bt=new Oy(N,Be,Te,ct),q=new Bv(N,ue,Be),nt=new Qv(N,ue,Be),Be.programs=J.programs,C.capabilities=Te,C.extensions=ue,C.properties=Wt,C.renderLists=pt,C.shadowMap=dt,C.state=ct,C.info=Be}y!==In&&(I=new sx(y,e.width,e.height,o,s,r));let it=new Qu(C,N);this.xr=it,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let E=ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return _t},this.setPixelRatio=function(E){E===void 0||E===_t||(_t=E,this.setSize(Ct,zt,!1))},this.getSize=function(E){return E.set(Ct,zt)},this.setSize=function(E,D,W=!0){if(it.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=E,zt=D,e.width=Math.floor(E*_t),e.height=Math.floor(D*_t),W===!0&&(e.style.width=E+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,D)},this.getDrawingBufferSize=function(E){return E.set(Ct*_t,zt*_t).floor()},this.setDrawingBufferSize=function(E,D,W){Ct=E,zt=D,_t=W,e.width=Math.floor(E*W),e.height=Math.floor(D*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,D)},this.setEffects=function(E){if(y===In){Xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let D=0;D<E.length;D++)if(E[D].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(ft)},this.getViewport=function(E){return E.copy(Vt)},this.setViewport=function(E,D,W,z){E.isVector4?Vt.set(E.x,E.y,E.z,E.w):Vt.set(E,D,W,z),ct.viewport(ft.copy(Vt).multiplyScalar(be()).round())},this.getScissor=function(E){return E.copy(oe)},this.setScissor=function(E,D,W,z){E.isVector4?oe.set(E.x,E.y,E.z,E.w):oe.set(E,D,W,z),ct.scissor(Et.copy(oe).multiplyScalar(be()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(E){ct.setScissorTest(ye=E)},this.setOpaqueSort=function(E){Gt=E},this.setTransparentSort=function(E){Ie=E},this.getClearColor=function(E){return E.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor(...arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha(...arguments)},this.clear=function(E=!0,D=!0,W=!0){let z=0;if(E){let G=!1;if(Q!==null){let mt=Q.texture.format;G=v.has(mt)}if(G){let mt=Q.texture.type,It=g.has(mt),gt=Pt.getClearColor(),St=Pt.getClearAlpha(),Ot=gt.r,$t=gt.g,ge=gt.b;It?(_[0]=Ot,_[1]=$t,_[2]=ge,_[3]=St,N.clearBufferuiv(N.COLOR,0,_)):(S[0]=Ot,S[1]=$t,S[2]=ge,S[3]=St,N.clearBufferiv(N.COLOR,0,S))}else z|=N.COLOR_BUFFER_BIT}D&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),I!==null&&I.dispose(),Pt.dispose(),pt.dispose(),$.dispose(),Jt.dispose(),Wt.dispose(),R.dispose(),et.dispose(),B.dispose(),xt.dispose(),bt.dispose(),J.dispose(),it.dispose(),it.removeEventListener("sessionstart",Ch),it.removeEventListener("sessionend",Ph),rs.stop()};function se(E){E.preventDefault(),Uu("WebGLRenderer: Context Lost."),U=!0}function Ut(){Uu("WebGLRenderer: Context Restored."),U=!1;let E=Be.autoReset,D=dt.enabled,W=dt.autoUpdate,z=dt.needsUpdate,G=dt.type;Yt(),Be.autoReset=E,dt.enabled=D,dt.autoUpdate=W,dt.needsUpdate=z,dt.type=G}function Mt(E){Xt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function re(E){let D=E.target;D.removeEventListener("dispose",re),Xe(D)}function Xe(E){Vn(E),Wt.remove(E)}function Vn(E){let D=Wt.get(E).programs;D!==void 0&&(D.forEach(function(W){J.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&J.releaseShaderCache(E))}this.renderBufferDirect=function(E,D,W,z,G,mt){D===null&&(D=ce);let It=G.isMesh&&G.matrixWorld.determinantAffine()<0,gt=Cp(E,D,W,z,G);ct.setMaterial(z,It);let St=W.index,Ot=1;if(z.wireframe===!0){if(St=B.getWireframeAttribute(W),St===void 0)return;Ot=2}let $t=W.drawRange,ge=W.attributes.position,Dt=$t.start*Ot,he=($t.start+$t.count)*Ot;mt!==null&&(Dt=Math.max(Dt,mt.start*Ot),he=Math.min(he,(mt.start+mt.count)*Ot)),St!==null?(Dt=Math.max(Dt,0),he=Math.min(he,St.count)):ge!=null&&(Dt=Math.max(Dt,0),he=Math.min(he,ge.count));let ze=he-Dt;if(ze<0||ze===1/0)return;xt.setup(G,z,gt,W,St);let Re,Ae=q;if(St!==null&&(Re=M.get(St),Ae=nt,Ae.setIndex(Re)),G.isMesh)z.wireframe===!0?(ct.setLineWidth(z.wireframeLinewidth*be()),Ae.setMode(N.LINES)):Ae.setMode(N.TRIANGLES);else if(G.isLine){let rn=z.linewidth;rn===void 0&&(rn=1),ct.setLineWidth(rn*be()),G.isLineSegments?Ae.setMode(N.LINES):G.isLineLoop?Ae.setMode(N.LINE_LOOP):Ae.setMode(N.LINE_STRIP)}else G.isPoints?Ae.setMode(N.POINTS):G.isSprite&&Ae.setMode(N.TRIANGLES);if(G.isBatchedMesh)if(ue.get("WEBGL_multi_draw"))Ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let rn=G._multiDrawStarts,Lt=G._multiDrawCounts,fn=G._multiDrawCount,Me=St?M.get(St).bytesPerElement:1,as=Wt.get(z).currentProgram.getUniforms();for(let an=0;an<fn;an++)as.setValue(N,"_gl_DrawID",an),Ae.render(rn[an]/Me,Lt[an])}else if(G.isInstancedMesh)Ae.renderInstances(Dt,ze,G.count);else if(W.isInstancedBufferGeometry){let rn=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Lt=Math.min(W.instanceCount,rn);Ae.renderInstances(Dt,ze,Lt)}else Ae.render(Dt,ze)};function Rh(E,D,W,z){F!==null&&E.isNodeMaterial&&F.setObject(z,E),ot===!0&&Z.setState(E,W,!1),E.transparent===!0&&E.side===Qe&&E.forceSinglePass===!1?(E.side=nn,E.needsUpdate=!0,Pr(E,D,z),E.side=Jn,E.needsUpdate=!0,Pr(E,D,z),E.side=Qe):Pr(E,D,z)}this.compile=function(E,D,W=null){W===null&&(W=E),F!==null&&F.renderStart(E,D,W),b=$.get(W),b.init(D),w.push(b),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),E!==W&&E.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),F!==null&&F.updateLights(b.state.lightsArray),Rt=this.localClippingEnabled,ot=Z.init(this.clippingPlanes,Rt),ot===!0&&Z.setGlobalState(this.clippingPlanes,D),F!==null&&dt.render(b.state.shadowsArray,W,D);let z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let mt=G.material;if(mt)if(Array.isArray(mt))for(let It=0;It<mt.length;It++){let gt=mt[It];Rh(gt,W,D,G),z.add(gt)}else Rh(mt,W,D,G),z.add(mt)}),b=w.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(E,D,W=null){let z=this.compile(E,D,W);return new Promise(G=>{function mt(){if(z.forEach(function(It){let St=Wt.get(It).currentProgram;(St===void 0||St.isReady())&&z.delete(It)}),z.size===0){G(E);return}setTimeout(mt,10)}ue.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let bc=null;function Ap(E){bc&&bc(E)}function Ch(){rs.stop()}function Ph(){rs.start()}let rs=new Lf;rs.setAnimationLoop(Ap),typeof self<"u"&&rs.setContext(self),this.setAnimationLoop=function(E){bc=E,it.setAnimationLoop(E),E===null?rs.stop():rs.start()},it.addEventListener("sessionstart",Ch),it.addEventListener("sessionend",Ph),this.render=function(E,D){if(D!==void 0&&D.isCamera!==!0){Xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;F!==null&&F.renderStart(E,D);let W=it.enabled===!0&&it.isPresenting===!0,z=I!==null&&(Q===null||W)&&I.begin(C,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,D,Q),b=$.get(E,w.length),b.init(D),b.state.textureUnits=Jt.getTextureUnits(),w.push(b),vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ht.setFromArrayCamera(D):j.setFromProjectionMatrix(vt,Bn,D.reversedDepth),Rt=this.localClippingEnabled,ot=Z.init(this.clippingPlanes,Rt),A=pt.get(E,x.length),A.init(),x.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let It=C.xr.getDepthSensingMesh();It!==null&&Mc(It,D,-1/0,C.sortObjects)}Mc(E,D,0,C.sortObjects),A.finish(),F!==null&&F.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Gt,Ie),me=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,me&&Pt.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ot===!0&&Z.beginShadows();let G=b.state.shadowsArray;if(dt.render(G,E,D),ot===!0&&Z.endShadows(),(z&&I.hasRenderPass())===!1){let It=A.opaque,gt=A.transmissive;if(b.setupLights(),D.isArrayCamera){let St=D.cameras;if(gt.length>0)for(let Ot=0,$t=St.length;Ot<$t;Ot++){let ge=St[Ot];Lh(It,gt,E,ge)}me&&Pt.render(E);for(let Ot=0,$t=St.length;Ot<$t;Ot++){let ge=St[Ot];Ih(A,E,ge,ge.viewport)}}else gt.length>0&&Lh(It,gt,E,D),me&&Pt.render(E),Ih(A,E,D)}Q!==null&&V===0&&(Jt.updateMultisampleRenderTarget(Q),Jt.updateRenderTargetMipmap(Q)),z&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,D),xt.resetDefaultState(),X=-1,tt=null,w.pop(),w.length>0?(b=w[w.length-1],Jt.setTextureUnits(b.state.textureUnits),ot===!0&&Z.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,F!==null&&F.renderEnd()};function Mc(E,D,W,z){if(E.visible===!1)return;if(E.layers.test(D.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(D);else if(E.isLight)b.pushLight(E),E.castShadow&&b.pushShadow(E);else if(E.isSprite){let It=D.isArrayCamera?ht:j;if(!E.frustumCulled||E.intersectsFrustum(It)){z&&kt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(vt);let gt=et.update(E),St=E.material;St.visible&&A.push(E,gt,St,W,kt.z,null,D)}}else if(E.isMesh||E.isLine||E.isPoints){let It=D.isArrayCamera?ht:j;if(!E.frustumCulled||E.intersectsFrustum(It)){let gt=et.update(E),St=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),kt.copy(E.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),kt.copy(gt.boundingSphere.center)),kt.applyMatrix4(E.matrixWorld).applyMatrix4(vt)),Array.isArray(St)){let Ot=gt.groups;for(let $t=0,ge=Ot.length;$t<ge;$t++){let Dt=Ot[$t],he=St[Dt.materialIndex];he&&he.visible&&A.push(E,gt,he,W,kt.z,Dt,D)}}else St.visible&&A.push(E,gt,St,W,kt.z,null,D)}}}let mt=E.children;for(let It=0,gt=mt.length;It<gt;It++)Mc(mt[It],D,W,z)}function Ih(E,D,W,z){let{opaque:G,transmissive:mt,transparent:It}=E;b.setupLightsView(W),ot===!0&&Z.setGlobalState(C.clippingPlanes,W),z&&ct.viewport(ft.copy(z)),G.length>0&&Fa(G,D,W),mt.length>0&&Fa(mt,D,W),It.length>0&&Fa(It,D,W),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function Lh(E,D,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Dt=ue.has("EXT_color_buffer_half_float")||ue.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new cn(1,1,{generateMipmaps:!0,type:Dt?un:In,minFilter:mi,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ve.workingColorSpace})}let mt=b.state.transmissionRenderTarget[z.id],It=z.viewport||ft;mt.setSize(It.z*C.transmissionResolutionScale,It.w*C.transmissionResolutionScale);let gt=C.getRenderTarget(),St=C.getActiveCubeFace(),Ot=C.getActiveMipmapLevel();C.setRenderTarget(mt),C.getClearColor(K),yt=C.getClearAlpha(),yt<1&&C.setClearColor(16777215,.5),C.clear(),me&&Pt.render(W);let $t=C.toneMapping;C.toneMapping=pi;let ge=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),ot===!0&&Z.setGlobalState(C.clippingPlanes,z),Fa(E,W,z),Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt),ue.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let he=0,ze=D.length;he<ze;he++){let Re=D[he],{object:Ae,geometry:rn,material:Lt,group:fn}=Re;if(Lt.side===Qe&&Ae.layers.test(z.layers)){let Me=Lt.side;Lt.side=nn,Lt.needsUpdate=!0,Dh(Ae,W,z,rn,Lt,fn),Lt.side=Me,Lt.needsUpdate=!0,Dt=!0}}Dt===!0&&(Jt.updateMultisampleRenderTarget(mt),Jt.updateRenderTargetMipmap(mt))}C.setRenderTarget(gt,St,Ot),C.setClearColor(K,yt),ge!==void 0&&(z.viewport=ge),C.toneMapping=$t}function Fa(E,D,W){let z=D.isScene===!0?D.overrideMaterial:null;for(let G=0,mt=E.length;G<mt;G++){let It=E[G],{object:gt,geometry:St,group:Ot}=It,$t=It.material;$t.allowOverride===!0&&z!==null&&($t=z),gt.layers.test(W.layers)&&Dh(gt,D,W,St,$t,Ot)}}function Dh(E,D,W,z,G,mt){F!==null&&G.isNodeMaterial&&F.setObject(E,G),E.onBeforeRender(C,D,W,z,G,mt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(C,D,W,z,E,mt),G.transparent===!0&&G.side===Qe&&G.forceSinglePass===!1?(G.side=nn,G.needsUpdate=!0,C.renderBufferDirect(W,D,z,G,E,mt),G.side=Jn,G.needsUpdate=!0,C.renderBufferDirect(W,D,z,G,E,mt),G.side=Qe):C.renderBufferDirect(W,D,z,G,E,mt),E.onAfterRender(C,D,W,z,G,mt)}function Nh(E){let D=0;for(let W of E)W.texture!==null&&D++;return D}function Pr(E,D,W){D.isScene!==!0&&(D=ce);let z=Wt.get(E),G=b.state.lights,mt=b.state.shadowsArray,It=G.state.version,gt=J.getParameters(E,G.state,mt,D,W,b.state.lightProbeGridArray),St=J.getProgramCacheKey(gt),Ot=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let $t=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,$t),z.envMapRotation=z.environment!==null&&E.envMap===null?D.environmentRotation:E.envMapRotation,Ot===void 0&&(E.addEventListener("dispose",re),Ot=new Map,z.programs=Ot,z.programVariants=new Map);let ge=Ot.get(St);if(ge!==void 0){if(z.currentProgram===ge&&z.lightsStateVersion===It)return kh(E,gt),ge}else gt.uniforms=J.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,W,gt),E.onBeforeCompile(gt,C),ge=J.acquireProgram(gt,St),Ot.set(St,ge),z.uniforms=gt.uniforms;let Dt=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=Z.uniform),kh(E,gt),z.needsLights=Ip(E),z.lightsStateVersion=It,z.needsLights&&(Dt.ambientLightColor.value=G.state.ambient,Dt.sunLights.value=G.state.sun,Dt.sunLightShadows.value=G.state.sunShadow,Dt.directionalLights.value=G.state.directional,Dt.directionalLightShadows.value=G.state.directionalShadow,Dt.spotLights.value=G.state.spot,Dt.spotLightShadows.value=G.state.spotShadow,Dt.rectAreaLights.value=G.state.rectArea,Dt.ltc_1.value=G.state.rectAreaLTC1,Dt.ltc_2.value=G.state.rectAreaLTC2,Dt.pointLights.value=G.state.point,Dt.pointLightShadows.value=G.state.pointShadow,Dt.hemisphereLights.value=G.state.hemi,Dt.sunShadowMatrix.value=G.state.sunShadowMatrix,Dt.sunShadowCascade.value=G.state.sunShadowCascade,Dt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Dt.spotLightMatrix.value=G.state.spotLightMatrix,Dt.spotLightMap.value=G.state.spotLightMap,Dt.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=Nh(b.state.lightProbeGridArray),z.currentProgram=ge,z.uniformsList=null,ge}function Rp(E,D,W,z,G){let mt=Wt.get(E),It=mt.currentProgram.id+","+z+","+G,gt=mt.programVariants.get(It);return gt===void 0?(gt=Pr(E,D,W),mt.programVariants.set(It,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=z,mt.toneMapping=G),gt}function Uh(E){if(E.uniformsList===null){let D=E.currentProgram.getUniforms();E.uniformsList=mr.seqWithValue(D.seq,E.uniforms)}return E.uniformsList}function kh(E,D){let W=Wt.get(E);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function Cp(E,D,W,z,G){D.isScene!==!0&&(D=ce),Jt.resetTextureUnits();let mt=D.fog,It=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,gt=Q===null?C.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ve.workingColorSpace,St=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ot=R.get(z.envMap||It,St),$t=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ge=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Dt=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,ze=!!W.morphAttributes.color,Re=pi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Re=C.toneMapping);let Ae=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,rn=Ae!==void 0?Ae.length:0,Lt=Wt.get(z),fn=b.state.lights;if(ot===!0&&(Rt===!0||E!==tt)){let Le=E===tt&&z.id===X;Z.setState(z,E,Le)}let Me=!1,as=!1;z.version===Lt.__version?Lt.needsLights&&Lt.lightsStateVersion!==fn.state.version||G.isBatchedMesh&&Lt.batching===!1||!G.isBatchedMesh&&Lt.batching===!0||G.isBatchedMesh&&Lt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Lt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Lt.instancing===!1||!G.isInstancedMesh&&Lt.instancing===!0||G.isSkinnedMesh&&Lt.skinning===!1||!G.isSkinnedMesh&&Lt.skinning===!0||G.isInstancedMesh&&Lt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Lt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Lt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Lt.instancingMorph===!1&&G.morphTexture!==null||Lt.envMap!==Ot||z.fog===!0&&Lt.fog!==mt||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==Z.numPlanes||Lt.numIntersection!==Z.numIntersection)||Lt.vertexAlphas!==$t||Lt.vertexTangents!==ge||Lt.morphTargets!==Dt||Lt.morphNormals!==he||Lt.morphColors!==ze||Lt.morphTargetsCount!==rn||Lt.numLightProbeGrids!==Nh(b.state.lightProbeGridArray)?Me=!0:(Lt.outputColorSpace!==gt||Lt.toneMapping!==Re)&&(as=!0):(Me=!0,Lt.__version=z.version);let an=Lt.currentProgram;(Me===!0||as===!0)&&(an=as===!0?Rp(z,D,G,gt,Re):Pr(z,D,G),F&&z.isNodeMaterial&&F.onUpdateProgram(z,an,Lt));let Oa=!1,ki=!1,os=!1,_e=an.getUniforms(),je=Lt.uniforms;if(ct.useProgram(an.program)&&(Oa=!0,ki=!0,os=!0),z.id!==X&&(X=z.id,ki=!0),Oa||tt!==E){ct.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(N,"projectionMatrix",E.projectionMatrix),_e.setValue(N,"viewMatrix",E.matrixWorldInverse);let Ke=_e.map.cameraPosition;Ke!==void 0&&Ke.setValue(N,te.setFromMatrixPosition(E.matrixWorld)),Te.logarithmicDepthBuffer&&_e.setValue(N,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&_e.setValue(N,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,ki=!0,os=!0)}if(Lt.needsLights&&(fn.state.sunShadowMap.length>0&&_e.setValue(N,"sunShadowMap",fn.state.sunShadowMap,Jt),fn.state.directionalShadowMap.length>0&&_e.setValue(N,"directionalShadowMap",fn.state.directionalShadowMap,Jt),fn.state.spotShadowMap.length>0&&_e.setValue(N,"spotShadowMap",fn.state.spotShadowMap,Jt),fn.state.pointShadowMap.length>0&&_e.setValue(N,"pointShadowMap",fn.state.pointShadowMap,Jt)),G.isSkinnedMesh){_e.setOptional(N,G,"bindMatrix"),_e.setOptional(N,G,"bindMatrixInverse");let Le=G.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),_e.setValue(N,"boneTexture",Le.boneTexture,Jt))}G.isBatchedMesh&&(_e.setOptional(N,G,"batchingTexture"),_e.setValue(N,"batchingTexture",G._matricesTexture,Jt),_e.setOptional(N,G,"batchingIdTexture"),_e.setValue(N,"batchingIdTexture",G._indirectTexture,Jt),_e.setOptional(N,G,"batchingColorTexture"),G._colorsTexture!==null&&_e.setValue(N,"batchingColorTexture",G._colorsTexture,Jt));let Wn=W.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&P.update(G,W,an),(ki||Lt.receiveShadow!==G.receiveShadow)&&(Lt.receiveShadow=G.receiveShadow,_e.setValue(N,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(je.envMapIntensity.value=D.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=zy()),ki){if(_e.setValue(N,"toneMappingExposure",C.toneMappingExposure),Lt.needsLights&&Pp(je,os),mt&&z.fog===!0&&ut.refreshFogUniforms(je,mt),ut.refreshMaterialUniforms(je,z,_t,zt,b.state.transmissionRenderTarget[E.id]),Lt.needsLights&&Lt.numLightProbeGrids>0){let Le=T,Ke=0;for(let ri of b.state.lightProbeGridArray)ri.texture!==null&&(Le.textures[Ke]=ri.texture,Le.min[Ke]=ri.boundingBox.min,Le.max[Ke]=ri.boundingBox.max,Le.resolution[Ke]=ri.resolution,Le.intensity[Ke]=ri.intensity,Ke++);for(let ri in Le)Le[ri].length=Ke;je.probesSH.value=Le.textures,je.probesMin.value=Le.min,je.probesMax.value=Le.max,je.probesResolution.value=Le.resolution,je.probesIntensity.value=Le.intensity}mr.upload(N,Uh(Lt),je,Jt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(mr.upload(N,Uh(Lt),je,Jt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&_e.setValue(N,"center",G.center),_e.setValue(N,"modelViewMatrix",G.modelViewMatrix),_e.setValue(N,"normalMatrix",G.normalMatrix),_e.setValue(N,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Le=z.uniformsGroups;for(let Ke=0,ri=Le.length;Ke<ri;Ke++){let Oh=Le[Ke];bt.update(Oh,an),bt.bind(Oh,an)}}return an}function Pp(E,D){E.ambientLightColor.needsUpdate=D,E.sunLights.needsUpdate=D,E.sunLightShadows.needsUpdate=D,E.directionalLights.needsUpdate=D,E.directionalLightShadows.needsUpdate=D,E.pointLights.needsUpdate=D,E.pointLightShadows.needsUpdate=D,E.spotLights.needsUpdate=D,E.spotLightShadows.needsUpdate=D,E.rectAreaLights.needsUpdate=D,E.hemisphereLights.needsUpdate=D}function Ip(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,D,W){let z=Wt.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Wt.get(E.texture).__webglTexture=D,Wt.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,D){let W=Wt.get(E);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(E,D=0,W=0){Q=E,Y=D,V=W;let z=null,G=!1,mt=!1;if(E){let gt=Wt.get(E);if(gt.__useDefaultFramebuffer!==void 0){ct.bindFramebuffer(N.FRAMEBUFFER,gt.__webglFramebuffer),ft.copy(E.viewport),Et.copy(E.scissor),Qt=E.scissorTest,ct.viewport(ft),ct.scissor(Et),ct.setScissorTest(Qt),X=-1;return}else if(gt.__webglFramebuffer===void 0)Jt.setupRenderTarget(E);else if(gt.__hasExternalTextures)Jt.rebindTextures(E,Wt.get(E.texture).__webglTexture,Wt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let $t=E.depthTexture;if(gt.__boundDepthTexture!==$t){if($t!==null&&Wt.has($t)&&(E.width!==$t.image.width||E.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Jt.setupDepthRenderbuffer(E)}}let St=E.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(mt=!0);let Ot=Wt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ot[D])?z=Ot[D][W]:z=Ot[D],G=!0):E.samples>0&&Jt.useMultisampledRTT(E)===!1?z=Wt.get(E).__webglMultisampledFramebuffer:Array.isArray(Ot)?z=Ot[W]:z=Ot,ft.copy(E.viewport),Et.copy(E.scissor),Qt=E.scissorTest}else ft.copy(Vt).multiplyScalar(_t).round(),Et.copy(oe).multiplyScalar(_t).round(),Qt=ye;if(W!==0&&(z=k),ct.bindFramebuffer(N.FRAMEBUFFER,z)&&ct.drawBuffers(E,z),ct.viewport(ft),ct.scissor(Et),ct.setScissorTest(Qt),G){let gt=Wt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+D,gt.__webglTexture,W)}else if(mt){let gt=D;for(let St=0;St<E.textures.length;St++){let Ot=Wt.get(E.textures[St]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+St,Ot.__webglTexture,W,gt)}}else if(E!==null&&W!==0){let gt=Wt.get(E.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,gt.__webglTexture,W)}X=-1};function Fh(E){let D=Wt.get(E);return(D.__readFormat!==E.format||D.__readType!==E.type)&&(D.__readFormat=E.format,D.__readType=E.type,D.__formatReadable=Te.textureFormatReadable(E.format),D.__typeReadable=Te.textureTypeReadable(E.type)),D}this.readRenderTargetPixels=function(E,D,W,z,G,mt,It,gt=0){if(!(E&&E.isWebGLRenderTarget)){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St){let Ot=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,St);try{let $t=E.textures[gt],ge=$t.format,Dt=$t.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let he=Fh($t);if(he.__formatReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=E.width-z&&W>=0&&W<=E.height-G&&N.readPixels(D,W,z,G,rt.convert(ge),rt.convert(Dt),mt)}finally{ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(E,D,W,z,G,mt,It,gt=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Wt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&It!==void 0&&(St=St[It]),Array.isArray(St)&&(St=St[0]),St)if(D>=0&&D<=E.width-z&&W>=0&&W<=E.height-G){let Ot=ct.getBoundFramebuffer(N.READ_FRAMEBUFFER);ct.bindFramebuffer(N.READ_FRAMEBUFFER,St);let $t=E.textures[gt],ge=$t.format,Dt=$t.type;E.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+gt);let he=Fh($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ze=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ze),N.bufferData(N.PIXEL_PACK_BUFFER,mt.byteLength,N.STREAM_READ),N.readPixels(D,W,z,G,rt.convert(ge),rt.convert(Dt),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),ct.bindFramebuffer(N.READ_FRAMEBUFFER,Ot);let Re=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await ef(N,Re,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ze),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,mt),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(ze),N.deleteSync(Re),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,D=null,W=0){let z=Math.pow(2,-W),G=Math.floor(E.image.width*z),mt=Math.floor(E.image.height*z),It=D!==null?D.x:0,gt=D!==null?D.y:0;Jt.setTexture2D(E,0),ct.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,W,0,0,It,gt,G,mt),ct.unbindTexture()},this.copyTextureToTexture=function(E,D,W=null,z=null,G=0,mt=0){let It,gt,St,Ot,$t,ge,Dt,he,ze,Re=E.isCompressedTexture?E.mipmaps[mt]:E.image;if(W!==null)It=W.max.x-W.min.x,gt=W.max.y-W.min.y,St=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,$t=W.min.y,ge=W.isBox3?W.min.z:0;else{let _e=Math.pow(2,-G);It=Math.floor(E.width*_e),gt=Math.floor(E.height*_e),E.isDataArrayTexture?St=Re.depth:E.isData3DTexture?St=Math.floor(Re.depth*_e):St=1,Ot=0,$t=0,ge=0}z!==null?(Dt=z.x,he=z.y,ze=z.z):(Dt=0,he=0,ze=0);let Ae=rt.convert(D.format),rn=rt.convert(D.type),Lt;D.isData3DTexture?(Jt.setTexture3D(D,0),Lt=N.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Jt.setTexture2DArray(D,0),Lt=N.TEXTURE_2D_ARRAY):(Jt.setTexture2D(D,0),Lt=N.TEXTURE_2D),ct.activeTexture(N.TEXTURE0),ct.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,D.flipY),ct.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ct.pixelStorei(N.UNPACK_ALIGNMENT,D.unpackAlignment);let fn=ct.getParameter(N.UNPACK_ROW_LENGTH),Me=ct.getParameter(N.UNPACK_IMAGE_HEIGHT),as=ct.getParameter(N.UNPACK_SKIP_PIXELS),an=ct.getParameter(N.UNPACK_SKIP_ROWS),Oa=ct.getParameter(N.UNPACK_SKIP_IMAGES);ct.pixelStorei(N.UNPACK_ROW_LENGTH,Re.width),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Re.height),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,Ot),ct.pixelStorei(N.UNPACK_SKIP_ROWS,$t),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,ge);let ki=E.isDataArrayTexture||E.isData3DTexture,os=D.isDataArrayTexture||D.isData3DTexture;if(E.isDepthTexture){let _e=Wt.get(E),je=Wt.get(D),Wn=Wt.get(_e.__renderTarget),Le=Wt.get(je.__renderTarget);ct.bindFramebuffer(N.READ_FRAMEBUFFER,Wn.__webglFramebuffer),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ke=0;Ke<St;Ke++)ki&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.get(E).__webglTexture,G,ge+Ke),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Wt.get(D).__webglTexture,mt,ze+Ke)),N.blitFramebuffer(Ot,$t,Ot+It,$t+gt,Dt,he,Dt+It,he+gt,N.DEPTH_BUFFER_BIT,N.NEAREST);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Wt.has(E)){let _e=Wt.get(E),je=Wt.get(D);ct.bindFramebuffer(N.READ_FRAMEBUFFER,O),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,H);for(let Wn=0;Wn<St;Wn++)ki?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,_e.__webglTexture,G,ge+Wn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,_e.__webglTexture,G),os?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,je.__webglTexture,mt,ze+Wn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,je.__webglTexture,mt),G!==0?N.blitFramebuffer(Ot,$t,Ot+It,$t+gt,Dt,he,Dt+It,he+gt,N.COLOR_BUFFER_BIT,N.NEAREST):os?N.copyTexSubImage3D(Lt,mt,Dt,he,ze+Wn,Ot,$t,It,gt):N.copyTexSubImage2D(Lt,mt,Dt,he,Ot,$t,It,gt);ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else os?E.isDataTexture||E.isData3DTexture?N.texSubImage3D(Lt,mt,Dt,he,ze,It,gt,St,Ae,rn,Re.data):D.isCompressedArrayTexture?N.compressedTexSubImage3D(Lt,mt,Dt,he,ze,Re.width,Re.height,St,Ae,Re.data):N.texSubImage3D(Lt,mt,Dt,he,ze,It,gt,St,Ae,rn,Re):E.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,mt,Dt,he,It,gt,Ae,rn,Re.data):E.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,mt,Dt,he,Re.width,Re.height,Ae,Re.data):N.texSubImage2D(N.TEXTURE_2D,mt,Dt,he,It,gt,Ae,rn,Re);ct.pixelStorei(N.UNPACK_ROW_LENGTH,fn),ct.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Me),ct.pixelStorei(N.UNPACK_SKIP_PIXELS,as),ct.pixelStorei(N.UNPACK_SKIP_ROWS,an),ct.pixelStorei(N.UNPACK_SKIP_IMAGES,Oa),mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&N.generateMipmap(Lt),ct.unbindTexture()},this.initRenderTarget=function(E){Wt.get(E).__webglFramebuffer===void 0&&Jt.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Jt.setTextureCube(E,0):E.isData3DTexture?Jt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Jt.setTexture2DArray(E,0):Jt.setTexture2D(E,0),ct.unbindTexture()},this.resetState=function(){Y=0,V=0,Q=null,ct.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=ve._getUnpackColorSpace()}}});var Gy,th,Hy,ql,Vf=ai(()=>{Zi();Gy=new hr(-1,1,1,-1,0,1),th=class extends Pe{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}},Hy=new th,ql=class{constructor(t){this._mesh=new Ne(Hy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Gy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}});function jn(n,t=!1){let e=n+t;if(eh[e])return eh[e];let i=Wf.load("assets/tex/"+n+".webp");return i.wrapS=i.wrapT=Qs,i.anisotropy=Vy,t&&(i.colorSpace=pn),eh[e]=i}function Wy(n){let t=Wf.load("assets/"+n);return t.flipY=!0,t.anisotropy=4,t.generateMipmaps=!0,t}async function Kl(){qf=await(await fetch("assets/materials.json")).json(),Tt.uNoise.value=jn("noise")}async function nh(n){let t=await(await fetch("assets/"+n+".pack")).arrayBuffer(),e=new DataView(t).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),s={f4:Float32Array,i1:Int8Array,u1:Uint8Array,u2:Uint16Array,i2:Int16Array,u4:Uint32Array},r={};for(let a in i.arrays){let[o,l,c]=i.arrays[a],u=s[o],h=4+e+l;r[a]=new u(t.slice(h,h+c*u.BYTES_PER_ELEMENT))}return{h:i,A:r}}function Yy(n,{vcol:t=!1,lm:e=null,range:i=[1,1,1],three:s=!1,env:r=null,dyn:a=!1}={}){let o=qf[n],l={};t&&(l.VCOL=1),s&&(l.THREEL=1),a&&(l.DYN=1);let c={...Tt,uColor:{value:new xe(o.emissive||o.color||"#fff")},uRange:{value:new L(...i)},uRough:{value:o.tex?o.rough||1:o.roughc??.5},uMetal:{value:o.metalc||0},uEmis:{value:o.power||0},uGrp:{value:o.grp||0},uEnv:{value:null},uHasEnv:{value:0}};return r&&(c.uEnv=r.uEnv,c.uHasEnv=r.uHasEnv),o.emissive?l.EMIS=1:o.tex&&(l.TEXD=1,c.tA={value:jn(o.tex+"_a",!0)},c.tN={value:jn(o.tex+"_n")},c.tR={value:jn(o.tex+"_r")}),e&&(c.lA={value:e[0]},c.lB={value:e[1]},c.lC={value:e[2]||null}),new Ve({name:n,vertexShader:Xy,fragmentShader:qy,uniforms:c,defines:l,side:Qe,clipping:!0})}function Cs(n){return Ky[n]??=(async()=>{let{h:t,A:e}=await nh(n),i=new Ce;i.name=n;let s={uEnv:{value:null},uHasEnv:{value:0}},r={},a=t.layers.length>2;if(t.meshes.forEach((o,l)=>{let c=new Pe;c.setAttribute("position",new Ee(e["p"+l],3)),c.setAttribute("normal",new Ee(e["n"+l],3,!0)),c.setAttribute("uv",new Ee(e["u"+l],2));let u=null;o.small?t.layers.forEach((p,m)=>c.setAttribute("a"+p,new Ee(e[`x${l}_${m}`],3,!0))):(c.setAttribute("uv1",new Ee(e[`x${l}_0`],2,!0)),u=t.layers.map(p=>Wy(`${n}_${o.set}_${p}.webp`))),c.setIndex(new Ee(e["i"+l],1));let h=[];o.groups.forEach(([p,m,y],v)=>{c.addGroup(m,y,v),h.push(Yy(t.mats[p],{vcol:o.small,lm:u,range:t.layers.map(g=>o.range[g]).concat([1,1]).slice(0,3),three:a,env:s}))}),c.computeBoundingSphere();let f=new Ne(c,h);(r[o.set]??=new Ce).add(f)}),n==="ship")for(let o in r)r[o].traverse(l=>[].concat(l.material||[]).forEach(c=>{c.name==="domeglass"&&(c.uniforms.uEmis.value*=.16)}));n==="ship"&&$y(r,27);for(let o in r)r[o].name=o,i.add(r[o]);return{name:n,group:i,sets:r,boxes:t.boxes,ramps:t.ramps,marks:t.marks,lamps:t.lamps,env:s}})()}function $y(n,t){for(let e of n.stern.children.slice()){let i=e.geometry,s=i.index.array,r=i.attributes.position.array,a=Object.keys(i.attributes);i.groups.forEach((o,l)=>{let c=[[],[]];for(let u=o.start;u<o.start+o.count;u+=3){let h=[0,1,2].map(p=>r[s[u+p]*3+2]);if(Math.min(...h)>=t-.3)continue;let f=[0,1,2].map(p=>{let m={};for(let y of a){let v=i.attributes[y],g=v.itemSize;m[y]=Array.from(v.array.subarray(s[u+p]*g,s[u+p]*g+g))}return m});for(let p of[0,1]){let m=[];for(let y=0;y<3;y++){let v=f[y],g=f[(y+1)%3],_=(v.position[2]-t)*(p?1:-1),S=(g.position[2]-t)*(p?1:-1);if(_>=0&&m.push(v),_*S<0){let T=_/(_-S),A={};for(let b of a)A[b]=v[b].map((x,w)=>x+(g[b][w]-x)*T);m.push(A)}}for(let y=1;y+1<m.length;y++)c[p].push(m[0],m[y],m[y+1])}s[u+1]=s[u+2]=s[u]}c.forEach((u,h)=>{if(!u.length)return;let f=new Pe;for(let p of a){let m=i.attributes[p],y=new m.array.constructor(u.length*m.itemSize);u.forEach((v,g)=>y.set(v[p],g*m.itemSize)),f.setAttribute(p,new Ee(y,m.itemSize,m.normalized))}f.computeBoundingSphere(),n[h?"stern":"bow"].add(new Ne(f,e.material[l]))})})}}function $l(n,t,e,i,s=128){let r=new Ts(s,{type:un,generateMipmaps:!0,minFilter:mi}),a=new Yi(.05,400,r);a.position.copy(i);let o=e.env.uHasEnv.value;return e.env.uHasEnv.value=0,a.update(n,t),e.env.uEnv.value=r.texture,e.env.uHasEnv.value=1,r}function tn({color:n="#888",t=null,rough:e=.6,metal:i=0,emissive:s=null,power:r=1,scale:a=1,side:o=Jn,skin:l=!1}={}){return new Ve({side:o,clipping:!0,uniforms:{...Tt,uColor:{value:new xe(s||n)},uE:{value:s?r:0},uRough:{value:e},uMetal:{value:i},tA:{value:t?jn(t+"_a",!0):null},tN:{value:t?jn(t+"_n"):null},uS:{value:a}},defines:{...t?{TX:1}:{},...s?{EM:1}:{}},vertexShader:`varying vec3 vP,vN,vO,vNo; varying vec2 vUv;
  #include <clipping_planes_pars_vertex>
  void main(){vUv=uv;vO=position;vNo=normal;mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
  M=M*instanceMatrix;
  #endif
  vec4 w=M*vec4(position,1.);vP=w.xyz;vN=mat3(M)*normal;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
  #include <clipping_planes_vertex>
  }`,fragmentShader:_r+Ra+`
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
  vec3 am=mix(uAmb,uAmbUp,N.y*.5+.5); vec3 c=a*(1.-uMetal)*(d+am+uKeyC*max(dot(N,uKeyD),0.))+s+am*F0*2.; gl_FragColor=vec4(applyFog(c*o,vP),1.); }`})}function Zl(){let n={...Tt,uDawn:{value:0},uFull:{value:1}},t=new Ve({side:nn,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:"uniform float uTime,uDawn,uFull;varying vec3 vD;"+Yf+"void main(){vec3 d=normalize(vD);if(d.y<0.)d.y=0.;gl_FragColor=vec4(skyCol(normalize(d),uDawn,uFull),1.);}"}),e=new Ne(new Hi(1,48,24),t);return e.frustumCulled=!1,e.renderOrder=-10,e.u=n,e}var Aa,Dn,Hn,Tt,_r,Ra,Wf,Vy,eh,Xf,qf,Xy,qy,Ky,Yf,Rs,Zy,As,yr,Yl,Ps=ai(()=>{Zi();Vf();Aa=L,Dn=10,Hn=14,Tt={uTime:{value:0},uPow:{value:new ie(1,1,1,1)},uLayer:{value:new ie(1,.25,1,1)},uLP:{value:Array.from({length:Dn},()=>new ie(0,-999,0,0))},uLC:{value:Array.from({length:Dn},()=>new ie)},uLDy:{value:new Array(Dn).fill(0)},uCA:{value:Array.from({length:Hn},()=>new ie(0,-999,0,0))},uCB:{value:Array.from({length:Hn},()=>new ie(0,-999,0,0))},uCN:{value:0},uFog:{value:new ie(.02,.03,.05,.004)},uAmb:{value:new L(.02,.03,.05)},uAmbUp:{value:new L(.02,.03,.05)},uKeyD:{value:new Aa(.3,.6,.4).normalize()},uKeyC:{value:new L(0,0,0)},uWet:{value:-999},uEnvI:{value:1},uNoise:{value:null},uWaterCaus:{value:0}},_r=`
uniform float uTime; uniform vec4 uPow,uLayer; uniform vec4 uLP[${Dn}]; uniform vec4 uLC[${Dn}]; uniform float uLDy[${Dn}]; uniform vec4 uCA[${Hn}]; uniform vec4 uCB[${Hn}]; uniform int uCN;
uniform vec4 uFog; uniform vec3 uAmb,uAmbUp,uKeyD,uKeyC; uniform float uWet,uEnvI,uWaterCaus; uniform sampler2D uNoise;
float capOcc(vec3 p,vec3 n,out float sh,vec3 L,float maxd){ // karakter kapsullerinden temas golgesi + yumusak yonlu golge
  float ao=1.; sh=1.;
  for(int i=0;i<${Hn};i++){ if(i>=uCN)break; vec3 a=uCA[i].xyz,b=uCB[i].xyz; float r=uCA[i].w; vec3 ab=b-a,ap=p-a; float h=clamp(dot(ap,ab)/max(dot(ab,ab),1e-5),0.,1.); vec3 d=a+ab*h-p; float l=length(d); if(l>4.)continue; float q=r/max(l,r*.9); float o=q*q*clamp(dot(n,d/max(l,1e-4))*.6+.4,0.,1.); ao*=1.-min(o,.92)*.85;
    vec3 w0=a-p; float B=dot(L,ab),A=dot(ab,ab),D=dot(L,w0),E=dot(ab,w0); float den=A-B*B; float s=clamp((den>1e-5)?(A*D-B*E)/den:0.,0.,maxd); float t=clamp((B*s-E)/max(A,1e-5),0.,1.); s=clamp(dot(L,w0+ab*t),.02,maxd); float dd=length(p+L*s-(a+ab*t)); float pen=.04+s*.16; sh*=1.-smoothstep(r+pen,r-pen*.6,dd)*.85*smoothstep(3.6,1.4,s); }
  return ao; }
vec3 applyFog(vec3 c,vec3 wp){ float d=length(wp-cameraPosition); float f=1.-exp(-d*uFog.w); vec3 g=vec3(0.); vec3 rd=(wp-cameraPosition)/max(d,1e-3);
  for(int i=0;i<${Dn};i++){ if(uLC[i].w<=0.)continue; vec3 q=cameraPosition-uLP[i].xyz; float b=dot(rd,q),cc=dot(q,q); float s=1./sqrt(max(cc-b*b,.02)); float l=s*(atan((d+b)*s)-atan(b*s)); g+=uLC[i].rgb*l*.0055; }
  return mix(c,uFog.rgb,f)+g*min(uFog.w*22.,1.); }
`,Ra=`float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);} float smithV(float nl,float nv,float a){float k=a*.5+.0001;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
void lampLight(vec3 P,vec3 N,vec3 V,float rough,vec3 F0,inout vec3 diff,inout vec3 spec){ float a=max(rough*rough,.012); float nv=max(dot(N,V),.02);
 for(int i=0;i<${Dn};i++){ float R=uLP[i].w; if(uLC[i].w<=0.)continue; vec3 l=uLP[i].xyz-P; float d2=dot(l,l),d=sqrt(d2); if(d>R)continue; l/=d; float nl=dot(N,l); float w=1.-pow(d/R,4.); w=w*w/(d2+.04); vec3 h=normalize(l+V); float nh=max(dot(N,h),0.); vec3 F=F0+(1.-F0)*pow(1.-max(dot(V,h),0.),5.); float nlc=max(nl,0.); float a2=clamp(a+uLC[i].w*.1/d,0.,1.); vec3 c=uLC[i].rgb*w; diff+=c*nlc/3.14159; spec+=c*nlc*min(ggx(nh,a2)*a*a/(a2*a2)*smithV(nlc,nv,a),60.)*F; } }`,Wf=new ua,Vy=8,eh={},Xf=Ol;qf=null;Xy=`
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
}`,qy=_r+Ra+`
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
 gl_FragColor=vec4(applyFog(c,vP),1.); }`;Ky={};Yf=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn3(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 stars(vec3 d,float sc,float th,float tw){vec3 q=d*sc,i=floor(q);float r=h13(i);if(r<th)return vec3(0.);vec3 o=vec3(h13(i+3.1),h13(i+7.7),h13(i+11.3))*.6+.2;float l=length(q-i-o);float m=(r-th)/(1.-th);float tk=1.+tw*sin(uTime*(2.+m*5.)+r*900.)*.45;vec3 c=mix(vec3(1.,.78,.6),vec3(.65,.8,1.),h13(i+5.));return c*smoothstep(.16,.0,l)*(.34+m*m*m*6.)*tk;}
vec3 skyCol(vec3 d,float dawn,float full){ float y=max(d.y,0.); vec3 c=mix(vec3(.013,.022,.040),vec3(.0022,.0042,.011),pow(y,.45)); c+=vec3(.010,.016,.022)*exp(-y*16.);
 vec3 ax=normalize(vec3(.45,.42,-.78)); float b=dot(d,ax); if(full>.5){ float mw=exp(-b*b*11.); float n=fb(d*4.2+2.),n2=fb(d*9.+n*2.); float dust=smoothstep(.42,.68,n2)*exp(-b*b*60.); c+=mw*(vec3(.026,.030,.044)*pow(n,1.6)*2.4+vec3(.05,.035,.03)*exp(-b*b*40.)*n)*(1.-dust*.8)*(1.-dawn); }
 float ext=smoothstep(.0,.16,d.y); vec3 st=stars(d,95.,.982,1.)*1.3+stars(d,210.,.986-.012*exp(-b*b*9.),.5)*.45; if(full>.5)st+=.0+stars(d,380.,.985-.03*exp(-b*b*14.),0.)*.22; c+=st*ext*(1.-dawn);
 if(full>.5&&d.y>.02&&d.z<.4){ vec2 p=d.xz/(d.y+.12); float w=sin(p.x*1.1+uTime*.05+2.*vn3(vec3(p*.7,uTime*.03))); float cur=exp(-pow((p.y+3.4+w*.6)*1.1,2.)); float ray=.5+.5*vn3(vec3(p.x*7.,p.y*.4,uTime*.16)); c+=mix(vec3(.02,.13,.075),vec3(.07,.03,.12),smoothstep(.12,.45,d.y))*cur*ray*.20*(1.-dawn)*smoothstep(.02,.14,d.y); }
 if(dawn>0.){ float az=max(dot(normalize(vec3(d.x,0.,d.z)+1e-4),normalize(vec3(.35,0.,-1.))),0.); vec3 dn=mix(vec3(.95,.42,.22),vec3(.18,.30,.52),smoothstep(0.,.42,y)); dn=mix(dn,vec3(.09,.16,.32),smoothstep(.3,.95,y)); dn+=vec3(1.4,.62,.22)*pow(az,14.)*exp(-y*9.); float cl=smoothstep(.45,.75,fb(vec3(d.x/(y+.12)*1.4,d.z/(y+.12)*.6,3.)))*exp(-y*3.); dn+=cl*vec3(.55,.22,.16)*(.4+az); c=mix(c,dn*.55,dawn); }
 return c; }`;Rs=class{constructor(t=1,e={}){this.o={indoor:!1,res:1,...e},this.rt=new cn(16,16,{type:un,samples:0,generateMipmaps:!0,minFilter:mi}),this.vm=new Ye,this.tm=new fe,this.u={...Tt,tR:{value:this.rt.texture},tW:{value:jn("water1")},tW2:{value:jn("water2")},uTM:{value:this.tm},uDeep:{value:new L(.0025,.0065,.01)},uAmp:{value:(e.indoor,1)},uFlow:{value:new st(.02,.01)},uDawn:{value:0},uFull:{value:0},uRip:{value:Array.from({length:6},()=>new ie(0,0,-99,0))},uAlpha:{value:e.indoor?.75:1},uWake:{value:new ie(0,0,0,0)},uChaos:{value:0},uOff:{value:new st}};let i=e.indoor?new Ci(1,1,1,1):new ys(6e3,96);i.rotateX(-Math.PI/2),this.mat=new Ve({uniforms:this.u,transparent:!!e.indoor,defines:e.indoor?{INDOOR:1}:{},side:e.indoor?Qe:Jn,vertexShader:"uniform mat4 uTM;varying vec4 vR;varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vR=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:_r+Ra+Yf+`uniform sampler2D tR,tW,tW2;uniform vec3 uDeep;uniform float uAmp,uDawn,uAlpha,uChaos;uniform vec2 uFlow,uOff;uniform vec4 uRip[6],uWake;varying vec4 vR;varying vec3 vP;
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
     float foam=smoothstep(.60,.80,texture2D(uNoise,p*.55+n*.12+t*uFlow*.7).r+uChaos*.14)*(.06+uChaos*.30); for(int i=0;i<${Hn};i++){if(i>=uCN)break;vec3 a=uCA[i].xyz,b=uCB[i].xyz;float lo=min(a.y,b.y)-uCA[i].w,hi=max(a.y,b.y)+uCA[i].w;if(vP.y>lo&&vP.y<hi){float l=length(p-mix(a.xz,b.xz,.5));foam+=smoothstep(.10,.0,abs(l-.30-.06*sin(t*3.+float(i)))-.02)*.22*texture2D(uNoise,p*2.+t*.1).r;}}
     vec3 c=body*(1.-F)+r*F*1.0+sp*2.*uPow.w; c+=foam*(dfs*1.2+am+.004); float al=mix(uAlpha,1.,clamp(F*2.+foam*2.,0.,1.));
     gl_FragColor=vec4(applyFog(c,vP),al);
     #else
     vec3 c=deep*(1.-F)+r*F+sp; 
     if(uWake.w>0.){ vec2 q=p0-uWake.xy; float z=q.y; float hw=14.5+max(z-120.,0.)*.12; float e=smoothstep(9.,0.,abs(abs(q.x)-hw*smoothstep(-136.,-60.,z)))*step(-136.,z)*exp(-max(z,0.)*.0035); float tr=smoothstep(hw,0.,abs(q.x))*smoothstep(125.,150.,z)*exp(-(z-130.)*.0028); float f=texture2D(uNoise,p*.06+vec2(0.,t*.03)).r*texture2D(uNoise,p*.21-vec2(0.,t*.05)).g*2.6; c+=(e*.7+tr)*pow(f,2.2)*vec3(.045,.058,.065)*uWake.w*(1.+uDawn*8.); }
     float hz=1.-exp(-d*.00042); vec3 hd=normalize(vec3(-V.x,.004,-V.z)); c=mix(c,skyCol(hd,uDawn,0.),hz*hz); 
     vec3 g=applyFog(vec3(0.),vP)-applyFog(vec3(0.),vP)*0.; gl_FragColor=vec4(c+max(g-uFog.rgb,0.),1.);
     #endif
    }`}),this.mesh=new Ne(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=e.indoor?5:-5,this.ri=0,this.clip=new Rn(new Aa(0,1,0),0)}ripple(t,e,i=1){this.u.uRip.value[this.ri++%6].set(t,e,Tt.uTime.value,i)}reflect(t,e,i,s,r){let a=this.mesh.position.y;if(!this.mesh.visible||i.position.y<a+.02)return;let o=this.o.res,l=Math.max(64,s*o|0),c=Math.max(64,r*o|0);(this.rt.width!==l||this.rt.height!==c)&&this.rt.setSize(l,c);let u=this.vm;u.fov=i.fov,u.aspect=i.aspect,u.near=i.near,u.far=i.far;let h=i.matrixWorld.elements,f=new Aa(h[12],2*a-h[13],h[14]),p=new Aa(-h[8],h[9],-h[10]),m=new Aa(h[4],-h[5],h[6]);u.position.copy(f),u.up.copy(m),u.lookAt(f.clone().add(p)),u.updateProjectionMatrix(),u.updateMatrixWorld(),this.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(u.projectionMatrix).multiply(u.matrixWorldInverse),this.mesh.visible=!1,this.clip.constant=-a+.03;let y=t.clippingPlanes;t.clippingPlanes=[this.clip];let v=t.getRenderTarget(),g=e.userData.noReflect||[],_=g.map(S=>S.visible);g.forEach(S=>S.visible=!1),t.setRenderTarget(this.rt),t.clear(),t.render(e,u),t.setRenderTarget(v),t.clippingPlanes=y,g.forEach((S,T)=>S.visible=_[T]),this.mesh.visible=!0}},Zy="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",As=(n,t,e={})=>new Ve({vertexShader:Zy,fragmentShader:"varying vec2 v;"+n,uniforms:t,defines:e,depthTest:!1,depthWrite:!1}),yr=class{constructor(t,e){this.R=t,this.q=e,this.fs=new ql;let i=s=>Object.fromEntries(Object.entries(s).map(([r,a])=>[r,{value:a}]));this.ao=As(`uniform sampler2D tD;uniform mat4 uIP,uPr;uniform vec2 uR;uniform float uRad;
     vec3 vp(vec2 u){float z=texture2D(tD,u).x;vec4 p=uIP*vec4(vec3(u,z)*2.-1.,1.);return p.xyz/p.w;}
     void main(){float z0=texture2D(tD,v).x;if(z0>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vp(v);vec2 px=1./uR;vec3 r=vp(v+vec2(px.x,0.))-p,l=p-vp(v-vec2(px.x,0.)),t=vp(v+vec2(0.,px.y))-p,b=p-vp(v-vec2(0.,px.y));vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b;vec3 n=normalize(cross(dx,dy));
     float an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;float o=0.;float rs=uRad*uPr[1][1]/max(-p.z,.2)*.5;rs=min(rs,.18);
     for(int i=0;i<12;i++){float a=an+float(i)*2.399;float rr=sqrt((float(i)+.5)/12.);vec2 q=v+vec2(cos(a)*uR.y/uR.x,sin(a))*rr*rs;vec3 d=vp(q)-p;float L=length(d);o+=max(dot(n,d/max(L,1e-4))-.12,0.)*smoothstep(uRad*2.,uRad*.2,L);}
     gl_FragColor=vec4(clamp(1.-o/12.*2.6,0.,1.),-p.z,0.,1.);}`,i({tD:null,uIP:new fe,uPr:new fe,uR:new st,uRad:.6})),this.blur=As("uniform sampler2D t;uniform vec2 d;void main(){vec2 c=texture2D(t,v).xy;float s=c.x,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=texture2D(t,v+d*float(i)).xy;float k=exp(-abs(q.y-c.y)*8./max(c.y*.1,.05))*exp(-float(i*i)*.12);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/w,c.y,0.,1.);}",i({t:null,d:new st})),this.down=As("uniform sampler2D t;uniform vec2 p;uniform float k;vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(40.));if(k>.5){float l=max(c.r,max(c.g,c.b));c*=1./(1.+l*.25);}return c;}void main(){vec3 a=s(vec2(0.))*4.;a+=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));a+=(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.5;gl_FragColor=vec4(a/10.,1.);}",i({t:null,p:new st,k:0})),this.up=As("uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 a=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(2.-abs(float(x)))*(2.-abs(float(y)));a+=texture2D(t,v+vec2(float(x),float(y))*p).rgb*w;}gl_FragColor=vec4(texture2D(b,v).rgb+a/16.*k,1.);}",i({t:null,b:null,p:new st,k:.85})),this.dof=As("uniform sampler2D t,tD;uniform mat4 uIP;uniform float uF,uA;uniform vec2 r;float z(vec2 u){vec4 p=uIP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return -p.z/p.w;}float coc(float d){float c=(d-uF)/d;return clamp(sign(c)*max(abs(c)-.16,0.)*uA*1.2,-1.,1.);}void main(){float c0=coc(z(v));vec3 s=texture2D(t,v).rgb;float w=1.;for(int i=1;i<72;i++){float a=float(i)*2.399963,q=sqrt(float(i)/72.);vec2 o=vec2(cos(a)*r.y/r.x,sin(a))*q*.013;float dc=coc(z(v+o));float m=(abs(dc)>=q&&dc<c0+.04)||(abs(c0)>=q&&dc>=c0-.1)?1.:0.;vec3 c=min(texture2D(t,v+o).rgb,vec3(12.));s+=c*m;w+=m;}gl_FragColor=vec4(s/w,1.);}",i({t:null,tD:null,uIP:new fe,uF:4,uA:.5,r:new st})),this.fin=As(`uniform sampler2D t,b,a;uniform float uE,uT,uV,uB,uFade,uAO,uCold,uUnder,uDmg,uSat;uniform vec2 uR;uniform vec3 uFadeC;
     vec3 agx(vec3 c){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);c=M*c;c=clamp(log2(max(c,1e-10)),-12.47393,4.026069);c=(c+12.47393)/16.5;vec3 x=c,x2=x*x,x4=x2*x2;c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.18));c=l+(c-l)*1.20;c=I*c;return pow(max(c,0.),vec3(2.2));}
     float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
     void main(){vec2 u=v;if(uUnder>0.)u+=vec2(sin(v.y*14.+uT*2.),cos(v.x*12.+uT*1.7))*.006*uUnder;vec2 cc=u-.5;float r2=dot(cc,cc);vec2 ca=cc*r2*.0045;vec3 c=vec3(texture2D(t,u-ca).r,texture2D(t,u).g,texture2D(t,u+ca).b);
      float o=texture2D(a,u).x;c*=mix(1.,o,uAO);c+=texture2D(b,u).rgb*uB;c*=uE;if(uUnder>0.)c=mix(c,vec3(.01,.05,.06)+c*vec3(.3,.7,.7),uUnder*.8);
      c=agx(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=mix(c,c*vec3(.86,.96,1.12),uCold);c*=1.-uV*smoothstep(.12,.72,r2*1.5);c=mix(c,vec3(.02,.05,.09),uDmg*smoothstep(.05,.5,r2)*.85);
      c=pow(max(c,0.),vec3(1./2.2));c+=(h(v*uR+fract(uT)*91.)-.5)*.022;c=mix(c,uFadeC,uFade);gl_FragColor=vec4(c,1.);}`,i({t:null,b:null,a:null,uE:1,uT:0,uV:.55,uB:.09,uFade:0,uAO:1,uCold:.15,uUnder:0,uDmg:0,uSat:1.05,uR:new st,uFadeC:new L(0,0,0)})),this.fx=As("uniform sampler2D t;uniform vec2 p;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(t,v).rgb;float a=L(texture2D(t,v+vec2(-1.,-1.)*p).rgb),b=L(texture2D(t,v+vec2(1.,-1.)*p).rgb),c=L(texture2D(t,v+vec2(-1.,1.)*p).rgb),d=L(texture2D(t,v+p).rgb),e=L(m);float mi=min(e,min(min(a,b),min(c,d))),ma=max(e,max(max(a,b),max(c,d)));vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);q=clamp(q/(min(abs(q.x),abs(q.y))+r),-8.,8.)*p;vec3 A=.5*(texture2D(t,v+q*(1./3.-.5)).rgb+texture2D(t,v+q*(2./3.-.5)).rgb);vec3 B=A*.5+.25*(texture2D(t,v-q*.5).rgb+texture2D(t,v+q*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mi||l>ma?A:B,1.);}",i({t:null,p:new st})),this.sets=new Map,this.dofA=0,this.dofF=4}set(t,e){let i=t+"x"+e,s=this.sets.get(i);if(s)return s;if(this.sets.size>3){for(let c of this.sets.values())c.all.forEach(u=>u.dispose());this.sets.clear()}let r={type:un,depthBuffer:!1},a=(c,u,h=r)=>new cn(Math.max(2,c|0),Math.max(2,u|0),h);s={main:a(t,e,{type:un,samples:this.q.msaa}),dof:a(t,e),ao:a(t/2,e/2),ao2:a(t/2,e/2),ldr:a(t,e,{depthBuffer:!1}),d:[],u:[]},s.main.depthTexture=new Zn(t,e,Ln);let o=t/2,l=e/2;for(let c=0;c<6;c++)s.d.push(a(o,l)),s.u.push(a(o,l)),o/=2,l/=2;return s.all=[s.main,s.dof,s.ao,s.ao2,s.ldr,...s.d,...s.u],this.sets.set(i,s),s}q_(t,e){this.fs.material=t,this.R.setRenderTarget(e),this.fs.render(this.R)}render(t,e,i,s,r,a){let o=this.R,l=this.set(i,s);for(let v of a)v.reflect(o,t,e,i,s);o.setScissorTest(!1),o.setRenderTarget(l.main),o.clear(),o.render(t,e);let c=l.main.texture,u=v=>[1/v.width,1/v.height];if(this.q.ao){let v=this.ao.uniforms;v.tD.value=l.main.depthTexture,v.uIP.value.copy(e.projectionMatrixInverse),v.uPr.value.copy(e.projectionMatrix),v.uR.value.set(l.ao.width,l.ao.height),this.q_(this.ao,l.ao);let g=this.blur.uniforms;g.t.value=l.ao.texture,g.d.value.set(u(l.ao)[0],0),this.q_(this.blur,l.ao2),g.t.value=l.ao2.texture,g.d.value.set(0,u(l.ao)[1]),this.q_(this.blur,l.ao)}if(this.dofA>.01&&this.q.dof){let v=this.dof.uniforms;v.t.value=c,v.tD.value=l.main.depthTexture,v.uIP.value.copy(e.projectionMatrixInverse),v.uF.value=this.dofF,v.uA.value=this.dofA,v.r.value.set(i,s),this.q_(this.dof,l.dof),c=l.dof.texture}let h=c,f=i,p=s;for(let v=0;v<6;v++){let g=this.down.uniforms;g.t.value=h,g.p.value.set(1/f,1/p),g.k.value=v?0:1,this.q_(this.down,l.d[v]),h=l.d[v].texture,f=l.d[v].width,p=l.d[v].height}let m=l.d[5];for(let v=4;v>=0;v--){let g=this.up.uniforms;g.t.value=m.texture,g.b.value=l.d[v].texture,g.p.value.set(...u(m)),this.q_(this.up,l.u[v]),m=l.u[v]}let y=this.fin.uniforms;y.t.value=c,y.b.value=m.texture,y.a.value=l.ao.texture,y.uAO.value=this.q.ao?1:0,y.uT.value=Tt.uTime.value,y.uR.value.set(i,s),this.q_(this.fin,l.ldr),this.fx.uniforms.t.value=l.ldr.texture,this.fx.uniforms.p.value.set(1/i,1/s),this.fs.material=this.fx,o.setRenderTarget(null),o.setViewport(r[0],r[1],r[2],r[3]),o.setScissor(r[0],r[1],r[2],r[3]),o.setScissorTest(!0),this.fs.render(o),o.setScissorTest(!1)}},Yl=class{constructor(t=1400){this.n=t,this.i=0;let e=new da;e.setAttribute("position",new Ee(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),e.setIndex([0,1,2,0,2,3]);let i=(s,r)=>{let a=new ar(new Float32Array(t*r),r);return a.setUsage(Du),e.setAttribute(s,a),a};this.p=i("aP",4),this.v=i("aV",4),this.c=i("aCc",4),this.k=i("aK",4);for(let s=0;s<t;s++)this.p.array[s*4+3]=-999;e.instanceCount=t,this.mesh=new Ne(e,new Ve({transparent:!0,depthWrite:!1,blending:jo,blendSrc:Qo,blendDst:ma,uniforms:Tt,vertexShader:"attribute vec4 aP,aV,aCc,aK;varying vec2 q;varying vec4 C;varying float vA,vS;varying vec3 vP;uniform float uTime;void main(){float t=(uTime-aP.w)/aV.w;q=position.xy;if(t<0.||t>1.){gl_Position=vec4(2.,2.,2.,1.);return;}float s=t*aV.w;vec3 p=aP.xyz+aV.xyz*(1.-exp(-aK.z*s))/max(aK.z,.001)+vec3(0.,aK.y*s*s*.5,0.);float sz=mix(aK.x,aK.w,sqrt(t));vA=t;C=aCc;vS=fract(aP.w*7.13);vec4 m=viewMatrix*vec4(p,1.);if(aCc.a<0.){vec3 vv=mat3(viewMatrix)*(aV.xyz*exp(-aK.z*s)+vec3(0.,aK.y*s,0.));vec2 d=normalize(vv.xy+1e-5);float l=1.+min(length(vv)*.5,5.);m.xy+=(d*position.y*l+vec2(-d.y,d.x)*position.x)*sz;}else{float a=vS*6.3+s*(vS-.5)*.6;m.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*sz;}vP=p;gl_Position=projectionMatrix*m;}",fragmentShader:_r+`varying vec2 q;varying vec4 C;varying float vA,vS;varying vec3 vP;void main(){float r=dot(q,q);if(r>1.)discard;if(C.a<0.){float a=(1.-r)*(1.-vA);gl_FragColor=vec4(C.rgb*a,a*step(-1.5,C.a)*0.);return;}float n=texture2D(uNoise,q*.22+vS*9.).r;float a=smoothstep(1.,.0,r+(n-.5)*.9)*sin(3.14159*pow(vA,.55))*C.a;vec3 l=uAmb+uAmbUp;for(int i=0;i<${Dn};i++){if(uLC[i].w<=0.)continue;vec3 d=uLP[i].xyz-vP;l+=uLC[i].rgb/(dot(d,d)+.5)*.18;}gl_FragColor=vec4(C.rgb*l*a,a);}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}emit(t,e,i,s,r,a,o,l=0,c=.8){let u=this.i++%this.n;this.p.array.set([t.x,t.y,t.z,Tt.uTime.value],u*4),this.v.array.set([e.x,e.y,e.z,i],u*4),this.c.array.set([s[0],s[1],s[2],r],u*4),this.k.array.set([a,l,c,o],u*4),this.dirty=!0}flush(){this.dirty&&(this.p.needsUpdate=this.v.needsUpdate=this.c.needsUpdate=this.k.needsUpdate=!0,this.dirty=!1)}}});function Qi(n){if(!sh){let e=tn({color:"#d8cfb8",t:"canvas",scale:2.2,rough:.95});sh=()=>{let i=new Ce,s=n.S;for(let a of[-1,1])for(let o of[-1,1])for(let l of[0,1]){let c=new Ne(new zn(.135,.15,.055,2,2,1),e);c.position.set(o*.075,l*.165-.03,a*(a<0?.165:.135)),c.rotation.y=o*a*.25,i.add(c)}for(let a of[-1,1]){let o=new Ne(new zn(.05,.02,.3),e);o.position.set(a*.1,.225,-.01),i.add(o)}let r=new Ne(new zn(.33,.03,.33),e);return r.position.y=.05,i.add(r),i}}let t=sh();return t.scale.setScalar(n.S*1.04),n.B.chest.add(t),n.belt=t,t}var Di,rh,Jy,Zt,Ji,Li,jy,ih,ji,kM,yi,Qy,ee,Ls,t_,e_,n_,ah,Ca,FM,i_,Nn,br,Jl,s_,jl,$f,OM,Is,sh,Pa=ai(()=>{Zi();Ps();Di=L,rh=$e,Jy=fi,{sin:Zt,cos:Ji,max:Li,min:jy,abs:ih,PI:ji,sqrt:kM}=Math,yi=(n,t=0,e=1)=>jy(e,Li(t,n)),Qy=(n,t,e)=>n+(t-n)*e,ee=(n,t,e,i)=>Qy(n,t,1-Math.exp(-e*i)),Ls=(n,t)=>{let e=(t-n)%(2*ji);return e>ji&&(e-=2*ji),e<-ji&&(e+=2*ji),e},t_=`attribute vec4 cl;attribute float ao;attribute vec3 mB,mO,mS;uniform vec3 uM;varying vec3 vP,vN,vL;varying vec4 vC;varying float vA;flat varying float vK;
#include <common>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main(){vec3 transformed=position+mB*uM.x+mO*uM.y+mS*uM.z;vL=position;vec3 objectNormal=normal;vC=cl;vA=ao;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);vK=cl.a;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,e_=_r+Ra+`varying vec3 vP,vN,vL;varying vec4 vC;varying float vA;flat varying float vK;uniform sampler2D tW,tL;uniform float uSoak,uPale,uSelf;uniform vec3 uTint;uniform vec3 uFill;
#include <clipping_planes_pars_fragment>
vec3 tri(sampler2D t,vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;return texture2D(t,p.zy).rgb*w.x+texture2D(t,p.xz).rgb*w.y+texture2D(t,p.xy).rgb*w.z;}
void main(){
#include <clipping_planes_fragment>
 vec3 N=normalize(vN);if(!gl_FrontFacing)N=-N;vec3 V=normalize(cameraPosition-vP);int k=int(vK*255.+.5);vec3 a=pow(clamp(vC.rgb,0.,1.),vec3(2.2));float r=.6,m=0.,wrap=0.,sheen=0.;vec3 sss=vec3(0.);float ao=vA;
 float d0=length(cameraPosition-vP);float det=smoothstep(9.,1.5,d0);
 if(k==0){r=.44;wrap=.35;sss=vec3(.17,.045,.022);vec3 q=vL*70.;float p=texture2D(uNoise,q.xy*.12+q.z*.1).g;r+=(p-.5)*.18;N=normalize(N+(texture2D(uNoise,vL.xy*9.+vL.z*5.).rgb-.5)*.16*det);a=mix(a,vec3(dot(a,vec3(.35)))*vec3(.92,.98,1.12),uPale*.6);}
 else if(k==2){float s=texture2D(uNoise,vec2(atan(vL.x,-vL.z)*7.,vL.y*2.2+vL.x)).g;a=mix(vec3(dot(a,vec3(.33))),a,.78)*(.72+s*.55);r=.42;N=normalize(N+vec3(s-.5,0.,s-.5)*.55*det);sheen=.10;}
 else if(k==3){vec3 t=tri(tL,vL*5.,N);a*=.6+t.g*3.;r=.42;} else if(k==4){m=1.;r=.28;} else if(k==5){r=.17;a*=.80;}
 else{float s=k==6?7.:12.;vec3 t=tri(tW,vL*s,N);a*=mix(vec3(1.),t*1.28,.35+.65*det);r=k==6?.88:.78;sheen=k==6?.35:.16;}
 a*=uTint.x>2.?vec3(1.):(k==6||k==1?uTint:vec3(1.)); float wet=max(smoothstep(uWet+.10,uWet-.05,vP.y)*step(-90.,uWet),uSoak); if(k!=5){a*=mix(1.,k==0?.85:.42,wet);r=mix(r,k==0?.24:.30,wet);}
 vec3 F0=mix(vec3(k==5?.045:.035),a,m);vec3 dif=vec3(0.),sp=vec3(0.);
 for(int i=0;i<10;i++){float R=uLP[i].w;if(uLC[i].w<=0.)continue;vec3 l=uLP[i].xyz-vP;float d2=dot(l,l),d=sqrt(d2);if(d>R)continue;l/=d;float w=1.-pow(d/R,4.);w=w*w/(d2+.06);vec3 c=uLC[i].rgb*w;float nl=dot(N,l);float nw=max((nl+wrap)/(1.+wrap),0.);vec3 dc=vec3(max(nl,0.));if(wrap>0.)dc=mix(dc,vec3(nw)*nw,vec3(.75,.35,.25))+sss*exp(-nl*nl*9.)*.5;dif+=c*dc/3.14159;vec3 h=normalize(l+V);float nh=max(dot(N,h),0.),nv=max(dot(N,V),.03);float al=max(r*r,.004);al=clamp(al+uLC[i].w*.08/d,0.,1.);vec3 F=F0+(1.-F0)*pow(1.-max(dot(V,h),0.),5.);sp+=c*max(nl,0.)*min(ggx(nh,al)*smithV(max(nl,0.),nv,al),30.)*F;dif+=c*sheen*pow(1.-nv,3.)*max(nl*.5+.5,0.)*.35;}
 vec3 am=mix(uAmb,uAmbUp,N.y*.5+.5)+uFill*max(dot(N,V),0.);float nv=max(dot(N,V),0.);vec3 key=uKeyC*max((dot(N,uKeyD)+wrap)/(1.+wrap),0.);
 float sh,o=1.; vec3 c=a*(1.-m)*(dif+am+key)*ao+sp*ao+am*(F0+(1.-F0)*pow(1.-nv,5.)*(1.-r))*ao*1.6; if(k==4)c+=a*am*2.+a*dif*.4;
 c+=a*uSelf;gl_FragColor=vec4(applyFog(c,vP),1.);}`,n_={},ah=n=>n_[n]??=(async()=>{let{h:t,A:e}=await nh("ch_"+n),i=new Pe,s=e.p.length/3;i.setAttribute("position",new Ee(e.p,3)),i.setAttribute("normal",new Ee(e.n,3,!0)),i.setAttribute("cl",new Ee(e.c,4,!0)),i.setAttribute("ao",new Ee(e.ao,1,!0)),i.setAttribute("skinIndex",new Ee(e.si,4)),i.setAttribute("skinWeight",new Ee(e.sw,4,!0));for(let[r,a]of[["mB","mb"],["mO","mo"],["mS","ms"]]){let o=new Int16Array(s*3),l=e[a];e.mi.forEach((u,h)=>{o[u*3]=l[h*3],o[u*3+1]=l[h*3+1],o[u*3+2]=l[h*3+2]});let c=new Ee(o,3,!0);i.setAttribute(r,c)}return i.setIndex(new Ee(e.i,1)),{h:t,G:i}})(),Ca=32767/1e5,FM=new rh,i_=new Jy,Nn=new Di,br=new Di,Jl=new Di,s_=new Di,jl=new rh,$f=new rh,OM=new fe,Is=class n{static async make(t,e={}){let i=await ah(t);return new n(t,i,e)}constructor(t,{h:e,G:i},s){this.name=t,this.h=e,this.o=s,this.root=new Ce,this.bones=[],this.B={},e.bones.forEach((r,a)=>{let o=new rr;o.name=r.n;let l=r.p<0?[0,0,0]:e.bones[r.p].h;o.position.set(r.h[0]-l[0],r.h[1]-l[1],r.h[2]-l[2]),o.rest=o.position.clone(),this.bones.push(o),this.B[r.n]=o,r.p>=0&&this.bones[r.p].add(o)}),this.u={...Tt,uM:{value:new Di},tW:{value:jn("wool_a",!0)},tL:{value:jn("leather_a",!0)},uSoak:{value:0},uPale:{value:0},uSelf:{value:0},uTint:{value:new Di(...s.tint||[1,1,1])},uFill:{value:new Di(0,0,0)}},this.mat=new Ve({vertexShader:t_,fragmentShader:e_,uniforms:this.u,clipping:!0,side:Qe}),this.mesh=new Yr(i,this.mat),this.mesh.add(this.bones[0]),this.mesh.bind(new $r(this.bones)),this.mesh.frustumCulled=!1,this.root.add(this.mesh),s.scale&&this.root.scale.setScalar(s.scale),this.S=e.height/1.8,this.cur={},this.ph=Math.random()*6,this.t=Math.random()*100,this.anim="idle",this.speed=0,this.talk=0,this.smile=.15,this.blinkT=1+Math.random()*3,this.hipY=0,this.hipR=0,this.look=null,this.ik={},this.lean=0,this.seed=Math.random()*10,this.lkY=0,this.lkX=0,this.shiver=0,this.L={};for(let r of"LR"){let a=this.B["uarm"+r],o=this.B["farm"+r],l=this.B["hand"+r];this.L["a"+r]=[o.rest.length(),l.rest.length()]}this.P={},this.lodT=0}set(t,e=0,i=0,s=0){let r=this.P[t]??=[0,0,0];r[0]=e,r[1]=i,r[2]=s}add(t,e=0,i=0,s=0){let r=this.P[t]??=[0,0,0];r[0]+=e,r[1]+=i,r[2]+=s}pose(t){let e=this.t,i=this.P,s=this.anim,r=this.speed,a=this.seed;for(let m in i)i[m][0]=i[m][1]=i[m][2]=0;let o=0,l=0,c=0,u=10,h=.6;this.set("uarmR",.04,0,-h),this.set("uarmL",.04,0,h),this.set("farmR",.24,0,0),this.set("farmL",.24,0,0),this.set("fingR",.3),this.set("fingL",.3);let f=Zt(e*1.5+a);this.set("spine",.01*f),this.set("chest",.018*f,0,0),this.set("neck",.02),this.set("head",-.02+.01*f);let p=(m,y,v=1)=>{let g=this.ph;u=22;for(let[S,T]of[["L",0],["R",ji]]){let A=g+T,b=(y?.72:.44)*m*Zt(A)+(y?.16:.05),x=(y?.35:.1)+(y?1.35:.8)*m*Math.pow(Li(0,Ji(A+(y?.15:.3))),1.5);this.set("thigh"+S,b*v,0,(S=="R"?1:-1)*.02),this.set("shin"+S,-x*v),this.set("foot"+S,yi(-(b-x)*.42+(y?0:.05)-.32*m*Li(0,-Zt(A+.5)),-.7,.6)),this.set("toe"+S,.45*m*Li(0,-Zt(A+.35)))}let _=(y?.75:.36)*m;this.set("uarmR",_*Zt(g)+(y?-.05:.03),0,-h+(y?.1:0)),this.set("uarmL",-_*Zt(g)+(y?-.05:.03),0,h-(y?.1:0)),this.set("farmR",(y?1.35:.3)+.25*m*Li(0,Zt(g))),this.set("farmL",(y?1.35:.3)+.25*m*Li(0,-Zt(g))),this.set("hips",y?-.12:-.03,-.1*m*Zt(g),.03*m*Ji(g)),this.set("spine",-.03-(y?.1:0),.1*m*Zt(g)),this.set("chest",-.02,.12*m*Zt(g),-.02*m*Ji(g)),this.set("head",y?.12:.02,-.12*m*Zt(g)),o=-(y?.055:.018)*m+(y?.05:.02)*m*ih(Ji(g+.4)),c=.018*m*Ji(g)};if(s=="idle"||s=="walk"||s=="talk"||s=="scared"){if(r>.15)r<2.6?p(yi(r/1.45,.35,1.15),!1):p(yi(r/4.4,.8,1.1),!0);else{let m=Zt(e*.55+a)*.5+.5;if(c=(m-.5)*.035,this.set("hips",0,0,(m-.5)*.05),this.add("spine",0,0,-(m-.5)*.05),this.set("thighL",.02,.1,-.045),this.set("thighR",.02,-.1,.045),this.set("shinL",-.05*m-.02),this.set("shinR",-.05*(1-m)-.02),u=6,s=="talk"||this.talk>.05){let y=this.talk;this.add("uarmR",.25*y+.12*Zt(e*2.3)*y,0,.1*y),this.add("farmR",.85*y+.35*Zt(e*3.1+1)*y,-.4*y),this.add("uarmL",.1*y*Zt(e*1.7)),this.add("farmL",.35*y+.2*y*Zt(e*2.6)),this.add("head",.05*Zt(e*2.9)*y,.07*Zt(e*1.9)*y,.04*Zt(e*2.2)*y)}}s=="scared"&&(this.add("uarmR",.5,0,0),this.add("uarmL",.5,0,0),this.add("farmR",1.5,.5),this.add("farmL",1.5,-.5),this.add("spine",-.12),this.add("head",.05*Zt(e*7),.25*Zt(e*1.3+a)))}else if(s=="wade")p(yi(r/1.4,0,1),!1,1.15),this.add("uarmR",.35,0,.55),this.add("uarmL",.35,0,-.55),this.add("farmR",.7),this.add("farmL",.7),this.add("spine",-.12-.05*r),r<.15&&(this.set("thighL",.05,0,-.08),this.set("thighR",-.05,0,.08));else if(s=="swim"){u=9;let m=e*2.6;this.set("hips",-1.05+.05*Zt(m)),this.set("spine",.12),this.set("chest",.16),this.set("neck",.35),this.set("head",.5);let y=Zt(m)*.5+.5;this.set("uarmR",1.5+.6*y,-0,.2+.7*(1-y)),this.set("uarmL",1.5+.6*y,0,-.2-.7*(1-y)),this.set("farmR",.9*(1-y)+.2,.6),this.set("farmL",.9*(1-y)+.2,-.6);for(let[v,g]of[["L",0],["R",ji]])this.set("thigh"+v,.25+.35*Zt(m*2+g)),this.set("shin"+v,-.45-.3*Zt(m*2+g+1)),this.set("foot"+v,-.7);o=-.32*this.S}else if(s=="crank"){let m=this.ph;this.set("thighL",.35,0,-.05),this.set("shinL",-.45),this.set("thighR",-.18,0,.05),this.set("shinR",-.22),this.set("footL",.12),this.set("footR",.35),this.set("hips",-.1),this.set("spine",-.14+.1*Zt(m),.08*Ji(m)),this.set("chest",-.1+.06*Zt(m)),this.set("head",.1),o=-.05+.02*Zt(m)}else if(s=="pull"){let m=Zt(e*5)*.08;this.set("thighL",.55,0,-.06),this.set("shinL",-.75),this.set("thighR",-.05,0,.06),this.set("shinR",-.55),this.set("footL",.2),this.set("footR",.5),this.set("hips",-.45+m),this.set("spine",-.2+m),this.set("chest",-.1),this.set("neck",.3),this.set("head",.3),this.set("uarmR",.9,0,-.45),this.set("uarmL",.9,0,.45),this.set("farmR",.5+m*2),this.set("farmL",.5+m*2),this.set("fingR",1.2),this.set("fingL",1.2),o=-.16}else if(s=="kneel")this.set("thighL",1.45),this.set("shinL",-1.6),this.set("footL",.15),this.set("thighR",.05),this.set("shinR",-1.65),this.set("footR",-.7),this.set("spine",-.25),this.set("uarmR",.7,0,-.45),this.set("uarmL",.7,0,.45),this.set("farmR",.9),this.set("farmL",.9),o=-.44*this.S,u=7;else if(s=="sit"||s=="row"||s=="key"){if(this.set("thighL",1.48,0,-.09),this.set("thighR",1.48,0,.09),this.set("shinL",-1.4),this.set("shinR",-1.4),this.set("hips",-.03),this.set("spine",-.08),this.set("uarmR",.45,0,-.5),this.set("uarmL",.45,0,.5),this.set("farmR",1),this.set("farmL",1),o=-.44*this.S,s=="row"){let m=this.ph;this.set("hips",-.25+.42*Zt(m)),this.set("uarmR",.95+.35*Zt(m+2.6),0,-.35),this.set("uarmL",.95+.35*Zt(m+2.6),0,.35),this.set("farmR",.55+.55*(Zt(m)*.5+.5)),this.set("farmL",.55+.55*(Zt(m)*.5+.5)),this.set("fingR",1.3),this.set("fingL",1.3),this.set("shinL",-1.15),this.set("shinR",-1.15)}s=="key"&&(this.set("uarmR",.75,0,-.35),this.set("farmR",.95+.05*(this.tap||0),-.15),this.set("uarmL",.6,0,.45),this.set("farmL",1.15,.3),this.set("spine",-.16),this.set("head",-.12))}else if(s=="lamp")this.set("uarmR",1.25,0,-.25),this.set("farmR",.75),this.set("fingR",1.1),this.set("thighL",.1,0,-.05),this.set("shinL",-.1),this.set("head",.03);else if(s=="dance"){let m=this.ph,y=this.lead,v=Zt(m),g=Ji(m);this.set("thighL",.16*v+.04,0,-.05-.05*g),this.set("shinL",-.1-.22*Li(0,g)),this.set("thighR",-.16*v+.04,0,.05+.05*g),this.set("shinR",-.1-.22*Li(0,-g)),this.set("hips",0,.05*v,.03*g),this.set("spine",.03,0,-.03*g),this.set("chest",.03),o=-.02+.022*ih(g),c=.03*g,y?(this.set("uarmR",.85,0,.05),this.set("farmR",1.15,.9),this.set("uarmL",.95,0,-.75),this.set("farmL",.75)):(this.set("uarmL",1.05,0,.05),this.set("farmL",.85,-.35),this.set("uarmR",.95,0,.75),this.set("farmR",.75))}else s=="trapped"?(this.set("hips",1.35),this.set("spine",-.15),this.set("chest",-.2),this.set("neck",-.35),this.set("head",-.25+.05*Zt(e*2)),this.set("uarmR",.7+.15*Zt(e*2.4),0,.1),this.set("uarmL",.5+.15*Zt(e*2.9),0,-.1),this.set("farmR",.9),this.set("farmL",.9),this.set("thighL",.1),this.set("thighR",.25),this.set("shinL",-.1),this.set("shinR",-.3),o=-.8*this.S,u=5):s=="raft"?(this.set("hips",-1.3),this.set("spine",.22),this.set("chest",.18),this.set("neck",.3),this.set("head",.35+.04*Zt(e*9)),this.set("uarmR",1.7,0,-.1),this.set("uarmL",1.7,0,.1),this.set("farmR",1.2,.7),this.set("farmL",1.2,-.7),this.set("thighL",-.1),this.set("thighR",.08),this.set("shinL",-.2),this.set("shinR",-.15),this.set("footL",-.6),this.set("footR",-.6),o=-.78*this.S,u=5):s=="lift"?(this.set("thighL",.75,0,-.1),this.set("thighR",.75,0,.1),this.set("shinL",-1),this.set("shinR",-1),this.set("footL",.25),this.set("footR",.25),this.set("hips",-.5+.02*Zt(e*9)),this.set("spine",-.1),this.set("head",.4),this.set("uarmR",.85,0,-.45),this.set("uarmL",.85,0,.45),this.set("farmR",.15),this.set("farmL",.15),this.set("fingR",1.3),this.set("fingL",1.3),o=-.24*this.S):s=="fall"?(this.set("uarmR",1.6,0,.6),this.set("uarmL",1.6,0,-.6),this.set("thighL",.6),this.set("shinL",-.7),this.set("thighR",.1),this.set("shinR",-.4),this.set("spine",.1)):s=="hug"&&(this.set("uarmR",1.15,0,.05),this.set("uarmL",1,0,-.05),this.set("farmR",.95,1),this.set("farmL",.95,-1),this.set("head",-.15,.3*(this.lead?1:-1),.12),this.set("spine",-.06),u=5);if(this.shiver>0){let m=this.shiver*.03;this.add("chest",m*Zt(e*41),0,m*Zt(e*37)),this.add("head",m*Zt(e*43)),this.add("spine",-.1*this.shiver),s=="idle"&&r<.15&&(this.add("uarmR",.45*this.shiver,0,.02),this.add("uarmL",.45*this.shiver),this.add("farmR",1.35*this.shiver,1.1*this.shiver),this.add("farmL",1.35*this.shiver,-1.1*this.shiver))}this.k=u,this.hy=o,this.hx=c}update(t,e){this.t+=t;let i=e?this.root.getWorldPosition(Nn).distanceTo(e):0;if(this.lodT+=t,i>60&&this.lodT<.1||i>25&&this.lodT<.033)return;t=this.lodT,this.lodT=0,this.pose(t);let s=1-Math.exp(-this.k*t);for(let u of this.bones){let h=u.name,f=this.P[h]||[0,0,0],p=this.cur[h]??=[0,0,0];for(let m=0;m<3;m++)p[m]+=(f[m]-p[m])*s}let r=0,a=0;if(this.look){this.root.worldToLocal(Nn.copy(this.look)),Nn.y-=this.h.eye[0];let u=Math.atan2(-Nn.x,-Nn.z);ih(u)<1.9&&(r=yi(u,-1.05,1.05),a=yi(Math.atan2(Nn.y,Math.hypot(Nn.x,Nn.z)),-.5,.5))}this.lkY=ee(this.lkY,r,5,t),this.lkX=ee(this.lkX,a,5,t);for(let u of this.bones){let h=this.cur[u.name],f=h[0],p=h[1],m=h[2];u.name=="head"?(p+=this.lkY*.55,f+=this.lkX*.7):u.name=="neck"?(p+=this.lkY*.3,f+=this.lkX*.3):u.name=="chest"&&(p+=this.lkY*.13),u.quaternion.setFromEuler(i_.set(f,p,m))}this.hipY=ee(this.hipY,this.hy,this.k,t),this.hipX=ee(this.hipX||0,this.hx,this.k,t);let o=this.B.hips;o.position.set(o.rest.x+this.hipX,o.rest.y+this.hipY,o.rest.z),this.blinkT-=t;let l=0;this.blinkT<.16&&(l=Zt(yi(1-this.blinkT/.16)*ji),this.blinkT<=0&&(this.blinkT=1.6+Math.random()*4));let c=this.talk*yi(.35+.5*Zt(this.t*17)+.4*Zt(this.t*11.3+1),0,1);this.u.uM.value.set(Li(l,this.eyesClosed||0)*Ca,ee(this.u.uM.value.y/Ca,c*.9,25,t)*Ca,ee(this.u.uM.value.z/Ca,this.smile,4,t)*Ca),this.root.updateMatrixWorld(!0);for(let u of"LR"){let h=this.ik[u],f=this["w"+u]=ee(this["w"+u]||0,h?1:0,9,t);h&&(this["g"+u]=(this["g"+u]||new Di).copy(h)),f>.01&&this["g"+u]&&this.reach(u,this["g"+u],f)}}reach(t,e,i){let s=this.B["uarm"+t],r=this.B["farm"+t],a=this.B["hand"+t],[o,l]=this.L["a"+t],c=this.root.scale.x;s.getWorldPosition(Nn),br.copy(e).sub(Nn);let u=br.length(),h=o*c,f=(l+.07)*c;u=yi(u,.05,(h+f)*.985),br.normalize();let p=yi((h*h+u*u-f*f)/(2*h*u),-1,1),m=Math.acos(p);this.root.getWorldQuaternion(jl),Jl.set(t=="R"?.55:-.55,-1,.45).applyQuaternion(jl),Jl.addScaledVector(br,-Jl.dot(br)).normalize();let y=s_.copy(br).multiplyScalar(Ji(m)).addScaledVector(Jl,Zt(m)),v=(S,T,A)=>{S.parent.getWorldQuaternion($f);let b=$f.clone().invert(),x=A.clone().applyQuaternion(b).normalize();jl.setFromUnitVectors(T.clone().normalize(),x),S.quaternion.slerp(jl,i),S.updateMatrixWorld(!0)},g=y.clone(),_=Nn.clone().addScaledVector(g,h);v(s,r.rest,g),r.getWorldPosition(Nn),v(r,a.rest,e.clone().sub(Nn))}world(t,e=new Di){return this.B[t].getWorldPosition(e)}capsules(t,e){let i=(s,r,a)=>t.push([this.world(s).clone(),this.world(r).clone(),a*this.S]);if(!e){i("thighL","neck",.19);return}i("hips","chest",.16),i("neck","head",.1),i("thighL","footL",.075),i("thighR","footR",.075)}},sh=null});function o_(){if(!(!vn||!Nt))for(vn.t<Nt.currentTime-.5&&(vn.t=Nt.currentTime+.05);vn&&vn.t<Nt.currentTime+.35;)a_[vn.name](vn),vn.i++}var Nt,Mr,Un,Ds,Ia,Ql,La,tc,r_,Jf,oh,vn,ec,lt,lh,ch,a_,Da=ai(()=>{Nt=null,r_=440,Jf=n=>r_*2**((n-69)/12),oh={},vn=null,ec={m:.7,s:.9},lt={get ctx(){return Nt},init(){if(Nt){Nt.resume();return}Nt=new(window.AudioContext||window.webkitAudioContext),Mr=Nt.createDynamicsCompressor(),Mr.threshold.value=-14,Mr.ratio.value=4,Mr.connect(Nt.destination),Un=Nt.createGain(),Ds=Nt.createGain(),Ia=Nt.createGain(),Un.gain.value=ec.m,Ds.gain.value=ec.s,Ia.gain.value=ec.s,[Un,Ds,Ia].forEach(s=>s.connect(Mr));let n=Nt.sampleRate*3.2|0,t=Nt.createBuffer(2,n,Nt.sampleRate);for(let s=0;s<2;s++){let r=t.getChannelData(s),a=0;for(let o=0;o<n;o++){let l=o/n;a+=(Math.random()*2-1-a)*(1-.75*l),r[o]=a*(1-l)**2.6}}Ql=Nt.createConvolver(),Ql.buffer=t,La=Nt.createGain();let e=Nt.createGain();e.gain.value=.55,La.connect(Ql),Ql.connect(e),e.connect(Mr),tc=Nt.createBuffer(1,Nt.sampleRate*4,Nt.sampleRate);let i=tc.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;setInterval(o_,60)},setVol(n,t){ec={m:n,s:t},Nt&&(Un.gain.value=n,Ds.gain.value=t,Ia.gain.value=t)},noise({t:n=Nt.currentTime,d:t=.3,f0:e=800,f1:i=e,q:s=1,g:r=.3,type:a="bandpass",a:o=.005,pan:l=0,wet:c=.2,bus:u=Ds}={}){let h=Nt.createBufferSource();h.buffer=tc,h.loop=!0;let f=Nt.createBiquadFilter();f.type=a,f.Q.value=s,f.frequency.setValueAtTime(e,n),f.frequency.exponentialRampToValueAtTime(Math.max(20,i),n+t);let p=Nt.createGain();p.gain.setValueAtTime(0,n),p.gain.linearRampToValueAtTime(r,n+o),p.gain.exponentialRampToValueAtTime(4e-4,n+t);let m=Nt.createStereoPanner();if(m.pan.value=l,h.connect(f).connect(p).connect(m).connect(u),c){let y=Nt.createGain();y.gain.value=c,m.connect(y).connect(La)}h.start(n,Math.random()*3),h.stop(n+t+.05)},tone({t:n=Nt.currentTime,d:t=.5,n:e=60,fr:i=0,type:s="sine",g:r=.2,a=.01,b:o=0,pan:l=0,wet:c=.3,lp:u=0,bus:h=Ds,vib:f=0,to:p=0}={}){let m=Nt.createOscillator();m.type=s;let y=i||Jf(e);if(m.frequency.setValueAtTime(y,n),p&&m.frequency.exponentialRampToValueAtTime(p,n+t),o&&(m.detune.value=o),f){let S=Nt.createOscillator(),T=Nt.createGain();S.frequency.value=5.2,T.gain.setValueAtTime(0,n),T.gain.linearRampToValueAtTime(f,n+.35),S.connect(T).connect(m.detune),S.start(n),S.stop(n+t+.1)}let v=Nt.createGain();v.gain.setValueAtTime(0,n),v.gain.linearRampToValueAtTime(r,n+a),v.gain.setTargetAtTime(0,n+Math.max(a,t*.55),t*.22);let g=m;if(u){let S=Nt.createBiquadFilter();S.type="lowpass",S.frequency.value=u,m.connect(S),g=S}let _=Nt.createStereoPanner();if(_.pan.value=l,g.connect(v).connect(_).connect(h),c){let S=Nt.createGain();S.gain.value=c,_.connect(S).connect(La)}m.start(n),m.stop(n+t*1.9+.1)},piano(n,t,e=.16,i=2.2,s=0){for(let[r,a,o]of[[1,1,1],[2,.42,.7],[3,.2,.5],[4.01,.1,.35],[6.02,.04,.2]])lt.tone({t,fr:Jf(n)*r,g:e*a,d:i*o,a:.004,wet:.5,bus:Un,pan:s});lt.noise({t,d:.03,f0:1800,g:e*.12,wet:0,bus:Un})},str(n,t,e,i=.06,s={}){for(let r of[-9,7])lt.tone({t,n,type:"sawtooth",g:i*.5,d:e,a:Math.min(e*.35,.7),b:r,lp:s.lp||1100+n*14,wet:.8,bus:Un,vib:s.vib??9,pan:r>0?.35:-.35})},play(n,t={}){if(!Nt)return;let e=t.v??1,i=t.pan||0,s=Nt.currentTime+(t.dl||0),r=lt.noise,a=lt.tone;switch(n){case"step":r({t:s,d:.09,f0:t.wet?700:t.m=="iron"?1500:320,f1:t.wet?300:t.m=="iron"?600:120,q:t.m=="iron"?4:1.2,g:.1*e,pan:i,wet:.12}),t.m=="iron"&&a({t:s,fr:210+Math.random()*60,d:.12,g:.03*e,pan:i}),t.wet&&r({t:s+.03,d:.25,f0:1400,f1:500,q:.8,g:.1*e,pan:i});break;case"bell":for(let[o,l,c]of[[1,.22,3.5],[2.01,.16,2.6],[2.76,.12,1.8],[5.4,.06,.8],[.5,.1,3]])a({t:s,fr:830*o,g:l*e,d:c,a:.002,wet:.7,pan:i});break;case"horn":for(let o of[1,1.5,2.02,3])a({t:s,fr:92*o,type:"sawtooth",g:.1*e/o,d:t.d||2.6,a:.12,lp:900,wet:.9});r({t:s,d:t.d||2.6,f0:400,g:.05*e,a:.1});break;case"crash":r({t:s,d:3.8,f0:180,f1:50,type:"lowpass",q:.7,g:.9*e,wet:.6}),r({t:s,d:2.4,f0:900,f1:240,q:2,g:.22*e,wet:.6});for(let o=0;o<9;o++)a({t:s+o*.21+Math.random()*.1,fr:70+Math.random()*160,to:40,type:"sawtooth",lp:500,g:.1*e,d:.9,wet:.8});break;case"groan":{let o=t.f||62+Math.random()*50;a({t:s,fr:o,to:o*(.62+Math.random()*.7),type:"sawtooth",lp:420,g:.16*e,d:3.2,a:.6,vib:45,wet:1,pan:i}),a({t:s+.2,fr:o*2.7,to:o*1.9,type:"triangle",g:.05*e,d:2.6,a:.5,vib:60,wet:1,pan:i});break}case"snap":r({t:s,d:.5,f0:2600,f1:200,q:.6,g:.5*e,a:.001,wet:.5,pan:i}),a({t:s,fr:160,to:40,g:.4*e,d:.4,a:.001});break;case"splash":r({t:s,d:.9,f0:1800,f1:350,q:.5,g:.35*e,a:.02,pan:i,wet:.3}),r({t:s+.08,d:.7,f0:500,f1:160,q:.7,g:.3*e,pan:i});break;case"spark":for(let o=0;o<5;o++)r({t:s+o*.05*Math.random()*2,d:.05,f0:5200,q:1,g:.22*e,a:.001,wet:.15,pan:i});a({t:s,fr:100,type:"square",g:.05*e,d:.25,lp:2400,pan:i});break;case"glass":for(let o=0;o<16;o++)a({t:s+Math.random()*.6,fr:2200+Math.random()*4200,g:.045*e,d:.35,a:.001,wet:.5,pan:Math.random()-.5});r({t:s,d:.7,f0:5200,f1:3e3,q:.7,g:.28*e,a:.001,wet:.5});break;case"clank":for(let o of[1,2.32,3.9])a({t:s,fr:(t.f||190)*o,g:.1*e/o,d:.5,a:.001,wet:.5,pan:i});r({t:s,d:.06,f0:2400,g:.18*e,wet:.4,pan:i});break;case"ratchet":r({t:s,d:.035,f0:2800,q:3,g:.16*e,a:.001,wet:.2,pan:i}),a({t:s,fr:340,g:.03*e,d:.05,a:.001,pan:i});break;case"switch":r({t:s,d:.03,f0:1700,q:2,g:.3*e,a:.001}),a({t:s,fr:140,to:80,g:.2*e,d:.08,a:.001});break;case"power":a({t:s,fr:48,to:120,type:"sawtooth",lp:700,g:.16*e,d:1.6,a:.4,wet:.6});for(let o of[62,69,74,78])lt.str(o,s+.5,4,.07);break;case"down":a({t:s,fr:130,to:32,type:"sawtooth",lp:600,g:.2*e,d:1.8,a:.02,wet:.6});break;case"ok":a({t:s,n:81,g:.08*e,d:.4,wet:.6}),a({t:s+.09,n:86,g:.08*e,d:.6,wet:.6});break;case"bad":a({t:s,n:46,type:"square",lp:500,g:.1*e,d:.3}),a({t:s,n:45,type:"square",lp:500,g:.1*e,d:.3});break;case"tick":a({t:s,fr:1900,g:.03*e,d:.04,a:.001,wet:.05});break;case"heart":a({t:s,fr:58,to:38,g:.5*e,d:.16,a:.005,wet:.1}),a({t:s+.24,fr:52,to:36,g:.38*e,d:.16,a:.005,wet:.1});break;case"whistle":r({t:s,d:.8,f0:2700,q:22,g:.5*e,a:.03,wet:.5,pan:i}),a({t:s,fr:2650,g:.05*e,d:.7,vib:70,wet:.5,pan:i});break;case"rocket":r({t:s,d:1.6,f0:500,f1:3200,q:1,g:.22*e,a:.2,wet:.5}),r({t:s+1.7,d:1.4,f0:260,f1:70,type:"lowpass",g:.7*e,a:.002,wet:.9});for(let o=0;o<14;o++)r({t:s+1.9+Math.random()*1.2,d:.05,f0:4200,g:.09*e,a:.001,wet:.7});break;case"scream":for(let o=0;o<(t.n||3);o++){let l=430+Math.random()*420;a({t:s+Math.random()*1.4,fr:l,to:l*(.7+Math.random()*.3),type:"sawtooth",lp:1500,g:.022*e,d:.9,a:.12,vib:40,wet:1,pan:Math.random()*1.6-.8})}break;case"breath":r({t:s,d:.7,f0:900,f1:500,q:1.2,g:.05*e,a:.25,wet:.1,pan:i});break;case"whoosh":r({t:s,d:.7,f0:300,f1:1600,q:.8,g:.25*e,a:.25,wet:.3});break}},morseOn(n=0){if(!Nt||lt.mo)return;let t=Nt.createOscillator(),e=Nt.createGain();t.frequency.value=640,e.gain.setTargetAtTime(.11,Nt.currentTime,.004),t.connect(e).connect(Ds);let i=Nt.createGain();i.gain.value=.25,e.connect(i).connect(La),t.start(),lt.mo=[t,e]},morseOff(){if(!lt.mo)return;let[n,t]=lt.mo;t.gain.setTargetAtTime(0,Nt.currentTime,.006),n.stop(Nt.currentTime+.08),lt.mo=null},loop(n,t){if(!Nt)return;let e=oh[n];if(!e){if(t<=0)return;let i=Nt.createGain();i.gain.value=0,i.connect(Ia);let s=(a,o,l,c,u)=>{let h=Nt.createBufferSource();h.buffer=tc,h.loop=!0,h.playbackRate.value=.6+Math.random()*.6;let f=Nt.createBiquadFilter();f.type=a,f.frequency.value=o,f.Q.value=l;let p=Nt.createGain();if(p.gain.value=c,u){let m=Nt.createOscillator(),y=Nt.createGain();m.frequency.value=u,y.gain.value=c*.55,m.connect(y).connect(p.gain),m.start()}h.connect(f).connect(p).connect(i),h.start(0,Math.random()*3)},r=(a,o,l="sine")=>{let c=Nt.createOscillator();c.type=l,c.frequency.value=a;let u=Nt.createGain();u.gain.value=o,c.connect(u).connect(i),c.start()};n=="sea"&&(s("lowpass",420,.4,.3,.11),s("bandpass",1500,.5,.035,.17)),n=="wind"&&(s("bandpass",480,1.6,.2,.07),s("bandpass",1050,3,.05,.13)),n=="engine"&&(s("lowpass",95,1,.9,1.25),r(38,.2),r(57,.1)),n=="rush"&&(s("bandpass",520,.4,.55,.4),s("highpass",2400,.3,.08,.9)),n=="steam"&&s("highpass",3200,.4,.3,.6),n=="fire"&&(s("lowpass",210,.7,.55,3.1),s("bandpass",900,2,.05,5.7)),n=="room"&&(s("lowpass",180,.5,.22,.09),r(100,.012)),n=="crowd"&&(s("bandpass",620,2.4,.22,.8),s("bandpass",980,3.5,.12,1.3),s("bandpass",410,3,.16,.55)),n=="elec"&&(r(100,.05,"sawtooth"),r(200,.02,"square")),e=oh[n]={g:i}}e.g.gain.setTargetAtTime(t,Nt.currentTime,.6)},stopLoops(){for(let n in oh)lt.loop(n,0)},music(n){vn?.name!==n&&(vn=n?{name:n,i:0,t:(Nt?.currentTime||0)+.25,at:Nt?.currentTime||0}:null,lt.beat0=vn?.t)},get score(){return vn},beatPos(){return vn&&Nt?(Nt.currentTime-vn.t0)/vn.bl:0}},lh=[[0,3],[3,3],[6,1],[8,1],[10,1],[11,3],[14,1],[15,1]],ch={bpm:96,ch:[[50,57,65,69],[46,58,62,65],[53,57,60,65],[48,55,64,67],[43,58,62,67],[50,57,62,65],[45,55,61,64],[45,57,61,67]],mel:[[69,2],[74,1],[77,1.5],[76,.5],[74,1],[72,2],[69,1],[72,3],[70,2],[74,1],[79,1.5],[77,.5],[74,1],[76,2],[73,1],[74,3],[81,2],[77,1],[79,1.5],[77,.5],[74,1],[77,2],[72,1],[76,3],[74,1],[75,1],[74,1],[77,1.5],[74,.5],[69,1],[73,1],[76,1],[79,1],[74,3]]},a_={menu(n){let t=n.t,e=n.i%4;if([[38,50,57,62,65],[34,46,58,62,65],[41,48,57,60,65],[36,48,55,64,67]][e].forEach((s,r)=>lt.str(s,t+r*.05,7.4,r?.05:.075)),n.i%2==0){let s=[69,69,74,72,77,76,74,69];lh.forEach(([r,a],o)=>lt.piano(s[o]+(n.i%8>=4?3:0),t+r*.36,.11,2.6,.1))}n.t+=6.4},love(n){let t=n.t,e=n.i%8,i=[[50,57,62,66],[47,54,62,66],[43,55,59,62],[45,57,61,64],[50,57,62,66],[42,54,57,61],[43,55,59,64],[45,55,61,64]][e];i.forEach((a,o)=>lt.str(a,t,4.2,o?.035:.05));let s=[[78,0],[76,1],[74,1.5],[81,2.5]],r=[[74,0],[78,.75],[76,1.5],[73,2.5]];(e%2==0||e==5)&&(e%4?r:s).forEach(([a,o])=>lt.piano(a-(e>=4,0),t+o,.09,2.8));for(let a=0;a<4;a++)lt.piano(i[[0,2,3,2][a]],t+a*.9,.045,1.6,-.25);n.t+=3.6},waltz(n){let t=60/ch.bpm;n.i||(n.t0=n.t,n.bl=t);let e=n.i%16,i=ch.ch[e%8],s=n.t;lt.tone({t:s,n:i[0]-12,type:"triangle",g:.17,d:.5,a:.01,bus:Un,wet:.3});for(let a of[1,2])for(let o of i.slice(1))lt.str(o,s+a*t,.34,.05,{vib:0});if(!n.ev){let a=0;n.ev=ch.mel.map(([o,l])=>{let c=[a,o,l];return a+=l,c}),n.len=a}let r=n.i*3%48;for(let[a,o,l]of n.ev)a>=r&&a<r+3&&(lt.str(o,s+(a-r)*t,l*t*.95,.095,{lp:3400,vib:16}),n.i>=16&&lt.str(o+12,s+(a-r)*t,l*t*.9,.03,{lp:4200}));n.t+=3*t},tension(n){let e=n.i%8,i=[38,38,41,37,38,38,34,37][e],s=n.t;for(let r=0;r<8;r++){let a=i+[0,0,12,0,7,0,12,3][r];lt.tone({t:s+r*.176,n:a,type:"sawtooth",lp:620+240*(e/8),g:.105,d:.13,a:.004,bus:Un,wet:.25})}lt.noise({t:s,d:.4,f0:90,f1:42,type:"lowpass",g:.75,a:.003,bus:Un,wet:.3}),lt.noise({t:s+4*.176,d:.25,f0:110,f1:50,type:"lowpass",g:.45,a:.003,bus:Un}),e%2==0&&[i+24,i+27,i+31].forEach(r=>lt.str(r,s,2.7,.04,{lp:1700})),(e==4||e==6)&&lh.forEach(([r,a])=>lt.str(74+(e==6?1:0),s+r*.176*.5,.16,.05,{lp:2600,vib:0})),n.t+=8*.176},dread(n){let t=n.t,e=n.i%4;[[26,38,45,53],[25,37,44,52],[29,41,44,53],[24,36,43,51]][e].forEach(i=>lt.str(i,t,6.6,.07,{lp:700})),lt.tone({t:t+1.5,n:[86,85,84,87][e],g:.022,d:4,a:1.4,bus:Un,wet:1,vib:14}),lt.noise({t:t+3,d:2.8,f0:70,f1:44,type:"lowpass",g:.35,a:.5,bus:Un,wet:.5}),n.t+=5.6},hymn(n){let t=n.t,e=n.i%8;[[43,55,62,67,71],[40,55,59,64,71],[36,55,60,64,72],[38,54,57,62,69],[43,50,59,67,74],[39,55,58,63,75],[36,55,60,67,72],[38,54,60,66,69]][e].forEach((r,a)=>lt.str(r,t,5.4,a==4?.09:.045,{lp:a==4?2800:1100,vib:14}));let s=[[79,2.2],[78,3.4]];e%2&&s.forEach(([r,a])=>lt.str(r-(e>4?2:0),t+a,1.6,.05,{lp:2600})),n.t+=4.7},dawn(n){let t=n.t,e=n.i%4;[[43,50,59,66,74],[40,52,59,67,71],[36,48,60,64,74],[38,50,57,66,69]][e].forEach((s,r)=>lt.str(s,t+r*.12,6.6,.05,{lp:1500+r*300}));let i=[74,74,79,78,81,83,81,79];n.i%2==0?lh.forEach(([s],r)=>lt.piano(i[r],t+s*.34,.13,3)):[62,67,71,74].forEach((s,r)=>lt.piano(s,t+r*.8,.06,2.4)),n.t+=5.8}}});var Kt,Qn,l_,Ni,jf,nc,qt,Na=ai(()=>{Kt=(n,t=document)=>t.querySelector(n),Qn=(n,t,e,i)=>{let s=document.createElement(n);return t&&(s.className=t),e!=null&&(s.innerHTML=e),i&&i.append(s),s},l_=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ni=["Elias","Nora"],jf={0:"ELIAS",1:"NORA",o:"SUBAY",s:"ATE\u015E\xC7\u0130 TOMAS",c:"K\xDC\xC7\xDCK MIRA",l:"BAYAN HOLLIS",g:"BAY WREN",r:"CARPATHIA",n:""},nc=class{constructor(t){this.e=Qn("div","hud h"+t,'<div class="obj"></div><div class="mk"><i></i><b></b></div><div class="prompt"></div><div class="bars"><div class="bar cold"><i></i></div></div><div class="mini"></div><div class="flash"></div><div class="tag"></div>',Kt("#huds"));for(let e of["obj","prompt","mini","flash","tag","mk"])this[e]=Kt("."+e,this.e);this.cold=Kt(".cold",this.e)}setObj(t){this._o!==t&&(this._o=t,this.obj.innerHTML=t?`<span>${t}</span>`:"",this.obj.classList.remove("in"),this.obj.offsetWidth,this.obj.classList.add("in"))}setPrompt(t,e=0){let i=t+(e*100|0);this._p!==i&&(this._p=i,this.prompt.innerHTML=t?`${t}${e>0?`<em style="--p:${e*100}%"></em>`:""}`:"",this.prompt.classList.toggle("on",!!t))}},qt={huds:[],init(){Kt("#huds").innerHTML="",qt.huds=[new nc(0),new nc(1)]},layout(n){qt._l!==n&&(qt._l=n,document.body.dataset.lay=n)},say(n,t){let e=Kt("#sub");if(!t){e.classList.remove("on");return}e.innerHTML=`${jf[n]?`<b class="w${n}">${jf[n]}</b>`:""}<span>${t}</span>`,e.classList.toggle("narr",n==="n"),e.classList.add("on")},title(n,t){let e=Kt("#title");e.innerHTML=`<small>${t||""}</small><h2>${n}</h2><hr>`,e.classList.remove("go"),e.offsetWidth,e.classList.add("go")},fade(n,t=1,e="#000"){let i=Kt("#fade");i.style.background=e,i.style.transition=`opacity ${t}s`,i.style.opacity=n},bars(n){document.body.classList.toggle("cine",!!n)},toast(n){let t=Qn("div","",l_(n),Kt("#toast"));setTimeout(()=>t.remove(),4200)},clock(n){Kt("#clock").textContent=n||""},screen(n){document.querySelectorAll(".scr").forEach(t=>t.classList.toggle("on",t.id===n)),document.body.classList.toggle("menu",!!n)}}});var Sn,Qf,c_,ts,es,wr,Sr,tp,ic,uh,sc=ai(()=>{Na();Da();Sn={A:".-",C:"-.-.",D:"-..",E:".",G:"--.",L:".-..",M:"--",N:"-.",O:"---",Q:"--.-",S:"...",Y:"-.--",U:"..-",T:"-",R:".-."},Qf=(n,t=0)=>[...n].map((e,i)=>i<t?e=="."?"\u2022":"\u25AC":`<s>${e=="."?"\u2022":"\u25AC"}</s>`).join(" "),c_=n=>[...n].map(t=>t=="."?"\u2022":"\u25AC").join(" "),ts=(n,t,e=!0)=>{if(n.ctl!=="local")return null;let i=qt.huds[n.role].mini;return i.className="mini on"+(e?" low":""),i.innerHTML=t,i},es=n=>{if(n.ctl==="local"){let t=qt.huds[n.role].mini;t.className="mini",t.innerHTML=""}},wr=(n,t)=>n.mode==="split"&&t.role?"Enter":"E",Sr=(n,t)=>n.mode==="split"&&t.role?["\u25C0","\u25BC","\u25B6","\u25B2"]:["A","S","D","W"],tp=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),ic=class{constructor(t){this.on=t,this.t=0,this.down=!1}upd(t,e){let i=!!e.held;i&&!this.down&&(this.down=!0,this.t=0,this.on("dn")),this.down&&(this.t+=t),!i&&this.down&&(this.down=!1,this.on("up",this.t<.24?".":"-"))}},uh={send(n,t,e){let i=e.i||0,s=0,r=0,a=ts(t,`<h4></h4><div class="mors"></div><p>K\u0131sa bas <b>\u2022</b> &nbsp; uzun bas <b>\u25AC</b> &nbsp; (<kbd>${wr(n,t)}</kbd>)</p>`),o=e.word,l=p=>{!a||i>=o.length||(a.children[0].innerHTML=`${e.title||"Fenerle g\xF6nder"}: <b>${o[i]}</b>`,a.children[1].innerHTML=Qf(Sn[o[i]],s)+(p?" \u2715":""))};l();let c=1.2,u=0,h=p=>{n.act("lamp",t.role,p),e.snd&&(p?lt.morseOn():lt.morseOff())},f=new ic((p,m)=>{if(p==="dn"){h(1);return}h(0),!(r>0||i>=o.length)&&(Sn[o[i]][s]===m?(s++,l(),s>=Sn[o[i]].length&&(lt.play("ok"),n.act("sent",t.role,i),r=99,a&&(a.children[2].innerHTML=e.solo?"":"Kar\u015F\u0131daki okuyor\u2026"))):(s=0,lt.play("bad"),l(!0)))});return{name:"send",data:e,lock:!0,anim:e.anim||"lamp",update(p,m){if(n.W.sig>i&&(i=n.W.sig,s=0,r=.3,e.i=i,l(),a&&i<o.length&&(a.children[2].innerHTML=`K\u0131sa bas <b>\u2022</b> &nbsp; uzun bas <b>\u25AC</b> &nbsp; (<kbd>${wr(n,t)}</kbd>)`)),r<90&&(r-=p),t.ctl==="ai"){if(i>=o.length||r>0)return;if(c-=p,c<0){let y=Sn[o[i]];u%2===0?(h(1),c=y[u/2]=="."?.17:.52):(h(0),c=.26),u++,u>=y.length*2&&(u=0,n.act("sent",t.role,i),r=99,c=1)}}else f.upd(p,m)},end(){h(0),lt.morseOff(),es(t),t.mini===this&&(t.mini=null)}}},recv(n,t,e){let i=e.word,s=e.opts||["E","G","L","N","S","O"],r=0,a=0,o=-1,l=ts(t,`<h4>I\u015F\u0131\u011F\u0131 oku</h4><div class="lampdot"></div><div class="mors" style="color:var(--ink);font-size:30px"></div><div class="lt">${s.map(h=>`<span><b>${h}</b>${c_(Sn[h])}</span>`).join("")}</div><p><kbd>${Sr(n,t)[0]}</kbd><kbd>${Sr(n,t)[2]}</kbd> se\xE7 &nbsp; <kbd>${wr(n,t)}</kbd> onayla</p>`),c=l?[...l.querySelectorAll(".lt span")]:[],u=()=>c.forEach((h,f)=>h.classList.toggle("on",f===r));return u(),{name:"recv",data:e,lock:!0,update(h,f){let p=n.W.sig||0;if(l&&(l.children[1].classList.toggle("on",!!n.W.lamp),l.children[2].textContent=[...i].map((m,y)=>y<p?m:"\xB7").join(" ")),t.ctl==="ai"){n.W.sent>p-1&&n.W.sent===p&&(a+=h,a>1&&(a=0,n.act("got",t.role,i[p])));return}f.left&&(r=(r+s.length-1)%s.length,u(),lt.play("tick")),f.right&&(r=(r+1)%s.length,u(),lt.play("tick")),f.act&&(s[r]===i[p]&&n.W.sent===p?(lt.play("ok"),n.act("got",t.role,s[r])):lt.play("bad"))},end(){es(t),t.mini===this&&(t.mini=null)}}},dance(n,t,e){let i=["left","down","right","up"],s=Sr(n,t),r=7+t.role*13,a=()=>(r=r*16807%2147483647)/2147483647,o=[];for(let m=6;m<e.beats;m++)(m%3===0||m>27&&m%3===2&&a()<.45||m>60&&m%6===4)&&o.push({b:m,k:a()*4|0});let l=ts(t,'<h4>Vals</h4><div class="lane"><u></u></div><p></p>'),c=l?.querySelector(".lane"),u=0,h=0,f=0;o.forEach(m=>{c&&(m.e=Qn("i","",s[m.k],c))});let p=430;return{name:"dance",next(){let m=this.t||0,y=o.find(v=>!v.d&&v.b-m<.3);return y&&{k:y.k,dt:y.b-m}},data:e,lock:!0,update(m,y){let v=this.t=!n.manual&&lt.score?.name==="waltz"&&lt.ctx?lt.beatPos():this.f=(this.f||0)+m*1.6;for(let g of o)g.e&&(g.e.style.left=60+(g.b-v)*88+"px"),!g.d&&v>g.b+.42&&(g.d=1,f++,h=0,g.e?.classList.add("miss"),t.ctl==="ai"&&u++);if(t.ctl==="local"){for(let g=0;g<4;g++)if(y[i[g]]){let _=o.find(S=>!S.d&&Math.abs(S.b-v)<.42);_&&(_.d=1,f++,_.k===g?(u++,h++,_.e?.classList.add("hit"),lt.play("tick",{v:2})):(h=0,_.e?.classList.add("miss")))}}l&&(l.children[2].textContent=h>2?`Uyum i\xE7inde: ${h}`:"Halka gelince tu\u015Fa bas"),t.an=h,v>=e.beats+1&&!this.o&&(this.o=1,n.act("dance",t.role,u/o.length))},end(){es(t),t.mini===this&&(t.mini=null)}}},gauge(n,t,e){let i=.5,s=0,r=Math.random()*9,a=0,o=ts(t,`<h4>${e.title||"G\xFCc\xFC dengede tut"}</h4><div class="gau"><i></i></div><p><kbd>${Sr(n,t)[0]}</kbd><kbd>${Sr(n,t)[2]}</kbd> ibreyi ye\u015Filde tut</p>`);return{name:"gauge",data:e,lock:!0,anim:"crank",update(l,c){r+=l;let u=1+(n.W.msg||0)*.4,h=(Math.sin(r*.9)*.42+Math.sin(r*2.3+1)*.32+(Math.sin(r*.37)>.86?1.3:0))*u,f=t.ctl==="ai"?tp((.5-i)*7-s*2,-1,1)*1.6:Math.abs(c.mx)>.1?c.mx*1.75:0;s+=(h+f-s*1.8)*l*1.15,i+=s*l*.62,i<0&&(i=0,s=.1),i>1&&(i=1,s=-.1),o&&(o.querySelector(".gau i").style.left=i*100+"%"),a+=l,a>.1&&(a=0,n.act("power",t.role,+i.toFixed(2)))},end(){es(t),t.mini===this&&(t.mini=null)}}},key(n,t,e){let i=0,s=0,r=0,a=1,o=0,l=e.word,c=ts(t,'<h4></h4><div class="mors"></div><div class="pg"><i></i></div><p></p>'),u=v=>{c&&(c.children[0].innerHTML=`G\xF6nderiliyor: <b>${[...l].map((g,_)=>_===i?`<u>${g}</u>`:g).join("")}</b>`,c.children[1].innerHTML=i<l.length?Qf(Sn[l[i]],s)+(v?" \u2715":""):"",c.querySelector(".pg i").style.width=100*(i/l.length)+"%")};u();let h=()=>{let v=n.W.power??.5;return v>.3&&v<.7},f=v=>{n.act("lamp",t.role,v),v?lt.morseOn():lt.morseOff()},p=()=>{s++,s>=Sn[l[i]].length&&(i++,s=0,lt.play("tick"),i>=l.length&&!y.o&&(y.o=1,n.act("keyed",t.role,1))),u()},m=new ic((v,g)=>{if(v==="dn"){f(1);return}if(f(0),!(i>=l.length)){if(!h()){lt.play("spark",{v:.4});return}Sn[l[i]][s]===g?p():(s=0,n.act("miss",t.role),lt.play("bad"),u(!0))}}),y={name:"key",i:()=>i,data:e,lock:!0,anim:"key",update(v,g){if(c&&(c.children[3].innerHTML=h()?`K\u0131sa <b>\u2022</b> uzun <b>\u25AC</b> (<kbd>${wr(n,t)}</kbd>)`:'<b style="color:#ff8a5c">Sinyal zay\u0131f! G\xFC\xE7 ye\u015File d\xF6nene kadar bekle.</b>'),t.ctl==="ai"){if(i>=l.length)return;if(a-=v,a<0){let _=Sn[l[i]];if(o%2===0){if(!h()){a=.3;return}f(1),a=_[s]=="."?.13:.36}else f(0),a=.17,p();o++}}else m.upd(v,g);t.char.tap=n.W.lamp?1:0},end(){lt.morseOff(),es(t),t.mini===this&&(t.mini=null)}};return y},panel(n,t,e){let i=0,s=ts(t,`<h4>Acil devre panosu</h4><div class="sw">${e.sym.map(o=>`<span>${o}<small></small></span>`).join("")}</div><p>Ok y\xF6nleriyle se\xE7, <kbd>${wr(n,t)}</kbd> ile \xE7evir. Do\u011Fru dizilimi \xFCst kattaki \u015Femadan \xF6\u011Fren.</p>`,!1),r=s?[...s.querySelectorAll(".sw span")]:[],a=0;return{name:"panel",data:e,lock:!0,update(o,l){let c=n.W.sw||0;if(r.forEach((u,h)=>{u.classList.toggle("sel",h===i),u.classList.toggle("up",!!(c>>h&1)),u.lastChild.textContent=c>>h&1?"a\xE7\u0131k":"kapal\u0131"}),t.ctl==="ai"){if(a+=o,a>.9&&n.W.seen){a=0;let u=c^n.W.goal;if(u){for(let h=0;h<6;h++)if(u>>h&1){n.act("sw",t.role,h);break}}}return}l.left&&(i=(i+5)%6),l.right&&(i=(i+1)%6),(l.up||l.down)&&(i=(i+3)%6),l.act&&(lt.play("switch"),n.act("sw",t.role,i))},end(){es(t),t.mini===this&&(t.mini=null)}}},schema(n,t,e){let i=ts(t,`<h4>Gemi elektrik \u015Femas\u0131</h4><div class="sw">${e.sym.map(r=>`<span>${r}<small></small></span>`).join("")}</div><p>Bunu yaln\u0131z sen g\xF6r\xFCyorsun. Partnerine anlat! \xC7\u0131kmak i\xE7in <kbd>${wr(n,t)}</kbd></p>`,!1),s=0;return{name:"schema",data:e,lock:!0,update(r,a){let o=n.W.goal||0;i&&[...i.querySelectorAll(".sw span")].forEach((l,c)=>{l.classList.toggle("up",!!(o>>c&1)),l.lastChild.textContent=o>>c&1?"a\xE7\u0131k":"kapal\u0131"}),s+=r,this.w=n.W.seen?0:(this.w||0)+r,this.w>.5&&(this.w=0,n.act("seen",t.role)),t.ctl==="local"&&s>.4&&a.act&&this.end()},end(){es(t),t.mini===this&&(t.mini=null)}}},row(n,t,e){let i=0,s=0,r=0,a=9,o=Sr(n,t),l=ts(t,`<h4>K\xFCrek \xE7ek</h4><div class="mors" style="font-size:30px;color:var(--ink)"></div><div class="pg"><i></i></div><p>S\u0131rayla <kbd>${o[0]}</kbd><kbd>${o[2]}</kbd> bas, ritmi koru</p>`);return{name:"row",data:e,lock:!0,anim:"row",update(c,u){a+=c;let h=t.ctl==="ai"?a>1.05?r?"right":"left":null:u.left?"left":u.right?"right":null;if(h)if(h==="right"==!!r&&a>.45){let f=a>.65&&a<1.6?1:.55;r^=1,a=0,n.act("row",t.role,f),t.char.pull=1,lt.play("splash",{v:.25})}else t.ctl!=="ai"&&(a=Math.max(a,0));t.char.ph+=c*2.9,l&&(l.children[1].textContent=r?"\xB7  \u25B6":"\u25C0  \xB7",l.querySelector(".pg i").style.width=tp(n.W.rowp||0)*100+"%")},end(){es(t),t.mini===this&&(t.mini=null)}}}}});function ip(n){let t=[...navigator.getGamepads?.()||[]].filter(Boolean)[n],e=o=>ii(o)<.16?0:o,i=h_[n];if(!t)return null;let s=o=>!!t.buttons[o]?.pressed,r={mx:e(t.axes[0]||0),my:e(t.axes[1]||0),lx:e(t.axes[2]||0),ly:e(t.axes[3]||0),run:s(1)||t.buttons[7]?.value>.4,held:s(0)};for(let[o,l]of[["act",0],["skip",2],["up",12],["down",13],["left",14],["right",15],["pause",9],["swap",3]])r[o]=s(l)&&!i[o],i[o]=s(l);let a=(o,l)=>{r[o]=r[o]||l&&!i["s"+o],i["s"+o]=l};return a("left",r.mx<-.6),a("right",r.mx>.6),a("up",r.my<-.6),a("down",r.my>.6),r}function sp(n){let t=n?["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","ShiftRight","Comma","Period"]:["KeyW","KeyS","KeyA","KeyD","KeyE","ShiftLeft","KeyZ","KeyX"];return{mx:(Fn[t[3]]||0)-(Fn[t[2]]||0),my:(Fn[t[1]]||0)-(Fn[t[0]]||0),up:!!yn[t[0]],down:!!yn[t[1]],left:!!yn[t[2]],right:!!yn[t[3]],act:!!yn[t[4]]||n&&!!yn.NumpadEnter,held:!!Fn[t[4]]||n&&!!Fn.NumpadEnter,run:!!Fn[t[5]],lx:((Fn[t[7]]||0)-(Fn[t[6]]||0))*.8,ly:0,skip:!!yn.Space}}var en,xn,Ui,kn,sn,ii,u_,ti,ns,ei,ni,hh,rc,ac,ep,np,dn,Fn,yn,is,h_,oc,Er,lc,cc,d,d_,uc=ai(()=>{Zi();Ps();Ps();Pa();Da();Na();sc();en=L,{sin:xn,cos:Ui,min:kn,max:sn,abs:ii,PI:u_,hypot:ti}=Math,ns=(n,t=0,e=1)=>kn(e,sn(t,n)),ei=new en,ni=new en,hh=new en,rc=new $e,ac=new $e,ep=new en(0,1,0),np=[{msaa:0,ao:0,dof:0,px:.8,rf:.4,crowd:.4},{msaa:2,ao:1,dof:0,px:1,rf:.5,crowd:.7},{msaa:4,ao:1,dof:1,px:1,rf:.75,crowd:1},{msaa:4,ao:1,dof:1,px:1.5,rf:1,crowd:1}],dn={get(n,t){try{return JSON.parse(localStorage.getItem("sonsinyal."+n))??t}catch{return t}},set(n,t){try{localStorage.setItem("sonsinyal."+n,JSON.stringify(t))}catch{}}},Fn={},yn={},is={x:0,y:0};addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(n.repeat||(Fn[n.code]=1,yn[n.code]=1),["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(n.code)&&!document.body.classList.contains("menu")&&n.preventDefault())});addEventListener("keyup",n=>{Fn[n.code]=0});addEventListener("blur",()=>{for(let n in Fn)Fn[n]=0});addEventListener("mousemove",n=>{document.pointerLockElement&&(is.x+=n.movementX,is.y+=n.movementY)});h_=[{},{}];oc=(n,t)=>{if(!t)return n;let e={...n};for(let i in t)e[i]=typeof t[i]=="boolean"?n[i]||t[i]:ii(t[i])>ii(n[i]||0)?t[i]:n[i];return e},Er={mx:0,my:0,lx:0,ly:0},lc=class{constructor(t){this.role=t,this.pos=new en,this.vy=0,this.yaw=0,this.cy=0,this.cp=-.08,this.cd=2.6,this.cpos=new en,this.hold=null,this.sp=0,this.depth=0,this.cold=1,this.trail=[],this.stuck=0,this.net=null,this.cam=new Ye(58,1,.06,9e3),this.stepT=0,this.an=0,this.mini=null,this.follow=!0}},cc=class extends Error{},d={mode:"solo",active:0,host:!0,W:{},pl:[new lc(0),new lc(1)],lv:null,tok:0,tasks:[],T:0,paused:!1,dyn:[],npcs:[],props:[],q:np[2],opt:{br:1,ms:1},net:null,chars:[],async boot(){let n=Kt("#cv"),t=d.R=new gr({canvas:n,powerPreference:"high-performance",antialias:!1,stencil:!1});t.autoClear=!1,t.outputColorSpace=Ai,t.info.autoReset=!1,await Kl(),d.scene=new ps,d.root=new Ce,d.scene.add(d.root),d.sky=Zl(),d.scene.add(d.sky),d.sea=new Rs(1),d.scene.add(d.sea.mesh),d.flood=new Rs(1,{indoor:!0}),d.scene.add(d.flood.mesh),d.fx=new Yl(2200),d.scene.add(d.fx.mesh),d.scene.userData.noReflect=[d.fx.mesh],d.setQ(dn.get("q",2)),d.opt={...d.opt,...dn.get("opt",{})};for(let s of d.pl)s.char=await Is.make(s.role?"nora":"elias"),s.char.smile=.2,d.root.add(s.char.root);addEventListener("resize",()=>d.size()),d.size();let e=performance.now(),i=s=>{requestAnimationFrame(i);let r=kn(.05,(s-e)/1e3);e=s,d.manual||d.frame(r)};requestAnimationFrame(i)},setQ(n){d.q=np[n],dn.set("q",n),d.post=new yr(d.R,d.q),d.sea.o.res=d.q.rf,d.flood.o.res=d.q.rf,d.size()},size(){let n=kn(devicePixelRatio,2)*d.q.px;d.w=innerWidth*n|0,d.h=innerHeight*n|0,d.R.setPixelRatio(1),d.R.setSize(d.w,d.h,!1)},set(n,t){d.W[n]!==t&&(d.W[n]=t,d.net&&d.host&&((d.diff??={})[n]=t))},cue(n,...t){return d.net&&d.host&&(d.flushW(),d.net.send({t:"c",n,a:t})),d.doCue(n,t)},doCue(n,t){return(d_[n]||d.lv?.def.fx?.[n])?.(...t)},ckpt(n){d.set("cp",n),d.cue("ck",d.ch,n,d.carry)},act(n,t,e){if(d.net&&!d.host){d.net.send({t:"a",id:n,role:t,v:e});return}d.onAct(n,t,e)},onAct(n,t,e){d.waits?.[n]?.(e,t),d.lv?.def.act?.(n,t,e)},flushW(){d.diff&&(d.net?.send({t:"w",d:d.diff}),d.diff=null)},isAI(n){return d.pl[n].ctl==="ai"},holds(n){return d.pl.filter(t=>t.hold===n).length},holding(n,t){return d.pl[n].hold===t},both(n){return d.pl.every(n)},near(n,t,e=2){let i=d.lv.marks[t]||t;return ti(d.pl[n].pos.x-i[0],d.pl[n].pos.z-i[2])<e&&ii(d.pl[n].pos.y-i[1])<2.4},poll(n){let t=d.tok;return new Promise((e,i)=>d.tasks.push({k:t,f:n,ok:e,no:i}))},wait(n){let t=0;return d.poll(e=>(t+=e)>=n)},until(n){return d.poll(n)},async say(n,t,e){e=e||1.1+t.length*.058,d.skip=!1,d.cue("say",n,t,e);let i=0;await d.poll(s=>(i+=s)>=e||d.skip&&i>.25),d.skip=!1,d.cue("say",null)},async choice(n,t,e){d.cue("choice",n,t,e);let i=null;d.waits={...d.waits,choice:r=>i=r};let s=0;return await d.poll(r=>(s+=r,d.isAI(n)&&s>1.2&&d.mode!=="solo"&&(i??=0),i!=null)),d.cue("choice",null),i},async start(n,t=0){d.tok++,d.tasks.forEach(i=>i.no(new cc)),d.tasks=[],d.waits={},d.ch=n,dn.set("ch",sn(dn.get("ch",0),n)),n>1&&d.carry&&dn.set("carry",d.carry),d.W={},d.diff=null,d.set("cp",t),d.set("carry",d.carry||{}),d.peerReady=!1,n>1&&!t&&d.cue("ck",n,0,d.carry,1),d.net&&d.host&&d.net.send({t:"load",ch:n,cp:t,W:d.W,carry:d.carry});let e=d.tok;if(await d.load(n),e===d.tok&&!(d.net&&(d.set("go",0),await d.until(()=>d.peerReady||!d.net).catch(()=>{}),e!==d.tok)))try{await d.lv.def.script(d,t)}catch(i){if(!(i instanceof cc))throw i}},async load(n){qt.screen(null),qt.fade(1,.01),qt.say(null),qt.bars(0),d.cine=null,d.choosing=null,d.choiceKeys=null,d.spk=null,Kt("#choice").classList.remove("on"),d.objs=["",""],d.marks=[null,null],d.loading=!0;let t=d.CH[n],e=await Cs(t.pack);d.clear(),d.lv={...e,def:t,boxes:e.boxes.slice(),t:0,dynB:{}},d.root.add(e.group),e.group.traverse(i=>i.visible=!0);for(let i in e.sets)e.sets[i].position.set(0,0,0),e.sets[i].rotation.set(0,0,0);d.root.position.set(0,0,0),d.root.rotation.set(0,0,0),d.root.updateMatrixWorld(!0),Tt.uLayer.value.set(...t.layer||[1,.3,1],1),Tt.uAmb.value.set(...t.amb),Tt.uAmbUp.value.set(...t.ambUp||t.amb),Tt.uFog.value.set(...t.fog),Tt.uPow.value.set(1,1,1,1),Tt.uKeyC.value.set(0,0,0),Tt.uWet.value=-999,Tt.uWaterCaus.value=0,Tt.uEnvI.value=t.envI??1,d.expo=t.expo||1,d.sky.visible=d.sea.mesh.visible=!!t.sea,d.sky.u.uDawn.value=0,d.sea.u.uDawn.value=0,d.sea.u.uWake.value.set(0,0,0,0),d.sea.mesh.position.y=0,d.flood.mesh.visible=!1,d.flood.u.uChaos.value=0,d.shk=0,d.tilt=[0,0,0],d.pow=1;for(let i of d.pl){i.hold=null,i.mini&&i.mini.end(),i.mini=null,i.anim=null,i.sp=0,i.vy=0,i.trail=[],i.follow=!0,i.cold=1,i.lock=!1,i.scale=1,i.auto=null,i.ikf=null,i.nophys=!1,i.fixY=null,i.hidden=!1,i.slow=1,i.soak=0,i.dist=0,i.lookAt=null,i.animHold=!1,i.depth=0,i.autoRun=!1;let s=i.char;s.ik={},s.belt&&(s.belt.removeFromParent(),s.belt=null),s.smile=.2,s.shiver=0,s.look=null,s.lead=i.role===0,s.root.visible=!0,s.u.uSoak.value=0,s.u.uPale.value=0,s.eyesClosed=0}lt.stopLoops();for(let i in t.loops||{})lt.loop(i,t.loops[i]);await t.setup?.(d,d.lv),t.env&&$l(d.R,d.scene,e,new en(...t.env)),d.loading=!1,d.net&&!d.host&&d.net.send({t:"rdy"})},clear(){d.lv&&d.root.remove(d.lv.group);for(let n of d.props)n.removeFromParent();d.props=[];for(let n of d.npcs)n.char.root.removeFromParent();d.npcs=[],d.dyn=[],d.speak={};for(let n of qt.huds)n.mini.classList.remove("on"),n.mini.innerHTML="",n.setObj("");qt.clock("")},prop(n,t=!0){return(t?d.root:d.scene).add(n),d.props.push(n),n},async npc(n,t,e,i=0,s={}){let r=await Is.make(t,s);r.root.position.set(...e),r.root.rotation.y=i,d.root.add(r.root);let a={name:n,char:r,pos:new en(...e),yaw:i,anim:s.anim||"idle",path:null,speed:0,...s};return d.npcs.push(a),s.speak&&(d.speak[s.speak]=a),a},floor(n,t,e){let i=-99;for(let s of d.lv.boxes)n>s[0]&&n<s[3]&&e>s[2]&&e<s[5]&&s[4]<=t+.46&&s[4]>i&&(i=s[4]);for(let s of d.lv.ramps)if(n>=s[0]&&n<=s[2]&&e>=s[1]&&e<=s[3]){let r=s[6]?(-e- -s[3])/(s[3]-s[1]):(n-s[0])/(s[2]-s[0]),a=s[4]+(s[5]-s[4])*r;a<=t+.55&&a>i&&(i=a)}return i},push(n,t,e,i){let s=[];for(let r of[d.lv.boxes,Object.values(d.lv.dynB)])for(let a of r)a&&a[4]>e+.44&&a[1]<i&&n.x>a[0]-t&&n.x<a[3]+t&&n.z>a[2]-t&&n.z<a[5]+t&&s.push(a);for(let r of s){let a=ns(n.x,r[0],r[3]),o=ns(n.z,r[2],r[5]),l=n.x-a,c=n.z-o,u=ti(l,c);if(u>1e-5)u<t&&(n.x=a+l/u*t,n.z=o+c/u*t);else{let h=[n.x-r[0],r[3]-n.x,n.z-r[2],r[5]-n.z],f=kn(...h);f===h[0]?n.x=r[0]-t:f===h[1]?n.x=r[3]+t:f===h[2]?n.z=r[2]-t:n.z=r[5]+t}}},ray(n,t,e){let i=e;for(let s of[d.lv.boxes,Object.values(d.lv.dynB)])for(let r of s){if(!r)continue;let a=0,o=i;for(let l=0;l<3;l++){let c=n.getComponent(l),u=t.getComponent(l),h=r[l]-.1,f=r[l+3]+.1;if(ii(u)<1e-6){if(c<h||c>f){a=1e9;break}}else{let p=(h-c)/u,m=(f-c)/u;p>m&&([p,m]=[m,p]),a=sn(a,p),o=kn(o,m)}}a<=o&&a<i&&a>0&&(i=a)}return i},waterAt(n){return!d.flood.mesh.visible&&!d.lv.def.sea?-99:(d.flood.mesh.visible?d.flood.mesh:d.sea.mesh).position.y-d.root.localToWorld(hh.copy(n)).y},inter(n){let t=d.lv.def.inter;if(!t)return null;let e=null,i=1e9;for(let s of t){if(s.who!=null&&s.who!==n.role)continue;let r=typeof s.p=="function"?s.p():d.lv.marks[s.p]||s.p;if(!r)continue;let a=ti(n.pos.x-r[0],n.pos.z-r[2]);a>(s.r||1.5)||ii(n.pos.y+1-r[1])>(s.h||1.9)||a>i||s.on&&!s.on(d,n)||s.t==="hold"&&!s.multi&&d.pl[1-n.role].hold===s.id||(e=s,i=a)}return e},update(n){let t=d.lv.def,e=!!d.cine||d.loading;for(let i of d.pl){let s=i.char,r=i.inp||Er;if((e||i.lock||d.choosing===i.role)&&(r=Er),i.I=r,s.anim="idle",s.tap=0,i.ctl==="net"){let l=i.net;if(l){let c=1-Math.exp(-12*n);i.pos.distanceTo(l.p)>4?i.pos.copy(l.p):i.pos.lerp(l.p,c),i.yaw+=Ls(i.yaw,l.y)*c,i.sp=ee(i.sp,l.s,12,n),i.hold=l.h,i.an=l.an,i.cy=l.cy}}else{i.mini&&t.minis!==0&&i.mini.update(n,d.choosing===i.role?Er:i.inp||Er);let l=!i.mini&&!e&&!i.lock?d.inter(i):null;i.it=l;let c=i.ctl==="local";if(i.hold){let u=t.inter?.find(f=>f.id===i.hold);(!(u&&(!u.on||u.on(d,i)))||c&&!r.held&&!(d.mode==="solo"&&d.active!==i.role)||e)&&(i.hold=null)}if(c&&l&&r.act&&(l.t==="hold"?i.hold=l.id:d.act(l.id,i.role),l.t!=="hold"&&l.anim&&(i.anim=l.anim,i.animT=.8)),i.hold){let u=t.inter.find(m=>m.id===i.hold),h=typeof u.p=="function"?u.p():d.lv.marks[u.p]||u.p,f=u.st||[h[0],h[2]];i.pos.x=ee(i.pos.x,f[0],10,n),i.pos.z=ee(i.pos.z,f[1],10,n);let p=u.face||[h[0]-i.pos.x,h[2]-i.pos.z];ti(...p)>.05&&(i.yaw+=Ls(i.yaw,Math.atan2(-p[0],-p[1]))*(1-Math.exp(-10*n))),i.sp=0}else if(!i.mini?.lock){let u=0,h=0,f=r.run;if(i.ctl==="ai")[u,h,f]=e||i.lock?[0,0,0]:d.ai(i,n);else{let x=ti(r.mx,r.my);if(x>.05){let w=kn(1,x)/x,I=i.cy;u=(r.mx*Ui(I)+r.my*xn(I))*w,h=(-r.mx*xn(I)+r.my*Ui(I))*w}}let p=i.depth,m=(t.speed||1)*(p>1.2?1.35:p>.35?(f?2.1:1.25)-p*.3:f?4.3:1.75)*(i.slow||1),y=ti(u,h),v=y*m;i.vx=ee(i.vx||0,u*m,v?9:12,n),i.vz=ee(i.vz||0,h*m,v?9:12,n);let g=i.vx,_=i.vz;if(t.slide){let x=t.slide(d,i);g+=x[0],_+=x[1]}if(i.pos.x+=g*n,i.pos.z+=_*n,y>.08){let x=Math.atan2(-u,-h);i.yaw+=Ls(i.yaw,x)*(1-Math.exp(-11*n))}i.sp=ti(i.vx,i.vz);let S=d.pl[1-i.role],T=i.pos.x-S.pos.x,A=i.pos.z-S.pos.z,b=ti(T,A);b<.5&&b>.001&&ii(i.pos.y-S.pos.y)<1&&!d.cine&&!t.nopush&&(i.pos.x+=T/b*(.5-b)*.5,i.pos.z+=A/b*(.5-b)*.5)}if(!t.nophys&&!i.nophys){d.push(i.pos,.3,i.pos.y,i.pos.y+1.55);let u=d.floor(i.pos.x,i.pos.y,i.pos.z);i.vy-=14*n;let h=i.pos.y+i.vy*n;(h<=u||i.vy<=0&&i.pos.y-u<.32&&i.pos.y>=u-.6)&&(h=ee(i.pos.y,u,22,n),ii(h-u)<.004&&(h=u),i.vy=0),i.pos.y=sn(h,-60)}if(c){let u=d.opt.ms;i.role===d.mouseRole&&(i.cy-=is.x*.0022*u,i.cp-=is.y*.0019*u),i.cy-=(r.lx||0)*2.6*n*u,i.cp-=(r.ly||0)*1.7*n*u,i.role!==d.mouseRole&&!r.lx&&i.sp>.4&&!i.hold&&(i.cy+=Ls(i.cy,i.yaw)*(1-Math.exp(-1.1*n))*sn(0,1-ii(Ls(i.cy,i.yaw))/3)),i.cp=ns(i.cp,-1,.75)}if(i.ctl==="local"&&!e){let u=i.trail[i.trail.length-1];(!u||u.distanceTo(i.pos)>.45)&&(i.trail.push(i.pos.clone()),i.trail.length>240&&i.trail.shift())}}i.depth=d.waterAt(i.pos),t.fixY&&i.fixY!=null&&(i.pos.y=i.fixY);let a=i.hold&&t.inter?.find(l=>l.id===i.hold);i.animT=sn(0,(i.animT||0)-n),s.speed=i.sp;let o=i.sp>2.6?2.35:3.75;if(s.ph+=n*i.sp*o/s.S,s.ik={},i.depth>1.22*s.S&&!i.anim?(s.anim="swim",i.pos.y+=(i.depth-1.22*s.S)*kn(1,n*6)*(t.nophys?0:1),i.vy=0):i.depth>.42&&!i.anim&&!a&&(s.anim="wade"),a&&(s.anim=a.anim||"crank",s.anim==="crank"&&(s.ph+=n*5),a.ik)){let l=a.ik(d,s.ph,i);l&&(s.ik.R=d.root.localToWorld(new en(...l[0])),s.ik.L=d.root.localToWorld(new en(...l[1])))}if(i.ikf&&i.ikf(s),i.anim&&(i.animT>0||i.animHold)?s.anim=i.anim:i.animHold||(i.anim=i.animT>0?i.anim:null),i.mini?.anim&&(s.anim=i.mini.anim),s.anim==="wade"&&i.sp>.4&&Math.random()<n*2.2){let l=d.root.localToWorld(ei.copy(i.pos));d.flood.ripple(l.x,l.z,.6)}if(i.stepT+=i.sp*n,i.stepT>(i.sp>2.6?1.15:.78)&&i.sp>.3){i.stepT=0;let l=i.pos.distanceTo(d.pl[d.active].pos);l<14&&lt.play("step",{v:ns(1-l/14)*(i.sp>2.6?1:.6),m:t.mat,wet:i.depth>.03}),i.depth>.03&&d.splash(i.pos,3,.5)}if(rc.setFromAxisAngle(ep,i.yaw),d.root.getWorldQuaternion(ac),s.root.quaternion.copy(ac.invert().multiply(rc)),s.root.position.copy(i.pos),!s.lookO){let l=d.pl[1-i.role].char,c=l.root.position.distanceTo(i.pos);s.look=i.lookAt||(c<4.5&&!d.spk&&!(i.sp>2)?l.world("head",s._l??=new en):d.spk&&d.spk!==s?d.spk.world("head",s._l??=new en):null)}if(s.u.uSoak.value=ee(s.u.uSoak.value,i.soak||(i.depth>.9?.8:s.u.uSoak.value*.999),.8,n),t.breath!==!1&&t.cold&&Math.random()<n*.35){s.world("head",ei);let l=ni.set(-xn(i.yaw),0,-Ui(i.yaw));ei.addScaledVector(l,.13),ei.y+=.05;for(let c=0;c<4;c++)d.fx.emit(ei,ni.clone().multiplyScalar(.35+c*.05).add(hh.set(0,.08,0)),1.5+c*.2,[.9,.95,1],.13,.035,.24,.03,1.4)}}for(let i of d.npcs){let s=i.char;if(i.path&&i.path.length){let r=i.path[0],a=r[0]-i.pos.x,o=r[2]-i.pos.z,l=ti(a,o),c=i.vel||1.3;l<.25?(i.path.shift(),i.path.length||(i.path=null,i.arrive?.(i))):(i.pos.x+=a/l*c*n,i.pos.z+=o/l*c*n,i.pos.y+=(r[1]-i.pos.y)*kn(1,c*n/l),i.yaw+=Ls(i.yaw,Math.atan2(-a,-o))*(1-Math.exp(-7*n))),i.speed=ee(i.speed,c,6,n)}else i.speed=ee(i.speed,0,8,n);s.speed=i.speed,s.ph+=n*i.speed*(i.speed>2.6?2.35:3.75)/(s.S*(s.root.scale.x||1)),s.anim=i.speed>.15&&i.anim!=="swim"&&i.anim!=="wade"?i.anim==="scared"?"scared":"idle":i.anim,i.free||(rc.setFromAxisAngle(ep,i.yaw),d.root.getWorldQuaternion(ac),s.root.quaternion.copy(ac.invert().multiply(rc)),s.root.position.copy(i.pos)),i.upd?.(i,n)}},ai(n,t){let e=d.pl[1-n.role],i=n.pos.distanceTo(e.pos);if(n.auto?.length){let u=n.auto[0],h=u[0]-n.pos.x,f=u[2]-n.pos.z,p=ti(h,f);return p<.4?(n.auto.shift(),[0,0,0]):[h/p,f/p,!!n.autoRun]}if(!n.follow||d.lv.def.nofollow)return[0,0,0];let s=e.trail,r=null;if(i>1.9||n._mv){n._mv=i>1.45;let u=-1,h=1e9;for(let f=0;f<s.length;f++){let p=s[f].distanceTo(n.pos);p<h&&(h=p,u=f)}u>=0&&h<9?(r=s[kn(s.length-1,u+2)],u>=s.length-3&&(r=e.pos)):r=e.pos}if(!r)return n.stuck=0,[0,0,0];let a=r.x-n.pos.x,o=r.z-n.pos.z,l=ti(a,o)||1,c=n._lp?n._lp.distanceTo(n.pos)/sn(t,.001):9;if((n._lp??=new en).copy(n.pos),n.stuck=c<.35?n.stuck+t:sn(0,n.stuck-t*2),(n.stuck>1.6||i>26)&&s.length){let u=s[sn(0,s.length-6)];n.pos.copy(u),n.stuck=0,n.vy=0}return[a/l,o/l,i>4.2||e.sp>3&&i>2.2]},splash(n,t=8,e=1){let i=d.root.localToWorld(ei.copy(n)).clone();i.y=(d.flood.mesh.visible?d.flood.mesh:d.sea.mesh).position.y+.03;for(let s=0;s<t;s++){let r=Math.random()*6.28,a=(.5+Math.random())*e;d.fx.emit(i,ni.set(Ui(r)*a*.7,1.6*a,xn(r)*a*.7),.6,[.55,.68,.74],.4,.02,.1*e,-7,.4)}},sparks(n,t=16){let e=d.root.localToWorld(ei.set(...n)).clone();for(let i=0;i<t;i++)d.fx.emit(e,ni.set((Math.random()-.5)*4,Math.random()*3.2,(Math.random()-.5)*4),.35+Math.random()*.5,[9,5,1.6],-1,.012,.004,-9,.3)},steam(n,t,e=1,i=.32){let s=d.root.localToWorld(ei.set(...n)).clone();for(let r=0;r<e;r++)d.fx.emit(s,ni.set(t[0]+(Math.random()-.5)*.7,t[1]+(Math.random()-.5)*.7,t[2]+(Math.random()-.5)*.7),1.5+Math.random(),[.9,.92,.95],i,.1,1,.5,1.1)},shakeN(){return d.shk>0?d.shk*d.shk:0},camera(n,t){let e=d.lv.def,i=n.cam,s=(n.char.anim==="swim"?.55:n.char.anim==="sit"||n.char.anim==="row"||n.char.anim==="raft"?1.05:1.52)*n.char.S,r=n.dist||e.dist||2.5,a=ei.set(n.pos.x,n.pos.y+s,n.pos.z);n.char.anim==="swim"&&(a.y=n.pos.y+1.35);let o=n.cy,l=n.cp,c=ni.set(Ui(o),0,-xn(o)),u=.42,h=d.ray(a,c,u+.1);a.addScaledVector(c,kn(u,sn(0,h-.12)));let f=hh.set(xn(o)*Ui(l),-xn(l),Ui(o)*Ui(l)),p=d.ray(a,f,r);p=sn(.35,p-.06),n.cd=p<n.cd?ee(n.cd,p,26,t):ee(n.cd,p,4,t);let m=a.clone().addScaledVector(f,n.cd);e.ceil&&(m.y=kn(m.y,typeof e.ceil=="function"?e.ceil(n.pos):e.ceil)),m.y=sn(m.y,n.pos.y+.18);let y=d.root.localToWorld(m),v=d.root.localToWorld(a.clone().addScaledVector(f,-4));d.waterY!=null&&(y.y=sn(y.y,d.waterY+.14)),n.cpos.copy(y),i.position.copy(y),i.up.set(0,1,0),i.lookAt(v);let g=d.shakeN();if(g){let _=d.T*31;i.rotation.x+=xn(_*1.3)*.022*g,i.rotation.y+=xn(_*1.7+2)*.018*g,i.rotation.z+=xn(_*1.1+4)*.02*g}i.fov=ee(i.fov,(n.sp>3?66:59)+(e.fov||0),4,t),n.char.root.visible=n.cd>.55},cineCam(n,t){let e=d.cine;e.t+=t;let i=ns(e.t/e.d);i=e.lin?i:i*i*(3-2*i);let s=(u,h)=>ei.set(...u).lerp(ni.set(...h||u),i).clone(),r=e.follow!=null,a=e.p?s(e.p,e.p2):new en,o=r?d.actor(e.follow)?.world(e.bone||"head")||new en:e.t0?s(e.t0,e.t2):new en;if(e.orb){let u=(e.a0||0)+e.t*(e.sp||.2);a.set(e.orb[0]+xn(u)*e.r,e.orb[1]+(e.hgt||1),e.orb[2]+Ui(u)*e.r),o.set(...e.orb),e.w||(d.root.localToWorld(a),d.root.localToWorld(o))}else e.off&&e.follow!=null?a.copy(d.actor(e.follow).world("chest")).add(s(e.off,e.off2)):!e.w&&!e.orb&&d.root.localToWorld(a);!r&&!e.w&&!e.orb&&d.root.localToWorld(o),n.position.copy(a),n.up.set(0,1,0),n.lookAt(o);let l=d.T;n.rotation.x+=xn(l*.7)*.0025,n.rotation.y+=xn(l*.53+1)*.003;let c=d.shakeN();c&&(n.rotation.x+=xn(l*41)*.015*c,n.rotation.z+=xn(l*37+4)*.014*c),n.fov=e.f?e.f+((e.f2||e.f)-e.f)*i:45,e.fd=a.distanceTo(o)},actor(n){return typeof n=="number"?d.pl[n].char:d.speak[n]?.char||d.npcs.find(t=>t.name===n)?.char},lights(n,t){let e=d.lv.def,i=[],s=Tt.uPow.value;for(let u of d.lv.lamps){let h=u.g===2?s.y:u.g===3?s.z:s.x;if(h<.01)continue;let f=d.root.localToWorld(new en(...u.p));i.push({p:f,c:u.c,w:u.w*h*(e.lampK||1)*(u.g===2&&e.emberK||1),d:u.d,s:u.r||.07,q:f.distanceTo(t)-u.d*0})}for(let u of d.dyn)if(u.w>0){let h=u.world?u.p:d.root.localToWorld(u.p.clone());i.push({p:h,c:u.c,w:u.w,d:u.d,s:u.s||.05,dy:u.nd?0:1,q:h.distanceTo(t)-(u.pri||2)})}i.sort((u,h)=>u.q-h.q);let r=Dn,a=i[r]?.q??1e9;for(let u=0;u<r;u++){let h=i[u];Tt.uLDy.value[u]=h?.dy||0;let f=Tt.uLP.value[u],p=Tt.uLC.value[u];if(!h||h.q>70){p.w=0,p.x=p.y=p.z=0,f.set(0,-999,0,0);continue}let m=ns((a-h.q)/sn(1,a*.25))*h.w/(4*u_);f.set(h.p.x,h.p.y,h.p.z,h.d),p.set(h.c[0]*m,h.c[1]*m,h.c[2]*m,h.s)}let o=[];for(let u of d.pl)u.char.root.visible&&u.char.capsules(o,!0);let l=d.npcs.filter(u=>u.char.root.visible).sort((u,h)=>u.char.root.position.distanceToSquared(t)-h.char.root.position.distanceToSquared(t));for(let u of l){if(o.length>=Hn)break;u.char.capsules(o,!1)}let c=kn(Hn,o.length);for(let u=0;u<c;u++){let h=o[u];Tt.uCA.value[u].set(h[0].x,h[0].y,h[0].z,h[2]),Tt.uCB.value[u].set(h[1].x,h[1].y,h[1].z,0)}Tt.uCN.value=c},frame(n){if(!d.lv||d.loading){d.idle?.(n);for(let i in yn)yn[i]=0;is.x=is.y=0;return}let t=d.menu,e=[ip(0),ip(1)];if(t)d.T+=n,d.lv.t+=n,d.lv.def.idle?.(d,n),d.npcs.forEach(i=>i.upd?.(i,n));else if((yn.Escape||e[0]?.pause||e[1]?.pause)&&!d.over&&d.pause(!d.paused),!d.paused||d.net){let i=sp(0),s=sp(1);for(let r of d.pl)r.inp=null;if(d.mode==="split")d.pl[0].inp=oc(i,e[1]?e[0]:null),d.pl[1].inp=oc(s,e[1]||e[0]),d.mouseRole=0;else{let r=d.pl[d.active];r.inp=oc(oc(i,s),e[0]),d.mouseRole=d.active,d.mode==="solo"&&(yn.Tab||e[0]?.swap)&&!d.cine&&d.choosing==null&&!d.noSwap()&&d.swap()}if(d.paused)for(let r of d.pl)r.inp=Er;d.pl.some(r=>r.inp?.skip)&&(d.net&&!d.host?d.net.send({t:"skip"}):d.skip=!0),d.choiceKeys?.(),d.step(n)}Tt.uTime.value=d.T,d.render(n);for(let i in yn)yn[i]=0;is.x=is.y=0},noSwap(){let n=d.lv.def.noswap;return typeof n=="function"?n(d):n},swap(){let n=d.pl[d.active],t=d.pl[1-d.active];n.ctl="ai",t.ctl="local",t.hold=null,t.trail=[],n.trail=[],d.active=1-d.active,t.cy=t.yaw;for(let e of[n,t])if(e.mini){let i=e.mini.data,s=e.mini.name;e.mini.end(),e.mini=uh[s](d,e,i)}qt.toast(`\u015Eimdi ${Ni[d.active]} sensin`)},step(n){if(d.T+=n,d.lv.t+=n,d.host){for(let e of d.tasks.slice()){if(e.k!==d.tok)continue;let i;try{i=e.f(n)}catch(s){console.error(s),i=!1}i&&(d.tasks.splice(d.tasks.indexOf(e),1),e.ok(i))}d.lv.def.host?.(d,n)}d.lv.def.update?.(d,n),d.shk=sn(0,d.shk-n*.55);let t=d.tilt;if(d.root.rotation.set(t[0],0,t[1]),d.root.position.y=t[2],d.root.updateMatrixWorld(!0),d.update(n),d.waterY=d.flood.mesh.visible?d.flood.mesh.position.y:null,d.flood.mesh.visible&&(Tt.uWet.value=d.flood.mesh.position.y,Tt.uWaterCaus.value=d.lv.def.caus??.5),d.fx.flush(),d.net&&(d.nt=(d.nt||0)+n,d.nt>.055)){d.nt=0;let e=d.pl[d.active],i=s=>+s.toFixed(3);d.net.send({t:"s",p:[i(e.pos.x),i(e.pos.y),i(e.pos.z)],y:i(e.yaw),s:i(e.sp),h:e.hold,an:e.an,cy:i(e.cy)}),d.host&&d.flushW()}},render(n){d.R.info.reset();let e=d.mode==="split"&&!d.cine&&!d.menu&&!d.lv.def.single,i=d.cine||d.menu;qt.layout(e?"split":i?d.cine?.hud?d.mode==="split"?"duo":"one"+d.active:"cine":"one"+d.active);let s=[];d.sea.mesh.visible&&s.push(d.sea),d.flood.mesh.visible&&s.push(d.flood);let r=d.post.fin.uniforms;r.uE.value=d.expo*d.opt.br,r.uV.value=.5;let a=d.pl[d.active].cam,o=[...d.pl.map(h=>h.char),...d.npcs.map(h=>h.char)],l=(h,f,p,m,y)=>{h.aspect=f/p,f<p&&(h.fov=kn(84,h.fov*1+14)),h.updateProjectionMatrix(),h.updateMatrixWorld();let v=y?d.root.localToWorld(y.pos.clone()).setY(d.root.localToWorld(y.pos.clone()).y+1.4):d.cine?.follow!=null?d.actor(d.cine.follow)?.world("head")||h.position:h.position.clone().lerp(h.getWorldDirection(new en).multiplyScalar(4).add(h.position),.8);d.lights(h,v),r.uDmg.value=y?1-y.cold:0,r.uUnder.value=0,d.post.dofA=d.cine?.dof||0,d.post.dofF=d.cine?.fd||4,d.post.render(d.scene,h,f,p,m,s)};if(!i)for(let h of d.pl)h.ctl==="local"&&d.camera(h,n);d.cine&&d.pl.forEach(h=>h.char.root.visible=!h.hidden);let c=d.cine?d.cine.fill??(d.cine.follow!=null||d.cine.dof?.05:.02):.01,u=(d.lv.def.fillK||1)*c/d.expo;for(let h of o)h.u.uFill.value.set(u,u*.86,u*.7);for(let h of o)h.update(d.paused&&!d.net?0:n,d.cine||!e?i?d.ccam?.position:a.position:null);if(i){let h=d.ccam??=new Ye(45,1,.06,9e3);d.menu?d.lv.def.menuCam?.(d,h,n):d.cineCam(h,d.paused?0:n),l(h,d.w,d.h,[0,0,d.w,d.h],null)}else if(e){let h=d.w>>1;for(let f of d.pl){for(let p of d.pl)p.char.root.visible=!p.hidden&&(p!==f||f.cd>.55);l(f.cam,h,d.h,[f.role?d.w-h:0,0,h,d.h],f)}}else{let h=d.pl[d.active];for(let f of d.pl)f!==h&&(f.char.root.visible=!f.hidden);l(h.cam,d.w,d.h,[0,0,d.w,d.h],h)}d.menu||d.hud(e),d.lv.def.post?.(d,n)},hud(n){let t=d.lv.def;for(let e of d.pl){let i=qt.huds[e.role];if(e.ctl!=="local")continue;let s=e.hold?t.inter?.find(c=>c.id===e.hold):e.it,r=d.mode==="split"&&e.role?"Enter":"E",a="";if(s&&!d.cine&&!e.mini){let c=typeof s.txt=="function"?s.txt(d,e):s.txt;a=c?`<kbd>${r}</kbd>${c}${s.t==="hold"&&!e.hold?" (bas\u0131l\u0131 tut)":""}`:""}i.setPrompt(a,e.hold&&s?.prog?s.prog(d):0);let o=d.objs?.[e.role];i.setObj(o||""),i.cold.classList.toggle("on",e.cold<.98),i.cold.firstChild.style.width=e.cold*100+"%",i.tag.textContent=d.mode==="solo"?Ni[e.role]+"  \xB7  Tab ile de\u011Fi\u015Ftir":Ni[e.role];let l=d.marks?.[e.role];if(l&&!d.cine&&!e.mini){let c=typeof l=="string"?d.lv.marks[l]:l,u=d.root.localToWorld(ei.set(c[0],c[1]+(c[3]===void 0||typeof l=="string"?1.2:0),c[2])),h=u.distanceTo(e.cpos);ni.copy(u).project(e.cam);let f=n?innerWidth/2:innerWidth,p=innerHeight,m=ni.x,y=ni.y;if(ni.z>1){m=-m,y=-.8;let v=sn(ii(m),ii(y));m/=v,y/=v}m=ns(m,-.93,.93),y=ns(y,-.8,.84),i.mk.style.transform=`translate(${(m*.5+.5)*f}px,${(-y*.5+.5)*p}px)`,i.mk.style.opacity=h>2.2?.95:0,i.mk.lastChild.textContent=(h|0)+" m"}else i.mk.style.opacity=0}},pause(n){d.over||(d.paused=n,qt.screen(n?"s-pause":null),n?document.exitPointerLock?.():d.lockMouse())},lockMouse(){!d.menu&&!d.paused&&Kt("#cv").requestPointerLock?.()?.catch?.(()=>{})},async fail(n){if(d.failing)return;d.failing=!0;let t=d.tok;qt.fade,d.cue("fail",n);let e=d.W.cp||0,i=d.ch;await new Promise(s=>setTimeout(s,d.fast?50:3600)),d.failing=!1,t===d.tok&&d.start(i,e)},obj(n,t=n,e=null,i=e){d.cue("obj",n,t,e,i)},cam(n){d.cue("cam",n)},async shot(n,t=n?.d){d.cue("cam",n),await d.wait(t)},setRoles(n,t){d.mode=n,d.net=n==="net"?d.net:null,d.pl.forEach((e,i)=>e.ctl=n==="split"?"local":n==="net"?i===d.active?"local":"net":i===d.active?"local":"ai")}},d_={ck(n,t,e,i){if(d.carry=e||d.carry,dn.set("save",{ch:n,cp:t,carry:e,mode:d.mode,role:d.active}),!i){let s=Kt("#ck");s.classList.remove("go2"),s.offsetWidth,s.classList.add("go2")}},say(n,t,e){if(d.pl.forEach(s=>s.char.talk=0),d.npcs.forEach(s=>s.char.talk=0),d.spk=null,qt.say(n,t),n==null)return;let i=d.actor(n);i&&(i.talk=1,d.spk=i)},obj(n,t,e,i){d.objs=[n,t],d.marks=[e,i],(n||t)&&lt.play("tick")},cam(n){if(n){d.cine={t:0,d:4,...n},qt.bars(!n.hud);for(let t of d.pl)t.mini&&t.mini.cineEnd&&t.mini.end()}else{d.cine=null,qt.bars(0);for(let t of d.pl)t.cd=1.2}},sfx(n,t){lt.play(n,t)},music(n){lt.music(n)},loop(n,t){lt.loop(n,t)},fade(n,t,e){qt.fade(n,t,e)},title(n,t){qt.title(n,t)},shake(n){d.shk=sn(d.shk,n)},clock(n){qt.clock(n)},tp(n,t,e,i,s){let r=d.pl[n];r.pos.set(t,e,i),r.vy=0,r.vx=r.vz=0,r.trail=[],s!=null&&(r.yaw=s,r.cy=s,r.cp=-.1),r.net&&r.net.p.copy(r.pos)},anim(n,t,e=!0){let i=d.pl[n];i.anim=t,i.animHold=!!t&&e,i.animT=t?1:0},lock(n,t){d.pl[n].lock=t},smile(n,t){d.pl[n].char.smile=t},face(n,t){d.pl[n].yaw=t},soak(n,t){d.pl[n].soak=t},mini(n,t,e){let i=d.pl[n];i.mini?.end(),i.mini=null,t&&i.ctl!=="net"&&(i.mini=uh[t](d,i,e||{}))},nanim(n,t){let e=d.npcs.find(i=>i.name===n);e&&(e.anim=t)},npath(n,t,e){let i=d.npcs.find(s=>s.name===n);i&&(i.path=t.map(s=>[...s]),e&&(i.vel=e))},ntp(n,t,e){let i=d.npcs.find(s=>s.name===n);i&&(i.pos.set(...t),e!=null&&(i.yaw=e),i.path=null)},toast(n){qt.toast(n)},choice(n,t,e){let i=Kt("#choice");if(n==null){i.classList.remove("on"),d.choosing=null,d.choiceKeys=null,!d.paused&&d.mlock&&d.lockMouse();return}d.choosing=n;let s=d.pl[n].ctl==="local"||d.mode==="solo";if(i.className="on w"+n,i.innerHTML=`<p>${Ni[n]}: ${t}</p>`+(s?"":"<p>Karar veriyor\u2026</p>"),!s)return;let r=0,a=e.map((c,u)=>{let h=Qn("button","",`<i>${u+1}</i>${c}`,i);return h.onclick=()=>l(u),h}),o=()=>a.forEach((c,u)=>c.classList.toggle("on",u===r)),l=c=>{d.choiceKeys=null,d.act("choice",n,c)};o(),d.choiceKeys=()=>{let c=(d.mode==="solo"?d.pl[d.active]:d.pl[n]).inp||Er;for(let u=0;u<e.length;u++)if(yn["Digit"+(u+1)])return l(u);c.up&&(r=(r+e.length-1)%e.length,o()),c.down&&(r=(r+1)%e.length,o()),c.act&&l(r)},document.pointerLockElement&&(d.mlock=!0,document.exitPointerLock())},fail(n){qt.fade(1,.8),lt.play("groan"),setTimeout(()=>{qt.say("n",n)},700),setTimeout(()=>qt.say(null),3300)},end(n){d.over=!0,dn.set("save",null),document.exitPointerLock?.(),Kt("#ens").textContent=n.s,Kt("#ent").textContent=n.t,Kt("#enb").innerHTML=n.b,qt.screen("s-end")}}});var _p={};Dp(_p,{at:()=>y_,cps:()=>__,log:()=>Mh,nav:()=>bh,net:()=>M_,reset:()=>Eh,run:()=>x_,shot:()=>vp,sim:()=>ka,solo:()=>gp,stat:()=>Sh,think:()=>wh});function g_(n,t,e){let i={x:n,y:t,z:e};return d.push(i,.3,t,t+1.55),Math.hypot(i.x-n,i.z-e)<.03}function v_(n,t){let e=(f,p,m)=>f+","+p+","+Math.round(m*2),i=Math.round(n.pos.x/si),s=Math.round(n.pos.z/si),r=[[0,i,s,n.pos.y,null]],a=new Map,o=null,l=1e9,c=0,u=(f,p,m)=>Math.hypot(f*si-t[0],p*si-t[2])+Math.abs(m-t[1])*1.5;for(;r.length&&c++<6e4;){let f=0;for(let v=1;v<r.length;v++)r[v][0]<r[f][0]&&(f=v);let p=r.splice(f,1)[0],m=e(p[1],p[2],p[3]);if(a.has(m))continue;a.set(m,1);let y=u(p[1],p[2],p[3]);if(y<l&&(l=y,o=p),y<.45)break;for(let[v,g]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let _=p[1]+v,S=p[2]+g,T=d.floor(_*si,p[3],S*si);if(T<p[3]-.6||T<-50||a.has(e(_,S,T))||!g_(_*si,T,S*si))continue;let A=(p[5]||0)+Math.hypot(v,g)*si,b=[A+u(_,S,T)*1.25,_,S,T,p,A];r.push(b)}}let h=[];for(let f=o;f;f=f[4])h.unshift([f[1]*si,f[3],f[2]*si]);return{r:h,bd:l}}function bh(n,t,e,i=.5){let s=pp();if(!t.p||Math.hypot(t.t[0]-e[0],t.t[2]-e[2])>.6||t.re){let h=v_(n,e);t.p=h.r,t.bd=h.bd,t.t=e.slice(),t.re=0,h.bd>1.6&&Mh.push(`ULASILAMAZ b${d.ch} rol${n.role} hedef ${e.map(f=>f.toFixed(1))} kalan ${h.bd.toFixed(1)}`)}for(;t.p.length&&Math.hypot(t.p[0][0]-n.pos.x,t.p[0][2]-n.pos.z)<.28;)t.p.shift();let r=t.p[0];if(!r||Math.hypot(e[0]-n.pos.x,e[2]-n.pos.z)<i&&Math.abs(e[1]-n.pos.y)<1.5)return s;let a=r[0]-n.pos.x,o=r[2]-n.pos.z,l=Math.hypot(a,o)||1,u=(Math.atan2(-a,-o)-n.cy+Math.PI*3)%(2*Math.PI)-Math.PI;n.cy+=u*.12;{let h=n.cy,f=a/l,p=o/l;s.mx=f*Math.cos(h)-p*Math.sin(h),s.my=f*Math.sin(h)+p*Math.cos(h)}return s.run=!0,t.st=(t.st||0)+(Math.hypot(n.vx||0,n.vz||0)<.4?1:-1),t.st<0&&(t.st=0),t.st>70&&(t.re=1,t.st=0),s}function wh(n){let t=d.W;for(let e of d.pl){if(e.ctl!=="local")continue;let i=mp[e.role],s=pp();if(e.inp=s,d.choosing===e.role||d.mode==="solo"&&d.choosing!=null){s.act=(i.c=(i.c||0)+1)%20===0;continue}if(d.cine&&!e.mini)continue;let r=e.mini;if(r){i.m!==r&&(i.m=r,i.s=0,i.k=0,i.mi=-1,i.t0=0),i.t0+=n;let h=r.name;if(h==="send")t.sent!==(t.sig||0)&&fp(i,r.data.word,t.sig||0,n,s);else if(h==="recv"){let f=["E","G","L","N","S","O"];t.sent===(t.sig||0)&&i.t0>.3&&(i.t0=0,f[i.s]===r.data.word[t.sig||0]?s.act=!0:(s.right=!0,i.s=(i.s+1)%6))}else if(h==="key"){let f=t.power??.5;(i.i==null||i.wd!==r.data.word)&&(i.i=0,i.wd=r.data.word),f<.3||f>.7||fp(i,r.data.word,r.i(),n,s),i.mn>=Sn[r.data.word[r.i()]]?.length&&i.mt>.6&&(i.mi=-1)}else if(h==="gauge")s.mx=Math.max(-1,Math.min(1,(.5-(t.power??.5))*6));else if(h==="panel"){if(i.t0>.12&&t.seen){i.t0=0;let f=(t.sw||0)^t.goal,p=0;for(;p<6&&!(f>>p&1);)p++;p<6&&(i.s===p?s.act=!0:(s.right=!0,i.s=(i.s+1)%6))}}else if(h==="schema")i.t0>.8&&(s.act=!0);else if(h==="dance"){let f=r.next?.();f&&f.dt<.05&&(s[["left","down","right","up"][f.k]]=!0)}else h==="row"&&i.t0>.8&&(i.t0=0,s[i.s?"right":"left"]=!0,i.s^=1);continue}if(d.ch===7){let h=t.carry?.boat??1;if(e.role===h){let p=(Math.atan2(e.pos.x,e.pos.z)-e.yaw+Math.PI*3)%(2*Math.PI)-Math.PI;s.mx=Math.max(-1,Math.min(1,-p*2)),s.my=-1}else i.t7=(i.t7||0)+n,s.held=i.t7%2<1,i.t7>.4&&!s.held&&(i.t7=1.1+i.t7%1*0),i.w=(i.w||0)+n,i.w>.5&&(i.w=0,i.s^=1,s[i.s?"left":"right"]=!0),i.t7+=0;continue}let a=d.lv.def.inter?.filter(h=>(h.who==null||h.who===e.role)&&(!h.on||h.on(d,e))&&!(h.t==="hold"&&!h.multi&&d.pl[1-e.role].hold===h.id))||[],o=h=>{let f=typeof h.p=="function"?h.p():d.lv.marks[h.p]||h.p,p=h.st?[h.st[0],0,h.st[1]]:[f[0],0,f[2]];return p[1]=Math.abs(d.floor(p[0],f[1],p[2])-f[1])<2?d.floor(p[0],f[1],p[2]):f[1]-1,p},l=null,c=null,u=d.marks?.[e.role];if(d.ch===6&&t.st===4){s=bh(e,i,[9.5,17.2,77]),e.inp=s;continue}if(d.ch===2&&t.st===3){let h=e.pos.z>34.5,f=d.pl[1-e.role].pos.z>34.5,p=e.role===0?f?null:"lev1":h&&!f?"lev2":null;e.role===0&&!f||e.role===1&&h&&!f?c=a.find(m=>m.id===p):(t.door??2)>1.75||h?l=[0,0,h?37:36.2]:l=[0,0,32.6]}else if(d.ch===3&&t.st===2){let h=e.pos.z>36.4,f=d.pl[1-e.role].pos.z>36.4;e.role===0?f?d.pl[1].hold==="latch"&&(l=[0,0,38.2]):c=a.find(p=>p.id==="crank"):h?d.pl[0].pos.z>36.4||(c=a.find(p=>p.id==="latch")||null):l=(t.gate||0)>1.75?[0,0,37.4]:[0,0,34.6]}else if(d.ch===3&&t.wave)l=[0,2.85,67];else if(d.ch===3&&t.st===1&&t.kid&&!t.brk&&!c){let h=a.find(p=>p.id==="brk"),f=o(h);e.role===1?l=[e.pos.x,0,e.pos.z]:e.pos.z<17.6&&t.el?l=[0,0,17]:c=h,t.el===0&&d._e%3.6>2.9&&e.pos.z<17.7&&c&&(c=null,l=[0,0,17])}else a.length&&(d.ch===4&&t.st===2||d.ch===6?a.sort((h,f)=>h.id<f.id?1:-1):a.sort((h,f)=>Math.hypot(o(h)[0]-e.pos.x,o(h)[2]-e.pos.z)-Math.hypot(o(f)[0]-e.pos.x,o(f)[2]-e.pos.z)),d.ch===2&&t.st<=2?c=a.find(h=>h.id===(t.st===1?["v0","v1"]:["lift","pull"])[e.role]):d.ch===4&&t.st===1?c=a[0]:d.ch===4&&t.st===2?c=d.mode==="solo"?a[0]:a[Math.min(e.role,a.length-1)]:d.ch===6&&t.st===2?c=a.find(h=>h.id==="f"+e.role):d.ch===6?c=a[Math.min(e.role,a.length-1)]:c=a[0]);!c&&!l&&u&&(l=(typeof u=="string"?d.lv.marks[u]:u).slice(0,3)),c&&(l=o(c)),l&&(s=bh(e,i,l,c?.35:.5),e.inp=s,c&&(e.it===c||e.hold===c.id)&&(c.t==="hold"?(s.act=!e.hold,s.held=!0,d.ch===6&&(t["r"+e.role]||0)-(t["r"+(1-e.role)]||0)>.4&&(s.held=!1,s.act=!1)):(i.a=(i.a||0)+1,s.act=i.a%15===0)))}}function gp(n){mc+=n;let t=d.pl[d.active],e=d.pl[1-d.active];if(d.cine||d.choosing!=null||d.noSwap())return;let i=d.ch===4&&d.W.st===1;t.mini&&!i||(t.hold&&!e.hold&&mc>1.2||mc>(t.hold?9:i?16:11))&&(mc=0,d.swap())}async function ka(n,t={}){d.manual=!0;let e=1/30,i=n/e|0;for(let s=0;s<i;s++){if(d.loading||!d.lv||d.failing){await new Promise(a=>setTimeout(a,15)),s-=.98;continue}if(t.until?.())break;if(t.bot!==!1)wh(e),d.mode==="solo"&&gp(e);else for(let a of d.pl)a.inp=null;d.choiceKeys?.(),d.step(e),t.skip!==!1&&s%6===0&&(d.skip=!0);for(let a=0;a<3;a++)await 0;let r=[...document.querySelectorAll("#toast div")].map(a=>a.textContent);if(s%40===0){for(let a of[...d.pl.map(o=>o.char),...d.npcs.map(o=>o.char)])a.update(e);s%400===0&&await new Promise(a=>setTimeout(a))}if(d.over)break}return Sh()}function vp(){d.R.info.reset();for(let n of[...d.pl.map(t=>t.char),...d.npcs.map(t=>t.char)])for(let t=0;t<30;t++)n.update(.04);return d.render(.04),d.R.info.render}async function x_(n,t="split",e=420){window.errs??=[];let i=window.OUT=[];window._eh||(window._eh=1,addEventListener("error",s=>errs.push(s.message)),addEventListener("unhandledrejection",s=>errs.push("R "+(s.reason?.stack||s.reason)))),d.manual=!0,d.fast=!0;for(let s of n){window.fails=0;let r=d.fail;for(d.fail=function(c){return d.failing||(window.fails++,i.push("FAIL "+c+" "+JSON.stringify(Sh().pl))),r.call(d,c)},(d.ch!==s||d.over||d.menu)&&window.playMode(t,0,s),await new Promise(c=>setTimeout(c,60));d.loading||!d.lv;)await new Promise(c=>setTimeout(c,50));let a=performance.now(),o=await ka(e,{until:()=>d.ch!==s}),l=d.ch!==s||d.over;i.push({c:s,ok:l,t:o.t,fails:window.fails,ms:performance.now()-a|0,log:[...new Set(o.log)].slice(0,6),...l?{W:o.W.slice(0,240)}:{W:o.W,objs:o.objs,pl:o.pl}}),d.fail=r}return i.push("BITTI"),i}async function y_(n,t,e=0,i="split",s={}){for(d.manual=!0,d.fast=!0,s.cont||(window.playMode(i,s.slot||0,n,s.cp||0),await new Promise(a=>setTimeout(a,60)));d.loading||!d.lv;)await new Promise(a=>setTimeout(a,50));let r=await ka(500,{until:t});return e&&await ka(e,{skip:!1}),document.getElementById("fade").style.transition="none",document.getElementById("title").classList.remove("go"),vp(),r.t+" "+d.lv.t.toFixed(1)+" "+JSON.stringify(r.pl)}async function __(n,t="split"){window.errs??=[];let e=window.OUT=[];d.manual=!0,d.fast=!0;for(let[i,s]of n){for(Eh(),window.playMode(t,0,i,s),await new Promise(o=>setTimeout(o,60));d.loading||!d.lv;)await new Promise(o=>setTimeout(o,50));let r=await ka(400,{until:()=>d.ch!==i}),a=d.ch!==i||d.over;e.push([i,s,a,r.t,a?"":JSON.stringify(r)])}return e.push("BITTI"),e}async function M_(n,t=8){window.errs??=[],window._eh||(window._eh=1,addEventListener("error",a=>errs.push(a.message)),addEventListener("unhandledrejection",a=>errs.push("R "+(a.reason?.stack||a.reason)))),d.manual=!0,d.fast=!0,window.NL=[];let e=performance.now(),i=0,s=0,r=1/30;for(;performance.now()-e<n*1e3&&!d.over&&!window.STOP;)for(await b_();i*r<(performance.now()-e)/1e3*t;)if(i++,!(d.loading||!d.lv||d.failing||d.menu)){if(d.ch!==s&&(s=d.ch,NL.push([d.ch,performance.now()-e|0]),Eh()),wh(r),d.choiceKeys?.(),d.step(r),i%6===0&&d.host&&(d.skip=!0),i%40===0)for(let a of d.pl)a.char.update(r);for(let a=0;a<3;a++)await 0}return NL.push("SON "+d.over),NL}var pp,mp,si,Mh,fp,mc,Sh,Eh,xp,yp,b_,bp=ai(()=>{uc();sc();pp=()=>({mx:0,my:0,lx:0,ly:0}),mp=[{},{}],si=.35,Mh=[];fp=(n,t,e,i,s)=>{let r=Sn[t[e]];if(!r||(n.mi!==e&&(n.mi=e,n.mn=0,n.mt=-.35),n.mt+=i,n.mt<0||n.mn>=r.length))return;let a=r[n.mn]=="."?.12:.36;n.mt<a?s.held=!0:n.mt>a+.18&&(n.mn++,n.mt=0)};mc=0;Sh=()=>({ch:d.ch,t:+d.lv.t.toFixed(1),W:JSON.stringify(d.W),objs:d.objs,cine:!!d.cine,over:d.over,pl:d.pl.map(n=>[n.pos.x,n.pos.y,n.pos.z].map(t=>+t.toFixed(2)).join(",")+" "+n.ctl+" "+(n.hold||"")+" "+(n.mini?.name||"")+" it:"+(n.it?.id||"")),log:Mh.splice(0)});Eh=()=>{for(let n of mp)for(let t in n)delete n[t]};xp=new MessageChannel,yp=null;xp.port1.onmessage=()=>yp?.();b_=()=>new Promise(n=>{yp=n,xp.port2.postMessage(0)})});Ps();Zi();Pa();async function Zf(n){let t=document.createElement("canvas");t.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:99",document.body.append(t);let e=new gr({canvas:t,powerPreference:"high-performance"});e.autoClear=!1,e.localClippingEnabled=!1,e.outputColorSpace=Ai;let i=innerWidth,s=innerHeight;e.setPixelRatio(1),e.setSize(i,s,!1),await Kl();let r=new ps,a=new Ye(60,i/s,.05,8e3),o=new yr(e,{msaa:4,ao:1,dof:1}),l=n.get("view"),c=[],u=Zl(),h=[],f=l=="ship",p=l=="cast"?null:await Cs(l);if(p&&r.add(p.group),(f||l=="cast")&&r.add(u),f){let A=new Rs(1);r.add(A.mesh),c.push(A)}let m=(A,b)=>(n.get(A)||b).split(",").map(Number),y=A=>{let b=p?[...p.lamps]:[{p:[1.6,2.4,-1.8],c:[1,.8,.6],w:60,d:9},{p:[-2,2.2,-1],c:[.5,.7,1],w:30,d:9},{p:[0,2.6,2.5],c:[.7,.85,1],w:50,d:9}];b.sort((x,w)=>new L(...x.p).distanceTo(A)-new L(...w.p).distanceTo(A));for(let x=0;x<Dn;x++){let w=b[x];if(w){Tt.uLP.value[x].set(...w.p,w.d);let I=w.w/(4*Math.PI);Tt.uLC.value[x].set(w.c[0]*I,w.c[1]*I,w.c[2]*I,1)}else Tt.uLC.value[x].w=0}};if(l=="cast"||n.get("ch")){let A=(n.get("ch")||"elias,nora,gent,lady,officer,stoker,child").split(","),b=m("at","0,0,0");for(let x=0;x<A.length;x++){let w=await Is.make(A[x]);w.root.position.set(b[0]+(x-(A.length-1)/2)*.9,b[1],b[2]),w.root.rotation.y=Math.PI+(+n.get("yaw")||0),w.anim=n.get("anim")||"idle",w.speed=+n.get("sp")||0,w.talk=+n.get("talk")||0,n.get("belt")&&Qi(w),r.add(w.root),h.push(w)}}a.position.set(...m("p",f?"90,24,-190":"0,1.7,0")),a.lookAt(...m("t","0,10,-20")),a.fov=+n.get("fov")||60,a.updateProjectionMatrix(),a.updateMatrixWorld(),y(h.length?h[0].root.position:a.position);let v=m("amb",".01,.015,.025");Tt.uAmb.value.set(...v),Tt.uAmbUp.value.set(...v),o.fin.uniforms.uE.value=+n.get("exp")||1,Tt.uPow.value.x=+(n.get("pow")||1),await new Promise(A=>{Xf._l;let b=Date.now(),x=()=>{let w=[...document.images];setTimeout(()=>Date.now()-b>1500?A():x(),100)};x()}),p&&!f&&$l(e,r,p,new L(...m("env",m("p","0,1.7,0").join(","))));let g=0,_=performance.now(),S=A=>{Tt.uTime.value=performance.now()/1e3;for(let x of h)x.ph+=.016*(x.speed>2.6?9.5:6.2),x.update(.016,null);let b=[];h.forEach(x=>x.capsules(b,h.length<4)),b.slice(0,Hn).forEach((x,w)=>{Tt.uCA.value[w].set(x[0].x,x[0].y,x[0].z,x[2]),Tt.uCB.value[w].set(x[1].x,x[1].y,x[1].z,0)}),Tt.uCN.value=Math.min(Hn,b.length),o.render(r,a,i,s,[0,0,i,s],c)};window.bench=(A=40)=>{let b=e.getContext(),x=new Uint8Array(4),w=()=>b.readPixels(0,0,1,1,b.RGBA,b.UNSIGNED_BYTE,x);S(),w();let I=performance.now();for(let U=0;U<A;U++)S();let C=(performance.now()-I)/A;return w(),{ms:+((performance.now()-I)/A).toFixed(2),cpu:+C.toFixed(2)}},(f||l=="cast")&&(Tt.uFog.value.w=7e-4);let T=()=>{S(),g++,performance.now()-_>1e3&&(window.FPS=g,g=0,_=performance.now()),requestAnimationFrame(T)};T(),window.READY=1,window.R=e}uc();Zi();Zi();var op=new Float64Array(1),rp=new Int32Array(op.buffer);function lp(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e=n.getIndex(),i=Object.values(n.attributes),s=0;for(let b of i)s+=b.itemSize;let r=i.length>0?i[0].count:0,a=e?e.count:r,o=t*.5,l=Math.pow(10,Math.log10(1/t)),c=o*l,u=new Float64Array(r*s),h=0;for(let b of i){let x=b.itemSize;for(let w=0;w<r;w++)for(let I=0;I<x;I++){let C=Math.trunc(b.getComponent(w,I)*l+c)+0;u[w*s+h+I]=C===C?C:.5}h+=x}let f=1;for(;f<r*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(4294967295),y=new Uint32Array(r).fill(4294967295),v=new Uint32Array(r),g=new Uint32Array(a),_=0;for(let b=0;b<a;b++){let x=e?e.getX(b):b,w=y[x];if(w===4294967295){let I=x*s,C=-2128831035;for(let F=0;F<s;F++)op[0]=u[I+F],C^=rp[0]^rp[1],C=Math.imul(C,2654435761),C^=C>>>16;C=Math.imul(C,2246822507),C^=C>>>13,C=Math.imul(C,3266489909),C^=C>>>16;let U=C&p;for(;;){let F=m[U];if(F===4294967295){v[_]=x,w=_++,m[U]=x;break}let k=F*s,O=!0;for(let H=0;H<s;H++)if(u[k+H]!==u[I+H]){O=!1;break}if(O){w=y[F];break}U=U+1&p}y[x]=w}g[b]=w}let S=v.subarray(0,_),T=new Map,A=n.clone();for(let b in n.attributes)A.setAttribute(b,ap(n.attributes[b],S,T));for(let b in n.morphAttributes)A.morphAttributes[b]=n.morphAttributes[b].map(x=>ap(x,S,T));return A.setIndex(_>65535?new gs(g.buffer,1):new ms(g,1)),A}function ap(n,t,e=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?e.get(s):void 0;if(a===void 0){let l=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let u=0;u<r;u++)l[c*r+u]=s.array[t[c]*r+u];a=i?new s.constructor(l,r,s.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&e.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}uc();Ps();Pa();Da();Na();sc();var ne=L,{sin:At,cos:we,min:_n,max:Fe,abs:bn,PI:Bt,hypot:ss,random:Ft}=Math,En=(n,t=0,e=1)=>_n(e,Fe(t,n)),Ns=(n,t,e)=>(e=En((e-n)/(t-n)),e*e*(3-2*e)),at=17.2,Us=(n,t,e,i)=>(n.rotation.set(t,e,i),n),Oe=(n,t,e=0,i=0,s=0)=>{let r=new Ne(n,t);return r.position.set(e,i,s),r},Ge=(n,t,e,i,s,r,a)=>Oe(new zn(n,t,e),i,s,r,a),f_={},le=n=>f_[n]??={oak:()=>tn({t:"oak",scale:.7,rough:.5}),white:()=>tn({t:"white",scale:.4,rough:.5}),iron:()=>tn({t:"iron",scale:.4,rough:.6,metal:.4}),brass:()=>tn({t:"brass",scale:1,rough:.3,metal:1}),ice:()=>tn({t:"ice",scale:.09,rough:.4,color:"#dff0ff"}),leather:()=>tn({t:"leather",scale:1.4,rough:.5}),red:()=>tn({t:"white",scale:.5,color:"#a03224"}),rope:()=>tn({t:"canvas",scale:3,color:"#a08a60"}),lamp:()=>tn({emissive:"#ffd9a0",power:14}),black:()=>tn({color:"#111318",rough:.5}),win:()=>tn({emissive:"#ffbe70",power:4})}[n]();function fc(n,t=1,e=5){let i=new la(1,e*(n[1]>8?11:5));i.deleteAttribute("uv"),i.deleteAttribute("normal"),i=lp(i,1e-4);let s=i.attributes.position,r=(u,h,f)=>{let p=At(u*127.1+h*311.7+f*74.7+t*13.3)*43758.5453;return p-Math.floor(p)},a=(u,h,f)=>{let p=Math.floor(u),m=Math.floor(h),y=Math.floor(f),v=u-p,g=h-m,_=f-y;v=v*v*(3-2*v),g=g*g*(3-2*g),_=_*_*(3-2*_);let S=(T,A,b)=>T+(A-T)*b;return S(S(S(r(p,m,y),r(p+1,m,y),v),S(r(p,m+1,y),r(p+1,m+1,y),v),g),S(S(r(p,m,y+1),r(p+1,m,y+1),v),S(r(p,m+1,y+1),r(p+1,m+1,y+1),v),g),_)},o=(u,h,f,p)=>1-bn(a(u*p+9,h*p+7,f*p+5)*2-1),l=n[1]>8,c=new ne;for(let u=0;u<s.count;u++){c.fromBufferAttribute(s,u);let{x:h,y:f,z:p}=c,m=.62+.42*o(h,f,p,1.5)+.16*o(h,f,p,3.4)*o(h,f,p,1.5)+.07*o(h,f,p,8)+(l?.03*a(h*22,f*22,p*22):0),y=1;if(l&&f>0){let g=Math.atan2(p,h);y=.55+.95*Math.pow(o(h*.8,0,p*.8,1.9),2.2)}let v=Math.sign(f)*Math.pow(bn(f),l?.8:1);s.setXYZ(u,h*m*n[0],v*m*y*n[1],p*m*n[2])}return i.computeVertexNormals(),Oe(i,le("ice"))}function up(n=!0){let t=new Ce,e=20,i=8,s=9.1,r=2.75,a=1.25,o=(u,h,f,p)=>{let m=[],y=[];for(let g=0;g<=e;g++)for(let _=0;_<=i*2;_++){let S=-1+2*g/e,T=_/i-1,A=r/2*Math.pow(Fe(0,1-Math.pow(bn(S),2.6)),.75)*u,b=bn(T)*Bt/2;m.push(Math.sign(T)*A*Math.pow(At(b),.7),-a*Math.pow(we(b),.9)*(1-.25*S*S)+.42*S*S+h,S*s/2)}for(let g=0;g<e;g++)for(let _=0;_<i*2;_++){let S=g*(i*2+1)+_;y.push(S,S+1,S+i*2+1,S+1,S+i*2+2,S+i*2+1)}let v=new Pe;return v.setAttribute("position",new pe(m,3)),v.setAttribute("uv",new pe(new Array(m.length/3*2).fill(0),2)),v.setIndex(y),v.computeVertexNormals(),Oe(v,f)},l=tn({t:"white",scale:.5,side:Qe}),c=tn({t:"oak",scale:.8,side:Qe});t.add(o(1,0,l),o(.94,.04,c));{let u=[],h=[];for(let p=0;p<=e;p++){let m=(-1+2*p/e)*.9,y=r*.4*Math.pow(Fe(0,1-Math.pow(bn(m),2.6)),.8);u.push(-y,-.8,m*s/2,y,-.8,m*s/2),p<e&&h.push(p*2,p*2+2,p*2+1,p*2+1,p*2+2,p*2+3)}let f=new Pe;f.setAttribute("position",new pe(u,3)),f.setAttribute("uv",new pe(new Array((e+1)*4).fill(0),2)),f.setIndex(h),f.computeVertexNormals(),t.add(Oe(f,c))}for(let u of[-.62,-.32,0,.32,.62])t.add(Ge(r*.95*Math.pow(1-Math.pow(bn(u),2.6),.75),.05,.26,le("oak"),0,-.32+.42*u*u,u*s/2));for(let u of[-1,1])for(let h of[-1.2,1.2]){let f=new Ce,p=Oe(new Mn(.028,.028,3.6,8),le("oak"));p.rotation.z=Bt/2-.22*u*-1,p.position.set(u*1.5,0,0);let m=Ge(.62,.02,.16,le("oak"),u*3.2,-.38*1,0);m.rotation.z=p.rotation.z-Bt/2,f.add(p,m),f.position.set(0,.18,h),f.name="oar"+(u>0?"R":"L"),t.add(f)}return t}var pc=()=>{let n=new Ce;n.add(Oe(new Mn(.05,.06,.04,12),le("brass"),0,-.08,0),Oe(new Mn(.05,.03,.05,12),le("brass"),0,.09,0));let t=Oe(new Hi(.045,12,10),tn({emissive:"#ffe0a8",power:16}),0,0,0);return t.name="b",n.add(t),n},Rr=(n,t,e,i=9,s={})=>{let r={p:new ne(...n),c:t,w:e,d:i,...s};return d.dyn.push(r),r},ks=(n,t,e)=>{let i=d.W;switch(n){case"lamp":d.set("lamp",e);break;case"sent":d.set("sent",e);break;case"got":d.set("sig",(i.sig||0)+1),d.set("sent",-1);break;case"power":d.set("power",e);break;case"miss":d.set("miss",(i.miss||0)+1);break;case"keyed":d.set("keyed",(i.keyed||0)+1);break;case"sw":d.set("sw",(i.sw||0)^1<<e);break;case"seen":d.set("seen",1);break;case"row":d.set("rowp",_n(1,(i.rowp||0)+.026*e));break;case"dance":d.set("d"+t,e);break}},hp=n=>{if(d._sm=(d._sm||0)+n,d._sm>.14){d._sm=0;for(let t of[-41.7,-9.5,20.3]){let e=d.root.localToWorld(new ne(0,39.6,t+0));d.fx.emit(e,new ne(Ft()-.5,1.6+Ft(),6),13,[.055,.055,.065],.55,2.2,11,.05,.05)}}},gh={pack:"ship",sea:!0,amb:[.0045,.0065,.011],ambUp:[.006,.009,.016],fog:[.008,.014,.026,75e-5],expo:1.75,layer:[1.55,.04,1],cold:!0,mat:"wood",lampK:1.25,dist:2.7},vh=()=>{d.lv.boxes.push([14.35,at-1,-70,16,at+3,86],[-16,at-1,-70,-14.35,at+3,86],[-16,at-1,-72,16,at+3,-65.2],[-16,at-1,82.1,16,at+3,86]),Tt.uKeyC.value.set(.01,.014,.022)},p_=async(n,t)=>{for(let e=0;e<Math.ceil(t.length*d.q.crowd)&&e<n;e++){let[i,s,r,a]=t[e],o=await d.npc("st"+e,i,[s[0],at,s[1]],s[2]||0,{tint:a});r&&(o.vel=1+.2*Ft(),o.upd=l=>{l.path||(l.f=!l.f,l.path=[l.f?[r[0],at,r[1]]:[s[0],at,s[1]]])})}},Tr={...gh,name:"Y\u0131ld\u0131zlar\u0131n Alt\u0131nda",loops:{sea:.5,engine:.45,wind:.18},act(n,t,e){ks(n,t,e),n==="lampN"&&d.set("rN",1),n==="lookE"&&d.set("rE",1)},inter:[{id:"lampN",who:1,t:"tap",p:[12.9,at+1,-35.8],r:1.8,txt:"Feneri al",on:n=>n.W.st===1&&!n.W.rN},{id:"lookE",who:0,t:"tap",p:[12.9,at+1,39],r:1.9,txt:"Karanl\u0131\u011Fa bak",on:n=>n.W.st===1&&!n.W.rE}],async setup(){vh(),d.sea.u.uWake.value.set(0,0,0,1);let n=Tr;n.berg=d.prop(fc([26,24,34],2.2),!1),n.berg.visible=!1,n.bt=-1,n.ice=[],n.lan=d.prop(pc()),n.lan.position.set(12.9,at+1.05,-35.8),n.ll=Rr([12.9,at+1.2,-35.8],[1,.8,.5],10,9),await p_(8,[["gent",[-9.8,-20,0],[-9.8,30],[1,1,1]],["lady",[8.9,-6,0],[9.6,14],[1,1,1]],["gent",[8.3,-5.5,0],[9,14.5],[1.5,1.2,.9]],["officer",[10.4,-54,0],[10.4,-30]],["lady",[-9.2,40,0],[-9.2,10],[.5,.9,1.1]],["gent",[-9.9,41,0],[-9.9,11],[.7,.8,1.2]],["lady",[7.6,46,-1.57],null,[1.2,1,.6]],["gent",[8.5,46.4,1.2],null,[1.1,1.1,1]]]),d.speak.o=d.npcs.find(t=>t.char.name==="officer")},update(n,t){let e=n.W,i=Tr;n.sea.u.uOff.value.y-=t*(e.stop?Fe(0,i.v=(i.v??10.5)-t*1.1):i.v=10.5),e.stop&&(n.sea.u.uWake.value.w=Fe(0,n.sea.u.uWake.value.w-t*.15)),hp(t);let s=e.lamp;if(n.pl[1].mini?.name==="send"||e.rN&&!e.ld){let a=n.pl[1].char.world("handR");n.root.worldToLocal(a),i.lan.position.copy(a),i.ll.p.copy(a)}if(i.ll.w=e.rN&&!e.ld?s?160:3:8,i.ll.d=e.rN?20:9,i.lan.getObjectByName("b").material.uniforms.uE.value=s?60:5,i.lan.visible=!e.ld,e.dance){let a=i.dt=(i.dt||0)+t,o=[10.4,at,4],l=a*1.05,c=.55,u=o[0]+At(a*.35)*c,h=o[2]+we(a*.35)*c*1.6;n.pl.forEach((g,_)=>{let S=_?-1:1;g.pos.set(u+At(l)*.215*S,at,h+we(l)*.215*S),g.yaw=Math.atan2(At(l)*S,we(l)*S),g.vx=g.vz=g.sp=0,g.anim="dance",g.animHold=!0,g.char.ph=a*4.9});let f=n.pl[0].char,p=n.pl[1].char,m=new ne(-At(l),0,-we(l)),y=new ne(-we(l),0,At(l)),v=new ne(u,at+1.27+.02*At(a*4.9),h).addScaledVector(y,.52);n.pl[0].ikf=g=>{g.ik.L=n.root.localToWorld(v.clone().addScaledVector(m,-.03)),g.ik.R=p.world("chest").addScaledVector(m,.1).addScaledVector(y,-.1)},n.pl[1].ikf=g=>{g.ik.R=n.root.localToWorld(v.clone().addScaledVector(m,.03)),g.ik.L=f.world("uarmR").addScaledVector(m,-.03).add(new ne(0,.07,0))}}if(i.bt>=0){i.bt+=t;let a=e.stop?Fe(2.4,10-(i.bt-22)*.4):10;i.bz+=a*t,i.berg.visible=!0,i.berg.position.set(51,2,i.bz)}for(let a of i.ice)if(a.t+=t,a.t<1.35)a.m.position.y=at+34*(1-(a.t/1.35)**2),a.m.rotation.x+=t*4,a.s.material.opacity=_n(.55,a.t);else if(a.hit)a.t>1.35&&(a.m.position.y=Fe(at+.12,a.m.position.y-t*9));else{a.hit=1,a.s.visible=!1,lt.play("snap",{v:.6}),d.shk=Fe(d.shk,.5);let o=new ne(a.x,at+.1,a.z);for(let l=0;l<26;l++)d.fx.emit(o,new ne((Ft()-.5)*5,Ft()*4,(Ft()-.5)*5),1,[.7,.85,.95],.7,.04,.16,-9,.4);for(let l of d.pl)if(l.ctl!=="net"&&ss(l.pos.x-a.x,l.pos.z-a.z)<1.05){l.cold=Fe(.12,l.cold-.3);let c=Math.atan2(l.pos.x-a.x,l.pos.z-a.z);l.vx=At(c)*6,l.vz=we(c)*6,lt.play("heart")}}for(let a of n.pl)a.cold=_n(1,a.cold+t*.03)},fx:{berg(n=-185){Tr.bt=0,Tr.bz=n},ice(n,t){for(let r of d.npcs)r.anim!=="scared"&&r.char.name!=="officer"&&(r.anim="scared",r.vel=3.2);let e=.35+Ft()*.45,i=d.prop(fc([e,e,e],Ft()*9,2)),s=d.prop(Oe(new ys(1,24),new sr({color:0,transparent:!0,opacity:0,depthWrite:!1}),n,at+.02,t));s.rotation.x=-Bt/2,i.position.set(n,at+34,t),Tr.ice.push({m:i,s,x:n,z:t,t:0})},dstop(){for(let n of d.pl)n.ikf=null,n.anim=null,n.animHold=!1,n.mini?.end();d.pl[0].pos.set(10.6,at,3.4),d.pl[1].pos.set(10.6,at,4.6),d.pl[0].yaw=Bt,d.pl[1].yaw=0}},async script(n,t){let e=n.W;if(t<1){n.cue("tp",0,10.6,at,58,0),n.cue("tp",1,10.6,at,-32,Bt),n.cue("music","menu"),n.cue("cam",{w:1,p:[120,9,-260],p2:[70,14,-190],t0:[0,20,-60],t2:[0,22,-20],d:11,f:38,f2:46}),n.cue("fade",0,3),await n.wait(1.2),n.cue("title","SON S\u0130NYAL","14 N\u0130SAN 1912 \xB7 KUZEY ATLANT\u0130K"),await n.wait(5),await n.say("n","Deniz o gece cam gibiydi. \xD6yle durgundu ki y\u0131ld\u0131zlar iki kez parl\u0131yordu: bir g\xF6kte, bir suda."),n.cue("cam",{p:[26,27,30],p2:[22,24,-30],t0:[0,18,0],t2:[0,18,-50],d:15,f:50}),await n.say("n","D\xF6rt g\xFCnd\xFCr iki yabanc\u0131, geminin borular\u0131 \xFCzerinden birbirine Mors vuruyordu."),await n.say("n","A\u015Fa\u011F\u0131da, \u0131\u015F\u0131klar\u0131 yakan bir \xE7\u0131rak. Yukar\u0131da, karanl\u0131kla konu\u015Fmay\u0131 bilen bir telgraf\xE7\u0131."),await n.say("n","Y\xFCzlerini hi\xE7 g\xF6rmediler. Bu gece g\xF6receklerdi."),n.cue("fade",1,.8),await n.wait(.9),n.cue("cam",null),n.cue("fade",0,1.2),n.cue("clock","23:06"),n.set("st",1),n.pl.forEach(r=>{r.ctl==="ai"&&(r.follow=!1)}),n.obj("Nora i\u015Faret verecek. Filikalar\u0131n aras\u0131ndaki a\xE7\u0131kl\u0131ktan karanl\u0131\u011Fa bak.","Korkulu\u011Fun yan\u0131ndaki i\u015Faret fenerini al.",[12.9,at,39],[12.9,at,-35.8]);for(let r of n.pl)n.isAI(r.role)&&(r.auto=[r.role?[11,at,-35.8]:[11,at,39]]);let s=0;await n.until(r=>{for(let a of[0,1])n.isAI(a)&&!n.pl[a].auto?.length&&(s+=r,s>1&&n.set(a?"rN":"rE",1));return e.rN&&e.rE}),n.set("sig",0),n.set("sent",-1),n.obj("I\u015F\u0131\u011F\u0131n harflerini \xE7\xF6z.",'Fenerle "GEL" yaz.'),n.cue("mini",1,"send",{word:"GEL",title:"Fenerle g\xF6nder"}),n.cue("mini",0,"recv",{word:"GEL"}),await n.until(()=>e.sig>=3),await n.wait(.6),n.cue("mini",1,null),n.cue("mini",0,null),n.set("ld",1),n.set("lamp",0),await n.say(0,'G\u2026 E\u2026 L. "Gel." Demek oradas\u0131n.'),n.obj("G\xFCvertenin ortas\u0131nda Nora ile bulu\u015F.","G\xFCvertenin ortas\u0131nda Elias ile bulu\u015F.",[10.6,at,4]);for(let r of n.pl)n.isAI(r.role)&&(r.auto=[[10.6,at,r.role?1:7]]);await n.until(()=>n.both(r=>ss(r.pos.x-10.6,r.pos.z-4)<4.2)),n.ckpt(1)}else n.cue("tp",0,10.6,at,6,0),n.cue("tp",1,10.6,at,2,Bt),n.cue("fade",0,1),n.cue("clock","23:14"),n.set("ld",1);if(n.pl.forEach(s=>{s.auto=null,s.follow=!0}),n.obj(""),t<2){n.cue("music","love"),n.cue("tp",0,10.6,at,5.1,0),n.cue("tp",1,10.6,at,3.2,Bt);let s={follow:0,off:[1,.42,-2],off2:[.8,.4,-1.75],d:9,f:23,dof:.6},r={follow:1,off:[.95,.35,2],off2:[.8,.34,1.75],d:9,f:23,dof:.6},a={p:[14,at+1.5,7.6],p2:[13.4,at+1.5,6.6],t0:[10.6,at+1.35,4.1],d:12,f:32,dof:.4,fill:.08};n.cam(a),await n.say(1,"K\u0131sa, uzun, k\u0131sa, k\u0131sa\u2026"),n.cam(s),await n.say(0,"\u2026L harfi. En \xE7ok L\u2019lerinden tan\u0131r\u0131m seni. Sonuncuyu hep geciktirirsin."),n.cam(r),await n.say(1,"Demek d\xF6rt g\xFCnd\xFCr borular\u0131ma vuran adam sensin. Daha ya\u015Fl\u0131 bekliyordum."),n.cam(s),await n.say(0,"Ben de daha uzun. Elias Marsh. Bu gemide on bin ampul var; yan\u0131yorlarsa biraz benim y\xFCz\xFCmden."),n.cam(r),await n.say(1,"Nora Vale. New York\u2019ta bir telsiz istasyonunda i\u015F bekliyor beni. Kad\u0131n almay\u0131z dediler. Ad\u0131m\u0131 N. Vale diye yazd\u0131m."),n.cam(s);let o=await n.choice(0,"Nora\u2019ya ne dersin?",['"Geldi\u011Finde y\xFCzlerini g\xF6rmek isterdim."','"Onlar kaybeder. Ben senden iyisini duymad\u0131m."','"Ya istasyon seni kabul etmezse?"']);await n.say(0,["Kap\u0131dan girdi\u011Fin an y\xFCzlerini g\xF6rmek isterdim.","\u0130nanmazlarsa onlar kaybeder. Senden temiz vuran birini duymad\u0131m.","Peki ya kap\u0131y\u0131 kapat\u0131rlarsa?"][o]),n.cam(r),await n.say(1,["O zaman New York\u2019ta in. Kap\u0131n\u0131n kar\u015F\u0131s\u0131nda dur.","Bunu boruya vurman yeterdi. Ama y\xFCz\xFCme s\xF6ylemen daha g\xFCzel.","O zaman cam\u0131 \xE7alar\u0131m. Mors\u2019la. A\xE7ana kadar."][o]),n.cue("smile",1,.9),n.cue("sfx","bell",{v:0}),n.cam(a),await n.say(1,"Dinle. Salonda son vals ba\u015Flad\u0131.");let l=await n.choice(1,"Elias\u2019a ne dersin?",['"Dans etmeyi bilir misin, elektrik\xE7i?"','"Borulara vurdu\u011Fun gibi mi dans edersin?"']);await n.say(1,["Dans etmeyi bilir misin, elektrik\xE7i?","Borulara vurdu\u011Fun gibi dans ediyorsan ayaklar\u0131m tehlikede."][l]),await n.say(0,"Hay\u0131r. Ama ritmi iyi tutar\u0131m."),n.cue("smile",0,.8),n.cue("music","waltz"),n.set("dance",1),n.cue("cam",{orb:[10.4,at+1.15,4],r:4.1,hgt:.75,sp:.16,a0:1.2,f:36,d:999,hud:1,dof:.35}),n.cue("mini",0,"dance",{beats:78}),n.cue("mini",1,"dance",{beats:78});let c=0;await n.until(u=>(c+=u)>75||e.d0!=null&&e.d1!=null),d.carry={...d.carry,dance:((e.d0||.5)+(e.d1||.5))/2},n.set("dance",0),n.cue("dstop"),n.cue("music","love"),n.cam({...a,p:[12.9,at+1.5,6.2],p2:[12.6,at+1.5,5.6]}),await n.say(1,d.carry.dance>.7?"Yalan s\xF6yledin. Dans etmeyi biliyorsun.":"Ayaklar\u0131m kurtuldu. K\u0131l pay\u0131."),await n.say(0,"Nora\u2026 Yar\u0131n gece de ayn\u0131 saatte, burada\u2014"),n.ckpt(2)}else n.cue("tp",0,10.6,at,3.4,Bt),n.cue("tp",1,10.6,at,4.6,0);n.cue("music",null);for(let s=0;s<3;s++)n.cue("sfx","bell",{}),await n.wait(.75);n.cue("clock","23:40"),n.cue("berg",-420),n.cam({p:[-3,24,-46],p2:[-3,23.6,-50],t0:[22,17,-160],d:6,f:46}),n.cue("music","dread"),await n.wait(1.2),await n.say("n","\xDC\xE7 \xE7an. Tam ileride bir \u015Fey var."),n.cue("berg",-196),n.cam({w:1,p:[104,7,-232],p2:[112,7,-214],t0:[26,17,-150],t2:[26,17,-130],d:6.5,f:50}),n.cue("sfx","groan",{v:1.2}),await n.wait(5.2),n.cue("berg",-96),n.cam({p:[5.4,at+2.1,9],p2:[6,at+1.9,7.5],t0:[20,at+6,-46],t2:[25,at+8,-20],d:6,f:62}),await n.wait(1.6),n.cue("sfx","crash",{}),n.cue("shake",1.3),await n.say(0,"Tutun!",1.6),await n.wait(1.8),n.cue("cam",null),n.cue("music","tension"),n.obj("Buz d\xFC\u015F\xFCyor! G\xF6lgelerden ka\xE7.","Buz d\xFC\u015F\xFCyor! G\xF6lgelerden ka\xE7.");for(let s=0;s<30;s++){let r=n.pl[s%2],a=s%3===0?0:1;n.cue("ice",En(r.pos.x+(Ft()-.5)*5*a+r.vx*.5,-13,13),En(r.pos.z+(Ft()-.5)*5*a+(r.vz||0)*.7,-60,78)),s%4===0&&(n.cue("shake",.55),n.cue("sfx","groan",{v:.7})),await n.wait(Fe(.32,.95-s*.022))}await n.wait(1.8),n.cue("music","dread"),n.set("stop",1),n.cue("loop","engine",0),n.obj(""),await n.say("n","Sonra makineler sustu. D\xF6rt g\xFCnd\xFCr ilk kez."),await n.say(1,"Duyuyor musun? Hi\xE7bir \u015Fey duymuyorum."),await n.say(0,"Motorlar durdu. A\u015Fa\u011F\u0131da Tomas var, alt\u0131nc\u0131 kazanda. Lambalar s\xF6nerse merdiveni bulamazlar.");let i=await n.choice(1,"Elias a\u015Fa\u011F\u0131 iniyor.",['"Tek ba\u015F\u0131na inmiyorsun."','"Karanl\u0131kta kimin sesini takip edeceksin?"']);await n.say(1,["Tek ba\u015F\u0131na inmiyorsun.","Karanl\u0131kta kimin sesini takip edeceksin? Geliyorum."][i]),n.cue("fade",1,1.4),await n.wait(1.6),d.start(2,0)}},xh=(n,t,e,i=0,s=0)=>{d.flood.mesh.visible=!0,d.flood.mesh.scale.set(t,1,e),d.flood.mesh.position.set(s,n,i)},m_=(n,t,e=1.4)=>{n.upd=i=>{let s=d.pl[t],r=s.trail,a=r.length>4?r[Fe(0,r.length-4)]:s.pos,o=ss(s.pos.x-i.pos.x,s.pos.z-i.pos.z);i.vel=o>5?4:1.9,o>e?i.path=[[a.x,a.y,a.z]]:i.path=null,o>14&&i.pos.copy(a)}},yh=(n,t,e="wl")=>{let i=n.W[e];i!=null&&(n.flood.mesh.position.y=ee(n.flood.mesh.position.y,i,2.2,t))},_h=(n,t,e)=>{for(let i of n)if(!(i.on&&!i.on(t)))for(i.a=(i.a||0)+e*(i.n||60);i.a>1;){i.a--;let s=t.root.localToWorld(new ne(...i.p));d.fx.emit(s,new ne(i.v[0]+(Ft()-.5)*1.4,i.v[1]+(Ft()-.5)*1.4,i.v[2]+(Ft()-.5)*1.4),1.1,[.5,.62,.68],.5,.09,.55,-9,.25)}},fh={pack:"boiler",name:"Alt\u0131nc\u0131 Kazan Dairesi",amb:[.008,.008,.009],ambUp:[.011,.011,.013],fog:[.013,.011,.011,.0085],expo:2.35,emberK:.42,layer:[3.2,1,.17],env:[0,2.2,17],mat:"iron",ceil:8.4,dist:2.5,lampK:.85,loops:{fire:.6,rush:.5,room:.3},caus:.8,inter:[{id:"v0",t:"hold",p:"valve0",st:[9.05,19.35],r:1.7,anim:"crank",txt:"Vanay\u0131 \xE7evir",on:n=>n.W.st===1,prog:n=>(n.W.vp||0)/6,ik:(n,t)=>[[9.35,1.3+.24*At(t),19.35+.24*we(t)],[9.35,1.3-.24*At(t),19.35-.24*we(t)]]},{id:"v1",t:"hold",p:"valve1",st:[-9.05,19.35],r:1.7,anim:"crank",txt:"Vanay\u0131 \xE7evir",on:n=>n.W.st===1,prog:n=>(n.W.vp||0)/6,ik:(n,t)=>[[-9.35,1.3+.24*At(t),19.35-.24*we(t)],[-9.35,1.3-.24*At(t),19.35+.24*we(t)]]},{id:"lift",t:"hold",p:[-5,1,29.6],st:[-5,29.75],face:[0,1],r:1.5,anim:"lift",txt:"Kiri\u015Fi kald\u0131r",on:n=>n.W.st===2,prog:n=>(n.W.bp||0)/4,ik:()=>[[-5.28,.74,30.42],[-4.72,.74,30.42]]},{id:"pull",t:"hold",p:[-6.9,1,31.9],st:[-6.95,31.6],face:[.6,-.5],r:1.5,anim:"pull",txt:"Tomas\u2019\u0131 \xE7ek",on:n=>n.W.st===2,prog:n=>(n.W.bp||0)/4},{id:"lev1",t:"hold",p:[1.75,1.2,33.3],st:[1.75,32.9],face:[0,1],r:1.3,anim:"pull",txt:"Kap\u0131 kolunu tut",on:n=>n.W.st===3,ik:()=>[[1.71,1.18,33.46],[1.79,1.36,33.46]]},{id:"lev2",t:"hold",p:[-1.75,1.2,35],st:[-1.75,35.4],face:[0,-1],r:1.4,anim:"pull",txt:"Di\u011Fer taraftaki kolu tut",on:n=>n.W.st===3,ik:()=>[[-1.71,1.18,34.84],[-1.79,1.36,34.84]]},{id:"exit",t:"tap",p:[0,6.4,48.6],r:2,txt:"Koridora \xE7\u0131k",on:n=>n.W.st===4}],act(n,t,e){ks(n,t,e),n==="exit"&&d.set("out",1)},async setup(n){let t=fh;xh(-.05,30,60,25),t.vw=[9.35,-9.35].map(i=>{let s=n.prop(new Ce);s.add(Oe(new Vi(.24,.022,10,28),le("red")));for(let o=0;o<3;o++)s.add(Us(Ge(.46,.03,.03,le("red"),0,0,0),0,0,o*Bt/3));let r=n.prop(new Ce);r.add(s),r.rotation.y=Bt/2,r.position.set(i,1.3,19.35);let a=Oe(new Mn(.03,.03,.5,10),le("iron"),i+(i>0?.25:-.25),1.3,19.35);return a.rotation.z=Bt/2,n.prop(a),s}),n.flood.u.uDeep.value.set(.0035,.0045,.004),t.door=n.prop(new Ce),t.door.add(Ge(2.1,2.3,.14,le("iron"),0,1.15,0));for(let i=0;i<5;i++)t.door.add(Ge(2.1,.09,.2,le("iron"),0,.2+i*.48,0));t.door.position.set(0,2.2,34.06),t.beam=n.prop(Us(Ge(3.4,.26,.26,le("iron"),-5,.5,30.6),0,.15,.14));for(let[i,s,r]of[[1.75,33.55,1],[-1.75,34.75,1]]){n.prop(Ge(.3,1,.2,le("iron"),i,.5,s));let a=n.prop(Ge(.05,.55,.05,le("red"),i,1.25,s));t["l"+(i>0?1:2)]=a}let e=await n.npc("tomas","stoker",[-6.2,0,30.9],.9,{anim:"trapped",speak:"s"});await n.npc("st1","stoker",[2.2,0,16],0,{tint:[.8,.8,.8]}),t.jets=[{p:[10.7,1.2,6.5],v:[-7,2,0],n:120},{p:[10.7,1.5,22],v:[-6.5,1,0],n:90,on:i=>i.W.st>=2}],n.dyn.push({p:new ne(0,3.2,33),c:[1,.1,.05],w:40,d:9}),t.al=n.dyn[n.dyn.length-1]},update(n,t){let e=n.W,i=fh;if(yh(n,t),_h(i.jets,n,t),i.vw.forEach((a,o)=>{n.holds("v"+o)&&(a.rotation.z+=t*4)}),e.st===1||e.st==null){for(let a of[-3.1,3.1])for(let o=0;o<2;o++)Ft()<t*50&&n.steam([a+(Ft()-.5)*.6,.4+Ft()*1.2,21.2],[0,1.2,0],1,.5);for(let a of n.pl)a.ctl!=="net"&&a.pos.z>20.4&&a.pos.z<22&&bn(bn(a.pos.x)-3.1)<1.2&&(a.cold=Fe(.1,a.cold-t*.5),a.vz=-5)}i.beam.position.y=ee(i.beam.position.y,.5+((e.bp||0)>0?.32:0),6,t);let s=e.door??2.2;i.door.position.y=ee(i.door.position.y,s,9,t),n.lv.dynB.door=s<2.1?[-1.1,s,33.95,1.1,2.6,34.2]:null,i.al.w=e.st>=3?26*(At(n.T*7)*.5+.5):0,Tt.uPow.value.z=e.st>=3?At(n.T*7)*.5+.5:0;let r=(e.wl||0)>.5?.55+.45*(At(n.T*23)*At(n.T*7.1)>-.4?1:.2):1;Tt.uPow.value.x=ee(Tt.uPow.value.x,r,14,t),Tt.uPow.value.y=ee(Tt.uPow.value.y,En(1.15-(e.wl||0)*.55,.12,1)*(.9+.1*At(n.T*9)),4,t),i.l1.rotation.x=n.holds("lev1")?.7:-.5,i.l2.rotation.x=n.holds("lev2")?-.7:.5;for(let a of n.pl)a.cold=_n(1,a.cold+t*.05);n.flood.u.uChaos.value=.1},host(n,t){let e=n.W;if(e.st!=null){if(e.st<4?(n.set("wl",(e.wl??.07)+t*(e.st===3?.0085:.0052)),e.wl>1.85&&n.fail("Su kap\u0131dan \xF6nce davrand\u0131.")):n.set("wl",_n(4.2,e.wl+t*.05)),e.st===1){let i=n.holds("v0")+n.holds("v1");n.set("vp",En((e.vp||0)+(i===2?t:-t*.7),0,6)),i&&Ft()<t*4&&n.cue("sfx","ratchet",{})}if(e.st===2){let i=n.holds("lift")+n.holds("pull");n.set("bp",En((e.bp||0)+(i===2?t:-t),0,4))}if(e.st===3){let i=n.holds("lev1")+n.holds("lev2"),s=En((e.door??2.2)+(i?.9:-.34)*t,0,2.2);n.set("door",s)}}},async script(n,t){let e=n.W;n.cue("tp",0,1.5,0,17.6,Bt/2),n.cue("tp",1,-1.3,0,16.9,-Bt/2),n.cue("music","dread"),n.cue("clock","23:52"),t<1?(n.cue("cam",{p:[8.4,3.6,20],p2:[5.2,2.3,18.8],t0:[-5,1.6,13],t2:[-5,1.2,15],d:9,f:58}),n.cue("fade",0,1.6),n.cue("title","Alt\u0131nc\u0131 Kazan Dairesi","B\xD6L\xDCM 2"),await n.wait(3.4),await n.say("n","Suyun on metre alt\u0131nda, geminin kalbi h\xE2l\xE2 yan\u0131yordu."),n.cam({p:[-4,2.2,14.6],p2:[-2,1.9,15.4],t0:[10.7,1.4,6.5],d:5,f:55}),await n.say(0,"Su\u2026 Sancak bordas\u0131 boydan boya a\xE7\u0131lm\u0131\u015F!"),await n.say("s","Elias! Buraday\u0131m! Kiri\u015Fin alt\u0131nda, kap\u0131n\u0131n dibinde!"),n.cam(null),n.ckpt(1)):n.cue("fade",0,1),t<2?(n.cue("music","tension"),n.set("st",1),n.obj("Buhar ge\xE7idi kapatm\u0131\u015F. \u0130ki vanay\u0131 ayn\u0131 anda \xE7evirin.","Buhar ge\xE7idi kapatm\u0131\u015F. \u0130ki vanay\u0131 ayn\u0131 anda \xE7evirin.","valve0","valve1"),await n.until(()=>e.vp>=6),n.cue("sfx","clank",{}),n.cue("loop","steam",0)):n.set("wl",t>2?.55:.35),t<3?(n.set("st",2),t<2&&n.ckpt(2),n.obj("Tomas\u2019\u0131 kurtar: biri kald\u0131rs\u0131n, biri \xE7eksin.","Tomas\u2019\u0131 kurtar: biri kald\u0131rs\u0131n, biri \xE7eksin.",[-5,0,29.8],[-6.9,0,31.7]),await n.say("s","Baca\u011F\u0131m! K\u0131p\u0131rdam\u0131yor!",2),await n.until(()=>e.bp>=4),n.cue("nanim","tomas","idle"),n.cue("sfx","crash",{v:.4}),n.cue("ntp","tomas",[-4.4,0,32],-1.2),await n.say("s","K\xF6pr\xFC kap\u0131lar\u0131 indiriyor! Kapan\u0131rsa buras\u0131 mezar olur!"),n.ckpt(3)):(n.cue("tp",0,-1,0,31.4,Bt),n.cue("tp",1,-2,0,31,Bt),n.cue("nanim","tomas","idle"),n.cue("ntp","tomas",[-4.4,0,32],-1.2),n.set("bp",4)),n.cue("music","tension"),n.set("st",3),n.set("door",2.2),n.cue("sfx","whistle",{}),n.cue("shake",.6),n.obj("Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.","Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.","lev1","lev1"),n.obj("Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.","Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.",[1.75,0,33.3],[1.75,0,33.3]);let i=0;await n.until(()=>{!i&&(e.door??0)>1.7&&n.holds("lev1")+n.holds("lev2")&&(i=1,n.cue("npath","tomas",[[0,0,32.6],[0,0,36],[2.6,0,37]],2.4));let s=n.pl.map(r=>r.pos.z>34.5);return s[0]!==s[1]&&!n._mk&&(n._mk=1,n.objs&&n.cue("obj",s[0]?"Kar\u015F\u0131daki kolu tut, Nora ge\xE7sin!":"Nora kolu tutacak. Kap\u0131dan ge\xE7!",s[1]?"Kar\u015F\u0131daki kolu tut, Elias ge\xE7sin!":"Elias kolu tutacak. Kap\u0131dan ge\xE7!",s[0]?[-1.75,0,35]:[0,0,35],s[1]?[-1.75,0,35]:[0,0,35])),s[0]&&s[1]}),n._mk=0,i||n.cue("ntp","tomas",[2.6,0,37],0),await n.wait(.5),n.set("st",4),n.set("door",0),await n.wait(.7),n.cue("sfx","crash",{}),n.cue("shake",1),n.pl.forEach(s=>s.hold=null),n.obj("Merdivenden yukar\u0131!","Merdivenden yukar\u0131!","exit"),await n.say("s","Kap\u0131 tuttu. \u015Eimdilik. Yukar\u0131, yukar\u0131!"),n.cue("npath","tomas",[[0,0,38],[0,5.6,46.8],[2.4,5.6,48.6]],2.2),d.carry={...d.carry,tomas:1},await n.until(()=>e.out),n.cue("music","dread"),await n.say("s","Be\u015Finci de su al\u0131yor. Alt\u0131nc\u0131, be\u015Finci\u2026 B\xF6lme b\xF6lme doluyoruz, Elias."),await n.say(0,"Ka\xE7 b\xF6lme?"),await n.say("s","Be\u015F. Bu gemi d\xF6rd\xFCyle y\xFCzer. Be\u015Fiyle\u2026"),await n.say(1,"O zaman herkesi uyand\u0131rmal\u0131y\u0131z."),n.cue("fade",1,1.2),await n.wait(1.4),d.start(3,0)}},dc={pack:"corridor",name:"Alt Koridor",amb:[.009,.009,.008],ambUp:[.013,.012,.01],fog:[.014,.015,.014,.022],expo:1.7,envI:.38,layer:[1,.32,1],env:[0,1.4,30],mat:"wood",ceil:n=>n.z>62.2?5.2:2.22,dist:1.9,lampK:.9,loops:{rush:.35,room:.4},caus:.9,cold:!0,inter:[{id:"kid",t:"tap",p:[4.1,1,9],r:1.7,txt:"Elini uzat",on:n=>!n.W.kid&&n.W.st>=1},{id:"brk",t:"tap",p:"breaker",r:1.5,txt:"\u015Ealteri indir",on:n=>!n.W.brk},{id:"crank",t:"hold",p:"crank",st:[-1.05,35],face:[-1,0],r:1.4,anim:"crank",txt:"Kafesi kald\u0131r",on:n=>n.W.st===2,prog:n=>(n.W.gate||0)/2.1,ik:(n,t)=>[[-1.5,1.15+.2*At(t),35+.2*we(t)],[-1.5,1.15-.2*At(t),35-.2*we(t)]]},{id:"latch",t:"hold",p:"latch",st:[1.05,37],face:[1,0],r:1.4,anim:"pull",txt:"Mandal\u0131 tut",on:n=>n.W.st===2,prog:n=>(n.W.gate||0)/2.1},{id:"cab",t:"hold",multi:1,p:[-1.5,1,44],st:[-1,44],r:1.7,anim:"pull",txt:"Dolab\u0131 birlikte \xE7ek",on:n=>n.W.st===3,prog:n=>(n.W.cp2||0)/3.5},{id:"belts",t:"tap",p:[4.2,1,49],r:1.7,txt:"Can yeleklerini al",on:n=>n.W.st>=3&&!n.W.belts}],act(n,t,e){ks(n,t,e),n==="kid"&&d.set("kid",t+1),n==="brk"&&(d.set("brk",1),d.cue("sfx","switch",{})),n==="belts"&&(d.set("belts",1),d.cue("belts"))},fx:{belts(){for(let n of d.pl)n.char.belt||Qi(n.char);lt.play("ok")},wave(){dc.wz=27}},async setup(n){let t=dc;t.wz=null,xh(0,14,80,32),n.flood.u.uDeep.value.set(.004,.007,.007),t.gate=n.prop(new Ce);for(let s=0;s<13;s++)t.gate.add(Oe(new Mn(.018,.018,2.25,8),le("iron"),-1.62+s*.27,1.12,0));for(let s of[.1,1.1,2.2])t.gate.add(Ge(3.4,.06,.05,le("iron"),0,s,0));t.gate.position.z=36,t.wh=[n.prop(Us(Oe(new Vi(.2,.022,8,24),le("red"),-1.5,1.15,35),0,Bt/2,0)),n.prop(Us(Ge(.06,.4,.06,le("red"),1.6,1.15,37),0,0,.4))],t.cab=n.prop(Ge(.5,1.9,1.1,le("oak"),-1.7,.95,44)),t.wire=n.prop(Us(Oe(new Mn(.02,.02,2.2,8),le("black"),.4,1.2,19),.15,0,.35)),t.wl=Rr([.2,.4,19],[.6,.8,1],0,7),t.wv=n.prop(new Ce);let e=tn({color:"#22383c",rough:.15}),i=Oe(new Hi(1,24,14),e);i.scale.set(2,1.9,1.2),t.wv.add(i),t.wv.visible=!1,await n.npc("mira","child",[4.4,0,9.6],2.4,{anim:"scared",speak:"c"}),await n.npc("hollis","lady",[-4.1,0,44.5],-1.5,{anim:"scared",speak:"l"}),await n.npc("wren","gent",[-3.7,0,43.4],-1.7,{anim:"scared",speak:"g",tint:[1.3,1.1,.8]}),t.jets=[{p:[-1.7,1.4,27],v:[4.5,1,0],n:50},{p:[1.7,.9,14],v:[-4,1.5,0],n:40},{p:[1.7,1.6,54],v:[-5,.5,0],n:70,on:s=>s.W.wave}]},update(n,t){let e=n.W,i=dc;yh(n,t),_h(i.jets,n,t);let s=e.el&&!e.brk;if(i.wl.w=s?50*(.4+Ft()):0,s){Ft()<t*22&&(n.sparks([.1,.25,19],10),Ft()<.5&&lt.play("spark",{v:.5}));for(let c of n.pl)c.ctl!=="net"&&bn(c.pos.z-19)<1.05&&bn(c.pos.x)<1.8&&(c.cold=Fe(0,c.cold-t*2.2),c.vz=(c.pos.z<19?-1:1)*7,n.shk=.7)}let r=e.gate||0;i.gate.position.y=ee(i.gate.position.y,r,10,t),n.lv.dynB.gate=r<1.7?[-1.8,r,35.9,1.8,2.5,36.1]:null,i.wh[0].rotation.x=r*4;let a=e.cp2||0;i.cab.position.z=ee(i.cab.position.z,44+a*.42,8,t),n.lv.dynB.cab=e.st>=4?null:[-1.95,0,43.4,-1.45,1.9,44.6],e.st>=4&&(i.cab.position.x=ee(i.cab.position.x,-1.45,3,t));let o=e.wave?At(n.T*31)*At(n.T*11)>.1?1:.15:At(n.T*17)*At(n.T*5.3)*At(n.T*1.7)>.55?.3:1;if(Tt.uPow.value.x=ee(Tt.uPow.value.x,o*(e.brk?.8:1),20,t),i.wz!=null){i.wz=e.wz??i.wz,i._z=ee(i._z??27,i.wz,8,t),i.wv.visible=!0,i.wv.position.set(0,.4,i._z);for(let c=0;c<9;c++){let u=new ne((Ft()-.5)*3.4,.4+Ft()*1.5,i._z+1);d.fx.emit(u,new ne((Ft()-.5)*2,Ft()*2,3.5+Ft()*2.5),.6,[.15,.2,.22],.5,.05,.3,-6,.3)}n.shk=Fe(n.shk,.45),n.flood.u.uChaos.value=1.2}else n.flood.u.uChaos.value=.25;for(let c of n.pl)c.cold=_n(1,c.cold+t*.06),c.ctl!=="net"&&c.cold<=.02&&n.host&&n.fail("Ak\u0131m, sudan h\u0131zl\u0131yd\u0131.");let l=n.npcs.find(c=>c.name==="mira");if(e.wave)for(let c of n.pl)c.ctl==="ai"&&!c.auto&&c.pos.y<1&&(c.auto=[[0,0,61],[0,2.8,67]],c.autoRun=!0);l&&e.kid&&!l.f&&(l.f=1,l.anim="idle",m_(l,e.kid-1,1.1),l.vel=2)},host(n,t){let e=n.W;if(e.st==null)return;n._e=(n._e||0)+t;let i=n._e%3.6;if(n.set("el",i<1.7?1:0),n.set("wl",_n(e.wave?.34:1.3,(e.wl??.05)+t*(e.wave?0:.0022))),e.st===2){let s=n.holds("crank")+n.holds("latch");n.set("gate",En((e.gate||0)+(s?.75:-.8)*t,0,2.1)),s&&Ft()<t*6&&n.cue("sfx","ratchet",{})}if(e.st===3&&n.set("cp2",En((e.cp2||0)+(n.holds("cab")===2?t:-t*.6),0,3.5)),e.wave){n.set("wz",e.wz+t*3.1);let s=_n(...n.pl.map(r=>r.pos.y>1?99:r.pos.z));e.wz>s+.4&&n.fail("Dalga onlar\u0131 merdivene varmadan yakalad\u0131.")}},async script(n,t){let e=n.W;if(n.cue("clock","00:18"),t<1){n.cue("tp",0,.6,0,2,Bt),n.cue("tp",1,-.6,0,2.4,Bt),n.cue("music","dread"),n.cue("cam",{p:[0,1.2,58],p2:[0,1,48],t0:[0,1.1,0],d:7,f:50}),n.cue("fade",0,1.5),n.cue("title","Alt Koridor","B\xD6L\xDCM 3"),await n.wait(5),await n.say("n","\xDC\xE7\xFCnc\xFC mevkide kimse kimseyi uyand\u0131rmam\u0131\u015Ft\u0131."),n.cam(null),n.set("st",1),n.obj("Koridor boyunca ilerle.","Koridor boyunca ilerle.",[0,0,17]),await n.say("c","Anne? Anne, su geliyor!"),n.obj("\xC7ocu\u011Fun sesi sa\u011Fdaki kamaradan geliyor.","\xC7ocu\u011Fun sesi sa\u011Fdaki kamaradan geliyor.",[4,0,9]),await n.until(()=>e.kid);let i=e.kid-1;await n.say(i,"Buraday\u0131z. Ad\u0131n ne senin?"),await n.say("c","Mira. I\u015F\u0131klar korkuyor, bak titriyorlar."),await n.say(0,'Korkmuyorlar Mira. G\xF6z k\u0131rp\u0131yorlar. "Bu taraftan" diyorlar.')}else n.cue("tp",0,.6,0,t>=2?40:32,Bt),n.cue("tp",1,-.6,0,t>=2?40.6:32.6,Bt),n.set("kid",2),n.set("brk",1),n.cue("fade",0,1),n.cue("ntp","mira",[0,0,t>=2?39:31],Bt),n.set("st",1),n.set("wl",.15),t>=2&&n.set("gate",2.1);if(t<1&&(n.cue("music","tension"),n.obj("Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ko\u015F, soldaki \u015Falteri indir.","Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ko\u015F, \u015Falteri indir.",[0,0,19]),n.obj("Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ge\xE7, sa\u011Fdaki \u015Falteri indir.","Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ge\xE7, sa\u011Fdaki \u015Falteri indir.",[4.2,0,23]),await n.until(()=>e.brk),await n.say(0,"Ak\u0131m kesildi. Ge\xE7ebiliriz."),n.ckpt(1)),t<2&&(n.set("st",2),n.obj("Kafes kap\u0131 kilitli. Biri \xE7ark\u0131 tutsun, di\u011Feri ge\xE7ip mandal\u0131 tutsun.","Kafes kap\u0131 kilitli. Biri \xE7ark\u0131 tutsun, di\u011Feri ge\xE7ip mandal\u0131 tutsun.","crank"),await n.until(()=>n.both(i=>i.pos.z>36.5)),n.set("st",2.5),n.set("gate",2.1),n.cue("sfx","clank",{}),n.ckpt(2)),t<3){if(n.set("st",3),await n.say("l","\u0130mdat! Kap\u0131 a\xE7\u0131lm\u0131yor, dolap devrildi!"),n.obj("Dolab\u0131 birlikte \xE7ekin.","Dolab\u0131 birlikte \xE7ekin.",[-1.4,0,44]),await n.until(()=>e.cp2>=3.5),n.set("st",4),n.cue("sfx","crash",{v:.35}),n.cue("nanim","hollis","idle"),n.cue("nanim","wren","idle"),n.cue("npath","hollis",[[-2,0,44],[0,0,45],[0,0,61],[0,2.8,66.3],[-.9,2.8,67.6]],2.4),n.cue("npath","wren",[[-2,0,44],[.4,0,46],[.4,0,61],[0,2.8,66.3],[.9,2.8,67.6]],2.4),await n.say("g","Tanr\u0131 sizden raz\u0131 olsun! Merdiven \u015Fu tarafta!"),d.carry={...d.carry,saved:3},!e.belts){n.obj("Sa\u011Fdaki dolapta can yelekleri var.","Sa\u011Fdaki dolapta can yelekleri var.",[4.2,0,49]);let i=0;await n.until(s=>(i+=s)>28||e.belts)}d.carry={...d.carry,belts:!!e.belts},n.ckpt(3)}else n.set("st",4),n.set("cp2",3.5),e.carry.belts&&(n.set("belts",1),n.cue("belts")),n.cue("tp",0,.6,0,46,Bt),n.cue("tp",1,-.6,0,46,Bt),n.cue("ntp","mira",[0,0,47],Bt),n.cue("nanim","hollis","idle"),n.cue("nanim","wren","idle"),n.cue("ntp","hollis",[-.9,2.8,67.6]),n.cue("ntp","wren",[.9,2.8,67.6]);n.cue("shake",1.1),n.cue("sfx","groan",{v:1.3}),n.cue("music",null),await n.wait(1.4),n.cam({p:[0,1.6,46],p2:[0,1.5,44],t0:[0,1,20],d:2.6,f:46}),n.cue("sfx","crash",{}),n.cue("wave"),n.set("wz",14),await n.say(1,"Perde dayanmad\u0131. KO\u015E!",2),n.cam(null),n.cue("music","tension"),n.obj("KO\u015E! Merdivene!","KO\u015E! Merdivene!","exit");for(let i of n.pl)i.pos.z<44&&n.cue("tp",i.role,i.role?-.6:.6,0,45,Bt);n.set("wz",29),n.set("wave",1),e.kid&&n.cue("npath","mira",[[0,0,60],[0,2.8,66.3]],4.4),await n.until(()=>n.both(i=>i.pos.y>2.2)),n.set("wave",0),n.cue("shake",1),n.cue("sfx","splash",{v:2}),n.cue("music","dread"),await n.wait(1),await n.say("c","Lambalar bizi ge\xE7irdi. G\xF6rd\xFCn m\xFC?"),await n.say(0,"G\xF6rd\xFCm."),n.cue("fade",1,1.2),await n.wait(1.4),d.start(4,0)}},cp=["\u2600","\u263E","\u2605","\u2693","\u266A","\u2709"].map(n=>n+"\uFE0E"),ph={pack:"stair",name:"B\xFCy\xFCk Merdiven",amb:[.01,.01,.012],ambUp:[.014,.014,.017],fog:[.012,.012,.014,.01],expo:1.25,layer:[.92,.1,1],env:[0,3.2,3],mat:"wood",dist:2.5,ceil:n=>n.y>4||bn(n.x)<4.6&&n.z>-5.4&&n.z<4.6?7.9:4.2,lampK:.8,loops:{room:.4,crowd:.35},caus:.6,inter:[{id:"panel",who:0,t:"tap",p:[-8.3,1.2,-3.2],r:1.7,txt:"Devre panosunu a\xE7",on:n=>n.W.st===1},{id:"schema",who:1,t:"tap",p:[7.2,6,-7.8],r:1.9,txt:"\u015Eemay\u0131 oku",on:n=>n.W.st===1},{id:"t1",t:"tap",p:[-6.5,1,-6.9],r:1.9,txt:"Bayan Hollis\u2019le konu\u015F",on:n=>n.W.st===2&&!n.W.t1},{id:"t2",t:"tap",p:[7.3,1,-1.5],r:1.9,txt:"Bay Wren\u2019le konu\u015F",on:n=>n.W.st===2&&!n.W.t2},{id:"t3",t:"tap",p:[-6.5,5.8,-6.9],r:1.9,txt:"Subayla konu\u015F",on:n=>n.W.st===2&&!n.W.t3},{id:"deck",t:"tap",p:[7.6,5.8,6.6],r:1.9,txt:"Filika g\xFCvertesine \xE7\u0131k",on:n=>n.W.st===3}],act(n,t,e){ks(n,t,e),n==="panel"&&d.cue("mini",0,"panel",{sym:cp}),n==="schema"&&d.cue("mini",1,"schema",{sym:cp}),/^t\d/.test(n)&&!d.W[n]&&!d.W.tk&&d.set("tk",n+t),n==="deck"&&d.set("d"+t,1)},async setup(n){let t=ph;xh(-.5,18.6,17.6,0),n.flood.mesh.visible=!1,n.flood.u.uDeep.value.set(.004,.008,.009),await n.npc("hollis","lady",[-6.8,0,-7.6],Bt,{speak:"l"}),await n.npc("wren","gent",[7.9,0,-1.5],Bt/2,{anim:"sit",speak:"g",tint:[1.3,1.1,.8]}),n.npcs[1].pos.y=0,await n.npc("ofc","officer",[-6.5,4.8,-7.6],Bt,{speak:"o"});let e=[["gent",[3.6,0,7],2.6],["lady",[-3.8,0,6.6],.6],["lady",[6.6,4.8,2],1.2],["gent",[-6,4.8,4.4],-2],["gent",[1.4,0,-.6+6.4],.3],["child",[-3.1,0,7.2],1]];for(let i=0;i<e.length*d.q.crowd;i++)await n.npc("x"+i,e[i][0],e[i][1],e[i][2],{tint:[.7+.2*i,1,.8+.1*i],anim:i%2?"scared":"idle"});t.jets=[{p:[8.8,1.5,6.6],v:[-6,1,0],n:110,on:i=>i.W.st===3},{p:[-8.8,1.5,6.6],v:[6,1,0],n:90,on:i=>i.W.st===3}]},update(n,t){let e=n.W,i=ph;yh(n,t),e.st===3&&(n.flood.mesh.visible=!0,_h(i.jets,n,t));let s=e.pw??0,r=s>=1?e.st===3?At(n.T*19)*At(n.T*7)>-.2?1:.35:1:s+(At(n.T*21)*At(n.T*3.1)>.6?.12:0);Tt.uPow.value.x=ee(Tt.uPow.value.x,r,s>=1?3:9,t),Tt.uLayer.value.y=ee(Tt.uLayer.value.y,.16+.34*(1-En(r)),3,t);let a=e.tl||0;if(n.tilt[0]=ee(n.tilt[0],-a,.8,t),e.gl){for(let o=0;o<2;o++)if(Ft()<t*20){let l=new ne((Ft()-.5)*7,9.2,(Ft()-.5)*6);d.fx.emit(l,new ne(0,-1,0),1.4,[2,2.2,2.4],-1,.02,.02,-9,.1)}}e.st===3&&(n.flood.u.uChaos.value=.8)},host(n,t){let e=n.W;e.st===3&&(n.set("wl",(e.wl??-.3)+t*.052),e.wl>5.9&&n.fail("Su, kubbeye onlardan \xF6nce ula\u015Ft\u0131."))},async script(n,t){let e=n.W;if(n.cue("clock","00:55"),n.cue("tp",0,1.2,0,6.9,0),n.cue("tp",1,-1.2,0,6.9,0),n.set("pw",t>=1?1:.04),n.set("tl",.02),t<1){n.cue("music","dread"),n.cue("cam",{p:[0,1.5,7.9],p2:[0,2,5.4],t0:[0,3.4,-3],d:8,f:66}),n.cue("fade",0,1.6),n.cue("title","B\xFCy\xFCk Merdiven","B\xD6L\xDCM 4"),await n.wait(5.2),await n.say("o","Kimse k\u0131p\u0131rdamas\u0131n! I\u015F\u0131klar gelene kadar herkes oldu\u011Fu yerde kals\u0131n!"),await n.say(0,"Yukar\u0131y\u0131 besleyen hat d\xFC\u015Fm\xFC\u015F. Panoyu bulursam geri getiririm."),await n.say(1,"\u015Eema \xFCst katta as\u0131l\u0131d\u0131r. Ben okurum, sen \xE7evirirsin."),await n.say(0,"D\xF6rt g\xFCnd\xFCr yapt\u0131\u011F\u0131m\u0131z gibi."),n.cam(null),n.set("st",1),n.obj("Sol duvardaki devre panosuna git. Dizilimi Nora s\xF6yleyecek.","\xDCst kata \xE7\u0131k, elektrik \u015Femas\u0131n\u0131 bul ve Elias\u2019a anlat.",[-8.3,0,-3.2],[7.2,4.8,-7.8]),n.mode==="solo"&&n.active===0&&n.obj("Panoya git. Dizilimi g\xF6rmek i\xE7in Tab ile Nora\u2019ya ge\xE7 ve \xFCst kattaki \u015Femay\u0131 oku.","",[-8.3,0,-3.2],[7.2,4.8,-7.8]),n.pl.forEach(i=>i.follow=!1);for(let i=0;i<3;i++){let s;do s=1+Ft()*62|0;while(s===(e.sw||0)||[...s.toString(2)].filter(a=>a==="1").length<2);n.set("goal",s),n.set("seen",0);let r=0;await n.until(a=>(n.isAI(1)&&n.mode!=="solo"&&(r+=a,r>3&&n.set("seen",1)),e.sw===e.goal)),n.set("pw",[.3,.6,1][i]),n.cue("sfx",i<2?"switch":"power",{}),n.cue("shake",.2),i<2?await n.say(1,["Bir hat geldi! \u015Eema de\u011Fi\u015Fti, tekrar bak\u0131yorum.","\u0130ki hat. Son bir dizilim kald\u0131!"][i],2.2):(n.cue("mini",0,null),n.cue("mini",1,null))}n.cue("music","love"),n.cam({p:[.6,6.5,4.3],p2:[.2,6,3],t0:[0,5.4,-4],t2:[0,8.3,-1.6],d:9,f:74}),await n.wait(2.6),await n.say("n","I\u015F\u0131k d\xF6nd\xFC. Ve bir an, sadece bir an, kimse korkmad\u0131."),await n.say("l","Kim yapt\u0131 bunu?"),await n.say(1,"Alt kattan bir elektrik\xE7i."),n.cam(null),n.ckpt(1)}else n.cue("fade",0,1);if(n.pl.forEach(i=>i.follow=!0),t<2){n.set("st",2);let i=0;n.obj("Yolcular\u0131 filikalara gitmeye ikna edin. (0/3)","Yolcular\u0131 filikalara gitmeye ikna edin. (0/3)",[-6.5,0,-6.9],[7.3,0,-1.5]);let s={t1:["l","Kabinim s\u0131cak, d\u0131\u015Far\u0131s\u0131 buz gibi. Bu gemi batmaz, herkes biliyor.",['"A\u015Fa\u011F\u0131dan geliyoruz. Su dizimizdeydi."','"Emir var han\u0131mefendi, itiraz etmeyin."','"Hakl\u0131s\u0131n\u0131z, bekleyin isterseniz."'],["O k\xFC\xE7\xFCk k\u0131z\u0131n ayakkab\u0131lar\u0131\u2026 s\u0131r\u0131ls\u0131klam. Peki. Mantomu al\u0131yorum.","Bana emir veremezsiniz! \u2026Kocam nerede? Onu bekleyece\u011Fim.","Tam da \xF6yle yapaca\u011F\u0131m."],0],t2:["g","Yerimi bir \xE7ocu\u011Fa verin. Ben ya\u015Fayaca\u011F\u0131m\u0131 ya\u015Fad\u0131m.",['"Filikada k\xFCrek \xE7ekecek adam laz\u0131m. \xC7ocuklar \xE7ekemez."','"Kahramanl\u0131k istemiyoruz."','"Nas\u0131l isterseniz."'],["K\xFCrek mi? Oxford\u2019da sekizinci k\xFCre\u011Fi \xE7ekerdim. Gidelim.","Siz gen\xE7ler\u2026 Ben kal\u0131yorum.","Te\u015Fekk\xFCr ederim."],0],t3:["o","Filikalar\u0131 dolu indirmeye halat dayanmaz. Yar\u0131m g\xF6nderiyorum.",['"Halatlar\u0131 ben kontrol ettim. Yetmi\u015F ki\u015Fiyi ta\u015F\u0131r."','"Siz bilirsiniz, efendim."','"O zaman bu insanlar \xF6l\xFCr."'],["Emin misin? \u2026Pek\xE2l\xE2. Dolu gidecekler. Hepsi.","Te\u015Fekk\xFCr ederim. \u0130\u015Finize d\xF6n\xFCn.","\u2026Bunu bana tekrar s\xF6yleme. Dolu gidecekler."],[0,2]]},r={t1:[-6.5,0,-6.9],t2:[7.3,0,-1.5],t3:[-6.5,4.8,-6.9]};for(let a=0;a<3;a++){await n.until(()=>e.tk);let o=e.tk.slice(0,2),l=+e.tk[2],c=s[o];n.cam({follow:c[0],off:[l?.9:-.9,.42,1.55],d:8,f:32,dof:.6}),await n.say(c[0],c[1]);let u=await n.choice(l,"Ne dersin?",c[2]);await n.say(c[0],c[3][u]),[].concat(c[4]).includes(u)&&(i++,n.cue("sfx","ok",{})),n.set(o,1),n.set("tk",null),n.cam(null);let h={t1:"hollis",t2:"wren"}[o];h&&[].concat(c[4]).includes(u)&&(n.cue("nanim",h,"idle"),n.cue("npath",h,h==="hollis"?[[-1,0,4.6],[0,2.6,-2],[-3.4,2.6,-2],[-3.5,4.8,4],[-6.8,4.8,5.9]]:[[1,0,4.6],[0,2.6,-2],[3.4,2.6,-2],[3.5,4.8,4],[7.4,4.8,6.4]],1.5));let f=Object.keys(r).filter(p=>!e[p]);f.length&&n.obj(`Yolcular\u0131 filikalara gitmeye ikna edin. (${a+1}/3)`,void 0,r[f[0]],r[f[1]||f[0]])}d.carry={...d.carry,persuaded:i},n.ckpt(2)}n.cue("music",null),n.cue("sfx","groan",{v:1.5,f:50}),n.cue("shake",.9),n.set("tl",.055),await n.wait(1.6),n.cam({p:[0,5.6,5.5],t0:[0,10,-.3],d:3,f:60}),n.cue("sfx","glass",{v:1}),n.set("gl",1),await n.wait(2.2),n.cam({p:[0,6.2,2],p2:[1,6,1.4],t0:[7,.5,6.5],d:3.4,f:60}),n.set("st",3),n.cue("sfx","crash",{v:.8}),await n.say("o","Su A g\xFCvertesinde! Herkes yukar\u0131!",2.4),n.cam(null),n.cue("music","tension"),n.cue("loop","rush",.7),n.npcs.forEach(i=>{if(i.name[0]==="x"&&i.pos.y<1){let s=(Ft()-.5)*1.6;n.cue("npath",i.name,[[s,0,4.4+Ft()],[s,2.6,-2+s*.2],[3.5+s*.4,2.6,-2],[3.5+s*.4,4.8,4],[7.4+s*.3,4.8,6+Ft()*.8]],2.4+Ft())}}),n.obj("Yukar\u0131! Filika g\xFCvertesi kap\u0131s\u0131na!","Yukar\u0131! Filika g\xFCvertesi kap\u0131s\u0131na!",[7.6,4.8,6.6]),await n.until(()=>n.both(i=>ss(i.pos.x-7.6,i.pos.z-6.6)<3&&i.pos.y>4)&&(e.d0||e.d1)),n.cue("sfx","splash",{v:1.4}),await n.say("o","Siz ikiniz! Telsizci tek ba\u015F\u0131na kald\u0131. G\xFCc\xFC d\xFC\u015F\xFCyor, \xE7a\u011Fr\u0131lar gitmiyor!"),await n.say(1,"O odaya hi\xE7 kad\u0131n girmemi\u015Ftir."),await n.say("o","Bu gece her \u015Feyin bir ilki var. Ko\u015Fun!"),n.cue("fade",1,1),await n.wait(1.2),d.start(5,0)}},mh={pack:"marconi",name:"Telsiz Odas\u0131",amb:[.012,.011,.01],ambUp:[.016,.015,.013],fog:[.012,.012,.012,.006],expo:1.4,layer:[1,.22,1],env:[0,1.4,0],mat:"wood",ceil:2.3,dist:1.7,lampK:.9,loops:{elec:.3,sea:.15,wind:.2,crowd:.12},inter:[{id:"rheo",who:0,t:"tap",p:[1.95,1,0],r:1.6,txt:"G\xFC\xE7 kolunun ba\u015F\u0131na ge\xE7",on:n=>n.W.st===1&&!n.W.rE},{id:"key",who:1,t:"tap",p:[-.5,1,-1.35],r:1.6,txt:"Mors anahtar\u0131n\u0131n ba\u015F\u0131na otur",on:n=>n.W.st===1&&!n.W.rN}],act(n,t,e){ks(n,t,e),n==="rheo"&&d.set("rE",1),n==="key"&&d.set("rN",1)},async setup(n){mh.sp=Rr([2.7,1.55,-.75],[.55,.7,1],0,6,{pri:9}),await n.npc("ofc","officer",[-1.3,0,.9],-.4,{speak:"o"})},update(n,t){let e=n.W,i=e.power??.5,s=i>.3&&i<.7;mh.sp.w=e.lamp&&s?30*(.5+Ft()):0,e.lamp&&s&&Ft()<t*40&&n.sparks([2.62,1.45,-.75],3);let r=e.dim??1;Tt.uPow.value.x=ee(Tt.uPow.value.x,r*(e.st===2?.75+.45*(i-.2)-(e.lamp?.12:0):1)*(At(n.T*13)*At(n.T*2.7)>.75?.7:1),16,t),n.tilt[0]=ee(n.tilt[0],-(e.tl||.05),.6,t);for(let a of n.pl){if(a.role===0&&e.rE&&e.st===2){a.pos.set(1.86,0,.1),a.yaw=-Bt/2;let o=(i-.5)*2.4;a.ikf=l=>{l.ik.R=n.root.localToWorld(new ne(2.3,1.05+.18*At(o),.1+.18*we(o))),l.ik.L=n.root.localToWorld(new ne(2.3,1.05-.18*At(o),.1-.18*we(o)))}}a.role===1&&e.rN&&e.st===2&&(a.pos.set(-.62,0,-.98),a.yaw=0,a.ikf=o=>{o.ik.R=n.root.localToWorld(new ne(-.5,1.03-(e.lamp?.012:0),-1.3))}),e.st===3&&(a.ikf=null)}},async script(n,t){let e=n.W;if(n.cue("clock","01:38"),n.cue("tp",0,.6,0,1.2,0),n.cue("tp",1,-.3,0,1.3,0),n.cue("music","dread"),n.set("tl",.05),t<1){n.cue("cam",{p:[2.6,1.9,1.9],p2:[2,1.8,1.6],t0:[-.8,1,-2],d:8,f:62}),n.cue("fade",0,1.4),n.cue("title","Telsiz Odas\u0131","B\xD6L\xDCM 5"),await n.wait(4.6),await n.say("o","Elli sekiz mil \xF6tede bir gemi var. Carpathia. Bizi bir duyup bir kaybediyor."),await n.say(1,"K\u0131v\u0131lc\u0131m zay\u0131f. Voltaj oynuyor."),await n.say(0,"Dinamo son nefesini veriyor. \u0130breyi elle tutabilirim. Ama g\xF6z\xFCm\xFC ay\u0131ramam."),await n.say(1,"Ay\u0131rma. Ben senin yerine de konu\u015Furum."),await n.say("o","Oda sizin. Ben filikalara d\xF6n\xFCyorum."),n.cue("npath","ofc",[[0,0,2.1]],1.4),n.cam(null),n.set("st",1),n.obj("G\xFC\xE7 kolunun ba\u015F\u0131na ge\xE7.","Mors anahtar\u0131n\u0131n ba\u015F\u0131na otur.",[1.95,0,0],[-.5,0,-1.35]);let r=0;await n.until(a=>{r+=a;for(let o of[0,1])n.isAI(o)&&(e.rE||e.rN)&&r>1&&n.set(o?"rN":"rE",1);return e.rE&&e.rN}),n.ckpt(1)}else n.cue("fade",0,1),n.set("rE",1),n.set("rN",1),n.set("keyed",t-1),n.set("miss",e.carry.miss||0),t>2&&n.set("tl",.075);n.cue("ntp","ofc",[0,-9,0]),n.set("st",2),n.cue("mini",0,"gauge",{title:"Dinamoyu dengede tut"});let i=[["CQD","T\xFCm gemiler: tehlike.","r","\u2026CQD\u2026 sinyaliniz zay\u0131f\u2026 tekrarlay\u0131n\u2026"],["SOS","Yeni \xE7a\u011Fr\u0131. Daha k\u0131sa, daha net.","r","SOS al\u0131nd\u0131. Konumunuzu bildirin."],["MGY","Titanic\u2019in \xE7a\u011Fr\u0131 ad\u0131.","r","Duyduk Titanic. Rotam\u0131z\u0131 size \xE7evirdik. Tam yol geliyoruz."]];n.cue("music","tension");for(let r=Fe(0,t-1);r<3;r++)n.set("msg",r),n.obj("\u0130breyi ye\u015Filde tut. K\u0131rm\u0131z\u0131dayken Nora g\xF6nderemez.",`${i[r][1]} "${i[r][0]}" g\xF6nder.`),n.cue("mini",1,"key",{word:i[r][0]}),await n.until(()=>e.keyed>r),n.cue("mini",1,null),await n.wait(.5),await n.say(i[r][2],i[r][3]),r===1&&(n.cue("shake",.8),n.cue("sfx","groan",{v:1.2}),n.set("tl",.075)),d.carry={...d.carry,miss:e.miss||0},r<2&&n.ckpt(r+2);d.carry={...d.carry,signal:Fe(.2,1-(e.miss||0)*.07)},n.cue("mini",0,null),n.set("st",3),n.cue("music","love"),n.cue("tp",0,.9,0,-.4,Bt/2),n.cue("tp",1,-.3,0,-.4,-Bt/2),n.obj(""),n.cam({p:[.3,1.55,1.9],p2:[.3,1.5,1.5],t0:[.3,1.35,-.4],d:14,f:42,dof:.5}),await n.say(1,"Geliyorlar. Elias, geliyorlar!"),await n.say(0,"Ne kadarda?"),await n.say(1,"\u2026D\xF6rt saat."),await n.say(0,"Bizim ne kadar\u0131m\u0131z var?"),await n.wait(1.2),await n.say(1,"Sen elektrik\xE7isin. I\u015F\u0131klar ne kadar dayan\u0131r?"),await n.say(0,"Bir saat bile de\u011Fil.");let s=await n.choice(0,"Nora sana bak\u0131yor.",['"Bir saatte \xE7ok \u015Fey s\u0131\u011Fd\u0131r\u0131l\u0131r."','"Korkuyorum. Sana s\xF6yl\xFCyorum \xE7\xFCnk\xFC sen anlars\u0131n."','"New York\u2019ta o kap\u0131y\u0131 \xE7alacaks\u0131n."']);await n.say(0,["Bir saat uzun. Bizim b\xFCt\xFCn tan\u0131\u015F\u0131kl\u0131\u011F\u0131m\u0131z bir saat etmez.","Korkuyorum. Bunu bir tek sana s\xF6yleyebilirim.","New York\u2019ta o cam\u0131 \xE7alacaks\u0131n. Duydun mu?"][s]),await n.say(1,["O zaman tek bir dakikas\u0131n\u0131 bile oturarak ge\xE7irmeyelim.","Ben de. Elini ver. Bak, ikisi de titriyor. Ayn\u0131 ritimde.","Birlikte \xE7alaca\u011F\u0131z. Sen uzunlar\u0131, ben k\u0131salar\u0131."][s]),n.cue("sfx","rocket",{}),await n.wait(1.6),await n.say("n","D\u0131\u015Far\u0131da i\u015Faret fi\u015Fekleri patl\u0131yordu. Ufuktaki kimse cevap vermiyordu."),n.cue("fade",1,1.4),await n.wait(1.6),d.start(6,0)}},hc=[14.9,at,-18.5],dh=27,_i={...gh,name:"Son I\u015F\u0131k",loops:{sea:.35,wind:.25,crowd:.6},lampK:1.2,slide(n,t){let e=-n.tilt[0];return t.nophys?[0,0]:[0,-(Fe(0,At(e)-.09)*7)]},inter:[{id:"p1",t:"tap",p:[6.9,at+1,-1.2],r:2,txt:"Yolcular\u0131 filikaya \xE7a\u011F\u0131r",on:n=>n.W.st===1&&!n.W.p1},{id:"p2",t:"tap",p:[8.6,at+1,-31],r:2.2,txt:"Aileyi filikaya \xE7a\u011F\u0131r",on:n=>n.W.st===1&&!n.W.p2},{id:"f0",t:"hold",p:[12.2,at+1,-22.6],st:[11.9,-22.6],face:[1,0],r:1.5,anim:"crank",txt:"\xD6n halat\u0131 sal",on:n=>n.W.st===2,prog:n=>(n.W.r0||0)/15,ik:(n,t)=>[[12.35,at+1.15+.2*At(t),-22.6+.2*we(t)],[12.35,at+1.15-.2*At(t),-22.6-.2*we(t)]]},{id:"f1",t:"hold",p:[12.2,at+1,-14.4],st:[11.9,-14.4],face:[1,0],r:1.5,anim:"crank",txt:"Arka halat\u0131 sal",on:n=>n.W.st===2,prog:n=>(n.W.r1||0)/15,ik:(n,t)=>[[12.35,at+1.15+.2*At(t),-14.4+.2*we(t)],[12.35,at+1.15-.2*At(t),-14.4-.2*we(t)]]}],act(n,t,e){ks(n,t,e),(n==="p1"||n==="p2")&&d.set(n,1)},noswap:n=>n.W.st>=4,fx:{sink(){_i.sk=0},go(n){let t=d.pl[n];t.inBoat=!0,t.nophys=!0,t.follow=!1;let e=d.pl[1-n];e.follow=!1,_i.free=0,d.mode==="solo"&&d.active===n&&(t.ctl="ai",e.ctl="local",d.active=1-n,e.cy=Bt,e.yaw=Bt),e.char.belt||Qi(e.char)},crate(n,t){let e=t?Ge(.9,.5,.6,le("leather"),n,at+.27,78):Ge(1,.9,1,le("oak"),n,at+.46,78);d.prop(e),_i.cr.push({m:e,x:n,z:78,v:3+Ft()*2,r:.75})}},async setup(n){let t=_i;vh(),t.sk=-1,t.cr=[],t.free=null,t.bw=null,_i.single=!1;for(let i of n.pl)i.inBoat=!1;t.boat=n.prop(up(),!1),t.wn=[n.prop(Us(Oe(new Vi(.2,.02,8,24),le("red"),12.4,at+1.15,-22.6),0,Bt/2,0)),n.prop(Us(Oe(new Vi(.2,.02,8,24),le("red"),12.4,at+1.15,-14.4),0,Bt/2,0))];for(let i of[-22.6,-14.4])n.prop(Ge(.2,1.2,.2,le("white"),12.6,at+.6,i));t.rp=[0,1].map(()=>n.prop(Oe(new Mn(.03,.03,1,6),le("rope")))),t.lan=n.prop(pc(),!1),t.ll=Rr([0,0,0],[1,.8,.5],26,12,{world:1,pri:6}),t.lan.visible=!1,t.ll.w=0;let e=[["lady",[6.9,-2.2],0,"l"],["gent",[7.4,-1],1.4,null],["lady",[8.8,-32],2,null],["child",[8.2,-31.4],2.4,"c"],["officer",[11,-18.5],Bt/2,"o"],["stoker",[10.3,-16.6],1.6,"s"],["gent",[-9,-14],0,null],["lady",[-9.5,-13],1,null],["gent",[9.4,22],0,null],["lady",[8.6,30],2,null],["gent",[-10,40],1,null],["stoker",[9.6,50],1,null]];for(let i=0;i<e.length&&!(i>5&&i>e.length*n.q.crowd);i++){let[s,r,a,o]=e[i],l=await n.npc("q"+i,s,[r[0],at,r[1]],a,{speak:o,anim:i<4||i>5?"scared":"idle",tint:[.8+.1*(i%4),1,.8+.1*(i%3)]});i!==5&&s!=="officer"&&Qi(l.char)}n.root.position.set(0,0,0)},update(n,t){let e=n.W,i=_i,s=i.T||(i.T=0);if(n.sea.u.uAmp.value=1,i.sk<0){let l=e.tl??.07;n.tilt[0]=ee(n.tilt[0],-l,.9,t),n.tilt[1]=ee(n.tilt[1],.015,.5,t),n.tilt[2]=ee(n.tilt[2],-(e.sy??6),.9,t)}let r=e.r0||0,a=e.r1||0;if(i.bw){i.bw.x+=t*(.35+(e.rowp||0)*.9),i.boat.position.set(i.bw.x,.95+At(n.T*.9)*.05,i.bw.z-i.bw.x*.05),i.boat.rotation.set(At(n.T*.7)*.015,i.bw.a,At(n.T*.9)*.02),i.rp.forEach(c=>c.visible=!1);let l=n.pl.find(c=>c.inBoat)?.char.ph||n.T*3;for(let c of i.boat.children)if(c.name.startsWith("oar")){let u=c.name.endsWith("R")?1:-1;c.rotation.y=.45*we(l)*u,c.rotation.z=.12*At(l)*u}}else{let l=(r+a)/2,c=n.root.localToWorld(new ne(hc[0],at+2-l,hc[2]));i.boat.position.copy(c),n.root.getWorldQuaternion(i.boat.quaternion),i.boat.rotateX(En((r-a)*-.13,-.6,.6)*-1),c.y<.95&&(i.boat.position.y=.95),[r,a].forEach((u,h)=>{let f=hc[2]+(h?4.1:-4.1)*.9,p=at+3.3,m=at+2.4-u,y=i.rp[h];y.position.set(hc[0],(p+m)/2,f),y.scale.y=Fe(.1,p-m),i.wn[h].rotation.x=u*3})}for(let l of n.npcs)if(l.seat){l.free=!0;let c=i.boat.localToWorld(new ne(...l.seat));l.char.root.position.copy(n.root.worldToLocal(c));let u=n.root.getWorldQuaternion(new $e).invert().multiply(i.boat.getWorldQuaternion(new $e)).multiply(new $e().setFromAxisAngle(new ne(0,1,0),l.sy||0));l.char.root.quaternion.copy(u),l.anim="sit"}i.boat.updateMatrixWorld(!0);for(let l of n.pl)if(l.inBoat){let c=i.boat.localToWorld(new ne(0,-.8,(i.bw,1.3)));l.pos.copy(n.root.worldToLocal(c)),l.yaw=i.boat.rotation.y,!l.anim&&!l.mini&&(l.anim="sit"),l.animHold=!0,l.mini&&(l.anim=null);let u=l.char.world("handL");i.lan.visible=!0,i.lan.position.copy(u),i.lan.position.y-=.08,i.ll.p.copy(i.lan.position),i.ll.w=10}if(i.free!=null){i.free+=t;for(let l of i.cr){l.v+=t*Fe(1.2,At(-n.tilt[0])*7),l.z-=l.v*t,l.m.position.z=l.z,l.m.rotation.y+=t*.8,l.z<-60&&(l.m.visible=!1);for(let c of n.pl)!c.inBoat&&c.ctl!=="net"&&bn(c.pos.z-l.z)<.85&&bn(c.pos.x-l.x)<.8&&!l.h&&(l.h=1,c.vz=-9,c.cold=Fe(.1,c.cold-.28),n.shk=.9,lt.play("snap",{v:.7}))}}let o=i.sk>=0?i.sk:-1;if(i.sk>=0){i.sk+=t;let l=i.sk,c=l<5?At(l*29)*At(l*7)>-.3?1:.1:l<6.2&&At(l*60)>0?.5:0;if(Tt.uPow.value.x=c,l>4){let A=Ns(4,9,l);Tt.uKeyC.value.set(.01+.02*A,.014+.028*A,.022+.042*A)}if(l>5&&!i.d1&&(i.d1=1,lt.play("down")),l>8&&!i.d2){i.d2=1;for(let b of n.npcs)b.pos.z<27&&bn(b.pos.x)<16&&(b.char.root.visible=!1);lt.play("crash",{v:1.4}),n.shk=1.6;let A=n.root.localToWorld(new ne(0,14,dh));for(let b=0;b<120;b++)d.fx.emit(A.clone().add(new ne((Ft()-.5)*26,(Ft()-.5)*16,0)),new ne((Ft()-.5)*14,Ft()*9,(Ft()-.5)*14),1.4+Ft(),[9,4.4,1.4],-1,.12,.04,-6,.3);for(let b=0;b<60;b++)d.fx.emit(A.clone().add(new ne((Ft()-.5)*26,(Ft()-.5)*10,0)),new ne((Ft()-.5)*5,2+Ft()*4,(Ft()-.5)*5),5,[.12,.12,.13],.6,1.5,8,.2,.6)}let u=-.2,h=Ns(8,11.5,l),f=Ns(13,22,l),p=Ns(23,34,l),m=u*(1-h)+-.02*h-1.02*f,y=new ne(0,-2,dh+18);n.tilt[0]=m;let v=-13+h*6-f*12-p*95;n.tilt[2]=v-(y.y-(y.y*we(m)-y.z*At(m)))*0+f*-20;let g=n.lv.sets.bow,_=-.34*h-.55*Ns(10,18,l),S=new ne(0,2,dh);g.rotation.x=_;let T=S.clone().applyAxisAngle(new ne(1,0,0),_);if(g.position.copy(S).sub(T),g.position.y-=74*Ns(8.6,16,l),l>17&&(g.visible=!1),l>9&&Ft()<t*30&&l<36){let A=new ne((Ft()-.5)*30,.3,30+Ft()*50);d.fx.emit(A,new ne((Ft()-.5)*2,3+Ft()*4,(Ft()-.5)*2),2.4,[.35,.42,.46],.55,.8,4,-3,.4)}for(let A of n.npcs)!A.seat&&l>9&&(A.char.root.visible=!1);l>12&&!i.d3&&(i.d3=1,lt.play("groan",{v:2,f:44})),l>19&&!i.d4&&(i.d4=1,lt.play("groan",{v:2,f:38})),l>27&&!i.d5&&(i.d5=1,lt.play("splash",{v:2.4}),lt.loop("crowd",.25));for(let A of i.wn)A.visible=!1}else Tt.uPow.value.x=ee(Tt.uPow.value.x,.92+.08*At(n.T*11)-(At(n.T*17)*At(n.T*3.3)>.72?.4:0)*(e.st>=4?1:.4),14,t);for(let l of n.pl)l.cold=_n(1,l.cold+t*.04)},post(n){},host(n,t){let e=n.W;if(e.st===2){let i=(r,a,o)=>{let l=n.pl.find(c=>c.hold===r);l&&(l.ctl==="ai"&&(e[a]||0)>(e[o]||0)+.12||(n.set(a,_n(15,(e[a]||0)+t*.72)),Ft()<t*7&&n.cue("sfx","ratchet",{v:.7})))};i("f0","r0","r1"),i("f1","r1","r0");let s=bn((e.r0||0)-(e.r1||0));s>1.3&&!e.wr&&(n.set("wr",1),n.cue("sfx","groan",{v:.8}),n.cue("toast","Filika yat\u0131yor! Halatlar\u0131 e\u015Fitleyin.")),s<.7&&n.set("wr",0),s>2.8&&n.fail("Filika ba\u015F a\u015Fa\u011F\u0131 d\xF6nd\xFC. Halatlar e\u015Fit sal\u0131nmal\u0131yd\u0131.")}if(e.st===4){let i=n.pl[1-e.boat];n.set("tl",_n(.2,(e.tl||.1)+t*.0021)),n.set("sy",_n(13.5,(e.sy||8)+t*.095)),i.depth>1.3&&n.fail("G\xFCverte ayaklar\u0131n\u0131n alt\u0131ndan kayd\u0131."),n._c=(n._c||0)-t,n._c<0&&(n._c=Fe(.75,2-(_i.free||0)*.025),n.cue("crate",En(i.pos.x+(Ft()-.5)*4,-12.5,12.5),Ft()<.4?1:0))}},async script(n,t){let e=n.W;if(n.cue("clock","02:02"),n.set("tl",.07),n.set("sy",6),n.tilt[0]=-.07,n.tilt[2]=-6,n.cue("tp",0,9.8,at,-24,Bt),n.cue("tp",1,9,at,-23,Bt),t<1){n.cue("music","dread"),n.cue("cam",{w:1,p:[95,16,-150],p2:[75,14,-110],t0:[0,12,0],t2:[0,12,-10],d:9,f:52}),n.cue("fade",0,1.6),n.cue("title","Son I\u015F\u0131k","B\xD6L\xDCM 6"),await n.wait(3),n.cue("sfx","rocket",{}),await n.wait(2.6),await n.say("n","Burun suyun alt\u0131ndayd\u0131. I\u015F\u0131klar h\xE2l\xE2 yan\u0131yordu. A\u015Fa\u011F\u0131da birileri k\xFCrek \xE7ekmeye devam ediyordu."),n.cam(null),n.set("st",1),await n.say("o","Bu filika son \u015Fans\u0131m\u0131z! Yolcular\u0131 toplay\u0131n!"),n.obj("Yolcular\u0131 filikaya \xE7a\u011F\u0131r\u0131n. (0/2)","Yolcular\u0131 filikaya \xE7a\u011F\u0131r\u0131n. (0/2)",[6.9,at,-1.2],[8.6,at,-31]);let o=[[-.55,-.8,-1.4],[.55,-.8,-1.4],[-.55,-.8,-2.6],[.3,-.8,-2.7]],l=async(h,f)=>{for(let p of f)n.cue("npath","q"+p,[[10.2,at,h],[10.9,at,-17.4-p*.7]],2.3)},c=0,u=0;await n.until(()=>(e.p1&&!c&&(c=1,l(-8,[0,1]),n.cue("say","l","Ben biniyorum. Mantomla birlikte.",3)),e.p2&&!u&&(u=1,l(-26,[2,3]),n.cue("say","c","I\u015F\u0131klar! H\xE2l\xE2 g\xF6z k\u0131rp\u0131yorlar!",3)),c+u===1&&!n._o&&(n._o=1,n.obj("Yolcular\u0131 filikaya \xE7a\u011F\u0131r\u0131n. (1/2)",void 0,c?[8.6,at,-31]:[6.9,at,-1.2])),c&&u)),n._o=0,await n.wait(4.5),n.cue("say",null),n.cue("board")}else n.cue("fade",0,1),n.cue("board");let i,s,r=["",""];if(t<2){t<1&&n.ckpt(1),n.set("st",2),n.cue("music","tension"),n.obj("Halatlar\u0131 ayn\u0131 h\u0131zda sal\u0131n. Filika yatarsa b\u0131rak, di\u011Ferini bekle.","Halatlar\u0131 ayn\u0131 h\u0131zda sal\u0131n. Filika yatarsa b\u0131rak, di\u011Ferini bekle.",[12.2,at,-22.6],[12.2,at,-14.4]),await n.until(()=>e.r0>=5.4&&e.r1>=5.4),n.set("st",3),n.pl.forEach(u=>u.hold=null),n.cue("music","love"),n.cue("tp",0,10.9,at,-19.4,Bt),n.cue("tp",1,10.9,at,-17.9,0),n.obj("");let o={p:[7.8,at+1.6,-20.8],p2:[8.2,at+1.6,-20.3],t0:[10.9,at+1.33,-18.65],d:14,f:27,dof:.5,fill:.11};n.cue("ntp","q4",[12,at,-21.6],2.6),n.cue("ntp","q5",[12.2,at,-14.6],-.6),n.cam(o),await n.say("o","Durun! Bir ki\u015Filik yer var. Ve fener kullanmay\u0131 bilen biri laz\u0131m. Karanl\u0131kta Carpathia bizi ba\u015Fka t\xFCrl\xFC bulamaz.");let l=await n.choice(1,"Fenere kim gidecek?",['"Ben giderim. Mors benim dilim."','"Elias gitsin. O da \xF6\u011Frendi."']),c=await n.choice(0,"Fenere kim gidecek?",['"Nora gitsin. Karanl\u0131kta o konu\u015Fur."','"Ben giderim."']);i=l===0?1:0,l===0!=(c===0)&&(await n.say("o","Tart\u0131\u015Facak vakit yok! Anahtar\u0131 en iyi kullanan binsin!"),i=1),s=1-i,n.set("boat",i),d.carry={...d.carry,boat:i},await n.say(s,"I\u015F\u0131klar\u0131 birinin yakmas\u0131 laz\u0131m. Filikalar gemiyi g\xF6rmezse birbirine \xE7arpar."),await n.say(i,"Seni b\u0131rakmam."),await n.say(s,"B\u0131rakm\u0131yorsun. D\xF6rt g\xFCn boyunca seni g\xF6rmeden bildim. Bir gece daha bilirim."),await n.say(i,"O zaman s\xF6z ver. Karanl\u0131kta bir \u0131\u015F\u0131k g\xF6r\xFCrsen\u2026"),await n.say(s,"\u2026cevap veririm. K\u0131sa, uzun, k\u0131sa, k\u0131sa."),n.cue("anim",0,"hug"),n.cue("anim",1,"hug"),n.cue("hug"),await n.wait(3.4),n.cue("anim",0,null),n.cue("anim",1,null),n.cue("fade",1,.9),await n.wait(1),n.cue("launch",i),n.cue("go",i),n.cue("tp",s,10.4,at,-10,Bt),n.set("tl",.1),n.set("sy",8.5),n.cam({w:1,p:[52,3.2,-34],p2:[58,3.4,-24],t0:[14,10,-14],t2:[6,14,6],d:6,f:55}),n.cue("fade",0,1),await n.wait(5),n.cam(null),n.ckpt(2)}else i=e.carry.boat,s=1-i,n.set("boat",i),n.set("r0",5.4),n.set("r1",5.4),n.cue("launch",i),n.cue("go",i),n.cue("tp",s,10.4,at,-10,Bt),n.set("tl",.1),n.set("sy",8.5);n.set("st",4),n.cue("music","tension"),n.cue("clock","02:15"),r[s]="K\u0131\xE7a ko\u015F! Kayan sand\u0131klardan ka\xE7, su arkandan geliyor.",r[i]="K\xFCrek \xE7ek! Gemi batarken girdaptan uzakla\u015F.";let a=[null,null];a[s]=[8.5,at,78],n.obj(r[0],r[1],a[0],a[1]),n.cue("mini",i,"row",{}),await n.until(()=>n.pl[s].pos.z>75),n.set("st",5),d.carry={...d.carry,row:e.rowp||0},n.cue("mini",i,null),n.obj(""),n.cue("music",null),n.cam({follow:s,off:[1.8,.5,1.9],off2:[1.6,.5,1.6],d:6,f:36,dof:.6}),await n.say(s,"Yanmaya devam et. Biraz daha. Biraz daha\u2026"),n.cue("music","dread"),n.cue("hide",s),n.cue("sink"),n.cam({w:1,p:[150,6,40],p2:[142,6,44],t0:[0,14,10],d:9,f:52}),await n.wait(8.2),n.cam({w:1,p:[95,5,95],p2:[98,5,90],t0:[0,16,34],t2:[0,24,44],d:6.5,f:60}),await n.wait(6.5),n.cam({w:1,p:[170,4,70],p2:[176,4,74],t0:[0,38,48],t2:[0,12,48],d:20,f:46}),await n.say("n","Saat 02:20. I\u015F\u0131klar son ana kadar yand\u0131."),await n.wait(5),await n.say(i,"Elias\u2026 ".replace("Elias",s?"Nora":"Elias")+"S\xF6z verdin.",4),await n.wait(5),n.cue("fade",1,2.4),await n.wait(3),d.start(7,0)}};Object.assign(_i.fx,{board(){let n=[[-.55,-.8,-1.4],[.55,-.8,-1.4],[-.5,-.8,-2.7],[.35,-.7,-2.7]];for(let t=0;t<4;t++){let e=d.npcs.find(i=>i.name==="q"+t);e&&(e.seat=n[t],e.sy=Bt,e.path=null)}},hug(){let n=d.pl[0],t=d.pl[1];n.pos.set(10.9,at,-18.85),t.pos.set(10.9,at,-18.45),n.yaw=Bt,t.yaw=0,n.ikf=e=>{let i=t.char.world("chest");e.ik.R=i.clone().add(d.root.localToWorld(new ne(.06,.02,.12)).sub(d.root.localToWorld(new ne))),e.ik.L=i.clone().add(d.root.localToWorld(new ne(-.1,-.14,.12)).sub(d.root.localToWorld(new ne)))},t.ikf=e=>{let i=n.char.world("chest");e.ik.R=i.clone().add(new ne(-.08,.1,-.19)),e.ik.L=i.clone().add(new ne(.1,.02,-.19))}},launch(n){_i.bw={x:26,z:-20,a:-Bt/2+.15}},hide(n){d.pl[n].hidden=!0,d.pl[n].char.root.visible=!1}});var Ar={pack:"ship",sea:!0,name:"Son Sinyal",amb:[.0045,.007,.012],ambUp:[.006,.01,.018],fog:[.007,.012,.022,.012],expo:2.2,layer:[0,0,0],cold:!0,nophys:!0,noswap:!0,nopush:!0,nofollow:!0,breath:!0,dist:3.4,loops:{sea:.6,wind:.4},inter:[],act:ks,async setup(n){let t=Ar;n.lv.group.visible=!1,n.lv.lamps=[],n.lv.boxes=[],n.lv.ramps=[],Tt.uKeyC.value.set(.008,.012,.02);let e=n.W.carry?.boat??1;t.B=e,t.S=1-e,t.win=0,t.dw=0,t.boat=n.prop(up()),t.raft=n.prop(new Ce),t.raft.add(Ge(2.4,.16,1.5,le("oak"),0,0,0),Ge(2.2,.1,.14,le("white"),0,.1,.6),Ge(.14,.1,1.3,le("white"),.9,.1,0));let i=n.pl[e],s=n.pl[t.S],r=2.2;i.pos.set(At(r)*135,.15,we(r)*135),i.yaw=1.2,i.cy=1.2,s.pos.set(0,.05,0),s.yaw=Bt,s.cy=Bt+.4,s.cp=-.2,s.char.belt||Qi(s.char),s.char.shiver=1,s.char.u.uPale.value=1,s.char.u.uSoak.value=1,s.soak=1,n.mode==="solo"&&(d.active=e,i.ctl="local",s.ctl="ai"),t.ice=[];let a=(()=>{let l=77;return()=>(l=l*16807%2147483647)/2147483647})();for(let l=0;l<34;l++){let c=1.2+a()*3.4,u=a()*6.28,h=16+a()*125,f=fc([c,c*.7,c],a()*20,2);f.position.set(At(u)*h,-c*.15,we(u)*h),!(ss(f.position.x-i.pos.x,f.position.z-i.pos.z)<9)&&(n.prop(f),t.ice.push([f.position.x,f.position.z,c*1.05]))}for(let l=0;l<26;l++){let c=Ge(.3+a()*1.2,.08,.2+a()*.7,l%3?le("oak"):le("white"),(a()-.5)*60,.02,(a()-.5)*60);c.rotation.y=a()*6,n.prop(c)}t.big=[[260,-300,60,48],[-320,-220,80,60],[120,-520,120,80],[-160,420,90,55],[420,120,70,60]].map(([l,c,u,h],f)=>{let p=fc([u,h,u*.8],f+3.3,4);return p.position.set(l,-4,c),p.visible=!1,n.prop(p)}),t.lb=n.prop(pc()),t.ls=n.prop(pc()),t.lb.position.y=t.ls.position.y=-50,t.l1=Rr([0,0,0],[1,.8,.5],9,11,{pri:6}),t.l2=Rr([0,0,0],[1,.86,.6],0,30,{pri:20}),t.gl=n.prop(Oe(new Ci(1,1),new Ve({transparent:!0,depthWrite:!1,blending:pa,uniforms:{k:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);float d=-m.z;m.xy+=position.xy*(1.2+d*.11);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 v;uniform float k;void main(){float r=length(v);float a=exp(-r*r*26.)*2.4+exp(-r*7.)*.35+exp(-abs(v.y)*42.)*exp(-abs(v.x)*3.)*.35;gl_FragColor=vec4(vec3(1.,.74,.42)*a*k*(1.-smoothstep(.7,1.,r)),1.);}"})));let o=[["lady",[-.55,-.8,-1.5]],["gent",[.55,-.8,-1.5]],["lady",[-.5,-.8,-2.7]],["child",[.35,-.7,-2.7]]];for(let l=0;l<4;l++){let c=await n.npc("b"+l,o[l][0],[0,0,0],Bt,{anim:"sit",tint:[.8+.1*l,1,.9]});Qi(c.char),c.seat=o[l][1],c.free=!0,l===3&&(n.speak.c=c)}t.ship=null},update(n,t){let e=n.W,i=Ar,s=n.pl[i.B],r=n.pl[i.S],a=n.T;if(s.dist=4.6,s.ctl!=="net"){let u=s.I||{},h=0,f=0;if(s.ctl==="ai"){let m=-s.pos.x,y=-s.pos.z,g=(Math.atan2(-m,-y)-s.yaw+Bt*3)%(2*Bt)-Bt;f=En(-g*2,-1,1),h=e.st===1?.8:0}else e.st===1&&(h=En(-(u.my||0),-.5,1),f=u.mx||0);s.bv=ee(s.bv||0,h*3.1,.7,t),s.bt=ee(s.bt||0,-f*.55,2,t),s.yaw+=s.bt*t,s.ctl==="local"&&!n.cine&&(s.cy+=s.bt*t),s.pos.x-=At(s.yaw)*s.bv*t,s.pos.z-=we(s.yaw)*s.bv*t,s.vx=s.vz=0;for(let[m,y,v]of i.ice){let g=s.pos.x-m,_=s.pos.z-y,S=ss(g,_);S<v+2&&(s.pos.x=m+g/S*(v+2),s.pos.z=y+_/S*(v+2),s.bv>1.2&&(s.bv=-.6,lt.play("snap",{v:.7}),n.shk=.7,s.cold=Fe(.2,s.cold-.1)))}let p=ss(s.pos.x,s.pos.z);p>190&&(s.pos.x*=190/p,s.pos.z*=190/p)}s.sp=0,s.pos.y=.15+At(a*.9)*.05,s.anim="row",s.animHold=!0,s.bv<.15&&s.ctl!=="net"?s.anim="sit":s.char.ph+=t*2.4,i.boat.position.set(s.pos.x,s.pos.y+.8,s.pos.z),i.boat.rotation.set(At(a*.7)*.02,s.yaw,At(a*.9)*.025),i.boat.translateZ(-1.3),i.boat.updateMatrixWorld(!0);for(let u of i.boat.children)if(u.name.startsWith("oar")){let h=u.name.endsWith("R")?1:-1;u.rotation.y=.45*we(s.char.ph)*h,u.rotation.z=.12*At(s.char.ph)*h}for(let u of n.npcs)u.seat&&(u.char.root.position.copy(i.boat.localToWorld(new ne(...u.seat))),u.char.root.rotation.set(0,s.yaw+Bt,0));if(r.pos.set(At(a*.3)*.1,.1+At(a*.8)*.05,0),r.anim=e.met?"sit":"raft",r.animHold=!0,r.vx=r.vz=r.sp=0,e.met||(r.yaw=Bt),i.raft.position.set(r.pos.x,r.pos.y-.08,-.35),i.raft.rotation.set(At(a*.8)*.03,.1,At(a*.6)*.03),e.met){let u=i.boat.localToWorld(new ne(0,-.8,.35));r.pos.copy(u),r.yaw=s.yaw+Bt}if(r.ctl==="local"&&e.st===1&&!n.cine){let u=r.I||{},h=!!u.held;h!==r._h&&(r._h=h,n.act("lamp",r.role,h?1:0),h?lt.morseOn():lt.morseOff()),(u.left&&r._k!==1||u.right&&r._k!==2)&&(r._k=u.left?1:2,r.cold=_n(1,r.cold+.035)),r.cold=Fe(0,r.cold-t*(h?.012:.0095)*(e.carry?.belts?.8:1.1)),r.cold<=.02&&n.act("lost")}let o=r.char.world("handR");i.ls.position.copy(o);let l=e.lamp?1:0;i.l2.p.copy(o),i.l2.w=l*120*(e.met?.2:1),i.gl.position.copy(o),i.gl.material.uniforms.k.value=ee(i.gl.material.uniforms.k.value,l*(e.met?0:1.6),24,t);let c=s.char.world("chest");if(i.lb.position.copy(c).add(new ne(At(s.yaw)*-.38,-.42,we(s.yaw)*-.38)),i.l1.p.copy(i.lb.position),r.char.shiver=e.met?.4:1,e.met&&(r.char.u.uPale.value=ee(r.char.u.uPale.value,.2,.1,t)),e.dawn){i.dw=_n(1,i.dw+t*.09);let u=Ns(0,1,i.dw);n.sky.u.uDawn.value=u,n.sea.u.uDawn.value=u,Tt.uKeyD.value.set(.35,.22,-1).normalize(),Tt.uKeyC.value.set(.008+.62*u,.012+.3*u,.02+.17*u),Tt.uAmb.value.set(.0045+.05*u,.007+.055*u,.012+.075*u),Tt.uAmbUp.value.set(.006+.06*u,.01+.08*u,.018+.13*u),Tt.uFog.value.set(.007+.2*u,.012+.13*u,.022+.13*u,.012-.0108*u),n.expo=2.2-1.1*u,i.big.forEach(h=>h.visible=!0),i.l1.w=9*(1-u)}},fx:{carp(){let n=new Ce,t=new lr([[-85,0],[80,0],[92,11],[60,10],[-78,10],[-90,12]].map(s=>new st(...s))),e=Oe(new oa(t,{depth:18,bevelEnabled:!1}),le("black"),0,0,-9);n.add(e,Ge(84,6,14,le("white"),-4,13,0),Ge(50,3,11,le("white"),0,17.5,0),Oe(new Mn(2.6,2.6,19,20),le("red"),2,27,0),Oe(new Mn(2.7,2.7,4,20),le("black"),2,37,0));for(let s of[62,38,-38,-66])n.add(Oe(new Mn(.2,.4,36,6),le("oak"),s,26,0));for(let s=0;s<34;s++)n.add(Ge(.7,.7,.2,le("win"),-70+s*4.2,7,9.1),Ge(1,1,.2,le("win"),-42+s*2.3,13.5,7.1));n.rotation.y=-.5;let i=d.pl[Ar.B].pos;n.position.set(i.x+130,0,i.z-300),d.prop(n),Ar.cp=n}},async script(n,t){let e=n.W,i=Ar.B,s=1-i,r=["Elias","Nora"];if(n.set("lamp",0),n.cue("clock","03:10"),n.cue("music","hymn"),t<1){n.cue("cam",{w:1,p:[9,2.2,9],p2:[4,1.4,4.6],t0:[0,.6,0],d:12,f:42,dof:.4}),n.cue("fade",0,3),await n.wait(1),n.cue("title","Son Sinyal","B\xD6L\xDCM 7"),await n.wait(4.6),await n.say("n","Deniz yeniden cam gibiydi. Y\u0131ld\u0131zlar yeniden iki kez parl\u0131yordu."),await n.say(s,"K\u0131sa\u2026 uzun\u2026 k\u0131sa\u2026 k\u0131sa.");let g=n.pl[i].pos;n.cam({w:1,p:[g.x+5,2.4,g.z+4],p2:[g.x+4,2.1,g.z+3.4],t0:[g.x,.9,g.z],d:8,f:46,dof:.4}),await n.say(i,"Geri d\xF6n\xFCyoruz."),await n.say("n","Kimse k\xFCrekleri b\u0131rakmad\u0131. Kimse itiraz etmedi."),n.cam(null),n.ckpt(1)}else n.cue("fade",0,1.5);n.set("st",1);let a=["",""];a[i]=`Karanl\u0131kta ${r[s]}\u2019${s?"n\u0131n":"\u0131n"} \u0131\u015F\u0131\u011F\u0131n\u0131 ara. K\xFCrek: ileri. D\xF6n\xFC\u015F: sa\u011F, sol. Buzlara \xE7arpma.`,a[s]="I\u015F\u0131\u011F\u0131 yakmak i\xE7in bas\u0131l\u0131 tut. Is\u0131nmak i\xE7in s\u0131rayla sola ve sa\u011Fa bas.",n.obj(a[0],a[1]);let o=0,l=0,c=0;n.waits={lost:()=>n.set("lost",1)};let u=[];for(let g of"GEL"){for(let _ of Sn[g])u.push([1,_==="."?.3:.9],[0,.3]);u.push([0,.7])}u.push([0,3.2]);let h=0,f=0;await n.until(g=>{o+=g,n.isAI(s)&&(f+=g,f>u[h][1]&&(f=0,h=(h+1)%u.length,n.set("lamp",u[h][0])));let _=ss(n.pl[i].pos.x,n.pl[i].pos.z);return c<1&&o>35&&(c=1,n.cue("say","c","Orada! Y\u0131ld\u0131zlardan biri g\xF6z k\u0131rpt\u0131!",4)),c<2&&_<55&&(c=2,n.cue("say",i,"Uzun, uzun, k\u0131sa\u2026 Bu bir G. Bu "+r[s]+"!",4),n.cue("music","love")),(c===1&&o>40||c===2&&_<45)&&n.cue,o>300&&n.set("lost",1),_<4.6||e.lost}),n.cue("say",null),n.set("st",2),n.obj("");let p=!e.lost;if(n.set("lamp",0),p){n.cue("fade",1,.8),await n.wait(1),n.set("met",1),n.cue("fade",0,1.2);{let g=n.pl[i].yaw,_=g+1.15;n.cam({follow:i,off:[At(_)*3.1,.95,we(_)*3.1],off2:[At(_+.15)*2.7,.8,we(_+.15)*2.7],d:16,f:36,dof:.5,fill:.07})}await n.say(i,"Buldum seni. Buldum seni."),await n.say(s,"L harfini\u2026 geciktirdin."),await n.say(i,"Bilerek. Tan\u0131yas\u0131n diye.")}else n.cue("music","hymn"),await n.say("n","I\u015F\u0131k bir kez daha yand\u0131. Sonra yanmad\u0131."),n.cue("fade",1,1.6),await n.wait(1.8);n.set("dawn",1),n.cue("carp"),n.cue("music","dawn"),n.cue("clock","04:10");let m=n.pl[i].pos;n.cue("fade",0,2),n.cam({w:1,p:[m.x-9,3.4,m.z+13],p2:[m.x-12,5.5,m.z+20],t0:[m.x+6,3,m.z-10],t2:[m.x+20,8,m.z-60],d:22,f:52}),await n.wait(5),n.cue("sfx","horn",{d:3.4}),await n.say("n","Carpathia, sabaha kar\u015F\u0131 buzlar\u0131n aras\u0131ndan \xE7\u0131kt\u0131. Rotas\u0131n\u0131 bir Mors vuru\u015Funa g\xF6re \xE7izmi\u015Fti.");let y=e.carry||{};p?(await n.say("n","New York\u2019ta bir sabah, bir telsiz istasyonunun cam\u0131na vuruldu. Uzunlar\u0131 biri, k\u0131salar\u0131 di\u011Feri vuruyordu."),await n.say("n","Kap\u0131 a\xE7\u0131ld\u0131.")):(await n.say("n","New York\u2019taki istasyonda her gece, saat ikiyi yirmi ge\xE7e, biri \xFC\xE7 harf g\xF6nderirdi. GEL."),await n.say("n","Baz\u0131 geceler, parazitin i\xE7inden, sonuncusu biraz geciken bir L gelirdi.")),n.cue("fade",1,2.4),await n.wait(2.6);let v=g=>g==null?"\u2013":"%"+Math.round((g||0)*100);n.cue("end",{s:p?"SON 1 / 2":"SON 2 / 2",t:p?"\u0130ki I\u015F\u0131k":"Geciken L",b:`<p>${p?"Karanl\u0131kta birbirinizi buldunuz.":"Bu kez \u0131\u015F\u0131k s\xF6nd\xFC. Belki bir dahaki gece."}</p><dl><dt>Vals uyumu</dt><dd>${v(y.dance)}</dd><dt>Sinyal netli\u011Fi</dt><dd>${v(y.signal)}</dd><dt>\u0130kna edilen yolcular</dt><dd>${y.persuaded||0} / 3</dd><dt>Koridordan kurtar\u0131lanlar</dt><dd>${y.saved||0} / 3</dd><dt>Can yelekleri</dt><dd>${y.belts?"Bulundu":"Bulunamad\u0131"}</dd></dl>`})}},Ua=[null,Tr,fh,dc,ph,mh,_i,Ar],dp={...gh,loops:{sea:.4,wind:.15},setup(n){vh(),n.sea.u.uWake.value.set(0,0,0,1),n.pl.forEach(t=>t.char.root.visible=!1),n.pl.forEach(t=>t.pos.set(0,-90,0))},idle(n,t){n.sea.u.uOff.value.y-=t*10.5,hp(t),n.fx.flush(),n.pl.forEach(e=>e.char.root.visible=!1)},menuCam(n,t){let e=n.T*.022+.35,i=.75+.5*At(e),s=205-55*we(e*1.7);t.position.set(At(i)*s*.75,9+7*(1+At(e*1.3)),-we(i)*s),t.up.set(0,1,0),t.lookAt(-34*we(i)-10,17,-30),t.fov=40}};Da();Na();Pa();Ps();var vc=new URLSearchParams(location.search);window.G=d;vc.has("bot")&&Promise.resolve().then(()=>(bp(),_p)).then(n=>{window.B=n,window.playMode=_c});vc.get("view")?Zf(vc):w_();async function w_(){qt.init(),d.CH=[{...dp},...Ua.slice(1)];let n=(t,e)=>{Kt("#ldb").style.width=t+"%",Kt("#ldt").textContent=e};try{n(8,"Dokular y\xFCkleniyor\u2026"),await d.boot(),n(35,"Yolcular gemiye biniyor\u2026"),await Promise.all(["gent","lady","officer","stoker","child"].map(ah)),n(60,"Gemi suya iniyor\u2026"),await Cs("ship"),n(80,"Lambalar yak\u0131l\u0131yor\u2026"),Cs("boiler"),await wp()}catch(t){console.error(t),n(100,"Y\xFCklenemedi: "+t.message)}}async function wp(){d.over=!1,d.paused=!1,d.tok++,d.tasks.forEach(n=>n.no(0)),d.tasks=[],d.net?.close(),d.net=null,d.menu=!0,d.ch=0,qt.say(null),qt.bars(0),Kt("#fade").style.opacity=0,Kt("#choice").classList.remove("on"),await d.load(0),d.menu=!0;{let n=yc();Kt("#bcont").hidden=!n,n&&(Kt("#scont").textContent=Ep(n))}qt.screen("s-main"),lt.music("menu"),document.exitPointerLock?.()}var Sp=()=>{lt.init();let n=dn.get("opt",{});lt.setVol(n.vm??.7,n.vs??.9)};addEventListener("pointerdown",Sp,{capture:!0});addEventListener("keydown",Sp,{capture:!0});var xc=null,yc=()=>{let n=dn.get("save",null);return n&&Ua[n.ch]?n:null},Ep=n=>`B\xF6l\xFCm ${n.ch} \xB7 ${Ua[n.ch].name}`,_c=(n,t,e,i=0,s=null)=>{d.menu=!1,d.over=!1,d.active=t,d.host=!0,d.carry={boat:1,...s||(e>1?dn.get("carry",{}):{})},d.setRoles(n),qt.screen(null),d.lockMouse(),d.start(e,i)},Th=(n,t=1)=>{if(xc={mode:n,ch:t},n==="split"){_c("split",0,t);return}Kt("#pkm").textContent="TEK BA\u015EINA",Kt("#pkh").textContent="Oyun s\u0131ras\u0131nda Tab ile istedi\u011Fin zaman di\u011Fer karaktere ge\xE7ebilirsin.",qt.screen("s-pickl")},S_={cont(){let n=yc();n&&(n.mode==="net"?(He.res=!0,Ah("host")):_c(n.mode,n.mode==="solo"?n.role:0,n.ch,n.cp,n.carry))},last(){d.pause(!1),d.host?d.start(d.ch,d.W.cp||0):qt.toast("Kontrol noktas\u0131na yaln\u0131z oday\u0131 kuran d\xF6nebilir.")},split:()=>Th("split"),solo:()=>Th("solo"),back(){d.menu&&d.net&&(d.net.close(),d.net=null,He.peer=!1),qt.screen(d.menu?"s-main":"s-pause")},set:()=>qt.screen("s-set"),how:()=>qt.screen("s-how"),chap(){let n=Kt("#chl");n.innerHTML="";let t=dn.get("ch",1);Ua.slice(1).forEach((e,i)=>{let s=Qn("li","","",n),r=Qn("button","",`<i>${i+1}</i>${e.name}`,s);r.disabled=i+1>t&&!vc.has("all"),r.onclick=()=>{qt.screen(null);let a=E_(i+1)}}),qt.screen("s-chap")},resume:()=>d.pause(!1),retry(){d.pause(!1),d.host?d.start(d.ch,0):qt.toast("B\xF6l\xFCm\xFC yaln\u0131z oday\u0131 kuran yeniden ba\u015Flatabilir.")},quit:()=>wp(),host:()=>Ah("host"),joinui(){Kt("#je").textContent="",qt.screen("s-join"),Kt("#jc").focus()},start(){if(!d.host)return;let n=He.role;d.net.send({t:"go",role:1-n});let t=Kt("#lbck").checked&&yc();Tp(n,t?t.ch:1,t?t.cp:0,t?t.carry:null)}};function E_(n){xc={ch:n};let t=Kt("#chl");t.innerHTML="";for(let[e,i]of[["split","Ayn\u0131 bilgisayarda iki ki\u015Fi"],["solo","Tek ba\u015F\u0131na"]]){let s=Qn("li","","",t);Qn("button","",`<i>\u203A</i>${i}`,s).onclick=()=>Th(e,n)}qt.screen("s-chap")}document.addEventListener("click",n=>{let t=n.target.closest("[data-a]");t&&S_[t.dataset.a]?.();let e=n.target.closest("[data-l]");e&&_c(xc.mode,+e.dataset.l,xc.ch);let i=n.target.closest("[data-r]");i&&d.host&&He.on&&(He.role=+i.dataset.r,gc())});Kt("#cv").addEventListener("click",()=>d.lockMouse());document.addEventListener("pointerlockchange",()=>{});var He={role:0,on:!1,peer:!1,code:""},gc=()=>{Kt("#code").textContent=He.code||"\xB7\xB7\xB7\xB7",document.querySelectorAll("[data-r]").forEach(t=>t.classList.toggle("on",+t.dataset.r===He.role)),Kt("#lbs").textContent=He.peer?d.host?`Arkada\u015F\u0131n geldi. Sen ${Ni[He.role]}, o ${Ni[1-He.role]}.`:`Odadas\u0131n. Sen ${Ni[He.role]} olacaks\u0131n. Oda sahibinin ba\u015Flatmas\u0131n\u0131 bekle.`:"Arkada\u015F\u0131n bekleniyor\u2026";let n=Kt("#lbgo");n.disabled=!He.peer,n.style.display=d.host?"":"none",d.host&&He.peer&&d.net?.send({t:"role",role:1-He.role})};function Tp(n,t,e=0,i=null){d.menu=!1,d.over=!1,d.active=n,d.setRoles("net"),d.carry={boat:1,...i},qt.screen(null),d.lockMouse(),d.peerReady=!1,d.host&&d.start(t,e)}function Ah(n,t){d.net?.close();let e=new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws"),i={send:s=>e.readyState===1&&e.send(JSON.stringify(s)),close(){e.onclose=null,e.close()}};d.net=i,He.on=!0,He.peer=!1,e.onerror=()=>{Kt("#je").textContent="Sunucuya ba\u011Flan\u0131lamad\u0131."},e.onopen=()=>i.send(n==="host"?{t:"host"}:{t:"join",code:t}),e.onclose=()=>{d.menu||(qt.toast("Sunucu ba\u011Flant\u0131s\u0131 koptu."),Mp()),d.net=null},e.onmessage=async s=>{let r=JSON.parse(s.data);switch(r.t){case"err":Kt("#je").textContent=r.m;break;case"room":He.code=r.code,d.host=r.slot===0,He.role=d.host?0:1,qt.screen("s-lobby");{let a=d.host&&yc();Kt("#lbc").hidden=!a,a&&(Kt("#lbcs").textContent="("+Ep(a)+")"),Kt("#lbck").checked=!!(a&&He.res),He.res=!1}if(gc(),d.host)try{let a=await(await fetch("/api/info")).json(),o=location.hostname==="localhost"||location.hostname==="127.0.0.1"?a.lan.map(l=>`http://${l}:${a.port}`):[location.origin];Kt("#lbi").innerHTML=`Arkada\u015F\u0131n <b>${o.join("</b> ya da <b>")}</b> adresini a\xE7\u0131p bu kodu girsin.`}catch{}else Kt("#lbi").textContent="";break;case"peer":if(He.peer=!!r.on,d.menu)gc();else if(!r.on)qt.toast("Arkada\u015F\u0131n ayr\u0131ld\u0131. Karakterini yapay zek\xE2 s\xFCrd\xFCr\xFCyor."),Mp();else if(d.host){d.net=i,d.mode="net";let a=d.active;d.pl[1-a].ctl="net",d.pl[1-a].net=null,i.send({t:"go",role:1-a}),qt.toast("Arkada\u015F\u0131n geri d\xF6nd\xFC."),d.start(d.ch,d.W.cp||0)}break;case"role":He.role=r.role,gc();break;case"go":Tp(r.role,1);break;case"load":d.W={cp:r.cp},d.carry=r.carry||{},d.ldg=!0,r.W&&Object.assign(d.W,r.W),d.pre=[],await d.load(r.ch),d.ch=r.ch,d.ldg=!1;for(let a of d.pre)a();d.pre=[];break;case"rdy":d.peerReady=!0;break;case"s":{let a=d.pl[1-d.active];if(a.ctl!=="net")break;let o=a.net??={p:a.pos.clone()};o.p.set(...r.p),o.y=r.y,o.s=r.s,o.h=r.h,o.an=r.an,o.cy=r.cy;break}case"w":Object.assign(d.W,r.d);break;case"c":{let a=()=>d.doCue(r.n,r.a);d.ldg?d.pre.push(a):a();break}case"a":d.host&&d.onAct(r.id,r.role,r.v);break;case"skip":d.skip=!0;break}}}function Mp(){d.net=null,d.mode="solo",d.host=!0,d.pl[1-d.active].ctl="ai",d.start(d.ch,d.W.cp||0)}Kt("#jf").onsubmit=n=>{n.preventDefault(),Kt("#je").textContent="",Ah("join",Kt("#jc").value)};var Cr={br:1,ms:1,vm:.7,vs:.9,...dn.get("opt",{})};Kt("#q").value=dn.get("q",2);Kt("#q").onchange=n=>d.setQ(+n.target.value);for(let n of["br","ms","vm","vs"]){let t=Kt("#"+n);t.value=Cr[n],t.oninput=()=>{Cr[n]=+t.value,dn.set("opt",Cr),d.opt={...d.opt,...Cr},lt.setVol(Cr.vm,Cr.vs)}}
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
//# sourceMappingURL=game.js.map
