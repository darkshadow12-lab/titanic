var G0=Object.create;var mu=Object.defineProperty;var V0=Object.getOwnPropertyDescriptor;var H0=Object.getOwnPropertyNames;var W0=Object.getPrototypeOf,X0=Object.prototype.hasOwnProperty;var fi=(n,e,t)=>()=>{if(t)throw t[0];try{return n&&(e=n(n=0)),e}catch(i){throw t=[i],i}};var q0=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Yr=(n,e)=>{for(var t in e)mu(n,t,{get:e[t],enumerable:!0})},Y0=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of H0(e))!X0.call(n,s)&&s!==t&&mu(n,s,{get:()=>e[s],enumerable:!(i=V0(e,s))||i.enumerable});return n};var Ef=(n,e,t)=>(t=n!=null?G0(W0(n)):{},Y0(e||!n||!n.__esModule?mu(t,"default",{value:n,enumerable:!0}):t,n));function $0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function J0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function mr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){let n=mr("canvas");return n.style.display="block",n}function Ch(...n){let e="THREE."+n.shift();gr?gr("log",e,...n):console.log(e,...n)}function Vp(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=Vp(n);let e="THREE."+n.shift();if(gr)gr("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Vp(n);let e="THREE."+n.shift();if(gr)gr("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function vi(...n){let e=n.join(" ");e in Af||(Af[e]=!0,Xe(...n))}function Hp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Us(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[t&63|128]+hn[t>>8&255]+"-"+hn[t>>16&255]+hn[t>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function Z0(n,e){return(n%e+e)%e}function vu(n,e,t){return(1-t)*n+t*e}function dl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Rh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function j0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Q0(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Rh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}function eg(){let n={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=dr(s.r),s.g=dr(s.g),s.b=dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?sa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ni]:{primaries:e,whitePoint:i,transfer:sa,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Rf,fromXYZ:Pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),n}function Di(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}function xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}function Tu(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}function ku(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ss.fromArray(n,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=e.dot(Ss),l=t.dot(Ss),u=i.dot(Ss);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}function vg(n,e,t,i,s,r,a,o){let c;if(e.side===an?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===si,o),c===null)return null;ko.copy(o),ko.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(ko);return l<t.near||l>t.far?null:{distance:l,point:ko.clone(),object:n}}function Do(n,e,t,i,s,r,a,o,c,l){n.getVertexAttribute("position",o,Eo),n.getVertexAttribute("position",c,Ao),n.getVertexAttribute("position",l,Co);let u=vg(n,e,t,i,Eo,Ao,Co,Wf);if(u){let h=new L;ca.getBarycoord(Wf,Eo,Ao,Co,h),s&&(n.getVertexAttribute("uv",o,Ro),n.getVertexAttribute("uv",c,Po),n.getVertexAttribute("uv",l,Io),u.uv=new re().addScaledVector(Ro,h.x).addScaledVector(Po,h.y).addScaledVector(Io,h.z)),r&&(n.getVertexAttribute("uv1",o,Ro),n.getVertexAttribute("uv1",c,Po),n.getVertexAttribute("uv1",l,Io),u.uv1=new re().addScaledVector(Ro,h.x).addScaledVector(Po,h.y).addScaledVector(Io,h.z)),a&&(n.getVertexAttribute("normal",o,Gf),n.getVertexAttribute("normal",c,Vf),n.getVertexAttribute("normal",l,Hf),u.normal=new L().addScaledVector(Gf,h.x).addScaledVector(Vf,h.y).addScaledVector(Hf,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new L,materialIndex:0};ca.getNormal(Eo,Ao,Co,f.normal),u.face=f,u.barycoord=h}return u}function Ph(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,p*=u,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}function Qf(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function xg(n,e){let t=1-n;return t*t*e}function bg(n,e){return 2*(1-n)*n*e}function Sg(n,e){return n*n*e}function ta(n,e,t,i){return xg(n,e)+bg(n,t)+Sg(n,i)}function Mg(n,e){let t=1-n;return t*t*t*e}function wg(n,e){let t=1-n;return 3*t*t*n*e}function Tg(n,e){return 3*(1-n)*n*n*e}function Eg(n,e){return n*n*n*e}function na(n,e,t,i,s){return Mg(n,e)+wg(n,t)+Tg(n,i)+Eg(n,s)}function Ag(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=qp(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Lg(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let u=o,h=c;for(let f=t;f<s;f+=t){let p=n[f],m=n[f+1];p<o&&(o=p),m<c&&(c=m),p>u&&(u=p),m>h&&(h=m)}l=Math.max(u-o,h-c),l=l!==0?32767/l:0}return ba(r,a,t,o,c,l,0),a}function qp(n,e,t,i,s){let r;if(s===Hg(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=ep(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=ep(a/i|0,n[a],n[a+1],r);return r&&wr(r,r.next)&&(Ma(r),r=r.next),r}function Ls(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(wr(t,t.next)||Ft(t.prev,t,t.next)===0)){if(Ma(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function ba(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Fg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(r?Rg(n,i,s,r):Cg(n)){e.push(c.i,n.i,l.i),Ma(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Pg(Ls(n),e),ba(n,e,t,i,s,r,2)):a===2&&Ig(n,e,t,i,s,r):ba(Ls(n),e,t,i,s,r,1);break}}}function Cg(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,u=Math.min(s,r,a),h=Math.min(o,c,l),f=Math.max(s,r,a),p=Math.max(o,c,l),m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=h&&m.y<=p&&ea(s,o,r,c,a,l,m.x,m.y)&&Ft(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rg(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ft(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,u=s.y,h=r.y,f=a.y,p=Math.min(o,c,l),m=Math.min(u,h,f),_=Math.max(o,c,l),v=Math.max(u,h,f),g=Ju(p,m,e,t,i),x=Ju(_,v,e,t,i),w=n.prevZ,T=n.nextZ;for(;w&&w.z>=g&&T&&T.z<=x;){if(w.x>=p&&w.x<=_&&w.y>=m&&w.y<=v&&w!==s&&w!==a&&ea(o,u,c,h,l,f,w.x,w.y)&&Ft(w.prev,w,w.next)>=0||(w=w.prevZ,T.x>=p&&T.x<=_&&T.y>=m&&T.y<=v&&T!==s&&T!==a&&ea(o,u,c,h,l,f,T.x,T.y)&&Ft(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;w&&w.z>=g;){if(w.x>=p&&w.x<=_&&w.y>=m&&w.y<=v&&w!==s&&w!==a&&ea(o,u,c,h,l,f,w.x,w.y)&&Ft(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;T&&T.z<=x;){if(T.x>=p&&T.x<=_&&T.y>=m&&T.y<=v&&T!==s&&T!==a&&ea(o,u,c,h,l,f,T.x,T.y)&&Ft(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Pg(n,e){let t=n;do{let i=t.prev,s=t.next.next;!wr(i,s)&&$p(i,t,t.next,s)&&Sa(i,s)&&Sa(s,i)&&(e.push(i.i,t.i,s.i),Ma(t),Ma(t.next),t=n=s),t=t.next}while(t!==n);return Ls(t)}function Ig(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&zg(a,o)){let c=Kp(a,o);a=Ls(a,a.next),c=Ls(c,c.next),ba(a,e,t,i,s,r,0),ba(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Lg(n,e,t,i){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=qp(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(Bg(l))}s.sort(kg);for(let r=0;r<s.length;r++)t=Dg(s[r],t);return t}function kg(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Dg(n,e){let t=Ng(n,e);if(!t)return e;let i=Kp(t,n);return Ls(i,i.next),Ls(t,t.next)}function Ng(n,e){let t=e,i=n.x,s=n.y,r=-1/0,a;if(wr(n,t))return t;do{if(wr(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>r&&(r=h,a=t.x<t.next.x?t:t.next,h===i))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,c=a.x,l=a.y,u=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Yp(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){let h=Math.abs(s-t.y)/(i-t.x);Sa(t,n)&&(h<u||h===u&&(t.x>a.x||t.x===a.x&&Ug(a,t)))&&(a=t,u=h)}t=t.next}while(t!==o);return a}function Ug(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function Fg(n,e,t,i){let s=n;do s.z===0&&(s.z=Ju(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Og(s)}function Og(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function Ju(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Bg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Yp(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function ea(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&Yp(n,e,t,i,s,r,a,o)}function zg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Gg(n,e)&&(Sa(n,e)&&Sa(e,n)&&Vg(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||wr(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function wr(n,e){return n.x===e.x&&n.y===e.y}function $p(n,e,t,i){let s=Oo(Ft(n,e,t)),r=Oo(Ft(n,e,i)),a=Oo(Ft(t,i,n)),o=Oo(Ft(t,i,e));return!!(s!==r&&a!==o||s===0&&Fo(n,t,e)||r===0&&Fo(n,i,e)||a===0&&Fo(t,n,i)||o===0&&Fo(t,e,i))}function Fo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Oo(n){return n>0?1:n<0?-1:0}function Gg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&$p(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Sa(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function Vg(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Kp(n,e){let t=Zu(n.i,n.x,n.y),i=Zu(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function ep(n,e,t,i){let s=Zu(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ma(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Zu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Hg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}function tp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function np(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}function Xg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Fs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(ip(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(ip(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function mn(n){let e={};for(let t=0;t<n.length;t++){let i=Fs(n[t]);for(let s in i)e[s]=i[s]}return e}function ip(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function qg(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ih(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}function cr(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Bo(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}function Zp(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Kg(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Jg(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=Zp(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let c=Kg(r,e,t,i,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}function sp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function rp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}function ap(n){try{let e=n.slice(n.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function Dh(n,e,t,i){let s=rv(i);switch(t){case _h:return n*e;case bh:return n*e/s.components*s.byteLength;case kc:return n*e/s.components*s.byteLength;case is:return n*e*2/s.components*s.byteLength;case Dc:return n*e*2/s.components*s.byteLength;case xh:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case Nc:return n*e*4/s.components*s.byteLength;case Na:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fc:case Bc:return Math.max(n,16)*Math.max(e,8)/4;case Uc:case Oc:return Math.max(n,8)*Math.max(e,8)/2;case zc:case Gc:case Hc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Ba:case Xc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case $c:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case el:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case il:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case sl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case rl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case al:case ol:case cl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ll:case ul:return Math.ceil(n/4)*Math.ceil(e/4)*8;case za:case hl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rv(n){switch(n){case On:case mh:return{byteLength:1,components:1};case Rr:case gh:case pn:return{byteLength:2,components:1};case Ic:case Lc:return{byteLength:2,components:4};case Bn:case Pc:case Rn:return{byteLength:4,components:1};case vh:case yh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}var lp,th,up,Pa,hp,Ar,si,an,nn,ks,Cr,Ia,nh,ih,Ac,Ds,dp,fp,pp,mp,gp,Cc,vp,yp,sh,La,_p,xp,bp,Sp,Mp,wp,Tp,Ep,Ap,qo,Yo,$o,fr,Ko,Jo,Zo,jo,rh,Cp,Rp,bi,ah,oh,ch,lh,uh,hh,dh,Wu,Pp,fh,Oi,ns,ka,Da,pr,gi,Qo,Ot,Rc,ph,bn,Ip,Si,On,mh,gh,Rr,Pc,Bn,Rn,pn,Ic,Lc,Ns,vh,yh,_h,xh,$n,yi,Mi,bh,kc,is,Dc,Nc,Na,Ua,Fa,Oa,Uc,Fc,Oc,Bc,zc,Gc,Vc,Hc,Wc,Ba,Xc,qc,Yc,$c,Kc,Jc,Zc,jc,Qc,el,tl,nl,il,sl,rl,al,ol,cl,ll,ul,za,hl,ia,ec,Ho,Xu,qu,Yu,$u,Lp,Sh,kp,Bi,xn,Ni,sa,Et,Wo,Dp,Np,Up,Fp,Mh,Op,Bp,wh,Th,zp,Eh,Ah,qn,ra,K0,Af,gr,Wp,_i,hn,gu,tc,re,jt,L,yu,Cf,et,_u,Rf,Pf,_t,js,nc,tg,vr,ng,bu,Sn,rt,ic,fn,aa,sc,mt,Qs,jn,ig,sg,Xi,mo,kn,If,Lf,xi,oa,rg,kf,er,Ri,go,$r,ag,og,Df,Nf,Uf,Ff,cg,tr,Su,Mu,wu,ni,It,lg,yr,Xp,Qn,xs,xt,dn,Es,ei,Pi,Eu,Ii,nr,ir,Of,Au,Cu,Ru,Pu,Iu,Lu,ca,Ui,Li,ti,vo,sr,rr,ar,qi,Yi,bs,Kr,yo,_o,Ss,ug,$t,xo,hg,At,As,Cs,gt,dg,Jr,Du,Ki,fg,Xn,Nu,or,Dn,Zr,pi,bo,So,Lt,Uu,pg,mg,Nn,gg,Rs,ki,Fu,Mo,wo,la,_r,Bf,Ms,To,zf,Eo,Ao,Co,Gf,Vf,Hf,Ro,Po,Io,Ou,Lo,Wf,ko,Ut,jr,Xf,qf,Yf,Qr,No,Bu,$f,zu,ua,xr,ha,Kf,yg,da,br,ws,_g,Uo,Ps,Jf,rc,fa,ii,pa,ma,Yn,Is,Cn,ac,Un,Sr,oc,Zf,jf,Gu,Vu,Hu,cc,ga,lc,va,uc,ya,hc,_a,Ku,dc,xa,Mr,ju,Ts,wa,Wg,Ta,Fi,Ji,Zi,Jp,Yg,$g,Xt,fc,pc,mc,ji,gc,vc,yc,_c,Fn,Qi,xc,bc,Sc,Ea,es,Mc,Xo,wc,fl,Tr,lr,Tc,Aa,zo,Go,mi,Ca,$i,op,cp,Kt,Er,Ra,ur,hr,ts,Ec,Lh,Zg,kh,jg,Qg,ev,tv,nv,iv,sv,Vo,Qu,Nt,$b,eh,Nh=fi(()=>{lp=0,th=1,up=2,Pa=1,hp=2,Ar=3,si=0,an=1,nn=2,ks=0,Cr=1,Ia=2,nh=3,ih=4,Ac=5,Ds=100,dp=101,fp=102,pp=103,mp=104,gp=200,Cc=201,vp=202,yp=203,sh=204,La=205,_p=206,xp=207,bp=208,Sp=209,Mp=210,wp=211,Tp=212,Ep=213,Ap=214,qo=0,Yo=1,$o=2,fr=3,Ko=4,Jo=5,Zo=6,jo=7,rh=0,Cp=1,Rp=2,bi=0,ah=1,oh=2,ch=3,lh=4,uh=5,hh=6,dh=7,Wu="attached",Pp="detached",fh=300,Oi=301,ns=302,ka=303,Da=304,pr=1e3,gi=1001,Qo=1002,Ot=1003,Rc=1004,ph=1005,bn=1006,Ip=1007,Si=1008,On=1009,mh=1010,gh=1011,Rr=1012,Pc=1013,Bn=1014,Rn=1015,pn=1016,Ic=1017,Lc=1018,Ns=1020,vh=35902,yh=35899,_h=1021,xh=1022,$n=1023,yi=1026,Mi=1027,bh=1028,kc=1029,is=1030,Dc=1031,Nc=1033,Na=33776,Ua=33777,Fa=33778,Oa=33779,Uc=35840,Fc=35841,Oc=35842,Bc=35843,zc=36196,Gc=37492,Vc=37496,Hc=37488,Wc=37489,Ba=37490,Xc=37491,qc=37808,Yc=37809,$c=37810,Kc=37811,Jc=37812,Zc=37813,jc=37814,Qc=37815,el=37816,tl=37817,nl=37818,il=37819,sl=37820,rl=37821,al=36492,ol=36494,cl=36495,ll=36283,ul=36284,za=36285,hl=36286,ia=2300,ec=2301,Ho=2302,Xu=2303,qu=2400,Yu=2401,$u=2402,Lp=3200,Sh=0,kp=1,Bi="",xn="srgb",Ni="srgb-linear",sa="linear",Et="srgb",Wo=7680,Dp=519,Np=512,Up=513,Fp=514,Mh=515,Op=516,Bp=517,wh=518,Th=519,zp=35044,Eh=35048,Ah="300 es",qn=2e3,ra=2001;K0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(K0.Float16Array=Float16Array);Af={},gr=null;Wp={[qo]:qo,[$o]:Zo,[Ko]:Ko,[fr]:Jo,[Yo]:Yo,[Zo]:$o,[jo]:jo,[Jo]:fr},_i=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gu=Math.PI/180,tc=180/Math.PI;re=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],u=i[s+2],h=i[s+3],f=r[a+0],p=r[a+1],m=r[a+2],_=r[a+3];if(h!==_||c!==f||l!==p||u!==m){let v=c*f+l*p+u*m+h*_;v<0&&(f=-f,p=-p,m=-m,_=-_,v=-v);let g=1-o;if(v<.9995){let x=Math.acos(v),w=Math.sin(x);g=Math.sin(g*x)/w,o=Math.sin(o*x)/w,c=c*g+f*o,l=l*g+p*o,u=u*g+m*o,h=h*g+_*o}else{c=c*g+f*o,l=l*g+p*o,u=u*g+m*o,h=h*g+_*o;let x=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=x,l*=x,u*=x,h*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a],f=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+u*h+c*p-l*f,e[t+1]=c*m+u*f+l*h-o*p,e[t+2]=l*m+u*p+o*f-c*h,e[t+3]=u*m-o*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(s/2),h=o(r/2),f=c(i/2),p=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*p*m,this._y=l*p*h-f*u*m,this._z=l*u*m+f*p*h,this._w=l*u*h-f*p*m;break;case"YXZ":this._x=f*u*h+l*p*m,this._y=l*p*h-f*u*m,this._z=l*u*m-f*p*h,this._w=l*u*h+f*p*m;break;case"ZXY":this._x=f*u*h-l*p*m,this._y=l*p*h+f*u*m,this._z=l*u*m+f*p*h,this._w=l*u*h-f*p*m;break;case"ZYX":this._x=f*u*h-l*p*m,this._y=l*p*h+f*u*m,this._z=l*u*m-f*p*h,this._w=l*u*h+f*p*m;break;case"YZX":this._x=f*u*h+l*p*m,this._y=l*p*h+f*u*m,this._z=l*u*m-f*p*h,this._w=l*u*h-f*p*m;break;case"XZY":this._x=f*u*h-l*p*m,this._y=l*p*h-f*u*m,this._z=l*u*m+f*p*h,this._w=l*u*h+f*p*m;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-s)*p}else if(i>o&&i>h){let p=2*Math.sqrt(1+i-o-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+l)/p}else if(o>h){let p=2*Math.sqrt(1+o-i-h);this._w=(r-l)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-i-o);this._w=(a-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-i*l,this._z=r*u+a*l+i*c-s*o,this._w=a*u-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),u=2*(o*t-r*s),h=2*(r*i-a*t);return this.x=t+c*l+a*h-o*u,this.y=i+c*u+o*l-r*h,this.z=s+c*h+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yu.copy(this).projectOnVector(e),this.sub(yu)}reflect(e){return this.sub(yu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yu=new L,Cf=new jt,et=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],p=i[5],m=i[8],_=s[0],v=s[3],g=s[6],x=s[1],w=s[4],T=s[7],A=s[2],S=s[5],y=s[8];return r[0]=a*_+o*x+c*A,r[3]=a*v+o*w+c*S,r[6]=a*g+o*T+c*y,r[1]=l*_+u*x+h*A,r[4]=l*v+u*w+h*S,r[7]=l*g+u*T+h*y,r[2]=f*_+p*x+m*A,r[5]=f*v+p*w+m*S,r[8]=f*g+p*T+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-i*r*u+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=u*a-o*l,f=o*c-u*r,p=l*r-a*c,m=t*h+i*f+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return e[0]=h*_,e[1]=(s*l-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=p*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_u.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_u.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_u.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_u=new et,Rf=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pf=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);_t=eg();nc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{js===void 0&&(js=mr("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=js}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Di(t[i]/255)*255):t[i]=Di(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},tg=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xu(s[a].image)):r.push(xu(s[a]))}else r=xu(s);i.url=r}return t||(e.images[this.uuid]=i),i}};ng=0,bu=new L,Sn=class n extends _i{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=gi,s=gi,r=bn,a=Si,o=$n,c=On,l=n.DEFAULT_ANISOTROPY,u=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ng++}),this.uuid=Us(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bu).x}get height(){return this.source.getSize(bu).y}get depth(){return this.source.getSize(bu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pr:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pr:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=fh;Sn.DEFAULT_ANISOTROPY=1;rt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],m=c[9],_=c[2],v=c[6],g=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-v)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+v)<.1&&Math.abs(l+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(l+1)/2,T=(p+1)/2,A=(g+1)/2,S=(u+f)/4,y=(h+_)/4,b=(m+v)/4;return w>T&&w>A?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=S/i,r=y/i):T>A?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=S/s,r=b/s):A<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),i=y/r,s=b/r),this.set(i,s,r,t),this}let x=Math.sqrt((v-m)*(v-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(v-m)/x,this.y=(h-_)/x,this.z=(f-u)/x,this.w=Math.acos((l+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends _i{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Sn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends ic{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},aa=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},sc=class extends Sn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Ot,this.minFilter=Ot,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},mt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,s,r,a,o,c,l,u,h,f,p,m,_,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,u,h,f,p,m,_,v)}set(e,t,i,s,r,a,o,c,l,u,h,f,p,m,_,v){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=u,g[10]=h,g[14]=f,g[3]=p,g[7]=m,g[11]=_,g[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Qs.setFromMatrixColumn(e,0).length(),r=1/Qs.setFromMatrixColumn(e,1).length(),a=1/Qs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,p=a*h,m=o*u,_=o*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+m*l,t[5]=f-_*l,t[9]=-o*c,t[2]=_-f*l,t[6]=m+p*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,m=l*u,_=l*h;t[0]=f+_*o,t[4]=m*o-p,t[8]=a*l,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=p*o-m,t[6]=_+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,m=l*u,_=l*h;t[0]=f-_*o,t[4]=-a*h,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*u,t[9]=_-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*u,p=a*h,m=o*u,_=o*h;t[0]=c*u,t[4]=m*l-p,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*u,t[4]=_-f*h,t[8]=m*h+p,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=p*h+m,t[10]=f-_*h}else if(e.order==="XZY"){let f=a*c,p=a*l,m=o*c,_=o*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=a*u,t[9]=p*h-m,t[2]=m*h-p,t[6]=o*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ig,e,sg)}lookAt(e,t,i){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Xi.crossVectors(i,kn),Xi.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Xi.crossVectors(i,kn)),Xi.normalize(),mo.crossVectors(kn,Xi),s[0]=Xi.x,s[4]=mo.x,s[8]=kn.x,s[1]=Xi.y,s[5]=mo.y,s[9]=kn.y,s[2]=Xi.z,s[6]=mo.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],p=i[13],m=i[2],_=i[6],v=i[10],g=i[14],x=i[3],w=i[7],T=i[11],A=i[15],S=s[0],y=s[4],b=s[8],I=s[12],R=s[1],N=s[5],F=s[9],U=s[13],O=s[2],V=s[6],Y=s[10],H=s[14],Q=s[3],X=s[7],ee=s[11],pe=s[15];return r[0]=a*S+o*R+c*O+l*Q,r[4]=a*y+o*N+c*V+l*X,r[8]=a*b+o*F+c*Y+l*ee,r[12]=a*I+o*U+c*H+l*pe,r[1]=u*S+h*R+f*O+p*Q,r[5]=u*y+h*N+f*V+p*X,r[9]=u*b+h*F+f*Y+p*ee,r[13]=u*I+h*U+f*H+p*pe,r[2]=m*S+_*R+v*O+g*Q,r[6]=m*y+_*N+v*V+g*X,r[10]=m*b+_*F+v*Y+g*ee,r[14]=m*I+_*U+v*H+g*pe,r[3]=x*S+w*R+T*O+A*Q,r[7]=x*y+w*N+T*V+A*X,r[11]=x*b+w*F+T*Y+A*ee,r[15]=x*I+w*U+T*H+A*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],m=e[3],_=e[7],v=e[11],g=e[15],x=c*p-l*f,w=o*p-l*h,T=o*f-c*h,A=a*p-l*u,S=a*f-c*u,y=a*h-o*u;return t*(_*x-v*w+g*T)-i*(m*x-v*A+g*S)+s*(m*w-_*A+g*y)-r*(m*T-_*S+v*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-i*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],m=e[12],_=e[13],v=e[14],g=e[15],x=t*o-i*a,w=t*c-s*a,T=t*l-r*a,A=i*c-s*o,S=i*l-r*o,y=s*l-r*c,b=u*_-h*m,I=u*v-f*m,R=u*g-p*m,N=h*v-f*_,F=h*g-p*_,U=f*g-p*v,O=x*U-w*F+T*N+A*R-S*I+y*b;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/O;return e[0]=(o*U-c*F+l*N)*V,e[1]=(s*F-i*U-r*N)*V,e[2]=(_*y-v*S+g*A)*V,e[3]=(f*S-h*y-p*A)*V,e[4]=(c*R-a*U-l*I)*V,e[5]=(t*U-s*R+r*I)*V,e[6]=(v*T-m*y-g*w)*V,e[7]=(u*y-f*T+p*w)*V,e[8]=(a*F-o*R+l*b)*V,e[9]=(i*R-t*F-r*b)*V,e[10]=(m*S-_*T+g*x)*V,e[11]=(h*T-u*S-p*x)*V,e[12]=(o*I-a*N-c*b)*V,e[13]=(t*N-i*I+s*b)*V,e[14]=(_*w-m*A-v*x)*V,e[15]=(u*A-h*w+f*x)*V,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+i,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,h=o+o,f=r*l,p=r*u,m=r*h,_=a*u,v=a*h,g=o*h,x=c*l,w=c*u,T=c*h,A=i.x,S=i.y,y=i.z;return s[0]=(1-(_+g))*A,s[1]=(p+T)*A,s[2]=(m-w)*A,s[3]=0,s[4]=(p-T)*S,s[5]=(1-(f+g))*S,s[6]=(v+x)*S,s[7]=0,s[8]=(m+w)*y,s[9]=(v-x)*y,s[10]=(1-(f+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Qs.set(s[0],s[1],s[2]).length(),o=Qs.set(s[4],s[5],s[6]).length(),c=Qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),jn.copy(this);let l=1/a,u=1/o,h=1/c;return jn.elements[0]*=l,jn.elements[1]*=l,jn.elements[2]*=l,jn.elements[4]*=u,jn.elements[5]*=u,jn.elements[6]*=u,jn.elements[8]*=h,jn.elements[9]*=h,jn.elements[10]*=h,t.setFromRotationMatrix(jn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=qn,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(i-s),f=(t+e)/(t-e),p=(i+s)/(i-s),m,_;if(c)m=r/(a-r),_=a*r/(a-r);else if(o===qn)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ra)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=qn,c=!1){let l=this.elements,u=2/(t-e),h=2/(i-s),f=-(t+e)/(t-e),p=-(i+s)/(i-s),m,_;if(c)m=1/(a-r),_=a/(a-r);else if(o===qn)m=-2/(a-r),_=-(a+r)/(a-r);else if(o===ra)m=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Qs=new L,jn=new mt,ig=new L(0,0,0),sg=new L(1,1,1),Xi=new L,mo=new L,kn=new L,If=new mt,Lf=new jt,xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(pt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return If.makeRotationFromQuaternion(e),this.setFromRotationMatrix(If,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Lf.setFromEuler(this),this.setFromQuaternion(Lf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";oa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rg=0,kf=new L,er=new jt,Ri=new mt,go=new L,$r=new L,ag=new L,og=new jt,Df=new L(1,0,0),Nf=new L(0,1,0),Uf=new L(0,0,1),Ff={type:"added"},cg={type:"removed"},tr={type:"childadded",child:null},Su={type:"childremoved",child:null},Mu=!0,wu=!0,ni=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rg++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new L,t=new xi,i=new jt,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new mt},normalMatrix:{value:new et}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=Mu,this.matrixWorldAutoUpdate=wu,this.matrixWorldNeedsUpdate=!1,this.layers=new oa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(Df,e)}rotateY(e){return this.rotateOnAxis(Nf,e)}rotateZ(e){return this.rotateOnAxis(Uf,e)}translateOnAxis(e,t){return kf.copy(e).applyQuaternion(this.quaternion),this.position.add(kf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Df,e)}translateY(e){return this.translateOnAxis(Nf,e)}translateZ(e){return this.translateOnAxis(Uf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?go.copy(e):go.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt($r,go,this.up):Ri.lookAt(go,$r,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),er.setFromRotationMatrix(Ri),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ff),tr.child=e,this.dispatchEvent(tr),tr.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(cg),Su.child=e,this.dispatchEvent(Su),Su.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ff),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,og,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),wu=e}};ni.DEFAULT_UP=new L(0,1,0);It=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},lg={type:"move"},yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let v=t.getJointPose(_,i),g=this._getHandJoint(l,_);v!==null&&(g.matrix.fromArray(v.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=v.radius),g.visible=v!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,m=.005;l.inputState.pinching&&f>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new It;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},xs={h:0,s:0,l:0};xt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=_t.workingColorSpace){return this.r=e,this.g=t,this.b=i,_t.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=_t.workingColorSpace){if(e=Z0(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Tu(a,r,e+1/3),this.g=Tu(a,r,e),this.b=Tu(a,r,e-1/3)}return _t.colorSpaceToWorking(this,s),this}setStyle(e,t=xn){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xn){let i=Xp[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xn){return _t.workingToColorSpace(dn.copy(this),e),Math.round(pt(dn.r*255,0,255))*65536+Math.round(pt(dn.g*255,0,255))*256+Math.round(pt(dn.b*255,0,255))}getHexString(e=xn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=_t.workingColorSpace){_t.workingToColorSpace(dn.copy(this),t);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-i)/h+2;break;case r:c=(i-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=_t.workingColorSpace){return _t.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=xn){_t.workingToColorSpace(dn.copy(this),e);let t=dn.r,i=dn.g,s=dn.b;return e!==xn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Qn),this.setHSL(Qn.h+e,Qn.s+t,Qn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qn),e.getHSL(xs),Qn.s===0&&(Qn.h=xs.h),xs.s===0&&(xs.h=Qn.h);let i=vu(Qn.h,xs.h,t),s=vu(Qn.s,xs.s,t),r=vu(Qn.l,xs.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new xt;xt.NAMES=Xp;Es=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentIntensity=1,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ei=new L,Pi=new L,Eu=new L,Ii=new L,nr=new L,ir=new L,Of=new L,Au=new L,Cu=new L,Ru=new L,Pu=new rt,Iu=new rt,Lu=new rt,ca=class n{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ei.subVectors(e,t),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ei.subVectors(s,t),Pi.subVectors(i,t),Eu.subVectors(e,t);let a=ei.dot(ei),o=ei.dot(Pi),c=ei.dot(Eu),l=Pi.dot(Pi),u=Pi.dot(Eu),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-o*u)*f,m=(a*u-o*c)*f;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ii.x),c.addScaledVector(a,Ii.y),c.addScaledVector(o,Ii.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Pu.setScalar(0),Iu.setScalar(0),Lu.setScalar(0),Pu.fromBufferAttribute(e,t),Iu.fromBufferAttribute(e,i),Lu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Pu,r.x),a.addScaledVector(Iu,r.y),a.addScaledVector(Lu,r.z),a}static isFrontFacing(e,t,i,s){return ei.subVectors(i,t),Pi.subVectors(e,t),ei.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ei.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;nr.subVectors(s,i),ir.subVectors(r,i),Au.subVectors(e,i);let c=nr.dot(Au),l=ir.dot(Au);if(c<=0&&l<=0)return t.copy(i);Cu.subVectors(e,s);let u=nr.dot(Cu),h=ir.dot(Cu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(i).addScaledVector(nr,a);Ru.subVectors(e,r);let p=nr.dot(Ru),m=ir.dot(Ru);if(m>=0&&p<=m)return t.copy(r);let _=p*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(ir,o);let v=u*m-p*h;if(v<=0&&h-u>=0&&p-m>=0)return Of.subVectors(r,s),o=(h-u)/(h-u+(p-m)),t.copy(s).addScaledVector(Of,o);let g=1/(v+_+f);return a=_*g,o=f*g,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ui=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),vo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vo.copy(i.boundingBox)),vo.applyMatrix4(e.matrixWorld),this.union(vo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Kr),yo.subVectors(this.max,Kr),sr.subVectors(e.a,Kr),rr.subVectors(e.b,Kr),ar.subVectors(e.c,Kr),!ku(ug,sr,rr,ar,yo)))return!1;qi.subVectors(rr,sr),Yi.subVectors(ar,rr),bs.subVectors(sr,ar);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-bs.z,bs.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,bs.z,0,-bs.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-bs.y,bs.x,0];return ku(t,sr,rr,ar,yo)?(_o.crossVectors(qi,Yi),t=[_o.x,_o.y,_o.z],ku(t,sr,rr,ar,yo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new L,new L,new L,new L,new L,new L,new L,new L],ti=new L,vo=new Ui,sr=new L,rr=new L,ar=new L,qi=new L,Yi=new L,bs=new L,Kr=new L,yo=new L,_o=new L,Ss=new L,ug=[1,0,0,0,1,0,0,0,1];$t=new L,xo=new re,hg=0,At=class extends _i{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zp,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=e!==void 0?Rh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xo.fromBufferAttribute(this,t),xo.applyMatrix3(e),this.setXY(t,xo.x,xo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):j0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Q0(e,this.array)}},As=class extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Cs=class extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}},gt=class extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}},dg=new Ui,Jr=new L,Du=new L,Ki=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dg.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Jr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Du.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Du)),this.expandByPoint(Jr.copy(e.center).sub(Du))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},fg=0,Xn=new mt,Nu=new ni,or=new L,Dn=new Ui,Zr=new Ui,pi=new L,bo=new L,So=new L,Lt=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($0(e)?Cs:As)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Nu.lookAt(e),Nu.updateMatrix(),this.applyMatrix4(Nu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(or).negate(),this.translate(or.x,or.y,or.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new gt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(bo.addVectors(this.boundingBox.min,Dn.min),So.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(bo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let i=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Zr.setFromBufferAttribute(o),this.morphTargetsRelative?(bo.addVectors(Dn.min,Zr.min),So.addVectors(Dn.max,Zr.max),Dn.expandByPoint(bo),Dn.expandByPoint(So)):(Dn.expandByPoint(Zr.min),Dn.expandByPoint(Zr.max))}Dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)pi.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(pi));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)pi.fromBufferAttribute(o,l),c&&(or.fromBufferAttribute(e,l),pi.add(or)),s=Math.max(s,i.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new At(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new L,c[I]=new L;let u=new L,h=new L,f=new L,p=new re,m=new re,_=new re,v=new L,g=new L;function x(I,R,N){l[I]=l[R]=l[N]=1,u.fromBufferAttribute(i,I),h.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),p.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),h.sub(u),f.sub(u),m.sub(p),_.sub(p);let F=1/(m.x*_.y-_.x*m.y);isFinite(F)&&(v.copy(h).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(F),g.copy(f).multiplyScalar(m.x).addScaledVector(h,-_.x).multiplyScalar(F),o[I].add(v),o[R].add(v),o[N].add(v),c[I].add(g),c[R].add(g),c[N].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,R=w.length;I<R;++I){let N=w[I],F=N.start,U=N.count;for(let O=F,V=Math.min(e.count,F+U);O<V;O+=3)x(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let T=new L,A=new L,S=new L,y=new L;function b(I){S.fromBufferAttribute(s,I),y.copy(S);let R=o[I];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(y.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(y,T).normalize()),A.crossVectors(y,R);let F=A.dot(c[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,F)}for(let I=0,R=i.count;I<R;++I)l[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(e)for(let f=0,p=e.count;f<p;f+=3){let m=e.getX(f+0),_=e.getX(f+1),v=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,v),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,v),o.add(u),c.add(u),l.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(v,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pi.fromBufferAttribute(e,t),pi.normalize(),e.setXYZ(t,pi.x,pi.y,pi.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u),p=0,m=0;for(let _=0,v=c.length;_<v;_++){o.isInterleavedBufferAttribute?p=c[_]*o.data.stride+o.offset:p=c[_]*u;for(let g=0;g<u;g++)f[m++]=l[p++]}return new At(f,u,h)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new L,pg=new L,mg=new et,Nn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Uu.subVectors(i,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Uu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||mg.getNormalMatrix(e),s=this.coplanarPoint(Uu).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gg=0,Rs=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Cr,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=La,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xt(0,0,0),this.blendAlpha=0,this.depthFunc=fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Dp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wo,this.stencilZFail=Wo,this.stencilZPass=Wo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Nn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new re().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new re().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ki=new L,Fu=new L,Mo=new L,wo=new L,la=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ki)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ki.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ki.copy(this.origin).addScaledVector(this.direction,t),ki.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Fu.copy(e).add(t).multiplyScalar(.5),Mo.copy(t).sub(e).normalize(),wo.copy(this.origin).sub(Fu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Mo),o=wo.dot(this.direction),c=-wo.dot(Mo),l=wo.lengthSq(),u=Math.abs(1-a*a),h,f,p,m;if(u>0)if(h=a*c-o,f=a*o-c,m=r*u,h>=0)if(f>=-m)if(f<=m){let _=1/u;h*=_,f*=_,p=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),p=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Fu).addScaledVector(Mo,f),p}intersectSphere(e,t){if(e.radius<0)return null;ki.subVectors(e.center,this.origin);let i=ki.dot(this.direction),s=ki.dot(ki)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ki)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,h=e.x-a.x,f=e.y-a.y,p=e.z-a.z,m=t.x-a.x,_=t.y-a.y,v=t.z-a.z,g=i.x-a.x,x=i.y-a.y,w=i.z-a.z,T=Math.abs(c),A=Math.abs(l),S=Math.abs(u),y,b,I,R,N,F,U,O,V,Y,H,Q;if(T>=A&&T>=S?(I=c,F=h,V=m,Q=g,c>=0?(y=l,b=u,R=f,N=p,U=_,O=v,Y=x,H=w):(y=u,b=l,R=p,N=f,U=v,O=_,Y=w,H=x)):A>=S?(I=l,F=f,V=_,Q=x,l>=0?(y=u,b=c,R=p,N=h,U=v,O=m,Y=w,H=g):(y=c,b=u,R=h,N=p,U=m,O=v,Y=g,H=w)):(I=u,F=p,V=v,Q=w,u>=0?(y=c,b=l,R=h,N=f,U=m,O=_,Y=g,H=x):(y=l,b=c,R=f,N=h,U=_,O=m,Y=x,H=g)),I===0)return null;let X=y/I,ee=b/I,pe=1/I,Ee=R-X*F,tt=N-ee*F,$=U-X*V,xe=O-ee*V,Pe=Y-X*Q,He=H-ee*Q,be=Pe*xe-He*$,We=Ee*He-tt*Pe,kt=$*tt-xe*Ee;if(s){if(be<0||We<0||kt<0)return null}else if((be<0||We<0||kt<0)&&(be>0||We>0||kt>0))return null;let qe=be+We+kt;if(qe===0)return null;let lt=pe*(be*F+We*V+kt*Q);return(qe>0?lt<0:lt>0)?null:this.at(lt/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_r=class extends Rs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=rh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bf=new mt,Ms=new la,To=new Ki,zf=new L,Eo=new L,Ao=new L,Co=new L,Gf=new L,Vf=new L,Hf=new L,Ro=new re,Po=new re,Io=new re,Ou=new rt,Lo=new rt,Wf=new L,ko=new L,Ut=class extends ni{constructor(e=new Lt,t=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){Lo.setScalar(0);for(let l=0,u=a.length;l<u;l++){let h=c[l];h!==0&&(Ou.fromBufferAttribute(a[l],t),o?Lo.addScaledVector(Ou,h):Lo.addScaledVector(Ou.sub(i),h))}i.add(Lo)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),Ms.copy(e.ray).recast(e.near),!(To.containsPoint(Ms.origin)===!1&&(Ms.intersectSphere(To,zf)===null||Ms.origin.distanceToSquared(zf)>(e.far-e.near)**2))&&(Bf.copy(r).invert(),Ms.copy(e.ray).applyMatrix4(Bf),!(i.boundingBox!==null&&Ms.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ms)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let v=f[m],g=a[v.materialIndex],x=Math.max(v.start,p.start),w=Math.min(o.count,Math.min(v.start+v.count,p.start+p.count));for(let T=x,A=w;T<A;T+=3){let S=o.getX(T),y=o.getX(T+1),b=o.getX(T+2);s=Do(this,g,e,i,l,u,h,S,y,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let v=m,g=_;v<g;v+=3){let x=o.getX(v),w=o.getX(v+1),T=o.getX(v+2);s=Do(this,a,e,i,l,u,h,x,w,T),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){let v=f[m],g=a[v.materialIndex],x=Math.max(v.start,p.start),w=Math.min(c.count,Math.min(v.start+v.count,p.start+p.count));for(let T=x,A=w;T<A;T+=3){let S=T,y=T+1,b=T+2;s=Do(this,g,e,i,l,u,h,S,y,b),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=v.materialIndex,t.push(s))}}else{let m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let v=m,g=_;v<g;v+=3){let x=v,w=v+1,T=v+2;s=Do(this,a,e,i,l,u,h,x,w,T),s&&(s.faceIndex=Math.floor(v/3),t.push(s))}}}};jr=new rt,Xf=new rt,qf=new rt,Yf=new rt,Qr=new rt,No=new L,Bu=new Ki,$f=new mt,zu=new la,ua=class extends Ut{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wu,this.bindMatrix=new mt,this.bindMatrixInverse=new mt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ui),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,No),this.boundingBox.expandByPoint(No)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ki),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,No),this.boundingSphere.expandByPoint(No)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Bu.copy(this.boundingSphere),Bu.applyMatrix4(s),e.ray.intersectsSphere(Bu)!==!1&&($f.copy(s).invert(),zu.copy(e.ray).applyMatrix4($f),!(this.boundingBox!==null&&zu.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,zu)))}getVertexAttribute(e,t,i){return super.getVertexAttribute(e,t,i),e==="position"?this.applyBoneTransform(t,i):(e==="normal"||e==="tangent")&&(Qr.set(i.x,i.y,i.z,0),this.applyBoneTransform(t,Qr),i.x=Qr.x,i.y=Qr.y,i.z=Qr.z),i}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new rt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;Xf.fromBufferAttribute(s.attributes.skinIndex,e),qf.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(jr.copy(t),t.set(0,0,0,0)):(jr.set(t.x,t.y,t.z,1),t.set(0,0,0)),jr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=qf.getComponent(r);if(a!==0){let o=Xf.getComponent(r);Yf.copy(jr).applyMatrix4(i.boneInverses[o]).applyMatrix4(i.bones[o].matrixWorld),t.addScaledVector(Yf,a)}}return t.isVector4&&(t.w=jr.w),t.applyMatrix4(this.bindMatrixInverse)}},xr=class extends ni{constructor(){super(),this.isBone=!0,this.type="Bone"}},ha=class extends Sn{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Ot,u=Ot,h,f){super(null,a,o,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Kf=new mt,yg=new mt,da=class n{constructor(e=[],t=[]){this.uuid=Us(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new mt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new mt;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:yg;Kf.multiplyMatrices(o,t[r]),Kf.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new ha(t,e,e,$n,Rn);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(Xe("Skeleton: No bone found with UUID:",r),a=new xr),this.bones.push(a),this.boneInverses.push(new mt().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},br=class extends At{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ws=new Ki,_g=new re(.5,.5),Uo=new L,Ps=class{constructor(e=new Nn,t=new Nn,i=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=qn,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],p=r[7],m=r[8],_=r[9],v=r[10],g=r[11],x=r[12],w=r[13],T=r[14],A=r[15];if(s[0].setComponents(l-a,p-u,g-m,A-x).normalize(),s[1].setComponents(l+a,p+u,g+m,A+x).normalize(),s[2].setComponents(l+o,p+h,g+_,A+w).normalize(),s[3].setComponents(l-o,p-h,g-_,A-w).normalize(),i)s[4].setComponents(c,f,v,T).normalize(),s[5].setComponents(l-c,p-f,g-v,A-T).normalize();else if(s[4].setComponents(l-c,p-f,g-v,A-T).normalize(),t===qn)s[5].setComponents(l+c,p+f,g+v,A+T).normalize();else if(t===ra)s[5].setComponents(c,f,v,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=_g.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Uo.x=s.normal.x>0?e.max.x:e.min.x,Uo.y=s.normal.y>0?e.max.y:e.min.y,Uo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Uo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new mt,rc=class n{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}},fa=class extends Sn{constructor(e=[],t=Oi,i,s,r,a,o,c,l,u){super(e,t,i,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ii=class extends Sn{constructor(e,t,i=Bn,s,r,a,o=Ot,c=Ot,l,u=yi,h=1){if(u!==yi&&u!==Mi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,a,o,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pa=class extends ii{constructor(e,t=Bn,i=Oi,s,r,a=Ot,o=Ot,c,l=yi){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ma=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class n extends Lt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],h=[],f=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2));function m(_,v,g,x,w,T,A,S,y,b,I){let R=T/y,N=A/b,F=T/2,U=A/2,O=S/2,V=y+1,Y=b+1,H=0,Q=0,X=new L;for(let ee=0;ee<Y;ee++){let pe=ee*N-U;for(let Ee=0;Ee<V;Ee++){let tt=Ee*R-F;X[_]=tt*x,X[v]=pe*w,X[g]=O,l.push(X.x,X.y,X.z),X[_]=0,X[v]=0,X[g]=S>0?1:-1,u.push(X.x,X.y,X.z),h.push(Ee/y),h.push(1-ee/b),H+=1}}for(let ee=0;ee<b;ee++)for(let pe=0;pe<y;pe++){let Ee=f+pe+V*ee,tt=f+pe+V*(ee+1),$=f+(pe+1)+V*(ee+1),xe=f+(pe+1)+V*ee;c.push(Ee,tt,xe),c.push(tt,$,xe),Q+=6}o.addGroup(p,Q,I),p+=Q,f+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Is=class n extends Lt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new L,u=new re;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let p=i+h/t*s;l.x=e*Math.cos(p),l.y=e*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,c.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new gt(a,3)),this.setAttribute("normal",new gt(o,3)),this.setAttribute("uv",new gt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cn=class n extends Lt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],p=[],m=0,_=[],v=i/2,g=0;x(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(f,3)),this.setAttribute("uv",new gt(p,2));function x(){let T=new L,A=new L,S=0,y=(t-e)/i;for(let b=0;b<=r;b++){let I=[],R=b/r,N=R*(t-e)+e;for(let F=0;F<=s;F++){let U=F/s,O=U*c+o,V=Math.sin(O),Y=Math.cos(O);A.x=N*V,A.y=-R*i+v,A.z=N*Y,h.push(A.x,A.y,A.z),T.set(V,y,Y).normalize(),f.push(T.x,T.y,T.z),p.push(U,1-R),I.push(m++)}_.push(I)}for(let b=0;b<s;b++)for(let I=0;I<r;I++){let R=_[I][b],N=_[I+1][b],F=_[I+1][b+1],U=_[I][b+1];(e>0||I!==0)&&(u.push(R,N,U),S+=3),(t>0||I!==r-1)&&(u.push(N,F,U),S+=3)}l.addGroup(g,S,0),g+=S}function w(T){let A=m,S=new re,y=new L,b=0,I=T===!0?e:t,R=T===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,v*R,0),f.push(0,R,0),p.push(.5,.5),m++;let N=m;for(let F=0;F<=s;F++){let O=F/s*c+o,V=Math.cos(O),Y=Math.sin(O);y.x=I*Y,y.y=v*R,y.z=I*V,h.push(y.x,y.y,y.z),f.push(0,R,0),S.x=V*.5+.5,S.y=Y*.5*R+.5,p.push(S.x,S.y),m++}for(let F=0;F<s;F++){let U=A+F,O=N+F;T===!0?u.push(O,O+1,U):u.push(O+1,O,U),b+=3}l.addGroup(g,b,T===!0?1:2),g+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ac=class n extends Lt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),u(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let w=new L,T=new L,A=new L;for(let S=0;S<t.length;S+=3)p(t[S+0],w),p(t[S+1],T),p(t[S+2],A),c(w,T,A,x)}function c(x,w,T,A){let S=A+1,y=[];for(let b=0;b<=S;b++){y[b]=[];let I=x.clone().lerp(T,b/S),R=w.clone().lerp(T,b/S),N=S-b;for(let F=0;F<=N;F++)F===0&&b===S?y[b][F]=I:y[b][F]=I.clone().lerp(R,F/N)}for(let b=0;b<S;b++)for(let I=0;I<2*(S-b)-1;I++){let R=Math.floor(I/2);I%2===0?(f(y[b][R+1]),f(y[b+1][R]),f(y[b][R])):(f(y[b][R+1]),f(y[b+1][R+1]),f(y[b+1][R]))}}function l(x){let w=new L;for(let T=0;T<r.length;T+=3)w.x=r[T+0],w.y=r[T+1],w.z=r[T+2],w.normalize().multiplyScalar(x),r[T+0]=w.x,r[T+1]=w.y,r[T+2]=w.z}function u(){let x=new L;for(let w=0;w<r.length;w+=3){x.x=r[w+0],x.y=r[w+1],x.z=r[w+2];let T=v(x)/2/Math.PI+.5,A=g(x)/Math.PI+.5;a.push(T,1-A)}m(),h()}function h(){for(let x=0;x<a.length;x+=6){let w=a[x+0],T=a[x+2],A=a[x+4],S=Math.max(w,T,A),y=Math.min(w,T,A);S>.9&&y<.1&&(w<.2&&(a[x+0]+=1),T<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function p(x,w){let T=x*3;w.x=e[T+0],w.y=e[T+1],w.z=e[T+2]}function m(){let x=new L,w=new L,T=new L,A=new L,S=new re,y=new re,b=new re;for(let I=0,R=0;I<r.length;I+=9,R+=6){x.set(r[I+0],r[I+1],r[I+2]),w.set(r[I+3],r[I+4],r[I+5]),T.set(r[I+6],r[I+7],r[I+8]),S.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),b.set(a[R+4],a[R+5]),A.copy(x).add(w).add(T).divideScalar(3);let N=v(A);_(S,R+0,x,N),_(y,R+2,w,N),_(b,R+4,T,N)}}function _(x,w,T,A){A<0&&x.x===1&&(a[w]=x.x-1),T.x===0&&T.z===0&&(a[w]=A/2/Math.PI+.5)}function v(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,p=(a-u)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new re:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new L,s=[],r=[],a=[],o=new L,c=new mt;for(let p=0;p<=e;p++){let m=p/e;s[p]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,i.set(1,0,0)),h<=l&&(l=h,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(pt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(pt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sr=class extends Un{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*u-p*h+this.aX,l=f*h+p*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},oc=class extends Sr{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};Zf=new L,jf=new L,Gu=new Ph,Vu=new Ph,Hu=new Ph,cc=class extends Un{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=s[(o-1)%r]:(jf.subVectors(s[0],s[1]).add(s[0]),l=jf);let h=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(h),p),_=Math.pow(h.distanceToSquared(f),p),v=Math.pow(f.distanceToSquared(u),p);_<1e-4&&(_=1),m<1e-4&&(m=_),v<1e-4&&(v=_),Gu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,_,v),Vu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,_,v),Hu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,_,v)}else this.curveType==="catmullrom"&&(Gu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),Vu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Hu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return i.set(Gu.calc(c),Vu.calc(c),Hu.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};ga=class extends Un{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(e,s.x,r.x,a.x,o.x),na(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lc=class extends Un{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(na(e,s.x,r.x,a.x,o.x),na(e,s.y,r.y,a.y,o.y),na(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Un{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends Un{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Un{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(e,s.x,r.x,a.x),ta(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends Un{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(ta(e,s.x,r.x,a.x),ta(e,s.y,r.y,a.y),ta(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Qf(o,c.x,l.x,u.x,h.x),Qf(o,c.y,l.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},Ku=Object.freeze({__proto__:null,ArcCurve:oc,CatmullRomCurve3:cc,CubicBezierCurve:ga,CubicBezierCurve3:lc,EllipseCurve:Sr,LineCurve:va,LineCurve3:uc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:hc,SplineCurve:_a}),dc=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ku[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new Ku[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xa=class extends dc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new va(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ya(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new ga(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new _a(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Sr(e,t,i,s,r,a,o,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mr=class extends xa{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new xa().fromJSON(s))}return this}};ju=class{static triangulate(e,t,i=2){return Ag(e,t,i)}},Ts=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];tp(e),np(i,e);let a=e.length;t.forEach(tp);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,np(i,t[c]);let o=ju.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};wa=class n extends Lt{constructor(e=new Mr([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new gt(s,3)),this.setAttribute("uv",new gt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,v=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Wg,w,T=!1,A,S,y,b;if(g){w=g.getSpacedPoints(u),T=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(u,j),S=new L,y=new L,b=new L}f||(v=0,p=0,m=0,_=0);let I=o.extractPoints(l),R=I.shape,N=I.holes;!Ts.isClockWise(R)&&(R=R.reverse());for(let j=0,de=N.length;j<de;j++){let ce=N[j];Ts.isClockWise(ce)&&(N[j]=ce.reverse())}function U(j){let ce=10000000000000001e-36,Re=j[0];for(let ye=1;ye<=j.length;ye++){let nt=ye%j.length,Oe=j[nt],ht=Oe.x-Re.x,vt=Oe.y-Re.y,Mt=ht*ht+vt*vt,D=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(Re.x),Math.abs(Re.y)),qt=ce*D*D;if(Mt<=qt){j.splice(nt,1),ye--;continue}Re=Oe}}U(R),N.forEach(U);let O=N.length,V=R;for(let j=0;j<O;j++){let de=N[j];R=R.concat(de)}function Y(j,de,ce){return de||$e("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(de,ce)}let H=R.length;function Q(j,de,ce){let Re,ye,nt,Oe=j.x-de.x,ht=j.y-de.y,vt=ce.x-j.x,Mt=ce.y-j.y,D=Oe*Oe+ht*ht,qt=Oe*Mt-ht*vt;if(Math.abs(qt)>Number.EPSILON){let dt=Math.sqrt(D),Ct=Math.sqrt(vt*vt+Mt*Mt),ue=de.x-ht/dt,Gt=de.y+Oe/dt,Ye=ce.x-Mt/Ct,Qe=ce.y+vt/Ct,C=((Ye-ue)*Mt-(Qe-Gt)*vt)/(Oe*Mt-ht*vt);Re=ue+Oe*C-j.x,ye=Gt+ht*C-j.y;let M=Re*Re+ye*ye;if(M<=2)return new re(Re,ye);nt=Math.sqrt(M/2)}else{let dt=!1;Oe>Number.EPSILON?vt>Number.EPSILON&&(dt=!0):Oe<-Number.EPSILON?vt<-Number.EPSILON&&(dt=!0):Math.sign(ht)===Math.sign(Mt)&&(dt=!0),dt?(Re=-ht,ye=Oe,nt=Math.sqrt(D)):(Re=Oe,ye=ht,nt=Math.sqrt(D/2))}return new re(Re/nt,ye/nt)}let X=[];for(let j=0,de=V.length,ce=de-1,Re=j+1;j<de;j++,ce++,Re++)ce===de&&(ce=0),Re===de&&(Re=0),X[j]=Q(V[j],V[ce],V[Re]);let ee=[],pe,Ee=X.concat();for(let j=0,de=O;j<de;j++){let ce=N[j];pe=[];for(let Re=0,ye=ce.length,nt=ye-1,Oe=Re+1;Re<ye;Re++,nt++,Oe++)nt===ye&&(nt=0),Oe===ye&&(Oe=0),pe[Re]=Q(ce[Re],ce[nt],ce[Oe]);ee.push(pe),Ee=Ee.concat(pe)}let tt;if(v===0)tt=Ts.triangulateShape(V,N);else{let j=[],de=[];for(let ce=0;ce<v;ce++){let Re=ce/v,ye=p*Math.cos(Re*Math.PI/2),nt=m*Math.sin(Re*Math.PI/2)+_;for(let Oe=0,ht=V.length;Oe<ht;Oe++){let vt=Y(V[Oe],X[Oe],nt);We(vt.x,vt.y,-ye),Re===0&&j.push(vt)}for(let Oe=0,ht=O;Oe<ht;Oe++){let vt=N[Oe];pe=ee[Oe];let Mt=[];for(let D=0,qt=vt.length;D<qt;D++){let dt=Y(vt[D],pe[D],nt);We(dt.x,dt.y,-ye),Re===0&&Mt.push(dt)}Re===0&&de.push(Mt)}}tt=Ts.triangulateShape(j,de)}let $=tt.length,xe=m+_;for(let j=0;j<H;j++){let de=f?Y(R[j],Ee[j],xe):R[j];T?(y.copy(A.normals[0]).multiplyScalar(de.x),S.copy(A.binormals[0]).multiplyScalar(de.y),b.copy(w[0]).add(y).add(S),We(b.x,b.y,b.z)):We(de.x,de.y,0)}for(let j=1;j<=u;j++)for(let de=0;de<H;de++){let ce=f?Y(R[de],Ee[de],xe):R[de];T?(y.copy(A.normals[j]).multiplyScalar(ce.x),S.copy(A.binormals[j]).multiplyScalar(ce.y),b.copy(w[j]).add(y).add(S),We(b.x,b.y,b.z)):We(ce.x,ce.y,h/u*j)}for(let j=v-1;j>=0;j--){let de=j/v,ce=p*Math.cos(de*Math.PI/2),Re=m*Math.sin(de*Math.PI/2)+_;for(let ye=0,nt=V.length;ye<nt;ye++){let Oe=Y(V[ye],X[ye],Re);We(Oe.x,Oe.y,h+ce)}for(let ye=0,nt=N.length;ye<nt;ye++){let Oe=N[ye];pe=ee[ye];for(let ht=0,vt=Oe.length;ht<vt;ht++){let Mt=Y(Oe[ht],pe[ht],Re);T?We(Mt.x,Mt.y+w[u-1].y,w[u-1].x+ce):We(Mt.x,Mt.y,h+ce)}}}Pe(),He();function Pe(){let j=s.length/3;if(f){let de=0,ce=H*de;for(let Re=0;Re<$;Re++){let ye=tt[Re];kt(ye[2]+ce,ye[1]+ce,ye[0]+ce)}de=u+v*2,ce=H*de;for(let Re=0;Re<$;Re++){let ye=tt[Re];kt(ye[0]+ce,ye[1]+ce,ye[2]+ce)}}else{for(let de=0;de<$;de++){let ce=tt[de];kt(ce[2],ce[1],ce[0])}for(let de=0;de<$;de++){let ce=tt[de];kt(ce[0]+H*u,ce[1]+H*u,ce[2]+H*u)}}i.addGroup(j,s.length/3-j,0)}function He(){let j=s.length/3,de=0;be(V,de),de+=V.length;for(let ce=0,Re=N.length;ce<Re;ce++){let ye=N[ce];be(ye,de),de+=ye.length}i.addGroup(j,s.length/3-j,1)}function be(j,de){let ce=j.length;for(;--ce>=0;){let Re=ce,ye=ce-1;ye<0&&(ye=j.length-1);for(let nt=0,Oe=u+v*2;nt<Oe;nt++){let ht=H*nt,vt=H*(nt+1),Mt=de+Re+ht,D=de+ye+ht,qt=de+ye+vt,dt=de+Re+vt;qe(Mt,D,qt,dt)}}}function We(j,de,ce){c.push(j),c.push(de),c.push(ce)}function kt(j,de,ce){lt(j),lt(de),lt(ce);let Re=s.length/3,ye=x.generateTopUV(i,s,Re-3,Re-2,Re-1);bt(ye[0]),bt(ye[1]),bt(ye[2])}function qe(j,de,ce,Re){lt(j),lt(de),lt(Re),lt(de),lt(ce),lt(Re);let ye=s.length/3,nt=x.generateSideWallUV(i,s,ye-6,ye-3,ye-2,ye-1);bt(nt[0]),bt(nt[1]),bt(nt[3]),bt(nt[1]),bt(nt[2]),bt(nt[3])}function lt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function bt(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Xg(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ku[s.type]().fromJSON(s)),new n(i,e.options)}},Wg={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],u=e[s*3+1];return[new re(r,a),new re(o,c),new re(l,u)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[s*3],p=e[s*3+1],m=e[s*3+2],_=e[r*3],v=e[r*3+1],g=e[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new re(a,1-c),new re(l,1-h),new re(f,1-m),new re(_,1-g)]:[new re(o,1-c),new re(u,1-h),new re(p,1-m),new re(v,1-g)]}};Ta=class n extends ac{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fi=class n extends Lt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,u=c+1,h=e/o,f=t/c,p=[],m=[],_=[],v=[];for(let g=0;g<u;g++){let x=g*f-a;for(let w=0;w<l;w++){let T=w*h-r;m.push(T,-x,0),_.push(0,0,1),v.push(w/o),v.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<o;x++){let w=x+l*g,T=x+l*(g+1),A=x+1+l*(g+1),S=x+1+l*g;p.push(w,T,S),p.push(T,A,S)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ji=class n extends Lt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,u=[],h=new L,f=new L,p=[],m=[],_=[],v=[];for(let g=0;g<=i;g++){let x=[],w=g/i,T=a+w*o,A=e*Math.cos(T),S=Math.sqrt(e*e-A*A),y=0;g===0&&a===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let I=b/t,R=s+I*r;h.x=-S*Math.cos(R),h.y=A,h.z=S*Math.sin(R),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),v.push(I+y,1-w),x.push(l++)}u.push(x)}for(let g=0;g<i;g++)for(let x=0;x<t;x++){let w=u[g][x+1],T=u[g][x],A=u[g+1][x],S=u[g+1][x+1];(g!==0||a>0)&&p.push(w,T,S),(g!==i-1||c<Math.PI)&&p.push(T,A,S)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Zi=class n extends Lt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new L,p=new L,m=new L;for(let _=0;_<=i;_++){let v=a+_/i*o;for(let g=0;g<=s;g++){let x=g/s*r;p.x=(e+t*Math.cos(v))*Math.cos(x),p.y=(e+t*Math.cos(v))*Math.sin(x),p.z=t*Math.sin(v),l.push(p.x,p.y,p.z),f.x=e*Math.cos(x),f.y=e*Math.sin(x),m.subVectors(p,f).normalize(),u.push(m.x,m.y,m.z),h.push(g/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let v=1;v<=s;v++){let g=(s+1)*_+v-1,x=(s+1)*(_-1)+v-1,w=(s+1)*(_-1)+v,T=(s+1)*_+v;c.push(g,x,T),c.push(x,w,T)}this.setIndex(c),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};Jp={clone:Fs,merge:mn},Yg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends Rs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Fs(e.uniforms),this.uniformsGroups=qg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new xt().setHex(s.value);break;case"v2":this.uniforms[i].value=new re().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new et().fromArray(s.value);break;case"m4":this.uniforms[i].value=new mt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fc=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pc=class extends Rs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends Rs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},gc=class extends ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qu,endingEnd:qu}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yu:r=e,o=2*t-i;break;case $u:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Yu:a=e,c=2*i-t;break;case $u:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,m=(i-t)/(s-t),_=m*m,v=_*m,g=-f*v+2*f*_-f*m,x=(1+f)*v+(-1.5-2*f)*_+(-.5+f)*m+1,w=(-1-p)*v+(1.5+p)*_+.5*m,T=p*v-p*_;for(let A=0;A!==o;++A)r[A]=g*a[u+A]+x*a[l+A]+w*a[c+A]+T*a[h+A];return r}},vc=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(i-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}},yc=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_c=class extends ji{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,h=this.outTangents;if(!u||!h){let m=(i-t)/(s-t),_=1-m;for(let v=0;v!==o;++v)r[v]=a[l+v]*_+a[c+v]*m;return r}let f=o*2,p=e-1;for(let m=0;m!==o;++m){let _=a[l+m],v=a[c+m],g=p*f+m*2,x=h[g],w=h[g+1],T=e*f+m*2,A=u[T],S=u[T+1],y=Jg(i,t,x,A,s);r[m]=Zp(y,_,w,S,v)}return r}};Fn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=cr(t,this.TimeBufferType),this.values=cr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:cr(e.times,Array),values:cr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Bo(e.settings)&&(i.settings={inTangents:cr(e.settings.inTangents,Array),outTangents:cr(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _c(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case ec:t=this.InterpolantFactoryMethodLinear;break;case Ho:t=this.InterpolantFactoryMethodSmooth;break;case Xu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return ec;case this.InterpolantFactoryMethodSmooth:return Ho;case this.InterpolantFactoryMethodBezier:return Xu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Bo(this.settings)&&(sp(this.settings.inTangents,e),sp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Bo(this.settings)&&(rp(this.settings.inTangents,e),rp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){$e("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){$e("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&J0(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){$e("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let h=o*i,f=h-i,p=h+i;for(let m=0;m!==i;++m){let _=t[h+m];if(_!==t[f+m]||_!==t[p+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let h=o*i,f=a*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};Fn.prototype.ValueTypeName="";Fn.prototype.TimeBufferType=Float32Array;Fn.prototype.ValueBufferType=Float32Array;Fn.prototype.DefaultInterpolation=ec;Qi=class extends Fn{constructor(e,t,i){super(e,t,i)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=ia;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;xc=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};xc.prototype.ValueTypeName="color";bc=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};bc.prototype.ValueTypeName="number";Sc=class extends ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)jt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Ea=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Sc(this.times,this.values,this.getValueSize(),e)}};Ea.prototype.ValueTypeName="quaternion";Ea.prototype.InterpolantFactoryMethodSmooth=void 0;es=class extends Fn{constructor(e,t,i){super(e,t,i)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=ia;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;Mc=class extends Fn{constructor(e,t,i,s){super(e,t,i,s)}};Mc.prototype.ValueTypeName="vector";Xo={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(ap(n)||(this.files[n]=e))},get:function(n){if(this.enabled!==!1&&!ap(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};wc=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],m=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fl=new wc,Tr=class{constructor(e){this.manager=e!==void 0?e:fl,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Tr.DEFAULT_MATERIAL_NAME="__DEFAULT";lr=new WeakMap,Tc=class extends Tr{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Xo.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let h=lr.get(a);h===void 0&&(h=[],lr.set(a,h)),h.push({onLoad:t,onError:s})}return a}let o=mr("img");function c(){u(),t&&t(this);let h=lr.get(this)||[];for(let f=0;f<h.length;f++){let p=h[f];p.onLoad&&p.onLoad(this)}lr.delete(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),Xo.remove(`image:${e}`);let f=lr.get(this)||[];for(let p=0;p<f.length;p++){let m=f[p];m.onError&&m.onError(h)}lr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Xo.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},Aa=class extends Tr{constructor(e){super(e)}load(e,t,i,s){let r=new Sn,a=new Tc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},zo=new L,Go=new jt,mi=new L,Ca=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zo,Go,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,mi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(zo,Go,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zo,Go,mi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$i=new L,op=new re,cp=new re,Kt=class extends Ca{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(gu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tc*2*Math.atan(Math.tan(gu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,op,cp),t.subVectors(cp,op)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(gu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Er=class extends Ca{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ra=class extends Lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},ur=-90,hr=1,ts=class extends ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Kt(ur,hr,e,t);s.layers=this.layers,this.add(s);let r=new Kt(ur,hr,e,t);r.layers=this.layers,this.add(r);let a=new Kt(ur,hr,e,t);a.layers=this.layers,this.add(a);let o=new Kt(ur,hr,e,t);o.layers=this.layers,this.add(o);let c=new Kt(ur,hr,e,t);c.layers=this.layers,this.add(c);let l=new Kt(ur,hr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ra)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),v&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Ec=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Lh="\\[\\]\\.:\\/",Zg=new RegExp("["+Lh+"]","g"),kh="[^"+Lh+"]",jg="[^"+Lh.replace("\\.","")+"]",Qg=/((?:WC+[\/:])*)/.source.replace("WC",kh),ev=/(WCOD+)?/.source.replace("WCOD",jg),tv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",kh),nv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",kh),iv=new RegExp("^"+Qg+ev+tv+nv+"$"),sv=["material","materials","bones","map"],Vo=["__proto__","constructor","prototype"],Qu=class{constructor(e,t,i){let s=i||Nt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Nt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zg,"")}static parseTrackName(e){let t=iv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vo.includes(i)||Vo.includes(t.objectIndex)||Vo.includes(s)||Vo.includes(r)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Nt.Composite=Qu;Nt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Nt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Nt.prototype.GetterByBindingType=[Nt.prototype._getValue_direct,Nt.prototype._getValue_array,Nt.prototype._getValue_arrayElement,Nt.prototype._getValue_toArray];Nt.prototype.SetterByBindingTypeAndVersioning=[[Nt.prototype._setValue_direct,Nt.prototype._setValue_direct_setNeedsUpdate,Nt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_array,Nt.prototype._setValue_array_setNeedsUpdate,Nt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_arrayElement,Nt.prototype._setValue_arrayElement_setNeedsUpdate,Nt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Nt.prototype._setValue_fromArray,Nt.prototype._setValue_fromArray_setNeedsUpdate,Nt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];$b=new Float32Array(1),eh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function _m(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fv(n){let e=new WeakMap;function t(c,l){let u=c.array,h=c.usage,f=u.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,u,h),c.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:f}}function i(c,l,u){let h=l.array,f=l.updateRanges;if(n.bindBuffer(u,c),f.length===0)n.bufferSubData(u,0,h);else{f.sort(s);let p=0;for(let m=1;m<f.length;m++){let _=f[p],v=f[m];v.start<=_.start+_.count+1?_.count=Math.max(_.count,v.start+v.count-_.start):(++p,f[p]=v)}f.length=p+1;for(let m=0,_=f.length;m<_;m++){let v=f[m];n.bufferSubData(u,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(n.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let h=e.get(c);(!h||h.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let u=e.get(c);if(u===void 0)e.set(c,t(c,l));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,c,l),u.version=c.version}}return{get:r,remove:a,update:o}}function vl(n,e,t){return new Os(n,{minFilter:Si,generateMipmaps:e,type:pn,colorSpace:Ni,depthBuffer:t})}function Lr(n,e,t){return new Xt({name:n,uniforms:e,vertexShader:ct.cube_vert,fragmentShader:t,side:an,blending:ks,depthTest:!1,depthWrite:!1})}function jp(n){return Lr(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qp(n){return Lr(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function K_(){return Lr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}function Z_(n,e,t,i,s,r){let a=new xt(0),o=s===!0?0:1,c,l,u=null,h=0,f=null,p=new WeakMap,m=null;function _(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let y=S.mapping;(y===Oi||y===ns||y===ka||y===Da)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=v(A):S=e.get(S)}return S}function v(A){let S=A.background,y=p.get(A);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},p.set(A,y));let b=A.backgroundBlurriness;if(y.texture!==S||y.version!==S.pmremVersion||y.blurriness!==b){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new Oh(n)),y.renderTarget=m.fromTexture(S,b,y.renderTarget),y.texture!==S&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),S.addEventListener("dispose",y.onTextureDispose),y.texture=S),y.version=S.pmremVersion,y.blurriness=b}return y.renderTarget.texture}function g(A){let S=!1,y=_(A);y===null?w(a,o):y&&y.isColor&&(w(y,1),S=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function x(A,S){let y=_(S);y&&y.isCubeTexture?(l===void 0&&(l=new Ut(new Yn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Fs(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(J_.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xm),l.material.toneMapped=_t.getTransfer(y.colorSpace)!==Et,(u!==y||h!==y.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ut(new Fi(2,2),new Xt({name:"BackgroundMaterial",uniforms:Fs(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=_t.getTransfer(y.colorSpace)!==Et,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||h!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,h=y.version,f=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function w(A,S){A.getRGB(pl,Ih(n)),t.buffers.color.setClear(pl.r,pl.g,pl.b,S,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,w(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,w(a,o)},render:g,addToRenderList:x,dispose:T}}function j_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(N,F,U,O,V){let Y=!1,H=h(N,O,U,F);r!==H&&(r=H,l(r.object)),Y=p(N,O,U,V),Y&&m(N,O,U,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,T(N,F,U,O),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(N){return n.bindVertexArray(N)}function u(N){return n.deleteVertexArray(N)}function h(N,F,U,O){let V=O.wireframe===!0,Y=i[F.id];Y===void 0&&(Y={},i[F.id]=Y);let H=N.isInstancedMesh===!0?N.id:0,Q=Y[H];Q===void 0&&(Q={},Y[H]=Q);let X=Q[U.id];X===void 0&&(X={},Q[U.id]=X);let ee=X[V];return ee===void 0&&(ee=f(c()),X[V]=ee),ee}function f(N){let F=[],U=[],O=[];for(let V=0;V<t;V++)F[V]=0,U[V]=0,O[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:O,object:N,attributes:{},index:null}}function p(N,F,U,O){let V=r.attributes,Y=F.attributes,H=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let pe=V[X],Ee=Y[X];if(Ee===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Ee=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Ee=N.instanceColor)),pe===void 0||pe.attribute!==Ee||Ee&&pe.data!==Ee.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function m(N,F,U,O){let V={},Y=F.attributes,H=0,Q=U.getAttributes();for(let X in Q)if(Q[X].location>=0){let pe=Y[X];pe===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(pe=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(pe=N.instanceColor));let Ee={};Ee.attribute=pe,pe&&pe.data&&(Ee.data=pe.data),V[X]=Ee,H++}r.attributes=V,r.attributesNum=H,r.index=O}function _(){let N=r.newAttributes;for(let F=0,U=N.length;F<U;F++)N[F]=0}function v(N){g(N,0)}function g(N,F){let U=r.newAttributes,O=r.enabledAttributes,V=r.attributeDivisors;U[N]=1,O[N]===0&&(n.enableVertexAttribArray(N),O[N]=1),V[N]!==F&&(n.vertexAttribDivisor(N,F),V[N]=F)}function x(){let N=r.newAttributes,F=r.enabledAttributes;for(let U=0,O=F.length;U<O;U++)F[U]!==N[U]&&(n.disableVertexAttribArray(U),F[U]=0)}function w(N,F,U,O,V,Y,H){H===!0?n.vertexAttribIPointer(N,F,U,V,Y):n.vertexAttribPointer(N,F,U,O,V,Y)}function T(N,F,U,O){_();let V=O.attributes,Y=U.getAttributes(),H=F.defaultAttributeValues;for(let Q in Y){let X=Y[Q];if(X.location>=0){let ee=V[Q];if(ee===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(ee=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(ee=N.instanceColor)),ee!==void 0){let pe=ee.normalized,Ee=ee.itemSize,tt=e.get(ee);if(tt===void 0)continue;let $=tt.buffer,xe=tt.type,Pe=tt.bytesPerElement,He=xe===n.INT||xe===n.UNSIGNED_INT||ee.gpuType===Pc;if(ee.isInterleavedBufferAttribute){let be=ee.data,We=be.isInterleavedBuffer===!0?be.stride:be.itemSize,kt=ee.offset;if(be.isInstancedInterleavedBuffer||be.isInstancedBufferAttribute){for(let qe=0;qe<X.locationSize;qe++)g(X.location+qe,be.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=be.meshPerAttribute*be.count)}else for(let qe=0;qe<X.locationSize;qe++)v(X.location+qe);n.bindBuffer(n.ARRAY_BUFFER,$);for(let qe=0;qe<X.locationSize;qe++)w(X.location+qe,Ee/X.locationSize,xe,pe,We*Pe,(kt+Ee/X.locationSize*qe)*Pe,He)}else{if(ee.isInstancedBufferAttribute){for(let be=0;be<X.locationSize;be++)g(X.location+be,ee.meshPerAttribute);N.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let be=0;be<X.locationSize;be++)v(X.location+be);n.bindBuffer(n.ARRAY_BUFFER,$);for(let be=0;be<X.locationSize;be++)w(X.location+be,Ee/X.locationSize,xe,pe,Ee*Pe,Ee/X.locationSize*be*Pe,He)}}else if(H!==void 0){let pe=H[Q];if(pe!==void 0)switch(pe.length){case 2:n.vertexAttrib2fv(X.location,pe);break;case 3:n.vertexAttrib3fv(X.location,pe);break;case 4:n.vertexAttrib4fv(X.location,pe);break;default:n.vertexAttrib1fv(X.location,pe)}}}}x()}function A(){I();for(let N in i){let F=i[N];for(let U in F){let O=F[U];for(let V in O){let Y=O[V];for(let H in Y)u(Y[H].object),delete Y[H];delete O[V]}}delete i[N]}}function S(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let U in F){let O=F[U];for(let V in O){let Y=O[V];for(let H in Y)u(Y[H].object),delete Y[H];delete O[V]}}delete i[N.id]}function y(N){for(let F in i){let U=i[F];for(let O in U){let V=U[O];if(V[N.id]===void 0)continue;let Y=V[N.id];for(let H in Y)u(Y[H].object),delete Y[H];delete V[N.id]}}}function b(N){for(let F in i){let U=i[F],O=N.isInstancedMesh===!0?N.id:0,V=U[O];if(V!==void 0){for(let Y in V){let H=V[Y];for(let Q in H)u(H[Q].object),delete H[Q];delete V[Y]}delete U[O],Object.keys(U).length===0&&delete i[F]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:v,disableUnusedAttributes:x}}function Q_(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,u){u!==0&&(n.drawArraysInstanced(i,c,l,u),t.update(l,i,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,u);let f=0;for(let p=0;p<u;p++)f+=l[p];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ex(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==$n&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let b=y===pn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==On&&y!==Rn&&!b&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),v=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:v,maxAttributes:g,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:T,maxSamples:A,samples:S}}function tx(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Nn,o=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let m=h.clippingPlanes,_=h.clipIntersection,v=h.clipShadows,g=n.get(h);if(!s||m===null||m.length===0||r&&!v)r?u(null):l();else{let x=r?0:i,w=x*4,T=g.clippingState||null;c.value=T,T=u(m,f,w,p);for(let A=0;A!==w;++A)T[A]=t[A];g.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,m){let _=h!==null?h.length:0,v=null;if(_!==0){if(v=c.value,m!==!0||v===null){let g=p+_*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(v===null||v.length<g)&&(v=new Float32Array(g));for(let w=0,T=p;w!==_;++w,T+=4)a.copy(h[w]).applyMatrix4(x,o),a.normal.toArray(v,T),v[T+3]=a.constant}c.value=v,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,v}}function ox(){return Lr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`)}function cx(){return Lr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`)}function lx(){return Lr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function ux(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,p=!1){return f==null?null:p?a(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===ka||p===Da)if(e.has(f)){let m=e.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new Os(m.height);return _.fromEquirectangularTexture(n,f),e.set(f,_),f.addEventListener("dispose",l),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,m=p===ka||p===Da,_=p===Oi||p===ns;if(m||_){let v=t.get(f),g=v!==void 0?v.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new yl(n)),v=m?i.fromEquirectangular(f,v):i.fromCubemap(f,v),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),v.texture;if(v!==void 0)return v.texture;{let x=f.image;return m&&x&&x.height>0||_&&x&&c(x)?(i===null&&(i=new yl(n)),v=m?i.fromEquirectangular(f):i.fromCubemap(f),v.texture.pmremVersion=f.pmremVersion,t.set(f,v),f.addEventListener("dispose",u),v.texture):null}}}return f}function o(f,p){return p===ka?f.mapping=Oi:p===Da&&(f.mapping=ns),f}function c(f){let p=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&p++;return p===m}function l(f){let p=f.target;p.removeEventListener("dispose",l);let m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function hx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&vi("WebGLRenderer: "+i+" extension not supported."),s}}}function dx(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){c(m.target)}function c(m){m.index!==null&&e.remove(m.index);for(let v in m.attributes)e.remove(m.attributes[v]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let _=r.get(m);_&&(e.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function l(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(m){let _=m.attributes;for(let v in _)e.update(_[v],n.ARRAY_BUFFER)}function h(m){let _=m.index,v=m.attributes.position,g=0;if(v===void 0)return;let x=_!==null?_.count:v.count-1,w=v.count>=65535?Cs:As,T=new w(Math.ceil(x/3)*6,1),A=T.array;if(_!==null){let y=_.array;g=_.version;for(let b=0,I=0;b<x;b+=3){let R=y[b+0],N=y[b+1],F=y[b+2];A[I++]=R,A[I++]=N,A[I++]=N,A[I++]=F,A[I++]=F,A[I++]=R}}else{g=v.version;for(let y=0,b=0;y<x;y+=3){let I=y+0,R=y+1,N=y+2;A[b++]=I,A[b++]=R,A[b++]=R,A[b++]=N,A[b++]=N,A[b++]=I}}T.version=g;let S=r.get(m);S&&e.remove(S),r.set(m,T)}function f(m){let _=r.get(m);if(_){let v=m.index;v!==null&&_.version<v.version&&h(m)}else h(m);return r.get(m)}function p(){for(let m in s){let _=s[m].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function fx(n,e,t){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,f){n.drawElements(i,f,r,h*a),t.update(f,i,1)}function l(h,f,p){p!==0&&(n.drawElementsInstanced(i,f,r,h*a,p),t.update(f,i,p))}function u(h,f,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,h,0,p);let _=0;for(let v=0;v<p;v++)_+=f[v];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function px(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:$e("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function mx(n,e,t){let i=new WeakMap,s=new rt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(o);if(f===void 0||f.count!==h){let I=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],w=0;p===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let T=o.attributes.position.count*w,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*A*4*h),y=new aa(S,T,A,h);y.type=Rn,y.needsUpdate=!0;let b=w*4;for(let R=0;R<h;R++){let N=v[R],F=g[R],U=x[R],O=T*A*4*R;for(let V=0;V<N.count;V++){let Y=V*b;p===!0&&(s.fromBufferAttribute(N,V),S[O+Y+0]=s.x,S[O+Y+1]=s.y,S[O+Y+2]=s.z,S[O+Y+3]=0),m===!0&&(s.fromBufferAttribute(F,V),S[O+Y+4]=s.x,S[O+Y+5]=s.y,S[O+Y+6]=s.z,S[O+Y+7]=0),_===!0&&(s.fromBufferAttribute(U,V),S[O+Y+8]=s.x,S[O+Y+9]=s.y,S[O+Y+10]=s.z,S[O+Y+11]=U.itemSize===4?s.w:1)}}f={count:h,texture:y,size:new re(T,A)},i.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let _=0;_<l.length;_++)p+=l[_];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function gx(n,e,t,i,s){let r=new WeakMap;function a(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==u&&(p.update(),r.set(p,u))}return f}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}function yx(n,e,t,i,s,r){let a=new fn(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new Lt;u.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new gt([0,2,0,0,2,0],2));let h=new fc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(u,h),p=new Er(-1,1,1,-1,0,1),m=null,_=null,v=!1,g,x=null,w=[],T=!1,A=performance.now();this.setSize=function(S,y){a.setSize(S,y),o!==null&&o.setSize(S,y),c!==null&&c.setSize(S,y);for(let b=0;b<w.length;b++){let I=w[b];I.setSize&&I.setSize(S,y)}},this.setEffects=function(S){w=S,T=w.length>0&&w[0].isRenderPass===!0;let y=a.width,b=a.height;w.length>0&&o===null&&(o=new fn(y,b,{type:pn,depthBuffer:!1,stencilBuffer:!1}),c=new fn(y,b,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&w.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&l===null&&(l=new ii(y,b),r===!0&&(l.format=Mi,l.type=Ns)),a.dispose(),a.depthTexture=I?l:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(y,b),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(S,y){if(v||S.toneMapping===bi&&w.length===0)return!1;if(x=y,y!==null){let b=y.width,I=y.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return T===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=bi,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=g,v=!0;let y=performance.now(),b=(y-A)/1e3;A=y;let I=a,R=o;for(let N=0;N<w.length;N++){let F=w[N];F.enabled!==!1&&(F.render(S,R,I,b),F.needsSwap!==!1&&(I=R,R=R===o?c:o))}if(m!==S.outputColorSpace||_!==S.toneMapping){m=S.outputColorSpace,_=S.toneMapping,h.defines={},_t.getTransfer(m)===Et&&(h.defines.SRGB_TRANSFER="");let N=vx[_];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(x),S.render(f,p),x=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),h.dispose()}}function kr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=nm[s];if(r===void 0&&(r=new Float32Array(s),nm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function _l(n,e){let t=im[e];t===void 0&&(t=new Int32Array(e),im[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function _x(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function bx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function Sx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function Mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;am.set(i),n.uniformMatrix2fv(this.addr,!1,am),en(t,i)}}function wx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;rm.set(i),n.uniformMatrix3fv(this.addr,!1,rm),en(t,i)}}function Tx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;sm.set(i),n.uniformMatrix4fv(this.addr,!1,sm),en(t,i)}}function Ex(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function Cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function Px(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ix(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function Lx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function kx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function xl(n){return n.version===0&&(n.compareFunction=Th,n.needsUpdate=!0),n}function Dx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xl(wm):r=Mm,t.setTexture2D(e||r,s)}function Nx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Am,s)}function Ux(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xl(Tm):r=Cm,t.setTextureCube(e||r,s)}function Fx(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Em,s)}function Ox(n){switch(n){case 5126:return _x;case 35664:return xx;case 35665:return bx;case 35666:return Sx;case 35674:return Mx;case 35675:return wx;case 35676:return Tx;case 5124:case 35670:return Ex;case 35667:case 35671:return Ax;case 35668:case 35672:return Cx;case 35669:case 35673:return Rx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Bx(n,e){n.uniform1fv(this.addr,e)}function zx(n,e){let t=kr(e,this.size,2);n.uniform2fv(this.addr,t)}function Gx(n,e){let t=kr(e,this.size,3);n.uniform3fv(this.addr,t)}function Vx(n,e){let t=kr(e,this.size,4);n.uniform4fv(this.addr,t)}function Hx(n,e){let t=kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Wx(n,e){let t=kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Xx(n,e){let t=kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function qx(n,e){n.uniform1iv(this.addr,e)}function Yx(n,e){n.uniform2iv(this.addr,e)}function $x(n,e){n.uniform3iv(this.addr,e)}function Kx(n,e){n.uniform4iv(this.addr,e)}function Jx(n,e){n.uniform1uiv(this.addr,e)}function Zx(n,e){n.uniform2uiv(this.addr,e)}function jx(n,e){n.uniform3uiv(this.addr,e)}function Qx(n,e){n.uniform4uiv(this.addr,e)}function e1(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xl(wm):a=Mm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function t1(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Am,r[a])}function n1(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xl(Tm):a=Cm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function i1(n,e,t){let i=this.cache,s=e.length,r=_l(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Em,r[a])}function s1(n){switch(n){case 5126:return Bx;case 35664:return zx;case 35665:return Gx;case 35666:return Vx;case 35674:return Hx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return $x;case 35669:case 35673:return Kx;case 5125:return Jx;case 36294:return Zx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return t1;case 35680:case 36300:case 36308:case 36293:return n1;case 36289:case 36303:case 36311:case 36292:return i1}}function om(n,e){n.seq.push(e),n.map[e.id]=e}function r1(n,e,t){let i=n.name,s=i.length;for(Uh.lastIndex=0;;){let r=Uh.exec(i),a=Uh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){om(t,l===void 0?new Bh(o,n,e):new zh(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Gh(o),om(t,h)),t=h}}}function cm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}function c1(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}function l1(n){_t._getMatrix(lm,_t.workingColorSpace,n);let e=`mat3( ${lm.elements.map(t=>t.toFixed(4))} )`;switch(_t.getTransfer(n)){case sa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function um(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+c1(n.getShaderSource(e),o)}else return r}function u1(n,e){let t=l1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function d1(n,e){let t=h1[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function f1(){_t.getLuminanceCoefficients(ml);let n=ml.x.toFixed(4),e=ml.y.toFixed(4),t=ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function m1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Va(n){return n!==""}function hm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function dm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Vh(n){return n.replace(v1,y1)}function y1(n,e){let t=ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vh(t)}function fm(n){return n.replace(_1,x1)}function x1(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pm(n){let e=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function S1(n){return b1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function w1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":M1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}function E1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":T1[n.combine]||"ENVMAP_BLENDING_NONE"}function A1(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=S1(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=w1(t),h=E1(t),f=p1(t),p=m1(r),m=s.createProgram(),_,v,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Va).join(`
`),_.length>0&&(_+=`
`),v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Va).join(`
`),v.length>0&&(v+=`
`)):(_=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),v=[pm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?ct.tonemapping_pars_fragment:"",t.toneMapping!==bi?d1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,u1("linearToOutputTexel",t.outputColorSpace),f1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),a=Vh(a),a=hm(a,t),a=dm(a,t),o=Vh(o),o=hm(o,t),o=dm(o,t),a=fm(a),o=fm(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,v=["#define varying in",t.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let x=g+_+a,w=g+v+o,T=cm(s,s.VERTEX_SHADER,x),A=cm(s,s.FRAGMENT_SHADER,w);s.attachShader(m,T),s.attachShader(m,A),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",F=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(A)||"",O=N.trim(),V=F.trim(),Y=U.trim(),H=!0,Q=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,T,A);else{let X=um(s,T,"vertex"),ee=um(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+O+`
`+X+`
`+ee)}else O!==""?Xe("WebGLProgram: Program Info Log:",O):(V===""||Y==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:O,vertexShader:{log:V,prefix:_},fragmentShader:{log:Y,prefix:v}})}s.deleteShader(T),s.deleteShader(A),y=new Pr(s,m),b=g1(s,m)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,a1)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=o1++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=A,this}function R1(n){return n===is||n===Ba||n===za}function P1(n,e,t,i,s,r){let a=new oa,o=new Hh,c=new Set,l=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,b,I,R,N,F){let U=R.fog,O=N.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,H=e.get(y.envMap||V,Y),Q=f[y.type],X=i.precision;y.precision!==null&&(X=i.getMaxPrecision(y.precision),X!==y.precision&&Xe("WebGLProgram.getParameters:",y.precision,"not supported, using",X,"instead."));let ee=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=ee!==void 0?ee.length:0,Ee=0;O.morphAttributes.position!==void 0&&(Ee=1),O.morphAttributes.normal!==void 0&&(Ee=2),O.morphAttributes.color!==void 0&&(Ee=3);let tt,$,xe,Pe;if(Q){let Me=Ti[Q];tt=Me.vertexShader,$=Me.fragmentShader}else{tt=y.vertexShader,$=y.fragmentShader;let Me=o.getVertexShaderStage(y),ot=o.getFragmentShaderStage(y);o.update(y,Me,ot),xe=Me.id,Pe=ot.id}let He=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),We=N.isInstancedMesh===!0,kt=N.isBatchedMesh===!0,qe=!!y.map,lt=!!y.matcap,bt=!!H,j=bt&&H.isPMREMTexture===!0,de=!!y.aoMap,ce=!!y.lightMap,Re=!!y.bumpMap&&y.wireframe===!1,ye=!!y.normalMap,nt=!!y.displacementMap,Oe=!!y.emissiveMap,ht=!!y.metalnessMap,vt=!!y.roughnessMap,Mt=y.anisotropy>0,D=y.clearcoat>0,qt=y.diffuseRoughness>0,dt=y.dispersion>0,Ct=y.retroreflectivity>0,ue=y.iridescence>0,Gt=y.sheen>0,Ye=y.transmission>0,Qe=Mt&&!!y.anisotropyMap,C=D&&!!y.clearcoatMap,M=D&&!!y.clearcoatNormalMap,B=D&&!!y.clearcoatRoughnessMap,te=qt&&!!y.diffuseRoughnessMap,Z=ue&&!!y.iridescenceMap,he=ue&&!!y.iridescenceThicknessMap,me=Gt&&!!y.sheenColorMap,K=Gt&&!!y.sheenRoughnessMap,J=!!y.specularMap,fe=!!y.specularColorMap,Ie=!!y.specularIntensityMap,P=Ye&&!!y.transmissionMap,q=Ye&&!!y.thicknessMap,ne=!!y.gradientMap,ae=!!y.alphaMap,_e=y.alphaTest>0,Se=!!y.alphaHash,Je=!!y.extensions,ie=bi;y.toneMapped&&(He===null||He.isXRRenderTarget===!0)&&(ie=n.toneMapping);let at=j?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Fe={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:tt,fragmentShader:$,defines:y.defines,customVertexShaderID:xe,customFragmentShaderID:Pe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:X,batching:kt,batchingColor:kt&&N._colorsTexture!==null,instancing:We,instancingColor:We&&N.instanceColor!==null,instancingMorph:We&&N.morphTexture!==null,outputColorSpace:He===null?n.outputColorSpace:He.isXRRenderTarget===!0?He.texture.colorSpace:_t.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:qe,matcap:lt,envMap:bt,envMapMode:bt&&H.mapping,envMapPMREM:j,envMapMaxLod:j?at.length-1:null,envMapSize:j?at[0].width:null,aoMap:de,lightMap:ce,bumpMap:Re,normalMap:ye,displacementMap:nt,emissiveMap:Oe,normalMapObjectSpace:ye&&y.normalMapType===kp,normalMapTangentSpace:ye&&y.normalMapType===Sh,packedNormalMap:ye&&y.normalMapType===Sh&&R1(y.normalMap.format),metalnessMap:ht,roughnessMap:vt,anisotropy:Mt,anisotropyMap:Qe,clearcoat:D,clearcoatMap:C,clearcoatNormalMap:M,clearcoatRoughnessMap:B,diffuseRoughness:qt,diffuseRoughnessMap:te,dispersion:dt,retroreflection:Ct,iridescence:ue,iridescenceMap:Z,iridescenceThicknessMap:he,sheen:Gt,sheenColorMap:me,sheenRoughnessMap:K,specularMap:J,specularColorMap:fe,specularIntensityMap:Ie,transmission:Ye,transmissionMap:P,thicknessMap:q,gradientMap:ne,opaque:y.transparent===!1&&y.blending===Cr&&y.alphaToCoverage===!1,alphaMap:ae,alphaTest:_e,alphaHash:Se,combine:y.combine,mapUv:qe&&p(y.map.channel),aoMapUv:de&&p(y.aoMap.channel),lightMapUv:ce&&p(y.lightMap.channel),bumpMapUv:Re&&p(y.bumpMap.channel),normalMapUv:ye&&p(y.normalMap.channel),displacementMapUv:nt&&p(y.displacementMap.channel),emissiveMapUv:Oe&&p(y.emissiveMap.channel),metalnessMapUv:ht&&p(y.metalnessMap.channel),roughnessMapUv:vt&&p(y.roughnessMap.channel),anisotropyMapUv:Qe&&p(y.anisotropyMap.channel),clearcoatMapUv:C&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:M&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:Z&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:he&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:me&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:K&&p(y.sheenRoughnessMap.channel),specularMapUv:J&&p(y.specularMap.channel),specularColorMapUv:fe&&p(y.specularColorMap.channel),specularIntensityMapUv:Ie&&p(y.specularIntensityMap.channel),transmissionMapUv:P&&p(y.transmissionMap.channel),thicknessMapUv:q&&p(y.thicknessMap.channel),alphaMapUv:ae&&p(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||Mt),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!O.attributes.uv&&(qe||ae),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&ye===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:be,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Ee,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Me=>Me.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ie,decodeVideoTexture:qe&&y.map.isVideoTexture===!0&&_t.getTransfer(y.map.colorSpace)===Et,decodeVideoTextureEmissive:Oe&&y.emissiveMap.isVideoTexture===!0&&_t.getTransfer(y.emissiveMap.colorSpace)===Et,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===nn,flipSided:y.side===an,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Je&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&y.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Fe.vertexUv1s=c.has(1),Fe.vertexUv2s=c.has(2),Fe.vertexUv3s=c.has(3),c.clear(),Fe}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)b.push(I),b.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(v(b,y),g(b,y)),b.push(y.customProgramCacheKey),b.join()}function v(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function g(y,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let b=f[y.type],I;if(b){let R=Ti[b];I=Jp.clone(R.uniforms)}else I=y.uniforms;return I}function w(y,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new A1(n,b,y,s),l.push(I),u.set(b,I)),I}function T(y){if(--y.usedTimes===0){let b=l.indexOf(y);l[b]=l[l.length-1],l.pop(),u.delete(y.cacheKey),y.destroy()}}function A(y){o.remove(y)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:x,acquireProgram:w,releaseProgram:T,releaseShaderCache:A,programs:l,dispose:S}}function I1(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function L1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function mm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function gm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function o(f,p,m,_,v,g){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:p,material:m,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:v,group:g},n[e]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=m,x.materialVariant=a(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=v,x.group=g),e++,x}function c(f,p,m,_,v,g,x){x.reversedDepth===!0&&(v=-v);let w=o(f,p,m,_,v,g);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):t.push(w)}function l(f,p,m,_,v,g){let x=o(f,p,m,_,v,g);m.transmission>0?i.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function u(f,p){t.length>1&&t.sort(f||L1),i.length>1&&i.sort(p||mm),s.length>1&&s.sort(p||mm)}function h(){for(let f=e,p=n.length;f<p;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function k1(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new gm,n.set(i,[a])):s>=r.length?(a=new gm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function D1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new L,color:new xt};break;case"SpotLight":t={position:new L,direction:new L,color:new xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new xt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new xt,groundColor:new xt};break;case"RectAreaLight":t={color:new xt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function N1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}function F1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function O1(n){let e=new D1,t=N1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new mt,a=new mt;function o(l){let u=0,h=0,f=0,p=0,m=0,_=0,v=0,g=0,x=0,w=0,T=0,A=0,S=0,y=0,b=0,I=0;l.sort(F1);for(let N=0,F=l.length;N<F;N++){let U=l[N],O=U.color,V=U.intensity,Y=U.distance,H=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===is?H=U.shadow.map.texture:H=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=O.r*V,h+=O.g*V,f+=O.b*V;else if(U.isSunLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),i.sunShadow[m]=ee,i.sunShadowMap[m]=H;let pe=X.getViewportCount();for(let Ee=0;Ee<pe;Ee++)i.sunShadowMatrix[_+Ee]=X.getMatrix(Ee),i.sunShadowCascade[_+Ee]=X._cascadeData[Ee];_+=pe,m++}i.sun[p]=Q,p++}else if(U.isDirectionalLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let X=U.shadow,ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,i.directionalShadow[v]=ee,i.directionalShadowMap[v]=H,i.directionalShadowMatrix[v]=U.shadow.matrix,A++}i.directional[v]=Q,v++}else if(U.isSpotLight){let Q=e.get(U);Q.position.setFromMatrixPosition(U.matrixWorld),Q.color.copy(O).multiplyScalar(V),Q.distance=Y,Q.coneCos=Math.cos(U.angle),Q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Q.decay=U.decay,i.spot[x]=Q;let X=U.shadow;if(U.map&&(i.spotLightMap[b]=U.map,b++,X.updateMatrices(U),U.castShadow&&I++),i.spotLightMatrix[x]=X.matrix,U.castShadow){let ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,i.spotShadow[x]=ee,i.spotShadowMap[x]=H,y++}x++}else if(U.isRectAreaLight){let Q=e.get(U);Q.color.copy(O).multiplyScalar(V),Q.halfWidth.set(U.width*.5,0,0),Q.halfHeight.set(0,U.height*.5,0),i.rectArea[w]=Q,w++}else if(U.isPointLight){let Q=e.get(U);if(Q.color.copy(U.color).multiplyScalar(U.intensity),Q.distance=U.distance,Q.decay=U.decay,U.castShadow){let X=U.shadow,ee=t.get(U);ee.shadowIntensity=X.intensity,ee.shadowBias=X.bias,ee.shadowNormalBias=X.normalBias,ee.shadowRadius=X.radius,ee.shadowMapSize=X.mapSize,ee.shadowCameraNear=X.camera.near,ee.shadowCameraFar=X.camera.far,i.pointShadow[g]=ee,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=U.shadow.matrix,S++}i.point[g]=Q,g++}else if(U.isHemisphereLight){let Q=e.get(U);Q.skyColor.copy(U.color).multiplyScalar(V),Q.groundColor.copy(U.groundColor).multiplyScalar(V),i.hemi[T]=Q,T++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=we.LTC_FLOAT_1,i.rectAreaLTC2=we.LTC_FLOAT_2):(i.rectAreaLTC1=we.LTC_HALF_1,i.rectAreaLTC2=we.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let R=i.hash;(R.sunLength!==p||R.directionalLength!==v||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==w||R.hemiLength!==T||R.numSunShadows!==m||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==y||R.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=v,i.spot.length=x,i.rectArea.length=w,i.point.length=g,i.hemi.length=T,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+b-I,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=v,R.pointLength=g,R.spotLength=x,R.rectAreaLength=w,R.hemiLength=T,R.numSunShadows=m,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=y,R.numSpotMaps=b,i.version=U1++)}function c(l,u){let h=0,f=0,p=0,m=0,_=0,v=0,g=u.matrixWorldInverse;for(let x=0,w=l.length;x<w;x++){let T=l[x];if(T.isSunLight){let A=i.sun[h];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),h++}else if(T.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(T.isSpotLight){let A=i.spot[m];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let A=i.rectArea[_];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(g),p++}else if(T.isHemisphereLight){let A=i.hemi[v];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function vm(n){let e=new O1(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function o(h){i.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function B1(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new vm(n),e.set(s,[o])):r>=a.length?(o=new vm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}function W1(n,e,t){let i=new Ps,s=new re,r=new re,a=new rt,o=new pc,c=new mc,l={},u=t.maxTextureSize,h={[si]:an,[an]:si,[nn]:nn},f=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:z1,fragmentShader:G1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Lt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ut(m,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pa;let g=this.type;this.render=function(S,y,b){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||S.length===0)return;this.type===hp&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Pa);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(ks),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=g!==this.type;U&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(V=>V.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,V=S.length;O<V;O++){let Y=S[O],H=Y.shadow;if(H===void 0){Xe("WebGLShadowMap:",Y,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let X=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||U===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ar){if(Y.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new fn(s.x,s.y,{format:is,type:pn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),H.map.texture.name=Y.name+".shadowMap",H.map.depthTexture=new ii(s.x,s.y,Rn),H.map.depthTexture.name=Y.name+".shadowMapDepth",H.map.depthTexture.format=yi,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ot,H.map.depthTexture.magFilter=Ot}else Y.isPointLight?(H.map=new Os(s.x),H.map.depthTexture=new pa(s.x,Bn)):(H.map=new fn(s.x,s.y),H.map.depthTexture=new ii(s.x,s.y,Bn)),H.map.depthTexture.name=Y.name+".shadowMap",H.map.depthTexture.format=yi,this.type===Pa?(H.map.depthTexture.compareFunction=X?wh:Mh,H.map.depthTexture.minFilter=bn,H.map.depthTexture.magFilter=bn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=Ot,H.map.depthTexture.magFilter=Ot);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();Y.isPointLight!==!0&&H.updateMatrices(Y,b);let pe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:b.layers;for(let Ee=0;Ee<ee;Ee++){let tt=H.getCamera(Ee);if(Y.isPointLight){let $=H.camera,xe=H.matrix,Pe=Y.distance||$.far;Pe!==$.far&&($.far=Pe,$.updateProjectionMatrix()),Ga.setFromMatrixPosition(Y.matrixWorld),$.position.copy(Ga),Fh.copy($.position),Fh.add(V1[Ee]),$.up.copy(H1[Ee]),$.lookAt(Fh),$.updateMatrixWorld(),xe.makeTranslation(-Ga.x,-Ga.y,-Ga.z),ym.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),H._frustum.setFromProjectionMatrix(ym,$.coordinateSystem,$.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Ee),n.clear();else{Ee===0&&(n.setRenderTarget(H.map),n.clear());let $=H.getViewport(Ee);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),F.viewport(a)}i=H.getFrustum(Ee),T(y,b,tt,Y,pe,this.type)}H.isPointLightShadow!==!0&&this.type===Ar&&x(H,b),H.needsUpdate=!1}g=this.type,v.needsUpdate=!1,n.setRenderTarget(I,R,N)};function x(S,y){let b=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new fn(s.x,s.y,{format:is,type:pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(y,null,b,f,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(y,null,b,p,_,null)}function w(S,y,b,I){let R=null,N=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let F=R.uuid,U=y.uuid,O=l[F];O===void 0&&(O={},l[F]=O);let V=O[U];V===void 0&&(V=R.clone(),O[U]=V,y.addEventListener("dispose",A)),R=V}if(R.visible=y.visible,R.wireframe=y.wireframe,I===Ar?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:h[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=n.properties.get(R);F.light=b}return R}function T(S,y,b,I,R,N){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ar)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let O=e.update(S),V=S.material;if(Array.isArray(V)){let Y=O.groups;for(let H=0,Q=Y.length;H<Q;H++){let X=Y[H],ee=V[X.materialIndex];if(ee&&ee.visible){let pe=w(S,ee,I,N);S.onBeforeShadow(n,S,y,b,O,pe,X),n.renderBufferDirect(b,null,O,pe,S,X),S.onAfterShadow(n,S,y,b,O,pe,X)}}}else if(V.visible){let Y=w(S,V,I,N);S.onBeforeShadow(n,S,y,b,O,Y,null),n.renderBufferDirect(b,null,O,Y,S,null),S.onAfterShadow(n,S,y,b,O,Y,null)}}let U=S.children;for(let O=0,V=U.length;O<V;O++)T(U[O],y,b,I,R,N)}function A(S){S.target.removeEventListener("dispose",A);for(let b in l){let I=l[b],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function X1(n,e){function t(){let P=!1,q=new rt,ne=null,ae=new rt(0,0,0,0);return{setMask:function(_e){ne!==_e&&!P&&(n.colorMask(_e,_e,_e,_e),ne=_e)},setLocked:function(_e){P=_e},setClear:function(_e,Se,Je,ie,at){at===!0&&(_e*=ie,Se*=ie,Je*=ie),q.set(_e,Se,Je,ie),ae.equals(q)===!1&&(n.clearColor(_e,Se,Je,ie),ae.copy(q))},reset:function(){P=!1,ne=null,ae.set(-1,0,0,0)}}}function i(){let P=!1,q=!1,ne=null,ae=null,_e=null;return{setReversed:function(Se){if(q!==Se){let Je=e.get("EXT_clip_control");Se?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT),q=Se;let ie=_e;_e=null,this.setClear(ie)}},getReversed:function(){return q},setTest:function(Se){Se?be(n.DEPTH_TEST):We(n.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!P&&(n.depthMask(Se),ne=Se)},setFunc:function(Se){if(q&&(Se=Wp[Se]),ae!==Se){switch(Se){case qo:n.depthFunc(n.NEVER);break;case Yo:n.depthFunc(n.ALWAYS);break;case $o:n.depthFunc(n.LESS);break;case fr:n.depthFunc(n.LEQUAL);break;case Ko:n.depthFunc(n.EQUAL);break;case Jo:n.depthFunc(n.GEQUAL);break;case Zo:n.depthFunc(n.GREATER);break;case jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ae=Se}},setLocked:function(Se){P=Se},setClear:function(Se){_e!==Se&&(_e=Se,q&&(Se=1-Se),n.clearDepth(Se))},reset:function(){P=!1,ne=null,ae=null,_e=null,q=!1}}}function s(){let P=!1,q=null,ne=null,ae=null,_e=null,Se=null,Je=null,ie=null,at=null;return{setTest:function(Fe){P||(Fe?be(n.STENCIL_TEST):We(n.STENCIL_TEST))},setMask:function(Fe){q!==Fe&&!P&&(n.stencilMask(Fe),q=Fe)},setFunc:function(Fe,Me,ot){(ne!==Fe||ae!==Me||_e!==ot)&&(n.stencilFunc(Fe,Me,ot),ne=Fe,ae=Me,_e=ot)},setOp:function(Fe,Me,ot){(Se!==Fe||Je!==Me||ie!==ot)&&(n.stencilOp(Fe,Me,ot),Se=Fe,Je=Me,ie=ot)},setLocked:function(Fe){P=Fe},setClear:function(Fe){at!==Fe&&(n.clearStencil(Fe),at=Fe)},reset:function(){P=!1,q=null,ne=null,ae=null,_e=null,Se=null,Je=null,ie=null,at=null}}}let r=new t,a=new i,o=new s,c={},l=new WeakMap,u={},h={},f={},p=new WeakMap,m=[],_=null,v=!1,g=null,x=null,w=null,T=null,A=null,S=null,y=null,b=new xt(0,0,0),I=0,R=!1,N=null,F=null,U=null,O=null,V=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,X=n.getParameter(n.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Q>=2);let ee=null,pe={},Ee=n.getParameter(n.SCISSOR_BOX),tt=n.getParameter(n.VIEWPORT),$=new rt().fromArray(Ee),xe=new rt().fromArray(tt);function Pe(P,q,ne,ae){let _e=new Uint8Array(4),Se=n.createTexture();n.bindTexture(P,Se),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Je=0;Je<ne;Je++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(q,0,n.RGBA,1,1,ae,0,n.RGBA,n.UNSIGNED_BYTE,_e):n.texImage2D(q+Je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_e);return Se}let He={};He[n.TEXTURE_2D]=Pe(n.TEXTURE_2D,n.TEXTURE_2D,1),He[n.TEXTURE_CUBE_MAP]=Pe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),He[n.TEXTURE_2D_ARRAY]=Pe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),He[n.TEXTURE_3D]=Pe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),be(n.DEPTH_TEST),a.setFunc(fr),ye(!1),nt(th),be(n.CULL_FACE),ce(ks);function be(P){u[P]!==!0&&(n.enable(P),u[P]=!0)}function We(P){u[P]!==!1&&(n.disable(P),u[P]=!1)}function kt(P,q){return P===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===q&&f[n.READ_FRAMEBUFFER]===q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,q),f[n.DRAW_FRAMEBUFFER]=q,f[n.READ_FRAMEBUFFER]=q,!0):f[P]===q?!1:(n.bindFramebuffer(P,q),f[P]=q,!0)}function qe(P){return P===n.FRAMEBUFFER&&(P=n.DRAW_FRAMEBUFFER),f[P]||null}function lt(P,q){let ne=m,ae=!1;if(P){ne=p.get(q),ne===void 0&&(ne=[],p.set(q,ne));let _e=P.textures;if(ne.length!==_e.length||ne[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Je=_e.length;Se<Je;Se++)ne[Se]=n.COLOR_ATTACHMENT0+Se;ne.length=_e.length,ae=!0}}else ne[0]!==n.BACK&&(ne[0]=n.BACK,ae=!0);ae&&n.drawBuffers(ne)}function bt(P){return _!==P?(n.useProgram(P),_=P,!0):!1}let j={[Ds]:n.FUNC_ADD,[dp]:n.FUNC_SUBTRACT,[fp]:n.FUNC_REVERSE_SUBTRACT};j[pp]=n.MIN,j[mp]=n.MAX;let de={[gp]:n.ZERO,[Cc]:n.ONE,[vp]:n.SRC_COLOR,[sh]:n.SRC_ALPHA,[Mp]:n.SRC_ALPHA_SATURATE,[bp]:n.DST_COLOR,[_p]:n.DST_ALPHA,[yp]:n.ONE_MINUS_SRC_COLOR,[La]:n.ONE_MINUS_SRC_ALPHA,[Sp]:n.ONE_MINUS_DST_COLOR,[xp]:n.ONE_MINUS_DST_ALPHA,[wp]:n.CONSTANT_COLOR,[Tp]:n.ONE_MINUS_CONSTANT_COLOR,[Ep]:n.CONSTANT_ALPHA,[Ap]:n.ONE_MINUS_CONSTANT_ALPHA};function ce(P,q,ne,ae,_e,Se,Je,ie,at,Fe){if(P===ks){v===!0&&(We(n.BLEND),v=!1);return}if(v===!1&&(be(n.BLEND),v=!0),P!==Ac){if(P!==g||Fe!==R){if((x!==Ds||A!==Ds)&&(n.blendEquation(n.FUNC_ADD),x=Ds,A=Ds),Fe)switch(P){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFunc(n.ONE,n.ONE);break;case nh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ih:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",P);break}else switch(P){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nh:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",P);break}w=null,T=null,S=null,y=null,b.set(0,0,0),I=0,g=P,R=Fe}return}_e=_e||q,Se=Se||ne,Je=Je||ae,(q!==x||_e!==A)&&(n.blendEquationSeparate(j[q],j[_e]),x=q,A=_e),(ne!==w||ae!==T||Se!==S||Je!==y)&&(n.blendFuncSeparate(de[ne],de[ae],de[Se],de[Je]),w=ne,T=ae,S=Se,y=Je),(ie.equals(b)===!1||at!==I)&&(n.blendColor(ie.r,ie.g,ie.b,at),b.copy(ie),I=at),g=P,R=!1}function Re(P,q){P.side===nn?We(n.CULL_FACE):be(n.CULL_FACE);let ne=P.side===an;q&&(ne=!ne),ye(ne),P.blending===Cr&&P.transparent===!1?ce(ks):ce(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let ae=P.stencilWrite;o.setTest(ae),ae&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),ht(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?be(n.SAMPLE_ALPHA_TO_COVERAGE):We(n.SAMPLE_ALPHA_TO_COVERAGE)}function ye(P){N!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),N=P)}function nt(P){P!==lp?(be(n.CULL_FACE),P!==F&&(P===th?n.cullFace(n.BACK):P===up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):We(n.CULL_FACE),F=P}function Oe(P){P!==U&&(H&&n.lineWidth(P),U=P)}function ht(P,q,ne){P?(be(n.POLYGON_OFFSET_FILL),(O!==q||V!==ne)&&(O=q,V=ne,a.getReversed()&&(q=-q,ne=-ne),n.polygonOffset(q,ne))):We(n.POLYGON_OFFSET_FILL)}function vt(P){P?be(n.SCISSOR_TEST):We(n.SCISSOR_TEST)}function Mt(P){P===void 0&&(P=n.TEXTURE0+Y-1),ee!==P&&(n.activeTexture(P),ee=P)}function D(P,q,ne){ne===void 0&&(ee===null?ne=n.TEXTURE0+Y-1:ne=ee);let ae=pe[ne];ae===void 0&&(ae={type:void 0,texture:void 0},pe[ne]=ae),(ae.type!==P||ae.texture!==q)&&(ee!==ne&&(n.activeTexture(ne),ee=ne),n.bindTexture(P,q||He[P]),ae.type=P,ae.texture=q)}function qt(){let P=pe[ee];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function dt(){try{n.compressedTexImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Ct(){try{n.compressedTexImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function ue(){try{n.texSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Ye(){try{n.compressedTexSubImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function Qe(){try{n.compressedTexSubImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function C(){try{n.texStorage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function M(){try{n.texStorage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function B(){try{n.texImage2D(...arguments)}catch(P){$e("WebGLState:",P)}}function te(){try{n.texImage3D(...arguments)}catch(P){$e("WebGLState:",P)}}function Z(P){return h[P]!==void 0?h[P]:n.getParameter(P)}function he(P,q){h[P]!==q&&(n.pixelStorei(P,q),h[P]=q)}function me(P){$.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),$.copy(P))}function K(P){xe.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),xe.copy(P))}function J(P,q){let ne=l.get(q);ne===void 0&&(ne=new WeakMap,l.set(q,ne));let ae=ne.get(P);ae===void 0&&(ae=n.getUniformBlockIndex(q,P.name),n.uniformBlockBinding(q,ae,ae),ne.set(P,ae))}function fe(P,q,ne){let _e=l.get(q).get(P);c[_e]!==ne&&(n.bindBufferBase(n.UNIFORM_BUFFER,_e,ne),c[_e]=ne)}function Ie(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},ee=null,pe={},f={},c={},p=new WeakMap,m=[],_=null,v=!1,g=null,x=null,w=null,T=null,A=null,S=null,y=null,b=new xt(0,0,0),I=0,R=!1,N=null,F=null,U=null,O=null,V=null,$.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:be,disable:We,bindFramebuffer:kt,getBoundFramebuffer:qe,drawBuffers:lt,useProgram:bt,setBlending:ce,setMaterial:Re,setFlipSided:ye,setCullFace:nt,setLineWidth:Oe,setPolygonOffset:ht,setScissorTest:vt,activeTexture:Mt,bindTexture:D,unbindTexture:qt,compressedTexImage2D:dt,compressedTexImage3D:Ct,texImage2D:B,texImage3D:te,pixelStorei:he,getParameter:Z,updateUBOMapping:J,uniformBlockBinding:fe,texStorage2D:C,texStorage3D:M,texSubImage2D:ue,texSubImage3D:Gt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Qe,scissor:me,viewport:K,reset:Ie}}function q1(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,u=new WeakMap,h=new Set,f,p=new WeakMap,m=new Set,_=new FinalizationRegistry(C=>m.delete(C)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,M){return v?new OffscreenCanvas(C,M):mr("canvas")}function x(C,M,B){let te=1,Z=Qe(C);if((Z.width>B||Z.height>B)&&(te=B/Math.max(Z.width,Z.height)),te<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let he=Math.floor(te*Z.width),me=Math.floor(te*Z.height);f===void 0&&(f=g(he,me));let K=M?g(he,me):f;return K.width=he,K.height=me,K.getContext("2d").drawImage(C,0,0,he,me),Xe("WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+he+"x"+me+")."),K}else return"data"in C&&Xe("WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),C;return C}function w(C){return C.type===Rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function T(C){n.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(C,M,B,te,Z,he=!1){if(C!==null){if(n[C]!==void 0)return n[C];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let me;te&&(me=e.get("EXT_texture_norm16"),me||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(B===n.FLOAT&&(K=n.R32F),B===n.HALF_FLOAT&&(K=n.R16F),B===n.UNSIGNED_BYTE&&(K=n.R8),B===n.UNSIGNED_SHORT&&me&&(K=me.R16_EXT),B===n.SHORT&&me&&(K=me.R16_SNORM_EXT)),M===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.R8UI),B===n.UNSIGNED_SHORT&&(K=n.R16UI),B===n.UNSIGNED_INT&&(K=n.R32UI),B===n.BYTE&&(K=n.R8I),B===n.SHORT&&(K=n.R16I),B===n.INT&&(K=n.R32I)),M===n.RG&&(B===n.FLOAT&&(K=n.RG32F),B===n.HALF_FLOAT&&(K=n.RG16F),B===n.UNSIGNED_BYTE&&(K=n.RG8),B===n.UNSIGNED_SHORT&&me&&(K=me.RG16_EXT),B===n.SHORT&&me&&(K=me.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RG8UI),B===n.UNSIGNED_SHORT&&(K=n.RG16UI),B===n.UNSIGNED_INT&&(K=n.RG32UI),B===n.BYTE&&(K=n.RG8I),B===n.SHORT&&(K=n.RG16I),B===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGB8UI),B===n.UNSIGNED_SHORT&&(K=n.RGB16UI),B===n.UNSIGNED_INT&&(K=n.RGB32UI),B===n.BYTE&&(K=n.RGB8I),B===n.SHORT&&(K=n.RGB16I),B===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),B===n.UNSIGNED_INT&&(K=n.RGBA32UI),B===n.BYTE&&(K=n.RGBA8I),B===n.SHORT&&(K=n.RGBA16I),B===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(B===n.UNSIGNED_SHORT&&me&&(K=me.RGB16_EXT),B===n.SHORT&&me&&(K=me.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let J=he?sa:_t.getTransfer(Z);B===n.FLOAT&&(K=n.RGBA32F),B===n.HALF_FLOAT&&(K=n.RGBA16F),B===n.UNSIGNED_BYTE&&(K=J===Et?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&me&&(K=me.RGBA16_EXT),B===n.SHORT&&me&&(K=me.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function y(C,M){let B;return C?M===null||M===Bn||M===Ns?B=n.DEPTH24_STENCIL8:M===Rn?B=n.DEPTH32F_STENCIL8:M===Rr&&(B=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Bn||M===Ns?B=n.DEPTH_COMPONENT24:M===Rn?B=n.DEPTH_COMPONENT32F:M===Rr&&(B=n.DEPTH_COMPONENT16),B}function b(C,M){return w(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ot&&C.minFilter!==bn?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function I(C){let M=new WeakRef(C);i.get(C).__ref=M,m.add(M),_.register(C,M,M)}function R(C){let M=i.get(C).__ref;M!==void 0&&(m.delete(M),_.unregister(M))}function N(C){U(C.target)}function F(C){O(C.target)}function U(C){C.removeEventListener("dispose",N),R(C),Y(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function O(C){C.removeEventListener("dispose",F),R(C),Q(C)}function V(){for(let C of m){let M=C.deref();M!==void 0&&(M.isRenderTarget===!0?O(M):U(M))}m.clear(),h.clear()}function Y(C){let M=i.get(C);if(M.__webglInit===void 0)return;let B=C.source,te=p.get(B);if(te){let Z=te[M.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&H(C),Object.keys(te).length===0&&p.delete(B)}i.remove(C)}function H(C){let M=i.get(C);n.deleteTexture(M.__webglTexture);let B=C.source,te=p.get(B);delete te[M.__cacheKey],a.memory.textures--}function Q(C){let M=i.get(C);M.__depthDisposeCallback&&M.__depthDisposeCallback();let B=C.depthTexture;if(B&&B.renderTarget===C&&U(B),C.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let he=0;he<M.__webglFramebuffer[Z].length;he++)n.deleteFramebuffer(M.__webglFramebuffer[Z][he]);else n.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)n.deleteFramebuffer(M.__webglFramebuffer[Z]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let te=C.textures;for(let Z=0,he=te.length;Z<he;Z++){let me=i.get(te[Z]);me.__webglTexture&&(n.deleteTexture(me.__webglTexture),a.memory.textures--),i.remove(te[Z])}i.remove(C)}let X=0;function ee(){X=0}function pe(){return X}function Ee(C){X=C}function tt(){let C=X;return C>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,C}function $(C){let M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.mipmapsAutoUpdate),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function xe(C,M){let B=i.get(C);if(C.isVideoTexture&&Gt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&B.__version!==C.version){let te=C.image;if(te===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{ce(B,C,M);return}}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+M)}function Pe(C,M){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ce(B,C,M);return}else C.isExternalTexture&&(B.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+M)}function He(C,M){let B=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&B.__version!==C.version){ce(B,C,M);return}t.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+M)}function be(C,M){let B=i.get(C);if(C.version>0&&B.__version!==C.version){Re(B,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+M)}let We={[pr]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[Qo]:n.MIRRORED_REPEAT},kt={[Ot]:n.NEAREST,[Rc]:n.NEAREST_MIPMAP_NEAREST,[ph]:n.NEAREST_MIPMAP_LINEAR,[bn]:n.LINEAR,[Ip]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},qe={[Np]:n.NEVER,[Th]:n.ALWAYS,[Up]:n.LESS,[Mh]:n.LEQUAL,[Fp]:n.EQUAL,[wh]:n.GEQUAL,[Op]:n.GREATER,[Bp]:n.NOTEQUAL};function lt(C,M){let B=M.magFilter,te=M.minFilter;if(M.type===Rn&&M.format!==yi&&M.format!==Mi&&e.has("OES_texture_float_linear")===!1&&((B!==Ot||te!==Ot&&te!==Rc)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Ot,te=te!==Ot&&te!==bn&&M.mipmaps.length>0?Rc:Ot),n.texParameteri(C,n.TEXTURE_WRAP_S,We[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,We[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,We[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,kt[B]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,kt[te]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,qe[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ot||M.minFilter!==ph&&M.minFilter!==Si||M.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function bt(C,M){let B=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",N),I(M));let te=M.source,Z=p.get(te);Z===void 0&&(Z={},p.set(te,Z));let he=$(M);if(he!==C.__cacheKey){Z[he]===void 0&&(Z[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Z[he].usedTimes++;let me=Z[C.__cacheKey];me!==void 0&&(Z[C.__cacheKey].usedTimes--,me.usedTimes===0&&H(M)),C.__cacheKey=he,C.__webglTexture=Z[he].texture}return B}function j(C,M,B){return Math.floor(Math.floor(C/B)/M)}function de(C,M,B,te){let he=C.updateRanges;if(he.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,B,te,M.data);else{he.sort((Ie,P)=>Ie.start-P.start);let me=0;for(let Ie=1;Ie<he.length;Ie++){let P=he[me],q=he[Ie],ne=P.start+P.count,ae=j(q.start,M.width,4),_e=j(P.start,M.width,4);q.start<=ne+1&&ae===_e&&j(q.start+q.count-1,M.width,4)===ae?P.count=Math.max(P.count,q.start+q.count-P.start):(++me,he[me]=q)}he.length=me+1;let K=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let Ie=0,P=he.length;Ie<P;Ie++){let q=he[Ie],ne=Math.floor(q.start/4),ae=Math.ceil(q.count/4),_e=ne%M.width,Se=Math.floor(ne/M.width),Je=ae,ie=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(n.UNPACK_SKIP_ROWS,Se),t.texSubImage2D(n.TEXTURE_2D,0,_e,Se,Je,ie,B,te,M.data)}C.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,K),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,fe)}}function ce(C,M,B){let te=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(te=n.TEXTURE_3D);let Z=bt(C,M),he=M.source;t.bindTexture(te,C.__webglTexture,n.TEXTURE0+B);let me=i.get(he);if(he.version!==me.__version||Z===!0){if(t.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ie=_t.getPrimaries(_t.workingColorSpace),at=M.colorSpace===Bi?null:_t.getPrimaries(M.colorSpace),Fe=M.colorSpace===Bi||ie===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe)}t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let J=x(M.image,!1,s.maxTextureSize);J=Ye(M,J);let fe=r.convert(M.format,M.colorSpace),Ie=r.convert(M.type),P=S(M.internalFormat,fe,Ie,M.normalized,M.colorSpace,M.isVideoTexture);lt(te,M);let q,ne=M.mipmaps,ae=M.isVideoTexture!==!0,_e=me.__version===void 0||Z===!0,Se=he.dataReady,Je=b(M,J);if(M.isDepthTexture)P=y(M.format===Mi,M.type),_e&&(ae?t.texStorage2D(n.TEXTURE_2D,1,P,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,fe,Ie,null));else if(M.isDataTexture)if(ne.length>0){ae&&_e&&t.texStorage2D(n.TEXTURE_2D,Je,P,ne[0].width,ne[0].height);for(let ie=0,at=ne.length;ie<at;ie++)q=ne[ie],ae?Se&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,fe,Ie,q.data):t.texImage2D(n.TEXTURE_2D,ie,P,q.width,q.height,0,fe,Ie,q.data);M.generateMipmaps=!1}else ae?(_e&&t.texStorage2D(n.TEXTURE_2D,Je,P,J.width,J.height),Se&&de(M,J,fe,Ie)):t.texImage2D(n.TEXTURE_2D,0,P,J.width,J.height,0,fe,Ie,J.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){ae&&_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,P,ne[0].width,ne[0].height,J.depth);for(let ie=0,at=ne.length;ie<at;ie++)if(q=ne[ie],M.format!==$n)if(fe!==null)if(ae){if(Se)if(M.layerUpdates.size>0){let Fe=Dh(q.width,q.height,M.format,M.type);for(let Me of M.layerUpdates){let ot=q.data.subarray(Me*Fe/q.data.BYTES_PER_ELEMENT,(Me+1)*Fe/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Me,q.width,q.height,1,fe,ot)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,fe,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,P,q.width,q.height,J.depth,0,q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ae?Se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,q.width,q.height,J.depth,fe,Ie,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,P,q.width,q.height,J.depth,0,fe,Ie,q.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{ae&&_e&&t.texStorage2D(n.TEXTURE_2D,Je,P,ne[0].width,ne[0].height);for(let ie=0,at=ne.length;ie<at;ie++)q=ne[ie],M.format!==$n?fe!==null?ae?Se&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,fe,q.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,P,q.width,q.height,0,q.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ae?Se&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,q.width,q.height,fe,Ie,q.data):t.texImage2D(n.TEXTURE_2D,ie,P,q.width,q.height,0,fe,Ie,q.data)}else if(M.isDataArrayTexture)if(ae){if(_e&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Je,P,J.width,J.height,J.depth),Se)if(M.layerUpdates.size>0){let ie=Dh(J.width,J.height,M.format,M.type);for(let at of M.layerUpdates){let Fe=J.data.subarray(at*ie/J.data.BYTES_PER_ELEMENT,(at+1)*ie/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,J.width,J.height,1,fe,Ie,Fe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,fe,Ie,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,P,J.width,J.height,J.depth,0,fe,Ie,J.data);else if(M.isData3DTexture)ae?(_e&&t.texStorage3D(n.TEXTURE_3D,Je,P,J.width,J.height,J.depth),Se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,fe,Ie,J.data)):t.texImage3D(n.TEXTURE_3D,0,P,J.width,J.height,J.depth,0,fe,Ie,J.data);else if(M.isFramebufferTexture){if(_e)if(ae)t.texStorage2D(n.TEXTURE_2D,Je,P,J.width,J.height);else{let ie=J.width,at=J.height;for(let Fe=0;Fe<Je;Fe++)t.texImage2D(n.TEXTURE_2D,Fe,P,ie,at,0,fe,Ie,null),ie>>=1,at>>=1}}else if(M.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ie=n.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ie){ie.appendChild(J),h.add(M),ie.onpaint=ot=>{let Yt=ot.changedElements;for(let Jn of h)Yt.includes(Jn.image)&&(Jn.needsUpdate=!0)},ie.requestPaint();return}let at;try{at=ie.getElementImageDefaultSize(J)}catch(ot){if(ot.name!=="InvalidStateError")throw ot;ie.requestPaint();return}let Fe=Math.ceil(at.width),Me=Math.ceil(at.height);if(Fe===0||Me===0)return;(_e||C.__width!==Fe||C.__height!==Me)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Fe,Me,0,n.RGBA,n.UNSIGNED_BYTE,null),C.__width=Fe,C.__height=Me),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:Fe,height:Me}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ae&&_e){let ie=Qe(ne[0]);t.texStorage2D(n.TEXTURE_2D,Je,P,ie.width,ie.height)}for(let ie=0,at=ne.length;ie<at;ie++)q=ne[ie],ae?Se&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,fe,Ie,q):t.texImage2D(n.TEXTURE_2D,ie,P,fe,Ie,q);M.generateMipmaps=!1}else if(ae){if(_e){let ie=Qe(J);t.texStorage2D(n.TEXTURE_2D,Je,P,ie.width,ie.height)}Se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ie,J)}else t.texImage2D(n.TEXTURE_2D,0,P,fe,Ie,J);w(M)&&M.mipmapsAutoUpdate===!0&&T(te),me.__version=he.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function Re(C,M,B){if(M.image.length!==6)return;let te=bt(C,M),Z=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+B);let he=i.get(Z);if(Z.version!==he.__version||te===!0){t.activeTexture(n.TEXTURE0+B);let me=_t.getPrimaries(_t.workingColorSpace),K=M.colorSpace===Bi?null:_t.getPrimaries(M.colorSpace),J=M.colorSpace===Bi||me===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let fe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ie=M.image[0]&&M.image[0].isDataTexture,P=[];for(let Me=0;Me<6;Me++)!fe&&!Ie?P[Me]=x(M.image[Me],!0,s.maxCubemapSize):P[Me]=Ie?M.image[Me].image:M.image[Me],P[Me]=Ye(M,P[Me]);let q=P[0],ne=r.convert(M.format,M.colorSpace),ae=r.convert(M.type),_e=S(M.internalFormat,ne,ae,M.normalized,M.colorSpace),Se=M.isVideoTexture!==!0,Je=he.__version===void 0||te===!0,ie=Z.dataReady,at=b(M,q);lt(n.TEXTURE_CUBE_MAP,M);let Fe;if(M.isDepthTexture){if(_e=y(M.format===Mi,M.type),Je)if(Se)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,_e,q.width,q.height);else for(let Me=0;Me<6;Me++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,q.width,q.height,0,ne,ae,null)}else if(fe){Se&&Je&&t.texStorage2D(n.TEXTURE_CUBE_MAP,at,_e,q.width,q.height);for(let Me=0;Me<6;Me++){Fe=P[Me].mipmaps;for(let ot=0;ot<Fe.length;ot++){let Yt=Fe[ot];M.format!==$n?ne!==null?Se?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,0,0,Yt.width,Yt.height,ne,Yt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,_e,Yt.width,Yt.height,0,Yt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Se?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,0,0,Yt.width,Yt.height,ne,ae,Yt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot,_e,Yt.width,Yt.height,0,ne,ae,Yt.data)}}}else{if(Fe=M.mipmaps,Se&&Je){Fe.length>0&&at++;let Me=Qe(P[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,at,_e,Me.width,Me.height)}for(let Me=0;Me<6;Me++)if(Ie){Se?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,P[Me].width,P[Me].height,ne,ae,P[Me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,P[Me].width,P[Me].height,0,ne,ae,P[Me].data);for(let ot=0;ot<Fe.length;ot++){let Jn=Fe[ot].image[Me].image;Se?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,0,0,Jn.width,Jn.height,ne,ae,Jn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,_e,Jn.width,Jn.height,0,ne,ae,Jn.data)}}else{Se?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,0,0,ne,ae,P[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0,_e,ne,ae,P[Me]);for(let ot=0;ot<Fe.length;ot++){let Yt=Fe[ot];Se?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,0,0,ne,ae,Yt.image[Me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Me,ot+1,_e,ne,ae,Yt.image[Me])}}}w(M)&&M.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),he.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ye(C,M,B,te,Z,he){let me=r.convert(B.format,B.colorSpace),K=r.convert(B.type),J=S(B.internalFormat,me,K,B.normalized,B.colorSpace),fe=i.get(M),Ie=i.get(B);if(Ie.__renderTarget=M,!fe.__hasExternalTextures){let P=Math.max(1,M.width>>he),q=Math.max(1,M.height>>he);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?t.texImage3D(Z,he,J,P,q,M.depth,0,me,K,null):t.texImage2D(Z,he,J,P,q,0,me,K,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),ue(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,Z,Ie.__webglTexture,0,Ct(M)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,Z,Ie.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function nt(C,M,B){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){let te=M.depthTexture,Z=te&&te.isDepthTexture?te.type:null,he=y(M.stencilBuffer,Z),me=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ue(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(M),he,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(M),he,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,he,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,C)}else{let te=M.textures;for(let Z=0;Z<te.length;Z++){let he=te[Z],me=r.convert(he.format,he.colorSpace),K=r.convert(he.type),J=S(he.internalFormat,me,K,he.normalized,he.colorSpace);ue(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ct(M),J,M.width,M.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ct(M),J,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,J,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(C,M,B){let te=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Z=i.get(M.depthTexture);Z.__renderTarget=M;let he=te?M.depthTexture.image[0]:M.depthTexture.image;(!Z.__webglTexture||he.width!==M.width||he.height!==M.height)&&(he.width=M.width,he.height=M.height,M.depthTexture.needsUpdate=!0),te?be(M.depthTexture,0):xe(M.depthTexture,0);let me=Z.__webglTexture,K=Ct(M),J=te?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,fe=M.depthTexture.format===Mi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===yi)ue(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,J,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,fe,J,me,0);else if(M.depthTexture.format===Mi)ue(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,fe,J,me,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,fe,J,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(C){let M=i.get(C),B=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){let te=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),te){let Z=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,te.removeEventListener("dispose",Z)};te.addEventListener("dispose",Z),M.__depthDisposeCallback=Z}M.__boundDepthTexture=te}if(C.depthTexture&&!M.__autoAllocateDepthBuffer)if(B)for(let te=0;te<6;te++)Oe(M.__webglFramebuffer[te],C,te);else C.texture.mipmaps.length>0?Oe(M.__webglFramebuffer[0],C,0):Oe(M.__webglFramebuffer,C,0);else if(B){M.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[te]),M.__webglDepthbuffer[te]===void 0)M.__webglDepthbuffer[te]=n.createRenderbuffer(),nt(M.__webglDepthbuffer[te],C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,he)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),nt(M.__webglDepthbuffer,C,!1);else{let Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,he)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(C,M,B){let te=i.get(C);M!==void 0&&ye(te.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&ht(C)}function Mt(C){let M=C.texture,B=i.get(C),te=i.get(M);C.addEventListener("dispose",F),I(C);let Z=C.textures,he=C.isWebGLCubeRenderTarget===!0,me=Z.length>1;if(me||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=M.version,a.memory.textures++),he){B.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){B.__webglFramebuffer[K]=[];for(let J=0;J<M.mipmaps.length;J++)B.__webglFramebuffer[K][J]=n.createFramebuffer()}else B.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){B.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)B.__webglFramebuffer[K]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(me)for(let K=0,J=Z.length;K<J;K++){let fe=i.get(Z[K]);fe.__webglTexture===void 0&&(fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&ue(C)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let K=0;K<Z.length;K++){let J=Z[K];B.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[K]);let fe=r.convert(J.format,J.colorSpace),Ie=r.convert(J.type),P=S(J.internalFormat,fe,Ie,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),q=Ct(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,q,P,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,B.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),nt(B.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),lt(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ye(B.__webglFramebuffer[K][J],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else ye(B.__webglFramebuffer[K],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);w(M)?T(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}else if(me){for(let K=0,J=Z.length;K<J;K++){let fe=Z[K],Ie=i.get(fe),P=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(P=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(P,Ie.__webglTexture),lt(P,fe),ye(B.__webglFramebuffer,C,fe,n.COLOR_ATTACHMENT0+K,P,0),w(fe)&&T(P)}t.unbindTexture()}else{let K=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(K=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(K,te.__webglTexture),lt(K,M),M.mipmaps.length>0)for(let J=0;J<M.mipmaps.length;J++)ye(B.__webglFramebuffer[J],C,M,n.COLOR_ATTACHMENT0,K,J);else ye(B.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,K,0);w(M)?T(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&ht(C)}function D(C){let M=C.textures;for(let B=0,te=M.length;B<te;B++){let Z=M[B];if(w(Z)&&Z.mipmapsAutoUpdate===!0){let he=A(C),me=i.get(Z).__webglTexture;t.bindTexture(he,me),T(he),t.unbindTexture()}}}let qt=[];function dt(C){if(C.samples>0){if(ue(C)===!1){let M=C.textures,B=C.width,te=C.height,Z=n.COLOR_BUFFER_BIT,he=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(C),K=M.length>1;if(K)for(let fe=0;fe<M.length;fe++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<M.length;fe++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=i.get(M[fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ie,0)}n.blitFramebuffer(0,0,B,te,0,0,B,te,Z,n.NEAREST),c===!0&&(qt.length=0,qt.push(n.COLOR_ATTACHMENT0+fe),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&qt.push(he),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let fe=0;fe<M.length;fe++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=i.get(M[fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.TEXTURE_2D,Ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ct(C){return Math.min(s.maxSamples,C.samples)}function ue(C){let M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Gt(C){let M=a.render.frame;u.get(C)!==M&&(u.set(C,M),C.update())}function Ye(C,M){let B=C.colorSpace,te=C.format,Z=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||B!==Ni&&B!==Bi&&(_t.getTransfer(B)===Et?(te!==$n||Z!==On)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",B)),M}function Qe(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=tt,this.resetTextureUnits=ee,this.getTextureUnits=pe,this.setTextureUnits=Ee,this.setTexture2D=xe,this.setTexture2DArray=Pe,this.setTexture3D=He,this.setTextureCube=be,this.rebindTextures=vt,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=ue,this.dispose=V}function Y1(n,e){function t(i,s=Bi){let r,a=_t.getTransfer(s);if(i===On)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Lc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mh)return n.BYTE;if(i===gh)return n.SHORT;if(i===Rr)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===Bn)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===pn)return n.HALF_FLOAT;if(i===_h)return n.ALPHA;if(i===xh)return n.RGB;if(i===$n)return n.RGBA;if(i===yi)return n.DEPTH_COMPONENT;if(i===Mi)return n.DEPTH_STENCIL;if(i===bh)return n.RED;if(i===kc)return n.RED_INTEGER;if(i===is)return n.RG;if(i===Dc)return n.RG_INTEGER;if(i===Nc)return n.RGBA_INTEGER;if(i===Na||i===Ua||i===Fa||i===Oa)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Uc||i===Fc||i===Oc||i===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Uc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zc||i===Gc||i===Vc||i===Hc||i===Wc||i===Ba||i===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zc||i===Gc)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Vc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hc)return r.COMPRESSED_R11_EAC;if(i===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ba)return r.COMPRESSED_RG11_EAC;if(i===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===qc||i===Yc||i===$c||i===Kc||i===Jc||i===Zc||i===jc||i===Qc||i===el||i===tl||i===nl||i===il||i===sl||i===rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===qc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===$c)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Kc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Jc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===jc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qc)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===el)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===tl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===il)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===sl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===rl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===al||i===ol||i===cl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===al)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ll||i===ul||i===za||i===hl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===ll)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===za)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===hl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ns?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}function Z1(n,e){function t(v,g){v.matrixAutoUpdate===!0&&v.updateMatrix(),g.value.copy(v.matrix)}function i(v,g){g.color.getRGB(v.fogColor.value,Ih(n)),g.isFog?(v.fogNear.value=g.near,v.fogFar.value=g.far):g.isFogExp2&&(v.fogDensity.value=g.density)}function s(v,g,x,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(v,g):g.isMeshLambertMaterial?(r(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(v,g),h(v,g)):g.isMeshPhongMaterial?(r(v,g),u(v,g),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(v,g),f(v,g),g.isMeshPhysicalMaterial&&p(v,g,T)):g.isMeshMatcapMaterial?(r(v,g),m(v,g)):g.isMeshDepthMaterial?r(v,g):g.isMeshDistanceMaterial?(r(v,g),_(v,g)):g.isMeshNormalMaterial?r(v,g):g.isLineBasicMaterial?(a(v,g),g.isLineDashedMaterial&&o(v,g)):g.isPointsMaterial?c(v,g,x,w):g.isSpriteMaterial?l(v,g):g.isShadowMaterial?(v.color.value.copy(g.color),v.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(v,g){v.opacity.value=g.opacity,g.color&&v.diffuse.value.copy(g.color),g.emissive&&v.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.bumpMap&&(v.bumpMap.value=g.bumpMap,t(g.bumpMap,v.bumpMapTransform),v.bumpScale.value=g.bumpScale,g.side===an&&(v.bumpScale.value*=-1)),g.normalMap&&(v.normalMap.value=g.normalMap,t(g.normalMap,v.normalMapTransform),v.normalScale.value.copy(g.normalScale),g.side===an&&v.normalScale.value.negate()),g.displacementMap&&(v.displacementMap.value=g.displacementMap,t(g.displacementMap,v.displacementMapTransform),v.displacementScale.value=g.displacementScale,v.displacementBias.value=g.displacementBias),g.emissiveMap&&(v.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,v.emissiveMapTransform)),g.specularMap&&(v.specularMap.value=g.specularMap,t(g.specularMap,v.specularMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest);let x=e.get(g),w=x.envMap,T=x.envMapRotation;w&&(v.envMap.value=w,v.envMapRotation.value.setFromMatrix4(J1.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Rm),v.reflectivity.value=g.reflectivity,v.ior.value=g.ior,v.refractionRatio.value=g.refractionRatio),g.lightMap&&(v.lightMap.value=g.lightMap,v.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,v.lightMapTransform)),g.aoMap&&(v.aoMap.value=g.aoMap,v.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,v.aoMapTransform))}function a(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform))}function o(v,g){v.dashSize.value=g.dashSize,v.totalSize.value=g.dashSize+g.gapSize,v.scale.value=g.scale}function c(v,g,x,w){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.size.value=g.size*x,v.scale.value=w*.5,g.map&&(v.map.value=g.map,t(g.map,v.uvTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function l(v,g){v.diffuse.value.copy(g.color),v.opacity.value=g.opacity,v.rotation.value=g.rotation,g.map&&(v.map.value=g.map,t(g.map,v.mapTransform)),g.alphaMap&&(v.alphaMap.value=g.alphaMap,t(g.alphaMap,v.alphaMapTransform)),g.alphaTest>0&&(v.alphaTest.value=g.alphaTest)}function u(v,g){v.specular.value.copy(g.specular),v.shininess.value=Math.max(g.shininess,1e-4)}function h(v,g){g.gradientMap&&(v.gradientMap.value=g.gradientMap)}function f(v,g){v.metalness.value=g.metalness,g.metalnessMap&&(v.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,v.metalnessMapTransform)),v.roughness.value=g.roughness,g.roughnessMap&&(v.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,v.roughnessMapTransform)),g.envMap&&(v.envMapIntensity.value=g.envMapIntensity)}function p(v,g,x){v.ior.value=g.ior,g.diffuseRoughness>0&&(v.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),g.sheen>0&&(v.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),v.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(v.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,v.sheenColorMapTransform)),g.sheenRoughnessMap&&(v.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,v.sheenRoughnessMapTransform))),g.clearcoat>0&&(v.clearcoat.value=g.clearcoat,v.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(v.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,v.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(v.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===an&&v.clearcoatNormalScale.value.negate())),g.dispersion>0&&(v.dispersion.value=g.dispersion),g.retroreflectivity>0&&(v.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(v.iridescence.value=g.iridescence,v.iridescenceIOR.value=g.iridescenceIOR,v.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(v.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,v.iridescenceMapTransform)),g.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),g.transmission>0&&(v.transmission.value=g.transmission,v.transmissionSamplerMap.value=x.texture,v.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(v.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,v.transmissionMapTransform)),v.thickness.value=g.thickness,g.thicknessMap&&(v.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=g.attenuationDistance,v.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(v.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(v.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=g.specularIntensity,v.specularColor.value.copy(g.specularColor),g.specularColorMap&&(v.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,v.specularColorMapTransform)),g.specularIntensityMap&&(v.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,v.specularIntensityMapTransform))}function m(v,g){g.matcap&&(v.matcap.value=g.matcap)}function _(v,g){let x=e.get(g).light;v.referencePosition.value.setFromMatrixPosition(x.matrixWorld),v.nearDistance.value=x.shadow.camera.near,v.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function j1(n,e,t,i){let s={},r={};function a(x,w){let T=w.program;i.uniformBlockBinding(x,T,s[x.id])}function o(x,w){let T=s[x.id];T===void 0&&(m(x),T=c(x),s[x.id]=T,x.addEventListener("dispose",v));let A=w.program;i.updateUBOMapping(x,A);let S=e.render.frame;r[x.id]!==S&&(l(x),r[x.id]=S)}function c(x){let w=n.createBuffer(),T=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function l(x){let w=s[x.id],T=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let S=0,y=T.length;S<y;S++){let b=T[S];if(Array.isArray(b))for(let I=0,R=b.length;I<R;I++)u(b[I],S,I,A);else u(b,S,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,w,T,A){if(f(x,w,T,A)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let b=0;for(let I=0;I<y.length;I++){let R=y[I],N=_(R,!0);h(R,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,x.__data)}}function h(x,w,T){typeof x=="number"||typeof x=="boolean"?w[T]=x:x.isMatrix3?(w[T]=x.elements[0],w[T+1]=x.elements[1],w[T+2]=x.elements[2],w[T+3]=0,w[T+4]=x.elements[3],w[T+5]=x.elements[4],w[T+6]=x.elements[5],w[T+7]=0,w[T+8]=x.elements[6],w[T+9]=x.elements[7],w[T+10]=x.elements[8],w[T+11]=0):ArrayBuffer.isView(x)?w.set(x.subarray(0,w.length-T),T):x.toArray(w,T)}function f(x,w,T,A){let S=x.value,y=w+"_"+T;if(Array.isArray(S)){A[y]===void 0&&(A[y]=[]);let b=A[y],I=!1;for(let R=0;R<S.length;R++)p(S[R],b,R)===!0&&(I=!0);return I}return p(S,A,y)}function p(x,w,T){if(w[T]===void 0)return typeof x=="number"||typeof x=="boolean"?w[T]=x:ArrayBuffer.isView(x)?w[T]=x.slice():w[T]=x.clone(),!0;{let A=w[T];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return w[T]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function m(x){let w=x.uniforms,T=0,A=16;for(let y=0,b=w.length;y<b;y++){let I=Array.isArray(w[y])?w[y]:[w[y]];for(let R=0,N=I.length;R<N;R++){let F=I[R],U=Array.isArray(F.value)?F.value:[F.value],O=Array.isArray(w[y])||Array.isArray(F.value),V=T;for(let H=0,Q=U.length;H<Q;H++){let X=U[H],ee=_(X,O),pe=T%A,Ee=pe%ee.boundary,tt=pe+Ee;T+=Ee,tt!==0&&A-tt<ee.storage&&(T+=A-tt),H===0&&(V=T),T+=ee.storage}let Y=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Y((T-V)/Float32Array.BYTES_PER_ELEMENT),F.__offset=V}}let S=T%A;return S>0&&(T+=A-S),x.__size=T,x.__cache={},this}function _(x,w){let T={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(T.boundary=4,T.storage=4):x.isVector2?(T.boundary=8,T.storage=8):x.isVector3||x.isColor?(T.boundary=16,T.storage=12):x.isVector4?(T.boundary=16,T.storage=16):x.isMatrix3?(T.boundary=16,T.storage=48):x.isMatrix4?(T.boundary=16,T.storage=64):x.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(T.boundary=16,T.storage=x.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",x),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function v(x){let w=x.target;w.removeEventListener("dispose",v),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:g}}function eb(){return wi===null&&(wi=new ha(Q1,16,16,is,pn),wi.name="DFG_LUT",wi.minFilter=bn,wi.magFilter=bn,wi.wrapS=gi,wi.wrapT=gi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var pv,mv,gv,vv,yv,_v,xv,bv,Sv,Mv,wv,Tv,Ev,Av,Cv,Rv,Pv,Iv,Lv,kv,Dv,Nv,Uv,Fv,Ov,Bv,zv,Gv,Vv,Hv,Wv,Xv,qv,Yv,$v,Kv,Jv,Zv,jv,Qv,ey,ty,ny,iy,sy,ry,ay,oy,cy,ly,uy,hy,dy,fy,py,my,gy,vy,yy,_y,xy,by,Sy,My,wy,Ty,Ey,Ay,Cy,Ry,Py,Iy,Ly,ky,Dy,Ny,Uy,Fy,Oy,By,zy,Gy,Vy,Hy,Wy,Xy,qy,Yy,$y,Ky,Jy,Zy,jy,Qy,e_,t_,n_,i_,s_,r_,a_,o_,c_,l_,u_,h_,d_,f_,p_,m_,g_,v_,y_,__,x_,b_,S_,M_,w_,T_,E_,A_,C_,R_,P_,I_,L_,k_,D_,N_,U_,F_,O_,B_,z_,G_,V_,H_,W_,X_,q_,ct,Os,gl,Y_,em,$_,Oh,we,Ti,pl,J_,xm,tm,nx,ix,bm,Sm,sx,rx,ax,yl,vx,Mm,wm,Tm,Em,Am,Cm,nm,im,sm,rm,am,Bh,zh,Gh,Uh,Pr,a1,o1,lm,h1,ml,v1,_1,b1,M1,T1,C1,Hh,Wh,U1,z1,G1,V1,H1,ym,Ga,Fh,$1,K1,Xh,qh,J1,Rm,Q1,wi,Ir,ss=fi(()=>{Nh();Nh();pv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mv=`#ifdef USE_ALPHAHASH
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
#endif`,gv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xv=`#ifdef USE_AOMAP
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
#endif`,bv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sv=`#ifdef USE_BATCHING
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
#endif`,Mv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,wv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ev=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Av=`#ifdef USE_IRIDESCENCE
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
#endif`,Cv=`#ifdef USE_BUMPMAP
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
#endif`,Rv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Pv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fv=`#define PI 3.141592653589793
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
} // validated`,Ov=`vec3 transformedNormal = objectNormal;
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
#endif`,Bv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xv=`#ifdef USE_ENVMAP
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
#endif`,qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yv=`#ifdef USE_ENVMAP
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
#endif`,$v=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kv=`#ifdef USE_ENVMAP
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
#endif`,Jv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ey=`#ifdef USE_GRADIENTMAP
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
}`,ty=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ny=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sy=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ry=`#ifdef USE_ANISOTROPY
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
#endif`,ay=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,oy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uy=`PhysicalMaterial material;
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
#endif`,hy=`uniform sampler2D dfgLUT;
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
}`,dy=`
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
#endif`,fy=`#if defined( RE_IndirectDiffuse )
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,my=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_y=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,by=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,wy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ty=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ay=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,Py=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ky=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ny=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Uy=`#ifdef USE_NORMALMAP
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
#endif`,Fy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Oy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Wy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jy=`float getShadowMask() {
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
}`,Qy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e_=`#ifdef USE_SKINNING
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
#endif`,t_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,n_=`#ifdef USE_SKINNING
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
#endif`,i_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,s_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,r_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,c_=`#ifdef USE_TRANSMISSION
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,p_=`uniform sampler2D t2D;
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
}`,m_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g_=`uniform float backgroundBlurriness;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,__=`#include <common>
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
}`,x_=`#if DEPTH_PACKING == 3200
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
}`,b_=`#define DISTANCE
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
}`,S_=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,w_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`uniform float scale;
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
}`,E_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,C_=`uniform vec3 diffuse;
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
}`,R_=`#define LAMBERT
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
}`,P_=`#define LAMBERT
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
}`,I_=`#define MATCAP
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
}`,L_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,D_=`#define NORMAL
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
}`,N_=`#define PHONG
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
}`,U_=`#define PHONG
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
}`,F_=`#define STANDARD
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
}`,O_=`#define STANDARD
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
}`,B_=`#define TOON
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
}`,z_=`#define TOON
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
}`,G_=`uniform float size;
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
}`,V_=`uniform vec3 diffuse;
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
}`,H_=`#include <common>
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
}`,W_=`uniform vec3 color;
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
}`,X_=`uniform float rotation;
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
}`,q_=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:pv,alphahash_pars_fragment:mv,alphamap_fragment:gv,alphamap_pars_fragment:vv,alphatest_fragment:yv,alphatest_pars_fragment:_v,aomap_fragment:xv,aomap_pars_fragment:bv,batching_pars_vertex:Sv,batching_vertex:Mv,begin_vertex:wv,beginnormal_vertex:Tv,bsdfs:Ev,iridescence_fragment:Av,bumpmap_pars_fragment:Cv,clipping_planes_fragment:Rv,clipping_planes_pars_fragment:Pv,clipping_planes_pars_vertex:Iv,clipping_planes_vertex:Lv,color_fragment:kv,color_pars_fragment:Dv,color_pars_vertex:Nv,color_vertex:Uv,common:Fv,defaultnormal_vertex:Ov,displacementmap_pars_vertex:Bv,displacementmap_vertex:zv,emissivemap_fragment:Gv,emissivemap_pars_fragment:Vv,colorspace_fragment:Hv,colorspace_pars_fragment:Wv,envmap_fragment:Xv,envmap_common_pars_fragment:qv,envmap_pars_fragment:Yv,envmap_pars_vertex:$v,envmap_physical_pars_fragment:ry,envmap_vertex:Kv,fog_vertex:Jv,fog_pars_vertex:Zv,fog_fragment:jv,fog_pars_fragment:Qv,gradientmap_pars_fragment:ey,lightmap_pars_fragment:ty,lights_lambert_fragment:ny,lights_lambert_pars_fragment:iy,lights_pars_begin:sy,lights_toon_fragment:ay,lights_toon_pars_fragment:oy,lights_phong_fragment:cy,lights_phong_pars_fragment:ly,lights_physical_fragment:uy,lights_physical_pars_fragment:hy,lights_fragment_begin:dy,lights_fragment_maps:fy,lights_fragment_end:py,lightprobes_pars_fragment:my,logdepthbuf_fragment:gy,logdepthbuf_pars_fragment:vy,logdepthbuf_pars_vertex:yy,logdepthbuf_vertex:_y,map_fragment:xy,map_pars_fragment:by,map_particle_fragment:Sy,map_particle_pars_fragment:My,metalnessmap_fragment:wy,metalnessmap_pars_fragment:Ty,morphinstance_vertex:Ey,morphcolor_vertex:Ay,morphnormal_vertex:Cy,morphtarget_pars_vertex:Ry,morphtarget_vertex:Py,normal_fragment_begin:Iy,normal_fragment_maps:Ly,normal_pars_fragment:ky,normal_pars_vertex:Dy,normal_vertex:Ny,normalmap_pars_fragment:Uy,clearcoat_normal_fragment_begin:Fy,clearcoat_normal_fragment_maps:Oy,clearcoat_pars_fragment:By,iridescence_pars_fragment:zy,opaque_fragment:Gy,packing:Vy,premultiplied_alpha_fragment:Hy,project_vertex:Wy,dithering_fragment:Xy,dithering_pars_fragment:qy,roughnessmap_fragment:Yy,roughnessmap_pars_fragment:$y,shadowmap_pars_fragment:Ky,shadowmap_pars_vertex:Jy,shadowmap_vertex:Zy,shadowmask_pars_fragment:jy,skinbase_vertex:Qy,skinning_pars_vertex:e_,skinning_vertex:t_,skinnormal_vertex:n_,specularmap_fragment:i_,specularmap_pars_fragment:s_,tonemapping_fragment:r_,tonemapping_pars_fragment:a_,transmission_fragment:o_,transmission_pars_fragment:c_,uv_pars_fragment:l_,uv_pars_vertex:u_,uv_vertex:h_,worldpos_vertex:d_,background_vert:f_,background_frag:p_,backgroundCube_vert:m_,backgroundCube_frag:g_,cube_vert:v_,cube_frag:y_,depth_vert:__,depth_frag:x_,distance_vert:b_,distance_frag:S_,equirect_vert:M_,equirect_frag:w_,linedashed_vert:T_,linedashed_frag:E_,meshbasic_vert:A_,meshbasic_frag:C_,meshlambert_vert:R_,meshlambert_frag:P_,meshmatcap_vert:I_,meshmatcap_frag:L_,meshnormal_vert:k_,meshnormal_frag:D_,meshphong_vert:N_,meshphong_frag:U_,meshphysical_vert:F_,meshphysical_frag:O_,meshtoon_vert:B_,meshtoon_frag:z_,points_vert:G_,points_frag:V_,shadow_vert:H_,shadow_frag:W_,sprite_vert:X_,sprite_frag:q_},Os=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Fs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:ks});r.uniforms.tEquirect.value=t;let a=new Ut(s,r),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=bn),new ts(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},gl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ts(1,10,null),this._boxMesh=new Ut(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Oi||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};Y_=256,em=256,$_=512,Oh=class{constructor(e){this._cubeMapGenerator=new gl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dl(6/r),16),Y_),o=Math.min(2*a,em),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=vl(a,!1,!1),i.texture.minFilter=bn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=K_());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Oi||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(dl(s),em),$_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=vl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};we={common:{diffuse:{value:new xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new xt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Ti={basic:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new xt(0)},envMapIntensity:{value:1}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:mn([we.common,we.specularmap,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.fog,we.lights,{emissive:{value:new xt(0)},specular:{value:new xt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:mn([we.common,we.envmap,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.roughnessmap,we.metalnessmap,we.fog,we.lights,{emissive:{value:new xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:mn([we.common,we.aomap,we.lightmap,we.emissivemap,we.bumpmap,we.normalmap,we.displacementmap,we.gradientmap,we.fog,we.lights,{emissive:{value:new xt(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,we.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:mn([we.points,we.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:mn([we.common,we.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:mn([we.common,we.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:mn([we.common,we.bumpmap,we.normalmap,we.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:mn([we.sprite,we.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distance:{uniforms:mn([we.common,we.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distance_vert,fragmentShader:ct.distance_frag},shadow:{uniforms:mn([we.lights,we.fog,{color:{value:new xt(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};Ti.physical={uniforms:mn([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new xt(0)},specularColor:{value:new xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};pl={r:0,b:0,g:0},J_=new mt,xm=new et;xm.set(-1,0,0,0,1,0,0,0,1);tm=256,nx=3,ix=20,bm=256,Sm=16,sx=3,rx=new L,ax=new xt,yl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=rx}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,m=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(ax));let v=new ts(i,s,u);return v.position.copy(o),v.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=m,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(tm,dl(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===ns?this._setSize(e.image.length===0?tm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=vl(e,!1,!1),i=Math.log2(e)-nx;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=vl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=cx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Sm);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-sx)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(bm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};vx={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[ch]:"CINEON_TONE_MAPPING",[lh]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[dh]:"NEUTRAL_TONE_MAPPING",[uh]:"CUSTOM_TONE_MAPPING"};Mm=new Sn,wm=new ii(1,1),Tm=new pa(1),Em=new aa,Am=new sc,Cm=new fa,nm=[],im=[],sm=new Float32Array(16),rm=new Float32Array(9),am=new Float32Array(4);Bh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ox(t.type)}},zh=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=s1(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Uh=/(\w+)(\])?(\[|\.)?/g;Pr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);r1(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};a1=37297,o1=0;lm=new et;h1={[ah]:"Linear",[oh]:"Reinhard",[ch]:"Cineon",[lh]:"ACESFilmic",[hh]:"AgX",[dh]:"Neutral",[uh]:"Custom"};ml=new L;v1=/^[ \t]*#include +<([\w\d./]+)>/gm;_1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;b1={[Pa]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};M1={[ns]:"ENVMAP_MODE_REFRACTION"};T1={[rh]:"ENVMAP_BLENDING_MULTIPLY",[Cp]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};C1=0,Hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wh(e),t.set(e,i)),i}},Wh=class{constructor(e){this.id=C1++,this.code=e,this.usedTimes=0}};U1=0;z1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G1=`uniform sampler2D shadow_pass;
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
}`,V1=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],H1=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],ym=new mt,Ga=new L,Fh=new L;$1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K1=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xt({vertexShader:$1,fragmentShader:K1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qh=class extends _i{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,m=null,_=typeof XRWebGLBinding<"u",v=new Xh,g={},x=t.getContextAttributes(),w=null,T=null,A=[],S=[],y=new re,b=null,I=null,R=new Kt;R.viewport=new rt;let N=new Kt;N.viewport=new rt;let F=[R,N],U=new Ec,O=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let xe=A[$];return xe===void 0&&(xe=new yr,A[$]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function($){let xe=A[$];return xe===void 0&&(xe=new yr,A[$]=xe),xe.getGripSpace()},this.getHand=function($){let xe=A[$];return xe===void 0&&(xe=new yr,A[$]=xe),xe.getHandSpace()};function Y($){let xe=S.indexOf($.inputSource);if(xe===-1)return;let Pe=A[xe];Pe!==void 0&&(Pe.update($.inputSource,$.frame,l||a),Pe.dispatchEvent({type:$.type,data:$.inputSource}))}function H(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let $=0;$<A.length;$++){let xe=S[$];xe!==null&&(S[$]=null,A[$].disconnect(xe))}O=null,V=null,v.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(w),p=null,f=null,h=null,s=null,T=null,tt.stop(),i.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,He=null,be=null;x.depth&&(be=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=x.stencil?Mi:yi,He=x.stencil?Ns:Bn);let We={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(We),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new fn(f.textureWidth,f.textureHeight,{format:$n,type:On,depthTexture:new ii(f.textureWidth,f.textureHeight,He,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Pe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new fn(p.framebufferWidth,p.framebufferHeight,{format:$n,type:On,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q($){for(let xe=0;xe<$.removed.length;xe++){let Pe=$.removed[xe],He=S.indexOf(Pe);He>=0&&(S[He]=null,A[He].disconnect(Pe))}for(let xe=0;xe<$.added.length;xe++){let Pe=$.added[xe],He=S.indexOf(Pe);if(He===-1){for(let We=0;We<A.length;We++)if(We>=S.length){S.push(Pe),He=We;break}else if(S[We]===null){S[We]=Pe,He=We;break}if(He===-1)break}let be=A[He];be&&be.connect(Pe)}}function X($,xe){xe===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(xe.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let xe=$.near,Pe=$.far;v.texture!==null&&(v.depthNear>0&&(xe=v.depthNear),v.depthFar>0&&(Pe=v.depthFar)),U.near=N.near=R.near=xe,U.far=N.far=R.far=Pe,(O!==U.near||V!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),O=U.near,V=U.far),U.layers.mask=$.layers.mask|6,R.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let He=$.parent,be=U.cameras;X(U,He);for(let We=0;We<be.length;We++)X(be[We],He);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),ee($,U,He)};function ee($,xe,Pe){Pe===null?$.matrix.copy(xe.matrixWorld):($.matrix.copy(Pe.matrixWorld),$.matrix.invert(),$.matrix.multiply(xe.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(xe.projectionMatrix),$.projectionMatrixInverse.copy(xe.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=tc*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(U)},this.getCameraTexture=function($){return g[$]};let pe=null;function Ee($,xe){if(u=xe.getViewerPose(l||a),m=xe,u!==null){let Pe=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let He=!1;Pe.length!==U.cameras.length&&(U.cameras.length=0,He=!0);for(let qe=0;qe<Pe.length;qe++){let lt=Pe[qe],bt=null;if(p!==null)bt=p.getViewport(lt);else{let de=h.getViewSubImage(f,lt);bt=de.viewport,qe===0&&(e.setRenderTargetTextures(T,de.colorTexture,de.depthStencilTexture),e.setRenderTarget(T))}let j=F[qe];j===void 0&&(j=new Kt,j.layers.enable(qe),j.viewport=new rt,F[qe]=j),j.matrix.fromArray(lt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(lt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(bt.x,bt.y,bt.width,bt.height),qe===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),He===!0&&U.cameras.push(j)}let be=s.enabledFeatures;if(be&&be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let qe=h.getDepthInformation(Pe[0]);qe&&qe.isValid&&qe.texture&&v.init(qe,s.renderState)}if(be&&be.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let qe=0;qe<Pe.length;qe++){let lt=Pe[qe].camera;if(lt){let bt=g[lt];bt||(bt=new ma,g[lt]=bt);let j=h.getCameraImage(lt);bt.sourceTexture=j}}}}for(let Pe=0;Pe<A.length;Pe++){let He=S[Pe],be=A[Pe];He!==null&&be!==void 0&&be.update(He,xe,l||a)}pe&&pe($,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),m=null}let tt=new _m;tt.setAnimationLoop(Ee),this.setAnimationLoop=function($){pe=$},this.dispose=function(){}}},J1=new mt,Rm=new et;Rm.set(-1,0,0,0,1,0,0,0,1);Q1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;Ir=class{constructor(e={}){let{canvas:t=Gp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:p=On}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let _=p,v=new Set([Nc,Dc,kc]),g=new Set([On,Bn,Rr,Ns,Ic,Lc]),x=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,y=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,F=null,U=null,O=null,V=null;this._outputColorSpace=xn;let Y=0,H=0,Q=null,X=-1,ee=null,pe=new rt,Ee=new rt,tt=null,$=new xt(0),xe=0,Pe=t.width,He=t.height,be=1,We=null,kt=null,qe=new rt(0,0,Pe,He),lt=new rt(0,0,Pe,He),bt=!1,j=new Ps,de=new rc,ce=!1,Re=!1,ye=new mt,nt=new L,Oe=new rt,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Mt(){return Q===null?be:1}let D=i;function qt(E,k){return t.getContext(E,k)}let dt,Ct,ue,Gt,Ye,Qe,C,M,B,te,Z,he,me,K,J,fe,Ie,P,q,ne,ae,_e,Se;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",at,!1),t.addEventListener("webglcontextrestored",Fe,!1),t.addEventListener("webglcontextcreationerror",Me,!1),D===null){let k="webgl2";if(D=qt(k,E),D===null)throw qt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Je()}catch(E){throw t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),$e("WebGLRenderer: "+E.message),E}function Je(){dt=new hx(D),dt.init(),ae=new Y1(D,dt),Ct=new ex(D,dt,e,ae),ue=new X1(D,dt),Ct.reversedDepthBuffer&&f&&ue.buffers.depth.setReversed(!0),U=D.createFramebuffer(),O=D.createFramebuffer(),V=D.createFramebuffer(),Gt=new px(D),Ye=new I1,Qe=new q1(D,dt,ue,Ye,Ct,ae,Gt),C=new ux(R),M=new fv(D),_e=new j_(D,M),B=new dx(D,M,Gt,_e),te=new gx(D,B,M,_e,Gt),P=new mx(D,Ct,Qe),J=new tx(Ye),Z=new P1(R,C,dt,Ct,_e,J),he=new Z1(R,Ye),me=new k1,K=new B1(dt),Ie=new Z_(R,C,ue,te,m,c),fe=new W1(R,te,Ct),Se=new j1(D,Gt,Ct,ue),q=new Q_(D,dt,Gt),ne=new fx(D,dt,Gt),Gt.programs=Z.programs,R.capabilities=Ct,R.extensions=dt,R.properties=Ye,R.renderLists=me,R.shadowMap=fe,R.state=ue,R.info=Gt}_!==On&&(I=new yx(_,t.width,t.height,o,s,r));let ie=new qh(R,D);this.xr=ie,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=dt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=dt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(E){E===void 0||E===be||(be=E,this.setSize(Pe,He,!1))},this.getSize=function(E){return E.set(Pe,He)},this.setSize=function(E,k,W=!0){if(ie.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=E,He=k,t.width=Math.floor(E*be),t.height=Math.floor(k*be),W===!0&&(t.style.width=E+"px",t.style.height=k+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(Pe*be,He*be).floor()},this.setDrawingBufferSize=function(E,k,W){Pe=E,He=k,be=W,t.width=Math.floor(E*W),t.height=Math.floor(k*W),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,k)},this.setEffects=function(E){if(_===On){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let k=0;k<E.length;k++)if(E[k].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(pe)},this.getViewport=function(E){return E.copy(qe)},this.setViewport=function(E,k,W,z){E.isVector4?qe.set(E.x,E.y,E.z,E.w):qe.set(E,k,W,z),ue.viewport(pe.copy(qe).multiplyScalar(Mt()).round())},this.getScissor=function(E){return E.copy(lt)},this.setScissor=function(E,k,W,z){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,k,W,z),ue.scissor(Ee.copy(lt).multiplyScalar(Mt()).round())},this.getScissorTest=function(){return bt},this.setScissorTest=function(E){ue.setScissorTest(bt=E)},this.setOpaqueSort=function(E){We=E},this.setTransparentSort=function(E){kt=E},this.getClearColor=function(E){return E.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(E=!0,k=!0,W=!0){let z=0;if(E){let G=!1;if(Q!==null){let ge=Q.texture.format;G=v.has(ge)}if(G){let ge=Q.texture.type,Le=g.has(ge),ve=Ie.getClearColor(),Te=Ie.getClearAlpha(),ze=ve.r,Ze=ve.g,yt=ve.b;Le?(x[0]=ze,x[1]=Ze,x[2]=yt,x[3]=Te,D.clearBufferuiv(D.COLOR,0,x)):(w[0]=ze,w[1]=Ze,w[2]=yt,w[3]=Te,D.clearBufferiv(D.COLOR,0,w))}else z|=D.COLOR_BUFFER_BIT}k&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",at,!1),t.removeEventListener("webglcontextrestored",Fe,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),I!==null&&I.dispose(),Ie.dispose(),me.dispose(),K.dispose(),Qe.dispose(),Ye.dispose(),C.dispose(),te.dispose(),B.dispose(),_e.dispose(),Se.dispose(),Z.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",gf),ie.removeEventListener("sessionend",vf),vs.stop()};function at(E){E.preventDefault(),Ch("WebGLRenderer: Context Lost."),N=!0}function Fe(){Ch("WebGLRenderer: Context Restored."),N=!1;let E=Gt.autoReset,k=fe.enabled,W=fe.autoUpdate,z=fe.needsUpdate,G=fe.type;Je(),Gt.autoReset=E,fe.enabled=k,fe.autoUpdate=W,fe.needsUpdate=z,fe.type=G}function Me(E){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ot(E){let k=E.target;k.removeEventListener("dispose",ot),Yt(k)}function Yt(E){Jn(E),Ye.remove(E)}function Jn(E){let k=Ye.get(E).programs;k!==void 0&&(k.forEach(function(W){Z.releaseProgram(W)}),(E.isShaderMaterial||E.isNodeMaterial)&&Z.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,W,z,G,ge){k===null&&(k=ht);let Le=G.isMesh&&G.matrixWorld.determinantAffine()<0,ve=O0(E,k,W,z,G);ue.setMaterial(z,Le);let Te=W.index,ze=1;if(z.wireframe===!0){if(Te=B.getWireframeAttribute(W),Te===void 0)return;ze=2}let Ze=W.drawRange,yt=W.attributes.position,Ne=Ze.start*ze,ft=(Ze.start+Ze.count)*ze;ge!==null&&(Ne=Math.max(Ne,ge.start*ze),ft=Math.min(ft,(ge.start+ge.count)*ze)),Te!==null?(Ne=Math.max(Ne,0),ft=Math.min(ft,Te.count)):yt!=null&&(Ne=Math.max(Ne,0),ft=Math.min(ft,yt.count));let Vt=ft-Ne;if(Vt<0||Vt===1/0)return;_e.setup(G,z,ve,W,Te);let Pt,Rt=q;if(Te!==null&&(Pt=M.get(Te),Rt=ne,Rt.setIndex(Pt)),G.isMesh)z.wireframe===!0?(ue.setLineWidth(z.wireframeLinewidth*Mt()),Rt.setMode(D.LINES)):Rt.setMode(D.TRIANGLES);else if(G.isLine){let ln=z.linewidth;ln===void 0&&(ln=1),ue.setLineWidth(ln*Mt()),G.isLineSegments?Rt.setMode(D.LINES):G.isLineLoop?Rt.setMode(D.LINE_LOOP):Rt.setMode(D.LINE_STRIP)}else G.isPoints?Rt.setMode(D.POINTS):G.isSprite&&Rt.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ln=G._multiDrawStarts,ke=G._multiDrawCounts,_n=G._multiDrawCount,wt=Te?M.get(Te).bytesPerElement:1,ys=Ye.get(z).currentProgram.getUniforms();for(let un=0;un<_n;un++)ys.setValue(D,"_gl_DrawID",un),Rt.render(ln[un]/wt,ke[un])}else if(G.isInstancedMesh)Rt.renderInstances(Ne,Vt,G.count);else if(W.isInstancedBufferGeometry){let ln=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ke=Math.min(W.instanceCount,ln);Rt.renderInstances(Ne,Vt,ke)}else Rt.render(Ne,Vt)};function mf(E,k,W,z){F!==null&&E.isNodeMaterial&&F.setObject(z,E),ce===!0&&J.setState(E,W,!1),E.transparent===!0&&E.side===nn&&E.forceSinglePass===!1?(E.side=an,E.needsUpdate=!0,qr(E,k,z),E.side=si,E.needsUpdate=!0,qr(E,k,z),E.side=nn):qr(E,k,z)}this.compile=function(E,k,W=null){W===null&&(W=E),F!==null&&F.renderStart(E,k,W),S=K.get(W),S.init(k),b.push(S),W.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),E!==W&&E.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(S.pushLight(G),G.castShadow&&S.pushShadow(G))}),S.setupLights(),F!==null&&F.updateLights(S.state.lightsArray),Re=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Re),ce===!0&&J.setGlobalState(this.clippingPlanes,k),F!==null&&fe.render(S.state.shadowsArray,W,k);let z=new Set;return E.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ge=G.material;if(ge)if(Array.isArray(ge))for(let Le=0;Le<ge.length;Le++){let ve=ge[Le];mf(ve,W,k,G),z.add(ve)}else mf(ge,W,k,G),z.add(ge)}),S=b.pop(),F!==null&&F.renderEnd(),z},this.compileAsync=function(E,k,W=null){let z=this.compile(E,k,W);return new Promise(G=>{function ge(){if(z.forEach(function(Le){let Te=Ye.get(Le).currentProgram;(Te===void 0||Te.isReady())&&z.delete(Le)}),z.size===0){G(E);return}setTimeout(ge,10)}dt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let fu=null;function U0(E){fu&&fu(E)}function gf(){vs.stop()}function vf(){vs.start()}let vs=new _m;vs.setAnimationLoop(U0),typeof self<"u"&&vs.setContext(self),this.setAnimationLoop=function(E){fu=E,ie.setAnimationLoop(E),E===null?vs.stop():vs.start()},ie.addEventListener("sessionstart",gf),ie.addEventListener("sessionend",vf),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,k);let W=ie.enabled===!0&&ie.isPresenting===!0,z=I!==null&&(Q===null||W)&&I.begin(R,Q);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(k),k=ie.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,k,Q),S=K.get(E,b.length),S.init(k),S.state.textureUnits=Qe.getTextureUnits(),b.push(S),ye.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?de.setFromArrayCamera(k):j.setFromProjectionMatrix(ye,qn,k.reversedDepth),Re=this.localClippingEnabled,ce=J.init(this.clippingPlanes,Re),A=me.get(E,y.length),A.init(),y.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&pu(Le,k,-1/0,R.sortObjects)}pu(E,k,0,R.sortObjects),A.finish(),F!==null&&F.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(We,kt),vt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,vt&&Ie.addToRenderList(A,E),this.info.autoReset===!0&&this.info.reset(),ce===!0&&J.beginShadows();let G=S.state.shadowsArray;if(fe.render(G,E,k),ce===!0&&J.endShadows(),(z&&I.hasRenderPass())===!1){let Le=A.opaque,ve=A.transmissive;if(S.setupLights(),k.isArrayCamera){let Te=k.cameras;if(ve.length>0)for(let ze=0,Ze=Te.length;ze<Ze;ze++){let yt=Te[ze];_f(Le,ve,E,yt)}vt&&Ie.render(E);for(let ze=0,Ze=Te.length;ze<Ze;ze++){let yt=Te[ze];yf(A,E,yt,yt.viewport)}}else ve.length>0&&_f(Le,ve,E,k),vt&&Ie.render(E),yf(A,E,k)}Q!==null&&H===0&&(Qe.updateMultisampleRenderTarget(Q),Qe.updateRenderTargetMipmap(Q)),z&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,k),_e.resetDefaultState(),X=-1,ee=null,b.pop(),b.length>0?(S=b[b.length-1],Qe.setTextureUnits(S.state.textureUnits),ce===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?A=y[y.length-1]:A=null,F!==null&&F.renderEnd()};function pu(E,k,W,z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Le=k.isArrayCamera?de:j;if(!E.frustumCulled||E.intersectsFrustum(Le)){z&&Oe.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ye);let ve=te.update(E),Te=E.material;Te.visible&&A.push(E,ve,Te,W,Oe.z,null,k)}}else if(E.isMesh||E.isLine||E.isPoints){let Le=k.isArrayCamera?de:j;if(!E.frustumCulled||E.intersectsFrustum(Le)){let ve=te.update(E),Te=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Oe.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Oe.copy(ve.boundingSphere.center)),Oe.applyMatrix4(E.matrixWorld).applyMatrix4(ye)),Array.isArray(Te)){let ze=ve.groups;for(let Ze=0,yt=ze.length;Ze<yt;Ze++){let Ne=ze[Ze],ft=Te[Ne.materialIndex];ft&&ft.visible&&A.push(E,ve,ft,W,Oe.z,Ne,k)}}else Te.visible&&A.push(E,ve,Te,W,Oe.z,null,k)}}}let ge=E.children;for(let Le=0,ve=ge.length;Le<ve;Le++)pu(ge[Le],k,W,z)}function yf(E,k,W,z){let{opaque:G,transmissive:ge,transparent:Le}=E;S.setupLightsView(W),ce===!0&&J.setGlobalState(R.clippingPlanes,W),z&&ue.viewport(pe.copy(z)),G.length>0&&fo(G,k,W),ge.length>0&&fo(ge,k,W),Le.length>0&&fo(Le,k,W),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function _f(E,k,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[z.id]===void 0){let Ne=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[z.id]=new fn(1,1,{generateMipmaps:!0,type:Ne?pn:On,minFilter:Si,samples:Math.max(4,Ct.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_t.workingColorSpace})}let ge=S.state.transmissionRenderTarget[z.id],Le=z.viewport||pe;ge.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let ve=R.getRenderTarget(),Te=R.getActiveCubeFace(),ze=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor($),xe=R.getClearAlpha(),xe<1&&R.setClearColor(16777215,.5),R.clear(),vt&&Ie.render(W);let Ze=R.toneMapping;R.toneMapping=bi;let yt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),S.setupLightsView(z),ce===!0&&J.setGlobalState(R.clippingPlanes,z),fo(E,W,z),Qe.updateMultisampleRenderTarget(ge),Qe.updateRenderTargetMipmap(ge),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let ft=0,Vt=k.length;ft<Vt;ft++){let Pt=k[ft],{object:Rt,geometry:ln,material:ke,group:_n}=Pt;if(ke.side===nn&&Rt.layers.test(z.layers)){let wt=ke.side;ke.side=an,ke.needsUpdate=!0,xf(Rt,W,z,ln,ke,_n),ke.side=wt,ke.needsUpdate=!0,Ne=!0}}Ne===!0&&(Qe.updateMultisampleRenderTarget(ge),Qe.updateRenderTargetMipmap(ge))}R.setRenderTarget(ve,Te,ze),R.setClearColor($,xe),yt!==void 0&&(z.viewport=yt),R.toneMapping=Ze}function fo(E,k,W){let z=k.isScene===!0?k.overrideMaterial:null;for(let G=0,ge=E.length;G<ge;G++){let Le=E[G],{object:ve,geometry:Te,group:ze}=Le,Ze=Le.material;Ze.allowOverride===!0&&z!==null&&(Ze=z),ve.layers.test(W.layers)&&xf(ve,k,W,Te,Ze,ze)}}function xf(E,k,W,z,G,ge){F!==null&&G.isNodeMaterial&&F.setObject(E,G),E.onBeforeRender(R,k,W,z,G,ge),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),G.onBeforeRender(R,k,W,z,E,ge),G.transparent===!0&&G.side===nn&&G.forceSinglePass===!1?(G.side=an,G.needsUpdate=!0,R.renderBufferDirect(W,k,z,G,E,ge),G.side=si,G.needsUpdate=!0,R.renderBufferDirect(W,k,z,G,E,ge),G.side=nn):R.renderBufferDirect(W,k,z,G,E,ge),E.onAfterRender(R,k,W,z,G,ge)}function bf(E){let k=0;for(let W of E)W.texture!==null&&k++;return k}function qr(E,k,W){k.isScene!==!0&&(k=ht);let z=Ye.get(E),G=S.state.lights,ge=S.state.shadowsArray,Le=G.state.version,ve=Z.getParameters(E,G.state,ge,k,W,S.state.lightProbeGridArray),Te=Z.getProgramCacheKey(ve),ze=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?k.environment:null,z.fog=k.fog;let Ze=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=C.get(E.envMap||z.environment,Ze),z.envMapRotation=z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,ze===void 0&&(E.addEventListener("dispose",ot),ze=new Map,z.programs=ze,z.programVariants=new Map);let yt=ze.get(Te);if(yt!==void 0){if(z.currentProgram===yt&&z.lightsStateVersion===Le)return Mf(E,ve),yt}else ve.uniforms=Z.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,W,ve),E.onBeforeCompile(ve,R),yt=Z.acquireProgram(ve,Te),ze.set(Te,yt),z.uniforms=ve.uniforms;let Ne=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ne.clippingPlanes=J.uniform),Mf(E,ve),z.needsLights=z0(E),z.lightsStateVersion=Le,z.needsLights&&(Ne.ambientLightColor.value=G.state.ambient,Ne.sunLights.value=G.state.sun,Ne.sunLightShadows.value=G.state.sunShadow,Ne.directionalLights.value=G.state.directional,Ne.directionalLightShadows.value=G.state.directionalShadow,Ne.spotLights.value=G.state.spot,Ne.spotLightShadows.value=G.state.spotShadow,Ne.rectAreaLights.value=G.state.rectArea,Ne.ltc_1.value=G.state.rectAreaLTC1,Ne.ltc_2.value=G.state.rectAreaLTC2,Ne.pointLights.value=G.state.point,Ne.pointLightShadows.value=G.state.pointShadow,Ne.hemisphereLights.value=G.state.hemi,Ne.sunShadowMatrix.value=G.state.sunShadowMatrix,Ne.sunShadowCascade.value=G.state.sunShadowCascade,Ne.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ne.spotLightMatrix.value=G.state.spotLightMatrix,Ne.spotLightMap.value=G.state.spotLightMap,Ne.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=bf(S.state.lightProbeGridArray),z.currentProgram=yt,z.uniformsList=null,yt}function F0(E,k,W,z,G){let ge=Ye.get(E),Le=ge.currentProgram.id+","+z+","+G,ve=ge.programVariants.get(Le);return ve===void 0?(ve=qr(E,k,W),ge.programVariants.set(Le,ve)):(ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=z,ge.toneMapping=G),ve}function Sf(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=Pr.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Mf(E,k){let W=Ye.get(E);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function O0(E,k,W,z,G){k.isScene!==!0&&(k=ht),Qe.resetTextureUnits();let ge=k.fog,Le=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?k.environment:null,ve=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:_t.workingColorSpace,Te=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,ze=C.get(z.envMap||Le,Te),Ze=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,yt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ne=!!W.morphAttributes.position,ft=!!W.morphAttributes.normal,Vt=!!W.morphAttributes.color,Pt=bi;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Pt=R.toneMapping);let Rt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ln=Rt!==void 0?Rt.length:0,ke=Ye.get(z),_n=S.state.lights;if(ce===!0&&(Re===!0||E!==ee)){let Dt=E===ee&&z.id===X;J.setState(z,E,Dt)}let wt=!1,ys=!1;z.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==_n.state.version||G.isBatchedMesh&&ke.batching===!1||!G.isBatchedMesh&&ke.batching===!0||G.isBatchedMesh&&ke.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&ke.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&ke.instancing===!1||!G.isInstancedMesh&&ke.instancing===!0||G.isSkinnedMesh&&ke.skinning===!1||!G.isSkinnedMesh&&ke.skinning===!0||G.isInstancedMesh&&ke.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&ke.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&ke.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&ke.instancingMorph===!1&&G.morphTexture!==null||ke.envMap!==ze||z.fog===!0&&ke.fog!==ge||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==J.numPlanes||ke.numIntersection!==J.numIntersection)||ke.vertexAlphas!==Ze||ke.vertexTangents!==yt||ke.morphTargets!==Ne||ke.morphNormals!==ft||ke.morphColors!==Vt||ke.morphTargetsCount!==ln||ke.numLightProbeGrids!==bf(S.state.lightProbeGridArray)?wt=!0:(ke.outputColorSpace!==ve||ke.toneMapping!==Pt)&&(ys=!0):(wt=!0,ke.__version=z.version);let un=ke.currentProgram;(wt===!0||ys===!0)&&(un=ys===!0?F0(z,k,G,ve,Pt):qr(z,k,G),F&&z.isNodeMaterial&&F.onUpdateProgram(z,un,ke));let po=!1,Wi=!1,_s=!1,St=un.getUniforms(),tn=ke.uniforms;if(ue.useProgram(un.program)&&(po=!0,Wi=!0,_s=!0),z.id!==X&&(X=z.id,Wi=!0),po||ee!==E){ue.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),St.setValue(D,"projectionMatrix",E.projectionMatrix),St.setValue(D,"viewMatrix",E.matrixWorldInverse);let Zt=St.map.cameraPosition;Zt!==void 0&&Zt.setValue(D,nt.setFromMatrixPosition(E.matrixWorld)),Ct.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&St.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),ee!==E&&(ee=E,Wi=!0,_s=!0)}if(ke.needsLights&&(_n.state.sunShadowMap.length>0&&St.setValue(D,"sunShadowMap",_n.state.sunShadowMap,Qe),_n.state.directionalShadowMap.length>0&&St.setValue(D,"directionalShadowMap",_n.state.directionalShadowMap,Qe),_n.state.spotShadowMap.length>0&&St.setValue(D,"spotShadowMap",_n.state.spotShadowMap,Qe),_n.state.pointShadowMap.length>0&&St.setValue(D,"pointShadowMap",_n.state.pointShadowMap,Qe)),G.isSkinnedMesh){St.setOptional(D,G,"bindMatrix"),St.setOptional(D,G,"bindMatrixInverse");let Dt=G.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),St.setValue(D,"boneTexture",Dt.boneTexture,Qe))}G.isBatchedMesh&&(St.setOptional(D,G,"batchingTexture"),St.setValue(D,"batchingTexture",G._matricesTexture,Qe),St.setOptional(D,G,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",G._indirectTexture,Qe),St.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",G._colorsTexture,Qe));let Zn=W.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&P.update(G,W,un),(Wi||ke.receiveShadow!==G.receiveShadow)&&(ke.receiveShadow=G.receiveShadow,St.setValue(D,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&k.environment!==null&&(tn.envMapIntensity.value=k.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=eb()),Wi){if(St.setValue(D,"toneMappingExposure",R.toneMappingExposure),ke.needsLights&&B0(tn,_s),ge&&z.fog===!0&&he.refreshFogUniforms(tn,ge),he.refreshMaterialUniforms(tn,z,be,He,S.state.transmissionRenderTarget[E.id]),ke.needsLights&&ke.numLightProbeGrids>0){let Dt=T,Zt=0;for(let di of S.state.lightProbeGridArray)di.texture!==null&&(Dt.textures[Zt]=di.texture,Dt.min[Zt]=di.boundingBox.min,Dt.max[Zt]=di.boundingBox.max,Dt.resolution[Zt]=di.resolution,Dt.intensity[Zt]=di.intensity,Zt++);for(let di in Dt)Dt[di].length=Zt;tn.probesSH.value=Dt.textures,tn.probesMin.value=Dt.min,tn.probesMax.value=Dt.max,tn.probesResolution.value=Dt.resolution,tn.probesIntensity.value=Dt.intensity}Pr.upload(D,Sf(ke),tn,Qe)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Pr.upload(D,Sf(ke),tn,Qe),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&St.setValue(D,"center",G.center),St.setValue(D,"modelViewMatrix",G.modelViewMatrix),St.setValue(D,"normalMatrix",G.normalMatrix),St.setValue(D,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Dt=z.uniformsGroups;for(let Zt=0,di=Dt.length;Zt<di;Zt++){let Tf=Dt[Zt];Se.update(Tf,un),Se.bind(Tf,un)}}return un}function B0(E,k){E.ambientLightColor.needsUpdate=k,E.sunLights.needsUpdate=k,E.sunLightShadows.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function z0(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(E,k,W){let z=Ye.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ye.get(E.texture).__webglTexture=k,Ye.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,k){let W=Ye.get(E);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,W=0){Q=E,Y=k,H=W;let z=null,G=!1,ge=!1;if(E){let ve=Ye.get(E);if(ve.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(D.FRAMEBUFFER,ve.__webglFramebuffer),pe.copy(E.viewport),Ee.copy(E.scissor),tt=E.scissorTest,ue.viewport(pe),ue.scissor(Ee),ue.setScissorTest(tt),X=-1;return}else if(ve.__webglFramebuffer===void 0)Qe.setupRenderTarget(E);else if(ve.__hasExternalTextures)Qe.rebindTextures(E,Ye.get(E.texture).__webglTexture,Ye.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Ze=E.depthTexture;if(ve.__boundDepthTexture!==Ze){if(Ze!==null&&Ye.has(Ze)&&(E.width!==Ze.image.width||E.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qe.setupDepthRenderbuffer(E)}}let Te=E.texture;(Te.isData3DTexture||Te.isDataArrayTexture||Te.isCompressedArrayTexture)&&(ge=!0);let ze=Ye.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[k])?z=ze[k][W]:z=ze[k],G=!0):E.samples>0&&Qe.useMultisampledRTT(E)===!1?z=Ye.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[W]:z=ze,pe.copy(E.viewport),Ee.copy(E.scissor),tt=E.scissorTest}else pe.copy(qe).multiplyScalar(be).round(),Ee.copy(lt).multiplyScalar(be).round(),tt=bt;if(W!==0&&(z=U),ue.bindFramebuffer(D.FRAMEBUFFER,z)&&ue.drawBuffers(E,z),ue.viewport(pe),ue.scissor(Ee),ue.setScissorTest(tt),G){let ve=Ye.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,ve.__webglTexture,W)}else if(ge){let ve=k;for(let Te=0;Te<E.textures.length;Te++){let ze=Ye.get(E.textures[Te]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+Te,ze.__webglTexture,W,ve)}}else if(E!==null&&W!==0){let ve=Ye.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ve.__webglTexture,W)}X=-1};function wf(E){let k=Ye.get(E);return(k.__readFormat!==E.format||k.__readType!==E.type)&&(k.__readFormat=E.format,k.__readType=E.type,k.__formatReadable=Ct.textureFormatReadable(E.format),k.__typeReadable=Ct.textureTypeReadable(E.type)),k}this.readRenderTargetPixels=function(E,k,W,z,G,ge,Le,ve=0){if(!(E&&E.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te){let ze=ue.getBoundFramebuffer(D.READ_FRAMEBUFFER);ue.bindFramebuffer(D.READ_FRAMEBUFFER,Te);try{let Ze=E.textures[ve],yt=Ze.format,Ne=Ze.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ft=wf(Ze);if(ft.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ft.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-z&&W>=0&&W<=E.height-G&&D.readPixels(k,W,z,G,ae.convert(yt),ae.convert(Ne),ge)}finally{ue.bindFramebuffer(D.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(E,k,W,z,G,ge,Le,ve=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=Ye.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Le!==void 0&&(Te=Te[Le]),Array.isArray(Te)&&(Te=Te[0]),Te)if(k>=0&&k<=E.width-z&&W>=0&&W<=E.height-G){let ze=ue.getBoundFramebuffer(D.READ_FRAMEBUFFER);ue.bindFramebuffer(D.READ_FRAMEBUFFER,Te);let Ze=E.textures[ve],yt=Ze.format,Ne=Ze.type;E.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ve);let ft=wf(Ze);if(ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Vt),D.bufferData(D.PIXEL_PACK_BUFFER,ge.byteLength,D.STREAM_READ),D.readPixels(k,W,z,G,ae.convert(yt),ae.convert(Ne),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(D.READ_FRAMEBUFFER,ze);let Pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Hp(D,Pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ge),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Vt),D.deleteSync(Pt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,k=null,W=0){let z=Math.pow(2,-W),G=Math.floor(E.image.width*z),ge=Math.floor(E.image.height*z),Le=k!==null?k.x:0,ve=k!==null?k.y:0;Qe.setTexture2D(E,0),ue.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,Le,ve,G,ge),ue.unbindTexture()},this.copyTextureToTexture=function(E,k,W=null,z=null,G=0,ge=0){let Le,ve,Te,ze,Ze,yt,Ne,ft,Vt,Pt=E.isCompressedTexture?E.mipmaps[ge]:E.image;if(W!==null)Le=W.max.x-W.min.x,ve=W.max.y-W.min.y,Te=W.isBox3?W.max.z-W.min.z:1,ze=W.min.x,Ze=W.min.y,yt=W.isBox3?W.min.z:0;else{let St=Math.pow(2,-G);Le=Math.floor(E.width*St),ve=Math.floor(E.height*St),E.isDataArrayTexture?Te=Pt.depth:E.isData3DTexture?Te=Math.floor(Pt.depth*St):Te=1,ze=0,Ze=0,yt=0}z!==null?(Ne=z.x,ft=z.y,Vt=z.z):(Ne=0,ft=0,Vt=0);let Rt=ae.convert(k.format),ln=ae.convert(k.type),ke;k.isData3DTexture?(Qe.setTexture3D(k,0),ke=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Qe.setTexture2DArray(k,0),ke=D.TEXTURE_2D_ARRAY):(Qe.setTexture2D(k,0),ke=D.TEXTURE_2D),ue.activeTexture(D.TEXTURE0),ue.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),ue.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ue.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);let _n=ue.getParameter(D.UNPACK_ROW_LENGTH),wt=ue.getParameter(D.UNPACK_IMAGE_HEIGHT),ys=ue.getParameter(D.UNPACK_SKIP_PIXELS),un=ue.getParameter(D.UNPACK_SKIP_ROWS),po=ue.getParameter(D.UNPACK_SKIP_IMAGES);ue.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),ue.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),ue.pixelStorei(D.UNPACK_SKIP_PIXELS,ze),ue.pixelStorei(D.UNPACK_SKIP_ROWS,Ze),ue.pixelStorei(D.UNPACK_SKIP_IMAGES,yt);let Wi=E.isDataArrayTexture||E.isData3DTexture,_s=k.isDataArrayTexture||k.isData3DTexture;if(E.isDepthTexture){let St=Ye.get(E),tn=Ye.get(k),Zn=Ye.get(St.__renderTarget),Dt=Ye.get(tn.__renderTarget);ue.bindFramebuffer(D.READ_FRAMEBUFFER,Zn.__webglFramebuffer),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Zt=0;Zt<Te;Zt++)Wi&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.get(E).__webglTexture,G,yt+Zt),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ye.get(k).__webglTexture,ge,Vt+Zt)),D.blitFramebuffer(ze,Ze,ze+Le,Ze+ve,Ne,ft,Ne+Le,ft+ve,D.DEPTH_BUFFER_BIT,D.NEAREST);ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||E.isRenderTargetTexture||Ye.has(E)){let St=Ye.get(E),tn=Ye.get(k);ue.bindFramebuffer(D.READ_FRAMEBUFFER,O),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let Zn=0;Zn<Te;Zn++)Wi?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,St.__webglTexture,G,yt+Zn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,St.__webglTexture,G),_s?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,tn.__webglTexture,ge,Vt+Zn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,tn.__webglTexture,ge),G!==0?D.blitFramebuffer(ze,Ze,ze+Le,Ze+ve,Ne,ft,Ne+Le,ft+ve,D.COLOR_BUFFER_BIT,D.NEAREST):_s?D.copyTexSubImage3D(ke,ge,Ne,ft,Vt+Zn,ze,Ze,Le,ve):D.copyTexSubImage2D(ke,ge,Ne,ft,ze,Ze,Le,ve);ue.bindFramebuffer(D.READ_FRAMEBUFFER,null),ue.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else _s?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(ke,ge,Ne,ft,Vt,Le,ve,Te,Rt,ln,Pt.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(ke,ge,Ne,ft,Vt,Pt.width,Pt.height,Te,Rt,Pt.data):D.texSubImage3D(ke,ge,Ne,ft,Vt,Le,ve,Te,Rt,ln,Pt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ge,Ne,ft,Le,ve,Rt,ln,Pt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ge,Ne,ft,Pt.width,Pt.height,Rt,Pt.data):D.texSubImage2D(D.TEXTURE_2D,ge,Ne,ft,Le,ve,Rt,ln,Pt);ue.pixelStorei(D.UNPACK_ROW_LENGTH,_n),ue.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wt),ue.pixelStorei(D.UNPACK_SKIP_PIXELS,ys),ue.pixelStorei(D.UNPACK_SKIP_ROWS,un),ue.pixelStorei(D.UNPACK_SKIP_IMAGES,po),ge===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&D.generateMipmap(ke),ue.unbindTexture()},this.initRenderTarget=function(E){Ye.get(E).__webglFramebuffer===void 0&&Qe.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Qe.setTextureCube(E,0):E.isData3DTexture?Qe.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qe.setTexture2DArray(E,0):Qe.setTexture2D(E,0),ue.unbindTexture()},this.resetState=function(){Y=0,H=0,Q=null,ue.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),t.unpackColorSpace=_t._getUnpackColorSpace()}}});var tb,Yh,nb,bl,Pm=fi(()=>{ss();tb=new Er(-1,1,1,-1,0,1),Yh=class extends Lt{constructor(){super(),this.setAttribute("position",new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new gt([0,2,0,0,2,0],2))}},nb=new Yh,bl=class{constructor(e){this._mesh=new Ut(nb,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,tb)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});function ri(n,e=!1){let t=n+e;if($h[t])return $h[t];let i=Im.load("assets/tex/"+n+".webp");return i.wrapS=i.wrapT=pr,i.anisotropy=ib,e&&(i.colorSpace=xn),$h[t]=i}function sb(n){let e=Im.load("assets/"+n);return e.flipY=!0,e.anisotropy=4,e.generateMipmaps=!0,e}async function Ml(){km=await(await fetch("assets/materials.json")).json(),Ae.uNoise.value=ri("noise")}async function Kh(n){let e=await(await fetch("assets/"+n+".pack")).arrayBuffer(),t=new DataView(e).getUint32(0,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s={f4:Float32Array,i1:Int8Array,u1:Uint8Array,u2:Uint16Array,i2:Int16Array,u4:Uint32Array},r={};for(let a in i.arrays){let[o,c,l]=i.arrays[a],u=s[o],h=4+t+c;r[a]=new u(e.slice(h,h+l*u.BYTES_PER_ELEMENT))}return{h:i,A:r}}function ob(n,{vcol:e=!1,lm:t=null,range:i=[1,1,1],three:s=!1,env:r=null,dyn:a=!1}={}){let o=km[n],c={};e&&(c.VCOL=1),s&&(c.THREEL=1),a&&(c.DYN=1);let l={...Ae,uColor:{value:new xt(o.emissive||o.color||"#fff")},uRange:{value:new L(...i)},uRough:{value:o.tex?o.rough||1:o.roughc??.5},uMetal:{value:o.metalc||0},uEmis:{value:o.power||0},uGrp:{value:o.grp||0},uEnv:{value:null},uHasEnv:{value:0}};return r&&(l.uEnv=r.uEnv,l.uHasEnv=r.uHasEnv),o.emissive?c.EMIS=1:o.tex&&(c.TEXD=1,l.tA={value:ri(o.tex+"_a",!0)},l.tN={value:ri(o.tex+"_n")},l.tR={value:ri(o.tex+"_r")}),t&&(l.lA={value:t[0]},l.lB={value:t[1]},l.lC={value:t[2]||null}),new Xt({name:n,vertexShader:rb,fragmentShader:ab,uniforms:l,defines:c,side:nn,clipping:!0})}function Gs(n){return cb[n]??=(async()=>{let{h:e,A:t}=await Kh(n),i=new It;i.name=n;let s={uEnv:{value:null},uHasEnv:{value:0}},r={},a=e.layers.length>2;if(e.meshes.forEach((o,c)=>{let l=new Lt;l.setAttribute("position",new At(t["p"+c],3)),l.setAttribute("normal",new At(t["n"+c],3,!0)),l.setAttribute("uv",new At(t["u"+c],2));let u=null;o.small?e.layers.forEach((p,m)=>l.setAttribute("a"+p,new At(t[`x${c}_${m}`],3,!0))):(l.setAttribute("uv1",new At(t[`x${c}_0`],2,!0)),u=e.layers.map(p=>sb(`${n}_${o.set}_${p}.webp`))),l.setIndex(new At(t["i"+c],1));let h=[];o.groups.forEach(([p,m,_],v)=>{l.addGroup(m,_,v),h.push(ob(e.mats[p],{vcol:o.small,lm:u,range:e.layers.map(g=>o.range[g]).concat([1,1]).slice(0,3),three:a,env:s}))}),l.computeBoundingSphere();let f=new Ut(l,h);(r[o.set]??=new It).add(f)}),n==="ship")for(let o in r)r[o].traverse(c=>[].concat(c.material||[]).forEach(l=>{l.name==="domeglass"&&(l.uniforms.uEmis.value*=.16)}));n==="ship"&&lb(r,27);for(let o in r)r[o].name=o,i.add(r[o]);return{name:n,group:i,sets:r,boxes:e.boxes,ramps:e.ramps,marks:e.marks,lamps:e.lamps,env:s}})()}function lb(n,e){for(let t of n.stern.children.slice()){let i=t.geometry,s=i.index.array,r=i.attributes.position.array,a=Object.keys(i.attributes);i.groups.forEach((o,c)=>{let l=[[],[]];for(let u=o.start;u<o.start+o.count;u+=3){let h=[0,1,2].map(p=>r[s[u+p]*3+2]);if(Math.min(...h)>=e-.3)continue;let f=[0,1,2].map(p=>{let m={};for(let _ of a){let v=i.attributes[_],g=v.itemSize;m[_]=Array.from(v.array.subarray(s[u+p]*g,s[u+p]*g+g))}return m});for(let p of[0,1]){let m=[];for(let _=0;_<3;_++){let v=f[_],g=f[(_+1)%3],x=(v.position[2]-e)*(p?1:-1),w=(g.position[2]-e)*(p?1:-1);if(x>=0&&m.push(v),x*w<0){let T=x/(x-w),A={};for(let S of a)A[S]=v[S].map((y,b)=>y+(g[S][b]-y)*T);m.push(A)}}for(let _=1;_+1<m.length;_++)l[p].push(m[0],m[_],m[_+1])}s[u+1]=s[u+2]=s[u]}l.forEach((u,h)=>{if(!u.length)return;let f=new Lt;for(let p of a){let m=i.attributes[p],_=new m.array.constructor(u.length*m.itemSize);u.forEach((v,g)=>_.set(v[p],g*m.itemSize)),f.setAttribute(p,new At(_,m.itemSize,m.normalized))}f.computeBoundingSphere(),n[h?"stern":"bow"].add(new Ut(f,t.material[c]))})})}}function wl(n,e,t,i,s=128){let r=new Os(s,{type:pn,generateMipmaps:!0,minFilter:Si}),a=new ts(.05,400,r);a.position.copy(i);let o=t.env.uHasEnv.value;return t.env.uHasEnv.value=0,a.update(n,e),t.env.uEnv.value=r.texture,t.env.uHasEnv.value=1,r}function sn({color:n="#888",t:e=null,rough:t=.6,metal:i=0,emissive:s=null,power:r=1,scale:a=1,side:o=si,skin:c=!1}={}){return new Xt({side:o,clipping:!0,uniforms:{...Ae,uColor:{value:new xt(s||n)},uE:{value:s?r:0},uRough:{value:t},uMetal:{value:i},tA:{value:e?ri(e+"_a",!0):null},tN:{value:e?ri(e+"_n"):null},uS:{value:a}},defines:{...e?{TX:1}:{},...s?{EM:1}:{}},vertexShader:`varying vec3 vP,vN,vO,vNo; varying vec2 vUv;
  #include <clipping_planes_pars_vertex>
  void main(){vUv=uv;vO=position;vNo=normal;mat4 M=modelMatrix;
  #ifdef USE_INSTANCING
  M=M*instanceMatrix;
  #endif
  vec4 w=M*vec4(position,1.);vP=w.xyz;vN=mat3(M)*normal;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
  #include <clipping_planes_vertex>
  }`,fragmentShader:Nr+Xa+`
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
  vec3 am=mix(uAmb,uAmbUp,N.y*.5+.5); vec3 c=a*(1.-uMetal)*(d+am+uKeyC*max(dot(N,uKeyD),0.))+s+am*F0*2.; gl_FragColor=vec4(applyFog(c*o,vP),1.); }`})}function Tl(){let n={...Ae,uDawn:{value:0},uFull:{value:1}},e=new Xt({side:an,depthWrite:!1,uniforms:n,vertexShader:"varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}",fragmentShader:"uniform float uTime,uDawn,uFull;varying vec3 vD;"+Dm+"void main(){vec3 d=normalize(vD);if(d.y<0.)d.y=0.;gl_FragColor=vec4(skyCol(normalize(d),uDawn,uFull),1.);}"}),t=new Ut(new Ji(1,48,24),e);return t.frustumCulled=!1,t.renderOrder=-10,t.u=n,t}var Wa,zn,Kn,Ae,Nr,Xa,Im,ib,$h,Lm,km,rb,ab,cb,Dm,zs,ub,Bs,Dr,Sl,Vs=fi(()=>{ss();Pm();Wa=L,zn=10,Kn=14,Ae={uTime:{value:0},uPow:{value:new rt(1,1,1,1)},uLayer:{value:new rt(1,.25,1,1)},uLP:{value:Array.from({length:zn},()=>new rt(0,-999,0,0))},uLC:{value:Array.from({length:zn},()=>new rt)},uLDy:{value:new Array(zn).fill(0)},uCA:{value:Array.from({length:Kn},()=>new rt(0,-999,0,0))},uCB:{value:Array.from({length:Kn},()=>new rt(0,-999,0,0))},uCN:{value:0},uFog:{value:new rt(.02,.03,.05,.004)},uAmb:{value:new L(.02,.03,.05)},uAmbUp:{value:new L(.02,.03,.05)},uKeyD:{value:new Wa(.3,.6,.4).normalize()},uKeyC:{value:new L(0,0,0)},uWet:{value:-999},uEnvI:{value:1},uNoise:{value:null},uWaterCaus:{value:0}},Nr=`
uniform float uTime; uniform vec4 uPow,uLayer; uniform vec4 uLP[${zn}]; uniform vec4 uLC[${zn}]; uniform float uLDy[${zn}]; uniform vec4 uCA[${Kn}]; uniform vec4 uCB[${Kn}]; uniform int uCN;
uniform vec4 uFog; uniform vec3 uAmb,uAmbUp,uKeyD,uKeyC; uniform float uWet,uEnvI,uWaterCaus; uniform sampler2D uNoise;
float capOcc(vec3 p,vec3 n,out float sh,vec3 L,float maxd){ // karakter kapsullerinden temas golgesi + yumusak yonlu golge
  float ao=1.; sh=1.;
  for(int i=0;i<${Kn};i++){ if(i>=uCN)break; vec3 a=uCA[i].xyz,b=uCB[i].xyz; float r=uCA[i].w; vec3 ab=b-a,ap=p-a; float h=clamp(dot(ap,ab)/max(dot(ab,ab),1e-5),0.,1.); vec3 d=a+ab*h-p; float l=length(d); if(l>4.)continue; float q=r/max(l,r*.9); float o=q*q*clamp(dot(n,d/max(l,1e-4))*.6+.4,0.,1.); ao*=1.-min(o,.92)*.85;
    vec3 w0=a-p; float B=dot(L,ab),A=dot(ab,ab),D=dot(L,w0),E=dot(ab,w0); float den=A-B*B; float s=clamp((den>1e-5)?(A*D-B*E)/den:0.,0.,maxd); float t=clamp((B*s-E)/max(A,1e-5),0.,1.); s=clamp(dot(L,w0+ab*t),.02,maxd); float dd=length(p+L*s-(a+ab*t)); float pen=.04+s*.16; sh*=1.-smoothstep(r+pen,r-pen*.6,dd)*.85*smoothstep(3.6,1.4,s); }
  return ao; }
vec3 applyFog(vec3 c,vec3 wp){ float d=length(wp-cameraPosition); float f=1.-exp(-d*uFog.w); vec3 g=vec3(0.); vec3 rd=(wp-cameraPosition)/max(d,1e-3);
  for(int i=0;i<${zn};i++){ if(uLC[i].w<=0.)continue; vec3 q=cameraPosition-uLP[i].xyz; float b=dot(rd,q),cc=dot(q,q); float s=1./sqrt(max(cc-b*b,.02)); float l=s*(atan((d+b)*s)-atan(b*s)); g+=uLC[i].rgb*l*.0055; }
  return mix(c,uFog.rgb,f)+g*min(uFog.w*22.,1.); }
`,Xa=`float ggx(float nh,float a){float a2=a*a;float d=nh*nh*(a2-1.)+1.;return a2/(3.14159*d*d);} float smithV(float nl,float nv,float a){float k=a*.5+.0001;return .25/((nl*(1.-k)+k)*(nv*(1.-k)+k));}
void lampLight(vec3 P,vec3 N,vec3 V,float rough,vec3 F0,inout vec3 diff,inout vec3 spec){ float a=max(rough*rough,.012); float nv=max(dot(N,V),.02);
 for(int i=0;i<${zn};i++){ float R=uLP[i].w; if(uLC[i].w<=0.)continue; vec3 l=uLP[i].xyz-P; float d2=dot(l,l),d=sqrt(d2); if(d>R)continue; l/=d; float nl=dot(N,l); float w=1.-pow(d/R,4.); w=w*w/(d2+.04); vec3 h=normalize(l+V); float nh=max(dot(N,h),0.); vec3 F=F0+(1.-F0)*pow(1.-max(dot(V,h),0.),5.); float nlc=max(nl,0.); float a2=clamp(a+uLC[i].w*.1/d,0.,1.); vec3 c=uLC[i].rgb*w; diff+=c*nlc/3.14159; spec+=c*nlc*min(ggx(nh,a2)*a*a/(a2*a2)*smithV(nlc,nv,a),60.)*F; } }`,Im=new Aa,ib=8,$h={},Lm=fl;km=null;rb=`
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
}`,ab=Nr+Xa+`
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
 gl_FragColor=vec4(applyFog(c,vP),1.); }`;cb={};Dm=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn3(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 stars(vec3 d,float sc,float th,float tw){vec3 q=d*sc,i=floor(q);float r=h13(i);if(r<th)return vec3(0.);vec3 o=vec3(h13(i+3.1),h13(i+7.7),h13(i+11.3))*.6+.2;float l=length(q-i-o);float m=(r-th)/(1.-th);float tk=1.+tw*sin(uTime*(2.+m*5.)+r*900.)*.45;vec3 c=mix(vec3(1.,.78,.6),vec3(.65,.8,1.),h13(i+5.));return c*smoothstep(.16,.0,l)*(.34+m*m*m*6.)*tk;}
vec3 skyCol(vec3 d,float dawn,float full){ float y=max(d.y,0.); vec3 c=mix(vec3(.013,.022,.040),vec3(.0022,.0042,.011),pow(y,.45)); c+=vec3(.010,.016,.022)*exp(-y*16.);
 vec3 ax=normalize(vec3(.45,.42,-.78)); float b=dot(d,ax); if(full>.5){ float mw=exp(-b*b*11.); float n=fb(d*4.2+2.),n2=fb(d*9.+n*2.); float dust=smoothstep(.42,.68,n2)*exp(-b*b*60.); c+=mw*(vec3(.026,.030,.044)*pow(n,1.6)*2.4+vec3(.05,.035,.03)*exp(-b*b*40.)*n)*(1.-dust*.8)*(1.-dawn); }
 float ext=smoothstep(.0,.16,d.y); vec3 st=stars(d,95.,.982,1.)*1.3+stars(d,210.,.986-.012*exp(-b*b*9.),.5)*.45; if(full>.5)st+=.0+stars(d,380.,.985-.03*exp(-b*b*14.),0.)*.22; c+=st*ext*(1.-dawn);
 if(full>.5&&d.y>.02&&d.z<.4){ vec2 p=d.xz/(d.y+.12); float w=sin(p.x*1.1+uTime*.05+2.*vn3(vec3(p*.7,uTime*.03))); float cur=exp(-pow((p.y+3.4+w*.6)*1.1,2.)); float ray=.5+.5*vn3(vec3(p.x*7.,p.y*.4,uTime*.16)); c+=mix(vec3(.02,.13,.075),vec3(.07,.03,.12),smoothstep(.12,.45,d.y))*cur*ray*.20*(1.-dawn)*smoothstep(.02,.14,d.y); }
 if(dawn>0.){ float az=max(dot(normalize(vec3(d.x,0.,d.z)+1e-4),normalize(vec3(.35,0.,-1.))),0.); vec3 dn=mix(vec3(.95,.42,.22),vec3(.18,.30,.52),smoothstep(0.,.42,y)); dn=mix(dn,vec3(.09,.16,.32),smoothstep(.3,.95,y)); dn+=vec3(1.4,.62,.22)*pow(az,14.)*exp(-y*9.); float cl=smoothstep(.45,.75,fb(vec3(d.x/(y+.12)*1.4,d.z/(y+.12)*.6,3.)))*exp(-y*3.); dn+=cl*vec3(.55,.22,.16)*(.4+az); c=mix(c,dn*.55,dawn); }
 return c; }`;zs=class{constructor(e=1,t={}){this.o={indoor:!1,res:1,...t},this.rt=new fn(16,16,{type:pn,samples:0,generateMipmaps:!0,minFilter:Si}),this.vm=new Kt,this.tm=new mt,this.u={...Ae,tR:{value:this.rt.texture},tW:{value:ri("water1")},tW2:{value:ri("water2")},uTM:{value:this.tm},uDeep:{value:new L(.0025,.0065,.01)},uAmp:{value:(t.indoor,1)},uFlow:{value:new re(.02,.01)},uDawn:{value:0},uFull:{value:0},uRip:{value:Array.from({length:6},()=>new rt(0,0,-99,0))},uAlpha:{value:t.indoor?.75:1},uWake:{value:new rt(0,0,0,0)},uChaos:{value:0},uOff:{value:new re}};let i=t.indoor?new Fi(1,1,1,1):new Is(6e3,96);i.rotateX(-Math.PI/2),this.mat=new Xt({uniforms:this.u,transparent:!!t.indoor,defines:t.indoor?{INDOOR:1}:{},side:t.indoor?nn:si,vertexShader:"uniform mat4 uTM;varying vec4 vR;varying vec3 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vR=uTM*w;gl_Position=projectionMatrix*viewMatrix*w;}",fragmentShader:Nr+Xa+Dm+`uniform sampler2D tR,tW,tW2;uniform vec3 uDeep;uniform float uAmp,uDawn,uAlpha,uChaos;uniform vec2 uFlow,uOff;uniform vec4 uRip[6],uWake;varying vec4 vR;varying vec3 vP;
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
     float foam=smoothstep(.60,.80,texture2D(uNoise,p*.55+n*.12+t*uFlow*.7).r+uChaos*.14)*(.06+uChaos*.30); for(int i=0;i<${Kn};i++){if(i>=uCN)break;vec3 a=uCA[i].xyz,b=uCB[i].xyz;float lo=min(a.y,b.y)-uCA[i].w,hi=max(a.y,b.y)+uCA[i].w;if(vP.y>lo&&vP.y<hi){float l=length(p-mix(a.xz,b.xz,.5));foam+=smoothstep(.10,.0,abs(l-.30-.06*sin(t*3.+float(i)))-.02)*.22*texture2D(uNoise,p*2.+t*.1).r;}}
     vec3 c=body*(1.-F)+r*F*1.0+sp*2.*uPow.w; c+=foam*(dfs*1.2+am+.004); float al=mix(uAlpha,1.,clamp(F*2.+foam*2.,0.,1.));
     gl_FragColor=vec4(applyFog(c,vP),al);
     #else
     vec3 c=deep*(1.-F)+r*F+sp; 
     if(uWake.w>0.){ vec2 q=p0-uWake.xy; float z=q.y; float hw=14.5+max(z-120.,0.)*.12; float e=smoothstep(9.,0.,abs(abs(q.x)-hw*smoothstep(-136.,-60.,z)))*step(-136.,z)*exp(-max(z,0.)*.0035); float tr=smoothstep(hw,0.,abs(q.x))*smoothstep(125.,150.,z)*exp(-(z-130.)*.0028); float f=texture2D(uNoise,p*.06+vec2(0.,t*.03)).r*texture2D(uNoise,p*.21-vec2(0.,t*.05)).g*2.6; c+=(e*.7+tr)*pow(f,2.2)*vec3(.045,.058,.065)*uWake.w*(1.+uDawn*8.); }
     float hz=1.-exp(-d*.00042); vec3 hd=normalize(vec3(-V.x,.004,-V.z)); c=mix(c,skyCol(hd,uDawn,0.),hz*hz); 
     vec3 g=applyFog(vec3(0.),vP)-applyFog(vec3(0.),vP)*0.; gl_FragColor=vec4(c+max(g-uFog.rgb,0.),1.);
     #endif
    }`}),this.mesh=new Ut(i,this.mat),this.mesh.frustumCulled=!1,this.mesh.renderOrder=t.indoor?5:-5,this.ri=0,this.clip=new Nn(new Wa(0,1,0),0)}ripple(e,t,i=1){this.u.uRip.value[this.ri++%6].set(e,t,Ae.uTime.value,i)}reflect(e,t,i,s,r){let a=this.mesh.position.y;if(!this.mesh.visible||i.position.y<a+.02)return;let o=this.o.res,c=Math.max(64,s*o|0),l=Math.max(64,r*o|0);(this.rt.width!==c||this.rt.height!==l)&&this.rt.setSize(c,l);let u=this.vm;u.fov=i.fov,u.aspect=i.aspect,u.near=i.near,u.far=i.far;let h=i.matrixWorld.elements,f=new Wa(h[12],2*a-h[13],h[14]),p=new Wa(-h[8],h[9],-h[10]),m=new Wa(h[4],-h[5],h[6]);u.position.copy(f),u.up.copy(m),u.lookAt(f.clone().add(p)),u.updateProjectionMatrix(),u.updateMatrixWorld(),this.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(u.projectionMatrix).multiply(u.matrixWorldInverse),this.mesh.visible=!1,this.clip.constant=-a+.03;let _=e.clippingPlanes;e.clippingPlanes=[this.clip];let v=e.getRenderTarget(),g=t.userData.noReflect||[],x=g.map(w=>w.visible);g.forEach(w=>w.visible=!1),e.setRenderTarget(this.rt),e.clear(),e.render(t,u),e.setRenderTarget(v),e.clippingPlanes=_,g.forEach((w,T)=>w.visible=x[T]),this.mesh.visible=!0}},ub="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Bs=(n,e,t={})=>new Xt({vertexShader:ub,fragmentShader:"varying vec2 v;"+n,uniforms:e,defines:t,depthTest:!1,depthWrite:!1}),Dr=class{constructor(e,t){this.R=e,this.q=t,this.fs=new bl;let i=s=>Object.fromEntries(Object.entries(s).map(([r,a])=>[r,{value:a}]));this.ao=Bs(`uniform sampler2D tD;uniform mat4 uIP,uPr;uniform vec2 uR;uniform float uRad;
     vec3 vp(vec2 u){float z=texture2D(tD,u).x;vec4 p=uIP*vec4(vec3(u,z)*2.-1.,1.);return p.xyz/p.w;}
     void main(){float z0=texture2D(tD,v).x;if(z0>=1.){gl_FragColor=vec4(1.);return;}vec3 p=vp(v);vec2 px=1./uR;vec3 r=vp(v+vec2(px.x,0.))-p,l=p-vp(v-vec2(px.x,0.)),t=vp(v+vec2(0.,px.y))-p,b=p-vp(v-vec2(0.,px.y));vec3 dx=abs(r.z)<abs(l.z)?r:l,dy=abs(t.z)<abs(b.z)?t:b;vec3 n=normalize(cross(dx,dy));
     float an=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))*6.283;float o=0.;float rs=uRad*uPr[1][1]/max(-p.z,.2)*.5;rs=min(rs,.18);
     for(int i=0;i<12;i++){float a=an+float(i)*2.399;float rr=sqrt((float(i)+.5)/12.);vec2 q=v+vec2(cos(a)*uR.y/uR.x,sin(a))*rr*rs;vec3 d=vp(q)-p;float L=length(d);o+=max(dot(n,d/max(L,1e-4))-.12,0.)*smoothstep(uRad*2.,uRad*.2,L);}
     gl_FragColor=vec4(clamp(1.-o/12.*2.6,0.,1.),-p.z,0.,1.);}`,i({tD:null,uIP:new mt,uPr:new mt,uR:new re,uRad:.6})),this.blur=Bs("uniform sampler2D t;uniform vec2 d;void main(){vec2 c=texture2D(t,v).xy;float s=c.x,w=1.;for(int i=-3;i<=3;i++){if(i==0)continue;vec2 q=texture2D(t,v+d*float(i)).xy;float k=exp(-abs(q.y-c.y)*8./max(c.y*.1,.05))*exp(-float(i*i)*.12);s+=q.x*k;w+=k;}gl_FragColor=vec4(s/w,c.y,0.,1.);}",i({t:null,d:new re})),this.down=Bs("uniform sampler2D t;uniform vec2 p;uniform float k;vec3 s(vec2 o){vec3 c=min(texture2D(t,v+o*p).rgb,vec3(40.));if(k>.5){float l=max(c.r,max(c.g,c.b));c*=1./(1.+l*.25);}return c;}void main(){vec3 a=s(vec2(0.))*4.;a+=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));a+=(s(vec2(-2.,0.))+s(vec2(2.,0.))+s(vec2(0.,2.))+s(vec2(0.,-2.)))*.5;gl_FragColor=vec4(a/10.,1.);}",i({t:null,p:new re,k:0})),this.up=Bs("uniform sampler2D t,b;uniform vec2 p;uniform float k;void main(){vec3 a=vec3(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){float w=(2.-abs(float(x)))*(2.-abs(float(y)));a+=texture2D(t,v+vec2(float(x),float(y))*p).rgb*w;}gl_FragColor=vec4(texture2D(b,v).rgb+a/16.*k,1.);}",i({t:null,b:null,p:new re,k:.85})),this.dof=Bs("uniform sampler2D t,tD;uniform mat4 uIP;uniform float uF,uA;uniform vec2 r;float z(vec2 u){vec4 p=uIP*vec4(vec3(u,texture2D(tD,u).x)*2.-1.,1.);return -p.z/p.w;}float coc(float d){float c=(d-uF)/d;return clamp(sign(c)*max(abs(c)-.16,0.)*uA*1.2,-1.,1.);}void main(){float c0=coc(z(v));vec3 s=texture2D(t,v).rgb;float w=1.;for(int i=1;i<72;i++){float a=float(i)*2.399963,q=sqrt(float(i)/72.);vec2 o=vec2(cos(a)*r.y/r.x,sin(a))*q*.013;float dc=coc(z(v+o));float m=(abs(dc)>=q&&dc<c0+.04)||(abs(c0)>=q&&dc>=c0-.1)?1.:0.;vec3 c=min(texture2D(t,v+o).rgb,vec3(12.));s+=c*m;w+=m;}gl_FragColor=vec4(s/w,1.);}",i({t:null,tD:null,uIP:new mt,uF:4,uA:.5,r:new re})),this.fin=Bs(`uniform sampler2D t,b,a;uniform float uE,uT,uV,uB,uFade,uAO,uCold,uUnder,uDmg,uSat;uniform vec2 uR;uniform vec3 uFadeC;
     vec3 agx(vec3 c){const mat3 M=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104);const mat3 I=mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116);c=M*c;c=clamp(log2(max(c,1e-10)),-12.47393,4.026069);c=(c+12.47393)/16.5;vec3 x=c,x2=x*x,x4=x2*x2;c=15.5*x4*x2-40.14*x4*x+31.96*x4-6.868*x2*x+.4298*x2+.1191*x-.00232;float l=dot(c,vec3(.2126,.7152,.0722));c=pow(max(c,0.),vec3(1.18));c=l+(c-l)*1.20;c=I*c;return pow(max(c,0.),vec3(2.2));}
     float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
     void main(){vec2 u=v;if(uUnder>0.)u+=vec2(sin(v.y*14.+uT*2.),cos(v.x*12.+uT*1.7))*.006*uUnder;vec2 cc=u-.5;float r2=dot(cc,cc);vec2 ca=cc*r2*.0045;vec3 c=vec3(texture2D(t,u-ca).r,texture2D(t,u).g,texture2D(t,u+ca).b);
      float o=texture2D(a,u).x;c*=mix(1.,o,uAO);c+=texture2D(b,u).rgb*uB;c*=uE;if(uUnder>0.)c=mix(c,vec3(.01,.05,.06)+c*vec3(.3,.7,.7),uUnder*.8);
      c=agx(c);float l=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(l),c,uSat);c=mix(c,c*vec3(.86,.96,1.12),uCold);c*=1.-uV*smoothstep(.12,.72,r2*1.5);c=mix(c,vec3(.02,.05,.09),uDmg*smoothstep(.05,.5,r2)*.85);
      c=pow(max(c,0.),vec3(1./2.2));c+=(h(v*uR+fract(uT)*91.)-.5)*.022;c=mix(c,uFadeC,uFade);gl_FragColor=vec4(c,1.);}`,i({t:null,b:null,a:null,uE:1,uT:0,uV:.55,uB:.09,uFade:0,uAO:1,uCold:.15,uUnder:0,uDmg:0,uSat:1.05,uR:new re,uFadeC:new L(0,0,0)})),this.fx=Bs("uniform sampler2D t;uniform vec2 p;float L(vec3 c){return dot(c,vec3(.299,.587,.114));}void main(){vec3 m=texture2D(t,v).rgb;float a=L(texture2D(t,v+vec2(-1.,-1.)*p).rgb),b=L(texture2D(t,v+vec2(1.,-1.)*p).rgb),c=L(texture2D(t,v+vec2(-1.,1.)*p).rgb),d=L(texture2D(t,v+p).rgb),e=L(m);float mi=min(e,min(min(a,b),min(c,d))),ma=max(e,max(max(a,b),max(c,d)));vec2 q=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03125,.0078);q=clamp(q/(min(abs(q.x),abs(q.y))+r),-8.,8.)*p;vec3 A=.5*(texture2D(t,v+q*(1./3.-.5)).rgb+texture2D(t,v+q*(2./3.-.5)).rgb);vec3 B=A*.5+.25*(texture2D(t,v-q*.5).rgb+texture2D(t,v+q*.5).rgb);float l=L(B);gl_FragColor=vec4(l<mi||l>ma?A:B,1.);}",i({t:null,p:new re})),this.sets=new Map,this.dofA=0,this.dofF=4}set(e,t){let i=e+"x"+t,s=this.sets.get(i);if(s)return s;if(this.sets.size>3){for(let l of this.sets.values())l.all.forEach(u=>u.dispose());this.sets.clear()}let r={type:pn,depthBuffer:!1},a=(l,u,h=r)=>new fn(Math.max(2,l|0),Math.max(2,u|0),h);s={main:a(e,t,{type:pn,samples:this.q.msaa}),dof:a(e,t),ao:a(e/2,t/2),ao2:a(e/2,t/2),ldr:a(e,t,{depthBuffer:!1}),d:[],u:[]},s.main.depthTexture=new ii(e,t,Bn);let o=e/2,c=t/2;for(let l=0;l<6;l++)s.d.push(a(o,c)),s.u.push(a(o,c)),o/=2,c/=2;return s.all=[s.main,s.dof,s.ao,s.ao2,s.ldr,...s.d,...s.u],this.sets.set(i,s),s}q_(e,t){this.fs.material=e,this.R.setRenderTarget(t),this.fs.render(this.R)}render(e,t,i,s,r,a){let o=this.R,c=this.set(i,s);for(let v of a)v.reflect(o,e,t,i,s);o.setScissorTest(!1),o.setRenderTarget(c.main),o.clear(),o.render(e,t);let l=c.main.texture,u=v=>[1/v.width,1/v.height];if(this.q.ao){let v=this.ao.uniforms;v.tD.value=c.main.depthTexture,v.uIP.value.copy(t.projectionMatrixInverse),v.uPr.value.copy(t.projectionMatrix),v.uR.value.set(c.ao.width,c.ao.height),this.q_(this.ao,c.ao);let g=this.blur.uniforms;g.t.value=c.ao.texture,g.d.value.set(u(c.ao)[0],0),this.q_(this.blur,c.ao2),g.t.value=c.ao2.texture,g.d.value.set(0,u(c.ao)[1]),this.q_(this.blur,c.ao)}if(this.dofA>.01&&this.q.dof){let v=this.dof.uniforms;v.t.value=l,v.tD.value=c.main.depthTexture,v.uIP.value.copy(t.projectionMatrixInverse),v.uF.value=this.dofF,v.uA.value=this.dofA,v.r.value.set(i,s),this.q_(this.dof,c.dof),l=c.dof.texture}let h=l,f=i,p=s;for(let v=0;v<6;v++){let g=this.down.uniforms;g.t.value=h,g.p.value.set(1/f,1/p),g.k.value=v?0:1,this.q_(this.down,c.d[v]),h=c.d[v].texture,f=c.d[v].width,p=c.d[v].height}let m=c.d[5];for(let v=4;v>=0;v--){let g=this.up.uniforms;g.t.value=m.texture,g.b.value=c.d[v].texture,g.p.value.set(...u(m)),this.q_(this.up,c.u[v]),m=c.u[v]}let _=this.fin.uniforms;_.t.value=l,_.b.value=m.texture,_.a.value=c.ao.texture,_.uAO.value=this.q.ao?1:0,_.uT.value=Ae.uTime.value,_.uR.value.set(i,s),this.q_(this.fin,c.ldr),this.fx.uniforms.t.value=c.ldr.texture,this.fx.uniforms.p.value.set(1/i,1/s),this.fs.material=this.fx,o.setRenderTarget(null),o.setViewport(r[0],r[1],r[2],r[3]),o.setScissor(r[0],r[1],r[2],r[3]),o.setScissorTest(!0),this.fs.render(o),o.setScissorTest(!1)}},Sl=class{constructor(e=1400){this.n=e,this.i=0;let t=new Ra;t.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),t.setIndex([0,1,2,0,2,3]);let i=(s,r)=>{let a=new br(new Float32Array(e*r),r);return a.setUsage(Eh),t.setAttribute(s,a),a};this.p=i("aP",4),this.v=i("aV",4),this.c=i("aCc",4),this.k=i("aK",4);for(let s=0;s<e;s++)this.p.array[s*4+3]=-999;t.instanceCount=e,this.mesh=new Ut(t,new Xt({transparent:!0,depthWrite:!1,blending:Ac,blendSrc:Cc,blendDst:La,uniforms:Ae,vertexShader:"attribute vec4 aP,aV,aCc,aK;varying vec2 q;varying vec4 C;varying float vA,vS;varying vec3 vP;uniform float uTime;void main(){float t=(uTime-aP.w)/aV.w;q=position.xy;if(t<0.||t>1.){gl_Position=vec4(2.,2.,2.,1.);return;}float s=t*aV.w;vec3 p=aP.xyz+aV.xyz*(1.-exp(-aK.z*s))/max(aK.z,.001)+vec3(0.,aK.y*s*s*.5,0.);float sz=mix(aK.x,aK.w,sqrt(t));vA=t;C=aCc;vS=fract(aP.w*7.13);vec4 m=viewMatrix*vec4(p,1.);if(aCc.a<0.){vec3 vv=mat3(viewMatrix)*(aV.xyz*exp(-aK.z*s)+vec3(0.,aK.y*s,0.));vec2 d=normalize(vv.xy+1e-5);float l=1.+min(length(vv)*.5,5.);m.xy+=(d*position.y*l+vec2(-d.y,d.x)*position.x)*sz;}else{float a=vS*6.3+s*(vS-.5)*.6;m.xy+=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy*sz;}vP=p;gl_Position=projectionMatrix*m;}",fragmentShader:Nr+`varying vec2 q;varying vec4 C;varying float vA,vS;varying vec3 vP;void main(){float r=dot(q,q);if(r>1.)discard;if(C.a<0.){float a=(1.-r)*(1.-vA);gl_FragColor=vec4(C.rgb*a,a*step(-1.5,C.a)*0.);return;}float n=texture2D(uNoise,q*.22+vS*9.).r;float a=smoothstep(1.,.0,r+(n-.5)*.9)*sin(3.14159*pow(vA,.55))*C.a;vec3 l=uAmb+uAmbUp;for(int i=0;i<${zn};i++){if(uLC[i].w<=0.)continue;vec3 d=uLP[i].xyz-vP;l+=uLC[i].rgb/(dot(d,d)+.5)*.18;}gl_FragColor=vec4(C.rgb*l*a,a);}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=20}emit(e,t,i,s,r,a,o,c=0,l=.8){let u=this.i++%this.n;this.p.array.set([e.x,e.y,e.z,Ae.uTime.value],u*4),this.v.array.set([t.x,t.y,t.z,i],u*4),this.c.array.set([s[0],s[1],s[2],r],u*4),this.k.array.set([a,c,l,o],u*4),this.dirty=!0}flush(){this.dirty&&(this.p.needsUpdate=this.v.needsUpdate=this.c.needsUpdate=this.k.needsUpdate=!0,this.dirty=!1)}}});function os(n){if(!Zh){let t=sn({color:"#d8cfb8",t:"canvas",scale:2.2,rough:.95});Zh=()=>{let i=new It,s=n.S;for(let a of[-1,1])for(let o of[-1,1])for(let c of[0,1]){let l=new Ut(new Yn(.135,.15,.055,2,2,1),t);l.position.set(o*.075,c*.165-.03,a*(a<0?.165:.135)),l.rotation.y=o*a*.25,i.add(l)}for(let a of[-1,1]){let o=new Ut(new Yn(.05,.02,.3),t);o.position.set(a*.1,.225,-.01),i.add(o)}let r=new Ut(new Yn(.33,.03,.33),t);return r.position.y=.05,i.add(r),i}}let e=Zh();return e.scale.setScalar(n.S*1.04),n.B.chest.add(e),n.belt=e,e}var Gi,jh,hb,je,rs,zi,db,Jh,as,iT,Ei,fb,it,Ws,pb,mb,gb,Qh,qa,sT,vb,Gn,Ur,El,yb,Al,Um,rT,Hs,Zh,Ya=fi(()=>{ss();Vs();Gi=L,jh=jt,hb=xi,{sin:je,cos:rs,max:zi,min:db,abs:Jh,PI:as,sqrt:iT}=Math,Ei=(n,e=0,t=1)=>db(t,zi(e,n)),fb=(n,e,t)=>n+(e-n)*t,it=(n,e,t,i)=>fb(n,e,1-Math.exp(-t*i)),Ws=(n,e)=>{let t=(e-n)%(2*as);return t>as&&(t-=2*as),t<-as&&(t+=2*as),t},pb=`attribute vec4 cl;attribute float ao;attribute vec3 mB,mO,mS;uniform vec3 uM;varying vec3 vP,vN,vL;varying vec4 vC;varying float vA;flat varying float vK;
#include <common>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main(){vec3 transformed=position+mB*uM.x+mO*uM.y+mS*uM.z;vL=position;vec3 objectNormal=normal;vC=cl;vA=ao;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
vec4 w=modelMatrix*vec4(transformed,1.);vP=w.xyz;vN=normalize(mat3(modelMatrix)*objectNormal);vK=cl.a;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,mb=Nr+Xa+`varying vec3 vP,vN,vL;varying vec4 vC;varying float vA;flat varying float vK;uniform sampler2D tW,tL;uniform float uSoak,uPale,uSelf;uniform vec3 uTint;uniform vec3 uFill;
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
 c+=a*uSelf;gl_FragColor=vec4(applyFog(c,vP),1.);}`,gb={},Qh=n=>gb[n]??=(async()=>{let{h:e,A:t}=await Kh("ch_"+n),i=new Lt,s=t.p.length/3;i.setAttribute("position",new At(t.p,3)),i.setAttribute("normal",new At(t.n,3,!0)),i.setAttribute("cl",new At(t.c,4,!0)),i.setAttribute("ao",new At(t.ao,1,!0)),i.setAttribute("skinIndex",new At(t.si,4)),i.setAttribute("skinWeight",new At(t.sw,4,!0));for(let[r,a]of[["mB","mb"],["mO","mo"],["mS","ms"]]){let o=new Int16Array(s*3),c=t[a];t.mi.forEach((u,h)=>{o[u*3]=c[h*3],o[u*3+1]=c[h*3+1],o[u*3+2]=c[h*3+2]});let l=new At(o,3,!0);i.setAttribute(r,l)}return i.setIndex(new At(t.i,1)),{h:e,G:i}})(),qa=32767/1e5,sT=new jh,vb=new hb,Gn=new Gi,Ur=new Gi,El=new Gi,yb=new Gi,Al=new jh,Um=new jh,rT=new mt,Hs=class n{static async make(e,t={}){let i=await Qh(e);return new n(e,i,t)}constructor(e,{h:t,G:i},s){this.name=e,this.h=t,this.o=s,this.root=new It,this.bones=[],this.B={},t.bones.forEach((r,a)=>{let o=new xr;o.name=r.n;let c=r.p<0?[0,0,0]:t.bones[r.p].h;o.position.set(r.h[0]-c[0],r.h[1]-c[1],r.h[2]-c[2]),o.rest=o.position.clone(),this.bones.push(o),this.B[r.n]=o,r.p>=0&&this.bones[r.p].add(o)}),this.u={...Ae,uM:{value:new Gi},tW:{value:ri("wool_a",!0)},tL:{value:ri("leather_a",!0)},uSoak:{value:0},uPale:{value:0},uSelf:{value:0},uTint:{value:new Gi(...s.tint||[1,1,1])},uFill:{value:new Gi(0,0,0)}},this.mat=new Xt({vertexShader:pb,fragmentShader:mb,uniforms:this.u,clipping:!0,side:nn}),this.mesh=new ua(i,this.mat),this.mesh.add(this.bones[0]),this.mesh.bind(new da(this.bones)),this.mesh.frustumCulled=!1,this.root.add(this.mesh),s.scale&&this.root.scale.setScalar(s.scale),this.S=t.height/1.8,this.cur={},this.ph=Math.random()*6,this.t=Math.random()*100,this.anim="idle",this.speed=0,this.talk=0,this.smile=.15,this.blinkT=1+Math.random()*3,this.hipY=0,this.hipR=0,this.look=null,this.ik={},this.lean=0,this.seed=Math.random()*10,this.lkY=0,this.lkX=0,this.shiver=0,this.L={};for(let r of"LR"){let a=this.B["uarm"+r],o=this.B["farm"+r],c=this.B["hand"+r];this.L["a"+r]=[o.rest.length(),c.rest.length()]}this.P={},this.lodT=0}set(e,t=0,i=0,s=0){let r=this.P[e]??=[0,0,0];r[0]=t,r[1]=i,r[2]=s}add(e,t=0,i=0,s=0){let r=this.P[e]??=[0,0,0];r[0]+=t,r[1]+=i,r[2]+=s}pose(e){let t=this.t,i=this.P,s=this.anim,r=this.speed,a=this.seed;for(let m in i)i[m][0]=i[m][1]=i[m][2]=0;let o=0,c=0,l=0,u=10,h=.6;this.set("uarmR",.04,0,-h),this.set("uarmL",.04,0,h),this.set("farmR",.24,0,0),this.set("farmL",.24,0,0),this.set("fingR",.3),this.set("fingL",.3);let f=je(t*1.5+a);this.set("spine",.01*f),this.set("chest",.018*f,0,0),this.set("neck",.02),this.set("head",-.02+.01*f);let p=(m,_,v=1)=>{let g=this.ph;u=22;for(let[w,T]of[["L",0],["R",as]]){let A=g+T,S=(_?.72:.44)*m*je(A)+(_?.16:.05),y=(_?.35:.1)+(_?1.35:.8)*m*Math.pow(zi(0,rs(A+(_?.15:.3))),1.5);this.set("thigh"+w,S*v,0,(w=="R"?1:-1)*.02),this.set("shin"+w,-y*v),this.set("foot"+w,Ei(-(S-y)*.42+(_?0:.05)-.32*m*zi(0,-je(A+.5)),-.7,.6)),this.set("toe"+w,.45*m*zi(0,-je(A+.35)))}let x=(_?.75:.36)*m;this.set("uarmR",x*je(g)+(_?-.05:.03),0,-h+(_?.1:0)),this.set("uarmL",-x*je(g)+(_?-.05:.03),0,h-(_?.1:0)),this.set("farmR",(_?1.35:.3)+.25*m*zi(0,je(g))),this.set("farmL",(_?1.35:.3)+.25*m*zi(0,-je(g))),this.set("hips",_?-.12:-.03,-.1*m*je(g),.03*m*rs(g)),this.set("spine",-.03-(_?.1:0),.1*m*je(g)),this.set("chest",-.02,.12*m*je(g),-.02*m*rs(g)),this.set("head",_?.12:.02,-.12*m*je(g)),o=-(_?.055:.018)*m+(_?.05:.02)*m*Jh(rs(g+.4)),l=.018*m*rs(g)};if(s=="idle"||s=="walk"||s=="talk"||s=="scared"){if(r>.15)r<2.6?p(Ei(r/1.45,.35,1.15),!1):p(Ei(r/4.4,.8,1.1),!0);else{let m=je(t*.55+a)*.5+.5;if(l=(m-.5)*.035,this.set("hips",0,0,(m-.5)*.05),this.add("spine",0,0,-(m-.5)*.05),this.set("thighL",.02,.1,-.045),this.set("thighR",.02,-.1,.045),this.set("shinL",-.05*m-.02),this.set("shinR",-.05*(1-m)-.02),u=6,s=="talk"||this.talk>.05){let _=this.talk;this.add("uarmR",.25*_+.12*je(t*2.3)*_,0,.1*_),this.add("farmR",.85*_+.35*je(t*3.1+1)*_,-.4*_),this.add("uarmL",.1*_*je(t*1.7)),this.add("farmL",.35*_+.2*_*je(t*2.6)),this.add("head",.05*je(t*2.9)*_,.07*je(t*1.9)*_,.04*je(t*2.2)*_)}}s=="scared"&&(this.add("uarmR",.5,0,0),this.add("uarmL",.5,0,0),this.add("farmR",1.5,.5),this.add("farmL",1.5,-.5),this.add("spine",-.12),this.add("head",.05*je(t*7),.25*je(t*1.3+a)))}else if(s=="wade")p(Ei(r/1.4,0,1),!1,1.15),this.add("uarmR",.35,0,.55),this.add("uarmL",.35,0,-.55),this.add("farmR",.7),this.add("farmL",.7),this.add("spine",-.12-.05*r),r<.15&&(this.set("thighL",.05,0,-.08),this.set("thighR",-.05,0,.08));else if(s=="swim"){u=9;let m=t*2.6;this.set("hips",-1.05+.05*je(m)),this.set("spine",.12),this.set("chest",.16),this.set("neck",.35),this.set("head",.5);let _=je(m)*.5+.5;this.set("uarmR",1.5+.6*_,-0,.2+.7*(1-_)),this.set("uarmL",1.5+.6*_,0,-.2-.7*(1-_)),this.set("farmR",.9*(1-_)+.2,.6),this.set("farmL",.9*(1-_)+.2,-.6);for(let[v,g]of[["L",0],["R",as]])this.set("thigh"+v,.25+.35*je(m*2+g)),this.set("shin"+v,-.45-.3*je(m*2+g+1)),this.set("foot"+v,-.7);o=-.32*this.S}else if(s=="crank"){let m=this.ph;this.set("thighL",.35,0,-.05),this.set("shinL",-.45),this.set("thighR",-.18,0,.05),this.set("shinR",-.22),this.set("footL",.12),this.set("footR",.35),this.set("hips",-.1),this.set("spine",-.14+.1*je(m),.08*rs(m)),this.set("chest",-.1+.06*je(m)),this.set("head",.1),o=-.05+.02*je(m)}else if(s=="pull"){let m=je(t*5)*.08;this.set("thighL",.55,0,-.06),this.set("shinL",-.75),this.set("thighR",-.05,0,.06),this.set("shinR",-.55),this.set("footL",.2),this.set("footR",.5),this.set("hips",-.45+m),this.set("spine",-.2+m),this.set("chest",-.1),this.set("neck",.3),this.set("head",.3),this.set("uarmR",.9,0,-.45),this.set("uarmL",.9,0,.45),this.set("farmR",.5+m*2),this.set("farmL",.5+m*2),this.set("fingR",1.2),this.set("fingL",1.2),o=-.16}else if(s=="kneel")this.set("thighL",1.45),this.set("shinL",-1.6),this.set("footL",.15),this.set("thighR",.05),this.set("shinR",-1.65),this.set("footR",-.7),this.set("spine",-.25),this.set("uarmR",.7,0,-.45),this.set("uarmL",.7,0,.45),this.set("farmR",.9),this.set("farmL",.9),o=-.44*this.S,u=7;else if(s=="sit"||s=="row"||s=="key"){if(this.set("thighL",1.48,0,-.09),this.set("thighR",1.48,0,.09),this.set("shinL",-1.4),this.set("shinR",-1.4),this.set("hips",-.03),this.set("spine",-.08),this.set("uarmR",.45,0,-.5),this.set("uarmL",.45,0,.5),this.set("farmR",1),this.set("farmL",1),o=-.44*this.S,s=="row"){let m=this.ph;this.set("hips",-.25+.42*je(m)),this.set("uarmR",.95+.35*je(m+2.6),0,-.35),this.set("uarmL",.95+.35*je(m+2.6),0,.35),this.set("farmR",.55+.55*(je(m)*.5+.5)),this.set("farmL",.55+.55*(je(m)*.5+.5)),this.set("fingR",1.3),this.set("fingL",1.3),this.set("shinL",-1.15),this.set("shinR",-1.15)}s=="key"&&(this.set("uarmR",.75,0,-.35),this.set("farmR",.95+.05*(this.tap||0),-.15),this.set("uarmL",.6,0,.45),this.set("farmL",1.15,.3),this.set("spine",-.16),this.set("head",-.12))}else if(s=="lamp")this.set("uarmR",1.25,0,-.25),this.set("farmR",.75),this.set("fingR",1.1),this.set("thighL",.1,0,-.05),this.set("shinL",-.1),this.set("head",.03);else if(s=="dance"){let m=this.ph,_=this.lead,v=je(m),g=rs(m);this.set("thighL",.16*v+.04,0,-.05-.05*g),this.set("shinL",-.1-.22*zi(0,g)),this.set("thighR",-.16*v+.04,0,.05+.05*g),this.set("shinR",-.1-.22*zi(0,-g)),this.set("hips",0,.05*v,.03*g),this.set("spine",.03,0,-.03*g),this.set("chest",.03),o=-.02+.022*Jh(g),l=.03*g,_?(this.set("uarmR",.85,0,.05),this.set("farmR",1.15,.9),this.set("uarmL",.95,0,-.75),this.set("farmL",.75)):(this.set("uarmL",1.05,0,.05),this.set("farmL",.85,-.35),this.set("uarmR",.95,0,.75),this.set("farmR",.75))}else s=="trapped"?(this.set("hips",1.35),this.set("spine",-.15),this.set("chest",-.2),this.set("neck",-.35),this.set("head",-.25+.05*je(t*2)),this.set("uarmR",.7+.15*je(t*2.4),0,.1),this.set("uarmL",.5+.15*je(t*2.9),0,-.1),this.set("farmR",.9),this.set("farmL",.9),this.set("thighL",.1),this.set("thighR",.25),this.set("shinL",-.1),this.set("shinR",-.3),o=-.8*this.S,u=5):s=="raft"?(this.set("hips",-1.3),this.set("spine",.22),this.set("chest",.18),this.set("neck",.3),this.set("head",.35+.04*je(t*9)),this.set("uarmR",1.7,0,-.1),this.set("uarmL",1.7,0,.1),this.set("farmR",1.2,.7),this.set("farmL",1.2,-.7),this.set("thighL",-.1),this.set("thighR",.08),this.set("shinL",-.2),this.set("shinR",-.15),this.set("footL",-.6),this.set("footR",-.6),o=-.78*this.S,u=5):s=="lift"?(this.set("thighL",.75,0,-.1),this.set("thighR",.75,0,.1),this.set("shinL",-1),this.set("shinR",-1),this.set("footL",.25),this.set("footR",.25),this.set("hips",-.5+.02*je(t*9)),this.set("spine",-.1),this.set("head",.4),this.set("uarmR",.85,0,-.45),this.set("uarmL",.85,0,.45),this.set("farmR",.15),this.set("farmL",.15),this.set("fingR",1.3),this.set("fingL",1.3),o=-.24*this.S):s=="fall"?(this.set("uarmR",1.6,0,.6),this.set("uarmL",1.6,0,-.6),this.set("thighL",.6),this.set("shinL",-.7),this.set("thighR",.1),this.set("shinR",-.4),this.set("spine",.1)):s=="hug"&&(this.set("uarmR",1.15,0,.05),this.set("uarmL",1,0,-.05),this.set("farmR",.95,1),this.set("farmL",.95,-1),this.set("head",-.15,.3*(this.lead?1:-1),.12),this.set("spine",-.06),u=5);if(this.shiver>0){let m=this.shiver*.03;this.add("chest",m*je(t*41),0,m*je(t*37)),this.add("head",m*je(t*43)),this.add("spine",-.1*this.shiver),s=="idle"&&r<.15&&(this.add("uarmR",.45*this.shiver,0,.02),this.add("uarmL",.45*this.shiver),this.add("farmR",1.35*this.shiver,1.1*this.shiver),this.add("farmL",1.35*this.shiver,-1.1*this.shiver))}this.k=u,this.hy=o,this.hx=l}update(e,t){this.t+=e;let i=t?this.root.getWorldPosition(Gn).distanceTo(t):0;if(this.lodT+=e,i>60&&this.lodT<.1||i>25&&this.lodT<.033)return;e=this.lodT,this.lodT=0,this.pose(e);let s=1-Math.exp(-this.k*e);for(let u of this.bones){let h=u.name,f=this.P[h]||[0,0,0],p=this.cur[h]??=[0,0,0];for(let m=0;m<3;m++)p[m]+=(f[m]-p[m])*s}let r=0,a=0;if(this.look){this.root.worldToLocal(Gn.copy(this.look)),Gn.y-=this.h.eye[0];let u=Math.atan2(-Gn.x,-Gn.z);Jh(u)<1.9&&(r=Ei(u,-1.05,1.05),a=Ei(Math.atan2(Gn.y,Math.hypot(Gn.x,Gn.z)),-.5,.5))}this.lkY=it(this.lkY,r,5,e),this.lkX=it(this.lkX,a,5,e);for(let u of this.bones){let h=this.cur[u.name],f=h[0],p=h[1],m=h[2];u.name=="head"?(p+=this.lkY*.55,f+=this.lkX*.7):u.name=="neck"?(p+=this.lkY*.3,f+=this.lkX*.3):u.name=="chest"&&(p+=this.lkY*.13),u.quaternion.setFromEuler(vb.set(f,p,m))}this.hipY=it(this.hipY,this.hy,this.k,e),this.hipX=it(this.hipX||0,this.hx,this.k,e);let o=this.B.hips;o.position.set(o.rest.x+this.hipX,o.rest.y+this.hipY,o.rest.z),this.blinkT-=e;let c=0;this.blinkT<.16&&(c=je(Ei(1-this.blinkT/.16)*as),this.blinkT<=0&&(this.blinkT=1.6+Math.random()*4));let l=this.talk*Ei(.35+.5*je(this.t*17)+.4*je(this.t*11.3+1),0,1);this.u.uM.value.set(zi(c,this.eyesClosed||0)*qa,it(this.u.uM.value.y/qa,l*.9,25,e)*qa,it(this.u.uM.value.z/qa,this.smile,4,e)*qa),this.root.updateMatrixWorld(!0);for(let u of"LR"){let h=this.ik[u],f=this["w"+u]=it(this["w"+u]||0,h?1:0,9,e);h&&(this["g"+u]=(this["g"+u]||new Gi).copy(h)),f>.01&&this["g"+u]&&this.reach(u,this["g"+u],f)}}reach(e,t,i){let s=this.B["uarm"+e],r=this.B["farm"+e],a=this.B["hand"+e],[o,c]=this.L["a"+e],l=this.root.scale.x;s.getWorldPosition(Gn),Ur.copy(t).sub(Gn);let u=Ur.length(),h=o*l,f=(c+.07)*l;u=Ei(u,.05,(h+f)*.985),Ur.normalize();let p=Ei((h*h+u*u-f*f)/(2*h*u),-1,1),m=Math.acos(p);this.root.getWorldQuaternion(Al),El.set(e=="R"?.55:-.55,-1,.45).applyQuaternion(Al),El.addScaledVector(Ur,-El.dot(Ur)).normalize();let _=yb.copy(Ur).multiplyScalar(rs(m)).addScaledVector(El,je(m)),v=(w,T,A)=>{w.parent.getWorldQuaternion(Um);let S=Um.clone().invert(),y=A.clone().applyQuaternion(S).normalize();Al.setFromUnitVectors(T.clone().normalize(),y),w.quaternion.slerp(Al,i),w.updateMatrixWorld(!0)},g=_.clone(),x=Gn.clone().addScaledVector(g,h);v(s,r.rest,g),r.getWorldPosition(Gn),v(r,a.rest,t.clone().sub(Gn))}world(e,t=new Gi){return this.B[e].getWorldPosition(t)}capsules(e,t){let i=(s,r,a)=>e.push([this.world(s).clone(),this.world(r).clone(),a*this.S]);if(!t){i("thighL","neck",.19);return}i("hips","chest",.16),i("neck","head",.1),i("thighL","footL",.075),i("thighR","footR",.075)}},Zh=null});function bb(){if(!(!Mn||!Ue))for(Mn.t<Ue.currentTime-.5&&(Mn.t=Ue.currentTime+.05);Mn&&Mn.t<Ue.currentTime+.35;)xb[Mn.name](Mn),Mn.i++}var Ue,Fr,Vn,Xs,$a,Cl,Ka,Rl,_b,Om,ed,Mn,Pl,le,td,nd,xb,Ja=fi(()=>{Ue=null,_b=440,Om=n=>_b*2**((n-69)/12),ed={},Mn=null,Pl={m:.7,s:.9},le={get ctx(){return Ue},init(){if(Ue){Ue.resume();return}Ue=new(window.AudioContext||window.webkitAudioContext),Fr=Ue.createDynamicsCompressor(),Fr.threshold.value=-14,Fr.ratio.value=4,Fr.connect(Ue.destination),Vn=Ue.createGain(),Xs=Ue.createGain(),$a=Ue.createGain(),Vn.gain.value=Pl.m,Xs.gain.value=Pl.s,$a.gain.value=Pl.s,[Vn,Xs,$a].forEach(s=>s.connect(Fr));let n=Ue.sampleRate*3.2|0,e=Ue.createBuffer(2,n,Ue.sampleRate);for(let s=0;s<2;s++){let r=e.getChannelData(s),a=0;for(let o=0;o<n;o++){let c=o/n;a+=(Math.random()*2-1-a)*(1-.75*c),r[o]=a*(1-c)**2.6}}Cl=Ue.createConvolver(),Cl.buffer=e,Ka=Ue.createGain();let t=Ue.createGain();t.gain.value=.55,Ka.connect(Cl),Cl.connect(t),t.connect(Fr),Rl=Ue.createBuffer(1,Ue.sampleRate*4,Ue.sampleRate);let i=Rl.getChannelData(0);for(let s=0;s<i.length;s++)i[s]=Math.random()*2-1;setInterval(bb,60)},setVol(n,e){Pl={m:n,s:e},Ue&&(Vn.gain.value=n,Xs.gain.value=e,$a.gain.value=e)},noise({t:n=Ue.currentTime,d:e=.3,f0:t=800,f1:i=t,q:s=1,g:r=.3,type:a="bandpass",a:o=.005,pan:c=0,wet:l=.2,bus:u=Xs}={}){let h=Ue.createBufferSource();h.buffer=Rl,h.loop=!0;let f=Ue.createBiquadFilter();f.type=a,f.Q.value=s,f.frequency.setValueAtTime(t,n),f.frequency.exponentialRampToValueAtTime(Math.max(20,i),n+e);let p=Ue.createGain();p.gain.setValueAtTime(0,n),p.gain.linearRampToValueAtTime(r,n+o),p.gain.exponentialRampToValueAtTime(4e-4,n+e);let m=Ue.createStereoPanner();if(m.pan.value=c,h.connect(f).connect(p).connect(m).connect(u),l){let _=Ue.createGain();_.gain.value=l,m.connect(_).connect(Ka)}h.start(n,Math.random()*3),h.stop(n+e+.05)},tone({t:n=Ue.currentTime,d:e=.5,n:t=60,fr:i=0,type:s="sine",g:r=.2,a=.01,b:o=0,pan:c=0,wet:l=.3,lp:u=0,bus:h=Xs,vib:f=0,to:p=0}={}){let m=Ue.createOscillator();m.type=s;let _=i||Om(t);if(m.frequency.setValueAtTime(_,n),p&&m.frequency.exponentialRampToValueAtTime(p,n+e),o&&(m.detune.value=o),f){let w=Ue.createOscillator(),T=Ue.createGain();w.frequency.value=5.2,T.gain.setValueAtTime(0,n),T.gain.linearRampToValueAtTime(f,n+.35),w.connect(T).connect(m.detune),w.start(n),w.stop(n+e+.1)}let v=Ue.createGain();v.gain.setValueAtTime(0,n),v.gain.linearRampToValueAtTime(r,n+a),v.gain.setTargetAtTime(0,n+Math.max(a,e*.55),e*.22);let g=m;if(u){let w=Ue.createBiquadFilter();w.type="lowpass",w.frequency.value=u,m.connect(w),g=w}let x=Ue.createStereoPanner();if(x.pan.value=c,g.connect(v).connect(x).connect(h),l){let w=Ue.createGain();w.gain.value=l,x.connect(w).connect(Ka)}m.start(n),m.stop(n+e*1.9+.1)},piano(n,e,t=.16,i=2.2,s=0){for(let[r,a,o]of[[1,1,1],[2,.42,.7],[3,.2,.5],[4.01,.1,.35],[6.02,.04,.2]])le.tone({t:e,fr:Om(n)*r,g:t*a,d:i*o,a:.004,wet:.5,bus:Vn,pan:s});le.noise({t:e,d:.03,f0:1800,g:t*.12,wet:0,bus:Vn})},str(n,e,t,i=.06,s={}){for(let r of[-9,7])le.tone({t:e,n,type:"sawtooth",g:i*.5,d:t,a:Math.min(t*.35,.7),b:r,lp:s.lp||1100+n*14,wet:.8,bus:Vn,vib:s.vib??9,pan:r>0?.35:-.35})},play(n,e={}){if(!Ue)return;let t=e.v??1,i=e.pan||0,s=Ue.currentTime+(e.dl||0),r=le.noise,a=le.tone;switch(n){case"step":r({t:s,d:.09,f0:e.wet?700:e.m=="iron"?1500:320,f1:e.wet?300:e.m=="iron"?600:120,q:e.m=="iron"?4:1.2,g:.1*t,pan:i,wet:.12}),e.m=="iron"&&a({t:s,fr:210+Math.random()*60,d:.12,g:.03*t,pan:i}),e.wet&&r({t:s+.03,d:.25,f0:1400,f1:500,q:.8,g:.1*t,pan:i});break;case"bell":for(let[o,c,l]of[[1,.22,3.5],[2.01,.16,2.6],[2.76,.12,1.8],[5.4,.06,.8],[.5,.1,3]])a({t:s,fr:830*o,g:c*t,d:l,a:.002,wet:.7,pan:i});break;case"horn":for(let o of[1,1.5,2.02,3])a({t:s,fr:92*o,type:"sawtooth",g:.1*t/o,d:e.d||2.6,a:.12,lp:900,wet:.9});r({t:s,d:e.d||2.6,f0:400,g:.05*t,a:.1});break;case"crash":r({t:s,d:3.8,f0:180,f1:50,type:"lowpass",q:.7,g:.9*t,wet:.6}),r({t:s,d:2.4,f0:900,f1:240,q:2,g:.22*t,wet:.6});for(let o=0;o<9;o++)a({t:s+o*.21+Math.random()*.1,fr:70+Math.random()*160,to:40,type:"sawtooth",lp:500,g:.1*t,d:.9,wet:.8});break;case"groan":{let o=e.f||62+Math.random()*50;a({t:s,fr:o,to:o*(.62+Math.random()*.7),type:"sawtooth",lp:420,g:.16*t,d:3.2,a:.6,vib:45,wet:1,pan:i}),a({t:s+.2,fr:o*2.7,to:o*1.9,type:"triangle",g:.05*t,d:2.6,a:.5,vib:60,wet:1,pan:i});break}case"snap":r({t:s,d:.5,f0:2600,f1:200,q:.6,g:.5*t,a:.001,wet:.5,pan:i}),a({t:s,fr:160,to:40,g:.4*t,d:.4,a:.001});break;case"splash":r({t:s,d:.9,f0:1800,f1:350,q:.5,g:.35*t,a:.02,pan:i,wet:.3}),r({t:s+.08,d:.7,f0:500,f1:160,q:.7,g:.3*t,pan:i});break;case"spark":for(let o=0;o<5;o++)r({t:s+o*.05*Math.random()*2,d:.05,f0:5200,q:1,g:.22*t,a:.001,wet:.15,pan:i});a({t:s,fr:100,type:"square",g:.05*t,d:.25,lp:2400,pan:i});break;case"glass":for(let o=0;o<16;o++)a({t:s+Math.random()*.6,fr:2200+Math.random()*4200,g:.045*t,d:.35,a:.001,wet:.5,pan:Math.random()-.5});r({t:s,d:.7,f0:5200,f1:3e3,q:.7,g:.28*t,a:.001,wet:.5});break;case"clank":for(let o of[1,2.32,3.9])a({t:s,fr:(e.f||190)*o,g:.1*t/o,d:.5,a:.001,wet:.5,pan:i});r({t:s,d:.06,f0:2400,g:.18*t,wet:.4,pan:i});break;case"ratchet":r({t:s,d:.035,f0:2800,q:3,g:.16*t,a:.001,wet:.2,pan:i}),a({t:s,fr:340,g:.03*t,d:.05,a:.001,pan:i});break;case"switch":r({t:s,d:.03,f0:1700,q:2,g:.3*t,a:.001}),a({t:s,fr:140,to:80,g:.2*t,d:.08,a:.001});break;case"power":a({t:s,fr:48,to:120,type:"sawtooth",lp:700,g:.16*t,d:1.6,a:.4,wet:.6});for(let o of[62,69,74,78])le.str(o,s+.5,4,.07);break;case"down":a({t:s,fr:130,to:32,type:"sawtooth",lp:600,g:.2*t,d:1.8,a:.02,wet:.6});break;case"ok":a({t:s,n:81,g:.08*t,d:.4,wet:.6}),a({t:s+.09,n:86,g:.08*t,d:.6,wet:.6});break;case"bad":a({t:s,n:46,type:"square",lp:500,g:.1*t,d:.3}),a({t:s,n:45,type:"square",lp:500,g:.1*t,d:.3});break;case"tick":a({t:s,fr:1900,g:.03*t,d:.04,a:.001,wet:.05});break;case"heart":a({t:s,fr:58,to:38,g:.5*t,d:.16,a:.005,wet:.1}),a({t:s+.24,fr:52,to:36,g:.38*t,d:.16,a:.005,wet:.1});break;case"whistle":r({t:s,d:.8,f0:2700,q:22,g:.5*t,a:.03,wet:.5,pan:i}),a({t:s,fr:2650,g:.05*t,d:.7,vib:70,wet:.5,pan:i});break;case"rocket":r({t:s,d:1.6,f0:500,f1:3200,q:1,g:.22*t,a:.2,wet:.5}),r({t:s+1.7,d:1.4,f0:260,f1:70,type:"lowpass",g:.7*t,a:.002,wet:.9});for(let o=0;o<14;o++)r({t:s+1.9+Math.random()*1.2,d:.05,f0:4200,g:.09*t,a:.001,wet:.7});break;case"scream":for(let o=0;o<(e.n||3);o++){let c=430+Math.random()*420;a({t:s+Math.random()*1.4,fr:c,to:c*(.7+Math.random()*.3),type:"sawtooth",lp:1500,g:.022*t,d:.9,a:.12,vib:40,wet:1,pan:Math.random()*1.6-.8})}break;case"breath":r({t:s,d:.7,f0:900,f1:500,q:1.2,g:.05*t,a:.25,wet:.1,pan:i});break;case"whoosh":r({t:s,d:.7,f0:300,f1:1600,q:.8,g:.25*t,a:.25,wet:.3});break}},morseOn(n=0){if(!Ue||le.mo)return;let e=Ue.createOscillator(),t=Ue.createGain();e.frequency.value=640,t.gain.setTargetAtTime(.11,Ue.currentTime,.004),e.connect(t).connect(Xs);let i=Ue.createGain();i.gain.value=.25,t.connect(i).connect(Ka),e.start(),le.mo=[e,t]},morseOff(){if(!le.mo)return;let[n,e]=le.mo;e.gain.setTargetAtTime(0,Ue.currentTime,.006),n.stop(Ue.currentTime+.08),le.mo=null},loop(n,e){if(!Ue)return;let t=ed[n];if(!t){if(e<=0)return;let i=Ue.createGain();i.gain.value=0,i.connect($a);let s=(a,o,c,l,u)=>{let h=Ue.createBufferSource();h.buffer=Rl,h.loop=!0,h.playbackRate.value=.6+Math.random()*.6;let f=Ue.createBiquadFilter();f.type=a,f.frequency.value=o,f.Q.value=c;let p=Ue.createGain();if(p.gain.value=l,u){let m=Ue.createOscillator(),_=Ue.createGain();m.frequency.value=u,_.gain.value=l*.55,m.connect(_).connect(p.gain),m.start()}h.connect(f).connect(p).connect(i),h.start(0,Math.random()*3)},r=(a,o,c="sine")=>{let l=Ue.createOscillator();l.type=c,l.frequency.value=a;let u=Ue.createGain();u.gain.value=o,l.connect(u).connect(i),l.start()};n=="sea"&&(s("lowpass",420,.4,.3,.11),s("bandpass",1500,.5,.035,.17)),n=="wind"&&(s("bandpass",480,1.6,.2,.07),s("bandpass",1050,3,.05,.13)),n=="engine"&&(s("lowpass",95,1,.9,1.25),r(38,.2),r(57,.1)),n=="rush"&&(s("bandpass",520,.4,.55,.4),s("highpass",2400,.3,.08,.9)),n=="steam"&&s("highpass",3200,.4,.3,.6),n=="fire"&&(s("lowpass",210,.7,.55,3.1),s("bandpass",900,2,.05,5.7)),n=="room"&&(s("lowpass",180,.5,.22,.09),r(100,.012)),n=="crowd"&&(s("bandpass",620,2.4,.22,.8),s("bandpass",980,3.5,.12,1.3),s("bandpass",410,3,.16,.55)),n=="elec"&&(r(100,.05,"sawtooth"),r(200,.02,"square")),t=ed[n]={g:i}}t.g.gain.setTargetAtTime(e,Ue.currentTime,.6)},stopLoops(){for(let n in ed)le.loop(n,0)},music(n){Mn?.name!==n&&(Mn=n?{name:n,i:0,t:(Ue?.currentTime||0)+.25,at:Ue?.currentTime||0}:null,le.beat0=Mn?.t)},get score(){return Mn},beatPos(){return Mn&&Ue?(Ue.currentTime-Mn.t0)/Mn.bl:0}},td=[[0,3],[3,3],[6,1],[8,1],[10,1],[11,3],[14,1],[15,1]],nd={bpm:96,ch:[[50,57,65,69],[46,58,62,65],[53,57,60,65],[48,55,64,67],[43,58,62,67],[50,57,62,65],[45,55,61,64],[45,57,61,67]],mel:[[69,2],[74,1],[77,1.5],[76,.5],[74,1],[72,2],[69,1],[72,3],[70,2],[74,1],[79,1.5],[77,.5],[74,1],[76,2],[73,1],[74,3],[81,2],[77,1],[79,1.5],[77,.5],[74,1],[77,2],[72,1],[76,3],[74,1],[75,1],[74,1],[77,1.5],[74,.5],[69,1],[73,1],[76,1],[79,1],[74,3]]},xb={menu(n){let e=n.t,t=n.i%4;if([[38,50,57,62,65],[34,46,58,62,65],[41,48,57,60,65],[36,48,55,64,67]][t].forEach((s,r)=>le.str(s,e+r*.05,7.4,r?.05:.075)),n.i%2==0){let s=[69,69,74,72,77,76,74,69];td.forEach(([r,a],o)=>le.piano(s[o]+(n.i%8>=4?3:0),e+r*.36,.11,2.6,.1))}n.t+=6.4},love(n){let e=n.t,t=n.i%8,i=[[50,57,62,66],[47,54,62,66],[43,55,59,62],[45,57,61,64],[50,57,62,66],[42,54,57,61],[43,55,59,64],[45,55,61,64]][t];i.forEach((a,o)=>le.str(a,e,4.2,o?.035:.05));let s=[[78,0],[76,1],[74,1.5],[81,2.5]],r=[[74,0],[78,.75],[76,1.5],[73,2.5]];(t%2==0||t==5)&&(t%4?r:s).forEach(([a,o])=>le.piano(a-(t>=4,0),e+o,.09,2.8));for(let a=0;a<4;a++)le.piano(i[[0,2,3,2][a]],e+a*.9,.045,1.6,-.25);n.t+=3.6},waltz(n){let e=60/nd.bpm;n.i||(n.t0=n.t,n.bl=e);let t=n.i%16,i=nd.ch[t%8],s=n.t;le.tone({t:s,n:i[0]-12,type:"triangle",g:.17,d:.5,a:.01,bus:Vn,wet:.3});for(let a of[1,2])for(let o of i.slice(1))le.str(o,s+a*e,.34,.05,{vib:0});if(!n.ev){let a=0;n.ev=nd.mel.map(([o,c])=>{let l=[a,o,c];return a+=c,l}),n.len=a}let r=n.i*3%48;for(let[a,o,c]of n.ev)a>=r&&a<r+3&&(le.str(o,s+(a-r)*e,c*e*.95,.095,{lp:3400,vib:16}),n.i>=16&&le.str(o+12,s+(a-r)*e,c*e*.9,.03,{lp:4200}));n.t+=3*e},tension(n){let t=n.i%8,i=[38,38,41,37,38,38,34,37][t],s=n.t;for(let r=0;r<8;r++){let a=i+[0,0,12,0,7,0,12,3][r];le.tone({t:s+r*.176,n:a,type:"sawtooth",lp:620+240*(t/8),g:.105,d:.13,a:.004,bus:Vn,wet:.25})}le.noise({t:s,d:.4,f0:90,f1:42,type:"lowpass",g:.75,a:.003,bus:Vn,wet:.3}),le.noise({t:s+4*.176,d:.25,f0:110,f1:50,type:"lowpass",g:.45,a:.003,bus:Vn}),t%2==0&&[i+24,i+27,i+31].forEach(r=>le.str(r,s,2.7,.04,{lp:1700})),(t==4||t==6)&&td.forEach(([r,a])=>le.str(74+(t==6?1:0),s+r*.176*.5,.16,.05,{lp:2600,vib:0})),n.t+=8*.176},dread(n){let e=n.t,t=n.i%4;[[26,38,45,53],[25,37,44,52],[29,41,44,53],[24,36,43,51]][t].forEach(i=>le.str(i,e,6.6,.07,{lp:700})),le.tone({t:e+1.5,n:[86,85,84,87][t],g:.022,d:4,a:1.4,bus:Vn,wet:1,vib:14}),le.noise({t:e+3,d:2.8,f0:70,f1:44,type:"lowpass",g:.35,a:.5,bus:Vn,wet:.5}),n.t+=5.6},hymn(n){let e=n.t,t=n.i%8;[[43,55,62,67,71],[40,55,59,64,71],[36,55,60,64,72],[38,54,57,62,69],[43,50,59,67,74],[39,55,58,63,75],[36,55,60,67,72],[38,54,60,66,69]][t].forEach((r,a)=>le.str(r,e,5.4,a==4?.09:.045,{lp:a==4?2800:1100,vib:14}));let s=[[79,2.2],[78,3.4]];t%2&&s.forEach(([r,a])=>le.str(r-(t>4?2:0),e+a,1.6,.05,{lp:2600})),n.t+=4.7},dawn(n){let e=n.t,t=n.i%4;[[43,50,59,66,74],[40,52,59,67,71],[36,48,60,64,74],[38,50,57,66,69]][t].forEach((s,r)=>le.str(s,e+r*.12,6.6,.05,{lp:1500+r*300}));let i=[74,74,79,78,81,83,81,79];n.i%2==0?td.forEach(([s],r)=>le.piano(i[r],e+s*.34,.13,3)):[62,67,71,74].forEach((s,r)=>le.piano(s,e+r*.8,.06,2.4)),n.t+=5.8}}});var Ge,ai,Sb,Vi,Bm,Il,Ke,Za=fi(()=>{Ge=(n,e=document)=>e.querySelector(n),ai=(n,e,t,i)=>{let s=document.createElement(n);return e&&(s.className=e),t!=null&&(s.innerHTML=t),i&&i.append(s),s},Sb=n=>String(n).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Vi=["Elias","Nora"],Bm={0:"ELIAS",1:"NORA",o:"SUBAY",s:"ATE\u015E\xC7\u0130 TOMAS",c:"K\xDC\xC7\xDCK MIRA",l:"BAYAN HOLLIS",g:"BAY WREN",r:"CARPATHIA",n:""},Il=class{constructor(e){this.e=ai("div","hud h"+e,'<div class="obj"></div><div class="mk"><i></i><b></b></div><div class="prompt"></div><div class="bars"><div class="bar cold"><i></i></div></div><div class="mini"></div><div class="flash"></div><div class="tag"></div>',Ge("#huds"));for(let t of["obj","prompt","mini","flash","tag","mk"])this[t]=Ge("."+t,this.e);this.cold=Ge(".cold",this.e)}setObj(e){this._o!==e&&(this._o=e,this.obj.innerHTML=e?`<span>${e}</span>`:"",this.obj.classList.remove("in"),this.obj.offsetWidth,this.obj.classList.add("in"))}setPrompt(e,t=0){let i=e+(t*100|0);this._p!==i&&(this._p=i,this.prompt.innerHTML=e?`${e}${t>0?`<em style="--p:${t*100}%"></em>`:""}`:"",this.prompt.classList.toggle("on",!!e))}},Ke={huds:[],init(){Ge("#huds").innerHTML="",Ke.huds=[new Il(0),new Il(1)]},layout(n){Ke._l!==n&&(Ke._l=n,document.body.dataset.lay=n)},say(n,e){let t=Ge("#sub");if(!e){t.classList.remove("on");return}t.innerHTML=`${Bm[n]?`<b class="w${n}">${Bm[n]}</b>`:""}<span>${e}</span>`,t.classList.toggle("narr",n==="n"),t.classList.add("on")},title(n,e){let t=Ge("#title");t.innerHTML=`<small>${e||""}</small><h2>${n}</h2><hr>`,t.classList.remove("go"),t.offsetWidth,t.classList.add("go")},fade(n,e=1,t="#000"){let i=Ge("#fade");i.style.background=t,i.style.transition=`opacity ${e}s`,i.style.opacity=n},bars(n){document.body.classList.toggle("cine",!!n)},toast(n){let e=ai("div","",Sb(n),Ge("#toast"));setTimeout(()=>e.remove(),4200)},clock(n){Ge("#clock").textContent=n||""},screen(n){document.querySelectorAll(".scr").forEach(e=>e.classList.toggle("on",e.id===n)),document.body.classList.toggle("menu",!!n)}}});var Pn,zm,Mb,cs,ls,ja,Gm,us,Vm,Ll,id,kl=fi(()=>{Za();Ja();Pn={A:".-",C:"-.-.",D:"-..",E:".",G:"--.",L:".-..",M:"--",N:"-.",O:"---",Q:"--.-",S:"...",Y:"-.--",U:"..-",T:"-",R:".-."},zm=(n,e=0)=>[...n].map((t,i)=>i<e?t=="."?"\u2022":"\u25AC":`<s>${t=="."?"\u2022":"\u25AC"}</s>`).join(" "),Mb=n=>[...n].map(e=>e=="."?"\u2022":"\u25AC").join(" "),cs=(n,e,t=!0)=>{if(n.ctl!=="local")return null;let i=Ke.huds[n.role].mini;return i.className="mini on"+(t?" low":""),i.innerHTML=e,i},ls=n=>{if(n.ctl==="local"){let e=Ke.huds[n.role].mini;e.className="mini",e.innerHTML=""}},ja=(n,e)=>n.mode==="split"&&e.role?"Enter":"E",Gm=(n,e)=>n.mode==="split"&&e.role?"Backspace":"Q",us=(n,e)=>n.mode==="split"&&e.role?["\u25C0","\u25BC","\u25B6","\u25B2"]:["A","S","D","W"],Vm=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ll=class{constructor(e){this.on=e,this.t=0,this.down=!1}upd(e,t){let i=!!t.held;i&&!this.down&&(this.down=!0,this.t=0,this.on("dn")),this.down&&(this.t+=e),!i&&this.down&&(this.down=!1,this.on("up",this.t<.24?".":"-"))}},id={send(n,e,t){let i=t.i||0,s=0,r=0,a=cs(e,`<h4></h4><div class="mors"></div><p>K\u0131sa bas <b>\u2022</b> &nbsp; uzun bas <b>\u25AC</b> &nbsp; (<kbd>${ja(n,e)}</kbd>)</p>`),o=t.word,c=p=>{!a||i>=o.length||(a.children[0].innerHTML=`${t.title||"Fenerle g\xF6nder"}: <b>${o[i]}</b>`,a.children[1].innerHTML=zm(Pn[o[i]],s)+(p?" \u2715":""))};c();let l=1.2,u=0,h=p=>{n.act("lamp",e.role,p),t.snd&&(p?le.morseOn():le.morseOff())},f=new Ll((p,m)=>{if(p==="dn"){h(1);return}h(0),!(r>0||i>=o.length)&&(Pn[o[i]][s]===m?(s++,c(),s>=Pn[o[i]].length&&(le.play("ok"),n.act("sent",e.role,i),r=99,a&&(a.children[2].innerHTML=t.solo?"":"Kar\u015F\u0131daki okuyor\u2026"))):(s=0,le.play("bad"),c(!0)))});return{name:"send",data:t,lock:!0,anim:t.anim||"lamp",update(p,m){if(n.W.sig>i&&(i=n.W.sig,s=0,r=.3,t.i=i,c(),a&&i<o.length&&(a.children[2].innerHTML=`K\u0131sa bas <b>\u2022</b> &nbsp; uzun bas <b>\u25AC</b> &nbsp; (<kbd>${ja(n,e)}</kbd>)`)),r<90&&(r-=p),e.ctl==="ai"){if(i>=o.length||r>0)return;if(l-=p,l<0){let _=Pn[o[i]];u%2===0?(h(1),l=_[u/2]=="."?.17:.52):(h(0),l=.26),u++,u>=_.length*2&&(u=0,n.act("sent",e.role,i),r=99,l=1)}}else f.upd(p,m)},end(){h(0),le.morseOff(),ls(e),e.mini===this&&(e.mini=null)}}},recv(n,e,t){let i=t.word,s=t.opts||["E","G","L","N","S","O"],r=0,a=0,o=-1,c=cs(e,`<h4>I\u015F\u0131\u011F\u0131 oku</h4><div class="lampdot"></div><div class="mors" style="color:var(--ink);font-size:30px"></div><div class="lt">${s.map(h=>`<span><b>${h}</b>${Mb(Pn[h])}</span>`).join("")}</div><p><kbd>${us(n,e)[0]}</kbd><kbd>${us(n,e)[2]}</kbd> se\xE7 &nbsp; <kbd>${ja(n,e)}</kbd> onayla</p>`),l=c?[...c.querySelectorAll(".lt span")]:[],u=()=>l.forEach((h,f)=>h.classList.toggle("on",f===r));return u(),{name:"recv",data:t,lock:!0,update(h,f){let p=n.W.sig||0;if(c&&(c.children[1].classList.toggle("on",!!n.W.lamp),c.children[2].textContent=[...i].map((m,_)=>_<p?m:"\xB7").join(" ")),e.ctl==="ai"){n.W.sent>p-1&&n.W.sent===p&&(a+=h,a>1&&(a=0,n.act("got",e.role,i[p])));return}f.left&&(r=(r+s.length-1)%s.length,u(),le.play("tick")),f.right&&(r=(r+1)%s.length,u(),le.play("tick")),f.act&&(s[r]===i[p]&&n.W.sent===p?(le.play("ok"),n.act("got",e.role,s[r])):le.play("bad"))},end(){ls(e),e.mini===this&&(e.mini=null)}}},dance(n,e,t){let i=["left","down","right","up"],s=us(n,e),r=7+e.role*13,a=()=>(r=r*16807%2147483647)/2147483647,o=[];for(let m=6;m<t.beats;m++)(m%3===0||m>27&&m%3===2&&a()<.45||m>60&&m%6===4)&&o.push({b:m,k:a()*4|0});let c=cs(e,'<h4>Vals</h4><div class="lane"><u></u></div><p></p>'),l=c?.querySelector(".lane"),u=0,h=0,f=0;o.forEach(m=>{l&&(m.e=ai("i","",s[m.k],l))});let p=430;return{name:"dance",next(){let m=this.t||0,_=o.find(v=>!v.d&&v.b-m<.3);return _&&{k:_.k,dt:_.b-m}},data:t,lock:!0,update(m,_){let v=this.t=!n.manual&&le.score?.name==="waltz"&&le.ctx?le.beatPos():this.f=(this.f||0)+m*1.6;for(let g of o)g.e&&(g.e.style.left=60+(g.b-v)*88+"px"),!g.d&&v>g.b+.42&&(g.d=1,f++,h=0,g.e?.classList.add("miss"),e.ctl==="ai"&&u++);if(e.ctl==="local"){for(let g=0;g<4;g++)if(_[i[g]]){let x=o.find(w=>!w.d&&Math.abs(w.b-v)<.42);x&&(x.d=1,f++,x.k===g?(u++,h++,x.e?.classList.add("hit"),le.play("tick",{v:2})):(h=0,x.e?.classList.add("miss")))}}c&&(c.children[2].textContent=h>2?`Uyum i\xE7inde: ${h}`:"Halka gelince tu\u015Fa bas"),e.an=h,v>=t.beats+1&&!this.o&&(this.o=1,n.act("dance",e.role,u/o.length))},end(){ls(e),e.mini===this&&(e.mini=null)}}},gauge(n,e,t){let i=.5,s=0,r=Math.random()*9,a=0,o=cs(e,`<h4>${t.title||"G\xFCc\xFC dengede tut"}</h4><div class="gau"><i></i></div><p><kbd>${us(n,e)[0]}</kbd><kbd>${us(n,e)[2]}</kbd> ibreyi ye\u015Filde tut</p>`);return{name:"gauge",data:t,lock:!0,anim:"crank",update(c,l){r+=c;let u=1+(n.W.msg||0)*.4,h=(Math.sin(r*.9)*.42+Math.sin(r*2.3+1)*.32+(Math.sin(r*.37)>.86?1.3:0))*u,f=e.ctl==="ai"?Vm((.5-i)*7-s*2,-1,1)*1.6:Math.abs(l.mx)>.1?l.mx*1.75:0;s+=(h+f-s*1.8)*c*1.15,i+=s*c*.62,i<0&&(i=0,s=.1),i>1&&(i=1,s=-.1),o&&(o.querySelector(".gau i").style.left=i*100+"%"),a+=c,a>.1&&(a=0,n.act("power",e.role,+i.toFixed(2)))},end(){ls(e),e.mini===this&&(e.mini=null)}}},key(n,e,t){let i=0,s=0,r=0,a=1,o=0,c=t.word,l=cs(e,'<h4></h4><div class="mors"></div><div class="pg"><i></i></div><p></p>'),u=v=>{l&&(l.children[0].innerHTML=`G\xF6nderiliyor: <b>${[...c].map((g,x)=>x===i?`<u>${g}</u>`:g).join("")}</b>`,l.children[1].innerHTML=i<c.length?zm(Pn[c[i]],s)+(v?" \u2715":""):"",l.querySelector(".pg i").style.width=100*(i/c.length)+"%")};u();let h=()=>{let v=n.W.power??.5;return v>.3&&v<.7},f=v=>{n.act("lamp",e.role,v),v?le.morseOn():le.morseOff()},p=()=>{s++,s>=Pn[c[i]].length&&(i++,s=0,le.play("tick"),i>=c.length&&!_.o&&(_.o=1,n.act("keyed",e.role,1))),u()},m=new Ll((v,g)=>{if(v==="dn"){f(1);return}if(f(0),!(i>=c.length)){if(!h()){le.play("spark",{v:.4});return}Pn[c[i]][s]===g?p():(s=0,n.act("miss",e.role),le.play("bad"),u(!0))}}),_={name:"key",i:()=>i,data:t,lock:!0,anim:"key",update(v,g){if(l&&(l.children[3].innerHTML=h()?`K\u0131sa <b>\u2022</b> uzun <b>\u25AC</b> (<kbd>${ja(n,e)}</kbd>)`:'<b style="color:#ff8a5c">Sinyal zay\u0131f! G\xFC\xE7 ye\u015File d\xF6nene kadar bekle.</b>'),e.ctl==="ai"){if(i>=c.length)return;if(a-=v,a<0){let x=Pn[c[i]];if(o%2===0){if(!h()){a=.3;return}f(1),a=x[s]=="."?.13:.36}else f(0),a=.17,p();o++}}else m.upd(v,g);e.char.tap=n.W.lamp?1:0},end(){le.morseOff(),ls(e),e.mini===this&&(e.mini=null)}};return _},panel(n,e,t){let i=0,s=cs(e,`<h4>Acil devre panosu</h4><div class="sw">${t.sym.map(o=>`<span>${o}<small></small></span>`).join("")}</div><p><kbd>${us(n,e)[0]}</kbd><kbd>${us(n,e)[2]}</kbd> ile se\xE7, <kbd>${ja(n,e)}</kbd> ile \xE7evir. Do\u011Fru dizilimi \xFCst kattaki \u015Femadan \xF6\u011Fren.</p><p><kbd>${Gm(n,e)}</kbd> Panodan \xE7\u0131k</p>`,!1),r=s?[...s.querySelectorAll(".sw span")]:[],a=0;return{name:"panel",data:t,lock:!0,exit:!0,update(o,c){if(e.ctl==="local"&&c.back)return this.end();let l=n.W.sw||0;if(r.forEach((u,h)=>{u.classList.toggle("sel",h===i),u.classList.toggle("up",!!(l>>h&1)),u.lastChild.textContent=l>>h&1?"a\xE7\u0131k":"kapal\u0131"}),e.ctl==="ai"){if(a+=o,a>.9&&n.W.seen){a=0;let u=l^n.W.goal;if(u){for(let h=0;h<6;h++)if(u>>h&1){n.act("sw",e.role,h);break}}}return}c.left&&(i=(i+5)%6),c.right&&(i=(i+1)%6),(c.up||c.down)&&(i=(i+3)%6),c.act&&(le.play("switch"),n.act("sw",e.role,i))},end(){ls(e),e.mini===this&&(e.mini=null)}}},schema(n,e,t){let i=cs(e,`<h4>Gemi elektrik \u015Femas\u0131</h4><div class="sw">${t.sym.map(r=>`<span>${r}<small></small></span>`).join("")}</div><p>Bunu yaln\u0131z sen g\xF6r\xFCyorsun. Partnerine anlat!</p><p><kbd>${Gm(n,e)}</kbd> \u015Eemadan \xE7\u0131k</p>`,!1),s=0;return{name:"schema",data:t,lock:!0,exit:!0,update(r,a){let o=n.W.goal||0;i&&[...i.querySelectorAll(".sw span")].forEach((c,l)=>{c.classList.toggle("up",!!(o>>l&1)),c.lastChild.textContent=o>>l&1?"a\xE7\u0131k":"kapal\u0131"}),s+=r,this.w=n.W.seen?0:(this.w||0)+r,this.w>.5&&(this.w=0,n.act("seen",e.role)),e.ctl==="local"&&(a.back||s>.4&&a.act)&&this.end()},end(){ls(e),e.mini===this&&(e.mini=null)}}},row(n,e,t){let i=0,s=0,r=0,a=9,o=us(n,e),c=cs(e,`<h4>K\xFCrek \xE7ek</h4><div class="mors" style="font-size:30px;color:var(--ink)"></div><div class="pg"><i></i></div><p>S\u0131rayla <kbd>${o[0]}</kbd><kbd>${o[2]}</kbd> bas, ritmi koru</p>`);return{name:"row",data:t,lock:!0,anim:"row",update(l,u){a+=l;let h=e.ctl==="ai"?a>1.05?r?"right":"left":null:u.left?"left":u.right?"right":null;if(h)if(h==="right"==!!r&&a>.45){let f=a>.65&&a<1.6?1:.55;r^=1,a=0,n.act("row",e.role,f),e.char.pull=1,le.play("splash",{v:.25})}else e.ctl!=="ai"&&(a=Math.max(a,0));e.char.ph+=l*2.9,c&&(c.children[1].textContent=r?"\xB7  \u25B6":"\u25C0  \xB7",c.querySelector(".pg i").style.width=Vm(n.W.rowp||0)*100+"%")},end(){ls(e),e.mini===this&&(e.mini=null)}}}}});function Xm(n){let e=[...navigator.getGamepads?.()||[]].filter(Boolean)[n],t=o=>ui(o)<.16?0:o,i=Tb[n];if(!e)return null;let s=o=>!!e.buttons[o]?.pressed,r={mx:t(e.axes[0]||0),my:t(e.axes[1]||0),lx:t(e.axes[2]||0),ly:t(e.axes[3]||0),run:s(1)||e.buttons[7]?.value>.4,held:s(0)};for(let[o,c]of[["act",0],["back",1],["skip",2],["up",12],["down",13],["left",14],["right",15],["pause",9],["swap",3]])r[o]=s(c)&&!i[o],i[o]=s(c);let a=(o,c)=>{r[o]=r[o]||c&&!i["s"+o],i["s"+o]=c};return a("left",r.mx<-.6),a("right",r.mx>.6),a("up",r.my<-.6),a("down",r.my>.6),r}function qm(n){let e=n?["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter","ShiftRight","Comma","Period"]:["KeyW","KeyS","KeyA","KeyD","KeyE","ShiftLeft","KeyZ","KeyX"];return{mx:(Wn[e[3]]||0)-(Wn[e[2]]||0),my:(Wn[e[1]]||0)-(Wn[e[0]]||0),up:!!cn[e[0]],down:!!cn[e[1]],left:!!cn[e[2]],right:!!cn[e[3]],act:!!cn[e[4]]||n&&!!cn.NumpadEnter,held:!!Wn[e[4]]||n&&!!Wn.NumpadEnter,run:!!Wn[e[5]],lx:((Wn[e[7]]||0)-(Wn[e[6]]||0))*.8,ly:0,skip:!!cn.Space,back:!!cn[n?"Backspace":"KeyQ"]}}var rn,wn,Hi,Hn,on,ui,wb,oi,hs,ci,li,sd,Dl,Nl,Hm,Wm,gn,Wn,cn,ds,Tb,Ul,Or,Fl,Ol,d,Eb,Bl=fi(()=>{ss();Vs();Vs();Ya();Ja();Za();kl();rn=L,{sin:wn,cos:Hi,min:Hn,max:on,abs:ui,PI:wb,hypot:oi}=Math,hs=(n,e=0,t=1)=>Hn(t,on(e,n)),ci=new rn,li=new rn,sd=new rn,Dl=new jt,Nl=new jt,Hm=new rn(0,1,0),Wm=[{msaa:0,ao:0,dof:0,px:.8,rf:.4,crowd:.4},{msaa:2,ao:1,dof:0,px:1,rf:.5,crowd:.7},{msaa:4,ao:1,dof:1,px:1,rf:.75,crowd:1},{msaa:4,ao:1,dof:1,px:1.5,rf:1,crowd:1}],gn={get(n,e){try{return JSON.parse(localStorage.getItem("sonsinyal."+n))??e}catch{return e}},set(n,e){try{localStorage.setItem("sonsinyal."+n,JSON.stringify(e))}catch{}}},Wn={},cn={},ds={x:0,y:0};addEventListener("keydown",n=>{n.target.tagName!=="INPUT"&&(n.repeat||(Wn[n.code]=1,cn[n.code]=1),["Tab","Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Enter"].includes(n.code)&&!document.body.classList.contains("menu")&&n.preventDefault())});addEventListener("keyup",n=>{Wn[n.code]=0});addEventListener("blur",()=>{for(let n in Wn)Wn[n]=0});addEventListener("mousemove",n=>{document.pointerLockElement&&(ds.x+=n.movementX,ds.y+=n.movementY)});Tb=[{},{}];Ul=(n,e)=>{if(!e)return n;let t={...n};for(let i in e)t[i]=typeof e[i]=="boolean"?n[i]||e[i]:ui(e[i])>ui(n[i]||0)?e[i]:n[i];return t},Or={mx:0,my:0,lx:0,ly:0},Fl=class{constructor(e){this.role=e,this.pos=new rn,this.vy=0,this.yaw=0,this.cy=0,this.cp=-.08,this.cd=2.6,this.cpos=new rn,this.hold=null,this.sp=0,this.depth=0,this.cold=1,this.trail=[],this.stuck=0,this.net=null,this.cam=new Kt(58,1,.06,9e3),this.stepT=0,this.an=0,this.mini=null,this.follow=!0}},Ol=class extends Error{},d={mode:"solo",active:0,host:!0,W:{},pl:[new Fl(0),new Fl(1)],lv:null,tok:0,tasks:[],T:0,paused:!1,dyn:[],npcs:[],props:[],q:Wm[2],opt:{br:1,ms:1},net:null,chars:[],async boot(){let n=Ge("#cv"),e=d.R=new Ir({canvas:n,powerPreference:"high-performance",antialias:!1,stencil:!1});e.autoClear=!1,e.outputColorSpace=Ni,e.info.autoReset=!1,await Ml(),d.scene=new Es,d.root=new It,d.scene.add(d.root),d.sky=Tl(),d.scene.add(d.sky),d.sea=new zs(1),d.scene.add(d.sea.mesh),d.flood=new zs(1,{indoor:!0}),d.scene.add(d.flood.mesh),d.fx=new Sl(2200),d.scene.add(d.fx.mesh),d.scene.userData.noReflect=[d.fx.mesh],d.setQ(gn.get("q",2)),d.opt={...d.opt,...gn.get("opt",{})};for(let s of d.pl)s.char=await Hs.make(s.role?"nora":"elias"),s.char.smile=.2,d.root.add(s.char.root);addEventListener("resize",()=>d.size()),d.size();let t=performance.now(),i=s=>{requestAnimationFrame(i);let r=Hn(.05,(s-t)/1e3);t=s,d.manual||d.frame(r)};requestAnimationFrame(i)},setQ(n){d.q=Wm[n],gn.set("q",n),d.post=new Dr(d.R,d.q),d.sea.o.res=d.q.rf,d.flood.o.res=d.q.rf,d.size()},size(){let n=Hn(devicePixelRatio,2)*d.q.px;d.w=innerWidth*n|0,d.h=innerHeight*n|0,d.R.setPixelRatio(1),d.R.setSize(d.w,d.h,!1)},set(n,e){d.W[n]!==e&&(d.W[n]=e,d.net&&d.host&&((d.diff??={})[n]=e))},cue(n,...e){return d.net&&d.host&&(d.flushW(),d.net.send({t:"c",n,a:e})),d.doCue(n,e)},doCue(n,e){return(Eb[n]||d.lv?.def.fx?.[n])?.(...e)},ckpt(n){d.set("cp",n),d.cue("ck",d.ch,n,d.carry)},act(n,e,t){if(d.net&&!d.host){d.net.send({t:"a",id:n,role:e,v:t});return}d.onAct(n,e,t)},onAct(n,e,t){d.waits?.[n]?.(t,e),d.lv?.def.act?.(n,e,t)},flushW(){d.diff&&(d.net?.send({t:"w",d:d.diff}),d.diff=null)},isAI(n){return d.pl[n].ctl==="ai"},holds(n){return d.pl.filter(e=>e.hold===n).length},holding(n,e){return d.pl[n].hold===e},both(n){return d.pl.every(n)},near(n,e,t=2){let i=d.lv.marks[e]||e;return oi(d.pl[n].pos.x-i[0],d.pl[n].pos.z-i[2])<t&&ui(d.pl[n].pos.y-i[1])<2.4},poll(n){let e=d.tok;return new Promise((t,i)=>d.tasks.push({k:e,f:n,ok:t,no:i}))},wait(n){let e=0;return d.poll(t=>(e+=t)>=n)},until(n){return d.poll(n)},async say(n,e,t){t=t||1.1+e.length*.058,d.skip=!1,d.cue("say",n,e,t);let i=0;await d.poll(s=>(i+=s)>=t||d.skip&&i>.25),d.skip=!1,d.cue("say",null)},async choice(n,e,t){d.cue("choice",n,e,t);let i=null;d.waits={...d.waits,choice:r=>i=r};let s=0;return await d.poll(r=>(s+=r,d.isAI(n)&&s>1.2&&d.mode!=="solo"&&(i??=0),i!=null)),d.cue("choice",null),i},async start(n,e=0){d.tok++,d.tasks.forEach(i=>i.no(new Ol)),d.tasks=[],d.waits={},d.ch=n,gn.set("ch",on(gn.get("ch",0),n)),n>1&&d.carry&&gn.set("carry",d.carry),d.W={},d.diff=null,d.set("cp",e),d.set("carry",d.carry||{}),d.peerReady=!1,n>1&&!e&&d.cue("ck",n,0,d.carry,1),d.net&&d.host&&d.net.send({t:"load",ch:n,cp:e,W:d.W,carry:d.carry});let t=d.tok;if(await d.load(n),t===d.tok&&!(d.net&&(d.set("go",0),await d.until(()=>d.peerReady||!d.net).catch(()=>{}),t!==d.tok)))try{await d.lv.def.script(d,e)}catch(i){if(!(i instanceof Ol))throw i}},async load(n){Ke.screen(null),Ke.fade(1,.01),Ke.say(null),Ke.bars(0),d.cine=null,d.choosing=null,d.choiceKeys=null,d.spk=null,Ge("#choice").classList.remove("on"),d.objs=["",""],d.marks=[null,null],d.loading=!0;let e=d.CH[n],t=await Gs(e.pack);d.clear(),d.lv={...t,def:e,boxes:t.boxes.slice(),t:0,dynB:{}},d.root.add(t.group),t.group.traverse(i=>i.visible=!0);for(let i in t.sets)t.sets[i].position.set(0,0,0),t.sets[i].rotation.set(0,0,0);d.root.position.set(0,0,0),d.root.rotation.set(0,0,0),d.root.updateMatrixWorld(!0),Ae.uLayer.value.set(...e.layer||[1,.3,1],1),Ae.uAmb.value.set(...e.amb),Ae.uAmbUp.value.set(...e.ambUp||e.amb),Ae.uFog.value.set(...e.fog),Ae.uPow.value.set(1,1,1,1),Ae.uKeyC.value.set(0,0,0),Ae.uWet.value=-999,Ae.uWaterCaus.value=0,Ae.uEnvI.value=e.envI??1,d.expo=e.expo||1,d.sky.visible=d.sea.mesh.visible=!!e.sea,d.sky.u.uDawn.value=0,d.sea.u.uDawn.value=0,d.sea.u.uWake.value.set(0,0,0,0),d.sea.mesh.position.y=0,d.flood.mesh.visible=!1,d.flood.u.uChaos.value=0,d.shk=0,d.tilt=[0,0,0],d.pow=1;for(let i of d.pl){i.hold=null,i.mini&&i.mini.end(),i.mini=null,i.anim=null,i.sp=0,i.vy=0,i.trail=[],i.follow=!0,i.cold=1,i.lock=!1,i.scale=1,i.auto=null,i.ikf=null,i.nophys=!1,i.fixY=null,i.hidden=!1,i.slow=1,i.soak=0,i.dist=0,i.lookAt=null,i.animHold=!1,i.depth=0,i.autoRun=!1;let s=i.char;s.ik={},s.belt&&(s.belt.removeFromParent(),s.belt=null),s.smile=.2,s.shiver=0,s.look=null,s.lead=i.role===0,s.root.visible=!0,s.u.uSoak.value=0,s.u.uPale.value=0,s.eyesClosed=0}le.stopLoops();for(let i in e.loops||{})le.loop(i,e.loops[i]);await e.setup?.(d,d.lv),e.env&&wl(d.R,d.scene,t,new rn(...e.env)),d.loading=!1,d.net&&!d.host&&d.net.send({t:"rdy"})},clear(){d.lv&&d.root.remove(d.lv.group);for(let n of d.props)n.removeFromParent();d.props=[];for(let n of d.npcs)n.char.root.removeFromParent();d.npcs=[],d.dyn=[],d.speak={};for(let n of Ke.huds)n.mini.classList.remove("on"),n.mini.innerHTML="",n.setObj("");Ke.clock("")},prop(n,e=!0){return(e?d.root:d.scene).add(n),d.props.push(n),n},async npc(n,e,t,i=0,s={}){let r=await Hs.make(e,s);r.root.position.set(...t),r.root.rotation.y=i,d.root.add(r.root);let a={name:n,char:r,pos:new rn(...t),yaw:i,anim:s.anim||"idle",path:null,speed:0,...s};return d.npcs.push(a),s.speak&&(d.speak[s.speak]=a),a},floor(n,e,t){let i=-99;for(let s of d.lv.boxes)n>s[0]&&n<s[3]&&t>s[2]&&t<s[5]&&s[4]<=e+.46&&s[4]>i&&(i=s[4]);for(let s of d.lv.ramps)if(n>=s[0]&&n<=s[2]&&t>=s[1]&&t<=s[3]){let r=s[6]?(-t- -s[3])/(s[3]-s[1]):(n-s[0])/(s[2]-s[0]),a=s[4]+(s[5]-s[4])*r;a<=e+.55&&a>i&&(i=a)}return i},push(n,e,t,i){let s=[];for(let r of[d.lv.boxes,Object.values(d.lv.dynB)])for(let a of r)a&&a[4]>t+.44&&a[1]<i&&n.x>a[0]-e&&n.x<a[3]+e&&n.z>a[2]-e&&n.z<a[5]+e&&s.push(a);for(let r of s){let a=hs(n.x,r[0],r[3]),o=hs(n.z,r[2],r[5]),c=n.x-a,l=n.z-o,u=oi(c,l);if(u>1e-5)u<e&&(n.x=a+c/u*e,n.z=o+l/u*e);else{let h=[n.x-r[0],r[3]-n.x,n.z-r[2],r[5]-n.z],f=Hn(...h);f===h[0]?n.x=r[0]-e:f===h[1]?n.x=r[3]+e:f===h[2]?n.z=r[2]-e:n.z=r[5]+e}}},ray(n,e,t){let i=t;for(let s of[d.lv.boxes,Object.values(d.lv.dynB)])for(let r of s){if(!r)continue;let a=0,o=i;for(let c=0;c<3;c++){let l=n.getComponent(c),u=e.getComponent(c),h=r[c]-.1,f=r[c+3]+.1;if(ui(u)<1e-6){if(l<h||l>f){a=1e9;break}}else{let p=(h-l)/u,m=(f-l)/u;p>m&&([p,m]=[m,p]),a=on(a,p),o=Hn(o,m)}}a<=o&&a<i&&a>0&&(i=a)}return i},waterAt(n){return!d.flood.mesh.visible&&!d.lv.def.sea?-99:(d.flood.mesh.visible?d.flood.mesh:d.sea.mesh).position.y-d.root.localToWorld(sd.copy(n)).y},inter(n){let e=d.lv.def.inter;if(!e)return null;let t=null,i=1e9;for(let s of e){if(s.who!=null&&s.who!==n.role)continue;let r=typeof s.p=="function"?s.p():d.lv.marks[s.p]||s.p;if(!r)continue;let a=oi(n.pos.x-r[0],n.pos.z-r[2]);a>(s.r||1.5)||ui(n.pos.y+1-r[1])>(s.h||1.9)||a>i||s.on&&!s.on(d,n)||s.t==="hold"&&!s.multi&&d.pl[1-n.role].hold===s.id||(t=s,i=a)}return t},update(n){let e=d.lv.def,t=!!d.cine||d.loading;for(let i of d.pl){let s=i.char,r=i.inp||Or;if((t||i.lock||d.choosing===i.role)&&(r=Or),i.I=r,s.anim="idle",s.tap=0,i.ctl==="net"){let c=i.net;if(c){let l=1-Math.exp(-12*n);i.pos.distanceTo(c.p)>4?i.pos.copy(c.p):i.pos.lerp(c.p,l),i.yaw+=Ws(i.yaw,c.y)*l,i.sp=it(i.sp,c.s,12,n),i.hold=c.h,i.an=c.an,i.cy=c.cy}}else{let c=!!i.mini;i.mini&&e.minis!==0&&i.mini.update(n,d.choosing===i.role?Or:i.inp||Or);let l=!i.mini&&!t&&!i.lock?d.inter(i):null;i.it=l;let u=i.ctl==="local";if(i.hold){let h=e.inter?.find(p=>p.id===i.hold);(!(h&&(!h.on||h.on(d,i)))||u&&!r.held&&!(d.mode==="solo"&&d.active!==i.role)||t)&&(i.hold=null)}if(u&&l&&r.act&&!c&&(l.t==="hold"?i.hold=l.id:d.act(l.id,i.role),l.t!=="hold"&&l.anim&&(i.anim=l.anim,i.animT=.8)),i.hold){let h=e.inter.find(_=>_.id===i.hold),f=typeof h.p=="function"?h.p():d.lv.marks[h.p]||h.p,p=h.st||[f[0],f[2]];i.pos.x=it(i.pos.x,p[0],10,n),i.pos.z=it(i.pos.z,p[1],10,n);let m=h.face||[f[0]-i.pos.x,f[2]-i.pos.z];oi(...m)>.05&&(i.yaw+=Ws(i.yaw,Math.atan2(-m[0],-m[1]))*(1-Math.exp(-10*n))),i.sp=0}else if(!i.mini?.lock){let h=0,f=0,p=r.run;if(i.ctl==="ai")[h,f,p]=t||i.lock?[0,0,0]:d.ai(i,n);else{let b=oi(r.mx,r.my);if(b>.05){let I=Hn(1,b)/b,R=i.cy;h=(r.mx*Hi(R)+r.my*wn(R))*I,f=(-r.mx*wn(R)+r.my*Hi(R))*I}}let m=i.depth,_=(e.speed||1)*(m>1.2?1.35:m>.35?(p?2.1:1.25)-m*.3:p?4.3:1.75)*(i.slow||1),v=oi(h,f),g=v*_;i.vx=it(i.vx||0,h*_,g?9:12,n),i.vz=it(i.vz||0,f*_,g?9:12,n);let x=i.vx,w=i.vz;if(e.slide){let b=e.slide(d,i);x+=b[0],w+=b[1]}if(i.pos.x+=x*n,i.pos.z+=w*n,v>.08){let b=Math.atan2(-h,-f);i.yaw+=Ws(i.yaw,b)*(1-Math.exp(-11*n))}i.sp=oi(i.vx,i.vz);let T=d.pl[1-i.role],A=i.pos.x-T.pos.x,S=i.pos.z-T.pos.z,y=oi(A,S);y<.5&&y>.001&&ui(i.pos.y-T.pos.y)<1&&!d.cine&&!e.nopush&&(i.pos.x+=A/y*(.5-y)*.5,i.pos.z+=S/y*(.5-y)*.5)}if(!e.nophys&&!i.nophys){d.push(i.pos,.3,i.pos.y,i.pos.y+1.55);let h=d.floor(i.pos.x,i.pos.y,i.pos.z);i.vy-=14*n;let f=i.pos.y+i.vy*n;(f<=h||i.vy<=0&&i.pos.y-h<.32&&i.pos.y>=h-.6)&&(f=it(i.pos.y,h,22,n),ui(f-h)<.004&&(f=h),i.vy=0),i.pos.y=on(f,-60)}if(u){let h=d.opt.ms;i.role===d.mouseRole&&(i.cy-=ds.x*.0022*h,i.cp-=ds.y*.0019*h),i.cy-=(r.lx||0)*2.6*n*h,i.cp-=(r.ly||0)*1.7*n*h,i.role!==d.mouseRole&&!r.lx&&i.sp>.4&&!i.hold&&(i.cy+=Ws(i.cy,i.yaw)*(1-Math.exp(-1.1*n))*on(0,1-ui(Ws(i.cy,i.yaw))/3)),i.cp=hs(i.cp,-1,.75)}if(i.ctl==="local"&&!t){let h=i.trail[i.trail.length-1];(!h||h.distanceTo(i.pos)>.45)&&(i.trail.push(i.pos.clone()),i.trail.length>240&&i.trail.shift())}}i.depth=d.waterAt(i.pos),e.fixY&&i.fixY!=null&&(i.pos.y=i.fixY);let a=i.hold&&e.inter?.find(c=>c.id===i.hold);i.animT=on(0,(i.animT||0)-n),s.speed=i.sp;let o=i.sp>2.6?2.35:3.75;if(s.ph+=n*i.sp*o/s.S,s.ik={},i.depth>1.22*s.S&&!i.anim?(s.anim="swim",i.pos.y+=(i.depth-1.22*s.S)*Hn(1,n*6)*(e.nophys?0:1),i.vy=0):i.depth>.42&&!i.anim&&!a&&(s.anim="wade"),a&&(s.anim=a.anim||"crank",s.anim==="crank"&&(s.ph+=n*5),a.ik)){let c=a.ik(d,s.ph,i);c&&(s.ik.R=d.root.localToWorld(new rn(...c[0])),s.ik.L=d.root.localToWorld(new rn(...c[1])))}if(i.ikf&&i.ikf(s),i.anim&&(i.animT>0||i.animHold)?s.anim=i.anim:i.animHold||(i.anim=i.animT>0?i.anim:null),i.mini?.anim&&(s.anim=i.mini.anim),s.anim==="wade"&&i.sp>.4&&Math.random()<n*2.2){let c=d.root.localToWorld(ci.copy(i.pos));d.flood.ripple(c.x,c.z,.6)}if(i.stepT+=i.sp*n,i.stepT>(i.sp>2.6?1.15:.78)&&i.sp>.3){i.stepT=0;let c=i.pos.distanceTo(d.pl[d.active].pos);c<14&&le.play("step",{v:hs(1-c/14)*(i.sp>2.6?1:.6),m:e.mat,wet:i.depth>.03}),i.depth>.03&&d.splash(i.pos,3,.5)}if(Dl.setFromAxisAngle(Hm,i.yaw),d.root.getWorldQuaternion(Nl),s.root.quaternion.copy(Nl.invert().multiply(Dl)),s.root.position.copy(i.pos),!s.lookO){let c=d.pl[1-i.role].char,l=c.root.position.distanceTo(i.pos);s.look=i.lookAt||(l<4.5&&!d.spk&&!(i.sp>2)?c.world("head",s._l??=new rn):d.spk&&d.spk!==s?d.spk.world("head",s._l??=new rn):null)}if(s.u.uSoak.value=it(s.u.uSoak.value,i.soak||(i.depth>.9?.8:s.u.uSoak.value*.999),.8,n),e.breath!==!1&&e.cold&&Math.random()<n*.35){s.world("head",ci);let c=li.set(-wn(i.yaw),0,-Hi(i.yaw));ci.addScaledVector(c,.13),ci.y+=.05;for(let l=0;l<4;l++)d.fx.emit(ci,li.clone().multiplyScalar(.35+l*.05).add(sd.set(0,.08,0)),1.5+l*.2,[.9,.95,1],.13,.035,.24,.03,1.4)}}for(let i of d.npcs){let s=i.char;if(i.path&&i.path.length){let r=i.path[0],a=r[0]-i.pos.x,o=r[2]-i.pos.z,c=oi(a,o),l=i.vel||1.3;c<.25?(i.path.shift(),i.path.length||(i.path=null,i.arrive?.(i))):(i.pos.x+=a/c*l*n,i.pos.z+=o/c*l*n,i.pos.y+=(r[1]-i.pos.y)*Hn(1,l*n/c),i.yaw+=Ws(i.yaw,Math.atan2(-a,-o))*(1-Math.exp(-7*n))),i.speed=it(i.speed,l,6,n)}else i.speed=it(i.speed,0,8,n);s.speed=i.speed,s.ph+=n*i.speed*(i.speed>2.6?2.35:3.75)/(s.S*(s.root.scale.x||1)),s.anim=i.speed>.15&&i.anim!=="swim"&&i.anim!=="wade"?i.anim==="scared"?"scared":"idle":i.anim,i.free||(Dl.setFromAxisAngle(Hm,i.yaw),d.root.getWorldQuaternion(Nl),s.root.quaternion.copy(Nl.invert().multiply(Dl)),s.root.position.copy(i.pos)),i.upd?.(i,n)}},ai(n,e){let t=d.pl[1-n.role],i=n.pos.distanceTo(t.pos);if(n.auto?.length){let u=n.auto[0],h=u[0]-n.pos.x,f=u[2]-n.pos.z,p=oi(h,f);return p<.4?(n.auto.shift(),[0,0,0]):[h/p,f/p,!!n.autoRun]}if(!n.follow||d.lv.def.nofollow)return[0,0,0];let s=t.trail,r=null;if(i>1.9||n._mv){n._mv=i>1.45;let u=-1,h=1e9;for(let f=0;f<s.length;f++){let p=s[f].distanceTo(n.pos);p<h&&(h=p,u=f)}u>=0&&h<9?(r=s[Hn(s.length-1,u+2)],u>=s.length-3&&(r=t.pos)):r=t.pos}if(!r)return n.stuck=0,[0,0,0];let a=r.x-n.pos.x,o=r.z-n.pos.z,c=oi(a,o)||1,l=n._lp?n._lp.distanceTo(n.pos)/on(e,.001):9;if((n._lp??=new rn).copy(n.pos),n.stuck=l<.35?n.stuck+e:on(0,n.stuck-e*2),(n.stuck>1.6||i>26)&&s.length){let u=s[on(0,s.length-6)];n.pos.copy(u),n.stuck=0,n.vy=0}return[a/c,o/c,i>4.2||t.sp>3&&i>2.2]},splash(n,e=8,t=1){let i=d.root.localToWorld(ci.copy(n)).clone();i.y=(d.flood.mesh.visible?d.flood.mesh:d.sea.mesh).position.y+.03;for(let s=0;s<e;s++){let r=Math.random()*6.28,a=(.5+Math.random())*t;d.fx.emit(i,li.set(Hi(r)*a*.7,1.6*a,wn(r)*a*.7),.6,[.55,.68,.74],.4,.02,.1*t,-7,.4)}},sparks(n,e=16){let t=d.root.localToWorld(ci.set(...n)).clone();for(let i=0;i<e;i++)d.fx.emit(t,li.set((Math.random()-.5)*4,Math.random()*3.2,(Math.random()-.5)*4),.35+Math.random()*.5,[9,5,1.6],-1,.012,.004,-9,.3)},steam(n,e,t=1,i=.32){let s=d.root.localToWorld(ci.set(...n)).clone();for(let r=0;r<t;r++)d.fx.emit(s,li.set(e[0]+(Math.random()-.5)*.7,e[1]+(Math.random()-.5)*.7,e[2]+(Math.random()-.5)*.7),1.5+Math.random(),[.9,.92,.95],i,.1,1,.5,1.1)},shakeN(){return d.shk>0?d.shk*d.shk:0},camera(n,e){let t=d.lv.def,i=n.cam,s=(n.char.anim==="swim"?.55:n.char.anim==="sit"||n.char.anim==="row"||n.char.anim==="raft"?1.05:1.52)*n.char.S,r=n.dist||t.dist||2.5,a=ci.set(n.pos.x,n.pos.y+s,n.pos.z);n.char.anim==="swim"&&(a.y=n.pos.y+1.35);let o=n.cy,c=n.cp,l=li.set(Hi(o),0,-wn(o)),u=.42,h=d.ray(a,l,u+.1);a.addScaledVector(l,Hn(u,on(0,h-.12)));let f=sd.set(wn(o)*Hi(c),-wn(c),Hi(o)*Hi(c)),p=d.ray(a,f,r);p=on(.35,p-.06),n.cd=p<n.cd?it(n.cd,p,26,e):it(n.cd,p,4,e);let m=a.clone().addScaledVector(f,n.cd);t.ceil&&(m.y=Hn(m.y,typeof t.ceil=="function"?t.ceil(n.pos):t.ceil)),m.y=on(m.y,n.pos.y+.18);let _=d.root.localToWorld(m),v=d.root.localToWorld(a.clone().addScaledVector(f,-4));d.waterY!=null&&(_.y=on(_.y,d.waterY+.14)),n.cpos.copy(_),i.position.copy(_),i.up.set(0,1,0),i.lookAt(v);let g=d.shakeN();if(g){let x=d.T*31;i.rotation.x+=wn(x*1.3)*.022*g,i.rotation.y+=wn(x*1.7+2)*.018*g,i.rotation.z+=wn(x*1.1+4)*.02*g}i.fov=it(i.fov,(n.sp>3?66:59)+(t.fov||0),4,e),n.char.root.visible=n.cd>.55},cineCam(n,e){let t=d.cine;t.t+=e;let i=hs(t.t/t.d);i=t.lin?i:i*i*(3-2*i);let s=(u,h)=>ci.set(...u).lerp(li.set(...h||u),i).clone(),r=t.follow!=null,a=t.p?s(t.p,t.p2):new rn,o=r?d.actor(t.follow)?.world(t.bone||"head")||new rn:t.t0?s(t.t0,t.t2):new rn;if(t.orb){let u=(t.a0||0)+t.t*(t.sp||.2);a.set(t.orb[0]+wn(u)*t.r,t.orb[1]+(t.hgt||1),t.orb[2]+Hi(u)*t.r),o.set(...t.orb),t.w||(d.root.localToWorld(a),d.root.localToWorld(o))}else t.off&&t.follow!=null?a.copy(d.actor(t.follow).world("chest")).add(s(t.off,t.off2)):!t.w&&!t.orb&&d.root.localToWorld(a);!r&&!t.w&&!t.orb&&d.root.localToWorld(o),n.position.copy(a),n.up.set(0,1,0),n.lookAt(o);let c=d.T;n.rotation.x+=wn(c*.7)*.0025,n.rotation.y+=wn(c*.53+1)*.003;let l=d.shakeN();l&&(n.rotation.x+=wn(c*41)*.015*l,n.rotation.z+=wn(c*37+4)*.014*l),n.fov=t.f?t.f+((t.f2||t.f)-t.f)*i:45,t.fd=a.distanceTo(o)},actor(n){return typeof n=="number"?d.pl[n].char:d.speak[n]?.char||d.npcs.find(e=>e.name===n)?.char},lights(n,e){let t=d.lv.def,i=[],s=Ae.uPow.value;for(let u of d.lv.lamps){let h=u.g===2?s.y:u.g===3?s.z:s.x;if(h<.01)continue;let f=d.root.localToWorld(new rn(...u.p));i.push({p:f,c:u.c,w:u.w*h*(t.lampK||1)*(u.g===2&&t.emberK||1),d:u.d,s:u.r||.07,q:f.distanceTo(e)-u.d*0})}for(let u of d.dyn)if(u.w>0){let h=u.world?u.p:d.root.localToWorld(u.p.clone());i.push({p:h,c:u.c,w:u.w,d:u.d,s:u.s||.05,dy:u.nd?0:1,q:h.distanceTo(e)-(u.pri||2)})}i.sort((u,h)=>u.q-h.q);let r=zn,a=i[r]?.q??1e9;for(let u=0;u<r;u++){let h=i[u];Ae.uLDy.value[u]=h?.dy||0;let f=Ae.uLP.value[u],p=Ae.uLC.value[u];if(!h||h.q>70){p.w=0,p.x=p.y=p.z=0,f.set(0,-999,0,0);continue}let m=hs((a-h.q)/on(1,a*.25))*h.w/(4*wb);f.set(h.p.x,h.p.y,h.p.z,h.d),p.set(h.c[0]*m,h.c[1]*m,h.c[2]*m,h.s)}let o=[];for(let u of d.pl)u.char.root.visible&&u.char.capsules(o,!0);let c=d.npcs.filter(u=>u.char.root.visible).sort((u,h)=>u.char.root.position.distanceToSquared(e)-h.char.root.position.distanceToSquared(e));for(let u of c){if(o.length>=Kn)break;u.char.capsules(o,!1)}let l=Hn(Kn,o.length);for(let u=0;u<l;u++){let h=o[u];Ae.uCA.value[u].set(h[0].x,h[0].y,h[0].z,h[2]),Ae.uCB.value[u].set(h[1].x,h[1].y,h[1].z,0)}Ae.uCN.value=l},frame(n){if(!d.lv||d.loading){d.idle?.(n);for(let i in cn)cn[i]=0;ds.x=ds.y=0;return}let e=d.menu,t=[Xm(0),Xm(1)];if(e)d.T+=n,d.lv.t+=n,d.lv.def.idle?.(d,n),d.npcs.forEach(i=>i.upd?.(i,n));else{let i=cn.Escape&&!d.paused?d.pl.filter(s=>s.ctl==="local"&&s.mini?.exit):[];if(i.length?i.forEach(s=>s.mini.end()):(cn.Escape||t[0]?.pause||t[1]?.pause)&&!d.over&&d.pause(!d.paused),!d.paused||d.net){let s=qm(0),r=qm(1);for(let a of d.pl)a.inp=null;if(d.mode==="split")d.pl[0].inp=Ul(s,t[1]?t[0]:null),d.pl[1].inp=Ul(r,t[1]||t[0]),d.mouseRole=0;else{let a=d.pl[d.active];a.inp=Ul(Ul(s,r),t[0]),d.mouseRole=d.active,d.mode==="solo"&&(cn.Tab||t[0]?.swap)&&!d.cine&&d.choosing==null&&!d.noSwap()&&d.swap()}if(d.paused)for(let a of d.pl)a.inp=Or;d.pl.some(a=>a.inp?.skip)&&(d.net&&!d.host?d.net.send({t:"skip"}):d.skip=!0),d.choiceKeys?.(),d.step(n)}}Ae.uTime.value=d.T,d.render(n);for(let i in cn)cn[i]=0;ds.x=ds.y=0},noSwap(){let n=d.lv.def.noswap;return typeof n=="function"?n(d):n},swap(){let n=d.pl[d.active],e=d.pl[1-d.active];n.ctl="ai",e.ctl="local",e.hold=null,e.trail=[],n.trail=[],d.active=1-d.active,e.cy=e.yaw;for(let t of[n,e])if(t.mini){let i=t.mini.data,s=t.mini.name;t.mini.end(),t.mini=id[s](d,t,i)}Ke.toast(`\u015Eimdi ${Vi[d.active]} sensin`)},step(n){if(d.T+=n,d.lv.t+=n,d.host){for(let t of d.tasks.slice()){if(t.k!==d.tok)continue;let i;try{i=t.f(n)}catch(s){console.error(s),i=!1}i&&(d.tasks.splice(d.tasks.indexOf(t),1),t.ok(i))}d.lv.def.host?.(d,n)}d.lv.def.update?.(d,n),d.shk=on(0,d.shk-n*.55);let e=d.tilt;if(d.root.rotation.set(e[0],0,e[1]),d.root.position.y=e[2],d.root.updateMatrixWorld(!0),d.update(n),d.waterY=d.flood.mesh.visible?d.flood.mesh.position.y:null,d.flood.mesh.visible&&(Ae.uWet.value=d.flood.mesh.position.y,Ae.uWaterCaus.value=d.lv.def.caus??.5),d.fx.flush(),d.net&&(d.nt=(d.nt||0)+n,d.nt>.055)){d.nt=0;let t=d.pl[d.active],i=s=>+s.toFixed(3);d.net.send({t:"s",p:[i(t.pos.x),i(t.pos.y),i(t.pos.z)],y:i(t.yaw),s:i(t.sp),h:t.hold,an:t.an,cy:i(t.cy)}),d.host&&d.flushW()}},render(n){d.R.info.reset();let t=d.mode==="split"&&!d.cine&&!d.menu&&!d.lv.def.single,i=d.cine||d.menu;Ke.layout(t?"split":i?d.cine?.hud?d.mode==="split"?"duo":"one"+d.active:"cine":"one"+d.active);let s=[];d.sea.mesh.visible&&s.push(d.sea),d.flood.mesh.visible&&s.push(d.flood);let r=d.post.fin.uniforms;r.uE.value=d.expo*d.opt.br,r.uV.value=.5;let a=d.pl[d.active].cam,o=[...d.pl.map(h=>h.char),...d.npcs.map(h=>h.char)],c=(h,f,p,m,_)=>{h.aspect=f/p,f<p&&(h.fov=Hn(84,h.fov*1+14)),h.updateProjectionMatrix(),h.updateMatrixWorld();let v=_?d.root.localToWorld(_.pos.clone()).setY(d.root.localToWorld(_.pos.clone()).y+1.4):d.cine?.follow!=null?d.actor(d.cine.follow)?.world("head")||h.position:h.position.clone().lerp(h.getWorldDirection(new rn).multiplyScalar(4).add(h.position),.8);d.lights(h,v),r.uDmg.value=_?1-_.cold:0,r.uUnder.value=0,d.post.dofA=d.cine?.dof||0,d.post.dofF=d.cine?.fd||4,d.post.render(d.scene,h,f,p,m,s)};if(!i)for(let h of d.pl)h.ctl==="local"&&d.camera(h,n);d.cine&&d.pl.forEach(h=>h.char.root.visible=!h.hidden);let l=d.cine?d.cine.fill??(d.cine.follow!=null||d.cine.dof?.05:.02):.01,u=(d.lv.def.fillK||1)*l/d.expo;for(let h of o)h.u.uFill.value.set(u,u*.86,u*.7);for(let h of o)h.update(d.paused&&!d.net?0:n,d.cine||!t?i?d.ccam?.position:a.position:null);if(i){let h=d.ccam??=new Kt(45,1,.06,9e3);d.menu?d.lv.def.menuCam?.(d,h,n):d.cineCam(h,d.paused?0:n),c(h,d.w,d.h,[0,0,d.w,d.h],null)}else if(t){let h=d.w>>1;for(let f of d.pl){for(let p of d.pl)p.char.root.visible=!p.hidden&&(p!==f||f.cd>.55);c(f.cam,h,d.h,[f.role?d.w-h:0,0,h,d.h],f)}}else{let h=d.pl[d.active];for(let f of d.pl)f!==h&&(f.char.root.visible=!f.hidden);c(h.cam,d.w,d.h,[0,0,d.w,d.h],h)}d.menu||d.hud(t),d.lv.def.post?.(d,n)},hud(n){let e=d.lv.def;for(let t of d.pl){let i=Ke.huds[t.role];if(t.ctl!=="local")continue;let s=t.hold?e.inter?.find(l=>l.id===t.hold):t.it,r=d.mode==="split"&&t.role?"Enter":"E",a="";if(s&&!d.cine&&!t.mini){let l=typeof s.txt=="function"?s.txt(d,t):s.txt;a=l?`<kbd>${r}</kbd>${l}${s.t==="hold"&&!t.hold?" (bas\u0131l\u0131 tut)":""}`:""}i.setPrompt(a,t.hold&&s?.prog?s.prog(d):0);let o=d.objs?.[t.role];i.setObj(o||""),i.cold.classList.toggle("on",t.cold<.98),i.cold.firstChild.style.width=t.cold*100+"%",i.tag.textContent=d.mode==="solo"?Vi[t.role]+"  \xB7  Tab ile de\u011Fi\u015Ftir":Vi[t.role];let c=d.marks?.[t.role];if(c&&!d.cine&&!t.mini){let l=typeof c=="string"?d.lv.marks[c]:c,u=d.root.localToWorld(ci.set(l[0],l[1]+(l[3]===void 0||typeof c=="string"?1.2:0),l[2])),h=u.distanceTo(t.cpos);li.copy(u).project(t.cam);let f=n?innerWidth/2:innerWidth,p=innerHeight,m=li.x,_=li.y;if(li.z>1){m=-m,_=-.8;let v=on(ui(m),ui(_));m/=v,_/=v}m=hs(m,-.93,.93),_=hs(_,-.8,.84),i.mk.style.transform=`translate(${(m*.5+.5)*f}px,${(-_*.5+.5)*p}px)`,i.mk.style.opacity=h>2.2?.95:0,i.mk.lastChild.textContent=(h|0)+" m"}else i.mk.style.opacity=0}},pause(n){d.over||(d.paused=n,Ke.screen(n?"s-pause":null),n?document.exitPointerLock?.():d.lockMouse())},lockMouse(){!d.menu&&!d.paused&&Ge("#cv").requestPointerLock?.()?.catch?.(()=>{})},async fail(n){if(d.failing)return;d.failing=!0;let e=d.tok;Ke.fade,d.cue("fail",n);let t=d.W.cp||0,i=d.ch;await new Promise(s=>setTimeout(s,d.fast?50:3600)),d.failing=!1,e===d.tok&&d.start(i,t)},obj(n,e=n,t=null,i=t){d.cue("obj",n,e,t,i)},cam(n){d.cue("cam",n)},async shot(n,e=n?.d){d.cue("cam",n),await d.wait(e)},setRoles(n,e){d.mode=n,d.net=n==="net"?d.net:null,d.pl.forEach((t,i)=>t.ctl=n==="split"?"local":n==="net"?i===d.active?"local":"net":i===d.active?"local":"ai")}},Eb={ck(n,e,t,i){if(d.carry=t||d.carry,gn.set("save",{ch:n,cp:e,carry:t,mode:d.mode,role:d.active}),!i){let s=Ge("#ck");s.classList.remove("go2"),s.offsetWidth,s.classList.add("go2")}},say(n,e,t){if(d.pl.forEach(s=>s.char.talk=0),d.npcs.forEach(s=>s.char.talk=0),d.spk=null,Ke.say(n,e),n==null)return;let i=d.actor(n);i&&(i.talk=1,d.spk=i)},obj(n,e,t,i){d.objs=[n,e],d.marks=[t,i],(n||e)&&le.play("tick")},cam(n){if(n){d.cine={t:0,d:4,...n},Ke.bars(!n.hud);for(let e of d.pl)e.mini&&e.mini.cineEnd&&e.mini.end()}else{d.cine=null,Ke.bars(0);for(let e of d.pl)e.cd=1.2}},sfx(n,e){le.play(n,e)},music(n){le.music(n)},loop(n,e){le.loop(n,e)},fade(n,e,t){Ke.fade(n,e,t)},title(n,e){Ke.title(n,e)},shake(n){d.shk=on(d.shk,n)},clock(n){Ke.clock(n)},tp(n,e,t,i,s){let r=d.pl[n];r.pos.set(e,t,i),r.vy=0,r.vx=r.vz=0,r.trail=[],s!=null&&(r.yaw=s,r.cy=s,r.cp=-.1),r.net&&r.net.p.copy(r.pos)},anim(n,e,t=!0){let i=d.pl[n];i.anim=e,i.animHold=!!e&&t,i.animT=e?1:0},lock(n,e){d.pl[n].lock=e},smile(n,e){d.pl[n].char.smile=e},face(n,e){d.pl[n].yaw=e},soak(n,e){d.pl[n].soak=e},mini(n,e,t){let i=d.pl[n];i.mini?.end(),i.mini=null,e&&i.ctl!=="net"&&(i.mini=id[e](d,i,t||{}))},nanim(n,e){let t=d.npcs.find(i=>i.name===n);t&&(t.anim=e)},npath(n,e,t){let i=d.npcs.find(s=>s.name===n);i&&(i.path=e.map(s=>[...s]),t&&(i.vel=t))},ntp(n,e,t){let i=d.npcs.find(s=>s.name===n);i&&(i.pos.set(...e),t!=null&&(i.yaw=t),i.path=null)},toast(n){Ke.toast(n)},choice(n,e,t){let i=Ge("#choice");if(n==null){i.classList.remove("on"),d.choosing=null,d.choiceKeys=null,!d.paused&&d.mlock&&d.lockMouse();return}d.choosing=n;let s=d.pl[n].ctl==="local"||d.mode==="solo";if(i.className="on w"+n,i.innerHTML=`<p>${Vi[n]}: ${e}</p>`+(s?"":"<p>Karar veriyor\u2026</p>"),!s)return;let r=0,a=t.map((l,u)=>{let h=ai("button","",`<i>${u+1}</i>${l}`,i);return h.onclick=()=>c(u),h}),o=()=>a.forEach((l,u)=>l.classList.toggle("on",u===r)),c=l=>{d.choiceKeys=null,d.act("choice",n,l)};o(),d.choiceKeys=()=>{let l=(d.mode==="solo"?d.pl[d.active]:d.pl[n]).inp||Or;for(let u=0;u<t.length;u++)if(cn["Digit"+(u+1)])return c(u);l.up&&(r=(r+t.length-1)%t.length,o()),l.down&&(r=(r+1)%t.length,o()),l.act&&c(r)},document.pointerLockElement&&(d.mlock=!0,document.exitPointerLock())},fail(n){Ke.fade(1,.8),le.play("groan"),setTimeout(()=>{Ke.say("n",n)},700),setTimeout(()=>Ke.say(null),3300)},end(n){d.over=!0,gn.set("save",null),document.exitPointerLock?.(),Ge("#ens").textContent=n.s,Ge("#ent").textContent=n.t,Ge("#enb").innerHTML=n.b,Ke.screen("s-end")}}});var Yd=q0((OT,qd)=>{"use strict";var se={};se.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)};se.localCName=se.generateIdentifier();se.splitLines=function(n){return n.trim().split(`
`).map(e=>e.trim())};se.splitSections=function(n){return n.split(`
m=`).map((t,i)=>(i>0?"m="+t:t).trim()+`\r
`)};se.getDescription=function(n){let e=se.splitSections(n);return e&&e[0]};se.getMediaSections=function(n){let e=se.splitSections(n);return e.shift(),e};se.matchPrefix=function(n,e){return se.splitLines(n).filter(t=>t.indexOf(e)===0)};se.parseCandidate=function(n){let e;n.indexOf("a=candidate:")===0?e=n.substring(12).split(" "):e=n.substring(10).split(" ");let t={foundation:e[0],component:{1:"rtp",2:"rtcp"}[e[1]]||e[1],protocol:e[2].toLowerCase(),priority:parseInt(e[3],10),ip:e[4],address:e[4],port:parseInt(e[5],10),type:e[7]};for(let i=8;i<e.length;i+=2)switch(e[i]){case"raddr":t.relatedAddress=e[i+1];break;case"rport":t.relatedPort=parseInt(e[i+1],10);break;case"tcptype":t.tcpType=e[i+1];break;case"ufrag":t.ufrag=e[i+1],t.usernameFragment=e[i+1];break;default:t[e[i]]===void 0&&(t[e[i]]=e[i+1]);break}return t};se.writeCandidate=function(n){let e=[];e.push(n.foundation);let t=n.component;t==="rtp"?e.push(1):t==="rtcp"?e.push(2):e.push(t),e.push(n.protocol.toUpperCase()),e.push(n.priority),e.push(n.address||n.ip),e.push(n.port);let i=n.type;return e.push("typ"),e.push(i),i!=="host"&&n.relatedAddress&&n.relatedPort!==void 0&&(e.push("raddr"),e.push(n.relatedAddress),e.push("rport"),e.push(n.relatedPort)),n.tcpType&&n.protocol.toLowerCase()==="tcp"&&(e.push("tcptype"),e.push(n.tcpType)),(n.usernameFragment||n.ufrag)&&(e.push("ufrag"),e.push(n.usernameFragment||n.ufrag)),"candidate:"+e.join(" ")};se.parseIceOptions=function(n){return n.substring(14).split(" ")};se.parseRtpMap=function(n){let e=n.substring(9).split(" "),t={payloadType:parseInt(e.shift(),10)};return e=e[0].split("/"),t.name=e[0],t.clockRate=parseInt(e[1],10),t.channels=e.length===3?parseInt(e[2],10):1,t.numChannels=t.channels,t};se.writeRtpMap=function(n){let e=n.payloadType;n.preferredPayloadType!==void 0&&(e=n.preferredPayloadType);let t=n.channels||n.numChannels||1;return"a=rtpmap:"+e+" "+n.name+"/"+n.clockRate+(t!==1?"/"+t:"")+`\r
`};se.parseExtmap=function(n){let e=n.substring(9).split(" ");return{id:parseInt(e[0],10),direction:e[0].indexOf("/")>0?e[0].split("/")[1]:"sendrecv",uri:e[1],attributes:e.slice(2).join(" ")}};se.writeExtmap=function(n){return"a=extmap:"+(n.id||n.preferredId)+(n.direction&&n.direction!=="sendrecv"?"/"+n.direction:"")+" "+n.uri+(n.attributes?" "+n.attributes:"")+`\r
`};se.parseFmtp=function(n){let e={},t=n.substring(n.indexOf(" ")+1).split(";");for(let i=0;i<t.length;i++){let[s,...r]=t[i].trim().split("=");e[s.trim()]=r.length?r.join("="):void 0}return e};se.writeFmtp=function(n){let e="",t=n.payloadType;if(n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.parameters&&Object.keys(n.parameters).length){let i=[];Object.keys(n.parameters).forEach(s=>{n.parameters[s]!==void 0?i.push(s+"="+n.parameters[s]):i.push(s)}),e+="a=fmtp:"+t+" "+i.join(";")+`\r
`}return e};se.parseRtcpFb=function(n){let e=n.substring(n.indexOf(" ")+1).split(" ");return{type:e.shift(),parameter:e.join(" ")}};se.writeRtcpFb=function(n){let e="",t=n.payloadType;return n.preferredPayloadType!==void 0&&(t=n.preferredPayloadType),n.rtcpFeedback&&n.rtcpFeedback.length&&n.rtcpFeedback.forEach(i=>{e+="a=rtcp-fb:"+t+" "+i.type+(i.parameter&&i.parameter.length?" "+i.parameter:"")+`\r
`}),e};se.parseSsrcMedia=function(n){let e=n.indexOf(" "),t={ssrc:parseInt(n.substring(7,e),10)},i=n.indexOf(":",e);return i>-1?(t.attribute=n.substring(e+1,i),t.value=n.substring(i+1)):t.attribute=n.substring(e+1),t};se.parseSsrcGroup=function(n){let e=n.substring(13).split(" ");return{semantics:e.shift(),ssrcs:e.map(t=>parseInt(t,10))}};se.getMid=function(n){let e=se.matchPrefix(n,"a=mid:")[0];if(e)return e.substring(6)};se.parseFingerprint=function(n){let e=n.substring(14).split(" ");return{algorithm:e[0].toLowerCase(),value:e[1].toUpperCase()}};se.getDtlsParameters=function(n,e){return{role:"auto",fingerprints:se.matchPrefix(n+e,"a=fingerprint:").map(se.parseFingerprint)}};se.writeDtlsParameters=function(n,e){let t="a=setup:"+e+`\r
`;return n.fingerprints.forEach(i=>{t+="a=fingerprint:"+i.algorithm+" "+i.value+`\r
`}),t};se.parseCryptoLine=function(n){let e=n.substring(9).split(" ");return{tag:parseInt(e[0],10),cryptoSuite:e[1],keyParams:e[2],sessionParams:e.slice(3)}};se.writeCryptoLine=function(n){return"a=crypto:"+n.tag+" "+n.cryptoSuite+" "+(typeof n.keyParams=="object"?se.writeCryptoKeyParams(n.keyParams):n.keyParams)+(n.sessionParams?" "+n.sessionParams.join(" "):"")+`\r
`};se.parseCryptoKeyParams=function(n){if(n.indexOf("inline:")!==0)return null;let e=n.substring(7).split("|");return{keyMethod:"inline",keySalt:e[0],lifeTime:e[1],mkiValue:e[2]?e[2].split(":")[0]:void 0,mkiLength:e[2]?e[2].split(":")[1]:void 0}};se.writeCryptoKeyParams=function(n){return n.keyMethod+":"+n.keySalt+(n.lifeTime?"|"+n.lifeTime:"")+(n.mkiValue&&n.mkiLength?"|"+n.mkiValue+":"+n.mkiLength:"")};se.getCryptoParameters=function(n,e){return se.matchPrefix(n+e,"a=crypto:").map(se.parseCryptoLine)};se.getIceParameters=function(n,e){let t=se.matchPrefix(n+e,"a=ice-ufrag:")[0],i=se.matchPrefix(n+e,"a=ice-pwd:")[0];return t&&i?{usernameFragment:t.substring(12),password:i.substring(10)}:null};se.writeIceParameters=function(n){let e="a=ice-ufrag:"+n.usernameFragment+`\r
a=ice-pwd:`+n.password+`\r
`;return n.iceLite&&(e+=`a=ice-lite\r
`),e};se.parseRtpParameters=function(n){let e={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},i=se.splitLines(n)[0].split(" ");e.profile=i[2];for(let r=3;r<i.length;r++){let a=i[r],o=se.matchPrefix(n,"a=rtpmap:"+a+" ")[0];if(o){let c=se.parseRtpMap(o),l=se.matchPrefix(n,"a=fmtp:"+a+" ");switch(c.parameters=l.length?se.parseFmtp(l[0]):{},c.rtcpFeedback=se.matchPrefix(n,"a=rtcp-fb:"+a+" ").map(se.parseRtcpFb),e.codecs.push(c),c.name.toUpperCase()){case"RED":case"ULPFEC":e.fecMechanisms.push(c.name.toUpperCase());break;default:break}}}se.matchPrefix(n,"a=extmap:").forEach(r=>{e.headerExtensions.push(se.parseExtmap(r))});let s=se.matchPrefix(n,"a=rtcp-fb:* ").map(se.parseRtcpFb);return e.codecs.forEach(r=>{s.forEach(a=>{r.rtcpFeedback.find(c=>c.type===a.type&&c.parameter===a.parameter)||r.rtcpFeedback.push(a)})}),e};se.writeRtpDescription=function(n,e){let t="";t+="m="+n+" ",t+=e.codecs.length>0?"9":"0",t+=" "+(e.profile||"UDP/TLS/RTP/SAVPF")+" ",t+=e.codecs.map(s=>s.preferredPayloadType!==void 0?s.preferredPayloadType:s.payloadType).join(" ")+`\r
`,t+=`c=IN IP4 0.0.0.0\r
`,t+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,e.codecs.forEach(s=>{t+=se.writeRtpMap(s),t+=se.writeFmtp(s),t+=se.writeRtcpFb(s)});let i=0;return e.codecs.forEach(s=>{s.maxptime>i&&(i=s.maxptime)}),i>0&&(t+="a=maxptime:"+i+`\r
`),e.headerExtensions&&e.headerExtensions.forEach(s=>{t+=se.writeExtmap(s)}),t};se.parseRtpEncodingParameters=function(n){let e=[],t=se.parseRtpParameters(n),i=t.fecMechanisms.indexOf("RED")!==-1,s=t.fecMechanisms.indexOf("ULPFEC")!==-1,r=se.matchPrefix(n,"a=ssrc:").map(u=>se.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),a=r.length>0&&r[0].ssrc,o,c=se.matchPrefix(n,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(f=>parseInt(f,10)));c.length>0&&c[0].length>1&&c[0][0]===a&&(o=c[0][1]),t.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let h={ssrc:a,codecPayloadType:parseInt(u.parameters.apt,10)};a&&o&&(h.rtx={ssrc:o}),e.push(h),i&&(h=JSON.parse(JSON.stringify(h)),h.fec={ssrc:a,mechanism:s?"red+ulpfec":"red"},e.push(h))}}),e.length===0&&a&&e.push({ssrc:a});let l=se.matchPrefix(n,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,e.forEach(u=>{u.maxBitrate=l})),e};se.parseRtcpParameters=function(n){let e={},t=se.matchPrefix(n,"a=ssrc:").map(r=>se.parseSsrcMedia(r)).filter(r=>r.attribute==="cname")[0];t&&(e.cname=t.value,e.ssrc=t.ssrc);let i=se.matchPrefix(n,"a=rtcp-rsize");e.reducedSize=i.length>0,e.compound=i.length===0;let s=se.matchPrefix(n,"a=rtcp-mux");return e.mux=s.length>0,e};se.writeRtcpParameters=function(n){let e="";return n.reducedSize&&(e+=`a=rtcp-rsize\r
`),n.mux&&(e+=`a=rtcp-mux\r
`),n.ssrc!==void 0&&n.cname&&(e+="a=ssrc:"+n.ssrc+" cname:"+n.cname+`\r
`),e};se.parseMsid=function(n){let e,t=se.matchPrefix(n,"a=msid:");if(t.length===1)return e=t[0].substring(7).split(" "),{stream:e[0],track:e[1]};let i=se.matchPrefix(n,"a=ssrc:").map(s=>se.parseSsrcMedia(s)).filter(s=>s.attribute==="msid");if(i.length>0)return e=i[0].value.split(" "),{stream:e[0],track:e[1]}};se.parseSctpDescription=function(n){let e=se.parseMLine(n),t=se.matchPrefix(n,"a=max-message-size:"),i;t.length>0&&(i=parseInt(t[0].substring(19),10)),isNaN(i)&&(i=65536);let s=se.matchPrefix(n,"a=sctp-port:");if(s.length>0)return{port:parseInt(s[0].substring(12),10),protocol:e.fmt,maxMessageSize:i};let r=se.matchPrefix(n,"a=sctpmap:");if(r.length>0){let a=r[0].substring(10).split(" ");return{port:parseInt(a[0],10),protocol:a[1],maxMessageSize:i}}};se.writeSctpDescription=function(n,e){let t=[];return n.protocol!=="DTLS/SCTP"?t=["m="+n.kind+" 9 "+n.protocol+" "+e.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+e.port+`\r
`]:t=["m="+n.kind+" 9 "+n.protocol+" "+e.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+e.port+" "+e.protocol+` 65535\r
`],e.maxMessageSize!==void 0&&t.push("a=max-message-size:"+e.maxMessageSize+`\r
`),t.join("")};se.generateSessionId=function(){return Math.random().toString().substr(2,22)};se.writeSessionBoilerplate=function(n,e,t){let i,s=e!==void 0?e:2;return n?i=n:i=se.generateSessionId(),`v=0\r
o=`+(t||"thisisadapterortc")+" "+i+" "+s+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`};se.getDirection=function(n,e){let t=se.splitLines(n);for(let i=0;i<t.length;i++)switch(t[i]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return t[i].substring(2);default:}return e?se.getDirection(e):"sendrecv"};se.getKind=function(n){return se.splitLines(n)[0].split(" ")[0].substring(2)};se.isRejected=function(n){return n.split(" ",2)[1]==="0"};se.parseMLine=function(n){let t=se.splitLines(n)[0].substring(2).split(" ");return{kind:t[0],port:parseInt(t[1],10),protocol:t[2],fmt:t.slice(3).join(" ")}};se.parseOLine=function(n){let t=se.matchPrefix(n,"o=")[0].substring(2).split(" ");return{username:t[0],sessionId:t[1],sessionVersion:parseInt(t[2],10),netType:t[3],addressType:t[4],address:t[5]}};se.isValidSDP=function(n){if(typeof n!="string"||n.length===0)return!1;let e=se.splitLines(n);for(let t=0;t<e.length;t++)if(e[t].length<2||e[t].charAt(1)!=="=")return!1;return!0};typeof qd=="object"&&(qd.exports=se)});var A0={};Yr(A0,{at:()=>Gb,cps:()=>Vb,log:()=>lf,nav:()=>cf,net:()=>Wb,reset:()=>df,run:()=>zb,shot:()=>w0,sim:()=>ho,solo:()=>M0,stat:()=>hf,think:()=>uf});function Ob(n,e,t){let i={x:n,y:e,z:t};return d.push(i,.3,e,e+1.55),Math.hypot(i.x-n,i.z-t)<.03}function Bb(n,e){let t=(f,p,m)=>f+","+p+","+Math.round(m*2),i=Math.round(n.pos.x/hi),s=Math.round(n.pos.z/hi),r=[[0,i,s,n.pos.y,null]],a=new Map,o=null,c=1e9,l=0,u=(f,p,m)=>Math.hypot(f*hi-e[0],p*hi-e[2])+Math.abs(m-e[1])*1.5;for(;r.length&&l++<6e4;){let f=0;for(let v=1;v<r.length;v++)r[v][0]<r[f][0]&&(f=v);let p=r.splice(f,1)[0],m=t(p[1],p[2],p[3]);if(a.has(m))continue;a.set(m,1);let _=u(p[1],p[2],p[3]);if(_<c&&(c=_,o=p),_<.45)break;for(let[v,g]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){let x=p[1]+v,w=p[2]+g,T=d.floor(x*hi,p[3],w*hi);if(T<p[3]-.6||T<-50||a.has(t(x,w,T))||!Ob(x*hi,T,w*hi))continue;let A=(p[5]||0)+Math.hypot(v,g)*hi,S=[A+u(x,w,T)*1.25,x,w,T,p,A];r.push(S)}}let h=[];for(let f=o;f;f=f[4])h.unshift([f[1]*hi,f[3],f[2]*hi]);return{r:h,bd:c}}function cf(n,e,t,i=.5){let s=b0();if(!e.p||Math.hypot(e.t[0]-t[0],e.t[2]-t[2])>.6||e.re){let h=Bb(n,t);e.p=h.r,e.bd=h.bd,e.t=t.slice(),e.re=0,h.bd>1.6&&lf.push(`ULASILAMAZ b${d.ch} rol${n.role} hedef ${t.map(f=>f.toFixed(1))} kalan ${h.bd.toFixed(1)}`)}for(;e.p.length&&Math.hypot(e.p[0][0]-n.pos.x,e.p[0][2]-n.pos.z)<.28;)e.p.shift();let r=e.p[0];if(!r||Math.hypot(t[0]-n.pos.x,t[2]-n.pos.z)<i&&Math.abs(t[1]-n.pos.y)<1.5)return s;let a=r[0]-n.pos.x,o=r[2]-n.pos.z,c=Math.hypot(a,o)||1,u=(Math.atan2(-a,-o)-n.cy+Math.PI*3)%(2*Math.PI)-Math.PI;n.cy+=u*.12;{let h=n.cy,f=a/c,p=o/c;s.mx=f*Math.cos(h)-p*Math.sin(h),s.my=f*Math.sin(h)+p*Math.cos(h)}return s.run=!0,e.st=(e.st||0)+(Math.hypot(n.vx||0,n.vz||0)<.4?1:-1),e.st<0&&(e.st=0),e.st>70&&(e.re=1,e.st=0),s}function uf(n){let e=d.W;for(let t of d.pl){if(t.ctl!=="local")continue;let i=S0[t.role],s=b0();if(t.inp=s,d.choosing===t.role||d.mode==="solo"&&d.choosing!=null){s.act=(i.c=(i.c||0)+1)%20===0;continue}if(d.cine&&!t.mini)continue;let r=t.mini;if(r){i.m!==r&&(i.m=r,i.s=0,i.k=0,i.mi=-1,i.t0=0),i.t0+=n;let h=r.name;if(h==="send")e.sent!==(e.sig||0)&&x0(i,r.data.word,e.sig||0,n,s);else if(h==="recv"){let f=["E","G","L","N","S","O"];e.sent===(e.sig||0)&&i.t0>.3&&(i.t0=0,f[i.s]===r.data.word[e.sig||0]?s.act=!0:(s.right=!0,i.s=(i.s+1)%6))}else if(h==="key"){let f=e.power??.5;(i.i==null||i.wd!==r.data.word)&&(i.i=0,i.wd=r.data.word),f<.3||f>.7||x0(i,r.data.word,r.i(),n,s),i.mn>=Pn[r.data.word[r.i()]]?.length&&i.mt>.6&&(i.mi=-1)}else if(h==="gauge")s.mx=Math.max(-1,Math.min(1,(.5-(e.power??.5))*6));else if(h==="panel"){if(i.t0>.12&&e.seen){i.t0=0;let f=(e.sw||0)^e.goal,p=0;for(;p<6&&!(f>>p&1);)p++;p<6&&(i.s===p?s.act=!0:(s.right=!0,i.s=(i.s+1)%6))}}else if(h==="schema")i.t0>.8&&(s.act=!0);else if(h==="dance"){let f=r.next?.();f&&f.dt<.05&&(s[["left","down","right","up"][f.k]]=!0)}else h==="row"&&i.t0>.8&&(i.t0=0,s[i.s?"right":"left"]=!0,i.s^=1);continue}if(d.ch===7){let h=e.carry?.boat??1;if(t.role===h){let p=(Math.atan2(t.pos.x,t.pos.z)-t.yaw+Math.PI*3)%(2*Math.PI)-Math.PI;s.mx=Math.max(-1,Math.min(1,-p*2)),s.my=-1}else i.t7=(i.t7||0)+n,s.held=i.t7%2<1,i.t7>.4&&!s.held&&(i.t7=1.1+i.t7%1*0),i.w=(i.w||0)+n,i.w>.5&&(i.w=0,i.s^=1,s[i.s?"left":"right"]=!0),i.t7+=0;continue}let a=d.lv.def.inter?.filter(h=>(h.who==null||h.who===t.role)&&(!h.on||h.on(d,t))&&!(h.t==="hold"&&!h.multi&&d.pl[1-t.role].hold===h.id))||[],o=h=>{let f=typeof h.p=="function"?h.p():d.lv.marks[h.p]||h.p,p=h.st?[h.st[0],0,h.st[1]]:[f[0],0,f[2]];return p[1]=Math.abs(d.floor(p[0],f[1],p[2])-f[1])<2?d.floor(p[0],f[1],p[2]):f[1]-1,p},c=null,l=null,u=d.marks?.[t.role];if(d.ch===6&&e.st===4){s=cf(t,i,[9.5,17.2,77]),t.inp=s;continue}if(d.ch===2&&e.st===3){let h=t.pos.z>34.5,f=d.pl[1-t.role].pos.z>34.5,p=t.role===0?f?null:"lev1":h&&!f?"lev2":null;t.role===0&&!f||t.role===1&&h&&!f?l=a.find(m=>m.id===p):(e.door??2)>1.75||h?c=[0,0,h?37:36.2]:c=[0,0,32.6]}else if(d.ch===3&&e.st===2){let h=t.pos.z>36.4,f=d.pl[1-t.role].pos.z>36.4;t.role===0?f?d.pl[1].hold==="latch"&&(c=[0,0,38.2]):l=a.find(p=>p.id==="crank"):h?d.pl[0].pos.z>36.4||(l=a.find(p=>p.id==="latch")||null):c=(e.gate||0)>1.75?[0,0,37.4]:[0,0,34.6]}else if(d.ch===3&&e.wave)c=[0,2.85,67];else if(d.ch===3&&e.st===1&&e.kid&&!e.brk&&!l){let h=a.find(p=>p.id==="brk"),f=o(h);t.role===1?c=[t.pos.x,0,t.pos.z]:t.pos.z<17.6&&e.el?c=[0,0,17]:l=h,e.el===0&&d._e%3.6>2.9&&t.pos.z<17.7&&l&&(l=null,c=[0,0,17])}else a.length&&(d.ch===4&&e.st===2||d.ch===6?a.sort((h,f)=>h.id<f.id?1:-1):a.sort((h,f)=>Math.hypot(o(h)[0]-t.pos.x,o(h)[2]-t.pos.z)-Math.hypot(o(f)[0]-t.pos.x,o(f)[2]-t.pos.z)),d.ch===2&&e.st<=2?l=a.find(h=>h.id===(e.st===1?["v0","v1"]:["lift","pull"])[t.role]):d.ch===4&&e.st===1?l=a[0]:d.ch===4&&e.st===2?l=d.mode==="solo"?a[0]:a[Math.min(t.role,a.length-1)]:d.ch===6&&e.st===2?l=a.find(h=>h.id==="f"+t.role):d.ch===6?l=a[Math.min(t.role,a.length-1)]:l=a[0]);!l&&!c&&u&&(c=(typeof u=="string"?d.lv.marks[u]:u).slice(0,3)),l&&(c=o(l)),c&&(s=cf(t,i,c,l?.35:.5),t.inp=s,l&&(t.it===l||t.hold===l.id)&&(l.t==="hold"?(s.act=!t.hold,s.held=!0,d.ch===6&&(e["r"+t.role]||0)-(e["r"+(1-t.role)]||0)>.4&&(s.held=!1,s.act=!1)):(i.a=(i.a||0)+1,s.act=i.a%15===0)))}}function M0(n){cu+=n;let e=d.pl[d.active],t=d.pl[1-d.active];if(d.cine||d.choosing!=null||d.noSwap())return;let i=d.ch===4&&d.W.st===1;e.mini&&!i||(e.hold&&!t.hold&&cu>1.2||cu>(e.hold?9:i?16:11))&&(cu=0,d.swap())}async function ho(n,e={}){d.manual=!0;let t=1/30,i=n/t|0;for(let s=0;s<i;s++){if(d.loading||!d.lv||d.failing){await new Promise(a=>setTimeout(a,15)),s-=.98;continue}if(e.until?.())break;if(e.bot!==!1)uf(t),d.mode==="solo"&&M0(t);else for(let a of d.pl)a.inp=null;d.choiceKeys?.(),d.step(t),e.skip!==!1&&s%6===0&&(d.skip=!0);for(let a=0;a<3;a++)await 0;let r=[...document.querySelectorAll("#toast div")].map(a=>a.textContent);if(s%40===0){for(let a of[...d.pl.map(o=>o.char),...d.npcs.map(o=>o.char)])a.update(t);s%400===0&&await new Promise(a=>setTimeout(a))}if(d.over)break}return hf()}function w0(){d.R.info.reset();for(let n of[...d.pl.map(e=>e.char),...d.npcs.map(e=>e.char)])for(let e=0;e<30;e++)n.update(.04);return d.render(.04),d.R.info.render}async function zb(n,e="split",t=420){window.errs??=[];let i=window.OUT=[];window._eh||(window._eh=1,addEventListener("error",s=>errs.push(s.message)),addEventListener("unhandledrejection",s=>errs.push("R "+(s.reason?.stack||s.reason)))),d.manual=!0,d.fast=!0;for(let s of n){window.fails=0;let r=d.fail;for(d.fail=function(l){return d.failing||(window.fails++,i.push("FAIL "+l+" "+JSON.stringify(hf().pl))),r.call(d,l)},(d.ch!==s||d.over||d.menu)&&window.playMode(e,0,s),await new Promise(l=>setTimeout(l,60));d.loading||!d.lv;)await new Promise(l=>setTimeout(l,50));let a=performance.now(),o=await ho(t,{until:()=>d.ch!==s}),c=d.ch!==s||d.over;i.push({c:s,ok:c,t:o.t,fails:window.fails,ms:performance.now()-a|0,log:[...new Set(o.log)].slice(0,6),...c?{W:o.W.slice(0,240)}:{W:o.W,objs:o.objs,pl:o.pl}}),d.fail=r}return i.push("BITTI"),i}async function Gb(n,e,t=0,i="split",s={}){for(d.manual=!0,d.fast=!0,s.cont||(window.playMode(i,s.slot||0,n,s.cp||0),await new Promise(a=>setTimeout(a,60)));d.loading||!d.lv;)await new Promise(a=>setTimeout(a,50));let r=await ho(500,{until:e});return t&&await ho(t,{skip:!1}),document.getElementById("fade").style.transition="none",document.getElementById("title").classList.remove("go"),w0(),r.t+" "+d.lv.t.toFixed(1)+" "+JSON.stringify(r.pl)}async function Vb(n,e="split"){window.errs??=[];let t=window.OUT=[];d.manual=!0,d.fast=!0;for(let[i,s]of n){for(df(),window.playMode(e,0,i,s),await new Promise(o=>setTimeout(o,60));d.loading||!d.lv;)await new Promise(o=>setTimeout(o,50));let r=await ho(400,{until:()=>d.ch!==i}),a=d.ch!==i||d.over;t.push([i,s,a,r.t,a?"":JSON.stringify(r)])}return t.push("BITTI"),t}async function Wb(n,e=8){window.errs??=[],window._eh||(window._eh=1,addEventListener("error",a=>errs.push(a.message)),addEventListener("unhandledrejection",a=>errs.push("R "+(a.reason?.stack||a.reason)))),d.manual=!0,d.fast=!0,window.NL=[];let t=performance.now(),i=0,s=0,r=1/30;for(;performance.now()-t<n*1e3&&!d.over&&!window.STOP;)for(await Hb();i*r<(performance.now()-t)/1e3*e;)if(i++,!(d.loading||!d.lv||d.failing||d.menu)){if(d.ch!==s&&(s=d.ch,NL.push([d.ch,performance.now()-t|0]),df()),uf(r),d.choiceKeys?.(),d.step(r),i%6===0&&d.host&&(d.skip=!0),i%40===0)for(let a of d.pl)a.char.update(r);for(let a=0;a<3;a++)await 0}return NL.push("SON "+d.over),NL}var b0,S0,hi,lf,x0,cu,hf,df,T0,E0,Hb,C0=fi(()=>{Bl();kl();b0=()=>({mx:0,my:0,lx:0,ly:0}),S0=[{},{}],hi=.35,lf=[];x0=(n,e,t,i,s)=>{let r=Pn[e[t]];if(!r||(n.mi!==t&&(n.mi=t,n.mn=0,n.mt=-.35),n.mt+=i,n.mt<0||n.mn>=r.length))return;let a=r[n.mn]=="."?.12:.36;n.mt<a?s.held=!0:n.mt>a+.18&&(n.mn++,n.mt=0)};cu=0;hf=()=>({ch:d.ch,t:+d.lv.t.toFixed(1),W:JSON.stringify(d.W),objs:d.objs,cine:!!d.cine,over:d.over,pl:d.pl.map(n=>[n.pos.x,n.pos.y,n.pos.z].map(e=>+e.toFixed(2)).join(",")+" "+n.ctl+" "+(n.hold||"")+" "+(n.mini?.name||"")+" it:"+(n.it?.id||"")),log:lf.splice(0)});df=()=>{for(let n of S0)for(let e in n)delete n[e]};T0=new MessageChannel,E0=null;T0.port1.onmessage=()=>E0?.();Hb=()=>new Promise(n=>{E0=n,T0.port2.postMessage(0)})});Vs();ss();Ya();async function Fm(n){let e=document.createElement("canvas");e.style.cssText="position:fixed;inset:0;width:100%;height:100%;z-index:99",document.body.append(e);let t=new Ir({canvas:e,powerPreference:"high-performance"});t.autoClear=!1,t.localClippingEnabled=!1,t.outputColorSpace=Ni;let i=innerWidth,s=innerHeight;t.setPixelRatio(1),t.setSize(i,s,!1),await Ml();let r=new Es,a=new Kt(60,i/s,.05,8e3),o=new Dr(t,{msaa:4,ao:1,dof:1}),c=n.get("view"),l=[],u=Tl(),h=[],f=c=="ship",p=c=="cast"?null:await Gs(c);if(p&&r.add(p.group),(f||c=="cast")&&r.add(u),f){let A=new zs(1);r.add(A.mesh),l.push(A)}let m=(A,S)=>(n.get(A)||S).split(",").map(Number),_=A=>{let S=p?[...p.lamps]:[{p:[1.6,2.4,-1.8],c:[1,.8,.6],w:60,d:9},{p:[-2,2.2,-1],c:[.5,.7,1],w:30,d:9},{p:[0,2.6,2.5],c:[.7,.85,1],w:50,d:9}];S.sort((y,b)=>new L(...y.p).distanceTo(A)-new L(...b.p).distanceTo(A));for(let y=0;y<zn;y++){let b=S[y];if(b){Ae.uLP.value[y].set(...b.p,b.d);let I=b.w/(4*Math.PI);Ae.uLC.value[y].set(b.c[0]*I,b.c[1]*I,b.c[2]*I,1)}else Ae.uLC.value[y].w=0}};if(c=="cast"||n.get("ch")){let A=(n.get("ch")||"elias,nora,gent,lady,officer,stoker,child").split(","),S=m("at","0,0,0");for(let y=0;y<A.length;y++){let b=await Hs.make(A[y]);b.root.position.set(S[0]+(y-(A.length-1)/2)*.9,S[1],S[2]),b.root.rotation.y=Math.PI+(+n.get("yaw")||0),b.anim=n.get("anim")||"idle",b.speed=+n.get("sp")||0,b.talk=+n.get("talk")||0,n.get("belt")&&os(b),r.add(b.root),h.push(b)}}a.position.set(...m("p",f?"90,24,-190":"0,1.7,0")),a.lookAt(...m("t","0,10,-20")),a.fov=+n.get("fov")||60,a.updateProjectionMatrix(),a.updateMatrixWorld(),_(h.length?h[0].root.position:a.position);let v=m("amb",".01,.015,.025");Ae.uAmb.value.set(...v),Ae.uAmbUp.value.set(...v),o.fin.uniforms.uE.value=+n.get("exp")||1,Ae.uPow.value.x=+(n.get("pow")||1),await new Promise(A=>{Lm._l;let S=Date.now(),y=()=>{let b=[...document.images];setTimeout(()=>Date.now()-S>1500?A():y(),100)};y()}),p&&!f&&wl(t,r,p,new L(...m("env",m("p","0,1.7,0").join(","))));let g=0,x=performance.now(),w=A=>{Ae.uTime.value=performance.now()/1e3;for(let y of h)y.ph+=.016*(y.speed>2.6?9.5:6.2),y.update(.016,null);let S=[];h.forEach(y=>y.capsules(S,h.length<4)),S.slice(0,Kn).forEach((y,b)=>{Ae.uCA.value[b].set(y[0].x,y[0].y,y[0].z,y[2]),Ae.uCB.value[b].set(y[1].x,y[1].y,y[1].z,0)}),Ae.uCN.value=Math.min(Kn,S.length),o.render(r,a,i,s,[0,0,i,s],l)};window.bench=(A=40)=>{let S=t.getContext(),y=new Uint8Array(4),b=()=>S.readPixels(0,0,1,1,S.RGBA,S.UNSIGNED_BYTE,y);w(),b();let I=performance.now();for(let N=0;N<A;N++)w();let R=(performance.now()-I)/A;return b(),{ms:+((performance.now()-I)/A).toFixed(2),cpu:+R.toFixed(2)}},(f||c=="cast")&&(Ae.uFog.value.w=7e-4);let T=()=>{w(),g++,performance.now()-x>1e3&&(window.FPS=g,g=0,x=performance.now()),requestAnimationFrame(T)};T(),window.READY=1,window.R=t}Bl();ss();ss();var Km=new Float64Array(1),Ym=new Int32Array(Km.buffer);function Jm(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let S of i)s+=S.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,o=e*.5,c=Math.pow(10,Math.log10(1/e)),l=o*c,u=new Float64Array(r*s),h=0;for(let S of i){let y=S.itemSize;for(let b=0;b<r;b++)for(let I=0;I<y;I++){let R=Math.trunc(S.getComponent(b,I)*c+l)+0;u[b*s+h+I]=R===R?R:.5}h+=y}let f=1;for(;f<r*2;)f<<=1;let p=f-1,m=new Uint32Array(f).fill(4294967295),_=new Uint32Array(r).fill(4294967295),v=new Uint32Array(r),g=new Uint32Array(a),x=0;for(let S=0;S<a;S++){let y=t?t.getX(S):S,b=_[y];if(b===4294967295){let I=y*s,R=-2128831035;for(let F=0;F<s;F++)Km[0]=u[I+F],R^=Ym[0]^Ym[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let N=R&p;for(;;){let F=m[N];if(F===4294967295){v[x]=y,b=x++,m[N]=y;break}let U=F*s,O=!0;for(let V=0;V<s;V++)if(u[U+V]!==u[I+V]){O=!1;break}if(O){b=_[F];break}N=N+1&p}_[y]=b}g[S]=b}let w=v.subarray(0,x),T=new Map,A=n.clone();for(let S in n.attributes)A.setAttribute(S,$m(n.attributes[S],w,T));for(let S in n.morphAttributes)A.morphAttributes[S]=n.morphAttributes[S].map(y=>$m(y,w,T));return A.setIndex(x>65535?new Cs(g.buffer,1):new As(g,1)),A}function $m(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let c=new s.array.constructor(e.length*r);for(let l=0;l<e.length;l++)for(let u=0;u<r;u++)c[l*r+u]=s.array[e[l]*r+u];a=i?new s.constructor(c,r,s.meshPerAttribute):new n.constructor(c,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let o=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return o.name=n.name,i||(o.gpuType=n.gpuType),o}Bl();Vs();Ya();Ja();Za();kl();var st=L,{sin:Ce,cos:Tt,min:Tn,max:Bt,abs:En,PI:Ve,hypot:fs,random:Be}=Math,In=(n,e=0,t=1)=>Tn(t,Bt(e,n)),qs=(n,e,t)=>(t=In((t-n)/(e-n)),t*t*(3-2*t)),oe=17.2,Ys=(n,e,t,i)=>(n.rotation.set(e,t,i),n),zt=(n,e,t=0,i=0,s=0)=>{let r=new Ut(n,e);return r.position.set(t,i,s),r},Ht=(n,e,t,i,s,r,a)=>zt(new Yn(n,e,t),i,s,r,a),Ab={},ut=n=>Ab[n]??={oak:()=>sn({t:"oak",scale:.7,rough:.5}),white:()=>sn({t:"white",scale:.4,rough:.5}),iron:()=>sn({t:"iron",scale:.4,rough:.6,metal:.4}),brass:()=>sn({t:"brass",scale:1,rough:.3,metal:1}),ice:()=>sn({t:"ice",scale:.09,rough:.4,color:"#dff0ff"}),leather:()=>sn({t:"leather",scale:1.4,rough:.5}),red:()=>sn({t:"white",scale:.5,color:"#a03224"}),rope:()=>sn({t:"canvas",scale:3,color:"#a08a60"}),lamp:()=>sn({emissive:"#ffd9a0",power:14}),black:()=>sn({color:"#111318",rough:.5}),win:()=>sn({emissive:"#ffbe70",power:4})}[n]();function Vl(n,e=1,t=5){let i=new Ta(1,t*(n[1]>8?11:5));i.deleteAttribute("uv"),i.deleteAttribute("normal"),i=Jm(i,1e-4);let s=i.attributes.position,r=(u,h,f)=>{let p=Ce(u*127.1+h*311.7+f*74.7+e*13.3)*43758.5453;return p-Math.floor(p)},a=(u,h,f)=>{let p=Math.floor(u),m=Math.floor(h),_=Math.floor(f),v=u-p,g=h-m,x=f-_;v=v*v*(3-2*v),g=g*g*(3-2*g),x=x*x*(3-2*x);let w=(T,A,S)=>T+(A-T)*S;return w(w(w(r(p,m,_),r(p+1,m,_),v),w(r(p,m+1,_),r(p+1,m+1,_),v),g),w(w(r(p,m,_+1),r(p+1,m,_+1),v),w(r(p,m+1,_+1),r(p+1,m+1,_+1),v),g),x)},o=(u,h,f,p)=>1-En(a(u*p+9,h*p+7,f*p+5)*2-1),c=n[1]>8,l=new st;for(let u=0;u<s.count;u++){l.fromBufferAttribute(s,u);let{x:h,y:f,z:p}=l,m=.62+.42*o(h,f,p,1.5)+.16*o(h,f,p,3.4)*o(h,f,p,1.5)+.07*o(h,f,p,8)+(c?.03*a(h*22,f*22,p*22):0),_=1;if(c&&f>0){let g=Math.atan2(p,h);_=.55+.95*Math.pow(o(h*.8,0,p*.8,1.9),2.2)}let v=Math.sign(f)*Math.pow(En(f),c?.8:1);s.setXYZ(u,h*m*n[0],v*m*_*n[1],p*m*n[2])}return i.computeVertexNormals(),zt(i,ut("ice"))}function jm(n=!0){let e=new It,t=20,i=8,s=9.1,r=2.75,a=1.25,o=(u,h,f,p)=>{let m=[],_=[];for(let g=0;g<=t;g++)for(let x=0;x<=i*2;x++){let w=-1+2*g/t,T=x/i-1,A=r/2*Math.pow(Bt(0,1-Math.pow(En(w),2.6)),.75)*u,S=En(T)*Ve/2;m.push(Math.sign(T)*A*Math.pow(Ce(S),.7),-a*Math.pow(Tt(S),.9)*(1-.25*w*w)+.42*w*w+h,w*s/2)}for(let g=0;g<t;g++)for(let x=0;x<i*2;x++){let w=g*(i*2+1)+x;_.push(w,w+1,w+i*2+1,w+1,w+i*2+2,w+i*2+1)}let v=new Lt;return v.setAttribute("position",new gt(m,3)),v.setAttribute("uv",new gt(new Array(m.length/3*2).fill(0),2)),v.setIndex(_),v.computeVertexNormals(),zt(v,f)},c=sn({t:"white",scale:.5,side:nn}),l=sn({t:"oak",scale:.8,side:nn});e.add(o(1,0,c),o(.94,.04,l));{let u=[],h=[];for(let p=0;p<=t;p++){let m=(-1+2*p/t)*.9,_=r*.4*Math.pow(Bt(0,1-Math.pow(En(m),2.6)),.8);u.push(-_,-.8,m*s/2,_,-.8,m*s/2),p<t&&h.push(p*2,p*2+2,p*2+1,p*2+1,p*2+2,p*2+3)}let f=new Lt;f.setAttribute("position",new gt(u,3)),f.setAttribute("uv",new gt(new Array((t+1)*4).fill(0),2)),f.setIndex(h),f.computeVertexNormals(),e.add(zt(f,l))}for(let u of[-.62,-.32,0,.32,.62])e.add(Ht(r*.95*Math.pow(1-Math.pow(En(u),2.6),.75),.05,.26,ut("oak"),0,-.32+.42*u*u,u*s/2));for(let u of[-1,1])for(let h of[-1.2,1.2]){let f=new It,p=zt(new Cn(.028,.028,3.6,8),ut("oak"));p.rotation.z=Ve/2-.22*u*-1,p.position.set(u*1.5,0,0);let m=Ht(.62,.02,.16,ut("oak"),u*3.2,-.38*1,0);m.rotation.z=p.rotation.z-Ve/2,f.add(p,m),f.position.set(0,.18,h),f.name="oar"+(u>0?"R":"L"),e.add(f)}return e}var Hl=()=>{let n=new It;n.add(zt(new Cn(.05,.06,.04,12),ut("brass"),0,-.08,0),zt(new Cn(.05,.03,.05,12),ut("brass"),0,.09,0));let e=zt(new Ji(.045,12,10),sn({emissive:"#ffe0a8",power:16}),0,0,0);return e.name="b",n.add(e),n},Gr=(n,e,t,i=9,s={})=>{let r={p:new st(...n),c:e,w:t,d:i,...s};return d.dyn.push(r),r},$s=(n,e,t)=>{let i=d.W;switch(n){case"lamp":d.set("lamp",t);break;case"sent":d.set("sent",t);break;case"got":d.set("sig",(i.sig||0)+1),d.set("sent",-1);break;case"power":d.set("power",t);break;case"miss":d.set("miss",(i.miss||0)+1);break;case"keyed":d.set("keyed",(i.keyed||0)+1);break;case"sw":d.set("sw",(i.sw||0)^1<<t);break;case"seen":d.set("seen",1);break;case"row":d.set("rowp",Tn(1,(i.rowp||0)+.026*t));break;case"dance":d.set("d"+e,t);break}},Qm=n=>{if(d._sm=(d._sm||0)+n,d._sm>.14){d._sm=0;for(let e of[-41.7,-9.5,20.3]){let t=d.root.localToWorld(new st(0,39.6,e+0));d.fx.emit(t,new st(Be()-.5,1.6+Be(),6),13,[.055,.055,.065],.55,2.2,11,.05,.05)}}},ld={pack:"ship",sea:!0,amb:[.0045,.0065,.011],ambUp:[.006,.009,.016],fog:[.008,.014,.026,75e-5],expo:1.75,layer:[1.55,.04,1],cold:!0,mat:"wood",lampK:1.25,dist:2.7},ud=()=>{d.lv.boxes.push([14.35,oe-1,-70,16,oe+3,86],[-16,oe-1,-70,-14.35,oe+3,86],[-16,oe-1,-72,16,oe+3,-65.2],[-16,oe-1,82.1,16,oe+3,86]),Ae.uKeyC.value.set(.01,.014,.022)},Cb=async(n,e)=>{for(let t=0;t<Math.ceil(e.length*d.q.crowd)&&t<n;t++){let[i,s,r,a]=e[t],o=await d.npc("st"+t,i,[s[0],oe,s[1]],s[2]||0,{tint:a});r&&(o.vel=1+.2*Be(),o.upd=c=>{c.path||(c.f=!c.f,c.path=[c.f?[r[0],oe,r[1]]:[s[0],oe,s[1]]])})}},Br={...ld,name:"Y\u0131ld\u0131zlar\u0131n Alt\u0131nda",loops:{sea:.5,engine:.45,wind:.18},act(n,e,t){$s(n,e,t),n==="lampN"&&d.set("rN",1),n==="lookE"&&d.set("rE",1)},inter:[{id:"lampN",who:1,t:"tap",p:[12.9,oe+1,-35.8],r:1.8,txt:"Feneri al",on:n=>n.W.st===1&&!n.W.rN},{id:"lookE",who:0,t:"tap",p:[12.9,oe+1,39],r:1.9,txt:"Karanl\u0131\u011Fa bak",on:n=>n.W.st===1&&!n.W.rE}],async setup(){ud(),d.sea.u.uWake.value.set(0,0,0,1);let n=Br;n.berg=d.prop(Vl([26,24,34],2.2),!1),n.berg.visible=!1,n.bt=-1,n.ice=[],n.lan=d.prop(Hl()),n.lan.position.set(12.9,oe+1.05,-35.8),n.ll=Gr([12.9,oe+1.2,-35.8],[1,.8,.5],10,9),await Cb(8,[["gent",[-9.8,-20,0],[-9.8,30],[1,1,1]],["lady",[8.9,-6,0],[9.6,14],[1,1,1]],["gent",[8.3,-5.5,0],[9,14.5],[1.5,1.2,.9]],["officer",[10.4,-54,0],[10.4,-30]],["lady",[-9.2,40,0],[-9.2,10],[.5,.9,1.1]],["gent",[-9.9,41,0],[-9.9,11],[.7,.8,1.2]],["lady",[7.6,46,-1.57],null,[1.2,1,.6]],["gent",[8.5,46.4,1.2],null,[1.1,1.1,1]]]),d.speak.o=d.npcs.find(e=>e.char.name==="officer")},update(n,e){let t=n.W,i=Br;n.sea.u.uOff.value.y-=e*(t.stop?Bt(0,i.v=(i.v??10.5)-e*1.1):i.v=10.5),t.stop&&(n.sea.u.uWake.value.w=Bt(0,n.sea.u.uWake.value.w-e*.15)),Qm(e);let s=t.lamp;if(n.pl[1].mini?.name==="send"||t.rN&&!t.ld){let a=n.pl[1].char.world("handR");n.root.worldToLocal(a),i.lan.position.copy(a),i.ll.p.copy(a)}if(i.ll.w=t.rN&&!t.ld?s?160:3:8,i.ll.d=t.rN?20:9,i.lan.getObjectByName("b").material.uniforms.uE.value=s?60:5,i.lan.visible=!t.ld,t.dance){let a=i.dt=(i.dt||0)+e,o=[10.4,oe,4],c=a*1.05,l=.55,u=o[0]+Ce(a*.35)*l,h=o[2]+Tt(a*.35)*l*1.6;n.pl.forEach((g,x)=>{let w=x?-1:1;g.pos.set(u+Ce(c)*.215*w,oe,h+Tt(c)*.215*w),g.yaw=Math.atan2(Ce(c)*w,Tt(c)*w),g.vx=g.vz=g.sp=0,g.anim="dance",g.animHold=!0,g.char.ph=a*4.9});let f=n.pl[0].char,p=n.pl[1].char,m=new st(-Ce(c),0,-Tt(c)),_=new st(-Tt(c),0,Ce(c)),v=new st(u,oe+1.27+.02*Ce(a*4.9),h).addScaledVector(_,.52);n.pl[0].ikf=g=>{g.ik.L=n.root.localToWorld(v.clone().addScaledVector(m,-.03)),g.ik.R=p.world("chest").addScaledVector(m,.1).addScaledVector(_,-.1)},n.pl[1].ikf=g=>{g.ik.R=n.root.localToWorld(v.clone().addScaledVector(m,.03)),g.ik.L=f.world("uarmR").addScaledVector(m,-.03).add(new st(0,.07,0))}}if(i.bt>=0){i.bt+=e;let a=t.stop?Bt(2.4,10-(i.bt-22)*.4):10;i.bz+=a*e,i.berg.visible=!0,i.berg.position.set(51,2,i.bz)}for(let a of i.ice)if(a.t+=e,a.t<1.35)a.m.position.y=oe+34*(1-(a.t/1.35)**2),a.m.rotation.x+=e*4,a.s.material.opacity=Tn(.55,a.t);else if(a.hit)a.t>1.35&&(a.m.position.y=Bt(oe+.12,a.m.position.y-e*9));else{a.hit=1,a.s.visible=!1,le.play("snap",{v:.6}),d.shk=Bt(d.shk,.5);let o=new st(a.x,oe+.1,a.z);for(let c=0;c<26;c++)d.fx.emit(o,new st((Be()-.5)*5,Be()*4,(Be()-.5)*5),1,[.7,.85,.95],.7,.04,.16,-9,.4);for(let c of d.pl)if(c.ctl!=="net"&&fs(c.pos.x-a.x,c.pos.z-a.z)<1.05){c.cold=Bt(.12,c.cold-.3);let l=Math.atan2(c.pos.x-a.x,c.pos.z-a.z);c.vx=Ce(l)*6,c.vz=Tt(l)*6,le.play("heart")}}for(let a of n.pl)a.cold=Tn(1,a.cold+e*.03)},fx:{berg(n=-185){Br.bt=0,Br.bz=n},ice(n,e){for(let r of d.npcs)r.anim!=="scared"&&r.char.name!=="officer"&&(r.anim="scared",r.vel=3.2);let t=.35+Be()*.45,i=d.prop(Vl([t,t,t],Be()*9,2)),s=d.prop(zt(new Is(1,24),new _r({color:0,transparent:!0,opacity:0,depthWrite:!1}),n,oe+.02,e));s.rotation.x=-Ve/2,i.position.set(n,oe+34,e),Br.ice.push({m:i,s,x:n,z:e,t:0})},dstop(){for(let n of d.pl)n.ikf=null,n.anim=null,n.animHold=!1,n.mini?.end();d.pl[0].pos.set(10.6,oe,3.4),d.pl[1].pos.set(10.6,oe,4.6),d.pl[0].yaw=Ve,d.pl[1].yaw=0}},async script(n,e){let t=n.W;if(e<1){n.cue("tp",0,10.6,oe,58,0),n.cue("tp",1,10.6,oe,-32,Ve),n.cue("music","menu"),n.cue("cam",{w:1,p:[120,9,-260],p2:[70,14,-190],t0:[0,20,-60],t2:[0,22,-20],d:11,f:38,f2:46}),n.cue("fade",0,3),await n.wait(1.2),n.cue("title","SON S\u0130NYAL","14 N\u0130SAN 1912 \xB7 KUZEY ATLANT\u0130K"),await n.wait(5),await n.say("n","Deniz o gece cam gibiydi. \xD6yle durgundu ki y\u0131ld\u0131zlar iki kez parl\u0131yordu: bir g\xF6kte, bir suda."),n.cue("cam",{p:[26,27,30],p2:[22,24,-30],t0:[0,18,0],t2:[0,18,-50],d:15,f:50}),await n.say("n","D\xF6rt g\xFCnd\xFCr iki yabanc\u0131, geminin borular\u0131 \xFCzerinden birbirine Mors vuruyordu."),await n.say("n","A\u015Fa\u011F\u0131da, \u0131\u015F\u0131klar\u0131 yakan bir \xE7\u0131rak. Yukar\u0131da, karanl\u0131kla konu\u015Fmay\u0131 bilen bir telgraf\xE7\u0131."),await n.say("n","Y\xFCzlerini hi\xE7 g\xF6rmediler. Bu gece g\xF6receklerdi."),n.cue("fade",1,.8),await n.wait(.9),n.cue("cam",null),n.cue("fade",0,1.2),n.cue("clock","23:06"),n.set("st",1),n.pl.forEach(r=>{r.ctl==="ai"&&(r.follow=!1)}),n.obj("Nora i\u015Faret verecek. Filikalar\u0131n aras\u0131ndaki a\xE7\u0131kl\u0131ktan karanl\u0131\u011Fa bak.","Korkulu\u011Fun yan\u0131ndaki i\u015Faret fenerini al.",[12.9,oe,39],[12.9,oe,-35.8]);for(let r of n.pl)n.isAI(r.role)&&(r.auto=[r.role?[11,oe,-35.8]:[11,oe,39]]);let s=0;await n.until(r=>{for(let a of[0,1])n.isAI(a)&&!n.pl[a].auto?.length&&(s+=r,s>1&&n.set(a?"rN":"rE",1));return t.rN&&t.rE}),n.set("sig",0),n.set("sent",-1),n.obj("I\u015F\u0131\u011F\u0131n harflerini \xE7\xF6z.",'Fenerle "GEL" yaz.'),n.cue("mini",1,"send",{word:"GEL",title:"Fenerle g\xF6nder"}),n.cue("mini",0,"recv",{word:"GEL"}),await n.until(()=>t.sig>=3),await n.wait(.6),n.cue("mini",1,null),n.cue("mini",0,null),n.set("ld",1),n.set("lamp",0),await n.say(0,'G\u2026 E\u2026 L. "Gel." Demek oradas\u0131n.'),n.obj("G\xFCvertenin ortas\u0131nda Nora ile bulu\u015F.","G\xFCvertenin ortas\u0131nda Elias ile bulu\u015F.",[10.6,oe,4]);for(let r of n.pl)n.isAI(r.role)&&(r.auto=[[10.6,oe,r.role?1:7]]);await n.until(()=>n.both(r=>fs(r.pos.x-10.6,r.pos.z-4)<4.2)),n.ckpt(1)}else n.cue("tp",0,10.6,oe,6,0),n.cue("tp",1,10.6,oe,2,Ve),n.cue("fade",0,1),n.cue("clock","23:14"),n.set("ld",1);if(n.pl.forEach(s=>{s.auto=null,s.follow=!0}),n.obj(""),e<2){n.cue("music","love"),n.cue("tp",0,10.6,oe,5.1,0),n.cue("tp",1,10.6,oe,3.2,Ve);let s={follow:0,off:[1,.42,-2],off2:[.8,.4,-1.75],d:9,f:23,dof:.6},r={follow:1,off:[.95,.35,2],off2:[.8,.34,1.75],d:9,f:23,dof:.6},a={p:[14,oe+1.5,7.6],p2:[13.4,oe+1.5,6.6],t0:[10.6,oe+1.35,4.1],d:12,f:32,dof:.4,fill:.08};n.cam(a),await n.say(1,"K\u0131sa, uzun, k\u0131sa, k\u0131sa\u2026"),n.cam(s),await n.say(0,"\u2026L harfi. En \xE7ok L\u2019lerinden tan\u0131r\u0131m seni. Sonuncuyu hep geciktirirsin."),n.cam(r),await n.say(1,"Demek d\xF6rt g\xFCnd\xFCr borular\u0131ma vuran adam sensin. Daha ya\u015Fl\u0131 bekliyordum."),n.cam(s),await n.say(0,"Ben de daha uzun. Elias Marsh. Bu gemide on bin ampul var; yan\u0131yorlarsa biraz benim y\xFCz\xFCmden."),n.cam(r),await n.say(1,"Nora Vale. New York\u2019ta bir telsiz istasyonunda i\u015F bekliyor beni. Kad\u0131n almay\u0131z dediler. Ad\u0131m\u0131 N. Vale diye yazd\u0131m."),n.cam(s);let o=await n.choice(0,"Nora\u2019ya ne dersin?",['"Geldi\u011Finde y\xFCzlerini g\xF6rmek isterdim."','"Onlar kaybeder. Ben senden iyisini duymad\u0131m."','"Ya istasyon seni kabul etmezse?"']);await n.say(0,["Kap\u0131dan girdi\u011Fin an y\xFCzlerini g\xF6rmek isterdim.","\u0130nanmazlarsa onlar kaybeder. Senden temiz vuran birini duymad\u0131m.","Peki ya kap\u0131y\u0131 kapat\u0131rlarsa?"][o]),n.cam(r),await n.say(1,["O zaman New York\u2019ta in. Kap\u0131n\u0131n kar\u015F\u0131s\u0131nda dur.","Bunu boruya vurman yeterdi. Ama y\xFCz\xFCme s\xF6ylemen daha g\xFCzel.","O zaman cam\u0131 \xE7alar\u0131m. Mors\u2019la. A\xE7ana kadar."][o]),n.cue("smile",1,.9),n.cue("sfx","bell",{v:0}),n.cam(a),await n.say(1,"Dinle. Salonda son vals ba\u015Flad\u0131.");let c=await n.choice(1,"Elias\u2019a ne dersin?",['"Dans etmeyi bilir misin, elektrik\xE7i?"','"Borulara vurdu\u011Fun gibi mi dans edersin?"']);await n.say(1,["Dans etmeyi bilir misin, elektrik\xE7i?","Borulara vurdu\u011Fun gibi dans ediyorsan ayaklar\u0131m tehlikede."][c]),await n.say(0,"Hay\u0131r. Ama ritmi iyi tutar\u0131m."),n.cue("smile",0,.8),n.cue("music","waltz"),n.set("dance",1),n.cue("cam",{orb:[10.4,oe+1.15,4],r:4.1,hgt:.75,sp:.16,a0:1.2,f:36,d:999,hud:1,dof:.35}),n.cue("mini",0,"dance",{beats:78}),n.cue("mini",1,"dance",{beats:78});let l=0;await n.until(u=>(l+=u)>75||t.d0!=null&&t.d1!=null),d.carry={...d.carry,dance:((t.d0||.5)+(t.d1||.5))/2},n.set("dance",0),n.cue("dstop"),n.cue("music","love"),n.cam({...a,p:[12.9,oe+1.5,6.2],p2:[12.6,oe+1.5,5.6]}),await n.say(1,d.carry.dance>.7?"Yalan s\xF6yledin. Dans etmeyi biliyorsun.":"Ayaklar\u0131m kurtuldu. K\u0131l pay\u0131."),await n.say(0,"Nora\u2026 Yar\u0131n gece de ayn\u0131 saatte, burada\u2014"),n.ckpt(2)}else n.cue("tp",0,10.6,oe,3.4,Ve),n.cue("tp",1,10.6,oe,4.6,0);n.cue("music",null);for(let s=0;s<3;s++)n.cue("sfx","bell",{}),await n.wait(.75);n.cue("clock","23:40"),n.cue("berg",-420),n.cam({p:[-3,24,-46],p2:[-3,23.6,-50],t0:[22,17,-160],d:6,f:46}),n.cue("music","dread"),await n.wait(1.2),await n.say("n","\xDC\xE7 \xE7an. Tam ileride bir \u015Fey var."),n.cue("berg",-196),n.cam({w:1,p:[104,7,-232],p2:[112,7,-214],t0:[26,17,-150],t2:[26,17,-130],d:6.5,f:50}),n.cue("sfx","groan",{v:1.2}),await n.wait(5.2),n.cue("berg",-96),n.cam({p:[5.4,oe+2.1,9],p2:[6,oe+1.9,7.5],t0:[20,oe+6,-46],t2:[25,oe+8,-20],d:6,f:62}),await n.wait(1.6),n.cue("sfx","crash",{}),n.cue("shake",1.3),await n.say(0,"Tutun!",1.6),await n.wait(1.8),n.cue("cam",null),n.cue("music","tension"),n.obj("Buz d\xFC\u015F\xFCyor! G\xF6lgelerden ka\xE7.","Buz d\xFC\u015F\xFCyor! G\xF6lgelerden ka\xE7.");for(let s=0;s<30;s++){let r=n.pl[s%2],a=s%3===0?0:1;n.cue("ice",In(r.pos.x+(Be()-.5)*5*a+r.vx*.5,-13,13),In(r.pos.z+(Be()-.5)*5*a+(r.vz||0)*.7,-60,78)),s%4===0&&(n.cue("shake",.55),n.cue("sfx","groan",{v:.7})),await n.wait(Bt(.32,.95-s*.022))}await n.wait(1.8),n.cue("music","dread"),n.set("stop",1),n.cue("loop","engine",0),n.obj(""),await n.say("n","Sonra makineler sustu. D\xF6rt g\xFCnd\xFCr ilk kez."),await n.say(1,"Duyuyor musun? Hi\xE7bir \u015Fey duymuyorum."),await n.say(0,"Motorlar durdu. A\u015Fa\u011F\u0131da Tomas var, alt\u0131nc\u0131 kazanda. Lambalar s\xF6nerse merdiveni bulamazlar.");let i=await n.choice(1,"Elias a\u015Fa\u011F\u0131 iniyor.",['"Tek ba\u015F\u0131na inmiyorsun."','"Karanl\u0131kta kimin sesini takip edeceksin?"']);await n.say(1,["Tek ba\u015F\u0131na inmiyorsun.","Karanl\u0131kta kimin sesini takip edeceksin? Geliyorum."][i]),n.cue("fade",1,1.4),await n.wait(1.6),d.start(2,0)}},hd=(n,e,t,i=0,s=0)=>{d.flood.mesh.visible=!0,d.flood.mesh.scale.set(e,1,t),d.flood.mesh.position.set(s,n,i)},Rb=(n,e,t=1.4)=>{n.upd=i=>{let s=d.pl[e],r=s.trail,a=r.length>4?r[Bt(0,r.length-4)]:s.pos,o=fs(s.pos.x-i.pos.x,s.pos.z-i.pos.z);i.vel=o>5?4:1.9,o>t?i.path=[[a.x,a.y,a.z]]:i.path=null,o>14&&i.pos.copy(a)}},dd=(n,e,t="wl")=>{let i=n.W[t];i!=null&&(n.flood.mesh.position.y=it(n.flood.mesh.position.y,i,2.2,e))},fd=(n,e,t)=>{for(let i of n)if(!(i.on&&!i.on(e)))for(i.a=(i.a||0)+t*(i.n||60);i.a>1;){i.a--;let s=e.root.localToWorld(new st(...i.p));d.fx.emit(s,new st(i.v[0]+(Be()-.5)*1.4,i.v[1]+(Be()-.5)*1.4,i.v[2]+(Be()-.5)*1.4),1.1,[.5,.62,.68],.5,.09,.55,-9,.25)}},ad={pack:"boiler",name:"Alt\u0131nc\u0131 Kazan Dairesi",amb:[.008,.008,.009],ambUp:[.011,.011,.013],fog:[.013,.011,.011,.0085],expo:2.35,emberK:.42,layer:[3.2,1,.17],env:[0,2.2,17],mat:"iron",ceil:8.4,dist:2.5,lampK:.85,loops:{fire:.6,rush:.5,room:.3},caus:.8,inter:[{id:"v0",t:"hold",p:"valve0",st:[9.05,19.35],r:1.7,anim:"crank",txt:"Vanay\u0131 \xE7evir",on:n=>n.W.st===1,prog:n=>(n.W.vp||0)/6,ik:(n,e)=>[[9.35,1.3+.24*Ce(e),19.35+.24*Tt(e)],[9.35,1.3-.24*Ce(e),19.35-.24*Tt(e)]]},{id:"v1",t:"hold",p:"valve1",st:[-9.05,19.35],r:1.7,anim:"crank",txt:"Vanay\u0131 \xE7evir",on:n=>n.W.st===1,prog:n=>(n.W.vp||0)/6,ik:(n,e)=>[[-9.35,1.3+.24*Ce(e),19.35-.24*Tt(e)],[-9.35,1.3-.24*Ce(e),19.35+.24*Tt(e)]]},{id:"lift",t:"hold",p:[-5,1,29.6],st:[-5,29.75],face:[0,1],r:1.5,anim:"lift",txt:"Kiri\u015Fi kald\u0131r",on:n=>n.W.st===2,prog:n=>(n.W.bp||0)/4,ik:()=>[[-5.28,.74,30.42],[-4.72,.74,30.42]]},{id:"pull",t:"hold",p:[-6.9,1,31.9],st:[-6.95,31.6],face:[.6,-.5],r:1.5,anim:"pull",txt:"Tomas\u2019\u0131 \xE7ek",on:n=>n.W.st===2,prog:n=>(n.W.bp||0)/4},{id:"lev1",t:"hold",p:[1.75,1.2,33.3],st:[1.75,32.9],face:[0,1],r:1.3,anim:"pull",txt:"Kap\u0131 kolunu tut",on:n=>n.W.st===3,ik:()=>[[1.71,1.18,33.46],[1.79,1.36,33.46]]},{id:"lev2",t:"hold",p:[-1.75,1.2,35],st:[-1.75,35.4],face:[0,-1],r:1.4,anim:"pull",txt:"Di\u011Fer taraftaki kolu tut",on:n=>n.W.st===3,ik:()=>[[-1.71,1.18,34.84],[-1.79,1.36,34.84]]},{id:"exit",t:"tap",p:[0,6.4,48.6],r:2,txt:"Koridora \xE7\u0131k",on:n=>n.W.st===4}],act(n,e,t){$s(n,e,t),n==="exit"&&d.set("out",1)},async setup(n){let e=ad;hd(-.05,30,60,25),e.vw=[9.35,-9.35].map(i=>{let s=n.prop(new It);s.add(zt(new Zi(.24,.022,10,28),ut("red")));for(let o=0;o<3;o++)s.add(Ys(Ht(.46,.03,.03,ut("red"),0,0,0),0,0,o*Ve/3));let r=n.prop(new It);r.add(s),r.rotation.y=Ve/2,r.position.set(i,1.3,19.35);let a=zt(new Cn(.03,.03,.5,10),ut("iron"),i+(i>0?.25:-.25),1.3,19.35);return a.rotation.z=Ve/2,n.prop(a),s}),n.flood.u.uDeep.value.set(.0035,.0045,.004),e.door=n.prop(new It),e.door.add(Ht(2.1,2.3,.14,ut("iron"),0,1.15,0));for(let i=0;i<5;i++)e.door.add(Ht(2.1,.09,.2,ut("iron"),0,.2+i*.48,0));e.door.position.set(0,2.2,34.06),e.beam=n.prop(Ys(Ht(3.4,.26,.26,ut("iron"),-5,.5,30.6),0,.15,.14));for(let[i,s,r]of[[1.75,33.55,1],[-1.75,34.75,1]]){n.prop(Ht(.3,1,.2,ut("iron"),i,.5,s));let a=n.prop(Ht(.05,.55,.05,ut("red"),i,1.25,s));e["l"+(i>0?1:2)]=a}let t=await n.npc("tomas","stoker",[-6.2,0,30.9],.9,{anim:"trapped",speak:"s"});await n.npc("st1","stoker",[2.2,0,16],0,{tint:[.8,.8,.8]}),e.jets=[{p:[10.7,1.2,6.5],v:[-7,2,0],n:120},{p:[10.7,1.5,22],v:[-6.5,1,0],n:90,on:i=>i.W.st>=2}],n.dyn.push({p:new st(0,3.2,33),c:[1,.1,.05],w:40,d:9}),e.al=n.dyn[n.dyn.length-1]},update(n,e){let t=n.W,i=ad;if(dd(n,e),fd(i.jets,n,e),i.vw.forEach((a,o)=>{n.holds("v"+o)&&(a.rotation.z+=e*4)}),t.st===1||t.st==null){for(let a of[-3.1,3.1])for(let o=0;o<2;o++)Be()<e*50&&n.steam([a+(Be()-.5)*.6,.4+Be()*1.2,21.2],[0,1.2,0],1,.5);for(let a of n.pl)a.ctl!=="net"&&a.pos.z>20.4&&a.pos.z<22&&En(En(a.pos.x)-3.1)<1.2&&(a.cold=Bt(.1,a.cold-e*.5),a.vz=-5)}i.beam.position.y=it(i.beam.position.y,.5+((t.bp||0)>0?.32:0),6,e);let s=t.door??2.2;i.door.position.y=it(i.door.position.y,s,9,e),n.lv.dynB.door=s<2.1?[-1.1,s,33.95,1.1,2.6,34.2]:null,i.al.w=t.st>=3?26*(Ce(n.T*7)*.5+.5):0,Ae.uPow.value.z=t.st>=3?Ce(n.T*7)*.5+.5:0;let r=(t.wl||0)>.5?.55+.45*(Ce(n.T*23)*Ce(n.T*7.1)>-.4?1:.2):1;Ae.uPow.value.x=it(Ae.uPow.value.x,r,14,e),Ae.uPow.value.y=it(Ae.uPow.value.y,In(1.15-(t.wl||0)*.55,.12,1)*(.9+.1*Ce(n.T*9)),4,e),i.l1.rotation.x=n.holds("lev1")?.7:-.5,i.l2.rotation.x=n.holds("lev2")?-.7:.5;for(let a of n.pl)a.cold=Tn(1,a.cold+e*.05);n.flood.u.uChaos.value=.1},host(n,e){let t=n.W;if(t.st!=null){if(t.st<4?(n.set("wl",(t.wl??.07)+e*(t.st===3?.0085:.0052)),t.wl>1.85&&n.fail("Su kap\u0131dan \xF6nce davrand\u0131.")):n.set("wl",Tn(4.2,t.wl+e*.05)),t.st===1){let i=n.holds("v0")+n.holds("v1");n.set("vp",In((t.vp||0)+(i===2?e:-e*.7),0,6)),i&&Be()<e*4&&n.cue("sfx","ratchet",{})}if(t.st===2){let i=n.holds("lift")+n.holds("pull");n.set("bp",In((t.bp||0)+(i===2?e:-e),0,4))}if(t.st===3){let i=n.holds("lev1")+n.holds("lev2"),s=In((t.door??2.2)+(i?.9:-.34)*e,0,2.2);n.set("door",s)}}},async script(n,e){let t=n.W;n.cue("tp",0,1.5,0,17.6,Ve/2),n.cue("tp",1,-1.3,0,16.9,-Ve/2),n.cue("music","dread"),n.cue("clock","23:52"),e<1?(n.cue("cam",{p:[8.4,3.6,20],p2:[5.2,2.3,18.8],t0:[-5,1.6,13],t2:[-5,1.2,15],d:9,f:58}),n.cue("fade",0,1.6),n.cue("title","Alt\u0131nc\u0131 Kazan Dairesi","B\xD6L\xDCM 2"),await n.wait(3.4),await n.say("n","Suyun on metre alt\u0131nda, geminin kalbi h\xE2l\xE2 yan\u0131yordu."),n.cam({p:[-4,2.2,14.6],p2:[-2,1.9,15.4],t0:[10.7,1.4,6.5],d:5,f:55}),await n.say(0,"Su\u2026 Sancak bordas\u0131 boydan boya a\xE7\u0131lm\u0131\u015F!"),await n.say("s","Elias! Buraday\u0131m! Kiri\u015Fin alt\u0131nda, kap\u0131n\u0131n dibinde!"),n.cam(null),n.ckpt(1)):n.cue("fade",0,1),e<2?(n.cue("music","tension"),n.set("st",1),n.obj("Buhar ge\xE7idi kapatm\u0131\u015F. \u0130ki vanay\u0131 ayn\u0131 anda \xE7evirin.","Buhar ge\xE7idi kapatm\u0131\u015F. \u0130ki vanay\u0131 ayn\u0131 anda \xE7evirin.","valve0","valve1"),await n.until(()=>t.vp>=6),n.cue("sfx","clank",{}),n.cue("loop","steam",0)):n.set("wl",e>2?.55:.35),e<3?(n.set("st",2),e<2&&n.ckpt(2),n.obj("Tomas\u2019\u0131 kurtar: biri kald\u0131rs\u0131n, biri \xE7eksin.","Tomas\u2019\u0131 kurtar: biri kald\u0131rs\u0131n, biri \xE7eksin.",[-5,0,29.8],[-6.9,0,31.7]),await n.say("s","Baca\u011F\u0131m! K\u0131p\u0131rdam\u0131yor!",2),await n.until(()=>t.bp>=4),n.cue("nanim","tomas","idle"),n.cue("sfx","crash",{v:.4}),n.cue("ntp","tomas",[-4.4,0,32],-1.2),await n.say("s","K\xF6pr\xFC kap\u0131lar\u0131 indiriyor! Kapan\u0131rsa buras\u0131 mezar olur!"),n.ckpt(3)):(n.cue("tp",0,-1,0,31.4,Ve),n.cue("tp",1,-2,0,31,Ve),n.cue("nanim","tomas","idle"),n.cue("ntp","tomas",[-4.4,0,32],-1.2),n.set("bp",4)),n.cue("music","tension"),n.set("st",3),n.set("door",2.2),n.cue("sfx","whistle",{}),n.cue("shake",.6),n.obj("Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.","Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.","lev1","lev1"),n.obj("Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.","Kap\u0131 iniyor! Kolu tut, di\u011Feri ge\xE7sin. Sonra kar\u015F\u0131daki kol seni ge\xE7irir.",[1.75,0,33.3],[1.75,0,33.3]);let i=0;await n.until(()=>{!i&&(t.door??0)>1.7&&n.holds("lev1")+n.holds("lev2")&&(i=1,n.cue("npath","tomas",[[0,0,32.6],[0,0,36],[2.6,0,37]],2.4));let s=n.pl.map(r=>r.pos.z>34.5);return s[0]!==s[1]&&!n._mk&&(n._mk=1,n.objs&&n.cue("obj",s[0]?"Kar\u015F\u0131daki kolu tut, Nora ge\xE7sin!":"Nora kolu tutacak. Kap\u0131dan ge\xE7!",s[1]?"Kar\u015F\u0131daki kolu tut, Elias ge\xE7sin!":"Elias kolu tutacak. Kap\u0131dan ge\xE7!",s[0]?[-1.75,0,35]:[0,0,35],s[1]?[-1.75,0,35]:[0,0,35])),s[0]&&s[1]}),n._mk=0,i||n.cue("ntp","tomas",[2.6,0,37],0),await n.wait(.5),n.set("st",4),n.set("door",0),await n.wait(.7),n.cue("sfx","crash",{}),n.cue("shake",1),n.pl.forEach(s=>s.hold=null),n.obj("Merdivenden yukar\u0131!","Merdivenden yukar\u0131!","exit"),await n.say("s","Kap\u0131 tuttu. \u015Eimdilik. Yukar\u0131, yukar\u0131!"),n.cue("npath","tomas",[[0,0,38],[0,5.6,46.8],[2.4,5.6,48.6]],2.2),d.carry={...d.carry,tomas:1},await n.until(()=>t.out),n.cue("music","dread"),await n.say("s","Be\u015Finci de su al\u0131yor. Alt\u0131nc\u0131, be\u015Finci\u2026 B\xF6lme b\xF6lme doluyoruz, Elias."),await n.say(0,"Ka\xE7 b\xF6lme?"),await n.say("s","Be\u015F. Bu gemi d\xF6rd\xFCyle y\xFCzer. Be\u015Fiyle\u2026"),await n.say(1,"O zaman herkesi uyand\u0131rmal\u0131y\u0131z."),n.cue("fade",1,1.2),await n.wait(1.4),d.start(3,0)}},Gl={pack:"corridor",name:"Alt Koridor",amb:[.009,.009,.008],ambUp:[.013,.012,.01],fog:[.014,.015,.014,.022],expo:1.7,envI:.38,layer:[1,.32,1],env:[0,1.4,30],mat:"wood",ceil:n=>n.z>62.2?5.2:2.22,dist:1.9,lampK:.9,loops:{rush:.35,room:.4},caus:.9,cold:!0,inter:[{id:"kid",t:"tap",p:[4.1,1,9],r:1.7,txt:"Elini uzat",on:n=>!n.W.kid&&n.W.st>=1},{id:"brk",t:"tap",p:"breaker",r:1.5,txt:"\u015Ealteri indir",on:n=>!n.W.brk},{id:"crank",t:"hold",p:"crank",st:[-1.05,35],face:[-1,0],r:1.4,anim:"crank",txt:"Kafesi kald\u0131r",on:n=>n.W.st===2,prog:n=>(n.W.gate||0)/2.1,ik:(n,e)=>[[-1.5,1.15+.2*Ce(e),35+.2*Tt(e)],[-1.5,1.15-.2*Ce(e),35-.2*Tt(e)]]},{id:"latch",t:"hold",p:"latch",st:[1.05,37],face:[1,0],r:1.4,anim:"pull",txt:"Mandal\u0131 tut",on:n=>n.W.st===2,prog:n=>(n.W.gate||0)/2.1},{id:"cab",t:"hold",multi:1,p:[-1.5,1,44],st:[-1,44],r:1.7,anim:"pull",txt:"Dolab\u0131 birlikte \xE7ek",on:n=>n.W.st===3,prog:n=>(n.W.cp2||0)/3.5},{id:"belts",t:"tap",p:[4.2,1,49],r:1.7,txt:"Can yeleklerini al",on:n=>n.W.st>=3&&!n.W.belts}],act(n,e,t){$s(n,e,t),n==="kid"&&d.set("kid",e+1),n==="brk"&&(d.set("brk",1),d.cue("sfx","switch",{})),n==="belts"&&(d.set("belts",1),d.cue("belts"))},fx:{belts(){for(let n of d.pl)n.char.belt||os(n.char);le.play("ok")},wave(){Gl.wz=27}},async setup(n){let e=Gl;e.wz=null,hd(0,14,80,32),n.flood.u.uDeep.value.set(.004,.007,.007),e.gate=n.prop(new It);for(let s=0;s<13;s++)e.gate.add(zt(new Cn(.018,.018,2.25,8),ut("iron"),-1.62+s*.27,1.12,0));for(let s of[.1,1.1,2.2])e.gate.add(Ht(3.4,.06,.05,ut("iron"),0,s,0));e.gate.position.z=36,e.wh=[n.prop(Ys(zt(new Zi(.2,.022,8,24),ut("red"),-1.5,1.15,35),0,Ve/2,0)),n.prop(Ys(Ht(.06,.4,.06,ut("red"),1.6,1.15,37),0,0,.4))],e.cab=n.prop(Ht(.5,1.9,1.1,ut("oak"),-1.7,.95,44)),e.wire=n.prop(Ys(zt(new Cn(.02,.02,2.2,8),ut("black"),.4,1.2,19),.15,0,.35)),e.wl=Gr([.2,.4,19],[.6,.8,1],0,7),e.wv=n.prop(new It);let t=sn({color:"#22383c",rough:.15}),i=zt(new Ji(1,24,14),t);i.scale.set(2,1.9,1.2),e.wv.add(i),e.wv.visible=!1,await n.npc("mira","child",[4.4,0,9.6],2.4,{anim:"scared",speak:"c"}),await n.npc("hollis","lady",[-4.1,0,44.5],-1.5,{anim:"scared",speak:"l"}),await n.npc("wren","gent",[-3.7,0,43.4],-1.7,{anim:"scared",speak:"g",tint:[1.3,1.1,.8]}),e.jets=[{p:[-1.7,1.4,27],v:[4.5,1,0],n:50},{p:[1.7,.9,14],v:[-4,1.5,0],n:40},{p:[1.7,1.6,54],v:[-5,.5,0],n:70,on:s=>s.W.wave}]},update(n,e){let t=n.W,i=Gl;dd(n,e),fd(i.jets,n,e);let s=t.el&&!t.brk;if(i.wl.w=s?50*(.4+Be()):0,s){Be()<e*22&&(n.sparks([.1,.25,19],10),Be()<.5&&le.play("spark",{v:.5}));for(let l of n.pl)l.ctl!=="net"&&En(l.pos.z-19)<1.05&&En(l.pos.x)<1.8&&(l.cold=Bt(0,l.cold-e*2.2),l.vz=(l.pos.z<19?-1:1)*7,n.shk=.7)}let r=t.gate||0;i.gate.position.y=it(i.gate.position.y,r,10,e),n.lv.dynB.gate=r<1.7?[-1.8,r,35.9,1.8,2.5,36.1]:null,i.wh[0].rotation.x=r*4;let a=t.cp2||0;i.cab.position.z=it(i.cab.position.z,44+a*.42,8,e),n.lv.dynB.cab=t.st>=4?null:[-1.95,0,43.4,-1.45,1.9,44.6],t.st>=4&&(i.cab.position.x=it(i.cab.position.x,-1.45,3,e));let o=t.wave?Ce(n.T*31)*Ce(n.T*11)>.1?1:.15:Ce(n.T*17)*Ce(n.T*5.3)*Ce(n.T*1.7)>.55?.3:1;if(Ae.uPow.value.x=it(Ae.uPow.value.x,o*(t.brk?.8:1),20,e),i.wz!=null){i.wz=t.wz??i.wz,i._z=it(i._z??27,i.wz,8,e),i.wv.visible=!0,i.wv.position.set(0,.4,i._z);for(let l=0;l<9;l++){let u=new st((Be()-.5)*3.4,.4+Be()*1.5,i._z+1);d.fx.emit(u,new st((Be()-.5)*2,Be()*2,3.5+Be()*2.5),.6,[.15,.2,.22],.5,.05,.3,-6,.3)}n.shk=Bt(n.shk,.45),n.flood.u.uChaos.value=1.2}else n.flood.u.uChaos.value=.25;for(let l of n.pl)l.cold=Tn(1,l.cold+e*.06),l.ctl!=="net"&&l.cold<=.02&&n.host&&n.fail("Ak\u0131m, sudan h\u0131zl\u0131yd\u0131.");let c=n.npcs.find(l=>l.name==="mira");if(t.wave)for(let l of n.pl)l.ctl==="ai"&&!l.auto&&l.pos.y<1&&(l.auto=[[0,0,61],[0,2.8,67]],l.autoRun=!0);c&&t.kid&&!c.f&&(c.f=1,c.anim="idle",Rb(c,t.kid-1,1.1),c.vel=2)},host(n,e){let t=n.W;if(t.st==null)return;n._e=(n._e||0)+e;let i=n._e%3.6;if(n.set("el",i<1.7?1:0),n.set("wl",Tn(t.wave?.34:1.3,(t.wl??.05)+e*(t.wave?0:.0022))),t.st===2){let s=n.holds("crank")+n.holds("latch");n.set("gate",In((t.gate||0)+(s?.75:-.8)*e,0,2.1)),s&&Be()<e*6&&n.cue("sfx","ratchet",{})}if(t.st===3&&n.set("cp2",In((t.cp2||0)+(n.holds("cab")===2?e:-e*.6),0,3.5)),t.wave){n.set("wz",t.wz+e*3.1);let s=Tn(...n.pl.map(r=>r.pos.y>1?99:r.pos.z));t.wz>s+.4&&n.fail("Dalga onlar\u0131 merdivene varmadan yakalad\u0131.")}},async script(n,e){let t=n.W;if(n.cue("clock","00:18"),e<1){n.cue("tp",0,.6,0,2,Ve),n.cue("tp",1,-.6,0,2.4,Ve),n.cue("music","dread"),n.cue("cam",{p:[0,1.2,58],p2:[0,1,48],t0:[0,1.1,0],d:7,f:50}),n.cue("fade",0,1.5),n.cue("title","Alt Koridor","B\xD6L\xDCM 3"),await n.wait(5),await n.say("n","\xDC\xE7\xFCnc\xFC mevkide kimse kimseyi uyand\u0131rmam\u0131\u015Ft\u0131."),n.cam(null),n.set("st",1),n.obj("Koridor boyunca ilerle.","Koridor boyunca ilerle.",[0,0,17]),await n.say("c","Anne? Anne, su geliyor!"),n.obj("\xC7ocu\u011Fun sesi sa\u011Fdaki kamaradan geliyor.","\xC7ocu\u011Fun sesi sa\u011Fdaki kamaradan geliyor.",[4,0,9]),await n.until(()=>t.kid);let i=t.kid-1;await n.say(i,"Buraday\u0131z. Ad\u0131n ne senin?"),await n.say("c","Mira. I\u015F\u0131klar korkuyor, bak titriyorlar."),await n.say(0,'Korkmuyorlar Mira. G\xF6z k\u0131rp\u0131yorlar. "Bu taraftan" diyorlar.')}else n.cue("tp",0,.6,0,e>=2?40:32,Ve),n.cue("tp",1,-.6,0,e>=2?40.6:32.6,Ve),n.set("kid",2),n.set("brk",1),n.cue("fade",0,1),n.cue("ntp","mira",[0,0,e>=2?39:31],Ve),n.set("st",1),n.set("wl",.15),e>=2&&n.set("gate",2.1);if(e<1&&(n.cue("music","tension"),n.obj("Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ko\u015F, soldaki \u015Falteri indir.","Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ko\u015F, \u015Falteri indir.",[0,0,19]),n.obj("Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ge\xE7, sa\u011Fdaki \u015Falteri indir.","Suda elektrik var! K\u0131v\u0131lc\u0131m kesilince ge\xE7, sa\u011Fdaki \u015Falteri indir.",[4.2,0,23]),await n.until(()=>t.brk),await n.say(0,"Ak\u0131m kesildi. Ge\xE7ebiliriz."),n.ckpt(1)),e<2&&(n.set("st",2),n.obj("Kafes kap\u0131 kilitli. Biri \xE7ark\u0131 tutsun, di\u011Feri ge\xE7ip mandal\u0131 tutsun.","Kafes kap\u0131 kilitli. Biri \xE7ark\u0131 tutsun, di\u011Feri ge\xE7ip mandal\u0131 tutsun.","crank"),await n.until(()=>n.both(i=>i.pos.z>36.5)),n.set("st",2.5),n.set("gate",2.1),n.cue("sfx","clank",{}),n.ckpt(2)),e<3){if(n.set("st",3),await n.say("l","\u0130mdat! Kap\u0131 a\xE7\u0131lm\u0131yor, dolap devrildi!"),n.obj("Dolab\u0131 birlikte \xE7ekin.","Dolab\u0131 birlikte \xE7ekin.",[-1.4,0,44]),await n.until(()=>t.cp2>=3.5),n.set("st",4),n.cue("sfx","crash",{v:.35}),n.cue("nanim","hollis","idle"),n.cue("nanim","wren","idle"),n.cue("npath","hollis",[[-2,0,44],[0,0,45],[0,0,61],[0,2.8,66.3],[-.9,2.8,67.6]],2.4),n.cue("npath","wren",[[-2,0,44],[.4,0,46],[.4,0,61],[0,2.8,66.3],[.9,2.8,67.6]],2.4),await n.say("g","Tanr\u0131 sizden raz\u0131 olsun! Merdiven \u015Fu tarafta!"),d.carry={...d.carry,saved:3},!t.belts){n.obj("Sa\u011Fdaki dolapta can yelekleri var.","Sa\u011Fdaki dolapta can yelekleri var.",[4.2,0,49]);let i=0;await n.until(s=>(i+=s)>28||t.belts)}d.carry={...d.carry,belts:!!t.belts},n.ckpt(3)}else n.set("st",4),n.set("cp2",3.5),t.carry.belts&&(n.set("belts",1),n.cue("belts")),n.cue("tp",0,.6,0,46,Ve),n.cue("tp",1,-.6,0,46,Ve),n.cue("ntp","mira",[0,0,47],Ve),n.cue("nanim","hollis","idle"),n.cue("nanim","wren","idle"),n.cue("ntp","hollis",[-.9,2.8,67.6]),n.cue("ntp","wren",[.9,2.8,67.6]);n.cue("shake",1.1),n.cue("sfx","groan",{v:1.3}),n.cue("music",null),await n.wait(1.4),n.cam({p:[0,1.6,46],p2:[0,1.5,44],t0:[0,1,20],d:2.6,f:46}),n.cue("sfx","crash",{}),n.cue("wave"),n.set("wz",14),await n.say(1,"Perde dayanmad\u0131. KO\u015E!",2),n.cam(null),n.cue("music","tension"),n.obj("KO\u015E! Merdivene!","KO\u015E! Merdivene!","exit");for(let i of n.pl)i.pos.z<44&&n.cue("tp",i.role,i.role?-.6:.6,0,45,Ve);n.set("wz",29),n.set("wave",1),t.kid&&n.cue("npath","mira",[[0,0,60],[0,2.8,66.3]],4.4),await n.until(()=>n.both(i=>i.pos.y>2.2)),n.set("wave",0),n.cue("shake",1),n.cue("sfx","splash",{v:2}),n.cue("music","dread"),await n.wait(1),await n.say("c","Lambalar bizi ge\xE7irdi. G\xF6rd\xFCn m\xFC?"),await n.say(0,"G\xF6rd\xFCm."),n.cue("fade",1,1.2),await n.wait(1.4),d.start(4,0)}},Zm=["\u2600","\u263E","\u2605","\u2693","\u266A","\u2709"].map(n=>n+"\uFE0E"),od={pack:"stair",name:"B\xFCy\xFCk Merdiven",amb:[.01,.01,.012],ambUp:[.014,.014,.017],fog:[.012,.012,.014,.01],expo:1.25,layer:[.92,.1,1],env:[0,3.2,3],mat:"wood",dist:2.5,ceil:n=>n.y>4||En(n.x)<4.6&&n.z>-5.4&&n.z<4.6?7.9:4.2,lampK:.8,loops:{room:.4,crowd:.35},caus:.6,inter:[{id:"panel",who:0,t:"tap",p:[-8.3,1.2,-3.2],r:1.7,txt:"Devre panosunu a\xE7",on:n=>n.W.st===1},{id:"schema",who:1,t:"tap",p:[7.2,6,-7.8],r:1.9,txt:"\u015Eemay\u0131 oku",on:n=>n.W.st===1},{id:"t1",t:"tap",p:[-6.5,1,-6.9],r:1.9,txt:"Bayan Hollis\u2019le konu\u015F",on:n=>n.W.st===2&&!n.W.t1},{id:"t2",t:"tap",p:[7.3,1,-1.5],r:1.9,txt:"Bay Wren\u2019le konu\u015F",on:n=>n.W.st===2&&!n.W.t2},{id:"t3",t:"tap",p:[-6.5,5.8,-6.9],r:1.9,txt:"Subayla konu\u015F",on:n=>n.W.st===2&&!n.W.t3},{id:"deck",t:"tap",p:[7.6,5.8,6.6],r:1.9,txt:"Filika g\xFCvertesine \xE7\u0131k",on:n=>n.W.st===3}],act(n,e,t){$s(n,e,t),n==="panel"&&d.cue("mini",0,"panel",{sym:Zm}),n==="schema"&&d.cue("mini",1,"schema",{sym:Zm}),/^t\d/.test(n)&&!d.W[n]&&!d.W.tk&&d.set("tk",n+e),n==="deck"&&d.set("d"+e,1)},async setup(n){let e=od;hd(-.5,18.6,17.6,0),n.flood.mesh.visible=!1,n.flood.u.uDeep.value.set(.004,.008,.009),await n.npc("hollis","lady",[-6.8,0,-7.6],Ve,{speak:"l"}),await n.npc("wren","gent",[7.9,0,-1.5],Ve/2,{anim:"sit",speak:"g",tint:[1.3,1.1,.8]}),n.npcs[1].pos.y=0,await n.npc("ofc","officer",[-6.5,4.8,-7.6],Ve,{speak:"o"});let t=[["gent",[3.6,0,7],2.6],["lady",[-3.8,0,6.6],.6],["lady",[6.6,4.8,2],1.2],["gent",[-6,4.8,4.4],-2],["gent",[1.4,0,-.6+6.4],.3],["child",[-3.1,0,7.2],1]];for(let i=0;i<t.length*d.q.crowd;i++)await n.npc("x"+i,t[i][0],t[i][1],t[i][2],{tint:[.7+.2*i,1,.8+.1*i],anim:i%2?"scared":"idle"});e.jets=[{p:[8.8,1.5,6.6],v:[-6,1,0],n:110,on:i=>i.W.st===3},{p:[-8.8,1.5,6.6],v:[6,1,0],n:90,on:i=>i.W.st===3}]},update(n,e){let t=n.W,i=od;dd(n,e),t.st===3&&(n.flood.mesh.visible=!0,fd(i.jets,n,e));let s=t.pw??0,r=s>=1?t.st===3?Ce(n.T*19)*Ce(n.T*7)>-.2?1:.35:1:s+(Ce(n.T*21)*Ce(n.T*3.1)>.6?.12:0);Ae.uPow.value.x=it(Ae.uPow.value.x,r,s>=1?3:9,e),Ae.uLayer.value.y=it(Ae.uLayer.value.y,.16+.34*(1-In(r)),3,e);let a=t.tl||0;if(n.tilt[0]=it(n.tilt[0],-a,.8,e),t.gl){for(let o=0;o<2;o++)if(Be()<e*20){let c=new st((Be()-.5)*7,9.2,(Be()-.5)*6);d.fx.emit(c,new st(0,-1,0),1.4,[2,2.2,2.4],-1,.02,.02,-9,.1)}}t.st===3&&(n.flood.u.uChaos.value=.8)},host(n,e){let t=n.W;t.st===3&&(n.set("wl",(t.wl??-.3)+e*.052),t.wl>5.9&&n.fail("Su, kubbeye onlardan \xF6nce ula\u015Ft\u0131."))},async script(n,e){let t=n.W;if(n.cue("clock","00:55"),n.cue("tp",0,1.2,0,6.9,0),n.cue("tp",1,-1.2,0,6.9,0),n.set("pw",e>=1?1:.04),n.set("tl",.02),e<1){n.cue("music","dread"),n.cue("cam",{p:[0,1.5,7.9],p2:[0,2,5.4],t0:[0,3.4,-3],d:8,f:66}),n.cue("fade",0,1.6),n.cue("title","B\xFCy\xFCk Merdiven","B\xD6L\xDCM 4"),await n.wait(5.2),await n.say("o","Kimse k\u0131p\u0131rdamas\u0131n! I\u015F\u0131klar gelene kadar herkes oldu\u011Fu yerde kals\u0131n!"),await n.say(0,"Yukar\u0131y\u0131 besleyen hat d\xFC\u015Fm\xFC\u015F. Panoyu bulursam geri getiririm."),await n.say(1,"\u015Eema \xFCst katta as\u0131l\u0131d\u0131r. Ben okurum, sen \xE7evirirsin."),await n.say(0,"D\xF6rt g\xFCnd\xFCr yapt\u0131\u011F\u0131m\u0131z gibi."),n.cam(null),n.set("st",1),n.obj("Sol duvardaki devre panosuna git. Dizilimi Nora s\xF6yleyecek.","\xDCst kata \xE7\u0131k, elektrik \u015Femas\u0131n\u0131 bul ve Elias\u2019a anlat.",[-8.3,0,-3.2],[7.2,4.8,-7.8]),n.mode==="solo"&&n.active===0&&n.obj("Panoya git. Dizilimi g\xF6rmek i\xE7in Tab ile Nora\u2019ya ge\xE7 ve \xFCst kattaki \u015Femay\u0131 oku.","",[-8.3,0,-3.2],[7.2,4.8,-7.8]),n.pl.forEach(i=>i.follow=!1);for(let i=0;i<3;i++){let s;do s=1+Be()*62|0;while(s===(t.sw||0)||[...s.toString(2)].filter(a=>a==="1").length<2);n.set("goal",s),n.set("seen",0);let r=0;await n.until(a=>(n.isAI(1)&&n.mode!=="solo"&&(r+=a,r>3&&n.set("seen",1)),t.sw===t.goal)),n.set("pw",[.3,.6,1][i]),n.cue("sfx",i<2?"switch":"power",{}),n.cue("shake",.2),i<2?await n.say(1,["Bir hat geldi! \u015Eema de\u011Fi\u015Fti, tekrar bak\u0131yorum.","\u0130ki hat. Son bir dizilim kald\u0131!"][i],2.2):(n.cue("mini",0,null),n.cue("mini",1,null))}n.cue("music","love"),n.cam({p:[.6,6.5,4.3],p2:[.2,6,3],t0:[0,5.4,-4],t2:[0,8.3,-1.6],d:9,f:74}),await n.wait(2.6),await n.say("n","I\u015F\u0131k d\xF6nd\xFC. Ve bir an, sadece bir an, kimse korkmad\u0131."),await n.say("l","Kim yapt\u0131 bunu?"),await n.say(1,"Alt kattan bir elektrik\xE7i."),n.cam(null),n.ckpt(1)}else n.cue("fade",0,1);if(n.pl.forEach(i=>i.follow=!0),e<2){n.set("st",2);let i=0;n.obj("Yolcular\u0131 filikalara gitmeye ikna edin. (0/3)","Yolcular\u0131 filikalara gitmeye ikna edin. (0/3)",[-6.5,0,-6.9],[7.3,0,-1.5]);let s={t1:["l","Kabinim s\u0131cak, d\u0131\u015Far\u0131s\u0131 buz gibi. Bu gemi batmaz, herkes biliyor.",['"A\u015Fa\u011F\u0131dan geliyoruz. Su dizimizdeydi."','"Emir var han\u0131mefendi, itiraz etmeyin."','"Hakl\u0131s\u0131n\u0131z, bekleyin isterseniz."'],["O k\xFC\xE7\xFCk k\u0131z\u0131n ayakkab\u0131lar\u0131\u2026 s\u0131r\u0131ls\u0131klam. Peki. Mantomu al\u0131yorum.","Bana emir veremezsiniz! \u2026Kocam nerede? Onu bekleyece\u011Fim.","Tam da \xF6yle yapaca\u011F\u0131m."],0],t2:["g","Yerimi bir \xE7ocu\u011Fa verin. Ben ya\u015Fayaca\u011F\u0131m\u0131 ya\u015Fad\u0131m.",['"Filikada k\xFCrek \xE7ekecek adam laz\u0131m. \xC7ocuklar \xE7ekemez."','"Kahramanl\u0131k istemiyoruz."','"Nas\u0131l isterseniz."'],["K\xFCrek mi? Oxford\u2019da sekizinci k\xFCre\u011Fi \xE7ekerdim. Gidelim.","Siz gen\xE7ler\u2026 Ben kal\u0131yorum.","Te\u015Fekk\xFCr ederim."],0],t3:["o","Filikalar\u0131 dolu indirmeye halat dayanmaz. Yar\u0131m g\xF6nderiyorum.",['"Halatlar\u0131 ben kontrol ettim. Yetmi\u015F ki\u015Fiyi ta\u015F\u0131r."','"Siz bilirsiniz, efendim."','"O zaman bu insanlar \xF6l\xFCr."'],["Emin misin? \u2026Pek\xE2l\xE2. Dolu gidecekler. Hepsi.","Te\u015Fekk\xFCr ederim. \u0130\u015Finize d\xF6n\xFCn.","\u2026Bunu bana tekrar s\xF6yleme. Dolu gidecekler."],[0,2]]},r={t1:[-6.5,0,-6.9],t2:[7.3,0,-1.5],t3:[-6.5,4.8,-6.9]};for(let a=0;a<3;a++){await n.until(()=>t.tk);let o=t.tk.slice(0,2),c=+t.tk[2],l=s[o];n.cam({follow:l[0],off:[c?.9:-.9,.42,1.55],d:8,f:32,dof:.6}),await n.say(l[0],l[1]);let u=await n.choice(c,"Ne dersin?",l[2]);await n.say(l[0],l[3][u]),[].concat(l[4]).includes(u)&&(i++,n.cue("sfx","ok",{})),n.set(o,1),n.set("tk",null),n.cam(null);let h={t1:"hollis",t2:"wren"}[o];h&&[].concat(l[4]).includes(u)&&(n.cue("nanim",h,"idle"),n.cue("npath",h,h==="hollis"?[[-1,0,4.6],[0,2.6,-2],[-3.4,2.6,-2],[-3.5,4.8,4],[-6.8,4.8,5.9]]:[[1,0,4.6],[0,2.6,-2],[3.4,2.6,-2],[3.5,4.8,4],[7.4,4.8,6.4]],1.5));let f=Object.keys(r).filter(p=>!t[p]);f.length&&n.obj(`Yolcular\u0131 filikalara gitmeye ikna edin. (${a+1}/3)`,void 0,r[f[0]],r[f[1]||f[0]])}d.carry={...d.carry,persuaded:i},n.ckpt(2)}n.cue("music",null),n.cue("sfx","groan",{v:1.5,f:50}),n.cue("shake",.9),n.set("tl",.055),await n.wait(1.6),n.cam({p:[0,5.6,5.5],t0:[0,10,-.3],d:3,f:60}),n.cue("sfx","glass",{v:1}),n.set("gl",1),await n.wait(2.2),n.cam({p:[0,6.2,2],p2:[1,6,1.4],t0:[7,.5,6.5],d:3.4,f:60}),n.set("st",3),n.cue("sfx","crash",{v:.8}),await n.say("o","Su A g\xFCvertesinde! Herkes yukar\u0131!",2.4),n.cam(null),n.cue("music","tension"),n.cue("loop","rush",.7),n.npcs.forEach(i=>{if(i.name[0]==="x"&&i.pos.y<1){let s=(Be()-.5)*1.6;n.cue("npath",i.name,[[s,0,4.4+Be()],[s,2.6,-2+s*.2],[3.5+s*.4,2.6,-2],[3.5+s*.4,4.8,4],[7.4+s*.3,4.8,6+Be()*.8]],2.4+Be())}}),n.obj("Yukar\u0131! Filika g\xFCvertesi kap\u0131s\u0131na!","Yukar\u0131! Filika g\xFCvertesi kap\u0131s\u0131na!",[7.6,4.8,6.6]),await n.until(()=>n.both(i=>fs(i.pos.x-7.6,i.pos.z-6.6)<3&&i.pos.y>4)&&(t.d0||t.d1)),n.cue("sfx","splash",{v:1.4}),await n.say("o","Siz ikiniz! Telsizci tek ba\u015F\u0131na kald\u0131. G\xFCc\xFC d\xFC\u015F\xFCyor, \xE7a\u011Fr\u0131lar gitmiyor!"),await n.say(1,"O odaya hi\xE7 kad\u0131n girmemi\u015Ftir."),await n.say("o","Bu gece her \u015Feyin bir ilki var. Ko\u015Fun!"),n.cue("fade",1,1),await n.wait(1.2),d.start(5,0)}},cd={pack:"marconi",name:"Telsiz Odas\u0131",amb:[.012,.011,.01],ambUp:[.016,.015,.013],fog:[.012,.012,.012,.006],expo:1.4,layer:[1,.22,1],env:[0,1.4,0],mat:"wood",ceil:2.3,dist:1.7,lampK:.9,loops:{elec:.3,sea:.15,wind:.2,crowd:.12},inter:[{id:"rheo",who:0,t:"tap",p:[1.95,1,0],r:1.6,txt:"G\xFC\xE7 kolunun ba\u015F\u0131na ge\xE7",on:n=>n.W.st===1&&!n.W.rE},{id:"key",who:1,t:"tap",p:[-.5,1,-1.35],r:1.6,txt:"Mors anahtar\u0131n\u0131n ba\u015F\u0131na otur",on:n=>n.W.st===1&&!n.W.rN}],act(n,e,t){$s(n,e,t),n==="rheo"&&d.set("rE",1),n==="key"&&d.set("rN",1)},async setup(n){cd.sp=Gr([2.7,1.55,-.75],[.55,.7,1],0,6,{pri:9}),await n.npc("ofc","officer",[-1.3,0,.9],-.4,{speak:"o"})},update(n,e){let t=n.W,i=t.power??.5,s=i>.3&&i<.7;cd.sp.w=t.lamp&&s?30*(.5+Be()):0,t.lamp&&s&&Be()<e*40&&n.sparks([2.62,1.45,-.75],3);let r=t.dim??1;Ae.uPow.value.x=it(Ae.uPow.value.x,r*(t.st===2?.75+.45*(i-.2)-(t.lamp?.12:0):1)*(Ce(n.T*13)*Ce(n.T*2.7)>.75?.7:1),16,e),n.tilt[0]=it(n.tilt[0],-(t.tl||.05),.6,e);for(let a of n.pl){if(a.role===0&&t.rE&&t.st===2){a.pos.set(1.86,0,.1),a.yaw=-Ve/2;let o=(i-.5)*2.4;a.ikf=c=>{c.ik.R=n.root.localToWorld(new st(2.3,1.05+.18*Ce(o),.1+.18*Tt(o))),c.ik.L=n.root.localToWorld(new st(2.3,1.05-.18*Ce(o),.1-.18*Tt(o)))}}a.role===1&&t.rN&&t.st===2&&(a.pos.set(-.62,0,-.98),a.yaw=0,a.ikf=o=>{o.ik.R=n.root.localToWorld(new st(-.5,1.03-(t.lamp?.012:0),-1.3))}),t.st===3&&(a.ikf=null)}},async script(n,e){let t=n.W;if(n.cue("clock","01:38"),n.cue("tp",0,.6,0,1.2,0),n.cue("tp",1,-.3,0,1.3,0),n.cue("music","dread"),n.set("tl",.05),e<1){n.cue("cam",{p:[2.6,1.9,1.9],p2:[2,1.8,1.6],t0:[-.8,1,-2],d:8,f:62}),n.cue("fade",0,1.4),n.cue("title","Telsiz Odas\u0131","B\xD6L\xDCM 5"),await n.wait(4.6),await n.say("o","Elli sekiz mil \xF6tede bir gemi var. Carpathia. Bizi bir duyup bir kaybediyor."),await n.say(1,"K\u0131v\u0131lc\u0131m zay\u0131f. Voltaj oynuyor."),await n.say(0,"Dinamo son nefesini veriyor. \u0130breyi elle tutabilirim. Ama g\xF6z\xFCm\xFC ay\u0131ramam."),await n.say(1,"Ay\u0131rma. Ben senin yerine de konu\u015Furum."),await n.say("o","Oda sizin. Ben filikalara d\xF6n\xFCyorum."),n.cue("npath","ofc",[[0,0,2.1]],1.4),n.cam(null),n.set("st",1),n.obj("G\xFC\xE7 kolunun ba\u015F\u0131na ge\xE7.","Mors anahtar\u0131n\u0131n ba\u015F\u0131na otur.",[1.95,0,0],[-.5,0,-1.35]);let r=0;await n.until(a=>{r+=a;for(let o of[0,1])n.isAI(o)&&(t.rE||t.rN)&&r>1&&n.set(o?"rN":"rE",1);return t.rE&&t.rN}),n.ckpt(1)}else n.cue("fade",0,1),n.set("rE",1),n.set("rN",1),n.set("keyed",e-1),n.set("miss",t.carry.miss||0),e>2&&n.set("tl",.075);n.cue("ntp","ofc",[0,-9,0]),n.set("st",2),n.cue("mini",0,"gauge",{title:"Dinamoyu dengede tut"});let i=[["CQD","T\xFCm gemiler: tehlike.","r","\u2026CQD\u2026 sinyaliniz zay\u0131f\u2026 tekrarlay\u0131n\u2026"],["SOS","Yeni \xE7a\u011Fr\u0131. Daha k\u0131sa, daha net.","r","SOS al\u0131nd\u0131. Konumunuzu bildirin."],["MGY","Titanic\u2019in \xE7a\u011Fr\u0131 ad\u0131.","r","Duyduk Titanic. Rotam\u0131z\u0131 size \xE7evirdik. Tam yol geliyoruz."]];n.cue("music","tension");for(let r=Bt(0,e-1);r<3;r++)n.set("msg",r),n.obj("\u0130breyi ye\u015Filde tut. K\u0131rm\u0131z\u0131dayken Nora g\xF6nderemez.",`${i[r][1]} "${i[r][0]}" g\xF6nder.`),n.cue("mini",1,"key",{word:i[r][0]}),await n.until(()=>t.keyed>r),n.cue("mini",1,null),await n.wait(.5),await n.say(i[r][2],i[r][3]),r===1&&(n.cue("shake",.8),n.cue("sfx","groan",{v:1.2}),n.set("tl",.075)),d.carry={...d.carry,miss:t.miss||0},r<2&&n.ckpt(r+2);d.carry={...d.carry,signal:Bt(.2,1-(t.miss||0)*.07)},n.cue("mini",0,null),n.set("st",3),n.cue("music","love"),n.cue("tp",0,.9,0,-.4,Ve/2),n.cue("tp",1,-.3,0,-.4,-Ve/2),n.obj(""),n.cam({p:[.3,1.55,1.9],p2:[.3,1.5,1.5],t0:[.3,1.35,-.4],d:14,f:42,dof:.5}),await n.say(1,"Geliyorlar. Elias, geliyorlar!"),await n.say(0,"Ne kadarda?"),await n.say(1,"\u2026D\xF6rt saat."),await n.say(0,"Bizim ne kadar\u0131m\u0131z var?"),await n.wait(1.2),await n.say(1,"Sen elektrik\xE7isin. I\u015F\u0131klar ne kadar dayan\u0131r?"),await n.say(0,"Bir saat bile de\u011Fil.");let s=await n.choice(0,"Nora sana bak\u0131yor.",['"Bir saatte \xE7ok \u015Fey s\u0131\u011Fd\u0131r\u0131l\u0131r."','"Korkuyorum. Sana s\xF6yl\xFCyorum \xE7\xFCnk\xFC sen anlars\u0131n."','"New York\u2019ta o kap\u0131y\u0131 \xE7alacaks\u0131n."']);await n.say(0,["Bir saat uzun. Bizim b\xFCt\xFCn tan\u0131\u015F\u0131kl\u0131\u011F\u0131m\u0131z bir saat etmez.","Korkuyorum. Bunu bir tek sana s\xF6yleyebilirim.","New York\u2019ta o cam\u0131 \xE7alacaks\u0131n. Duydun mu?"][s]),await n.say(1,["O zaman tek bir dakikas\u0131n\u0131 bile oturarak ge\xE7irmeyelim.","Ben de. Elini ver. Bak, ikisi de titriyor. Ayn\u0131 ritimde.","Birlikte \xE7alaca\u011F\u0131z. Sen uzunlar\u0131, ben k\u0131salar\u0131."][s]),n.cue("sfx","rocket",{}),await n.wait(1.6),await n.say("n","D\u0131\u015Far\u0131da i\u015Faret fi\u015Fekleri patl\u0131yordu. Ufuktaki kimse cevap vermiyordu."),n.cue("fade",1,1.4),await n.wait(1.6),d.start(6,0)}},zl=[14.9,oe,-18.5],rd=27,Ai={...ld,name:"Son I\u015F\u0131k",loops:{sea:.35,wind:.25,crowd:.6},lampK:1.2,slide(n,e){let t=-n.tilt[0];return e.nophys?[0,0]:[0,-(Bt(0,Ce(t)-.09)*7)]},inter:[{id:"p1",t:"tap",p:[6.9,oe+1,-1.2],r:2,txt:"Yolcular\u0131 filikaya \xE7a\u011F\u0131r",on:n=>n.W.st===1&&!n.W.p1},{id:"p2",t:"tap",p:[8.6,oe+1,-31],r:2.2,txt:"Aileyi filikaya \xE7a\u011F\u0131r",on:n=>n.W.st===1&&!n.W.p2},{id:"f0",t:"hold",p:[12.2,oe+1,-22.6],st:[11.9,-22.6],face:[1,0],r:1.5,anim:"crank",txt:"\xD6n halat\u0131 sal",on:n=>n.W.st===2,prog:n=>(n.W.r0||0)/15,ik:(n,e)=>[[12.35,oe+1.15+.2*Ce(e),-22.6+.2*Tt(e)],[12.35,oe+1.15-.2*Ce(e),-22.6-.2*Tt(e)]]},{id:"f1",t:"hold",p:[12.2,oe+1,-14.4],st:[11.9,-14.4],face:[1,0],r:1.5,anim:"crank",txt:"Arka halat\u0131 sal",on:n=>n.W.st===2,prog:n=>(n.W.r1||0)/15,ik:(n,e)=>[[12.35,oe+1.15+.2*Ce(e),-14.4+.2*Tt(e)],[12.35,oe+1.15-.2*Ce(e),-14.4-.2*Tt(e)]]}],act(n,e,t){$s(n,e,t),(n==="p1"||n==="p2")&&d.set(n,1)},noswap:n=>n.W.st>=4,fx:{sink(){Ai.sk=0},go(n){let e=d.pl[n];e.inBoat=!0,e.nophys=!0,e.follow=!1;let t=d.pl[1-n];t.follow=!1,Ai.free=0,d.mode==="solo"&&d.active===n&&(e.ctl="ai",t.ctl="local",d.active=1-n,t.cy=Ve,t.yaw=Ve),t.char.belt||os(t.char)},crate(n,e){let t=e?Ht(.9,.5,.6,ut("leather"),n,oe+.27,78):Ht(1,.9,1,ut("oak"),n,oe+.46,78);d.prop(t),Ai.cr.push({m:t,x:n,z:78,v:3+Be()*2,r:.75})}},async setup(n){let e=Ai;ud(),e.sk=-1,e.cr=[],e.free=null,e.bw=null,Ai.single=!1;for(let i of n.pl)i.inBoat=!1;e.boat=n.prop(jm(),!1),e.wn=[n.prop(Ys(zt(new Zi(.2,.02,8,24),ut("red"),12.4,oe+1.15,-22.6),0,Ve/2,0)),n.prop(Ys(zt(new Zi(.2,.02,8,24),ut("red"),12.4,oe+1.15,-14.4),0,Ve/2,0))];for(let i of[-22.6,-14.4])n.prop(Ht(.2,1.2,.2,ut("white"),12.6,oe+.6,i));e.rp=[0,1].map(()=>n.prop(zt(new Cn(.03,.03,1,6),ut("rope")))),e.lan=n.prop(Hl(),!1),e.ll=Gr([0,0,0],[1,.8,.5],26,12,{world:1,pri:6}),e.lan.visible=!1,e.ll.w=0;let t=[["lady",[6.9,-2.2],0,"l"],["gent",[7.4,-1],1.4,null],["lady",[8.8,-32],2,null],["child",[8.2,-31.4],2.4,"c"],["officer",[11,-18.5],Ve/2,"o"],["stoker",[10.3,-16.6],1.6,"s"],["gent",[-9,-14],0,null],["lady",[-9.5,-13],1,null],["gent",[9.4,22],0,null],["lady",[8.6,30],2,null],["gent",[-10,40],1,null],["stoker",[9.6,50],1,null]];for(let i=0;i<t.length&&!(i>5&&i>t.length*n.q.crowd);i++){let[s,r,a,o]=t[i],c=await n.npc("q"+i,s,[r[0],oe,r[1]],a,{speak:o,anim:i<4||i>5?"scared":"idle",tint:[.8+.1*(i%4),1,.8+.1*(i%3)]});i!==5&&s!=="officer"&&os(c.char)}n.root.position.set(0,0,0)},update(n,e){let t=n.W,i=Ai,s=i.T||(i.T=0);if(n.sea.u.uAmp.value=1,i.sk<0){let c=t.tl??.07;n.tilt[0]=it(n.tilt[0],-c,.9,e),n.tilt[1]=it(n.tilt[1],.015,.5,e),n.tilt[2]=it(n.tilt[2],-(t.sy??6),.9,e)}let r=t.r0||0,a=t.r1||0;if(i.bw){i.bw.x+=e*(.35+(t.rowp||0)*.9),i.boat.position.set(i.bw.x,.95+Ce(n.T*.9)*.05,i.bw.z-i.bw.x*.05),i.boat.rotation.set(Ce(n.T*.7)*.015,i.bw.a,Ce(n.T*.9)*.02),i.rp.forEach(l=>l.visible=!1);let c=n.pl.find(l=>l.inBoat)?.char.ph||n.T*3;for(let l of i.boat.children)if(l.name.startsWith("oar")){let u=l.name.endsWith("R")?1:-1;l.rotation.y=.45*Tt(c)*u,l.rotation.z=.12*Ce(c)*u}}else{let c=(r+a)/2,l=n.root.localToWorld(new st(zl[0],oe+2-c,zl[2]));i.boat.position.copy(l),n.root.getWorldQuaternion(i.boat.quaternion),i.boat.rotateX(In((r-a)*-.13,-.6,.6)*-1),l.y<.95&&(i.boat.position.y=.95),[r,a].forEach((u,h)=>{let f=zl[2]+(h?4.1:-4.1)*.9,p=oe+3.3,m=oe+2.4-u,_=i.rp[h];_.position.set(zl[0],(p+m)/2,f),_.scale.y=Bt(.1,p-m),i.wn[h].rotation.x=u*3})}for(let c of n.npcs)if(c.seat){c.free=!0;let l=i.boat.localToWorld(new st(...c.seat));c.char.root.position.copy(n.root.worldToLocal(l));let u=n.root.getWorldQuaternion(new jt).invert().multiply(i.boat.getWorldQuaternion(new jt)).multiply(new jt().setFromAxisAngle(new st(0,1,0),c.sy||0));c.char.root.quaternion.copy(u),c.anim="sit"}i.boat.updateMatrixWorld(!0);for(let c of n.pl)if(c.inBoat){let l=i.boat.localToWorld(new st(0,-.8,(i.bw,1.3)));c.pos.copy(n.root.worldToLocal(l)),c.yaw=i.boat.rotation.y,!c.anim&&!c.mini&&(c.anim="sit"),c.animHold=!0,c.mini&&(c.anim=null);let u=c.char.world("handL");i.lan.visible=!0,i.lan.position.copy(u),i.lan.position.y-=.08,i.ll.p.copy(i.lan.position),i.ll.w=10}if(i.free!=null){i.free+=e;for(let c of i.cr){c.v+=e*Bt(1.2,Ce(-n.tilt[0])*7),c.z-=c.v*e,c.m.position.z=c.z,c.m.rotation.y+=e*.8,c.z<-60&&(c.m.visible=!1);for(let l of n.pl)!l.inBoat&&l.ctl!=="net"&&En(l.pos.z-c.z)<.85&&En(l.pos.x-c.x)<.8&&!c.h&&(c.h=1,l.vz=-9,l.cold=Bt(.1,l.cold-.28),n.shk=.9,le.play("snap",{v:.7}))}}let o=i.sk>=0?i.sk:-1;if(i.sk>=0){i.sk+=e;let c=i.sk,l=c<5?Ce(c*29)*Ce(c*7)>-.3?1:.1:c<6.2&&Ce(c*60)>0?.5:0;if(Ae.uPow.value.x=l,c>4){let A=qs(4,9,c);Ae.uKeyC.value.set(.01+.02*A,.014+.028*A,.022+.042*A)}if(c>5&&!i.d1&&(i.d1=1,le.play("down")),c>8&&!i.d2){i.d2=1;for(let S of n.npcs)S.pos.z<27&&En(S.pos.x)<16&&(S.char.root.visible=!1);le.play("crash",{v:1.4}),n.shk=1.6;let A=n.root.localToWorld(new st(0,14,rd));for(let S=0;S<120;S++)d.fx.emit(A.clone().add(new st((Be()-.5)*26,(Be()-.5)*16,0)),new st((Be()-.5)*14,Be()*9,(Be()-.5)*14),1.4+Be(),[9,4.4,1.4],-1,.12,.04,-6,.3);for(let S=0;S<60;S++)d.fx.emit(A.clone().add(new st((Be()-.5)*26,(Be()-.5)*10,0)),new st((Be()-.5)*5,2+Be()*4,(Be()-.5)*5),5,[.12,.12,.13],.6,1.5,8,.2,.6)}let u=-.2,h=qs(8,11.5,c),f=qs(13,22,c),p=qs(23,34,c),m=u*(1-h)+-.02*h-1.02*f,_=new st(0,-2,rd+18);n.tilt[0]=m;let v=-13+h*6-f*12-p*95;n.tilt[2]=v-(_.y-(_.y*Tt(m)-_.z*Ce(m)))*0+f*-20;let g=n.lv.sets.bow,x=-.34*h-.55*qs(10,18,c),w=new st(0,2,rd);g.rotation.x=x;let T=w.clone().applyAxisAngle(new st(1,0,0),x);if(g.position.copy(w).sub(T),g.position.y-=74*qs(8.6,16,c),c>17&&(g.visible=!1),c>9&&Be()<e*30&&c<36){let A=new st((Be()-.5)*30,.3,30+Be()*50);d.fx.emit(A,new st((Be()-.5)*2,3+Be()*4,(Be()-.5)*2),2.4,[.35,.42,.46],.55,.8,4,-3,.4)}for(let A of n.npcs)!A.seat&&c>9&&(A.char.root.visible=!1);c>12&&!i.d3&&(i.d3=1,le.play("groan",{v:2,f:44})),c>19&&!i.d4&&(i.d4=1,le.play("groan",{v:2,f:38})),c>27&&!i.d5&&(i.d5=1,le.play("splash",{v:2.4}),le.loop("crowd",.25));for(let A of i.wn)A.visible=!1}else Ae.uPow.value.x=it(Ae.uPow.value.x,.92+.08*Ce(n.T*11)-(Ce(n.T*17)*Ce(n.T*3.3)>.72?.4:0)*(t.st>=4?1:.4),14,e);for(let c of n.pl)c.cold=Tn(1,c.cold+e*.04)},post(n){},host(n,e){let t=n.W;if(t.st===2){let i=(r,a,o)=>{let c=n.pl.find(l=>l.hold===r);c&&(c.ctl==="ai"&&(t[a]||0)>(t[o]||0)+.12||(n.set(a,Tn(15,(t[a]||0)+e*.72)),Be()<e*7&&n.cue("sfx","ratchet",{v:.7})))};i("f0","r0","r1"),i("f1","r1","r0");let s=En((t.r0||0)-(t.r1||0));s>1.3&&!t.wr&&(n.set("wr",1),n.cue("sfx","groan",{v:.8}),n.cue("toast","Filika yat\u0131yor! Halatlar\u0131 e\u015Fitleyin.")),s<.7&&n.set("wr",0),s>2.8&&n.fail("Filika ba\u015F a\u015Fa\u011F\u0131 d\xF6nd\xFC. Halatlar e\u015Fit sal\u0131nmal\u0131yd\u0131.")}if(t.st===4){let i=n.pl[1-t.boat];n.set("tl",Tn(.2,(t.tl||.1)+e*.0021)),n.set("sy",Tn(13.5,(t.sy||8)+e*.095)),i.depth>1.3&&n.fail("G\xFCverte ayaklar\u0131n\u0131n alt\u0131ndan kayd\u0131."),n._c=(n._c||0)-e,n._c<0&&(n._c=Bt(.75,2-(Ai.free||0)*.025),n.cue("crate",In(i.pos.x+(Be()-.5)*4,-12.5,12.5),Be()<.4?1:0))}},async script(n,e){let t=n.W;if(n.cue("clock","02:02"),n.set("tl",.07),n.set("sy",6),n.tilt[0]=-.07,n.tilt[2]=-6,n.cue("tp",0,9.8,oe,-24,Ve),n.cue("tp",1,9,oe,-23,Ve),e<1){n.cue("music","dread"),n.cue("cam",{w:1,p:[95,16,-150],p2:[75,14,-110],t0:[0,12,0],t2:[0,12,-10],d:9,f:52}),n.cue("fade",0,1.6),n.cue("title","Son I\u015F\u0131k","B\xD6L\xDCM 6"),await n.wait(3),n.cue("sfx","rocket",{}),await n.wait(2.6),await n.say("n","Burun suyun alt\u0131ndayd\u0131. I\u015F\u0131klar h\xE2l\xE2 yan\u0131yordu. A\u015Fa\u011F\u0131da birileri k\xFCrek \xE7ekmeye devam ediyordu."),n.cam(null),n.set("st",1),await n.say("o","Bu filika son \u015Fans\u0131m\u0131z! Yolcular\u0131 toplay\u0131n!"),n.obj("Yolcular\u0131 filikaya \xE7a\u011F\u0131r\u0131n. (0/2)","Yolcular\u0131 filikaya \xE7a\u011F\u0131r\u0131n. (0/2)",[6.9,oe,-1.2],[8.6,oe,-31]);let o=[[-.55,-.8,-1.4],[.55,-.8,-1.4],[-.55,-.8,-2.6],[.3,-.8,-2.7]],c=async(h,f)=>{for(let p of f)n.cue("npath","q"+p,[[10.2,oe,h],[10.9,oe,-17.4-p*.7]],2.3)},l=0,u=0;await n.until(()=>(t.p1&&!l&&(l=1,c(-8,[0,1]),n.cue("say","l","Ben biniyorum. Mantomla birlikte.",3)),t.p2&&!u&&(u=1,c(-26,[2,3]),n.cue("say","c","I\u015F\u0131klar! H\xE2l\xE2 g\xF6z k\u0131rp\u0131yorlar!",3)),l+u===1&&!n._o&&(n._o=1,n.obj("Yolcular\u0131 filikaya \xE7a\u011F\u0131r\u0131n. (1/2)",void 0,l?[8.6,oe,-31]:[6.9,oe,-1.2])),l&&u)),n._o=0,await n.wait(4.5),n.cue("say",null),n.cue("board")}else n.cue("fade",0,1),n.cue("board");let i,s,r=["",""];if(e<2){e<1&&n.ckpt(1),n.set("st",2),n.cue("music","tension"),n.obj("Halatlar\u0131 ayn\u0131 h\u0131zda sal\u0131n. Filika yatarsa b\u0131rak, di\u011Ferini bekle.","Halatlar\u0131 ayn\u0131 h\u0131zda sal\u0131n. Filika yatarsa b\u0131rak, di\u011Ferini bekle.",[12.2,oe,-22.6],[12.2,oe,-14.4]),await n.until(()=>t.r0>=5.4&&t.r1>=5.4),n.set("st",3),n.pl.forEach(u=>u.hold=null),n.cue("music","love"),n.cue("tp",0,10.9,oe,-19.4,Ve),n.cue("tp",1,10.9,oe,-17.9,0),n.obj("");let o={p:[7.8,oe+1.6,-20.8],p2:[8.2,oe+1.6,-20.3],t0:[10.9,oe+1.33,-18.65],d:14,f:27,dof:.5,fill:.11};n.cue("ntp","q4",[12,oe,-21.6],2.6),n.cue("ntp","q5",[12.2,oe,-14.6],-.6),n.cam(o),await n.say("o","Durun! Bir ki\u015Filik yer var. Ve fener kullanmay\u0131 bilen biri laz\u0131m. Karanl\u0131kta Carpathia bizi ba\u015Fka t\xFCrl\xFC bulamaz.");let c=await n.choice(1,"Fenere kim gidecek?",['"Ben giderim. Mors benim dilim."','"Elias gitsin. O da \xF6\u011Frendi."']),l=await n.choice(0,"Fenere kim gidecek?",['"Nora gitsin. Karanl\u0131kta o konu\u015Fur."','"Ben giderim."']);i=c===0?1:0,c===0!=(l===0)&&(await n.say("o","Tart\u0131\u015Facak vakit yok! Anahtar\u0131 en iyi kullanan binsin!"),i=1),s=1-i,n.set("boat",i),d.carry={...d.carry,boat:i},await n.say(s,"I\u015F\u0131klar\u0131 birinin yakmas\u0131 laz\u0131m. Filikalar gemiyi g\xF6rmezse birbirine \xE7arpar."),await n.say(i,"Seni b\u0131rakmam."),await n.say(s,"B\u0131rakm\u0131yorsun. D\xF6rt g\xFCn boyunca seni g\xF6rmeden bildim. Bir gece daha bilirim."),await n.say(i,"O zaman s\xF6z ver. Karanl\u0131kta bir \u0131\u015F\u0131k g\xF6r\xFCrsen\u2026"),await n.say(s,"\u2026cevap veririm. K\u0131sa, uzun, k\u0131sa, k\u0131sa."),n.cue("anim",0,"hug"),n.cue("anim",1,"hug"),n.cue("hug"),await n.wait(3.4),n.cue("anim",0,null),n.cue("anim",1,null),n.cue("fade",1,.9),await n.wait(1),n.cue("launch",i),n.cue("go",i),n.cue("tp",s,10.4,oe,-10,Ve),n.set("tl",.1),n.set("sy",8.5),n.cam({w:1,p:[52,3.2,-34],p2:[58,3.4,-24],t0:[14,10,-14],t2:[6,14,6],d:6,f:55}),n.cue("fade",0,1),await n.wait(5),n.cam(null),n.ckpt(2)}else i=t.carry.boat,s=1-i,n.set("boat",i),n.set("r0",5.4),n.set("r1",5.4),n.cue("launch",i),n.cue("go",i),n.cue("tp",s,10.4,oe,-10,Ve),n.set("tl",.1),n.set("sy",8.5);n.set("st",4),n.cue("music","tension"),n.cue("clock","02:15"),r[s]="K\u0131\xE7a ko\u015F! Kayan sand\u0131klardan ka\xE7, su arkandan geliyor.",r[i]="K\xFCrek \xE7ek! Gemi batarken girdaptan uzakla\u015F.";let a=[null,null];a[s]=[8.5,oe,78],n.obj(r[0],r[1],a[0],a[1]),n.cue("mini",i,"row",{}),await n.until(()=>n.pl[s].pos.z>75),n.set("st",5),d.carry={...d.carry,row:t.rowp||0},n.cue("mini",i,null),n.obj(""),n.cue("music",null),n.cam({follow:s,off:[1.8,.5,1.9],off2:[1.6,.5,1.6],d:6,f:36,dof:.6}),await n.say(s,"Yanmaya devam et. Biraz daha. Biraz daha\u2026"),n.cue("music","dread"),n.cue("hide",s),n.cue("sink"),n.cam({w:1,p:[150,6,40],p2:[142,6,44],t0:[0,14,10],d:9,f:52}),await n.wait(8.2),n.cam({w:1,p:[95,5,95],p2:[98,5,90],t0:[0,16,34],t2:[0,24,44],d:6.5,f:60}),await n.wait(6.5),n.cam({w:1,p:[170,4,70],p2:[176,4,74],t0:[0,38,48],t2:[0,12,48],d:20,f:46}),await n.say("n","Saat 02:20. I\u015F\u0131klar son ana kadar yand\u0131."),await n.wait(5),await n.say(i,"Elias\u2026 ".replace("Elias",s?"Nora":"Elias")+"S\xF6z verdin.",4),await n.wait(5),n.cue("fade",1,2.4),await n.wait(3),d.start(7,0)}};Object.assign(Ai.fx,{board(){let n=[[-.55,-.8,-1.4],[.55,-.8,-1.4],[-.5,-.8,-2.7],[.35,-.7,-2.7]];for(let e=0;e<4;e++){let t=d.npcs.find(i=>i.name==="q"+e);t&&(t.seat=n[e],t.sy=Ve,t.path=null)}},hug(){let n=d.pl[0],e=d.pl[1];n.pos.set(10.9,oe,-18.85),e.pos.set(10.9,oe,-18.45),n.yaw=Ve,e.yaw=0,n.ikf=t=>{let i=e.char.world("chest");t.ik.R=i.clone().add(d.root.localToWorld(new st(.06,.02,.12)).sub(d.root.localToWorld(new st))),t.ik.L=i.clone().add(d.root.localToWorld(new st(-.1,-.14,.12)).sub(d.root.localToWorld(new st)))},e.ikf=t=>{let i=n.char.world("chest");t.ik.R=i.clone().add(new st(-.08,.1,-.19)),t.ik.L=i.clone().add(new st(.1,.02,-.19))}},launch(n){Ai.bw={x:26,z:-20,a:-Ve/2+.15}},hide(n){d.pl[n].hidden=!0,d.pl[n].char.root.visible=!1}});var zr={pack:"ship",sea:!0,name:"Son Sinyal",amb:[.0045,.007,.012],ambUp:[.006,.01,.018],fog:[.007,.012,.022,.012],expo:2.2,layer:[0,0,0],cold:!0,nophys:!0,noswap:!0,nopush:!0,nofollow:!0,breath:!0,dist:3.4,loops:{sea:.6,wind:.4},inter:[],act:$s,async setup(n){let e=zr;n.lv.group.visible=!1,n.lv.lamps=[],n.lv.boxes=[],n.lv.ramps=[],Ae.uKeyC.value.set(.008,.012,.02);let t=n.W.carry?.boat??1;e.B=t,e.S=1-t,e.win=0,e.dw=0,e.boat=n.prop(jm()),e.raft=n.prop(new It),e.raft.add(Ht(2.4,.16,1.5,ut("oak"),0,0,0),Ht(2.2,.1,.14,ut("white"),0,.1,.6),Ht(.14,.1,1.3,ut("white"),.9,.1,0));let i=n.pl[t],s=n.pl[e.S],r=2.2;i.pos.set(Ce(r)*135,.15,Tt(r)*135),i.yaw=1.2,i.cy=1.2,s.pos.set(0,.05,0),s.yaw=Ve,s.cy=Ve+.4,s.cp=-.2,s.char.belt||os(s.char),s.char.shiver=1,s.char.u.uPale.value=1,s.char.u.uSoak.value=1,s.soak=1,n.mode==="solo"&&(d.active=t,i.ctl="local",s.ctl="ai"),e.ice=[];let a=(()=>{let c=77;return()=>(c=c*16807%2147483647)/2147483647})();for(let c=0;c<34;c++){let l=1.2+a()*3.4,u=a()*6.28,h=16+a()*125,f=Vl([l,l*.7,l],a()*20,2);f.position.set(Ce(u)*h,-l*.15,Tt(u)*h),!(fs(f.position.x-i.pos.x,f.position.z-i.pos.z)<9)&&(n.prop(f),e.ice.push([f.position.x,f.position.z,l*1.05]))}for(let c=0;c<26;c++){let l=Ht(.3+a()*1.2,.08,.2+a()*.7,c%3?ut("oak"):ut("white"),(a()-.5)*60,.02,(a()-.5)*60);l.rotation.y=a()*6,n.prop(l)}e.big=[[260,-300,60,48],[-320,-220,80,60],[120,-520,120,80],[-160,420,90,55],[420,120,70,60]].map(([c,l,u,h],f)=>{let p=Vl([u,h,u*.8],f+3.3,4);return p.position.set(c,-4,l),p.visible=!1,n.prop(p)}),e.lb=n.prop(Hl()),e.ls=n.prop(Hl()),e.lb.position.y=e.ls.position.y=-50,e.l1=Gr([0,0,0],[1,.8,.5],9,11,{pri:6}),e.l2=Gr([0,0,0],[1,.86,.6],0,30,{pri:20}),e.gl=n.prop(zt(new Fi(1,1),new Xt({transparent:!0,depthWrite:!1,blending:Ia,uniforms:{k:{value:0}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;vec4 m=modelViewMatrix*vec4(0.,0.,0.,1.);float d=-m.z;m.xy+=position.xy*(1.2+d*.11);gl_Position=projectionMatrix*m;}",fragmentShader:"varying vec2 v;uniform float k;void main(){float r=length(v);float a=exp(-r*r*26.)*2.4+exp(-r*7.)*.35+exp(-abs(v.y)*42.)*exp(-abs(v.x)*3.)*.35;gl_FragColor=vec4(vec3(1.,.74,.42)*a*k*(1.-smoothstep(.7,1.,r)),1.);}"})));let o=[["lady",[-.55,-.8,-1.5]],["gent",[.55,-.8,-1.5]],["lady",[-.5,-.8,-2.7]],["child",[.35,-.7,-2.7]]];for(let c=0;c<4;c++){let l=await n.npc("b"+c,o[c][0],[0,0,0],Ve,{anim:"sit",tint:[.8+.1*c,1,.9]});os(l.char),l.seat=o[c][1],l.free=!0,c===3&&(n.speak.c=l)}e.ship=null},update(n,e){let t=n.W,i=zr,s=n.pl[i.B],r=n.pl[i.S],a=n.T;if(s.dist=4.6,s.ctl!=="net"){let u=s.I||{},h=0,f=0;if(s.ctl==="ai"){let m=-s.pos.x,_=-s.pos.z,g=(Math.atan2(-m,-_)-s.yaw+Ve*3)%(2*Ve)-Ve;f=In(-g*2,-1,1),h=t.st===1?.8:0}else t.st===1&&(h=In(-(u.my||0),-.5,1),f=u.mx||0);s.bv=it(s.bv||0,h*3.1,.7,e),s.bt=it(s.bt||0,-f*.55,2,e),s.yaw+=s.bt*e,s.ctl==="local"&&!n.cine&&(s.cy+=s.bt*e),s.pos.x-=Ce(s.yaw)*s.bv*e,s.pos.z-=Tt(s.yaw)*s.bv*e,s.vx=s.vz=0;for(let[m,_,v]of i.ice){let g=s.pos.x-m,x=s.pos.z-_,w=fs(g,x);w<v+2&&(s.pos.x=m+g/w*(v+2),s.pos.z=_+x/w*(v+2),s.bv>1.2&&(s.bv=-.6,le.play("snap",{v:.7}),n.shk=.7,s.cold=Bt(.2,s.cold-.1)))}let p=fs(s.pos.x,s.pos.z);p>190&&(s.pos.x*=190/p,s.pos.z*=190/p)}s.sp=0,s.pos.y=.15+Ce(a*.9)*.05,s.anim="row",s.animHold=!0,s.bv<.15&&s.ctl!=="net"?s.anim="sit":s.char.ph+=e*2.4,i.boat.position.set(s.pos.x,s.pos.y+.8,s.pos.z),i.boat.rotation.set(Ce(a*.7)*.02,s.yaw,Ce(a*.9)*.025),i.boat.translateZ(-1.3),i.boat.updateMatrixWorld(!0);for(let u of i.boat.children)if(u.name.startsWith("oar")){let h=u.name.endsWith("R")?1:-1;u.rotation.y=.45*Tt(s.char.ph)*h,u.rotation.z=.12*Ce(s.char.ph)*h}for(let u of n.npcs)u.seat&&(u.char.root.position.copy(i.boat.localToWorld(new st(...u.seat))),u.char.root.rotation.set(0,s.yaw+Ve,0));if(r.pos.set(Ce(a*.3)*.1,.1+Ce(a*.8)*.05,0),r.anim=t.met?"sit":"raft",r.animHold=!0,r.vx=r.vz=r.sp=0,t.met||(r.yaw=Ve),i.raft.position.set(r.pos.x,r.pos.y-.08,-.35),i.raft.rotation.set(Ce(a*.8)*.03,.1,Ce(a*.6)*.03),t.met){let u=i.boat.localToWorld(new st(0,-.8,.35));r.pos.copy(u),r.yaw=s.yaw+Ve}if(r.ctl==="local"&&t.st===1&&!n.cine){let u=r.I||{},h=!!u.held;h!==r._h&&(r._h=h,n.act("lamp",r.role,h?1:0),h?le.morseOn():le.morseOff()),(u.left&&r._k!==1||u.right&&r._k!==2)&&(r._k=u.left?1:2,r.cold=Tn(1,r.cold+.035)),r.cold=Bt(0,r.cold-e*(h?.012:.0095)*(t.carry?.belts?.8:1.1)),r.cold<=.02&&n.act("lost")}let o=r.char.world("handR");i.ls.position.copy(o);let c=t.lamp?1:0;i.l2.p.copy(o),i.l2.w=c*120*(t.met?.2:1),i.gl.position.copy(o),i.gl.material.uniforms.k.value=it(i.gl.material.uniforms.k.value,c*(t.met?0:1.6),24,e);let l=s.char.world("chest");if(i.lb.position.copy(l).add(new st(Ce(s.yaw)*-.38,-.42,Tt(s.yaw)*-.38)),i.l1.p.copy(i.lb.position),r.char.shiver=t.met?.4:1,t.met&&(r.char.u.uPale.value=it(r.char.u.uPale.value,.2,.1,e)),t.dawn){i.dw=Tn(1,i.dw+e*.09);let u=qs(0,1,i.dw);n.sky.u.uDawn.value=u,n.sea.u.uDawn.value=u,Ae.uKeyD.value.set(.35,.22,-1).normalize(),Ae.uKeyC.value.set(.008+.62*u,.012+.3*u,.02+.17*u),Ae.uAmb.value.set(.0045+.05*u,.007+.055*u,.012+.075*u),Ae.uAmbUp.value.set(.006+.06*u,.01+.08*u,.018+.13*u),Ae.uFog.value.set(.007+.2*u,.012+.13*u,.022+.13*u,.012-.0108*u),n.expo=2.2-1.1*u,i.big.forEach(h=>h.visible=!0),i.l1.w=9*(1-u)}},fx:{carp(){let n=new It,e=new Mr([[-85,0],[80,0],[92,11],[60,10],[-78,10],[-90,12]].map(s=>new re(...s))),t=zt(new wa(e,{depth:18,bevelEnabled:!1}),ut("black"),0,0,-9);n.add(t,Ht(84,6,14,ut("white"),-4,13,0),Ht(50,3,11,ut("white"),0,17.5,0),zt(new Cn(2.6,2.6,19,20),ut("red"),2,27,0),zt(new Cn(2.7,2.7,4,20),ut("black"),2,37,0));for(let s of[62,38,-38,-66])n.add(zt(new Cn(.2,.4,36,6),ut("oak"),s,26,0));for(let s=0;s<34;s++)n.add(Ht(.7,.7,.2,ut("win"),-70+s*4.2,7,9.1),Ht(1,1,.2,ut("win"),-42+s*2.3,13.5,7.1));n.rotation.y=-.5;let i=d.pl[zr.B].pos;n.position.set(i.x+130,0,i.z-300),d.prop(n),zr.cp=n}},async script(n,e){let t=n.W,i=zr.B,s=1-i,r=["Elias","Nora"];if(n.set("lamp",0),n.cue("clock","03:10"),n.cue("music","hymn"),e<1){n.cue("cam",{w:1,p:[9,2.2,9],p2:[4,1.4,4.6],t0:[0,.6,0],d:12,f:42,dof:.4}),n.cue("fade",0,3),await n.wait(1),n.cue("title","Son Sinyal","B\xD6L\xDCM 7"),await n.wait(4.6),await n.say("n","Deniz yeniden cam gibiydi. Y\u0131ld\u0131zlar yeniden iki kez parl\u0131yordu."),await n.say(s,"K\u0131sa\u2026 uzun\u2026 k\u0131sa\u2026 k\u0131sa.");let g=n.pl[i].pos;n.cam({w:1,p:[g.x+5,2.4,g.z+4],p2:[g.x+4,2.1,g.z+3.4],t0:[g.x,.9,g.z],d:8,f:46,dof:.4}),await n.say(i,"Geri d\xF6n\xFCyoruz."),await n.say("n","Kimse k\xFCrekleri b\u0131rakmad\u0131. Kimse itiraz etmedi."),n.cam(null),n.ckpt(1)}else n.cue("fade",0,1.5);n.set("st",1);let a=["",""];a[i]=`Karanl\u0131kta ${r[s]}\u2019${s?"n\u0131n":"\u0131n"} \u0131\u015F\u0131\u011F\u0131n\u0131 ara. K\xFCrek: ileri. D\xF6n\xFC\u015F: sa\u011F, sol. Buzlara \xE7arpma.`,a[s]="I\u015F\u0131\u011F\u0131 yakmak i\xE7in bas\u0131l\u0131 tut. Is\u0131nmak i\xE7in s\u0131rayla sola ve sa\u011Fa bas.",n.obj(a[0],a[1]);let o=0,c=0,l=0;n.waits={lost:()=>n.set("lost",1)};let u=[];for(let g of"GEL"){for(let x of Pn[g])u.push([1,x==="."?.3:.9],[0,.3]);u.push([0,.7])}u.push([0,3.2]);let h=0,f=0;await n.until(g=>{o+=g,n.isAI(s)&&(f+=g,f>u[h][1]&&(f=0,h=(h+1)%u.length,n.set("lamp",u[h][0])));let x=fs(n.pl[i].pos.x,n.pl[i].pos.z);return l<1&&o>35&&(l=1,n.cue("say","c","Orada! Y\u0131ld\u0131zlardan biri g\xF6z k\u0131rpt\u0131!",4)),l<2&&x<55&&(l=2,n.cue("say",i,"Uzun, uzun, k\u0131sa\u2026 Bu bir G. Bu "+r[s]+"!",4),n.cue("music","love")),(l===1&&o>40||l===2&&x<45)&&n.cue,o>300&&n.set("lost",1),x<4.6||t.lost}),n.cue("say",null),n.set("st",2),n.obj("");let p=!t.lost;if(n.set("lamp",0),p){n.cue("fade",1,.8),await n.wait(1),n.set("met",1),n.cue("fade",0,1.2);{let g=n.pl[i].yaw,x=g+1.15;n.cam({follow:i,off:[Ce(x)*3.1,.95,Tt(x)*3.1],off2:[Ce(x+.15)*2.7,.8,Tt(x+.15)*2.7],d:16,f:36,dof:.5,fill:.07})}await n.say(i,"Buldum seni. Buldum seni."),await n.say(s,"L harfini\u2026 geciktirdin."),await n.say(i,"Bilerek. Tan\u0131yas\u0131n diye.")}else n.cue("music","hymn"),await n.say("n","I\u015F\u0131k bir kez daha yand\u0131. Sonra yanmad\u0131."),n.cue("fade",1,1.6),await n.wait(1.8);n.set("dawn",1),n.cue("carp"),n.cue("music","dawn"),n.cue("clock","04:10");let m=n.pl[i].pos;n.cue("fade",0,2),n.cam({w:1,p:[m.x-9,3.4,m.z+13],p2:[m.x-12,5.5,m.z+20],t0:[m.x+6,3,m.z-10],t2:[m.x+20,8,m.z-60],d:22,f:52}),await n.wait(5),n.cue("sfx","horn",{d:3.4}),await n.say("n","Carpathia, sabaha kar\u015F\u0131 buzlar\u0131n aras\u0131ndan \xE7\u0131kt\u0131. Rotas\u0131n\u0131 bir Mors vuru\u015Funa g\xF6re \xE7izmi\u015Fti.");let _=t.carry||{};p?(await n.say("n","New York\u2019ta bir sabah, bir telsiz istasyonunun cam\u0131na vuruldu. Uzunlar\u0131 biri, k\u0131salar\u0131 di\u011Feri vuruyordu."),await n.say("n","Kap\u0131 a\xE7\u0131ld\u0131.")):(await n.say("n","New York\u2019taki istasyonda her gece, saat ikiyi yirmi ge\xE7e, biri \xFC\xE7 harf g\xF6nderirdi. GEL."),await n.say("n","Baz\u0131 geceler, parazitin i\xE7inden, sonuncusu biraz geciken bir L gelirdi.")),n.cue("fade",1,2.4),await n.wait(2.6);let v=g=>g==null?"\u2013":"%"+Math.round((g||0)*100);n.cue("end",{s:p?"SON 1 / 2":"SON 2 / 2",t:p?"\u0130ki I\u015F\u0131k":"Geciken L",b:`<p>${p?"Karanl\u0131kta birbirinizi buldunuz.":"Bu kez \u0131\u015F\u0131k s\xF6nd\xFC. Belki bir dahaki gece."}</p><dl><dt>Vals uyumu</dt><dd>${v(_.dance)}</dd><dt>Sinyal netli\u011Fi</dt><dd>${v(_.signal)}</dd><dt>\u0130kna edilen yolcular</dt><dd>${_.persuaded||0} / 3</dd><dt>Koridordan kurtar\u0131lanlar</dt><dd>${_.saved||0} / 3</dd><dt>Can yelekleri</dt><dd>${_.belts?"Bulundu":"Bulunamad\u0131"}</dd></dl>`})}},Qa=[null,Br,ad,Gl,od,cd,Ai,zr],e0={...ld,loops:{sea:.4,wind:.15},setup(n){ud(),n.sea.u.uWake.value.set(0,0,0,1),n.pl.forEach(e=>e.char.root.visible=!1),n.pl.forEach(e=>e.pos.set(0,-90,0))},idle(n,e){n.sea.u.uOff.value.y-=e*10.5,Qm(e),n.fx.flush(),n.pl.forEach(t=>t.char.root.visible=!1)},menuCam(n,e){let t=n.T*.022+.35,i=.75+.5*Ce(t),s=205-55*Tt(t*1.7);e.position.set(Ce(i)*s*.75,9+7*(1+Ce(t*1.3)),-Tt(i)*s),e.up.set(0,1,0),e.lookAt(-34*Tt(i)-10,17,-30),e.fov=40}};Ja();Za();Ya();Vs();var pd=class{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){let e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){let e=[];for(let t of this._parts)e.push(t);return Pb(e).buffer}};function Pb(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n){let r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,i),i+=s.byteLength}return t}function vd(n){return new md(n).unpack()}function yd(n){let e=new gd,t=e.pack(n);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}var md=class{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){let e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){let e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){let e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){let e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){let e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){let e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){let e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){let e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){let e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);let t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){let t=this.read(e),i=0,s="",r,a;for(;i<e;)r=t[i],r<160?(a=r,i++):(r^192)<32?(a=(r&31)<<6|t[i+1]&63,i+=2):(r^224)<16?(a=(r&15)<<12|(t[i+1]&63)<<6|t[i+2]&63,i+=3):(a=(r&7)<<18|(t[i+1]&63)<<12|(t[i+2]&63)<<6|t[i+3]&63,i+=4),s+=String.fromCodePoint(a);return this.index+=e,s}unpack_array(e){let t=new Array(e);for(let i=0;i<e;i++)t[i]=this.unpack();return t}unpack_map(e){let t={};for(let i=0;i<e;i++){let s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){let e=this.unpack_uint32(),t=e>>31,i=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(i-23)}unpack_double(){let e=this.unpack_uint32(),t=this.unpack_uint32(),i=e>>31,s=(e>>20&2047)-1023,a=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(i===0?1:-1)*a}read(e){let t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}},gd=class{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{let t=e.constructor;if(e instanceof Array){let i=this.pack_array(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){let i=e;this.pack_bin(new Uint8Array(i.buffer,i.byteOffset,i.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(i=>{this.pack_bin(new Uint8Array(i)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){let i=this.pack_object(e);if(i instanceof Promise)return i.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){let t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){let t=this._textEncoder.encode(e),i=t.length;if(i<=15)this.pack_uint8(176+i);else if(i<=65535)this._bufferBuilder.append(216),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(i);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){let t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");let i=s=>{if(s<t){let r=this.pack(e[s]);return r instanceof Promise?r.then(()=>i(s+1)):i(s+1)}};return i(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);let i=Math.floor(Math.log(e)/Math.LN2),s=e/2**i-1,r=Math.floor(s*2**52),a=2**32,o=t<<31|i+1023<<20|r/a&1048575,c=r%a;this._bufferBuilder.append(203),this.pack_int32(o),this.pack_int32(c)}pack_object(e){let t=Object.keys(e),i=t.length;if(i<=15)this.pack_uint8(128+i);else if(i<=65535)this._bufferBuilder.append(222),this.pack_uint16(i);else if(i<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(i);else throw new Error("Invalid length");let s=r=>{if(r<t.length){let a=t[r];if(e.hasOwnProperty(a)){this.pack(a);let o=this.pack(e[a]);if(o instanceof Promise)return o.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){let t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){let t=e/4294967296,i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){let t=Math.floor(e/4294967296),i=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((i&4278190080)>>>24),this._bufferBuilder.append((i&16711680)>>>16),this._bufferBuilder.append((i&65280)>>>8),this._bufferBuilder.append(i&255)}constructor(){this._bufferBuilder=new pd,this._textEncoder=new TextEncoder}};var n0=!0,i0=!0;function Vr(n,e,t){let i=n.match(e);return i&&i.length>=t&&parseFloat(i[t],10)}function Ci(n,e,t){if(!n.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){eo("Unable to polyfill events");return}let s=n.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(o,c){if(o!==e)return r.apply(this,arguments);let l=u=>{let h=t(u);h&&(c.handleEvent?c.handleEvent(h):c(h))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,l),r.apply(this,[o,l])};let a=s.removeEventListener;s.removeEventListener=function(o,c){if(o!==e||!this._eventMap||!this._eventMap[e])return a.apply(this,arguments);if(!this._eventMap[e].has(c))return a.apply(this,arguments);let l=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,a.apply(this,[o,l])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(o){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),o&&this.addEventListener(e,this["_on"+e]=o)},enumerable:!0,configurable:!0})}function s0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(n0=n,n?"adapter.js logging disabled":"adapter.js logging enabled")}function r0(n){return typeof n!="boolean"?new Error("Argument type: "+typeof n+". Please use a boolean."):(i0=!n,"adapter.js deprecation warnings "+(n?"disabled":"enabled"))}function eo(){if(typeof window=="object"){if(n0)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function Hr(n,e){i0&&console.warn(n+" is deprecated, please use "+e+" instead.")}function a0(n){let e={browser:null,version:null};if(typeof n>"u"||!n.navigator||!n.navigator.userAgent)return e.browser="Not a browser.",e;let{navigator:t}=n;if(t.userAgentData&&t.userAgentData.brands){let i=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(i){let s=parseInt(i.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(Vr(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||n.isSecureContext===!1&&n.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(Vr(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(n.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(Vr(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=n.RTCRtpTransceiver&&"currentDirection"in n.RTCRtpTransceiver.prototype,e._safariVersion=Vr(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function t0(n){return Object.prototype.toString.call(n)==="[object Object]"}function xd(n){return t0(n)?Object.keys(n).reduce(function(e,t){let i=t0(n[t]),s=i?xd(n[t]):n[t],r=i&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):n}function _d(n,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(i=>{i.endsWith("Id")?_d(n,n.get(e[i]),t):i.endsWith("Ids")&&e[i].forEach(s=>{_d(n,n.get(s),t)})}))}function bd(n,e,t){let i=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;let r=[];return n.forEach(a=>{a.type==="track"&&a.trackIdentifier===e.id&&r.push(a)}),r.forEach(a=>{n.forEach(o=>{o.type===i&&o.trackId===a.id&&_d(n,o,s)})}),s}var ql={};Yr(ql,{fixNegotiationNeeded:()=>Ad,shimAddTrackRemoveTrack:()=>Ed,shimAddTrackRemoveTrackWithNative:()=>c0,shimGetSendersWithDtmf:()=>wd,shimGetUserMedia:()=>Wl,shimMediaStream:()=>Sd,shimOnTrack:()=>Md,shimPeerConnection:()=>Xl,shimSenderReceiverGetStats:()=>Td});var o0=eo;function Wl(n,e){if(e.version>=64)return;let t=n&&n.navigator;if(!t.mediaDevices)return;let i=function(o){if(typeof o!="object"||o.mandatory||o.optional)return o;let c={};return Object.keys(o).forEach(l=>{if(l==="require"||l==="advanced"||l==="mediaSource")return;let u=typeof o[l]=="object"?o[l]:{ideal:o[l]};u.exact!==void 0&&typeof u.exact=="number"&&(u.min=u.max=u.exact);let h=function(f,p){return f?f+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(u.ideal!==void 0){c.optional=c.optional||[];let f={};typeof u.ideal=="number"?(f[h("min",l)]=u.ideal,c.optional.push(f),f={},f[h("max",l)]=u.ideal,c.optional.push(f)):(f[h("",l)]=u.ideal,c.optional.push(f))}u.exact!==void 0&&typeof u.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[h("",l)]=u.exact):["min","max"].forEach(f=>{u[f]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[h(f,l)]=u[f])})}),o.advanced&&(c.optional=(c.optional||[]).concat(o.advanced)),c},s=function(o,c){if(e.version>=61)return c(o);if(o=JSON.parse(JSON.stringify(o)),o&&typeof o.audio=="object"){let l=function(u,h,f){h in u&&!(f in u)&&(u[f]=u[h],delete u[h])};o=JSON.parse(JSON.stringify(o)),l(o.audio,"autoGainControl","googAutoGainControl"),l(o.audio,"noiseSuppression","googNoiseSuppression"),o.audio=i(o.audio)}if(o&&typeof o.video=="object"){let l=o.video.facingMode;l=l&&(typeof l=="object"?l:{ideal:l});let u=e.version<66;if(l&&(l.exact==="user"||l.exact==="environment"||l.ideal==="user"||l.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!u)){delete o.video.facingMode;let h;if(l.exact==="environment"||l.ideal==="environment"?h=["back","rear"]:(l.exact==="user"||l.ideal==="user")&&(h=["front"]),h)return t.mediaDevices.enumerateDevices().then(f=>{f=f.filter(m=>m.kind==="videoinput");let p=f.find(m=>h.some(_=>m.label.toLowerCase().includes(_)));return!p&&f.length&&h.includes("back")&&(p=f[f.length-1]),p&&(o.video.deviceId=l.exact?{exact:p.deviceId}:{ideal:p.deviceId}),o.video=i(o.video),o0("chrome: "+JSON.stringify(o)),c(o)})}o.video=i(o.video)}return o0("chrome: "+JSON.stringify(o)),c(o)},r=function(o){return e.version>=64?o:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[o.name]||o.name,message:o.message,constraint:o.constraint||o.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},a=function(o,c,l){s(o,u=>{t.webkitGetUserMedia(u,c,h=>{l&&l(r(h))})})};if(t.getUserMedia=a.bind(t),t.mediaDevices.getUserMedia){let o=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,l=>o(l).then(u=>{if(l.audio&&!u.getAudioTracks().length||l.video&&!u.getVideoTracks().length)throw u.getTracks().forEach(h=>{h.stop()}),new DOMException("","NotFoundError");return u},u=>Promise.reject(r(u))))}}}function Sd(n){n.MediaStream=n.MediaStream||n.webkitMediaStream}function Md(n,e){if(!(e.version>102))if(typeof n=="object"&&n.RTCPeerConnection&&!("ontrack"in n.RTCPeerConnection.prototype)){Object.defineProperty(n.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(i){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=i)},enumerable:!0,configurable:!0});let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):a={track:r.track};let o=new Event("track");o.track=r.track,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)}),s.stream.getTracks().forEach(r=>{let a;n.RTCPeerConnection.prototype.getReceivers?a=this.getReceivers().find(c=>c.track&&c.track.id===r.id):a={track:r};let o=new Event("track");o.track=r,o.receiver=a,o.transceiver={receiver:a},o.streams=[s.stream],this.dispatchEvent(o)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else Ci(n,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function wd(n){if(typeof n=="object"&&n.RTCPeerConnection&&!("getSenders"in n.RTCPeerConnection.prototype)&&"createDTMFSender"in n.RTCPeerConnection.prototype){let e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!n.RTCPeerConnection.prototype.getSenders){n.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};let s=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(o,c){let l=s.apply(this,arguments);return l||(l=e(this,o),this._senders.push(l)),l};let r=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(o){r.apply(this,arguments);let c=this._senders.indexOf(o);c!==-1&&this._senders.splice(c,1)}}let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(a=>{this._senders.push(e(this,a))})};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],i.apply(this,[r]),r.getTracks().forEach(a=>{let o=this._senders.find(c=>c.track===a);o&&this._senders.splice(this._senders.indexOf(o),1)})}}else if(typeof n=="object"&&n.RTCPeerConnection&&"getSenders"in n.RTCPeerConnection.prototype&&"createDTMFSender"in n.RTCPeerConnection.prototype&&n.RTCRtpSender&&!("dtmf"in n.RTCRtpSender.prototype)){let e=n.RTCPeerConnection.prototype.getSenders;n.RTCPeerConnection.prototype.getSenders=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i},Object.defineProperty(n.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Td(n,e){if(e.version>=67||!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender&&n.RTCRtpReceiver))return;if(!("getStats"in n.RTCRtpSender.prototype)){let i=n.RTCPeerConnection.prototype.getSenders;i&&(n.RTCPeerConnection.prototype.getSenders=function(){let a=i.apply(this,[]);return a.forEach(o=>o._pc=this),a});let s=n.RTCPeerConnection.prototype.addTrack;s&&(n.RTCPeerConnection.prototype.addTrack=function(){let a=s.apply(this,arguments);return a._pc=this,a}),n.RTCRtpSender.prototype.getStats=function(){let a=this;return this._pc.getStats().then(o=>bd(o,a.track,!0))}}if(!("getStats"in n.RTCRtpReceiver.prototype)){let i=n.RTCPeerConnection.prototype.getReceivers;i&&(n.RTCPeerConnection.prototype.getReceivers=function(){let r=i.apply(this,[]);return r.forEach(a=>a._pc=this),r}),Ci(n,"track",s=>(s.receiver._pc=s.srcElement,s)),n.RTCRtpReceiver.prototype.getStats=function(){let r=this;return this._pc.getStats().then(a=>bd(a,r.track,!1))}}if(!("getStats"in n.RTCRtpSender.prototype&&"getStats"in n.RTCRtpReceiver.prototype))return;let t=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof n.MediaStreamTrack){let s=arguments[0],r,a,o;return this.getSenders().forEach(c=>{c.track===s&&(r?o=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(a?o=!0:a=c),c.track===s)),o||r&&a?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():a?a.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function c0(n){n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(a=>this._shimmedLocalStreams[a][0])};let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addTrack=function(a,o){if(!o)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};let c=e.apply(this,arguments);return this._shimmedLocalStreams[o.id]?this._shimmedLocalStreams[o.id].indexOf(c)===-1&&this._shimmedLocalStreams[o.id].push(c):this._shimmedLocalStreams[o.id]=[o,c],c};let t=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(a){this._shimmedLocalStreams=this._shimmedLocalStreams||{},a.getTracks().forEach(l=>{if(this.getSenders().find(h=>h.track===l))throw new DOMException("Track already exists.","InvalidAccessError")});let o=this.getSenders();t.apply(this,arguments);let c=this.getSenders().filter(l=>o.indexOf(l)===-1);this._shimmedLocalStreams[a.id]=[a].concat(c)};let i=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[a.id],i.apply(this,arguments)};let s=n.RTCPeerConnection.prototype.removeTrack;n.RTCPeerConnection.prototype.removeTrack=function(a){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},a&&Object.keys(this._shimmedLocalStreams).forEach(o=>{let c=this._shimmedLocalStreams[o].indexOf(a);c!==-1&&this._shimmedLocalStreams[o].splice(c,1),this._shimmedLocalStreams[o].length===1&&delete this._shimmedLocalStreams[o]}),s.apply(this,arguments)}}function Ed(n,e){if(!n.RTCPeerConnection)return;if(n.RTCPeerConnection.prototype.addTrack&&e.version>=65)return c0(n);let t=n.RTCPeerConnection.prototype.getLocalStreams;n.RTCPeerConnection.prototype.getLocalStreams=function(){let u=t.apply(this);return this._reverseStreams=this._reverseStreams||{},u.map(h=>this._reverseStreams[h.id])};let i=n.RTCPeerConnection.prototype.addStream;n.RTCPeerConnection.prototype.addStream=function(u){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},u.getTracks().forEach(h=>{if(this.getSenders().find(p=>p.track===h))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[u.id]){let h=new n.MediaStream(u.getTracks());this._streams[u.id]=h,this._reverseStreams[h.id]=u,u=h}i.apply(this,[u])};let s=n.RTCPeerConnection.prototype.removeStream;n.RTCPeerConnection.prototype.removeStream=function(u){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[u.id]||u]),delete this._reverseStreams[this._streams[u.id]?this._streams[u.id].id:u.id],delete this._streams[u.id]},n.RTCPeerConnection.prototype.addTrack=function(u,h){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");let f=[].slice.call(arguments,1);if(f.length!==1||!f[0].getTracks().find(_=>_===u))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===u))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};let m=this._streams[h.id];if(m)m.addTrack(u),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{let _=new n.MediaStream([u]);this._streams[h.id]=_,this._reverseStreams[_.id]=h,this.addStream(_)}return this.getSenders().find(_=>_.track===u)};function r(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],m=l._streams[p.id];h=h.replace(new RegExp(m.id,"g"),p.id)}),new RTCSessionDescription({type:u.type,sdp:h})}function a(l,u){let h=u.sdp;return Object.keys(l._reverseStreams||[]).forEach(f=>{let p=l._reverseStreams[f],m=l._streams[p.id];h=h.replace(new RegExp(p.id,"g"),m.id)}),new RTCSessionDescription({type:u.type,sdp:h})}["createOffer","createAnswer"].forEach(function(l){let u=n.RTCPeerConnection.prototype[l],h={[l](){let f=arguments;return arguments.length&&typeof arguments[0]=="function"?u.apply(this,[m=>{let _=r(this,m);f[0].apply(null,[_])},m=>{f[1]&&f[1].apply(null,m)},arguments[2]]):u.apply(this,arguments).then(m=>r(this,m))}};n.RTCPeerConnection.prototype[l]=h[l]});let o=n.RTCPeerConnection.prototype.setLocalDescription;n.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?o.apply(this,arguments):(arguments[0]=a(this,arguments[0]),o.apply(this,arguments))};let c=Object.getOwnPropertyDescriptor(n.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(n.RTCPeerConnection.prototype,"localDescription",{get(){let l=c.get.apply(this);return l.type===""?l:r(this,l)}}),n.RTCPeerConnection.prototype.removeTrack=function(u){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!u._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(u._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let f;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(_=>u.track===_)&&(f=this._streams[p])}),f&&(f.getTracks().length===1?this.removeStream(this._reverseStreams[f.id]):f.removeTrack(u.track),this.dispatchEvent(new Event("negotiationneeded")))}}function Xl(n,e){!n.RTCPeerConnection&&n.webkitRTCPeerConnection&&(n.RTCPeerConnection=n.webkitRTCPeerConnection),n.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]})}function Ad(n,e){e.version>102||Ci(n,"negotiationneeded",t=>{let i=t.target;if(!((e.version<72||i.getConfiguration&&i.getConfiguration().sdpSemantics==="plan-b")&&i.signalingState!=="stable"))return t})}var Kl={};Yr(Kl,{shimAddTransceiver:()=>Dd,shimCreateAnswer:()=>Fd,shimCreateOffer:()=>Ud,shimGetDisplayMedia:()=>l0,shimGetParameters:()=>Nd,shimGetStats:()=>Rd,shimGetUserMedia:()=>Yl,shimOnTrack:()=>Cd,shimPeerConnection:()=>$l,shimRTCDataChannel:()=>kd,shimReceiverGetStats:()=>Id,shimRemoveStream:()=>Ld,shimSenderGetStats:()=>Pd});function Yl(n,e){let t=n&&n.navigator;if(!t.mediaDevices)return;let i=n&&n.MediaStreamTrack;if(t.getUserMedia=function(s,r,a){Hr("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,a)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){let s=function(a,o,c){o in a&&!(c in a)&&(a[c]=a[o],delete a[o])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(a){return typeof a=="object"&&typeof a.audio=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a.audio,"autoGainControl","mozAutoGainControl"),s(a.audio,"noiseSuppression","mozNoiseSuppression")),r(a)},i&&i.prototype.getSettings){let a=i.prototype.getSettings;i.prototype.getSettings=function(){let o=a.apply(this,arguments);return s(o,"mozAutoGainControl","autoGainControl"),s(o,"mozNoiseSuppression","noiseSuppression"),o}}if(i&&i.prototype.applyConstraints){let a=i.prototype.applyConstraints;i.prototype.applyConstraints=function(o){return this.kind==="audio"&&typeof o=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o,"autoGainControl","mozAutoGainControl"),s(o,"noiseSuppression","mozNoiseSuppression")),a.apply(this,[o])}}}}function l0(n,e){n.navigator.mediaDevices&&(n.navigator.mediaDevices&&"getDisplayMedia"in n.navigator.mediaDevices||(n.navigator.mediaDevices.getDisplayMedia=function(i){if(!(i&&i.video)){let s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return i.video===!0?i.video={mediaSource:e}:i.video.mediaSource=e,n.navigator.mediaDevices.getUserMedia(i)}))}function Cd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function $l(n,e){typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||(!n.RTCPeerConnection&&n.mozRTCPeerConnection&&(n.RTCPeerConnection=n.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){let i=n.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?n.RTCIceCandidate:n.RTCSessionDescription)(arguments[0]),i.apply(this,arguments)}};n.RTCPeerConnection.prototype[t]=s[t]}))}function Rd(n,e){if(typeof n!="object"||!(n.RTCPeerConnection||n.mozRTCPeerConnection)||e.version>=151)return;let t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},i=n.RTCPeerConnection.prototype.getStats;n.RTCPeerConnection.prototype.getStats=function(){let[r,a,o]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):i.apply(this,[r||null]).then(c=>{if(e.version<53&&!a)try{c.forEach(l=>{l.type=t[l.type]||l.type})}catch(l){if(l.name!=="TypeError")throw l;c.forEach((u,h)=>{c.set(h,Object.assign({},u,{type:t[u.type]||u.type}))})}return c}).then(a,o)}}function Pd(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpSender.prototype)return;let e=n.RTCPeerConnection.prototype.getSenders;e&&(n.RTCPeerConnection.prototype.getSenders=function(){let s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});let t=n.RTCPeerConnection.prototype.addTrack;t&&(n.RTCPeerConnection.prototype.addTrack=function(){let s=t.apply(this,arguments);return s._pc=this,s}),n.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function Id(n){if(!(typeof n=="object"&&n.RTCPeerConnection&&n.RTCRtpSender)||n.RTCRtpSender&&"getStats"in n.RTCRtpReceiver.prototype)return;let e=n.RTCPeerConnection.prototype.getReceivers;e&&(n.RTCPeerConnection.prototype.getReceivers=function(){let i=e.apply(this,[]);return i.forEach(s=>s._pc=this),i}),Ci(n,"track",t=>(t.receiver._pc=t.srcElement,t)),n.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function Ld(n){!n.RTCPeerConnection||"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){Hr("removeStream","removeTrack"),this.getSenders().forEach(i=>{i.track&&t.getTracks().includes(i.track)&&this.removeTrack(i)})})}function kd(n){n.DataChannel&&!n.RTCDataChannel&&(n.RTCDataChannel=n.DataChannel)}function Dd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.addTransceiver;t&&(n.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];let r=s.length>0;r&&s.forEach(o=>{if("rid"in o&&!/^[a-z0-9]{0,16}$/i.test(o.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in o&&!(parseFloat(o.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in o&&!(parseFloat(o.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});let a=t.apply(this,arguments);if(r){let{sender:o}=a,c=o.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,o.sendEncodings=s,this.setParametersPromises.push(o.setParameters(c).then(()=>{delete o.sendEncodings}).catch(()=>{delete o.sendEncodings})))}return a})}function Nd(n,e){if(!(typeof n=="object"&&n.RTCRtpSender)||e.version>=110)return;let t=n.RTCRtpSender.prototype.getParameters;t&&(n.RTCRtpSender.prototype.getParameters=function(){let s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function Ud(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function Fd(n,e){if(!(typeof n=="object"&&n.RTCPeerConnection)||e.version>=110)return;let t=n.RTCPeerConnection.prototype.createAnswer;n.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}var Jl={};Yr(Jl,{shimAudioContext:()=>Xd,shimCallbacksAPI:()=>zd,shimConstraints:()=>u0,shimCreateOfferLegacy:()=>Wd,shimGetUserMedia:()=>Gd,shimLocalStreamsAPI:()=>Od,shimRTCIceServerUrls:()=>Vd,shimRemoteStreamsAPI:()=>Bd,shimTrackEventTransceiver:()=>Hd});function Od(n){if(!(typeof n!="object"||!n.RTCPeerConnection)){if("getLocalStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in n.RTCPeerConnection.prototype)){let e=n.RTCPeerConnection.prototype.addTrack;n.RTCPeerConnection.prototype.addStream=function(i){this._localStreams||(this._localStreams=[]),this._localStreams.includes(i)||this._localStreams.push(i),i.getAudioTracks().forEach(s=>e.call(this,s,i)),i.getVideoTracks().forEach(s=>e.call(this,s,i))},n.RTCPeerConnection.prototype.addTrack=function(i,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);let i=this._localStreams.indexOf(t);if(i===-1)return;this._localStreams.splice(i,1);let s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function Bd(n){if(!(typeof n!="object"||!n.RTCPeerConnection)&&("getRemoteStreams"in n.RTCPeerConnection.prototype||(n.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in n.RTCPeerConnection.prototype))){Object.defineProperty(n.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=i=>{i.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);let r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});let e=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){let i=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(i._remoteStreams||(i._remoteStreams=[]),i._remoteStreams.indexOf(r)>=0)return;i._remoteStreams.push(r);let a=new Event("addstream");a.stream=r,i.dispatchEvent(a)})}),e.apply(i,arguments)}}}function zd(n){if(typeof n!="object"||!n.RTCPeerConnection)return;let e=n.RTCPeerConnection.prototype,t=e.createOffer,i=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,a=e.addIceCandidate;e.createOffer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=t.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f},e.createAnswer=function(l,u){let h=arguments.length>=2?arguments[2]:arguments[0],f=i.apply(this,[h]);return u?(f.then(l,u),Promise.resolve()):f};let o=function(c,l,u){let h=s.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h};e.setLocalDescription=o,o=function(c,l,u){let h=r.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.setRemoteDescription=o,o=function(c,l,u){let h=a.apply(this,[c]);return u?(h.then(l,u),Promise.resolve()):h},e.addIceCandidate=o}function Gd(n){let e=n&&n.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){let t=e.mediaDevices,i=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>i(u0(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=function(i,s,r){e.mediaDevices.getUserMedia(i).then(s,r)}.bind(e))}function u0(n){return n&&n.video!==void 0?Object.assign({},n,{video:xd(n.video)}):n}function Vd(n){if(!n.RTCPeerConnection)return;let e=n.RTCPeerConnection;n.RTCPeerConnection=function(i,s){if(i&&i.iceServers){let r=[];for(let a=0;a<i.iceServers.length;a++){let o=i.iceServers[a];o.urls===void 0&&o.url?(Hr("RTCIceServer.url","RTCIceServer.urls"),o=JSON.parse(JSON.stringify(o)),o.urls=o.url,delete o.url,r.push(o)):r.push(i.iceServers[a])}i.iceServers=r}return new e(i,s)},n.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(n.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function Hd(n){typeof n=="object"&&n.RTCTrackEvent&&"receiver"in n.RTCTrackEvent.prototype&&!("transceiver"in n.RTCTrackEvent.prototype)&&Object.defineProperty(n.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Wd(n){let e=n.RTCPeerConnection.prototype.createOffer;n.RTCPeerConnection.prototype.createOffer=function(i){if(i){typeof i.offerToReceiveAudio<"u"&&(i.offerToReceiveAudio=!!i.offerToReceiveAudio);let s=this.getTransceivers().find(a=>a.receiver.track.kind==="audio");i.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):i.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof i.offerToReceiveVideo<"u"&&(i.offerToReceiveVideo=!!i.offerToReceiveVideo);let r=this.getTransceivers().find(a=>a.receiver.track.kind==="video");i.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):i.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function Xd(n){typeof n!="object"||n.AudioContext||(n.AudioContext=n.webkitAudioContext)}var $d={};Yr($d,{removeExtmapAllowMixed:()=>Ql,shimAddIceCandidateNullOrEmpty:()=>so,shimConnectionState:()=>jl,shimMaxMessageSize:()=>no,shimParameterlessSetLocalDescription:()=>ro,shimRTCIceCandidate:()=>to,shimRTCIceCandidateRelayProtocol:()=>Zl,shimSendThrowTypeError:()=>io});var Wr=Ef(Yd());function to(n){if(!n.RTCIceCandidate||n.RTCIceCandidate&&"foundation"in n.RTCIceCandidate.prototype)return;let e=n.RTCIceCandidate;n.RTCIceCandidate=function(i){if(typeof i=="object"&&i.candidate&&i.candidate.indexOf("a=")===0&&(i=JSON.parse(JSON.stringify(i)),i.candidate=i.candidate.substring(2)),i.candidate&&i.candidate.length){let s=new e(i),r=Wr.default.parseCandidate(i.candidate);for(let a in r)a in s||Object.defineProperty(s,a,{value:r[a]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(i)},n.RTCIceCandidate.prototype=e.prototype,Ci(n,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new n.RTCIceCandidate(t.candidate),writable:"false"}),t))}function Zl(n){!n.RTCIceCandidate||n.RTCIceCandidate&&"relayProtocol"in n.RTCIceCandidate.prototype||Ci(n,"icecandidate",e=>{if(e.candidate){let t=Wr.default.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function no(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in n.RTCPeerConnection.prototype||Object.defineProperty(n.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});let t=function(o){if(!o||!o.sdp)return!1;let c=Wr.default.splitSections(o.sdp);return c.shift(),c.some(l=>{let u=Wr.default.parseMLine(l);return u&&u.kind==="application"&&u.protocol.indexOf("SCTP")!==-1})},i=function(o){let c=o.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;let l=parseInt(c[1],10);return l!==l?-1:l},s=function(o){let c=65536;return e.browser==="firefox"&&(e.version<57?o===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(o,c){let l=65536;e.browser==="firefox"&&e.version===57&&(l=65535);let u=Wr.default.matchPrefix(o.sdp,"a=max-message-size:");return u.length>0?l=parseInt(u[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(l=2147483637),l},a=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){let{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){let c=i(arguments[0]),l=s(c),u=r(arguments[0],c),h;l===0&&u===0?h=Number.POSITIVE_INFINITY:l===0||u===0?h=Math.max(l,u):h=Math.min(l,u);let f={};Object.defineProperty(f,"maxMessageSize",{get(){return h}}),this._sctp=f}return a.apply(this,arguments)}}function io(n,e){if(!(n.RTCPeerConnection&&"createDataChannel"in n.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){let a=s.send;s.send=function(){let c=arguments[0],l=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&l>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return a.apply(s,arguments)}}let i=n.RTCPeerConnection.prototype.createDataChannel;n.RTCPeerConnection.prototype.createDataChannel=function(){let r=i.apply(this,arguments);return t(r,this),r},Ci(n,"datachannel",s=>(t(s.channel,s.target),s))}function jl(n){if(!n.RTCPeerConnection||"connectionState"in n.RTCPeerConnection.prototype)return;let e=n.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{let i=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{let r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;let a=new Event("connectionstatechange",s);r.dispatchEvent(a)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),i.apply(this,arguments)}})}function Ql(n,e){if(!n.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;let t=n.RTCPeerConnection.prototype.setRemoteDescription;n.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){let r=s.sdp.split(`
`).filter(a=>a.trim()!=="a=extmap-allow-mixed").join(`
`);n.RTCSessionDescription&&s instanceof n.RTCSessionDescription?arguments[0]=new n.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function so(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(n.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function ro(n,e){if(!(n.RTCPeerConnection&&n.RTCPeerConnection.prototype))return;let t=n.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(n.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(a=>t.apply(this,[a]))})}var Ib=Ef(Yd());function h0({window:n}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){let t=eo,i=a0(n),s={browserDetails:i,commonShim:$d,extractVersion:Vr,disableLog:s0,disableWarnings:r0,sdp:Ib};switch(i.browser){case"chrome":if(!ql||!Xl||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(i.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=ql,so(n,i),ro(n,i),Wl(n,i),Sd(n,i),Xl(n,i),Md(n,i),Ed(n,i),wd(n,i),Td(n,i),Ad(n,i),to(n,i),Zl(n,i),jl(n,i),no(n,i),io(n,i),Ql(n,i);break;case"firefox":if(!Kl||!$l||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Kl,so(n,i),ro(n,i),Yl(n,i),$l(n,i),Rd(n,i),Cd(n,i),Ld(n,i),Pd(n,i),Id(n,i),kd(n,i),Dd(n,i),Nd(n,i),Ud(n,i),Fd(n,i),to(n,i),jl(n,i),no(n,i),io(n,i);break;case"safari":if(!Jl||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Jl,so(n,i),ro(n,i),Vd(n,i),Wd(n,i),zd(n,i),Od(n,i),Bd(n,i),Hd(n,i),Gd(n,i),Xd(n,i),to(n,i),Zl(n,i),no(n,i),io(n,i),Ql(n,i);break;default:t("Unsupported browser!");break}return s}var Lb=h0({window:typeof window>"u"?void 0:window}),Kd=Lb;function Js(n,e,t,i){Object.defineProperty(n,e,{get:t,set:i,enumerable:!0,configurable:!0})}var tu=class{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{let t=[],i=e.byteLength,s=Math.ceil(i/this.chunkedMTU),r=0,a=0;for(;a<i;){let o=Math.min(i,a+this.chunkedMTU),c=e.slice(a,o),l={__peerData:this._dataCount,n:r,data:c,total:s};t.push(l),a=o,r++}return this._dataCount++,t}}};function kb(n){let e=0;for(let s of n)e+=s.byteLength;let t=new Uint8Array(e),i=0;for(let s of n)t.set(s,i),i+=s.byteLength;return t}var Jd=Kd.default||Kd,ao=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){let n=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(n)?n==="chrome"?e>=this.minChromeVersion:n==="firefox"?e>=this.minFirefoxVersion:n==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Jd.browserDetails.browser}getVersion(){return Jd.browserDetails.version||0}isUnifiedPlanSupported(){let n=this.getBrowser(),e=Jd.browserDetails.version||0;if(n==="chrome"&&e<this.minChromeVersion)return!1;if(n==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,i=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),i=!0}catch{}finally{t&&t.close()}return i}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Db=n=>!n||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(n),f0=()=>Math.random().toString(36).slice(2),d0={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"},Zd=class extends tu{noop(){}blobToArrayBuffer(e,t){let i=new FileReader;return i.onload=function(s){s.target&&t(s.target.result)},i.readAsArrayBuffer(e),i}binaryStringToArrayBuffer(e){let t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=d0,this.browser=ao.getBrowser(),this.browserVersion=ao.getVersion(),this.pack=yd,this.unpack=vd,this.supports=(function(){let t={browser:ao.isBrowserSupported(),webRTC:ao.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let i;try{i=new RTCPeerConnection(d0),t.audioVideo=!0;let s;try{s=i.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!ao.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{i&&i.close()}return t})(),this.validateId=Db,this.randomToken=f0}},Ln=new Zd,Nb="PeerJS: ";var jd=class{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){let i=[Nb,...t];for(let s in i)i[s]instanceof Error&&(i[s]="("+i[s].name+") "+i[s].message);e>=3?console.log(...i):e>=2?console.warn("WARNING",...i):e>=1&&console.error("ERROR",...i)}constructor(){this._logLevel=0}},De=new jd,af={},Ub=Object.prototype.hasOwnProperty,An="~";function co(){}Object.create&&(co.prototype=Object.create(null),new co().__proto__||(An=!1));function Fb(n,e,t){this.fn=n,this.context=e,this.once=t||!1}function p0(n,e,t,i,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Fb(t,i||n,s),a=An?An+e:e;return n._events[a]?n._events[a].fn?n._events[a]=[n._events[a],r]:n._events[a].push(r):(n._events[a]=r,n._eventsCount++),n}function eu(n,e){--n._eventsCount===0?n._events=new co:delete n._events[e]}function yn(){this._events=new co,this._eventsCount=0}yn.prototype.eventNames=function(){var e=[],t,i;if(this._eventsCount===0)return e;for(i in t=this._events)Ub.call(t,i)&&e.push(An?i.slice(1):i);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};yn.prototype.listeners=function(e){var t=An?An+e:e,i=this._events[t];if(!i)return[];if(i.fn)return[i.fn];for(var s=0,r=i.length,a=new Array(r);s<r;s++)a[s]=i[s].fn;return a};yn.prototype.listenerCount=function(e){var t=An?An+e:e,i=this._events[t];return i?i.fn?1:i.length:0};yn.prototype.emit=function(e,t,i,s,r,a){var o=An?An+e:e;if(!this._events[o])return!1;var c=this._events[o],l=arguments.length,u,h;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),l){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,i),!0;case 4:return c.fn.call(c.context,t,i,s),!0;case 5:return c.fn.call(c.context,t,i,s,r),!0;case 6:return c.fn.call(c.context,t,i,s,r,a),!0}for(h=1,u=new Array(l-1);h<l;h++)u[h-1]=arguments[h];c.fn.apply(c.context,u)}else{var f=c.length,p;for(h=0;h<f;h++)switch(c[h].once&&this.removeListener(e,c[h].fn,void 0,!0),l){case 1:c[h].fn.call(c[h].context);break;case 2:c[h].fn.call(c[h].context,t);break;case 3:c[h].fn.call(c[h].context,t,i);break;case 4:c[h].fn.call(c[h].context,t,i,s);break;default:if(!u)for(p=1,u=new Array(l-1);p<l;p++)u[p-1]=arguments[p];c[h].fn.apply(c[h].context,u)}}return!0};yn.prototype.on=function(e,t,i){return p0(this,e,t,i,!1)};yn.prototype.once=function(e,t,i){return p0(this,e,t,i,!0)};yn.prototype.removeListener=function(e,t,i,s){var r=An?An+e:e;if(!this._events[r])return this;if(!t)return eu(this,r),this;var a=this._events[r];if(a.fn)a.fn===t&&(!s||a.once)&&(!i||a.context===i)&&eu(this,r);else{for(var o=0,c=[],l=a.length;o<l;o++)(a[o].fn!==t||s&&!a[o].once||i&&a[o].context!==i)&&c.push(a[o]);c.length?this._events[r]=c.length===1?c[0]:c:eu(this,r)}return this};yn.prototype.removeAllListeners=function(e){var t;return e?(t=An?An+e:e,this._events[t]&&eu(this,t)):(this._events=new co,this._eventsCount=0),this};yn.prototype.off=yn.prototype.removeListener;yn.prototype.addListener=yn.prototype.on;yn.prefixed=An;yn.EventEmitter=yn;af=yn;var Zs={};Js(Zs,"ConnectionType",()=>ms);Js(Zs,"PeerErrorType",()=>Jt);Js(Zs,"BaseConnectionErrorType",()=>Qd);Js(Zs,"DataConnectionErrorType",()=>of);Js(Zs,"SerializationType",()=>ou);Js(Zs,"SocketEventType",()=>ps);Js(Zs,"ServerMessageType",()=>vn);var ms=(function(n){return n.Data="data",n.Media="media",n})({}),Jt=(function(n){return n.BrowserIncompatible="browser-incompatible",n.Disconnected="disconnected",n.InvalidID="invalid-id",n.InvalidKey="invalid-key",n.Network="network",n.PeerUnavailable="peer-unavailable",n.SslUnavailable="ssl-unavailable",n.ServerError="server-error",n.SocketError="socket-error",n.SocketClosed="socket-closed",n.UnavailableID="unavailable-id",n.WebRTC="webrtc",n})({}),Qd=(function(n){return n.NegotiationFailed="negotiation-failed",n.ConnectionClosed="connection-closed",n})({}),of=(function(n){return n.NotOpenYet="not-open-yet",n.MessageToBig="message-too-big",n})({}),ou=(function(n){return n.Binary="binary",n.BinaryUTF8="binary-utf8",n.JSON="json",n.None="raw",n})({}),ps=(function(n){return n.Message="message",n.Disconnected="disconnected",n.Error="error",n.Close="close",n})({}),vn=(function(n){return n.Heartbeat="HEARTBEAT",n.Candidate="CANDIDATE",n.Offer="OFFER",n.Answer="ANSWER",n.Open="OPEN",n.Error="ERROR",n.IdTaken="ID-TAKEN",n.InvalidKey="INVALID-KEY",n.Leave="LEAVE",n.Expire="EXPIRE",n})({}),m0="1.5.5",ef=class extends af.EventEmitter{constructor(e,t,i,s,r,a=5e3){super(),this.pingInterval=a,this._disconnected=!0,this._messagesQueue=[];let o=e?"wss://":"ws://";this._baseUrl=o+t+":"+i+s+"peerjs?key="+r}start(e,t){this._id=e;let i=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(i+"&version="+m0),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),De.log("Server message received:",r)}catch{De.log("Invalid server message",s.data);return}this.emit(ps.Message,r)},this._socket.onclose=s=>{this._disconnected||(De.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(ps.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),De.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){De.log("Cannot send heartbeat, because socket closed");return}let e=JSON.stringify({type:vn.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){let e=[...this._messagesQueue];this._messagesQueue=[];for(let t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(ps.Error,"Invalid message");return}if(!this._wsOpen())return;let t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}},nu=class{constructor(e){this.connection=e}startConnection(e){let t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===ms.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){let i=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(i.label,s);i._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){De.log("Creating RTCPeerConnection.");let e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){let t=this.connection.peer,i=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;De.log("Listening for ICE candidates."),e.onicecandidate=a=>{!a.candidate||!a.candidate.candidate||(De.log(`Received ICE candidates for ${t}:`,a.candidate),r.socket.send({type:vn.Candidate,payload:{candidate:a.candidate,type:s,connectionId:i},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":De.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Qd.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":De.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Qd.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":De.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},De.log("Listening for data channel"),e.ondatachannel=a=>{De.log("Received data channel");let o=a.channel;r.getConnection(t,i)._initializeDataChannel(o)},De.log("Listening for remote stream"),e.ontrack=a=>{De.log("Received remote stream");let o=a.streams[0],c=r.getConnection(t,i);if(c.type===ms.Media){let l=c;this._addStreamToMediaConnection(o,l)}}}cleanup(){De.log("Cleaning up PeerConnection to "+this.connection.peer);let e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};let t=e.signalingState!=="closed",i=!1,s=this.connection.dataChannel;s&&(i=!!s.readyState&&s.readyState!=="closed"),(t||i)&&e.close()}async _makeOffer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createOffer(this.connection.options.constraints);De.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`);let s={sdp:i,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===ms.Data){let r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:vn.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(Jt.WebRTC,s),De.log("Failed to setLocalDescription, ",s))}}catch(i){t.emitError(Jt.WebRTC,i),De.log("Failed to createOffer, ",i)}}async _makeAnswer(){let e=this.connection.peerConnection,t=this.connection.provider;try{let i=await e.createAnswer();De.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(i.sdp=this.connection.options.sdpTransform(i.sdp)||i.sdp);try{await e.setLocalDescription(i),De.log("Set localDescription:",i,`for:${this.connection.peer}`),t.socket.send({type:vn.Answer,payload:{sdp:i,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(Jt.WebRTC,s),De.log("Failed to setLocalDescription, ",s)}}catch(i){t.emitError(Jt.WebRTC,i),De.log("Failed to create answer, ",i)}}async handleSDP(e,t){t=new RTCSessionDescription(t);let i=this.connection.peerConnection,s=this.connection.provider;De.log("Setting remote description",t);let r=this;try{await i.setRemoteDescription(t),De.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(a){s.emitError(Jt.WebRTC,a),De.log("Failed to setRemoteDescription, ",a)}}async handleCandidate(e){De.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),De.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(Jt.WebRTC,t),De.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(De.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return De.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(i=>{t.addTrack(i,e)})}_addStreamToMediaConnection(e,t){De.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}},iu=class extends af.EventEmitter{emitError(e,t){De.error("Error:",t),this.emit("error",new tf(`${e}`,t))}},tf=class extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}},su=class extends iu{get open(){return this._open}constructor(e,t,i){super(),this.peer=e,this.provider=t,this.options=i,this._open=!1,this.metadata=i.metadata}},ru=class n extends su{static#e=this.ID_PREFIX="mc_";get type(){return ms.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,i){super(e,t,i),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||n.ID_PREFIX+Ln.randomToken(),this._negotiator=new nu(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){De.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){let t=e.type,i=e.payload;switch(e.type){case vn.Answer:this._negotiator.handleSDP(t,i.sdp),this._open=!0;break;case vn.Candidate:this._negotiator.handleCandidate(i.candidate);break;default:De.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){De.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});let i=this.provider._getMessages(this.connectionId);for(let s of i)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}},nf=class{constructor(e){this._options=e}_buildRequest(e){let t=this._options.secure?"https":"http",{host:i,port:s,path:r,key:a}=this._options,o=new URL(`${t}://${i}:${s}${r}${a}/${e}`);return o.searchParams.set("ts",`${Date.now()}${Math.random()}`),o.searchParams.set("version",m0),fetch(o.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{let e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){De.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Ln.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{let e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Ln.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw De.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}},au=class n extends su{static#e=this.ID_PREFIX="dc_";static#t=this.MAX_BUFFERED_AMOUNT=8388608;get type(){return ms.Data}constructor(e,t,i){super(e,t,i),this.connectionId=this.options.connectionId||n.ID_PREFIX+f0(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new nu(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{De.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{De.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{De.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(of.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){let t=e.payload;switch(e.type){case vn.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case vn.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:De.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}},lo=class extends au{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>au.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return De.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;let e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e?.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}},oo=class extends lo{close(e){super.close(e),this._chunkedData={}}constructor(e,t,i){super(e,t,i),this.chunker=new tu,this.serialization=ou.Binary,this._chunkedData={}}_handleDataMessage({data:e}){let t=vd(e),i=t.__peerData;if(i){if(i.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){let t=e.__peerData,i=this._chunkedData[t]||{data:[],count:0,total:e.total};if(i.data[e.n]=new Uint8Array(e.data),i.count++,this._chunkedData[t]=i,i.total===i.count){delete this._chunkedData[t];let s=kb(i.data);this._handleDataMessage({data:s})}}_send(e,t){let i=yd(e);if(i instanceof Promise)return this._send_blob(i);if(!t&&i.byteLength>this.chunker.chunkedMTU){this._sendChunks(i);return}this._bufferedSend(i)}async _send_blob(e){let t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){let t=this.chunker.chunk(e);De.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(let i of t)this.send(i,!0)}},sf=class extends lo{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=ou.None}},rf=class extends lo{_handleDataMessage({data:e}){let t=this.parse(this.decoder.decode(e)),i=t.__peerData;if(i&&i.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){let i=this.encoder.encode(this.stringify(e));if(i.byteLength>=Ln.chunkedMTU){this.emitError(of.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(i)}constructor(...e){super(...e),this.serialization=ou.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}};var uo=class n extends iu{static#e=this.DEFAULT_KEY="peerjs";get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){let e=Object.create(null);for(let[t,i]of this._connections)e[t]=i;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:sf,json:rf,binary:oo,"binary-utf8":oo,default:oo},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let i;if(e&&e.constructor==Object?t=e:e&&(i=e.toString()),t={debug:0,host:Ln.CLOUD_HOST,port:Ln.CLOUD_PORT,path:"/",key:n.DEFAULT_KEY,token:Ln.randomToken(),config:Ln.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Ln.CLOUD_HOST?this._options.secure=Ln.isSecure():this._options.host==Ln.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&De.setLogFunction(this._options.logFunction),De.logLevel=this._options.debug||0,this._api=new nf(t),this._socket=this._createServerConnection(),!Ln.supports.audioVideo&&!Ln.supports.data){this._delayedAbort(Jt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(i&&!Ln.validateId(i)){this._delayedAbort(Jt.InvalidID,`ID "${i}" is invalid`);return}i?this._initialize(i):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(Jt.ServerError,s))}_createServerConnection(){let e=new ef(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(ps.Message,t=>{this._handleMessage(t)}),e.on(ps.Error,t=>{this._abort(Jt.SocketError,t)}),e.on(ps.Disconnected,()=>{this.disconnected||(this.emitError(Jt.Network,"Lost connection to server."),this.disconnect())}),e.on(ps.Close,()=>{this.disconnected||this._abort(Jt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){let t=e.type,i=e.payload,s=e.src;switch(t){case vn.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case vn.Error:this._abort(Jt.ServerError,i.msg);break;case vn.IdTaken:this._abort(Jt.UnavailableID,`ID "${this.id}" is taken`);break;case vn.InvalidKey:this._abort(Jt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case vn.Leave:De.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case vn.Expire:this.emitError(Jt.PeerUnavailable,`Could not connect to peer ${s}`);break;case vn.Offer:{let r=i.connectionId,a=this.getConnection(s,r);if(a&&(a.close(),De.warn(`Offer received for existing Connection ID:${r}`)),i.type===ms.Media){let c=new ru(s,this,{connectionId:r,_payload:i,metadata:i.metadata});a=c,this._addConnection(s,a),this.emit("call",c)}else if(i.type===ms.Data){let c=new this._serializers[i.serialization](s,this,{connectionId:r,_payload:i,metadata:i.metadata,label:i.label,serialization:i.serialization,reliable:i.reliable});a=c,this._addConnection(s,a),this.emit("connection",c)}else{De.warn(`Received malformed connection type:${i.type}`);return}let o=this._getMessages(r);for(let c of o)a.handleMessage(c);break}default:{if(!i){De.warn(`You received a malformed message from ${s} of type ${t}`);return}let r=i.connectionId,a=this.getConnection(s,r);a&&a.peerConnection?a.handleMessage(e):r?this._storeMessage(r,e):De.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){let t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(Jt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}let i=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,i),i}call(e,t,i={}){if(this.disconnected){De.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(Jt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){De.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}let s=new ru(e,this,{...i,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){De.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){let t=this._connections.get(e.peer);if(t){let i=t.indexOf(e);i!==-1&&t.splice(i,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){let i=this._connections.get(e);if(!i)return null;for(let s of i)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){De.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(De.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(let e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){let t=this._connections.get(e);if(t)for(let i of t)i.close()}disconnect(){if(this.disconnected)return;let e=this.id;De.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)De.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)De.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(Jt.ServerError,t))}};var g0="son-sinyal-1912-",v0="ABCDEFGHJKLMNPRSTUVYZ",y0='{"t":"hb"}';function _0(){let n={readyState:0,onopen:null,onmessage:null,onclose:null,onerror:null},e=null,t=null,i=0,s=0,r=0,a=0,o=p=>n.onmessage?.({data:typeof p=="string"?p:JSON.stringify(p)}),c=()=>{if(!t)return;let p=t;t=null,clearInterval(r);try{p.close()}catch{}o({t:"peer",on:0})},l=p=>{t=p,i=performance.now(),p.on("data",m=>{t===p&&(i=performance.now(),m!==y0&&o(m))}),p.on("close",()=>{t===p&&c()}),p.on("error",()=>{t===p&&c()}),clearInterval(r),r=setInterval(()=>{if(t){if(performance.now()-i>12e3)return c();t.open&&t.send(y0)}},1500),o({t:"peer",on:1})},u=p=>{o({t:"err",m:p}),n.onerror?.(),o({t:"err",m:p})},h=()=>{s=0;let p=Array.from({length:4},()=>v0[Math.random()*v0.length|0]).join(""),m=e=new uo(g0+p),_=!1;m.on("open",()=>{_||(_=!0,o({t:"room",code:p,slot:0}))}),m.on("disconnected",()=>{e===m&&!m.destroyed&&setTimeout(()=>{!m.destroyed&&m.disconnected&&m.reconnect()},1500)}),m.on("connection",v=>v.on("open",()=>{if(t){v.send(JSON.stringify({t:"err",m:"Oda dolu."})),setTimeout(()=>v.close(),800);return}v.send(JSON.stringify({t:"room",code:p,slot:1})),l(v)})),m.on("error",v=>{v.type==="unavailable-id"&&a++<5?(m.destroy(),h()):_||u("Oda kurulamad\u0131. \u0130nternet ba\u011Flant\u0131n\u0131 kontrol et.")})},f=p=>{s=1;let m=String(p||"").toUpperCase().trim(),_=e=new uo,v=!1,g=setTimeout(()=>{!v&&e===_&&u("Arkada\u015F\u0131na ba\u011Flan\u0131lamad\u0131. \u0130kinizden birinin a\u011F\u0131 do\u011Frudan ba\u011Flant\u0131y\u0131 engelliyor olabilir.")},25e3);_.on("open",()=>{if(t||v)return;let x=_.connect(g0+m,{reliable:!0,serialization:"raw"});x.on("data",w=>{if(v)return;let T;try{T=JSON.parse(w)}catch{return}if(T.t==="err"){clearTimeout(g),o(T);return}T.t==="room"&&(v=!0,clearTimeout(g),o(T),l(x))})}),_.on("error",x=>{v||(clearTimeout(g),u(x.type==="peer-unavailable"?"Oda bulunamad\u0131.":"Ba\u011Flan\u0131lamad\u0131. \u0130nternet ba\u011Flant\u0131n\u0131 kontrol et."))})};return n.send=p=>{let m=null;if(!e||e.destroyed||!t){try{m=JSON.parse(p)}catch{return}if(m.t==="host")return h();if(m.t==="join")return e?.destroy(),f(m.code)}t?.open&&t.send(p)},n.close=()=>{n.readyState=3,clearInterval(r);let p=t;t=null;try{p?.close()}catch{}setTimeout(()=>e?.destroy(),200)},addEventListener("pagehide",()=>{try{t?.close(),e?.destroy()}catch{}}),setTimeout(()=>{n.readyState=1,n.onopen?.()}),n}var gs=new URLSearchParams(location.search);window.G=d;gs.has("bot")&&Promise.resolve().then(()=>(C0(),A0)).then(n=>{window.B=n,window.playMode=du});gs.get("view")?Fm(gs):Xb();async function Xb(){Ke.init(),d.CH=[{...e0},...Qa.slice(1)];let n=(e,t)=>{Ge("#ldb").style.width=e+"%",Ge("#ldt").textContent=t};try{n(8,"Dokular y\xFCkleniyor\u2026"),await d.boot(),n(35,"Yolcular gemiye biniyor\u2026"),await Promise.all(["gent","lady","officer","stoker","child"].map(Qh)),n(60,"Gemi suya iniyor\u2026"),await Gs("ship"),n(80,"Lambalar yak\u0131l\u0131yor\u2026"),Gs("boiler"),await I0(),gs.get("oda")&&(D0.joinui(),Ge("#jc").value=gs.get("oda").toUpperCase().slice(0,4))}catch(e){console.error(e),n(100,"Y\xFCklenemedi: "+e.message)}}async function I0(){d.over=!1,d.paused=!1,d.tok++,d.tasks.forEach(n=>n.no(0)),d.tasks=[],d.net?.close(),d.net=null,d.menu=!0,d.ch=0,Ke.say(null),Ke.bars(0),Ge("#fade").style.opacity=0,Ge("#choice").classList.remove("on"),await d.load(0),d.menu=!0;{let n=hu();Ge("#bcont").hidden=!n,n&&(Ge("#scont").textContent=k0(n))}Ke.screen("s-main"),le.music("menu"),document.exitPointerLock?.()}var L0=()=>{le.init();let n=gn.get("opt",{});le.setVol(n.vm??.7,n.vs??.9)};addEventListener("pointerdown",L0,{capture:!0});addEventListener("keydown",L0,{capture:!0});var uu=null,hu=()=>{let n=gn.get("save",null);return n&&Qa[n.ch]?n:null},k0=n=>`B\xF6l\xFCm ${n.ch} \xB7 ${Qa[n.ch].name}`,du=(n,e,t,i=0,s=null)=>{d.menu=!1,d.over=!1,d.active=e,d.host=!0,d.carry={boat:1,...s||(t>1?gn.get("carry",{}):{})},d.setRoles(n),Ke.screen(null),d.lockMouse(),d.start(t,i)},ff=(n,e=1)=>{if(uu={mode:n,ch:e},n==="split"){du("split",0,e);return}Ge("#pkm").textContent="TEK BA\u015EINA",Ge("#pkh").textContent="Oyun s\u0131ras\u0131nda Tab ile istedi\u011Fin zaman di\u011Fer karaktere ge\xE7ebilirsin.",Ke.screen("s-pickl")},D0={cont(){let n=hu();n&&(n.mode==="net"?(Wt.res=!0,pf("host")):du(n.mode,n.mode==="solo"?n.role:0,n.ch,n.cp,n.carry))},last(){d.pause(!1),d.host?d.start(d.ch,d.W.cp||0):Ke.toast("Kontrol noktas\u0131na yaln\u0131z oday\u0131 kuran d\xF6nebilir.")},split:()=>ff("split"),solo:()=>ff("solo"),back(){d.menu&&d.net&&(d.net.close(),d.net=null,Wt.peer=!1),Ke.screen(d.menu?"s-main":"s-pause")},set:()=>Ke.screen("s-set"),how:()=>Ke.screen("s-how"),chap(){let n=Ge("#chl");n.innerHTML="";let e=gn.get("ch",1);Qa.slice(1).forEach((t,i)=>{let s=ai("li","","",n),r=ai("button","",`<i>${i+1}</i>${t.name}`,s);r.disabled=i+1>e&&!gs.has("all"),r.onclick=()=>{Ke.screen(null);let a=qb(i+1)}}),Ke.screen("s-chap")},resume:()=>d.pause(!1),retry(){d.pause(!1),d.host?d.start(d.ch,0):Ke.toast("B\xF6l\xFCm\xFC yaln\u0131z oday\u0131 kuran yeniden ba\u015Flatabilir.")},quit:()=>I0(),host:()=>pf("host"),joinui(){Ge("#je").textContent="",Ke.screen("s-join"),Ge("#jc").focus()},start(){if(!d.host)return;let n=Wt.role;d.net.send({t:"go",role:1-n});let e=Ge("#lbck").checked&&hu();N0(n,e?e.ch:1,e?e.cp:0,e?e.carry:null)}};function qb(n){uu={ch:n};let e=Ge("#chl");e.innerHTML="";for(let[t,i]of[["split","Ayn\u0131 bilgisayarda iki ki\u015Fi"],["solo","Tek ba\u015F\u0131na"]]){let s=ai("li","","",e);ai("button","",`<i>\u203A</i>${i}`,s).onclick=()=>ff(t,n)}Ke.screen("s-chap")}document.addEventListener("click",n=>{let e=n.target.closest("[data-a]");e&&D0[e.dataset.a]?.();let t=n.target.closest("[data-l]");t&&du(uu.mode,+t.dataset.l,uu.ch);let i=n.target.closest("[data-r]");i&&d.host&&Wt.on&&(Wt.role=+i.dataset.r,lu())});Ge("#cv").addEventListener("click",()=>d.lockMouse());document.addEventListener("pointerlockchange",()=>{});var R0=location.hostname.endsWith("github.io")||gs.has("p2p"),Wt={role:0,on:!1,peer:!1,code:""},lu=()=>{Ge("#code").textContent=Wt.code||"\xB7\xB7\xB7\xB7",document.querySelectorAll("[data-r]").forEach(e=>e.classList.toggle("on",+e.dataset.r===Wt.role)),Ge("#lbs").textContent=Wt.peer?d.host?`Arkada\u015F\u0131n geldi. Sen ${Vi[Wt.role]}, o ${Vi[1-Wt.role]}.`:`Odadas\u0131n. Sen ${Vi[Wt.role]} olacaks\u0131n. Oda sahibinin ba\u015Flatmas\u0131n\u0131 bekle.`:"Arkada\u015F\u0131n bekleniyor\u2026";let n=Ge("#lbgo");n.disabled=!Wt.peer,n.style.display=d.host?"":"none",d.host&&Wt.peer&&d.net?.send({t:"role",role:1-Wt.role})};function N0(n,e,t=0,i=null){d.menu=!1,d.over=!1,d.active=n,d.setRoles("net"),d.carry={boat:1,...i},Ke.screen(null),d.lockMouse(),d.peerReady=!1,d.host&&d.start(e,t)}function pf(n,e){d.net?.close();let t=R0?_0():new WebSocket((location.protocol==="https:"?"wss://":"ws://")+location.host+"/ws"),i={send:s=>t.readyState===1&&t.send(JSON.stringify(s)),close(){t.onclose=null,t.close()}};d.net=i,Wt.on=!0,Wt.peer=!1,t.onerror=()=>{Ge("#je").textContent="Sunucuya ba\u011Flan\u0131lamad\u0131."},t.onopen=()=>i.send(n==="host"?{t:"host"}:{t:"join",code:e}),t.onclose=()=>{d.menu||(Ke.toast("Sunucu ba\u011Flant\u0131s\u0131 koptu."),P0()),d.net=null},t.onmessage=async s=>{let r=JSON.parse(s.data);switch(r.t){case"err":Ge("#je").textContent=r.m;break;case"room":Wt.code=r.code,d.host=r.slot===0,Wt.role=d.host?0:1,Ke.screen("s-lobby");{let a=d.host&&hu();Ge("#lbc").hidden=!a,a&&(Ge("#lbcs").textContent="("+k0(a)+")"),Ge("#lbck").checked=!!(a&&Wt.res),Wt.res=!1}if(lu(),d.host&&R0){let a=`${location.origin}${location.pathname}?${gs.has("p2p")?"p2p=1&":""}oda=${r.code}`;Ge("#lbi").innerHTML=`Arkada\u015F\u0131na bu linki at: <b>${a}</b> <button class="t" id="cpl">Linki kopyala</button>`,Ge("#cpl").onclick=async()=>{try{await navigator.clipboard.writeText(a),Ge("#cpl").textContent="Kopyaland\u0131"}catch{getSelection().selectAllChildren(Ge("#lbi b"))}}}else if(d.host)try{let a=await(await fetch("/api/info")).json(),o=location.hostname==="localhost"||location.hostname==="127.0.0.1"?a.lan.map(c=>`http://${c}:${a.port}`):[location.origin];Ge("#lbi").innerHTML=`Arkada\u015F\u0131n <b>${o.join("</b> ya da <b>")}</b> adresini a\xE7\u0131p bu kodu girsin.`}catch{}else Ge("#lbi").textContent="";break;case"peer":if(Wt.peer=!!r.on,d.menu)lu();else if(!r.on)Ke.toast("Arkada\u015F\u0131n ayr\u0131ld\u0131. Karakterini yapay zek\xE2 s\xFCrd\xFCr\xFCyor."),P0();else if(d.host){d.net=i,d.mode="net";let a=d.active;d.pl[1-a].ctl="net",d.pl[1-a].net=null,i.send({t:"go",role:1-a}),Ke.toast("Arkada\u015F\u0131n geri d\xF6nd\xFC."),d.start(d.ch,d.W.cp||0)}break;case"role":Wt.role=r.role,lu();break;case"go":N0(r.role,1);break;case"load":d.W={cp:r.cp},d.carry=r.carry||{},d.ldg=!0,r.W&&Object.assign(d.W,r.W),d.pre=[],await d.load(r.ch),d.ch=r.ch,d.ldg=!1;for(let a of d.pre)a();d.pre=[];break;case"rdy":d.peerReady=!0;break;case"s":{let a=d.pl[1-d.active];if(a.ctl!=="net")break;let o=a.net??={p:a.pos.clone()};o.p.set(...r.p),o.y=r.y,o.s=r.s,o.h=r.h,o.an=r.an,o.cy=r.cy;break}case"w":Object.assign(d.W,r.d);break;case"c":{let a=()=>d.doCue(r.n,r.a);d.ldg?d.pre.push(a):a();break}case"a":d.host&&d.onAct(r.id,r.role,r.v);break;case"skip":d.skip=!0;break}}}function P0(){d.net=null,d.mode="solo",d.host=!0,d.pl[1-d.active].ctl="ai",d.start(d.ch,d.W.cp||0)}Ge("#jf").onsubmit=n=>{n.preventDefault(),Ge("#je").textContent="",pf("join",Ge("#jc").value)};var Xr={br:1,ms:1,vm:.7,vs:.9,...gn.get("opt",{})};Ge("#q").value=gn.get("q",2);Ge("#q").onchange=n=>d.setQ(+n.target.value);for(let n of["br","ms","vm","vs"]){let e=Ge("#"+n);e.value=Xr[n],e.oninput=()=>{Xr[n]=+e.value,gn.set("opt",Xr),d.opt={...d.opt,...Xr},le.setVol(Xr.vm,Xr.vs)}}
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
