import{$ as L2,A as y3,B as R1,C as T1,D as B0,E as a2,F as h3,G as V0,H as E0,I as c1,J as g3,K as u3,L as I3,M as q3,N as D2,O as $3,P as Q0,Q as P0,R as s1,S as t1,W as Z1,a as J0,aa as m1,b as i1,ba as n1,c as Z0,ca as _1,d as k3,da as z3,e as b3,ea as E1,f as W3,fa as K0,g as k1,ga as j3,h as b1,ha as W0,i as _0,ia as l1,j as o1,ja as G2,k as f1,ka as O1,l as y1,la as b2,m as D3,ma as S0,n as L3,na as V1,o as N0,oa as H3,p as M0,pa as K2,q as f3,r as p1,ra as K1,s as k2,t as C0,u as m,v as N1,w as A2,x as e2,y as H1,z as r1}from"./three.js?v=p3ja4nr3";var F2=384,l2=128,J1=F2+2*l2,h2=[0.27,0.73].flatMap((T)=>[0.17,0.5,0.84].map((X)=>[+(G2*T).toFixed(3),1.22,+(b2*X).toFixed(3)])),B2=[0.03,0.09,0.2,0.38,0.62];function _3(T,X=1){let _=new $3(T,F2*h2.length/X,J1/X,L3,D3);return _.internalFormat="RGB9_E5",_.minFilter=_.magFilter=k1,_.generateMipmaps=!1,_.needsUpdate=!0,_}var c0=(T,X)=>{let _=new Uint32Array(X);for(let M=0;M<X;M++){let K=Math.max(0,T[M*4]),Y=Math.max(0,T[M*4+1]),Z=Math.max(0,T[M*4+2]),J=Math.max(K,Y,Z,0.000001),E=Math.max(-16,Math.floor(Math.log2(J)))+16,B=2**(E-24);if(Math.round(J/B)>511)E++,B*=2;_[M]=(E<<27|Math.round(Z/B)<<18|Math.round(Y/B)<<9|Math.round(K/B))>>>0}return _};async function x3(T,X,_,M){let K=new A2(F2*h2.length,J1,{type:f1,depthBuffer:!1}),Y=new D2(new Z1(2,2),new L2({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new k2},tile:{value:1},size:{value:_}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
 uniform samplerCube src;uniform float alpha,tile,size;uniform vec2 origin;
 float radical(int n){uint b=uint(n);b=(b<<16u)|(b>>16u);b=((b&0x55555555u)<<1u)|((b&0xAAAAAAAAu)>>1u);b=((b&0x33333333u)<<2u)|((b&0xCCCCCCCCu)>>2u);b=((b&0x0F0F0F0Fu)<<4u)|((b&0xF0F0F0F0u)>>4u);b=((b&0x00FF00FFu)<<8u)|((b&0xFF00FF00u)>>8u);return float(b)*2.3283064365386963e-10;}
 void main(){
  // One texel of gutter on every side repeats the neighbouring octant.
  vec2 e=(gl_FragCoord.xy-origin-1.)/(tile-2.)*2.-1.;
  if(abs(e.x)>1.)e=vec2(sign(e.x)*2.-e.x,-e.y);
  if(abs(e.y)>1.)e=vec2(-e.x,sign(e.y)*2.-e.y);
  vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));
  if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);
  n=normalize(n);
  vec3 t=normalize(cross(abs(n.y)<.9?vec3(0,1,0):vec3(1,0,0),n)),b=cross(n,t),sum=vec3(0.);float total=0.;
  const int N=384;float a2=alpha*alpha;
  for(int i=0;i<N;i++){
   float u=(float(i)+.5)/float(N),v=6.2831853*radical(i);
   float c=sqrt((1.-u)/(1.+(a2-1.)*u)),s=sqrt(max(0.,1.-c*c));
   vec3 h=t*(s*cos(v))+b*(s*sin(v))+n*c,l=2.*c*h-n;float nl=dot(n,l);
   if(nl<=0.)continue;
   float q=c*c*(a2-1.)+1.,pdf=a2/(3.14159*q*q)*.25;
   float lod=max(0.,.5*log2(6.*size*size/(float(N)*pdf*12.566))+.6);
   sum+=min(textureLod(src,l,lod).rgb,vec3(24.))*nl;total+=nl;
  }
  gl_FragColor=vec4(sum/max(total,1e-4),1.);
 }`}));Y.frustumCulled=!1;let Z=new _1(-1,1,1,-1,0,2),J=Y.material.uniforms,E=K.width*J1,B=new j3(_,{type:y1,generateMipmaps:!0,minFilter:b1}),N;M(null);for(let H=0;H<2;H++){for(let[S,U]of h2.entries()){console.info("Pass",H+1,"probe",S+1);let V=new z3(0.05,32,B);V.position.set(...U),V.update(T,X),J.src.value=B.texture;for(let[C,F]of B2.entries()){let G=C?l2:F2,O=S*F2+(C?(C-1)%2*l2:0),R=C?F2+Math.floor((C-1)/2)*l2:0;J.alpha.value=F,J.tile.value=G,J.origin.value.set(O,R),K.viewport.set(O,R,G,G),K.scissor.set(O,R,G,G),K.scissorTest=!0;let k=T.autoClear;T.autoClear=!1,T.setRenderTarget(K),T.render(Y,Z),T.setRenderTarget(null),T.autoClear=k}}let I=new Float32Array(E*4);T.readRenderTargetPixels(K,0,0,K.width,J1,I),N=c0(I,E),M(_3(N))}return N}function g1(T,X){let _=new Int32Array(X).fill(-1),M=new Int32Array(X).fill(-1);for(let K=0;K<T.length;K+=3)for(let Y=0;Y<3;Y++){let Z=T[K+Y],J=T[K+(Y+1)%3],E=T[K+(Y+2)%3],B=Math.min(J,E),N=Math.max(J,E);if(N<Z){if(M[Z]<0||B>_[Z]||B===_[Z]&&N>M[Z])_[Z]=B,M[Z]=N}else if(B<Z&&M[Z]<0)_[Z]=Math.max(_[Z],B)}for(let K=0;K<X;K++){if(_[K]<0)_[K]=K-1;if(M[K]<0)M[K]=_[K]}return{a:_,b:M}}var v3=(T,X,_)=>{let M=T[X]|T[_+X]<<8;return M>>>1^-(M&1)};function m0(T,{a:X,b:_}){let M=T.length/2,K=new Int32Array(M);for(let Y=0;Y<M;Y++)K[Y]=(Y?K[X[Y]]+K[_[Y]]>>1:0)+v3(T,Y,M);return K}function u1(T,X,_,{steps:M,turns:K}){let Y=new Uint16Array(12*X);for(let E=0;E<12;E+=4){let[B,N,H,I]=[0,0,0,0].map(()=>m0(T(2*X),_));for(let S=0,U=E;S<X;S++,U+=12)Y[U]=Math.min(65535,(N[S]+B[S])*257/M+0.5),Y[U+1]=Math.min(65535,B[S]*257/M+0.5),Y[U+2]=Math.min(65535,(H[S]+B[S])*257/M+0.5),Y[U+3]=Math.min(65535,I[S]*257/K+0.5)}return Y}var l0=0.002;function d0(T,X,_){let M=X%_?T[X-1]:0,K=X>=_?T[X-_]:0,Y=X%_&&X>=_?T[X-_-1]:0;return Y>=Math.max(M,K)?Math.min(M,K):Y<=Math.min(M,K)?Math.max(M,K):M+K-Y}function w3(T,X,_,M){let[K,Y,Z]=[0,0,0].map(()=>{let N=T(2*X),H=new Int32Array(X);for(let I=0;I<X;I++)H[I]=d0(H,I,_)+v3(N,I,X);return H}),J=-16*M,E=Float32Array.from({length:32*M},(N,H)=>Math.max(0,2**((H+J)/M)-l0)),B=new Uint32Array(X);for(let N=0;N<X;N++){let H=E[K[N]-J],I=E[K[N]+Y[N]-J],S=E[K[N]+Z[N]-J],U=Math.max(I,H,S,0.000001),V=Math.max(-16,Math.floor(Math.log2(U)))+16,C=2**(24-V);if(Math.round(U*C)>511)V++,C*=0.5;B[N]=(V<<27|Math.round(S*C)<<18|Math.round(H*C)<<9|Math.round(I*C))>>>0}return B}async function p3(T){let X=await fetch(T);if(!X.ok)throw Error("Could not load "+T+" ("+X.status+")");return X}function i0(){return new Promise((T,X)=>{let _=new URL("./model-worker.js",import.meta.url);_.search=new URL(import.meta.url).search;let M=new Worker(_,{type:"module"});M.onmessage=(K)=>{M.terminate(),T(K.data)},M.onerror=(K)=>{M.terminate(),X(Error(K.message||"Could not build the room"))}})}function c3(){let T=navigator.connection,X=performance.getEntriesByType("resource").filter((Y)=>Y.transferSize>0&&Y.encodedBodySize>30000&&Y.responseEnd>Y.responseStart&&/\/(three\.js|poster[^/]*|doorway-[^/]*)($|\?)/.test(Y.name)),_=X.reduce((Y,Z)=>Y+Z.encodedBodySize,0),M=X.reduce((Y,Z)=>Y+Z.responseEnd-Z.responseStart,0),K=M?_*0.008/M:T?.downlink;return{mbps:K,saveData:!!T?.saveData,slow:!!T?.saveData||K<8||!M&&/2g|3g/.test(T?.effectiveType)}}async function m3(T,X){let _=await p3(T),M=Number(_.headers.get("content-length")),K=_.body,Y=0;if(M&&X)K=K.pipeThrough(new TransformStream({transform(J,E){Y+=J.byteLength,X(Math.min(1,Y/M)),E.enqueue(J)}}));let Z=await new Response(K.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return X?.(1),Z}async function o0(T,X,_){let M=await m3(T,_),K=new Uint8Array(M),Y=0;function Z(S){let U=K.subarray(Y,Y+S);if(U.length!==S)throw Error("Incomplete room data");return Y+=S,U}function J(S,U){let V=Z(S*U),C=new Uint8Array(V.length);for(let F=0,G=0;F<U;F++){let O=0;for(let R=F;R<V.length;R+=U)O=C[R]=O+V[G++]&255}return C}function E(S,U){let V=U<65536?new Uint16Array(S):new Uint32Array(S),C=0;for(let F=0;F<S;F++){let G=0,O=0,R;do R=K[Y++],G|=(R&127)<<O,O+=7;while(R>127);if(C+=G>>>1^-(G&1),C<0||C>=U)throw Error("Bad mesh index");V[F]=C}return V}let B=new DataView(M).getUint32(0,!0);Y=4;let N=JSON.parse(new TextDecoder().decode(Z(B)));if(N.version!==4)throw Error("Room version mismatch. Reload the page.");let H={};for(let[S,U]of Object.entries(N.images||{}))H[S]=new Blob([Z(U)],{type:"image/webp"});let I=N.atlas?w3(Z,N.atlas,F2*h2.length/(X?2:1),N.reflectionSteps):null;return{info:N,images:H,atlas:I,take:Z,indices:E,channels:J,check:()=>{if(Y!==M.byteLength)throw Error("Room data size mismatch")}}}async function N3(T,X,_=!1){let[M,K]=await Promise.all([T?null:i0(),o0(_?"./entry.dat":T?"./mobile/room.dat":"./room.dat",T,X)]),{info:Y,atlas:Z,indices:J,channels:E,take:B}=K;if(M&&(M.count!==Y.count||M.meshes.length!==Y.models.length))throw Error("Lighting does not match the room. Refresh to load the new version.");let N=Y.models.map((H,I)=>{let S,U,V,C,F,G,O=H.v;if(T){C=J(H.indices,O);let $=new Uint16Array(E(O,6).buffer);S=Float32Array.from($,(D)=>D*0.0001-0.5),U=new Int8Array(B(3*O).slice().buffer),V=H.mapped?new Uint16Array(E(O,4).buffer):new Uint16Array(2*O),G=u1(B,O,g1(C,O),H),F=l1(S,C,H.moving||H.skip)}else{let $=M.meshes[I];if($.name!==H.name||$.position.length!==3*O)throw Error("Stale geometry data for "+H.name);S=$.position,U=$.normal,V=$.uv,C=$.indices,F=$.ranges,G=u1(B,O,g1(C,O),H)}let R=new c1;R.setAttribute("position",new a2(S,3)),R.setAttribute("normal",new a2(U,3,T)),R.setAttribute("uv",T?new h3(V,2):new a2(V,2)),R.setIndex(new a2(C,1));let k=new g3(G,12);["skyDirect","skyBounce","sunBounce"].forEach(($,D)=>R.setAttribute($,new u3(k,4,4*D,!0)));let P=J(H.proxy,O);return{g:R,m:{...H,color:new y3(...H.color)},ranges:F,proxy:P}});return K.check(),{models:N,images:K.images,atlas:Z&&_3(Z,T?2:1)}}async function E3(T,X,_,M){let K=M?Object.keys(M):await(await p3("./textures.json")).json(),Y={},Z=0,J=new m1,E=Math.min(X?2:8,T.capabilities.getMaxAnisotropy());return await Promise.all(K.map(async(B)=>{let N=M?URL.createObjectURL(M[B]):X?"./mobile/"+B+".webp":"./t/"+B+".jpg",H;try{H=Y[B]=await J.loadAsync(N)}finally{if(M)URL.revokeObjectURL(N)}let I=B.startsWith("hills")||B==="ground";if(H.colorSpace=I?f3:p1,H.wrapS=H.wrapT=I?b3:k3,I)H.generateMipmaps=!1,H.minFilter=k1;H.anisotropy=E,_?.(++Z/K.length)})),Y}async function l3(T,X,_){let M=new Uint8Array(await m3((X?"./mobile/":"./")+T+".dat")),K=5;if(M[0]!==4||new DataView(M.buffer).getUint32(1,!0)!==_.reduce((J,{m:E})=>J+E.v,0))throw Error("Weather version mismatch");let Y=(J)=>M.subarray(K,K+=J),Z=_.map(({g:J,m:E})=>u1(Y,E.v,g1(J.index.array,E.v),E));if(K!==M.length)throw Error("Weather data size mismatch");return Z}var d3=`
varying vec2 uv0;
uniform sampler2D picture,depth;
uniform vec2 tangent,pixels;
uniform mat4 eye;
uniform vec4 sashes[2];
uniform float elapsed,weather,stormLight,wall;
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
 q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float shower(vec2 at,float fall,float gust,float salt){
 float t=elapsed*fall;
 vec2 p=vec2(at.x+at.y*gust,at.y+t)*vec2(13.,2.1)+salt;
 vec2 cell=floor(p);
 float r=hash(cell);
 vec2 q=fract(p)-.15-.7*vec2(r,hash(cell+12.3));
 float w=min(.16,.018+fwidth(p.x)*.6);
 return (1.-smoothstep(.0,w,abs(q.x)))*(1.-smoothstep(.0,.19,abs(q.y)))*smoothstep(.32,.92,r);
}
void main(){
 vec3 color=texture2D(picture,uv0).rgb;
 vec3 dir=mat3(eye)*vec3((uv0*2.-1.)*tangent,-1.);
 vec3 origin=eye[3].xyz;
 float storm=weather-1.;
 float z=texture2D(depth,uv0).r;
 float distanceToGlass=(wall-origin.x)/max(.001,dir.x);
 vec2 at=origin.zy+dir.zy*distanceToGlass;
 vec2 left=abs(at-sashes[0].xz)-sashes[0].yw;
 vec2 right=abs(at-sashes[1].xz)-sashes[1].yw;
 if(dir.x>0.&&z>.99999&&min(max(left.x,left.y),max(right.x,right.y))<.001){
  float wind=.14+storm*.31+.035*sin(elapsed*1.7);
  vec2 slope=dir.zy/dir.x;
  float streaks=shower(at+slope*.83,4.8,wind,17.)+.7*shower(at+slope*2.3,6.6,wind*.86,41.);
  // Beads cling to the glass, grow, then slip down their own runnels.
  vec2 p=at*vec2(27.,16.);
  float col=hash(vec2(floor(p.x),9.));
  float phase=fract(.13*elapsed+col*13.);
  p.y+=floor(.13*elapsed+col*13.)+smoothstep(.67,1.,phase);
  vec2 cell=floor(p);
  float r=hash(cell);
  vec2 q=(fract(p)-.19-.62*vec2(r,hash(cell+2.7)))*vec2(1.,1.4);
  float radius=.047+.106*hash(cell+11.9);
  float edge=max(.018,fwidth(q.x)*.48);
  float bead=(1.-smoothstep(radius-edge,radius+edge,length(q)))*smoothstep(.27,.62,r);
  vec2 lens=q/radius;
  vec2 uv=clamp(uv0-lens*.009,pixels,1.-pixels);
  vec3 reflected=texture2D(picture,uv).rgb;
  float glint=1.-smoothstep(0.,.46,length(lens-vec2(-.31,.38)));
  color=mix(color,reflected*(.76-.27*lens.y)+vec3(.84,.92,1.)*glint*.72,bead*.88);
  color=mix(color,vec3(.91,.95,1.),streaks*(.38+.19*storm));
  color+=vec3(.32,.39,.47)*stormLight;
 }
 color+=vec3(.14,.19,.25)*stormLight*color;
 gl_FragColor=vec4(color,1.);
}`;var Z2=(T)=>T.toFixed(4),i3=`
attribute vec4 skyDirect, skyBounce, sunBounce;
centroid varying vec3 mean;
uniform vec3 lighting;
centroid varying vec3 world, N, indirect, skylight;
centroid varying vec2 tex;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 tex=uv;
 mean=vec3(skyDirect.a,skyBounce.a,sunBounce.a)*2.-1.;
 skylight=3.3*lighting.x*skyDirect.rgb*skyDirect.rgb;
 indirect=(3.3*lighting.x*skyBounce.rgb*skyBounce.rgb+2.007*lighting.y*sunBounce.rgb*sunBounce.rgb)*lighting.z;
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,o3=`
centroid varying vec3 world,N,indirect,skylight,mean;
centroid varying vec2 tex;
uniform vec3 albedo, lighting;
uniform sampler2D surface,paper;
uniform vec4 params;
uniform float mode;
uniform float finishType;
uniform float power;
uniform vec3 sunDir,sunColor;
uniform highp sampler2D shadowMap;
uniform mat4 shadowMatrix;
uniform vec4 shadowInfo;
uniform float jitter;
uniform vec3 bounds;
uniform vec4 sashes[2];
uniform float hasTexture;
uniform highp sampler2D reflections;
uniform sampler2D reflected;
uniform float mirror;
uniform float probe,weather;
const float PI=3.14159265;
float sq(float v){return v*v;}
float power5(float v){return v*v*v*v*v;}
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 perturb(vec3 p,vec3 normal,float h){
 vec3 a=dFdx(p),b=dFdy(p);
 vec3 r1=cross(b,normal),r2=cross(normal,a);
 float det=dot(a,r1);
 vec3 grad=(dFdx(h)*r1+dFdy(h)*r2)/(abs(det)+.0000000001)*sign(det);
 return normalize(normal-grad*inversesqrt(1.+dot(grad,grad)*1.9));
}
const int PROBES=${h2.length};
const vec3 spot[PROBES]=vec3[PROBES](${h2.map((T)=>"vec3("+T.map(Z2)+")")});
vec2 octa(vec3 d){
 d/=abs(d.x)+abs(d.y)+abs(d.z);
 return d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);
}
vec3 level(int probe,vec2 e,int l){
 float s=l==0?${Z2(F2)}:${Z2(l2)};
 vec2 at=vec2(float(probe)*${Z2(F2)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${Z2(l2)},${Z2(F2)}+float((l-1)/2)*${Z2(l2)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${Z2(F2*h2.length)},${Z2(J1)}),0.).rgb;
}
// Two nearest probes, faded against the third so that the blend never jumps.
// Each ray is continued to the walls before it is looked up.
int nearA,nearB;
float nearBlend;
void chooseProbes(){
 int a=0,b=0;float da=1e9,db=1e9,dc=1e9;
 for(int i=0;i<PROBES;i++){
  vec3 q=world-spot[i];float l=length(q*vec3(1.,.4,1.));
  if(l<da){dc=db;db=da;b=a;da=l;a=i;}else if(l<db){dc=db;db=l;b=i;}else dc=min(dc,l);
 }
 float wa=1.-da/dc,wb=1.-db/dc;
 nearA=a;nearB=b;nearBlend=wb/max(1e-4,wa+wb);
}
vec3 envAt(vec3 d,float alpha){
 if(probe<.5)return indirect;
 // In wet weather suppress the sun in the static specular map. Use the
 // rebaked diffuse field for the broad response and live planar glass.
 if(weather>.5)return (skylight+indirect)*.65;
 int a=nearA,b=nearB;
 vec3 inside=clamp(world,vec3(.01),bounds-.01);
 vec3 t=(mix(vec3(0.),bounds,step(vec3(0.),d))-inside)/(d+vec3(1e-5));
 vec3 hit=inside+max(0.,min(min(t.x,t.y),t.z))*d;
 float k=alpha<${Z2(B2[1])}?(alpha-${Z2(B2[0])})/${Z2(B2[1]-B2[0])}:alpha<${Z2(B2[2])}?1.+(alpha-${Z2(B2[1])})/${Z2(B2[2]-B2[1])}:alpha<${Z2(B2[3])}?2.+(alpha-${Z2(B2[2])})/${Z2(B2[3]-B2[2])}:3.+(alpha-${Z2(B2[3])})/${Z2(B2[4]-B2[3])};
 k=clamp(k,0.,4.);int l=min(3,int(k));k-=float(l);
 vec2 ea=octa(hit-spot[a]),eb=octa(hit-spot[b]);
 if(alpha>=.62)return mix(level(a,ea,4),level(b,eb,4),nearBlend);
 vec3 ca=mix(level(a,ea,l),level(a,ea,l+1),k),cb=mix(level(b,eb,l),level(b,eb,l+1),k);
 return mix(ca,cb,nearBlend);
}
// Percentage-closer soft shadows. The half degree solar disc widens the edge with
// the distance between the occluder and the receiver. shadowInfo: texel, metres
// across, metres deep, bias.
#ifdef MOBILE
 const int SEARCH=4, TAPS=7;
#else
 const int SEARCH=9, TAPS=18;
#endif
float sunlight(vec3 n){
 vec3 p=world+n*.0035+sunDir*.002;
 // A ray that misses both openings cannot see the sun. The guard band
 // covers the complete PCSS footprint including the normal bias.
 if(p.x<bounds.x-.06){
  vec2 at=p.zy+sunDir.zy*((bounds.x-p.x)/sunDir.x);
  vec2 a=abs(at-sashes[0].xz)-sashes[0].yw,b=abs(at-sashes[1].xz)-sashes[1].yw;
  if(min(max(a.x,a.y),max(b.x,b.y))>.075)return 0.;
 }
 vec3 q=(shadowMatrix*vec4(p,1.)).xyz;
 if(min(min(q.x,q.y),min(1.-q.x,1.-q.y))<.002)return 1.;
 float z=q.z-shadowInfo.w/shadowInfo.z;
 float a=6.2831853*fract(52.982*fract(dot(gl_FragCoord.xy+5.588*jitter,vec2(.06711056,.00583715))));
 mat2 turn=mat2(cos(a),sin(a),-sin(a),cos(a));
 float search=.036/shadowInfo.y,blockers=0.,total=0.;
 for(int i=0;i<SEARCH;i++){
  float t=float(i)+.5,k=t*2.39996;
  float v=texture2D(shadowMap,q.xy+turn*vec2(cos(k),sin(k))*sqrt(t/float(SEARCH))*search).x;
  if(v<z){blockers+=v;total+=1.;}
 }
 if(total<.5)return 1.;
 float gap=max(0.,(z-blockers/total)*shadowInfo.z);
 float radius=clamp(gap*.0062,.0014,.034)/shadowInfo.y,lit=0.;
 for(int i=0;i<TAPS;i++){
  float t=float(i)+.5,k=t*2.39996+1.;
  lit+=step(z,texture2D(shadowMap,q.xy+turn*vec2(cos(k),sin(k))*sqrt(t/float(TAPS))*radius).x);
 }
 return lit/float(TAPS);
}
void main(){
 vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
 vec3 eye=normalize(cameraPosition-world);
 vec2 st=tex;
 vec3 tint=hasTexture>.5?texture2D(surface,st).rgb:vec3(1.);
 vec3 base=albedo*tint;
 // Avoid cross-talk from printed stripes and legends when making a normal.
 // The irradiance is already cosine weighted using the unperturbed normal.
 float rough=params.x,metal=params.y;
 vec3 n0=n;
 if(finishType==20.){
  // Satin paper. The fibre relief is independent of the ink, with a slight
  // bow along the edges to break up the reflected window light.
  float tooth=luma(texture2D(paper,st*2.7).rgb);
  vec2 edge=2.*st-1.;
  float bow=.0016*dot(edge*edge,edge*edge)+.00032*sin(st.x*16.+st.y*4.);
  n=perturb(world,n,bow+.0012*tooth);
  rough=clamp(.48+.22*(tooth-.5),.36,.59);
  base*=.94+.13*tooth;
 }else if(params.z>0.){
  float amount=finishType==8.?min(params.z,.065):params.z;
  n=perturb(world,n,amount*luma(tint)*.00136);
  rough=clamp(rough+amount*.39*(.37-luma(tint)),.08,1.);
 }
 vec3 d=reflect(-eye,n);
 float nv=clamp(dot(n,eye),0.,1.);
 float grazing=power5(1.-nv);
 vec3 F0=mix(vec3(.029),base,metal);
 vec3 F=F0+(max(vec3(1.-rough),F0)-F0)*grazing;
 float sunFacing=dot(n0,sunDir);
 bool cloth=finishType==19.;
 float lit=mode==2.||lighting.y<=0.||(sunFacing<=0.&&!cloth)?0.:sunlight(cloth?sunDir:n0);
 vec3 beam=sunColor*lighting.y*lit;
 vec3 direct=skylight+beam*max(0.,dot(n,sunDir))*smoothstep(0.,.06,sunFacing);
 // The baked mean direction says where this point receives its light from. Pores,
 // weave and grain respond to that, and it doubles as a broad specular lobe.
 vec3 ambient=skylight+indirect;
 float len=length(mean),focus=clamp(len,.05,.97);vec3 key=mean/max(.001,len);
 ambient*=1.+clamp(dot(n-n0,mean)*1.5/max(.3,dot(n0,mean)),-.45,.45);
 vec3 irradiance=direct-skylight+ambient;
 float kappa=focus*(3.-focus*focus)/(1.-focus*focus),al0=max(.04,rough*rough),kr=2./(al0*al0);
 float kl=kappa*kr/(kappa+kr);
 vec3 broad0=ambient*min(5.,.5*kl/(1.-exp(-2.*kl))*exp(kl*(dot(d,key)-1.))/max(.35,dot(n0,key)));
 // Sharper reflections come from the probes, scaled by how open this spot really is.
 // Beyond the broad-lobe cutoff the probe weight is exactly zero.
 vec3 environment=vec3(0.),spec=broad0;
 if(mode==0.&&mirror<.5&&(al0<.42||finishType==9.||finishType==13.||finishType==17.)){
  chooseProbes();
  environment=envAt(d,al0);
  float open=clamp(luma(ambient)/max(.004,luma(envAt(n0,.62))),.12,1.5);
  environment*=mix(open,1.,(1.-smoothstep(.08,.35,rough))*.65);
  spec=mix(environment,broad0,smoothstep(.12,.42,al0));
 }
 float visibility=smoothstep(.001,.03,luma(ambient));
 spec*=visibility;
 if(mode==1.)base=vec3(.65);
 float alpha=1.;
 vec3 c=base*irradiance*(1.-metal*.82)+spec*F*(1.-rough*.56)+params.w*base;
 if(finishType==20.&&mode==0.){
  // Spread each window over a broad lobe in the satin coating.
  // The glint moves across the sheet as the viewer turns.
  for(int i=0;i<2;i++){
   vec3 toWindow=vec3(bounds.x,sashes[i].z,sashes[i].x)-world;
   float facing=max(0.,dot(d,normalize(toWindow)));
   c+=vec3(.78,.9,1.)*lighting.x*.034*pow(facing,8.)*visibility;
  }
 }
 if(finishType==1.){
  // Stretched and burnished leather.
  vec3 broad=broad0;
  c=base*irradiance+(broad*.0033+spec*.0054)*(.87+grazing*2.)*visibility+irradiance*.006;
 }
 if(finishType==5.||finishType==6.||finishType==16.){
  bool tv=finishType==5.;
  vec3 panel=spec*.22;
  #ifdef MOBILE
   float blur=tv?1.25:2.70;
  #else
   float blur=tv?2.66:4.11;
  #endif
  if(mirror>.5)panel=textureLod(reflected,vec2(1.-tex.x,tex.y),blur).rgb;
  vec3 coating=tv?vec3(.84,.91,1.14):vec3(.92,.92,1.05);
  // The matte outer film spreads bright reflections and tints black slightly.
  c=base*irradiance+coating*panel*(tv?.042:.032)*(1.+grazing*2.83)+irradiance*.003;
  if(tv){
   // A single sweep from a narrow warm line to the full picture. Work in
   // screen UVs so the bezel and the ties still sit in front of the light.
   vec2 p=abs(2.*tex-1.);
   float width=smoothstep(.0,.26,power)*1.05;
   float height=.006+1.07*(1.-pow(1.-smoothstep(.17,.97,power),2.));
   float edge=1.-smoothstep(height-.005,height+.005,p.y);
   float sweep=(1.-smoothstep(width-.01,width+.01,p.x))*smoothstep(.0,.07,power);
   float pulse=1.-smoothstep(.16,.55,power);
   vec3 phosphor=vec3(1.,.81,.55)*pulse;
   vec3 image=tint*(.075+.17*tint*tint);
   c*=1.-.74*edge*sweep;
   c+=sweep*(edge*mix(image,phosphor*.74,pulse)+phosphor*.16*exp(-42.*p.y));
  }
 }
 if(finishType==7.||finishType==10.){
  bool chair=finishType==7.;
  // Integrated coverage of the warp and weft under each pixel. In the distance
  // converge to mean open area instead of aliasing against the pixel grid.
  vec2 q=chair?vec2(tex.x+.009*sin(7.*tex.y),tex.y+.035*tex.x)*vec2(178.,339.):vec2(tex.x+.4*tex.y,tex.x-.4*tex.y)*152.;
  vec2 radius=max(fwidth(q),vec2(.015));
  vec2 a=q-radius*.5,b=q+radius*.5;
  vec2 width=chair?vec2(.49,.32):vec2(.194);
  vec2 cover=(floor(b)*width+min(fract(b),width)-floor(a)*width-min(fract(a),width))/radius;
  alpha=clamp(1.-(1.-cover.x)*(1.-cover.y),0.,1.);
  if(chair){
    float web=.045*(.5+.5*cos(102.*tex.x+sin(60.*tex.y)*1.7));
    alpha=mix(clamp(alpha+web,.12,.945),1.,.78*pow(1.-nv,2.2));
  }
  c=base*irradiance+spec*.012;
 }
 if(finishType==8.){
  float edge=pow(1.-nv,3.4);
  // Retroreflection from protruding fibres, most visible along silhouettes.
  vec3 fuzz=min(sqrt(base+.001),base*3.5+.022);
  c+=fuzz*(.014+.195*edge)*irradiance;
  c=mix(c,base*(irradiance+.065*indirect)+fuzz*.035*irradiance,.08);
 }
 if(finishType==9.){
  // Microrough varnish over the oak. Reflection width varies with open pores.
  float pale=smoothstep(.13,.55,luma(tint));
  vec3 varnish=mix(spec,environment,.43*probe);
  c=base*irradiance+varnish*(.026+.095*grazing)*visibility*(.67+.46*pale);
 }
 if(finishType==11.)c=base*irradiance+spec*.004;
 if(finishType==12.)c+=base*(.12*direct+.24*indirect+.5*beam*max(0.,-sunFacing));
 if(finishType==13.){
  vec3 pass=irradiance*vec3(.89,.916,.88);
  pass=mix(pass,envAt(normalize(-eye+.36*n),.3),.43);
  c=mix(pass,environment,.24)*(vec3(.56,.59,.54)+grazing*.34)+spec*(.10+.4*grazing);
 }
 if(finishType==14.)c+=indirect*.16;
 if(finishType==15.)c=base*params.w+spec*.012+base*irradiance*.05;
 if(finishType==17.){
  c=environment*.56+spec*.23+vec3(.026,.031,.042)*irradiance;
  alpha=.102+.31*grazing;
 }
 if(cloth){
  // Sheer weave: most of what is seen from the room has come through from outside.
  float weave=.82+.36*luma(tint);
  c=base*weave*(.66*skylight+.8*indirect+beam*(.22+.5*abs(dot(n,sunDir)))*(.6+.5*power5(max(0.,-dot(eye,sunDir)))));
 }
 if(mode==0.&&lit>0.&&!cloth){
  // Direct solar highlight, GGX with Smith visibility.
  vec3 hv=normalize(eye+sunDir);
  float al=max(rough*rough,.006),a2=al*al,nh=max(0.,dot(n,hv)),nl=max(0.,dot(n,sunDir));
  float den=nh*nh*(a2-1.)+1.;
  float vis=.5/max(.001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  vec3 fh=F0+(1.-F0)*power5(1.-max(0.,dot(eye,hv)));
  float film=finishType==8.||finishType==11.||finishType==12.?.25:1.;
  c+=min(beam*fh*(a2/(den*den)*vis*nl*film),vec3(9.));
 }
 if(mode==1.)c=.64*irradiance;
 if(mode==2.)c=indirect;
 gl_FragColor=vec4(clamp(c,vec3(0.),vec3(14.)),alpha);
}
`,s3=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,n3=`
uniform sampler2D hills,hillsDepth,ground;
uniform vec3 lighting,bounds,sunDir;
uniform vec4 sashes[2];
uniform float outdoorGain,weather;
varying vec3 ray;
const float PI=3.14159265;
vec2 lookup(vec3 d){return vec2(clamp(atan(d.x,max(1e-5,-d.z))/PI+.5,.0005,.9995),clamp((degrees(asin(clamp(d.y,-1.,1.)))+42.)/90.,.001,.999));}
void main(){
 vec3 d=normalize(ray);
 // Only expose the landscape through the glazing, never at a T-junction in the plaster.
 vec2 hole=cameraPosition.zy+d.zy*(bounds.x-cameraPosition.x)/max(.0001,d.x);
 vec2 m0=abs(hole-sashes[0].xz)-sashes[0].yw,m1=abs(hole-sashes[1].xz)-sashes[1].yw;
 if(d.x<.001||min(max(m0.x,m0.y),max(m1.x,m1.y))>.012){
  gl_FragColor=vec4(vec3(.05,.042,.034)*(lighting.x+lighting.y)*.5,1.);return;
 }
 // Re-project the panorama for the current eye with its own distance field.
 // The panorama looks down its own -Z, which is +X in the room.
 vec3 o=vec3(cameraPosition.z-bounds.z*.5,cameraPosition.y-1.45,bounds.x-1.5-cameraPosition.x);
 vec3 v=vec3(d.z,d.y,-d.x),s=v;
 for(int i=0;i<4;i++){
  float q=texture2D(hillsDepth,lookup(s)).g;
  float range=1./max(1e-5,q*q*.125);
  float along=dot(o,v);
  s=normalize(o+v*max(1.,sqrt(max(0.,range*range-dot(o,o)+along*along))-along));
 }
 // Near turf is a shallow cone, 4.75 m down at the wall and falling away. Intersect
 // it directly, and continue below the panorama's lower edge with its own image.
 float steep=0.;vec3 g=s;
 if(v.y<-.12){
  float r=8.;
  for(int i=0;i<6;i++){g=o+v*((4.75+.122*r+o.y)/-v.y);r=length(g.xz);}
  g=normalize(g);steep=degrees(asin(-g.y));
  s=normalize(mix(s,g,smoothstep(17.,25.,steep)));
 }
 vec3 c=pow(texture2D(hills,lookup(s)).rgb,vec3(2.2))*5.;
 if(steep>37.){
  vec3 turf=pow(texture2D(ground,vec2(clamp(atan(g.x,max(1e-5,-g.z))/PI+.5,.0005,.9995),clamp((84.-steep)/48.,.002,.998))).rgb,vec3(2.2))*5.;
  c=mix(c,turf,smoothstep(37.5,41.,steep));
 }
 float mu=dot(d,sunDir);
 if(weather>.5){
  float storm=weather-1.;
  float distanceHint=1.-smoothstep(.04,.75,texture2D(hillsDepth,lookup(s)).g);
  float grey=dot(c,vec3(.2126,.7152,.0722));
  vec3 mist=mix(vec3(.44,.56,.65),vec3(.17,.24,.36),storm);
  c=mix(c,vec3(grey),.51)*vec3(.63,.78,.91);
  float haze=mix(.018,.043,storm)+distanceHint*(.165+.18*storm);
  c=mix(c,mist,haze);
  c=mix(c,mist*(1.+.24*d.y),smoothstep(.16,.42,d.y));
  c*=outdoorGain*lighting.x*(.86-.51*storm);
  c/=1.+storm*.94*max(c.g,0.);
 }else c*=outdoorGain*mix(lighting.x,lighting.y,.45);
 // Solar disc and the bright aureole around it.
 float ang=acos(min(1.,mu));
 c+=lighting.y*vec3(1.,.86,.62)*(46.*(1.-smoothstep(.0052,.0075,ang))+2.6*exp(-ang*34.)+.35*exp(-ang*7.));
 gl_FragColor=vec4(c,1.);
}`,r3=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,t3=`
void main(){gl_FragColor=vec4(1.);}`,d1=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,a3=`
uniform sampler2D src;
uniform vec2 size;
varying vec2 uv0;
void main(){
 vec2 u=uv0;
 vec3 c=texture2D(src,u).rgb*4.;
 for(int i=0;i<4;i++){
  vec2 o=vec2(i%2==0?1.:-1.,i<2?1.:-1.)*size;
  c+=texture2D(src,u+o).rgb;
 }
 gl_FragColor=vec4(c*.125,1.);
}`,e3=`
uniform sampler2D src;
uniform vec3 sunScreen;
uniform vec2 tangent;
varying vec2 uv0;
varying float seen;
void main(){
 uv0=uv;
 gl_Position=vec4(position.xy,0.,1.);
 seen=0.;
 if(sunScreen.z>0.){
  for(int i=0;i<12;i++){
   float t=float(i)+.5,k=t*2.39996;
   vec2 p=sunScreen.xy+vec2(cos(k),sin(k))*sqrt(t/12.)*.0042/tangent;
   seen+=step(6.,dot(textureLod(src,p,0.).rgb,vec3(.2126,.7152,.0722)));
  }
  seen/=12.;
 }
}`,T0=`
varying float seen;
uniform sampler2D src,b1,b2,b3,b4,b5,depth;
uniform float exposure,glow;
uniform vec2 pixels,tangent;
uniform vec3 sunScreen;
varying vec2 uv0;
float noise(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))));}
float displayY(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 film(vec3 x){
 // Blend chromatic and luminance shoulders for a daylight highlight roll-off.
 x=max(vec3(0.),x);
 float lum=displayY(x);
 vec3 shoulder=x*(2.19*x+.135)/(x*(2.13*x+.672)+.153);
 float l=lum*(2.19*lum+.135)/(lum*(2.13*lum+.672)+.153);
 vec3 c=mix(shoulder,x*l/max(.0001,lum),.155);
 return mix(c,vec3(l),.025+.26*smoothstep(1.3,5.4,lum));
}
vec3 unproject(vec2 uv){
 float z=texture2D(depth,uv).x;
 float zEye=.672/(32.-z*31.979);
 return vec3((uv*2.-1.)*tangent,-1.)*zEye;
}
// Small contact occluders are narrower than the distance between light samples
// on the receiving surfaces. Estimate just that missing near field in metres.
#ifdef MOBILE
 const int CONTACT=5;
#else
 const int CONTACT=12;
#endif
float contact(vec2 u,float seed){
 vec3 p=unproject(u);
 if(p.z< -8.)return 1.;
 vec3 x1=unproject(u+vec2(pixels.x,0.))-p,x2=p-unproject(u-vec2(pixels.x,0.));
 vec3 y1=unproject(u+vec2(0.,pixels.y))-p,y2=p-unproject(u-vec2(0.,pixels.y));
 vec3 n=normalize(cross(abs(x1.z)<abs(x2.z)?x1:x2,abs(y1.z)<abs(y2.z)?y1:y2));
 float radius=.118;
 float total=0.;
 vec2 scale=.5*radius/(-p.z*tangent);
 float angle=6.2831853*seed;
 vec2 dir=vec2(cos(angle),sin(angle));
 for(int i=0;i<CONTACT;i++){
   float t=(float(i)+.75)/float(CONTACT);
   vec3 a=unproject(u+dir*(t*t*.89+.055)*scale)-p;
   float r2=dot(a,a);
   total+=max(0.,(dot(a,n)-.0011)*inversesqrt(.000006+r2)-.066)*(1.-smoothstep(.00026,.0139,r2));
   dir=mat2(-.73737,.67549,-.67549,-.73737)*dir;
 }
 return max(.595,1.-total*(1.14/float(CONTACT)));
}
void main(){
 vec2 u=uv0;
 float grain=noise(gl_FragCoord.xy);
 vec3 center=texture2D(src,u).rgb;
 vec3 hdr=center;
 // Subpixel contrast filter for thin, backlit sash rails and reflective edges.
 vec3 a=texture2D(src,u+vec2(pixels.x,0.)).rgb,b=texture2D(src,u-vec2(pixels.x,0.)).rgb;
 vec3 c=texture2D(src,u+vec2(0.,pixels.y)).rgb,d=texture2D(src,u-vec2(0.,pixels.y)).rgb;
 vec3 mean=(a+b+c+d)*.25;
 vec3 aa=mix(a+b,c+d,step(abs(displayY(c-d)),abs(displayY(a-b))))*.5;
 #ifdef MOBILE
 // Reuse the four neighbours in perceptual brightness. Limit bright
 // window bleed and smooth stair steps along the local edge tangent.
 float mid=sqrt(max(0.,displayY(center)));
 vec4 lum=sqrt(max(vec4(0.),vec4(displayY(a),displayY(b),displayY(c),displayY(d))));
 float contrast=abs(mid-dot(lum,vec4(.25)))/(.024+mid+dot(lum,vec4(.25)));
 vec2 grad=abs(lum.xz-lum.yw);
 vec3 along=mix(a+b,c+d,(grad.x+.001)/(grad.x+grad.y+.002))*.5;
 vec3 filtered=min(mix(mean,along,.68),center*2.+.075);
 hdr=mix(center,filtered,.075+.52*smoothstep(.035,.28,contrast));
 #else
 hdr=mix(center,mean,.101);
 hdr=mix(hdr,aa,.24*smoothstep(.043,.26,abs(displayY(center-mean))));
 #endif
 vec3 wide=texture2D(b5,u).rgb;
 vec3 veil=texture2D(b1,u).rgb*.115+texture2D(b2,u).rgb*.191+texture2D(b3,u).rgb*.226+texture2D(b4,u).rgb*.24+wide*.228;
 hdr*=contact(u,grain);
 hdr=mix(hdr,veil,glow);
 // Lens response to the sun. Whatever hides the disc also extinguishes the flare.
 if(sunScreen.z>0.){
  if(seen>0.){
   vec2 q=(u-sunScreen.xy)*2.*tangent;
   float l=length(q),t=atan(q.y,q.x);
   float rays=pow(abs(cos(t*4.+.35)),46.)+.45*pow(abs(cos(t*4.+1.22)),90.);
   vec3 flare=vec3(1.,.83,.58)*(.016/(.02+l*l*5.)+.05*exp(-l*2.6))+vec3(1.,.9,.74)*rays*.34*exp(-l*11.);
   vec2 g=(u-.5)*2.*tangent,h=(sunScreen.xy-.5)*2.*tangent;
   for(int i=0;i<3;i++){
    float k=float(i),e=length(g+h*(.38+.46*k)),w=.035+.03*k;
    flare+=mix(vec3(.6,.9,.75),vec3(1.,.6,.4),k*.5)*.010*(1.-smoothstep(w*.82,w,e))*(.4+.6*smoothstep(0.,w,e));
   }
   hdr+=flare*seen*sunScreen.z;
  }
 }
 float r=dot(u-.5,u-.5);
 float falloff=1.-.465*r-.27*r*r;
 // In a backlit view mildly compress the local surround, retaining detail
 // in the white meeting rail and avoiding an abrupt exposure switch.
 float local=displayY(wide);
 float adapt=1./(1.+1.74*smoothstep(.058,.65,local));
 vec3 linear=film(hdr*exposure*vec3(1.02,1.,.982)*falloff*adapt);
 linear+=vec3(.0016,.00163,.00191);
 vec3 srgb=mix(1.055*pow(max(linear,vec3(0.)),vec3(1./2.4))-.055,12.92*linear,lessThan(linear,vec3(.0031308)));
 float signal=displayY(srgb);
 float sensor=(noise(gl_FragCoord.xy+vec2(58.245,97.03))+grain-1.);
 #ifdef MOBILE
 // Noise is magnified when a small render buffer fills a dense screen.
 srgb+=sensor*.006;
 #else
 srgb+=sensor*(.012+.009*(1.-signal));
 #endif
 gl_FragColor=vec4(srgb,1.);
}`;function Y0(T,X,_,M,K,Y){let Z=Math.min(Y?1024:4096,T.capabilities.maxTextureSize),J=new _1,E=new m(G2/2,O1/2,b2/2);J.position.copy(E).addScaledVector(K,14),J.lookAt(E),J.updateMatrixWorld();let B=new T1(new m(-0.2,-0.2,-0.2),new m(G2+0.35,O1+0.2,b2+0.2)).applyMatrix4(J.matrixWorldInverse),{min:N,max:H}=B;Object.assign(J,{left:N.x,right:H.x,bottom:N.y,top:H.y,near:-H.z-0.1,far:-N.z+0.1}),J.updateProjectionMatrix();let I=new e2().makeTranslation(0.5,0.5,0.5).multiply(new e2().makeScale(0.5,0.5,0.5)).multiply(J.projectionMatrix).multiply(J.matrixWorldInverse),S=new N1(1/Z,Math.max(H.x-N.x,H.y-N.y),J.far-J.near,0.006),U=(u,f)=>new A2(u,f,{depthTexture:new s1(u,f,Y?o1:f1),minFilter:W3,magFilter:W3,format:M0}),V=U(Z,Z),C=new L2({vertexShader:r3,fragmentShader:t3,side:i1,colorWrite:!1}),F=new R1;F.overrideMaterial=C;let G=new T1,O=new m;for(let u of M){if(u.parent!==X)continue;let f=new D2(u.geometry,C);f.matrix=u.matrix,f.matrixAutoUpdate=!1,F.add(f);let e=u.geometry.attributes.position;for(let A=0;A<e.count;A++){O.fromBufferAttribute(e,A);let z=Math.hypot(O.x-K2.x,O.z-K2.z);G.expandByPoint(O.set(K2.x-z,O.y,K2.z-z)),G.expandByPoint(O.set(K2.x+z,O.y,K2.z+z))}}let R=[_,...X.children.filter((u)=>u.name==="Eyeglass lens"||M.includes(u))];G.applyMatrix4(I);let k=(u)=>Math.min(Z,Math.max(0,Math.round(u*Z))),P=new K0(new k2(k(G.min.x),k(G.min.y)),new k2(k(G.max.x),k(G.max.y))),$=P.getSize(new k2),D=U($.x,$.y),r;function d(u){R.forEach((f)=>f.visible=!1),X.overrideMaterial=C,T.setRenderTarget(V),T.render(X,J),T.setRenderTarget(null),X.overrideMaterial=null,R.forEach((f)=>f.visible=!0),T.initRenderTarget(D),T.copyTextureToTexture(V.depthTexture,D.depthTexture,P),r=void 0,l(u)}function l(u){if(r===u)return;if(r!==void 0)T.copyTextureToTexture(D.depthTexture,V.depthTexture,null,P.min);r=u,F.updateMatrixWorld(!0);let f=T.autoClear;T.autoClear=!1,T.setRenderTarget(V),T.render(F,J),T.setRenderTarget(null),T.autoClear=f}return d(0),{dispose(){V.dispose(),D.dispose(),C.dispose()},map:V.depthTexture,matrix:I,info:S,update:l,restore:d}}function C1(T){let{position:X,uv:_}=T.attributes,M=[[0,1],[1,1],[1,0],[0,0]].map(([N,H])=>{for(let I=0;I<X.count;I++)if(_.getX(I)===N&&_.getY(I)===H)return new m().fromBufferAttribute(X,I);throw Error("Missing corner on display")}),K=M[1].clone().sub(M[0]),Y=M[0].clone().sub(M[3]),Z=K.length(),J=Y.length();K.normalize(),Y.normalize();let E=K.clone().cross(Y),B=M[2].clone().lerp(M[0],0.5);return{width:Z,height:J,right:K,up:Y,normal:E,center:B,corners:M}}function X0(T,X,_){let{width:M,height:K,center:Y,normal:Z,right:J,up:E,corners:B}=C1(T.geometry),N=new n1,H=new A2(X?192:512,X?108:288,{type:_,generateMipmaps:!0,minFilter:b1,depthBuffer:!0}),I=new Q0,S=new e2,U=new m,V=N.position,C=new m,F=new m,G=T.material.uniforms,O=-1,R=!1,k=0;function P(){G.reflected.value=null,G.mirror.value=0,O=-1}function $(D,r,d,l,u){if(O===l&&F.equals(d.position)&&(R||!u))return!1;U.subVectors(d.position,Y);let f=U.dot(Z);if(f<0.035)return!1;if(d.updateMatrixWorld(),I.setFromProjectionMatrix(S.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),I.planes.some((j)=>B.every((w)=>j.distanceToPoint(w)<0)))return!1;let e=U.dot(J),A=U.dot(E);V.copy(d.position).addScaledVector(Z,-2*f),N.up.copy(E),N.lookAt(C.copy(V).add(Z)),N.projectionMatrix.makePerspective(e-M/2,e+M/2,K/2-A,-K/2-A,f,f+10),N.projectionMatrixInverse.copy(N.projectionMatrix).invert();let z=D.getRenderTarget();T.visible=!1;try{D.setRenderTarget(H),D.render(r,N)}finally{T.visible=!0,D.setRenderTarget(z)}return F.copy(d.position),O=l,R=u,k++,G.reflected.value=H.texture,G.mirror.value=1,!0}return{dispose(){P(),H.dispose()},clear:P,capture:$,get captures(){return k}}}function s0(T){if(T.texture==="print")return 20;if(T.name.startsWith("Oak plank"))return 9;if(T.name==="Woven back")return 7;if(T.name==="Eyeglass lens")return 17;if(T.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(T.texture)&&T.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[T.name]||0}var y=(T)=>({value:T});function n0(T){return T.intersectsBox(this.geometry.boundingBox)}async function H0(T,{mobile:X=!1,onProgress:_,entry:M=!1}={}){let K=new W0({canvas:T,powerPreference:X?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),Y=new n1(68,1,0.021,32),Z=new R1,J=new R1,E=[],B=[],N=K.extensions.has("EXT_color_buffer_float")||K.extensions.has("EXT_color_buffer_half_float"),H={type:N?y1:_0,format:N0,depthBuffer:!1},I=0,S=0,U=()=>_?.(Math.round(42*I+38*S));async function V(q){return Promise.all([N3(X,q?(L)=>{I=L,U()}:void 0),E3(K,X,q?(L)=>{S=L,U()}:void 0)])}async function C(){let q=await N3(!0,(L)=>_?.(Math.round(72*L)),!0);return[q,await E3(K,!0,null,q.images)]}let[{models:F,atlas:G},O]=M?await C():await V(!0);_?.(85);let R=y(new m(1,1,1)),k=y(0),P=y(M?0:1),$=y(G),D=y(0),r=y(new m(...H3.dir)),d=y(new m(...H3.color)),l=y(null),u=y(new e2),f=y(new N1),e=y(0.36),A=y(new m(G2,O1,b2)),z=y(V1.map((q)=>new N1(q.z,q.width/2,(q.top+q.bottom)/2,(q.top-q.bottom)/2))),j=X?{MOBILE:1}:{},w={},p=y(1),h=y(0),o=y(0),T2=0,i=0;K.setOpaqueSort((q,L)=>q.renderOrder-L.renderOrder||q.z-L.z||q.material.id-L.material.id);function a(q,L,x,{first:v,count:t,lo:g,hi:E2},S2,I2,w2){let X2=new c1;X2.attributes=L.attributes,X2.setIndex(x),X2.setDrawRange(v,t),X2.boundingBox=new T1(new m(...g),new m(...E2)),X2.boundingSphere=X2.boundingBox.getBoundingSphere(new E0);let U2=new D2(X2,S2);if(U2.matrixAutoUpdate=!1,U2.name=I2.name,U2.renderOrder=w2,I2.moving)B.push(U2);else U2.intersectsFrustum=n0;return q.add(U2),U2}let q2=[];function p2(){for(let[q,{g:L,m:x,ranges:v,proxy:t}]of F.entries()){let g=s0(x),E2=g===7||g===10||g===17,S2=q2[q]??=new L2({defines:j,vertexShader:i3,fragmentShader:o3,side:i1,transparent:E2,depthWrite:!E2,uniforms:{weather:h,stormLight:o,finishType:y(g),reflected:y(null),mirror:y(0),power:p,lighting:R,mode:k,probe:P,reflections:$,sunDir:r,sunColor:d,shadowMap:l,shadowMatrix:u,shadowInfo:f,jitter:D,bounds:A,sashes:z,albedo:y(x.color),paper:y(O.emulsion),surface:y(O[x.texture]||O.emulsion),hasTexture:y(x.texture?1:0),params:y(new N1(x.rough,x.metal,x.bump,x.emit||0))}}),I2=x.name==="Crease"?3:g===11||x.name==="Ceiling"?2:g===9?1:0;for(let w2 of v){let X2=a(Z,L,L.index,w2,S2,x,I2);if(g===5||g===6)E.push(X0(X2,X,H.type));if(g===5)w.tv=X2;if(g===6)w.monitor=X2;if(g===15)w.laptop=X2}if(t.length&&g!==5&&g!==6){let w2=new a2(t,1),X2=l1(L.attributes.position.array,t,x.moving||x.skip,X?6500:3000);for(let U2 of X2)a(J,L,w2,U2,S2,x,I2)}}}p2();let b=new D2(new t1(1,1,1),new L2({vertexShader:s3,fragmentShader:n3,side:J0,depthWrite:!1,uniforms:{weather:h,stormLight:o,lighting:R,bounds:A,sashes:z,sunDir:r,outdoorGain:e,hills:y(O.hills),hillsDepth:y(O.hillsdepth),ground:y(O.ground)}}));b.frustumCulled=!1,b.renderOrder=100,Z.add(b),J.add(b.clone());let c;function Q2(){c?.dispose(),c=Y0(K,Z,b,B,r.value,X||M),l.value=c.map,u.value=c.matrix,f.value=c.info}Q2();let J2=new r1;Z.add(J2);async function C2(){if(!M)return;let[q,L]=await V(!1);if(F.length!==q.models.length||F.some(({m:v},t)=>v.name!==q.models[t].m.name))throw Error("Room tiers do not match");for(let[v,t]of Object.entries(L)){let g=O[v];g.dispose(),g.image=t.image,g.anisotropy=t.anisotropy,g.needsUpdate=!0}Z.remove(J2);for(let v of[Z,J])for(let t of[...v.children]){if(t.geometry===b.geometry)continue;v.remove(t),t.geometry.dispose()}for(let v of E)v.dispose();E.length=B.length=0,F=q.models,$.value=q.atlas,P.value=1,M=!1,p2();let x=i;i=NaN,j1(x),Q2(),Z.add(J2)}let d2,x2=new Map;async function U1(q){if(M)throw Error("Waiting for the detailed room");if(d2??=F.map(({g:L})=>L.attributes.skyDirect.data.array.slice()),q==="clear")return d2;if(!x2.has(q)){let L=await l3(q,X,F);x2.clear(),x2.set(q,L)}return x2.get(q)}function q1(q){for(let[L,{g:x}]of F.entries()){let v=x.attributes.skyDirect.data;v.array.set(q[L]),v.needsUpdate=!0}T2++}let c2=new s1(1,1,o1),O2=new A2(1,1,{...H,depthBuffer:!0,depthTexture:c2,samples:X?0:2}),i2=new _1(-1,1,1,-1,0,2),H2=new D2(new Z1(2,2));H2.frustumCulled=!1;let m2=Array.from({length:5},()=>new A2(1,1,H)),I1=y(10.4),o2=y(0.088),s2=y(new m),n2=new L2({vertexShader:d1,fragmentShader:a3,uniforms:{src:y(null),size:y(new k2)},depthTest:!1}),V2=new L2({defines:j,vertexShader:e3,fragmentShader:T0,uniforms:{depth:y(c2),pixels:y(new k2),tangent:y(new k2),src:y(O2.texture),exposure:I1,glow:o2,sunScreen:s2,...Object.fromEntries(m2.map((q,L)=>["b"+(L+1),y(q.texture)]))},depthTest:!1}),P2=new A2(1,1,{depthBuffer:!1}),r2=y(0),F1=new L2({vertexShader:d1,fragmentShader:d3,depthTest:!1,uniforms:{weather:h,stormLight:o,elapsed:r2,sashes:z,wall:y(G2),eye:y(Y.matrixWorld),picture:y(P2.texture),tangent:V2.uniforms.tangent,pixels:V2.uniforms.pixels,depth:y(c2)}});function L1(){H2.material=F1,K.setRenderTarget(null),K.render(H2,i2)}let v2=new A2(1,1,H),$1=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],z1=new L2({vertexShader:d1,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:y(O2.texture),weight:y(1)},depthTest:!1,transparent:!0,blending:Z0});function j1(q){if(q===i)return;i=q,T2++;let L=Math.cos(q),x=Math.sin(q);for(let v of B)v.matrix.makeRotationY(q),v.matrix.setPosition(K2.x*(1-L)-K2.z*x,0,K2.z*(1-L)+K2.x*x),v.matrixWorldNeedsUpdate=!0}let t2=new m;function G1(){for(let q of E)q.clear()}function x1(q=!0){if(c.update(i),k.value!==0)return!1;if(!R.value.equals(t2))t2.copy(R.value),T2++;D.value=0;let L=q&&!X,x=!1;for(let v of E)if(v.capture(K,L?Z:J,Y,T2,L))x=!0;return x}let Z3=(q)=>x3(K,Z,q,(L)=>{$.value=L,P.value=L?1:0;for(let x of E)x.clear()});function v1(q=1){let L=innerWidth*innerHeight,x=X?Math.min(devicePixelRatio,1.18*q,Math.sqrt(425000/L)*q):Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/L))*q,v=Math.max(1,Math.round(innerWidth*x)),t=Math.max(1,Math.round(innerHeight*x));K.setSize(v,t,!1),O2.setSize(v,t),v2.setSize(v,t),m2.forEach((g,E2)=>g.setSize(Math.max(1,v>>E2+1),Math.max(1,t>>E2+1))),Y.aspect=innerWidth/innerHeight,Y.updateProjectionMatrix(),V2.uniforms.pixels.value.set(1/v,1/t)}function Q(q){z1.uniforms.weight.value=1/(q+1),H2.material=z1,K.setRenderTarget(v2),K.autoClear=!1,K.render(H2,i2),K.autoClear=!0}function W(q=0,L=!1,x=!1,v=!1){if(c.update(i),q>0){let[I2,w2]=$1[q],X2=innerWidth,U2=innerHeight;Y.setViewOffset(X2,U2,I2*X2/O2.width,w2*U2/O2.height,X2,U2)}if(D.value=q,!x)K.setRenderTarget(O2),K.render(Z,Y);let t=x?v2:O2;if(q>0)Y.clearViewOffset();if(L)Q(q),t=v2;if(v)return;V2.uniforms.src.value=t.texture,H2.material=n2;for(let I2 of m2)n2.uniforms.src.value=t.texture,n2.uniforms.size.value.set(1.42/t.width,1.42/t.height),K.setRenderTarget(I2),K.render(H2,i2),t=I2;let g=Math.tan(Y.fov*Math.PI/360);V2.uniforms.tangent.value.set(g*Y.aspect,g),Y.updateMatrixWorld();let E2=r.value.clone().multiplyScalar(30).add(Y.position).applyMatrix4(Y.matrixWorldInverse),S2=-E2.z;if(E2.applyMatrix4(Y.projectionMatrix),s2.value.set(E2.x*0.5+0.5,E2.y*0.5+0.5,S2>0&&Math.max(Math.abs(E2.x),Math.abs(E2.y))<1&&k.value===0?R.value.y:0),H2.material=V2,h.value)P2.setSize(O2.width,O2.height);if(K.setRenderTarget(h.value?P2:null),K.render(H2,i2),h.value)L1()}return v1(),_?.(94),{dynamic:J2,mobile:X,weather:h,stormLight:o,elapsed:r2,presentRain:L1,refine:C2,getLight:U1,applyLight:q1,get detailed(){return!M},floating:N,panels:E,screens:w,setChair:j1,get chairAngle(){return i},outdoorGain:e,camera:Y,target:O2,history:v2,renderer:K,render:W,resize:v1,bake:Z3,reflect:x1,resetReflections:G1,lighting:R.value,probe:P,mode:k,exposure:I1,glow:o2,scene:Z,refreshReflections(){T2++},restore(){G1(),c.restore(i)},seedHistory(){Q(0),K.setRenderTarget(null)}}}function B3({target:T,renderer:X,history:_,exposure:M},K){if(K)T=_;let{width:Y,height:Z}=T,J=new Uint16Array(Y*Z*4);X.readRenderTargetPixels(T,0,0,Y,Z,J);let E=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+Z+" +X "+Y+`
`,B=4+4*(Y+Math.ceil(Y/128)),N=new Uint8Array(B*Z),H=new Uint8Array(4*Y),I=0,S=(U)=>B0.fromHalfFloat(U)*M.value;for(let U=Z-1;U>=0;U--){for(let V=0;V<Y;V++){let C=(U*Y+V)*4,F=S(J[C]),G=S(J[C+1]),O=S(J[C+2]),R=Math.max(F,G,O),k=R<0.0000000000000000000000001?-128:Math.floor(Math.log2(R))+1,P=R<0.0000000000000000000000001?0:256*2**-k;H[V]=F*P,H[V+Y]=G*P,H[V+2*Y]=O*P,H[V+3*Y]=k+128}N[I++]=2,N[I++]=2,N[I++]=Y>>8,N[I++]=Y&255;for(let V=0;V<4;V++)for(let C=0;C<Y;C+=128){let F=Math.min(128,Y-C);N[I++]=F,N.set(H.subarray(V*Y+C,V*Y+C+F),I),I+=F}}return new Blob([E,N],{type:"image/vnd.radiance"})}var g2=[["Doorway",0.54,1.5,4.72,-0.545,-0.21,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],r0=g2.length-1;function a1(T,X){let[,,,,_,,M,K]=g2[T];if(T===r0)return[_,Math.max(M,2*Math.atan(0.51/X)*180/Math.PI)];let Y=Math.min(1,Math.max(0,(1-X)/0.5)),[Z,J]=K||[_,M+12];return[_+(Z-_)*Y,M+(J-M)*Y]}var e1="williamjhanlon@icloud.com";var $2=(T)=>document.getElementById(T);function U3(T,X){let _=document.createElement("iframe");return _.title="Will’s portfolio",_.src="./laptop/index.html"+(X?"?project="+X:""),_.onload=()=>{if(_.isConnected&&!T.inert&&T.getClientRects().length&&!$2("postcard").open)_.focus({preventScroll:!0})},T.append(_),_}function U0({sound:T,release:X,restore:_,update:M,preference:K}){let Y=$2("phone"),Z=$2("postcard"),J=0,E,B=$2("email"),N=$2("copy"),H=$2("copyStatus");B.textContent=e1,$2("write").href="mailto:"+e1+"?subject="+encodeURIComponent("Junior opportunity for Will");function I(){clearTimeout(E),N.querySelector("span").textContent="Copy",N.querySelector("use").setAttribute("href","#icon-copy"),H.className="",H.textContent=""}function S(){let G=window.getSelection(),O=document.createRange();O.selectNodeContents(B),G.removeAllRanges(),G.addRange(O)}N.onclick=async()=>{I();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(e1);else{if(S(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}T.cue("copy"),N.querySelector("span").textContent="Copied",N.querySelector("use").setAttribute("href","#icon-check"),H.className="sr",H.textContent="Email copied",E=setTimeout(I,2400)}catch{S(),H.textContent="Address selected. Use Copy on your device."}};function U(){if(Z.open)return;X(),I(),Z.showModal(),Z.scrollTop=0,T.cue("paper")}function V(){if(Z.close(),!Y.open)_()}for(let G of document.querySelectorAll("[data-contact]"))G.onclick=(O)=>{O.preventDefault(),U()};$2("putDown").onclick=V,Z.onpointerdown=(G)=>{if(G.target!==Z)return;let O=Z.getBoundingClientRect();if(G.clientX<O.left||G.clientX>O.right||G.clientY<O.top||G.clientY>O.bottom)V()},Z.onclose=()=>{T.cue("paper"),I(),M()};function C(){if(Y.open)return;X(),Y.showModal(),U3(Y,J),T.cue("phone")}function F(){if(!Y.open||Y.classList.contains("departing"))return;let G=()=>{Y.classList.remove("departing"),Y.close(),_()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return G();Y.classList.add("departing");let O=Y.getAnimations().find((R)=>R.animationName==="lower");if(O)O.finished.then(G,G);else G()}return $2("putAway").onclick=F,Y.oncancel=(G)=>{G.preventDefault(),F()},Y.onclose=()=>{Y.querySelector("iframe")?.remove(),T.cue("key"),M()},window.addEventListener("message",(G)=>{if(G.origin!==location.origin)return;let O=Y.open?Y:$2("computer");if(O.hidden||G.source!==O.querySelector("iframe")?.contentWindow)return;if(Z.open)return;if(G.data==="leave-laptop")if(Y.open)F();else $2("stand").click();else if(G.data==="sound")K();else if(G.data==="contact")U();else if(G.data==="key")T.cue("key");else if(Number.isInteger(G.data?.project)&&G.data.project>=0&&G.data.project<=4)J=G.data.project,M(J)}),{contact:U,read:C,get open(){return Z.open||Y.open},get reading(){return Y.open},get current(){return J}}}var q0=(T,X,_)=>T+(X-T)*_,t0=(T)=>Math.atan2(Math.sin(T),Math.cos(T)),I0=(T)=>T*T*(3-2*T),a0=(T)=>T*T*T*(10+T*(6*T-15)),T3=(T)=>document.getElementById(T);function F0(T,{invalidate:X,unlock:_,resetInput:M,portfolio:K,sound:Y,portable:Z}){let{camera:J,screens:E}=T,B=C1(E.laptop.geometry),N=B.normal,H=B.center.clone().addScaledVector(N,0.375),I=Math.atan2(B.center.x-K2.x,B.center.z-K2.z)-K2.angle,S=new m,U=new m,V=matchMedia("(prefers-reduced-motion: reduce)"),C=document.body,F=T3("computer"),G=T3("deskActions"),O=new E1,R=new m,k=new T1(new m(K2.x-0.31,0.34,K2.z-0.34),new m(K2.x+0.31,1.3,K2.z+0.34)),P="walk",$,D,r,d=E.laptop.material.uniforms.surface,l=d.value,u=0,f=0;async function e(b){if(!Number.isInteger(b)||b<0||b===f)return;f=b;let c=l;if(b){try{c=await new m1().loadAsync("./laptop/previews/"+b+".webp")}catch{if(f===b)f=u;return}if(b!==f){c.dispose();return}c.colorSpace=l.colorSpace,c.anisotropy=l.anisotropy,c.wrapS=l.wrapS,c.wrapT=l.wrapT}if(d.value!==l)d.value.dispose();if(u=b,d.value=c,T.refreshReflections(),P!=="laptop")X()}let A=()=>({p:J.position.clone(),yaw:J.rotation.y,pitch:J.rotation.x,fov:J.fov,chair:T.chairAngle});function z(){if(Z())return 0.88;return Math.min(0.79,0.93*J.aspect*B.height/B.width,Math.max(0.48,1-118/innerHeight))}function j(){let b=z()*innerHeight;F.style.width=b*B.width/B.height+"px",F.style.height=b+"px"}function w(b){if(P=b,C.dataset.place=P,G.hidden=P!=="laptop",F.inert=P!=="laptop",F.hidden=P==="walk",P==="laptop")r.focus({preventScroll:!0});else if(P==="walk")r?.remove(),r=null,p(!1)}function p(b){let c=T3("expand");c.setAttribute("aria-pressed",String(b)),c.textContent=b?"Shrink":"Expand",F.classList.toggle("expanded",b)}T3("expand").onclick=()=>{let b=r?.contentDocument,c=b?.querySelector("a[data-page][aria-current]"),Q2=c&&b.getElementById(c.hash.slice(1));p(!F.classList.contains("expanded")),Q2?.scrollIntoView({behavior:"instant"}),r?.focus()};function h(b){if(b===0)J.position.copy(D.p),J.rotation.set(D.pitch,D.yaw,0,"YXZ"),J.fov=D.fov,T.setChair(D.chair);else{let c=a0(b),Q2=1-c;S.set(K2.x-0.08,Math.max(D.p.y,1.46),K2.z-0.14),J.position.copy(D.p).multiplyScalar(Q2*Q2).addScaledVector(S,2*c*Q2).addScaledVector(H,c*c);let J2=1-I0(Math.min(1,b/0.7));U.subVectors(D.p,B.center);let C2=t0(D.yaw-Math.atan2(U.x,U.z)),d2=D.pitch+Math.atan2(U.y,Math.hypot(U.x,U.z));U.subVectors(J.position,B.center),J.rotation.set(-Math.atan2(U.y,Math.hypot(U.x,U.z))+d2*J2,Math.atan2(U.x,U.z)+C2*J2,0,"YXZ");let x2=Math.atan(B.height/(0.75*z()))*360/Math.PI;J.fov=q0(D.fov,x2,I0(c)),T.setChair(q0(D.chair,I,c))}J.updateProjectionMatrix()}function o(b){M(),w("moving"),Y.cue("chair");let c=b?1160:920,Q2;$=(J2)=>{Q2??=J2;let C2=V.matches?1:Math.min(1,Math.max(0,(J2-Q2)/c));if(h(b?C2:1-C2),C2===1)$=null,w(b?"laptop":"walk")},X()}function T2(){if(P!=="walk")return;D=A(),_(),o(!0),j(),r=U3(F,K.current)}function i(){if(P!=="laptop")return;T.renderer.domElement.focus({preventScroll:!0}),o(!1)}function a(){$=null,D=null,T.setChair(0),w("walk")}function q2(b,c){if($||P==="laptop")return null;J.updateMatrixWorld(),O.setFromCamera({x:2*b/innerWidth-1,y:1-2*c/innerHeight},J);let Q2=N.dot(O.ray.direction);if(Q2<-0.001){let J2=R.copy(B.center).sub(J.position).dot(N)/Q2;if(J2>0&&J2<3){if(O.ray.at(J2,R).sub(B.center),Math.abs(R.dot(B.right))<B.width*0.59&&Math.abs(R.dot(B.up))<B.height*0.67)return"laptop"}}if(!O.ray.intersectBox(k,R))return null;return R.distanceTo(J.position)<3?"chair":null}function p2(b,c){let Q2=(J2)=>Math.min(112,Math.max(26,J2+b));if(P==="walk"){J.fov=Q2(J.fov),J.rotation.y+=c,J.updateProjectionMatrix();return}if(D)D.fov=Q2(D.fov),D.yaw+=c;if(P==="laptop")h(1);if(Z()||!matchMedia("(max-width:900px),(max-height:620px)").matches)p(!1);j()}return w("walk"),{get state(){return P},get busy(){return!!$},tick:(b)=>$?.(b),preview:e,sit:T2,stand:i,cancel:a,hit:q2,resize:p2}}var f2=(T,X)=>T+Math.random()*(X-T),e0=0.56;function G0(){let T=window.AudioContext||window.webkitAudioContext,X=!!T,_=!1,M,K,Y,Z,J,E,B,N=0,H,I=!1,S=0.29,U=1,V=-1,C=V1.map(()=>({pan:0,distance:3})),F=()=>M&&X&&!document.hidden;function G(A,z){if(!M.createStereoPanner)return A;let j=M.createStereoPanner();return j.pan.value=z,j.connect(A),j}function O(A,z,j,w,p,h,o,T2=K){let i=M.createGain(),a=M.currentTime+p;if(i.gain.setValueAtTime(0,a),i.gain.linearRampToValueAtTime(j,a+h),i.gain.exponentialRampToValueAtTime(0.00001,a+w),z.connect(i).connect(G(T2,o)),A.buffer)A.start(a,f2(0,J.duration-w));else A.start(a);A.stop(a+w+0.01)}function R(A,z,j,w,p=0,h=0,o=0.004,T2){let i=M.createOscillator(),a=M.currentTime+p;i.frequency.setValueAtTime(A,a),i.frequency.exponentialRampToValueAtTime(z,a+w*0.43),O(i,i,j,w,p,o,h,T2)}function k(A,z,j,w,p=0,h=0,o=0.004){let T2=M.createBufferSource(),i=M.createBiquadFilter();T2.buffer=J,i.type="bandpass",i.frequency.value=A,i.Q.value=z,T2.connect(i),O(T2,i,j,w,p,o,h)}function P(A,z,j,w,p=Z){let h=M.createBufferSource(),o=M.createBiquadFilter(),T2=M.createGain(),i=M.createOscillator(),a=M.createGain();h.buffer=J,h.loop=!0,o.type="bandpass",o.Q.value=0.82,o.frequency.value=A,i.frequency.value=1/j,a.gain.value=z,i.connect(a).connect(o.frequency),i.start(),T2.gain.value=w,h.connect(o).connect(T2).connect(p),h.start(0,f2(0,J.duration))}function $(){if(clearTimeout(E),N||!F())return;E=setTimeout(()=>{if(!F())return;let{pan:A,distance:z}=C[Math.random()<0.5?0:1],j=f2(1600,2450),w=0.034/(z+1.3);if(R(j,j*1.34,w,0.24,0,A,0.042,Y),R(j*1.28,j*0.94,w*0.92,0.26,0.145,A,0.035,Y),Math.random()<0.55)R(j*1.13,j*1.43,w*0.7,0.19,0.34,A,0.025,Y);$()},f2(6500,17000))}function D(){M=new T({latencyHint:"interactive"}),K=M.createGain(),K.gain.value=0;let A=M.createDynamicsCompressor();A.threshold.value=-10,A.knee.value=8,A.ratio.value=6,K.connect(A).connect(M.destination);for(let[j,w,p]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let h=M.createDelay(0.04),o=M.createGain();h.delayTime.value=j,o.gain.value=w,K.connect(h).connect(o).connect(G(A,p))}Y=M.createGain(),Y.connect(K),Z=G(Y,0),J=M.createBuffer(1,M.sampleRate*4,M.sampleRate);let z=J.getChannelData(0);for(let j=0;j<z.length;j++)z[j]=f2(-1,1);P(245,82,9.1,0.055),P(960,405,15.4,0.012),P(3410,380,7.2,0.0024),H=M.createGain(),H.connect(Z),H.gain.value=N*0.65,P(350,130,6.4,0.082,H),P(1550,360,11.1,0.05,H),P(4300,540,4.6,0.016,H)}function r(){if(clearTimeout(B),!_||!X||document.hidden)return;try{if(!M)D();if(M.state!=="running")M.resume().catch(()=>{});K.gain.setTargetAtTime(e0,M.currentTime,0.018),$()}catch{X=!1}}function d(){if(clearTimeout(E),clearTimeout(B),M&&M.state!=="closed")if(K.gain.setTargetAtTime(0,M.currentTime,0.009),document.hidden)M.suspend().catch(()=>{});else B=setTimeout(()=>M.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?d():r());function l(A){let{x:z,z:j}=A.position,w=A.rotation.y;for(let[T2,i]of C.entries()){let a=G2-z,q2=V1[T2].z-j;i.distance=Math.hypot(a,q2),i.pan=(a*Math.cos(w)-q2*Math.sin(w))/Math.max(0.3,i.distance)*0.72}if(!F())return;let[p,h]=C,o=Math.min(p.distance,h.distance);if(Z.pan)Z.pan.setTargetAtTime((p.pan*h.distance+h.pan*p.distance)/(p.distance+h.distance),M.currentTime,0.12);Y.gain.setTargetAtTime((I?0.27:1)*(0.56+1.6/(1+o)),M.currentTime,0.25)}function u(A,z,j){if(!F()||A<=0)return;if(S+=A,S<(z?0.7:0.54)||M.currentTime-V<0.17)return;S=0,V=M.currentTime,U*=-1;let w=U*0.18,p=f2(0.59,0.81)*(z?1.16:1)*(j?0.56:1),h=f2(0.96,1.04),o=j?0.17:1,T2=f2(0.066,0.095)*(z?0.72:1);R(103*h,81,p*0.19,0.26,0,w,0.005),R(184*h,173*h,p*0.084,0.157,0.002,w,0.003),R(326*h,320*h,p*0.04*o,0.102,0.001,w,0.002),k(1210,1.3,0.14*p*o,0.042,0,w,0.001),R(131*h,99,p*0.084,0.164,T2,w,0.006),k(640,1.1,0.085*p*o,0.052,T2,w,0.002)}function f(A,z=0){if(!F())return;let j=f2(0.89,1.04);if(k(2300,0.64,0.18*j,0.048,0,z,0.001),A==="hat"||A==="crash"||A==="ride"){let w=A==="hat"?0.19:A==="ride"?1.45:2.1;for(let p of[5960,8450,11400])k(p,1.5,j*0.135,w,0,z,0.001);for(let p of[1422,2517,3360,4704,5863])R(p,p*0.998,j*0.021,w*0.8,0,z,0.001)}else{let w={snare:186,high:142,mid:117,low:91,kick:55}[A];if(R(w*1.5,w,j*0.25,0.49,0,z,0.001),R(w*2.2,w*1.61,j*0.14,0.34,0.002,z,0.001),A==="snare")k(3700,0.52,j*0.33,0.34,0.009,z,0.002)}}function e(A){if(!F())return;switch(A){case"entry":k(980,1.6,0.21,0.1),R(271,152,0.14,0.12,0.035);for(let[z,j]of[392,587.33,783.99].entries())R(j,j,0.115-z*0.019,1.28,0.09+z*0.105,0.17,0.014),R(j*2.001,j*2,0.021,0.55,0.093+z*0.105,0.17,0.008);break;case"chair":k(389,0.83,0.25,0.54,0,-0.14,0.09),k(670,0.65,0.12,0.51,0.17,0.06,0.13),R(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":k(1670,0.55,0.105,0.29,0,0.12,0.07),k(3360,0.72,0.073,0.195,0.086,-0.11,0.02),k(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":k(460,0.6,0.27,0.32,0.02,0,0.076),R(433,660,0.064,0.21,0.075),R(880,880,0.039,0.29,0.14);break;case"copy":R(659,659,0.064,0.24),R(988,988,0.051,0.32,0.067);break;case"key":k(1770,1.3,0.14,0.075),R(481,310,0.067,0.062),R(265,178,0.062,0.08,0.053);break}}return{get enabled(){return X},available:!!T,start(){if(!_)_=!0,r(),e("entry")},toggle(){if(X=!X,X)r(),e("key");else d()},setReading(A){I=A},setWeather(A){if(N=A,!M)return;H.gain.setTargetAtTime(A*0.65,M.currentTime,0.32),$()},thunder(){if(N!==2||!F())return;let A=f2(-0.45,0.45);k(99,1.7,0.56,3.5,0,A,0.12),k(171,1.15,0.27,2.1,0.14,A,0.09),k(68,1.2,0.72,3.4,0.61,-A,0.25)},listen:l,walk:u,drum:f,cue:e}}var P1=new m;function R2(T,X,_,M,K,Y){let Z=2*Math.PI*K/4,J=Math.max(Y-2*K,0),E=Math.PI/4;P1.copy(X),P1[M]=0,P1.normalize();let B=0.5*Z/(Z+J),N=1-P1.angleTo(T)/E;if(Math.sign(P1[_])===1)return N*B;else return J/(Z+J)+B+B*(1-N)}class M3 extends t1{constructor(T=1,X=1,_=1,M=2,K=0.1){let Y=M*2+1;K=Math.min(T/2,X/2,_/2,K);super(1,1,1,Y,Y,Y);if(this.type="RoundedBoxGeometry",this.parameters={width:T,height:X,depth:_,segments:M,radius:K},Y===1)return;let Z=this.toNonIndexed();this.index=null,this.attributes.position=Z.attributes.position,this.attributes.normal=Z.attributes.normal,this.attributes.uv=Z.attributes.uv;let J=new m,E=new m,B=new m(T,X,_).divideScalar(2).subScalar(K),N=this.attributes.position.array,H=this.attributes.normal.array,I=this.attributes.uv.array,S=N.length/6,U=new m,V=0.5/Y;for(let C=0,F=0;C<N.length;C+=3,F+=2)switch(J.fromArray(N,C),E.copy(J),E.x-=Math.sign(E.x)*V,E.y-=Math.sign(E.y)*V,E.z-=Math.sign(E.z)*V,E.normalize(),N[C+0]=B.x*Math.sign(J.x)+E.x*K,N[C+1]=B.y*Math.sign(J.y)+E.y*K,N[C+2]=B.z*Math.sign(J.z)+E.z*K,H[C+0]=E.x,H[C+1]=E.y,H[C+2]=E.z,Math.floor(C/S)){case 0:U.set(1,0,0),I[F+0]=R2(U,E,"z","y",K,_),I[F+1]=1-R2(U,E,"y","z",K,X);break;case 1:U.set(-1,0,0),I[F+0]=1-R2(U,E,"z","y",K,_),I[F+1]=1-R2(U,E,"y","z",K,X);break;case 2:U.set(0,1,0),I[F+0]=1-R2(U,E,"x","z",K,T),I[F+1]=R2(U,E,"z","x",K,_);break;case 3:U.set(0,-1,0),I[F+0]=1-R2(U,E,"x","z",K,T),I[F+1]=1-R2(U,E,"z","x",K,_);break;case 4:U.set(0,0,1),I[F+0]=1-R2(U,E,"x","y",K,T),I[F+1]=1-R2(U,E,"y","x",K,X);break;case 5:U.set(0,0,-1),I[F+0]=R2(U,E,"x","y",K,T),I[F+1]=1-R2(U,E,"y","x",K,X);break}}static fromJSON(T){return new M3(T.width,T.height,T.depth,T.segments,T.radius)}}var W1=(T)=>document.getElementById(T),K3=0.00074,S1=new m(0.34299999999999997,0.569+11*K3,S0+1.093-0.143),O0=new C0().setFromEuler(new H1(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),T9=matchMedia("(prefers-reduced-motion: reduce)");function M1(T,X,_,M,K,Y,Z,J){let E=new M3(X,_,M,4,K),B=E.attributes.normal,N=[];for(let I=0;I<B.count;I++){let S=0.57+0.43*B.getZ(I)+0.24*B.getY(I)-0.22*B.getX(I);N.push(S*0.34,S*0.34,S*0.34)}E.setAttribute("color",new V0(N,3));let H=new D2(E,new q3({vertexColors:!0,color:Y}));return H.position.set(0,Z,J),T.add(H),H}function R0(T,X,_,M,K,Y){let Z=document.createElement("canvas");Z.width=512,Z.height=Math.round(512*_/X);let J=Z.getContext("2d");J.scale(512/X,512/X),J.translate(X/2,_/2),Y(J);let E=new P0(Z);E.colorSpace=p1;let B=new D2(new Z1(X,_),new q3({map:E,transparent:!0}));B.position.set(0,M,K),T.add(B)}function A0(T,X,_,M){let{camera:K,weather:Y}=T,Z=new r1;T.dynamic.add(Z);let J=W1("weatherTag"),E=W1("handset"),B=new E1,N=new m,H=M1(Z,72,166,20,10,8814448,0,-1);M1(Z,72,166,4,2,3157801,0,1),M1(Z,72,166,11,5.5,15590865,0,7),M1(Z,56,23,3,1.5,1649192,57,13),R0(Z,52,18,57,14.6,(P)=>{P.fillStyle="#afdfb9",P.font="bold 5px monospace",P.fillText("W E A T H E R",-23,2,33);for(let $=0;$<3;$++)P.fillRect(15+3*$,3-2*($+1),2,2*($+1))});for(let P=-2;P<=2;P++)M1(Z,2,6,1,0.5,6446676,-70,12.6).position.x=P*4;let I=Array.from(document.querySelectorAll("#weather button"),(P,$)=>{let D=24-$*33;M1(Z,58,30,4,2,4670524,D,13);let r=M1(Z,55,27,6,3,16777215,D,16);R0(r,50,21,0,3.1,(l)=>{if(l.fillStyle=l.strokeStyle="#102720",l.font="bold 7px sans-serif",l.fillText(P.textContent,-3,2.5),l.translate(-22,-8),l.scale(0.6666666666666666,0.6666666666666666),l.lineWidth=2,l.lineCap=l.lineJoin="round",l.stroke(new Path2D(P.querySelector("path").getAttribute("d"))),!$)l.beginPath(),l.arc(12,12,4,0,2*Math.PI),l.stroke()});let d=document.createElement("button");return d.setAttribute("aria-label",P.textContent),d.onclick=()=>M(P.dataset.sky),E.insertBefore(d,W1("returnRemote")),{key:r,button:d,y:D}}),S=W1("skyStatus");new MutationObserver(()=>W1("remoteStatus").textContent=S.textContent).observe(S,{childList:!0});let U=!1,V=0,C=0;J.onclick=W1("returnRemote").onclick=_,E.oncancel=(P)=>{P.preventDefault(),_()},E.onclick=(P)=>{if(P.target===E)_()};function F(P){if(U===P)return;if(U=P,C=performance.now(),P)E.showModal();else E.close();X()}function G(P){let $=T9.matches?1:Math.max(0,P-C)/440;C=P,V=U?Math.min(1,V+$):Math.max(0,V-$);let D=V*V*(3-2*V),r=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,d=0.14,l=2*d*Math.tan(K.fov*Math.PI/360)*r/innerHeight;N.set(0,0,-d).applyQuaternion(K.quaternion).add(K.position),Z.position.lerpVectors(S1,N,D),Z.position.y+=0.12*Math.sin(D*Math.PI),Z.quaternion.slerpQuaternions(O0,K.quaternion,D),Z.scale.setScalar(K3+(l-K3)*D),Z.updateMatrixWorld();for(let[u,{key:f,button:e,y:A}]of I.entries()){let z=u===Y.value;if(f.material.color.set(z?16034883:14145995),f.position.z=z?15:16,e.setAttribute("aria-pressed",String(z)),e.disabled=D!==1,D===1){let j=r*d/(d-l*(f.position.z+3));Object.assign(e.style,{width:56*j+"px",height:30*j+"px",top:"calc(50% - "+A*j+"px)"})}}return V!==Number(U)}function O(P){N.set(0,83,19).multiplyScalar(K3).applyQuaternion(O0).add(S1).project(K);let $=(N.x+1)*innerWidth/2,D=(1-N.y)*innerHeight/2-14;if(J.hidden=U||V>0||K.position.y<0.86||K.position.x<S1.x||K.position.distanceTo(S1)>2.35||Math.abs(N.z)>1||$<12||$>innerWidth-12||D<120||D>innerHeight-74,J.hidden)return;J.style.left=Math.max(85,Math.min(innerWidth-85,$))+"px",J.style.top=D+"px",J.classList.toggle("targeted",P&&R(innerWidth/2,innerHeight/2))}function R(P,$){if(J.hidden||!J.getClientRects().length)return!1;let D=J.getBoundingClientRect();return P>=D.left&&P<=D.right&&$>=D.top&&$<=D.bottom}function k(P,$){if(V||K.position.y<S1.y)return!1;return B.setFromCamera({x:2*P/innerWidth-1,y:1-2*$/innerHeight},K),B.intersectObject(H,!1).length>0}return G(0),{set:F,update:G,positionTag:O,hit:k,hitLabel:R}}function M9(){let T=new H1(0,K1.yaw,0),X=new m(...K1.origin),_={...K1.drums,...K1.cymbals,kick:[0.018,0.227,0.119,0.122,Math.PI/2,0]};return Object.entries(_).map(([M,[K,Y,Z,J,E,B]])=>{let N=M in K1.cymbals?new H1(E,0,B):new H1(E,B,0,"YXZ"),H=new m(0,1,0).applyEuler(N).applyEuler(T),I=new m(K,Y,Z).applyEuler(T).add(X);if(M in K1.drums)I.addScaledVector(H,0.0125);let S=new I3().setFromNormalAndCoplanarPoint(H,I);return{center:I,plane:S,name:M,r:J}})}function D0({camera:T,screens:X,scene:_}){let M=C1(X.tv.geometry),K=new I3().setFromNormalAndCoplanarPoint(M.normal,M.center),Y=document.getElementById("tvMail"),Z=0,J=0;new ResizeObserver(([C])=>{Z=C.target.offsetWidth,J=C.target.offsetHeight}).observe(Y);let E=M9(),B=new E1,N=new m,H=[];B.far=2.6;let I=B.ray;function S(C,F){if(T.updateMatrixWorld(),B.setFromCamera({x:2*C/innerWidth-1,y:1-2*F/innerHeight},T),!H[0]?.parent)H=_.children.filter((R)=>R.name==="Black glass");if(B.intersectObjects(H,!1).length)return"phone";if(K.distanceToPoint(T.position)>0&&I.intersectPlane(K,N)){if(N.sub(M.center),Math.abs(N.dot(M.right))<M.width*0.5&&Math.abs(N.dot(M.up))<M.height*0.5)return"postcard"}let G=1/0,O=null;for(let{plane:R,center:k,name:P,r:$}of E){if(!I.intersectPlane(R,N))continue;let D=I.origin.distanceTo(N);if(D<G&&N.distanceTo(k)<$+0.017)G=D,O=P}return O}function U(C){let G=K.distanceToPoint(T.position)/M.center.distanceTo(T.position);N.copy(M.center).addScaledVector(M.up,M.height/2).project(T);let O=(N.x+1)*innerWidth*0.5,R=(1-N.y)*innerHeight*0.5-12;if(Y.hidden=G<0.38||N.z>1||N.z<-1||O<96||O>innerWidth-96||R<115||R>innerHeight-90,Y.classList.toggle("targeted",!Y.hidden&&C&&Math.abs(O-innerWidth/2)<=Z/2&&R>=innerHeight/2&&R-J<=innerHeight/2),Y.hidden)return;Y.style.left=O+"px",Y.style.top=R+"px"}function V(C,F){let G=document.createElement("span");G.className="strike",G.style.left=C+"px",G.style.top=F+"px",document.getElementById("stage").append(G),setTimeout(()=>G.remove(),350)}return{hit:S,positionTag:U,strike:V}}var n=(T)=>document.getElementById(T),W2=n("room"),_2=document.body,z2=new URLSearchParams(location.search),Y1=(T,X,_)=>Math.min(Math.max(T,X),_),L0=(T)=>String(T).padStart(2,"0"),u2=z2.has("fast"),$0=z2.has("clean"),K9=!z2.has("view")&&!u2&&!$0,Y3=matchMedia("(prefers-reduced-motion: reduce)"),X3=matchMedia("(pointer:coarse)"),B1=z2.has("mobile")||!z2.has("quality")&&(X3.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),z0=matchMedia("(max-width:760px), (max-height:550px)"),Q3=()=>B1||X3.matches||z0.matches,Y2=()=>document.pointerLockElement===W2,j0=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),C3=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),N2=G0(),y2=n("stage"),F3=n("enter"),x0=n("loadStatus"),X1=!1,j2=!1,s,G3=!1,v0,Q1,R3,w0,M2=U0({sound:N2,preference:V3,release(){if(!M2.open)G3=Y2();A1(),v0?.(),Q1?.(!0)},restore(){if(G3)P3();G3=!1},update(T){if(T!==void 0)s?.preview(T);else if(!M2.open)w0?.();Q1?.()}});function k0(){_2.classList.toggle("portable",Q3()),n("projects").querySelector("use").setAttribute("href",Q3()?"#icon-phone":"#icon-pc")}k0();for(let T of[z0,X3])T.addEventListener("change",k0);function J3(){for(let T of document.querySelectorAll("[data-sound]")){T.hidden=!N2.available,T.setAttribute("aria-pressed",String(N2.enabled)),T.title=N2.enabled?"Mute sound (M)":"Turn on sound (M)",T.querySelector("use").setAttribute("href",N2.enabled?"#icon-audio":"#icon-quiet");let X=T.querySelector("span");if(X)X.textContent=N2.enabled?"Sound on":"Sound off"}if(j2)x0.textContent=C3?"Opens in fullscreen"+(N2.enabled?" with sound":""):N2.enabled?"Opens with sound":"Explore with sound off"}function V3(){N2.toggle(),Q1?.(),J3()}for(let T of document.querySelectorAll("[data-sound]"))T.onclick=V3;J3();function A1(){if(Y2())document.exitPointerLock()}function b0(){if(j0()||!C3)return;let T=document.documentElement;try{if(T.requestFullscreen)T.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else T.webkitRequestFullscreen?.()}catch{}}function P3(){if(X3.matches||Y2()||B1)return;if(!W2.requestPointerLock){_2.classList.add("drag");return}try{W2.requestPointerLock()?.catch(()=>_2.classList.add("drag"))}catch{_2.classList.add("drag")}}function D1(T=!0){if(M2.open)return;let X=!X1;if(X1=!0,_2.classList.add("entered"),j2)y2.inert=!1,n("loading").inert=!0,W2.focus({preventScroll:!0});if(X)N2.start();if(T&&j2)P3();if(X)b0(),J3(),R3?.()}n("projects").onclick=(T)=>{if(T.metaKey||T.ctrlKey||T.shiftKey||T.altKey)return;if(T.preventDefault(),D1(!1),!j2||Q3())M2.read();else s.sit()};n("pocket").onclick=()=>M2.read();function O3(T){j2=T,y2.inert=!X1||!j2,n("loading").inert=X1&&j2,_2.classList.remove("failed"),_2.classList.toggle("loaded",j2),F3.disabled=!j2,F3.onclick=()=>D1(),F3.querySelector("span").textContent=j2?"Enter room":"Restoring room",J3()}async function X6(T){let X=c3(),_=z2.has("entry")||!u2&&!z2.has("quality")&&X.slow,M=await H0(W2,{mobile:B1,onProgress:T,entry:_});M.network=X;let{camera:K,renderer:Y,lighting:Z}=M;window.engine=M,M.toRadiance=(Q)=>B3(M,Q);let J=Y.getContext(),E=J.getExtension("WEBGL_debug_renderer_info"),B=!z2.has("quality")&&E&&/swiftshader|llvmpipe/i.test(J.getParameter(E.UNMASKED_RENDERER_WEBGL)),N=u2||B?0:B1?navigator.deviceMemory<=2?3:5:8,H=0,I=0,S=u2,U=!0,V=0,C=!0,F=null,G,O=[0,0],R=0,k=0,P=0,$=0,D=1,r=0,d=0,l=!1,u=new Set,f=new Map,e=n("stick");function A(){if(clearTimeout(P),!k&&!document.hidden&&!l&&!M2.reading)k=requestAnimationFrame(v1)}function z(){U=!0,A()}w0=A;function j(){u.clear(),O=[0,0],f.clear(),G=null,R=0,e.firstElementChild.style.transform=""}s=F0(M,{invalidate:z,unlock:A1,resetInput:j,portfolio:M2,sound:N2,portable:Q3});let w=D0(M),p=A0(M,z,()=>a("remote"),(Q)=>{N2.cue("key"),v2(Q)});v0=()=>{j(),a(null)},Q1=(Q=M2.open||s.state==="laptop")=>{N2.setReading(Q),N2.listen(K)};let h=M.screens.tv.material.uniforms.power,o=!1,T2;if(K9&&!Y3.matches)h.value=0;R3=()=>{o=h.value===0,j(),Q1(),z()};let i=[["settings","lights"],["help","guide"],["viewName","list"]];function a(Q){F=F===Q?null:Q,p.set(F==="remote");for(let[W,q]of i)n(W).setAttribute("aria-expanded",String(W===F)),n(q).hidden=W!==F;if(_2.classList.toggle("open",!!F),F)A1(),j(),_2.classList.remove("hide")}i.forEach(([Q])=>n(Q).onclick=()=>a(Q)),n("hud").addEventListener("click",(Q)=>{if(Q.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))N2.cue("key")});function q2(Q){if(j(),s.cancel(),I=0,V=(Q+g2.length)%g2.length,V!==0)o=!1,h.value=1;let[W,q,L,x,,v]=g2[V],[t,g]=a1(V,K.aspect);C=!0,K.position.set(q,L,x),K.rotation.set(v,t,0,"YXZ"),K.fov=g,K.updateProjectionMatrix(),n("viewName").innerHTML="<i>"+L0(V+1)+"</i><span>"+W+"</span>",Array.from(n("list").children).forEach((E2,S2)=>E2.classList.toggle("chosen",S2===V)),a(null),z()}for(let[Q,[W]]of g2.entries()){let q=document.createElement("button");q.innerHTML="<i>"+L0(Q+1)+"</i>"+W,q.onclick=()=>q2(Q),n("list").append(q)}n("prev").onclick=()=>q2(V-1),n("next").onclick=()=>q2(V+1),window.view=(Q,W=!0)=>{if(q2(Q),W){if(!u2)M.reflect();M.render(),c2(),Q1()}U=!1,S=u2||W,H=performance.now(),window.converged=!1};function p2(Q,W){if(y2.inert||M2.open||F||s.busy||s.state==="laptop"||!(Q||W))return;C=!1,K.rotation.y-=Q*0.00214*K.fov/60,K.rotation.x=Y1(K.rotation.x-W*0.00214*K.fov/60,-1.536,1.536),z()}function b(Q){if(y2.inert||M2.open||s.busy||s.state==="laptop")return;K.fov=Y1(K.fov+Q,26,112),K.updateProjectionMatrix(),z()}let c;function Q2(){clearTimeout(c),n("hint").textContent=Y2()?"WASD to walk · Space to sit · M for sound · C for email · Tab for controls":"Drag to look · WASD to walk · Tab for controls",n("hint").classList.add("show"),c=setTimeout(()=>n("hint").classList.remove("show"),4250)}let J2=!1;function C2(){if(s.state!=="walk"||y2.inert||M2.open)return;J2=Y2(),a(null),s.sit()}function d2(){if(s.state!=="laptop"||M2.open)return;if(s.stand(),J2)P3();J2=!1}n("sit").onclick=n("nearChair").onclick=C2,n("stand").onclick=d2;let x2=n("tvMail");function U1(Q,W){if(y2.inert||M2.open||F||s.busy||s.state==="laptop")return null;if(Y2()){if(x2.classList.contains("targeted")&&!_2.matches(".hide,.clean"))return"postcard";Q=innerWidth/2,W=innerHeight/2}if(p.hit(Q,W)||Y2()&&p.hitLabel(Q,W))return"remote";return s.hit(Q,W)||w.hit(Q,W)}function q1(Q,W){let q=U1(Q,W);if(q==="remote")a("remote");else if(q==="chair"||q==="laptop")C2();else if(q==="phone")M2.read();else if(q==="postcard")M2.contact();else if(q){if(Y2())Q=innerWidth/2,W=innerHeight/2;w.strike(Q,W),N2.drum(q,Q/innerWidth-0.5)}else if(!Y2())D1()}function c2(){w.positionTag(Y2()),p.positionTag(Y2());let Q=U1(innerWidth/2,innerHeight/2);_2.classList.toggle("chair-near",Q==="chair"),_2.classList.toggle("aimed",!!Q)}W2.onpointerdown=x2.onpointerdown=(Q)=>{if(y2.inert||M2.open||Q.button!==0)return;if(F){a(null);return}if(s.busy||s.state==="laptop")return;if(Y2())return q1(Q.clientX,Q.clientY);if(f.set(Q.pointerId,{x:Q.clientX,y:Q.clientY,startX:Q.clientX,startY:Q.clientY,moved:!1,mail:Q.currentTarget===x2}),f.size>1)for(let W of f.values())W.moved=!0;W2.setPointerCapture(Q.pointerId),G=Q.pointerId},W2.onpointermove=(Q)=>{if(Y2())return;let W=f.get(Q.pointerId);if(!W){if(Q.pointerType==="mouse")W2.classList.toggle("hit",!!U1(Q.clientX,Q.clientY));return}let q=Q.clientX-W.x,L=Q.clientY-W.y;if(W.x=Q.clientX,W.y=Q.clientY,Math.hypot(W.x-W.startX,W.y-W.startY)>5)W.moved=!0;if(f.size===2){let[x,v]=f.values(),t=Math.hypot(x.x-v.x,x.y-v.y);if(R)b((R-t)*0.13);R=t;return}if(G===Q.pointerId&&W.moved)p2(q,L)};function O2(Q){let W=f.get(Q.pointerId);if(f.delete(Q.pointerId),R=0,G=f.keys().next().value,!W||W.moved||Q.type!=="pointerup"||Y2())return;if(W.mail)M2.contact();else q1(Q.clientX,Q.clientY)}W2.onlostpointercapture=W2.onpointerup=W2.onpointercancel=O2,document.addEventListener("mousemove",(Q)=>{if(Y2())p2(Q.movementX,Q.movementY)}),document.addEventListener("pointerlockchange",()=>{if(_2.classList.toggle("locked",Y2()),f.clear(),u.clear(),Y2())_2.classList.remove("drag");if(s.state==="walk"&&Y2())Q2();c2()}),document.addEventListener("pointerlockerror",()=>{_2.classList.add("drag"),Q2()}),W2.onwheel=(Q)=>{Q.preventDefault(),b(Q.deltaY*0.024)},e.onpointerdown=(Q)=>{if(y2.inert||M2.open||s.state!=="walk")return;e.setPointerCapture(Q.pointerId),e.onpointermove(Q)},e.onpointermove=(Q)=>{if(!e.hasPointerCapture(Q.pointerId))return;let W=e.getBoundingClientRect(),q=Q.clientX-W.x-W.width*0.5,L=Q.clientY-W.y-W.height*0.5,x=Math.max(31,Math.hypot(q,L));O=[q/x,L/x],e.firstElementChild.style.transform="translate("+31*q/x+"px,"+31*L/x+"px)",A()},e.onlostpointercapture=()=>{O=[0,0],e.firstElementChild.style.transform=""};function i2(){if(!j0())b0();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}n("full").onclick=i2,n("full").hidden=!C3,n("hdr").hidden=!M.floating;let H2=[...document.querySelectorAll("input")];function m2(){H2.forEach((Q,W)=>{if(Q.previousElementSibling.textContent=Q.value+(W===3?" EV":"%"),W<3)Z.setComponent(W,Q.value/100);else M.exposure.value=6*2**Number(Q.value)}),z()}H2.forEach((Q)=>Q.oninput=m2);function I1(Q){M.mode.value=Q,document.querySelectorAll("[data-mode]").forEach((W)=>W.classList.toggle("chosen",+W.dataset.mode===Q)),m2()}document.querySelectorAll("[data-mode]").forEach((Q)=>Q.onclick=()=>I1(+Q.dataset.mode));let o2,s2=0,n2=1/0,V2=!1,P2=n("skyStatus"),r2=n("details");function F1(){if(M.detailed)return Promise.resolve();if(!o2)r2.hidden=!0,o2=M.refine().then(()=>{z()}).catch((Q)=>{throw o2=null,r2.hidden=!1,Q});return o2}r2.onclick=async()=>{P2.textContent="Loading full detail…";try{await F1(),P2.textContent=""}catch{P2.textContent="Still using the smaller room. Try again."}};let L1=["clear","rain","storm"];async function v2(Q){let W=L1.indexOf(Q);if(W<0)return;let q=++s2;if(P2.textContent="",M.weather.value===W)return;try{if(P2.textContent=M.detailed?"Loading light…":"Loading the full room and lighting…",await F1(),q!==s2)return;let L=await M.getLight(Q);if(q!==s2)return;M.applyLight(L),M.weather.value=W,M.elapsed.value=M.stormLight.value=0,n2=W===2?performance.now()+8200:1/0,V2=!1,N2.setWeather(W);for(let x of document.querySelectorAll("[data-sky]"))x.setAttribute("aria-pressed",String(x.dataset.sky===Q));H2[0].value=[30,55,61][W],H2[1].value=W?0:100,H2[1].disabled=!!W,H2[3].value=[-0.1,0.2,0.3][W],P2.textContent="",m2()}catch(L){if(q===s2)P2.textContent="Couldn’t load this weather. Tap to retry.";console.warn(L)}}document.querySelectorAll("[data-sky]").forEach((Q)=>Q.onclick=()=>v2(Q.dataset.sky)),n("reset").onclick=()=>{H2.forEach((Q,W)=>{if(!M.weather.value||W===2)Q.value=Q.defaultValue}),I1(0),v2("clear")},Y3.addEventListener("change",()=>{M.stormLight.value=0,z()});function $1(Q,W){let q=URL.createObjectURL(Q),L=document.createElement("a");L.href=q,L.download="Room-"+g2[V][0]+"."+W,L.click(),setTimeout(()=>URL.revokeObjectURL(q),9000)}n("save").onclick=()=>{M.render(0,!1,I>0),W2.toBlob((Q)=>$1(Q,"png"))},n("hdr").onclick=()=>{if(I===0)M.render();$1(B3(M,I),"hdr")},window.onkeydown=(Q)=>{if(Q.ctrlKey||Q.altKey||Q.metaKey)return;let W=Q.key.toLowerCase();if(W==="m"&&!Q.repeat&&N2.available)return V3();if(M2.open||F==="remote")return;if(y2.inert){if(j2&&!Q.repeat&&W==="enter"&&(Q.target===_2||Q.target===W2))Q.preventDefault(),D1();return}if(Q.target instanceof HTMLInputElement&&W.startsWith("arrow"))return;if((Q.target instanceof HTMLButtonElement||Q.target instanceof HTMLAnchorElement)&&(W===" "||W==="enter"))return;if(W.startsWith("arrow")||W===" ")Q.preventDefault();if(Q.repeat)return;if(W==="escape"){if(s.state==="walk")a(null),A1();return}if(W==="c"&&!s.busy)return M2.contact();if((W==="b"||W===" ")&&s.state==="laptop")return d2();if(s.busy||s.state==="laptop")return;if(W==="f")return i2();if(W===" ")return C2();if(W==="enter"){if(Y2())q1(0,0);else D1();return}if(W==="0")return q2(9);if(/^[1-9]$/.test(W))return q2(Number(W)-1);if(s.state==="walk"){if(W==="tab"&&!Q.shiftKey&&(Y2()||Q.target===W2||Q.target===_2)&&(!F||F==="help")){if(Q.preventDefault(),a("help"),!F)n("help").focus();return}if(W==="l")return a("settings");if(W==="?")return a("help");if(W==="h"){a(null),_2.classList.toggle("hide");return}}if(!F&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(W))u.add(W),A()},window.onkeyup=(Q)=>u.delete(Q.key.toLowerCase()),window.onblur=j;let z1=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,G2,2.17,3.51],[1.55,3.5,4.54,b2],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function j1(Q){let W=(w1)=>Number(u.has(w1)),q=W("d")-W("a")+O[0],L=W("s")-W("w")+O[1],x=W("e")-W("q"),v=W("arrowright")-W("arrowleft"),t=W("arrowdown")-W("arrowup");if(v||t)p2(Q*v*732,Q*t*620);if(s.state!=="walk"||!(q||x||L))return;C=!1;let g=K.position,E2=K.rotation.y,S2=Math.cos(E2),I2=Math.sin(E2),w2=(u.has("shift")?2.22:1.16)*Q/Math.max(1,Math.hypot(q,L)),X2=Y1(g.x+(q*S2+L*I2)*w2,0.204,G2-0.221),U2=Y1(g.z+(L*S2-q*I2)*w2,0.19,b2-0.195),f0=g.x,y0=g.z,S3=(w1,A3)=>z1.some(([h0,g0,u0,p0])=>w1>h0&&w1<g0&&A3>u0&&A3<p0);if(!S3(X2,g.z))g.x=X2;if(!S3(g.x,U2))g.z=U2;g.y=Y1(g.y+x*0.84*Q,0.73,1.93),N2.walk(Math.hypot(g.x-f0,g.z-y0),u.has("shift"),g.z<1.33&&g.x>1.94),U=!0}function t2(){let Q=K.aspect,[W,q]=a1(V,Q);M.resize(D);let[L,x]=a1(V,K.aspect);s.resize(x-q,C?L-W:0,Q),z()}window.onresize=t2;function G1(){j(),cancelAnimationFrame(k),k=$=0,clearTimeout(P)}document.addEventListener("visibilitychange",()=>document.hidden?G1():z()),W2.addEventListener("webglcontextlost",(Q)=>{Q.preventDefault(),l=!0,A1(),G1(),O3(!1),n("progressValue").textContent="",x0.textContent="Restoring the display…"}),W2.addEventListener("webglcontextrestored",()=>{l=!1,M.restore(),t2(),O3(!0)});let x1=B?1:navigator.deviceMemory<=2?1:navigator.deviceMemory<=4?1.35:1.8;function Z3(Q){if(!B1||!H||o||Q>400||Q<=0||s.state==="laptop")return;if(r=Q>46?r+1:Math.max(0,r-1),d=Q<24?d+1:Math.max(0,d-3),r>=12&&D>0.62)D=Math.max(0.62,D*0.82),d=r=0,t2();else if(d>=60&&D<x1)D=Math.min(x1,D*1.18),d=r=0,t2()}function v1(Q){if(k=0,M2.reading){$=0;return}let W=X1&&M.weather.value>0&&!Y3.matches;if(W){M.elapsed.value=Q*0.001;let v=Q-n2;if(M.stormLight.value=v>=0&&v<1300?Math.sin(Math.PI*Math.sqrt(v/1300))**2:0,v>=1650&&!V2)N2.thunder(),V2=!0;if(v>4100)n2=Q+14000+Math.random()*18000,V2=!1}let q=$?Q-$:16,L=Math.min(0.066,q*0.001);if(o){T2??=Q;let v=Y3.matches||s.busy?1:Y1((Q-T2-440)/870,0,1);if(h.value!==v)h.value=v,U=!0;o=v<1}if(s.busy)s.tick(Q),U=!0;else if(!y2.inert&&!M2.open&&!F)j1(L);let x=U&&p.update(Q);if(U){if(X1)Q1();if(Z3(Q-H),!u2)M.reflect(!1);M.render(),c2(),H=Q,I=0,window.converged=!1,S=u2,U=!1}else if(!S&&Q-H>=185){let v=M.reflect();if(S=!0,v)M.render()}else if(S&&I<N&&Q-H>=205){if(!I)M.seedHistory();else M.render(I,!0);I++}else if(W&&s.state==="walk"&&!M2.open&&window.converged)M.presentRain();if(x)U=!0;if(window.converged=!o&&S&&I===N,o||s.busy||u.size||O[0]||O[1]||U)$=Q,A();else if($=0,!window.converged){let v=(S?205:185)-(performance.now()-H);if(v>1)P=setTimeout(A,v);else A()}else if(W&&s.state==="walk"&&!M2.open)P=setTimeout(A,B?120:B1?45:25)}if(q2(Y1(parseInt(z2.get("view"))||0,0,g2.length-1)),m2(),!u2)M.reflect(!1);if(M.render(),c2(),U=!1,H=performance.now(),O3(!0),X1)R3();if(s.preview(M2.current),_2.classList.toggle("locked",Y2()),Y2())Q2();if($0)_2.classList.add("clean");if(window.ready=window.completeFrame=!0,_){if(r2.hidden=!X.saveData,!X.saveData)setTimeout(()=>F1().catch(()=>{}),200)}if(z2.has("weather"))v2(z2.get("weather"))}export{X6 as start};
