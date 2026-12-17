import{$ as D2,A as h3,B as C1,C as e2,D as U0,E as t2,F as g3,G as P0,H as W0,I as m1,J as u3,K as p3,L as I3,M as q3,N as A2,O as z3,P as X0,Q as S0,R as n1,S as a1,W as N1,a as Z0,aa as l1,b as o1,ba as r1,c as _0,ca as E1,d as b3,da as j3,e as f3,ea as H1,f as W3,fa as Y0,g as b1,ga as x3,h as f1,ha as H0,i as N0,ia as d1,j as s1,ja as I2,k as y1,ka as R1,l as h1,la as k2,m as L3,ma as A0,n as $3,na as P1,o as E0,oa as H3,p as K0,pa as K2,q as y3,r as c1,ra as M1,s as w2,t as V0,u as c,v as W1,w as S2,x as a2,y as U1,z as t1}from"./three.js?v=p3ja4nr3";var q2=384,d2=128,_1=q2+2*d2,y2=[0.27,0.73].flatMap((T)=>[0.17,0.5,0.84].map((J)=>[+(I2*T).toFixed(3),1.22,+(k2*J).toFixed(3)])),W2=[0.03,0.09,0.2,0.38,0.62];function _3(T,J=1){let N=new z3(T,q2*y2.length/J,_1/J,$3,L3);return N.internalFormat="RGB9_E5",N.minFilter=N.magFilter=b1,N.generateMipmaps=!1,N.needsUpdate=!0,N}var m0=(T,J)=>{let N=new Uint32Array(J);for(let M=0;M<J;M++){let K=Math.max(0,T[M*4]),X=Math.max(0,T[M*4+1]),_=Math.max(0,T[M*4+2]),Z=Math.max(K,X,_,0.000001),W=Math.max(-16,Math.floor(Math.log2(Z)))+16,B=2**(W-24);if(Math.round(Z/B)>511)W++,B*=2;N[M]=(W<<27|Math.round(_/B)<<18|Math.round(X/B)<<9|Math.round(K/B))>>>0}return N};async function v3(T,J,N,M){let K=new S2(q2*y2.length,_1,{type:y1,depthBuffer:!1}),X=new A2(new N1(2,2),new D2({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new w2},tile:{value:1},size:{value:N}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));X.frustumCulled=!1;let _=new E1(-1,1,1,-1,0,2),Z=X.material.uniforms,W=K.width*_1,B=new x3(N,{type:h1,generateMipmaps:!0,minFilter:f1}),E;M(null);for(let H=0;H<2;H++){for(let[S,U]of y2.entries()){console.info("Pass",H+1,"probe",S+1);let C=new j3(0.05,32,B);C.position.set(...U),C.update(T,J),Z.src.value=B.texture;for(let[R,I]of W2.entries()){let F=R?d2:q2,G=S*q2+(R?(R-1)%2*d2:0),O=R?q2+Math.floor((R-1)/2)*d2:0;Z.alpha.value=I,Z.tile.value=F,Z.origin.value.set(G,O),K.viewport.set(G,O,F,F),K.scissor.set(G,O,F,F),K.scissorTest=!0;let k=T.autoClear;T.autoClear=!1,T.setRenderTarget(K),T.render(X,_),T.setRenderTarget(null),T.autoClear=k}}let q=new Float32Array(W*4);T.readRenderTargetPixels(K,0,0,K.width,_1,q),E=m0(q,W),M(_3(E))}return E}function u1(T,J){let N=new Int32Array(J).fill(-1),M=new Int32Array(J).fill(-1);for(let K=0;K<T.length;K+=3)for(let X=0;X<3;X++){let _=T[K+X],Z=T[K+(X+1)%3],W=T[K+(X+2)%3],B=Math.min(Z,W),E=Math.max(Z,W);if(E<_){if(M[_]<0||B>N[_]||B===N[_]&&E>M[_])N[_]=B,M[_]=E}else if(B<_&&M[_]<0)N[_]=Math.max(N[_],B)}for(let K=0;K<J;K++){if(N[K]<0)N[K]=K-1;if(M[K]<0)M[K]=N[K]}return{a:N,b:M}}var w3=(T,J,N)=>{let M=T[J]|T[N+J]<<8;return M>>>1^-(M&1)};function l0(T,{a:J,b:N}){let M=T.length/2,K=new Int32Array(M);for(let X=0;X<M;X++)K[X]=(X?K[J[X]]+K[N[X]]>>1:0)+w3(T,X,M);return K}function p1(T,J,N,{steps:M,turns:K}){let X=new Uint16Array(12*J);for(let W=0;W<12;W+=4){let[B,E,H,q]=[0,0,0,0].map(()=>l0(T(2*J),N));for(let S=0,U=W;S<J;S++,U+=12)X[U]=Math.min(65535,(E[S]+B[S])*257/M+0.5),X[U+1]=Math.min(65535,B[S]*257/M+0.5),X[U+2]=Math.min(65535,(H[S]+B[S])*257/M+0.5),X[U+3]=Math.min(65535,q[S]*257/K+0.5)}return X}var d0=0.002;function i0(T,J,N){let M=J%N?T[J-1]:0,K=J>=N?T[J-N]:0,X=J%N&&J>=N?T[J-N-1]:0;return X>=Math.max(M,K)?Math.min(M,K):X<=Math.min(M,K)?Math.max(M,K):M+K-X}function k3(T,J,N,M){let[K,X,_]=[0,0,0].map(()=>{let E=T(2*J),H=new Int32Array(J);for(let q=0;q<J;q++)H[q]=i0(H,q,N)+w3(E,q,J);return H}),Z=-16*M,W=Float32Array.from({length:32*M},(E,H)=>Math.max(0,2**((H+Z)/M)-d0)),B=new Uint32Array(J);for(let E=0;E<J;E++){let H=W[K[E]-Z],q=W[K[E]+X[E]-Z],S=W[K[E]+_[E]-Z],U=Math.max(q,H,S,0.000001),C=Math.max(-16,Math.floor(Math.log2(U)))+16,R=2**(24-C);if(Math.round(U*R)>511)C++,R*=0.5;B[E]=(C<<27|Math.round(S*R)<<18|Math.round(H*R)<<9|Math.round(q*R))>>>0}return B}async function c3(T){let J=await fetch(T);if(!J.ok)throw Error("Could not load "+T+" ("+J.status+")");return J}function o0(){return new Promise((T,J)=>{let N=new URL("./model-worker.js",import.meta.url);N.search=new URL(import.meta.url).search;let M=new Worker(N,{type:"module"});M.onmessage=(K)=>{M.terminate(),T(K.data)},M.onerror=(K)=>{M.terminate(),J(Error(K.message||"Could not build the room"))}})}function m3(){let T=navigator.connection,J=performance.getEntriesByType("resource").filter((X)=>X.transferSize>0&&X.encodedBodySize>30000&&X.responseEnd>X.responseStart&&/\/(three\.js|poster[^/]*|doorway-[^/]*)($|\?)/.test(X.name)),N=J.reduce((X,_)=>X+_.encodedBodySize,0),M=J.reduce((X,_)=>X+_.responseEnd-_.responseStart,0),K=M?N*0.008/M:T?.downlink;return{mbps:K,saveData:!!T?.saveData,slow:!!T?.saveData||K<8||!M&&/2g|3g/.test(T?.effectiveType)}}async function l3(T,J){let N=await c3(T),M=Number(N.headers.get("content-length")),K=N.body,X=0;if(M&&J)K=K.pipeThrough(new TransformStream({transform(Z,W){X+=Z.byteLength,J(Math.min(1,X/M)),W.enqueue(Z)}}));let _=await new Response(K.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return J?.(1),_}async function s0(T,J,N){let M=await l3(T,N),K=new Uint8Array(M),X=0;function _(S){let U=K.subarray(X,X+S);if(U.length!==S)throw Error("Incomplete room data");return X+=S,U}function Z(S,U){let C=_(S*U),R=new Uint8Array(C.length);for(let I=0,F=0;I<U;I++){let G=0;for(let O=I;O<C.length;O+=U)G=R[O]=G+C[F++]&255}return R}function W(S,U){let C=U<65536?new Uint16Array(S):new Uint32Array(S),R=0;for(let I=0;I<S;I++){let F=0,G=0,O;do O=K[X++],F|=(O&127)<<G,G+=7;while(O>127);if(R+=F>>>1^-(F&1),R<0||R>=U)throw Error("Bad mesh index");C[I]=R}return C}let B=new DataView(M).getUint32(0,!0);X=4;let E=JSON.parse(new TextDecoder().decode(_(B)));if(E.version!==4)throw Error("Room version mismatch. Reload the page.");let H={};for(let[S,U]of Object.entries(E.images||{}))H[S]=new Blob([_(U)],{type:"image/webp"});let q=E.atlas?k3(_,E.atlas,q2*y2.length/(J?2:1),E.reflectionSteps):null;return{info:E,images:H,atlas:q,take:_,indices:W,channels:Z,check:()=>{if(X!==M.byteLength)throw Error("Room data size mismatch")}}}async function N3(T,J,N=!1){let[M,K]=await Promise.all([T?null:o0(),s0(N?"./entry.dat":T?"./mobile/room.dat":"./room.dat",T,J)]),{info:X,atlas:_,indices:Z,channels:W,take:B}=K;if(M&&(M.count!==X.count||M.meshes.length!==X.models.length))throw Error("Lighting does not match the room. Refresh to load the new version.");let E=X.models.map((H,q)=>{let S,U,C,R,I,F,G=H.v;if(T){R=Z(H.indices,G);let L=new Uint16Array(W(G,6).buffer);S=Float32Array.from(L,(D)=>D*0.0001-0.5),U=new Int8Array(B(3*G).slice().buffer),C=H.mapped?new Uint16Array(W(G,4).buffer):new Uint16Array(2*G),F=p1(B,G,u1(R,G),H),I=d1(S,R,H.moving||H.skip)}else{let L=M.meshes[q];if(L.name!==H.name||L.position.length!==3*G)throw Error("Stale geometry data for "+H.name);S=L.position,U=L.normal,C=L.uv,R=L.indices,I=L.ranges,F=p1(B,G,u1(R,G),H)}let O=new m1;O.setAttribute("position",new t2(S,3)),O.setAttribute("normal",new t2(U,3,T)),O.setAttribute("uv",T?new g3(C,2):new t2(C,2)),O.setIndex(new t2(R,1));let k=new u3(F,12);["skyDirect","skyBounce","sunBounce"].forEach((L,D)=>O.setAttribute(L,new p3(k,4,4*D,!0)));let V=Z(H.proxy,G);return{g:O,m:{...H,color:new h3(...H.color)},ranges:I,proxy:V}});return K.check(),{models:E,images:K.images,atlas:_&&_3(_,T?2:1)}}async function E3(T,J,N,M){let K=M?Object.keys(M):await(await c3("./textures.json")).json(),X={},_=0,Z=new l1,W=Math.min(J?2:8,T.capabilities.getMaxAnisotropy());return await Promise.all(K.map(async(B)=>{let E=M?URL.createObjectURL(M[B]):J?"./mobile/"+B+".webp":"./t/"+B+".jpg",H;try{H=X[B]=await Z.loadAsync(E)}finally{if(M)URL.revokeObjectURL(E)}let q=B.startsWith("hills")||B==="ground";if(H.colorSpace=q?y3:c1,H.wrapS=H.wrapT=q?f3:b3,q)H.generateMipmaps=!1,H.minFilter=b1;H.anisotropy=W,N?.(++_/K.length)})),X}async function d3(T,J,N){let M=new Uint8Array(await l3((J?"./mobile/":"./")+T+".dat")),K=5;if(M[0]!==4||new DataView(M.buffer).getUint32(1,!0)!==N.reduce((Z,{m:W})=>Z+W.v,0))throw Error("Weather version mismatch");let X=(Z)=>M.subarray(K,K+=Z),_=N.map(({g:Z,m:W})=>p1(X,W.v,u1(Z.index.array,W.v),W));if(K!==M.length)throw Error("Weather data size mismatch");return _}var i3=`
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
}`;var Z2=(T)=>T.toFixed(4),o3=`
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
}`,s3=`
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
const int PROBES=${y2.length};
const vec3 spot[PROBES]=vec3[PROBES](${y2.map((T)=>"vec3("+T.map(Z2)+")")});
vec2 octa(vec3 d){
 d/=abs(d.x)+abs(d.y)+abs(d.z);
 return d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);
}
vec3 level(int probe,vec2 e,int l){
 float s=l==0?${Z2(q2)}:${Z2(d2)};
 vec2 at=vec2(float(probe)*${Z2(q2)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${Z2(d2)},${Z2(q2)}+float((l-1)/2)*${Z2(d2)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${Z2(q2*y2.length)},${Z2(_1)}),0.).rgb;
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
 float k=alpha<${Z2(W2[1])}?(alpha-${Z2(W2[0])})/${Z2(W2[1]-W2[0])}:alpha<${Z2(W2[2])}?1.+(alpha-${Z2(W2[1])})/${Z2(W2[2]-W2[1])}:alpha<${Z2(W2[3])}?2.+(alpha-${Z2(W2[2])})/${Z2(W2[3]-W2[2])}:3.+(alpha-${Z2(W2[3])})/${Z2(W2[4]-W2[3])};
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
`,n3=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,r3=`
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
}`,t3=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,a3=`
void main(){gl_FragColor=vec4(1.);}`,i1=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,e3=`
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
}`,T0=`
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
}`,M0=`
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
}`;function Q0(T,J,N,M,K,X){let _=Math.min(X?1024:4096,T.capabilities.maxTextureSize),Z=new E1,W=new c(I2/2,R1/2,k2/2);Z.position.copy(W).addScaledVector(K,14),Z.lookAt(W),Z.updateMatrixWorld();let B=new e2(new c(-0.2,-0.2,-0.2),new c(I2+0.35,R1+0.2,k2+0.2)).applyMatrix4(Z.matrixWorldInverse),{min:E,max:H}=B;Object.assign(Z,{left:E.x,right:H.x,bottom:E.y,top:H.y,near:-H.z-0.1,far:-E.z+0.1}),Z.updateProjectionMatrix();let q=new a2().makeTranslation(0.5,0.5,0.5).multiply(new a2().makeScale(0.5,0.5,0.5)).multiply(Z.projectionMatrix).multiply(Z.matrixWorldInverse),S=new W1(1/_,Math.max(H.x-E.x,H.y-E.y),Z.far-Z.near,0.006),U=(g,f)=>new S2(g,f,{depthTexture:new n1(g,f,X?s1:y1),minFilter:W3,magFilter:W3,format:K0}),C=U(_,_),R=new D2({vertexShader:t3,fragmentShader:a3,side:o1,colorWrite:!1}),I=new C1;I.overrideMaterial=R;let F=new e2,G=new c;for(let g of M){if(g.parent!==J)continue;let f=new A2(g.geometry,R);f.matrix=g.matrix,f.matrixAutoUpdate=!1,I.add(f);let e=g.geometry.attributes.position;for(let A=0;A<e.count;A++){G.fromBufferAttribute(e,A);let $=Math.hypot(G.x-K2.x,G.z-K2.z);F.expandByPoint(G.set(K2.x-$,G.y,K2.z-$)),F.expandByPoint(G.set(K2.x+$,G.y,K2.z+$))}}let O=[N,...J.children.filter((g)=>g.name==="Eyeglass lens"||M.includes(g))];F.applyMatrix4(q);let k=(g)=>Math.min(_,Math.max(0,Math.round(g*_))),V=new Y0(new w2(k(F.min.x),k(F.min.y)),new w2(k(F.max.x),k(F.max.y))),L=V.getSize(new w2),D=U(L.x,L.y),n;function l(g){O.forEach((f)=>f.visible=!1),J.overrideMaterial=R,T.setRenderTarget(C),T.render(J,Z),T.setRenderTarget(null),J.overrideMaterial=null,O.forEach((f)=>f.visible=!0),T.initRenderTarget(D),T.copyTextureToTexture(C.depthTexture,D.depthTexture,V),n=void 0,m(g)}function m(g){if(n===g)return;if(n!==void 0)T.copyTextureToTexture(D.depthTexture,C.depthTexture,null,V.min);n=g,I.updateMatrixWorld(!0);let f=T.autoClear;T.autoClear=!1,T.setRenderTarget(C),T.render(I,Z),T.setRenderTarget(null),T.autoClear=f}return l(0),{dispose(){C.dispose(),D.dispose(),R.dispose()},map:C.depthTexture,matrix:q,info:S,update:m,restore:l}}function V1(T){let{position:J,uv:N}=T.attributes,M=[[0,1],[1,1],[1,0],[0,0]].map(([E,H])=>{for(let q=0;q<J.count;q++)if(N.getX(q)===E&&N.getY(q)===H)return new c().fromBufferAttribute(J,q);throw Error("Missing corner on display")}),K=M[1].clone().sub(M[0]),X=M[0].clone().sub(M[3]),_=K.length(),Z=X.length();K.normalize(),X.normalize();let W=K.clone().cross(X),B=M[2].clone().lerp(M[0],0.5);return{width:_,height:Z,right:K,up:X,normal:W,center:B,corners:M}}function J0(T,J,N){let{width:M,height:K,center:X,normal:_,right:Z,up:W,corners:B}=V1(T.geometry),E=new r1,H=new S2(J?192:512,J?108:288,{type:N,generateMipmaps:!0,minFilter:f1,depthBuffer:!0}),q=new X0,S=new a2,U=new c,C=E.position,R=new c,I=new c,F=T.material.uniforms,G=-1,O=!1,k=0;function V(){F.reflected.value=null,F.mirror.value=0,G=-1}function L(D,n,l,m,g){if(G===m&&I.equals(l.position)&&(O||!g))return!1;U.subVectors(l.position,X);let f=U.dot(_);if(f<0.035)return!1;if(l.updateMatrixWorld(),q.setFromProjectionMatrix(S.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),q.planes.some((z)=>B.every((x)=>z.distanceToPoint(x)<0)))return!1;let e=U.dot(Z),A=U.dot(W);C.copy(l.position).addScaledVector(_,-2*f),E.up.copy(W),E.lookAt(R.copy(C).add(_)),E.projectionMatrix.makePerspective(e-M/2,e+M/2,K/2-A,-K/2-A,f,f+10),E.projectionMatrixInverse.copy(E.projectionMatrix).invert();let $=D.getRenderTarget();T.visible=!1;try{D.setRenderTarget(H),D.render(n,E)}finally{T.visible=!0,D.setRenderTarget($)}return I.copy(l.position),G=m,O=g,k++,F.reflected.value=H.texture,F.mirror.value=1,!0}return{dispose(){V(),H.dispose()},clear:V,capture:L,get captures(){return k}}}function n0(T){if(T.texture==="print")return 20;if(T.name.startsWith("Oak plank"))return 9;if(T.name==="Woven back")return 7;if(T.name==="Eyeglass lens")return 17;if(T.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(T.texture)&&T.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[T.name]||0}var y=(T)=>({value:T});function r0(T){return T.intersectsBox(this.geometry.boundingBox)}async function B0(T,{mobile:J=!1,onProgress:N,entry:M=!1}={}){let K=new H0({canvas:T,powerPreference:J?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),X=new r1(68,1,0.021,32),_=new C1,Z=new C1,W=[],B=[],E=K.extensions.has("EXT_color_buffer_float")||K.extensions.has("EXT_color_buffer_half_float"),H={type:E?h1:N0,format:E0,depthBuffer:!1},q=0,S=0,U=()=>N?.(Math.round(42*q+38*S));async function C(Y){return Promise.all([N3(J,Y?(P)=>{q=P,U()}:void 0),E3(K,J,Y?(P)=>{S=P,U()}:void 0)])}async function R(){let Y=await N3(!0,(P)=>N?.(Math.round(72*P)),!0);return[Y,await E3(K,!0,null,Y.images)]}let[{models:I,atlas:F},G]=M?await R():await C(!0);N?.(85);let O=y(new c(1,1,1)),k=y(0),V=y(M?0:1),L=y(F),D=y(0),n=y(new c(...H3.dir)),l=y(new c(...H3.color)),m=y(null),g=y(new a2),f=y(new W1),e=y(0.36),A=y(new c(I2,R1,k2)),$=y(P1.map((Y)=>new W1(Y.z,Y.width/2,(Y.top+Y.bottom)/2,(Y.top-Y.bottom)/2))),z=J?{MOBILE:1}:{},x={},u=y(1),h=y(0),i=y(0),T2=0,d=0;K.setOpaqueSort((Y,P)=>Y.renderOrder-P.renderOrder||Y.z-P.z||Y.material.id-P.material.id);function r(Y,P,j,{first:w,count:v,lo:t,hi:a},P2,B2,v2){let X2=new m1;X2.attributes=P.attributes,X2.setIndex(j),X2.setDrawRange(w,v),X2.boundingBox=new e2(new c(...t),new c(...a)),X2.boundingSphere=X2.boundingBox.getBoundingSphere(new W0);let H2=new A2(X2,P2);if(H2.matrixAutoUpdate=!1,H2.name=B2.name,H2.renderOrder=v2,B2.moving)B.push(H2);else H2.intersectsFrustum=r0;return Y.add(H2),H2}let U2=[];function u2(){for(let[Y,{g:P,m:j,ranges:w,proxy:v}]of I.entries()){let t=n0(j),a=t===7||t===10||t===17,P2=U2[Y]??=new D2({defines:z,vertexShader:o3,fragmentShader:s3,side:o1,transparent:a,depthWrite:!a,uniforms:{weather:h,stormLight:i,finishType:y(t),reflected:y(null),mirror:y(0),power:u,lighting:O,mode:k,probe:V,reflections:L,sunDir:n,sunColor:l,shadowMap:m,shadowMatrix:g,shadowInfo:f,jitter:D,bounds:A,sashes:$,albedo:y(j.color),paper:y(G.emulsion),surface:y(G[j.texture]||G.emulsion),hasTexture:y(j.texture?1:0),params:y(new W1(j.rough,j.metal,j.bump,j.emit||0))}}),B2=j.name==="Crease"?3:t===11||j.name==="Ceiling"?2:t===9?1:0;for(let v2 of w){let X2=r(_,P,P.index,v2,P2,j,B2);if(t===5||t===6)W.push(J0(X2,J,H.type));if(t===5)x.tv=X2;if(t===6)x.monitor=X2;if(t===15)x.laptop=X2}if(v.length&&t!==5&&t!==6){let v2=new t2(v,1),X2=d1(P.attributes.position.array,v,j.moving||j.skip,J?6500:3000);for(let H2 of X2)r(Z,P,v2,H2,P2,j,B2)}}}u2();let b=new A2(new a1(1,1,1),new D2({vertexShader:n3,fragmentShader:r3,side:Z0,depthWrite:!1,uniforms:{weather:h,stormLight:i,lighting:O,bounds:A,sashes:$,sunDir:n,outdoorGain:e,hills:y(G.hills),hillsDepth:y(G.hillsdepth),ground:y(G.ground)}}));b.frustumCulled=!1,b.renderOrder=100,_.add(b),Z.add(b.clone());let p;function Q2(){p?.dispose(),p=Q0(K,_,b,B,n.value,J||M),m.value=p.map,g.value=p.matrix,f.value=p.info}Q2();let J2=new t1;_.add(J2);async function C2(){if(!M)return;let[Y,P]=await C(!1);if(I.length!==Y.models.length||I.some(({m:w},v)=>w.name!==Y.models[v].m.name))throw Error("Room tiers do not match");for(let[w,v]of Object.entries(P)){let t=G[w];t.dispose(),t.image=v.image,t.anisotropy=v.anisotropy,t.needsUpdate=!0}_.remove(J2);for(let w of[_,Z])for(let v of[...w.children]){if(v.geometry===b.geometry)continue;w.remove(v),v.geometry.dispose()}for(let w of W)w.dispose();W.length=B.length=0,I=Y.models,L.value=Y.atlas,V.value=1,M=!1,u2();let j=d;d=NaN,$1(j),Q2(),_.add(J2)}let i2,z2=new Map;async function I1(Y){if(M)throw Error("Waiting for the detailed room");if(i2??=I.map(({g:P})=>P.attributes.skyDirect.data.array.slice()),Y==="clear")return i2;if(!z2.has(Y)){let P=await d3(Y,J,I);z2.clear(),z2.set(Y,P)}return z2.get(Y)}function F1(Y){for(let[P,{g:j}]of I.entries()){let w=j.attributes.skyDirect.data;w.array.set(Y[P]),w.needsUpdate=!0}T2++}let p2=new n1(1,1,s1),F2=new S2(1,1,{...H,depthBuffer:!0,depthTexture:p2,samples:J?0:2}),c2=new E1(-1,1,1,-1,0,2),G2=new A2(new N1(2,2));G2.frustumCulled=!1;let V2=Array.from({length:5},()=>new S2(1,1,H)),o2=y(10.4),G1=y(0.088),s2=y(new c),m2=new D2({vertexShader:i1,fragmentShader:e3,uniforms:{src:y(null),size:y(new w2)},depthTest:!1}),j2=new D2({defines:z,vertexShader:T0,fragmentShader:M0,uniforms:{depth:y(p2),pixels:y(new w2),tangent:y(new w2),src:y(F2.texture),exposure:o2,glow:G1,sunScreen:s2,...Object.fromEntries(V2.map((Y,P)=>["b"+(P+1),y(Y.texture)]))},depthTest:!1}),l2=new S2(1,1,{depthBuffer:!1}),x2=y(0),X1=new D2({vertexShader:i1,fragmentShader:i3,depthTest:!1,uniforms:{weather:h,stormLight:i,elapsed:x2,sashes:$,wall:y(I2),eye:y(X.matrixWorld),picture:y(l2.texture),tangent:j2.uniforms.tangent,pixels:j2.uniforms.pixels,depth:y(p2)}});function J1(){G2.material=X1,K.setRenderTarget(null),K.render(G2,c2)}let n2=new S2(1,1,H),Z1=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],O1=new D2({vertexShader:i1,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:y(F2.texture),weight:y(1)},depthTest:!1,transparent:!0,blending:_0});function $1(Y){if(Y===d)return;d=Y,T2++;let P=Math.cos(Y),j=Math.sin(Y);for(let w of B)w.matrix.makeRotationY(Y),w.matrix.setPosition(K2.x*(1-P)-K2.z*j,0,K2.z*(1-P)+K2.x*j),w.matrixWorldNeedsUpdate=!0}let z1=new c;function r2(){for(let Y of W)Y.clear()}function j1(Y=!0){if(p.update(d),k.value!==0)return!1;if(!O.value.equals(z1))z1.copy(O.value),T2++;D.value=0;let P=Y&&!J,j=!1;for(let w of W)if(w.capture(K,P?_:Z,X,T2,P))j=!0;return j}let x1=(Y)=>v3(K,_,Y,(P)=>{L.value=P,V.value=P?1:0;for(let j of W)j.clear()});function v1(Y=1){let P=innerWidth*innerHeight,j=J?Math.min(devicePixelRatio,1.18*Y,Math.sqrt(425000/P)*Y):Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/P))*Y,w=Math.max(1,Math.round(innerWidth*j)),v=Math.max(1,Math.round(innerHeight*j));K.setSize(w,v,!1),F2.setSize(w,v),n2.setSize(w,v),V2.forEach((t,a)=>t.setSize(Math.max(1,w>>a+1),Math.max(1,v>>a+1))),X.aspect=innerWidth/innerHeight,X.updateProjectionMatrix(),j2.uniforms.pixels.value.set(1/w,1/v)}function w1(Y){O1.uniforms.weight.value=1/(Y+1),G2.material=O1,K.setRenderTarget(n2),K.autoClear=!1,K.render(G2,c2),K.autoClear=!0}function Q(Y=0,P=!1,j=!1,w=!1){if(p.update(d),Y>0){let[B2,v2]=Z1[Y],X2=innerWidth,H2=innerHeight;X.setViewOffset(X2,H2,B2*X2/F2.width,v2*H2/F2.height,X2,H2)}if(D.value=Y,!j)K.setRenderTarget(F2),K.render(_,X);let v=j?n2:F2;if(Y>0)X.clearViewOffset();if(P)w1(Y),v=n2;if(w)return;j2.uniforms.src.value=v.texture,G2.material=m2;for(let B2 of V2)m2.uniforms.src.value=v.texture,m2.uniforms.size.value.set(1.42/v.width,1.42/v.height),K.setRenderTarget(B2),K.render(G2,c2),v=B2;let t=Math.tan(X.fov*Math.PI/360);j2.uniforms.tangent.value.set(t*X.aspect,t),X.updateMatrixWorld();let a=n.value.clone().multiplyScalar(30).add(X.position).applyMatrix4(X.matrixWorldInverse),P2=-a.z;if(a.applyMatrix4(X.projectionMatrix),s2.value.set(a.x*0.5+0.5,a.y*0.5+0.5,P2>0&&Math.max(Math.abs(a.x),Math.abs(a.y))<1&&k.value===0?O.value.y:0),G2.material=j2,h.value)l2.setSize(F2.width,F2.height);if(K.setRenderTarget(h.value?l2:null),K.render(G2,c2),h.value)J1()}return v1(),N?.(94),{dynamic:J2,mobile:J,weather:h,stormLight:i,elapsed:x2,presentRain:J1,refine:C2,getLight:I1,applyLight:F1,get detailed(){return!M},floating:E,panels:W,screens:x,setChair:$1,get chairAngle(){return d},outdoorGain:e,camera:X,target:F2,history:n2,renderer:K,render:Q,resize:v1,bake:x1,reflect:j1,resetReflections:r2,lighting:O.value,probe:V,mode:k,exposure:o2,glow:G1,scene:_,refreshReflections(){T2++},restore(){r2(),p.restore(d)},seedHistory(){w1(0),K.setRenderTarget(null)}}}function B3({target:T,renderer:J,history:N,exposure:M},K){if(K)T=N;let{width:X,height:_}=T,Z=new Uint16Array(X*_*4);J.readRenderTargetPixels(T,0,0,X,_,Z);let W=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+_+" +X "+X+`
`,B=4+4*(X+Math.ceil(X/128)),E=new Uint8Array(B*_),H=new Uint8Array(4*X),q=0,S=(U)=>U0.fromHalfFloat(U)*M.value;for(let U=_-1;U>=0;U--){for(let C=0;C<X;C++){let R=(U*X+C)*4,I=S(Z[R]),F=S(Z[R+1]),G=S(Z[R+2]),O=Math.max(I,F,G),k=O<0.0000000000000000000000001?-128:Math.floor(Math.log2(O))+1,V=O<0.0000000000000000000000001?0:256*2**-k;H[C]=I*V,H[C+X]=F*V,H[C+2*X]=G*V,H[C+3*X]=k+128}E[q++]=2,E[q++]=2,E[q++]=X>>8,E[q++]=X&255;for(let C=0;C<4;C++)for(let R=0;R<X;R+=128){let I=Math.min(128,X-R);E[q++]=I,E.set(H.subarray(C*X+R,C*X+R+I),q),q+=I}}return new Blob([W,E],{type:"image/vnd.radiance"})}var h2=[["Doorway",0.54,1.5,4.72,-0.545,0,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],t0=h2.length-1;function e1(T,J){let[,,,,N,,M,K]=h2[T];if(T===t0)return[N,Math.max(M,2*Math.atan(0.51/J)*180/Math.PI)];let X=Math.min(1,Math.max(0,(1-J)/0.5)),[_,Z]=K||[N,M+12];return[N+(_-N)*X,M+(Z-M)*X]}var T3="williamjhanlon@icloud.com";var L2=(T)=>document.getElementById(T);function U3(T,J){let N=document.createElement("iframe");return N.title="Will’s portfolio",N.src="./laptop/index.html"+(J?"?project="+J:""),N.onload=()=>{if(N.isConnected&&!T.inert&&T.getClientRects().length&&!L2("postcard").open)N.focus({preventScroll:!0})},T.append(N),N}function q0({sound:T,release:J,restore:N,update:M,preference:K}){let X=L2("phone"),_=L2("postcard"),Z=0,W,B=L2("email"),E=L2("copy"),H=L2("copyStatus");B.textContent=T3,L2("write").href="mailto:"+T3+"?subject="+encodeURIComponent("Junior opportunity for Will");function q(){clearTimeout(W),E.querySelector("span").textContent="Copy",E.querySelector("use").setAttribute("href","#icon-copy"),H.className="",H.textContent=""}function S(){let F=window.getSelection(),G=document.createRange();G.selectNodeContents(B),F.removeAllRanges(),F.addRange(G)}E.onclick=async()=>{q();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(T3);else{if(S(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}T.cue("copy"),E.querySelector("span").textContent="Copied",E.querySelector("use").setAttribute("href","#icon-check"),H.className="sr",H.textContent="Email copied",W=setTimeout(q,2400)}catch{S(),H.textContent="Address selected. Use Copy on your device."}};function U(){if(_.open)return;J(),q(),_.showModal(),_.scrollTop=0,T.cue("paper")}function C(){if(_.close(),!X.open)N()}for(let F of document.querySelectorAll("[data-contact]"))F.onclick=(G)=>{G.preventDefault(),U()};L2("putDown").onclick=C,_.onpointerdown=(F)=>{if(F.target!==_)return;let G=_.getBoundingClientRect();if(F.clientX<G.left||F.clientX>G.right||F.clientY<G.top||F.clientY>G.bottom)C()},_.onclose=()=>{T.cue("paper"),q(),M()};function R(){if(X.open)return;J(),X.showModal(),U3(X,Z),T.cue("phone")}function I(){if(!X.open||X.classList.contains("departing"))return;let F=()=>{X.classList.remove("departing"),X.close(),N()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return F();X.classList.add("departing");let G=X.getAnimations().find((O)=>O.animationName==="lower");if(G)G.finished.then(F,F);else F()}return L2("putAway").onclick=I,X.oncancel=(F)=>{F.preventDefault(),I()},X.onclose=()=>{X.querySelector("iframe")?.remove(),T.cue("key"),M()},window.addEventListener("message",(F)=>{if(F.origin!==location.origin)return;let G=X.open?X:L2("computer");if(G.hidden||F.source!==G.querySelector("iframe")?.contentWindow)return;if(_.open)return;if(F.data==="leave-laptop")if(X.open)I();else L2("stand").click();else if(F.data==="sound")K();else if(F.data==="contact")U();else if(F.data==="key")T.cue("key");else if(Number.isInteger(F.data?.project)&&F.data.project>=0&&F.data.project<=4)Z=F.data.project,M(Z)}),{contact:U,read:R,get open(){return _.open||X.open},get reading(){return X.open},get current(){return Z}}}var I0=(T,J,N)=>T+(J-T)*N,a0=(T)=>Math.atan2(Math.sin(T),Math.cos(T)),F0=(T)=>T*T*(3-2*T),e0=(T)=>T*T*T*(10+T*(6*T-15)),M3=(T)=>document.getElementById(T);function G0(T,{invalidate:J,unlock:N,resetInput:M,portfolio:K,sound:X,portable:_}){let{camera:Z,screens:W}=T,B=V1(W.laptop.geometry),E=B.normal,H=B.center.clone().addScaledVector(E,0.375),q=Math.atan2(B.center.x-K2.x,B.center.z-K2.z)-K2.angle,S=new c,U=new c,C=matchMedia("(prefers-reduced-motion: reduce)"),R=document.body,I=M3("computer"),F=M3("deskActions"),G=new H1,O=new c,k=new e2(new c(K2.x-0.31,0.34,K2.z-0.34),new c(K2.x+0.31,1.3,K2.z+0.34)),V="walk",L,D,n,l=W.laptop.material.uniforms.surface,m=l.value,g=0,f=0;async function e(b){if(!Number.isInteger(b)||b<0||b===f)return;f=b;let p=m;if(b){try{p=await new l1().loadAsync("./laptop/previews/"+b+".webp")}catch{if(f===b)f=g;return}if(b!==f){p.dispose();return}p.colorSpace=m.colorSpace,p.anisotropy=m.anisotropy,p.wrapS=m.wrapS,p.wrapT=m.wrapT}if(l.value!==m)l.value.dispose();if(g=b,l.value=p,T.refreshReflections(),V!=="laptop")J()}let A=()=>({p:Z.position.clone(),yaw:Z.rotation.y,pitch:Z.rotation.x,fov:Z.fov,chair:T.chairAngle});function $(){if(_())return 0.88;return Math.min(0.79,0.93*Z.aspect*B.height/B.width,Math.max(0.48,1-118/innerHeight))}function z(){let b=$()*innerHeight;I.style.width=b*B.width/B.height+"px",I.style.height=b+"px"}function x(b){if(V=b,R.dataset.place=V,F.hidden=V!=="laptop",I.inert=V!=="laptop",I.hidden=V==="walk",V==="laptop")n.focus({preventScroll:!0});else if(V==="walk")n?.remove(),n=null,u(!1)}function u(b){let p=M3("expand");p.setAttribute("aria-pressed",String(b)),p.textContent=b?"Shrink":"Expand",I.classList.toggle("expanded",b)}M3("expand").onclick=()=>{let b=n?.contentDocument,p=b?.querySelector("a[data-page][aria-current]"),Q2=p&&b.getElementById(p.hash.slice(1));u(!I.classList.contains("expanded")),Q2?.scrollIntoView({behavior:"instant"}),n?.focus()};function h(b){if(b===0)Z.position.copy(D.p),Z.rotation.set(D.pitch,D.yaw,0,"YXZ"),Z.fov=D.fov,T.setChair(D.chair);else{let p=e0(b),Q2=1-p;S.set(K2.x-0.08,Math.max(D.p.y,1.46),K2.z-0.14),Z.position.copy(D.p).multiplyScalar(Q2*Q2).addScaledVector(S,2*p*Q2).addScaledVector(H,p*p);let J2=1-F0(Math.min(1,b/0.7));U.subVectors(D.p,B.center);let C2=a0(D.yaw-Math.atan2(U.x,U.z)),i2=D.pitch+Math.atan2(U.y,Math.hypot(U.x,U.z));U.subVectors(Z.position,B.center),Z.rotation.set(-Math.atan2(U.y,Math.hypot(U.x,U.z))+i2*J2,Math.atan2(U.x,U.z)+C2*J2,0,"YXZ");let z2=Math.atan(B.height/(0.75*$()))*360/Math.PI;Z.fov=I0(D.fov,z2,F0(p)),T.setChair(I0(D.chair,q,p))}Z.updateProjectionMatrix()}function i(b){M(),x("moving"),X.cue("chair");let p=b?1160:920,Q2;L=(J2)=>{Q2??=J2;let C2=C.matches?1:Math.min(1,Math.max(0,(J2-Q2)/p));if(h(b?C2:1-C2),C2===1)L=null,x(b?"laptop":"walk")},J()}function T2(){if(V!=="walk")return;D=A(),N(),i(!0),z(),n=U3(I,K.current)}function d(){if(V!=="laptop")return;T.renderer.domElement.focus({preventScroll:!0}),i(!1)}function r(){L=null,D=null,T.setChair(0),x("walk")}function U2(b,p){if(L||V==="laptop")return null;Z.updateMatrixWorld(),G.setFromCamera({x:2*b/innerWidth-1,y:1-2*p/innerHeight},Z);let Q2=E.dot(G.ray.direction);if(Q2<-0.001){let J2=O.copy(B.center).sub(Z.position).dot(E)/Q2;if(J2>0&&J2<3){if(G.ray.at(J2,O).sub(B.center),Math.abs(O.dot(B.right))<B.width*0.59&&Math.abs(O.dot(B.up))<B.height*0.67)return"laptop"}}if(!G.ray.intersectBox(k,O))return null;return O.distanceTo(Z.position)<3?"chair":null}function u2(b,p){let Q2=(J2)=>Math.min(112,Math.max(26,J2+b));if(V==="walk"){Z.fov=Q2(Z.fov),Z.rotation.y+=p,Z.updateProjectionMatrix();return}if(D)D.fov=Q2(D.fov),D.yaw+=p;if(V==="laptop")h(1);if(_()||!matchMedia("(max-width:900px),(max-height:620px)").matches)u(!1);z()}return x("walk"),{get state(){return V},get busy(){return!!L},tick:(b)=>L?.(b),preview:e,sit:T2,stand:d,cancel:r,hit:U2,resize:u2}}var b2=(T,J)=>T+Math.random()*(J-T),T9=0.56;function O0(){let T=window.AudioContext||window.webkitAudioContext,J=!!T,N=!1,M,K,X,_,Z,W,B,E=0,H,q=!1,S=0.29,U=1,C=-1,R=P1.map(()=>({pan:0,distance:3})),I=()=>M&&J&&!document.hidden;function F(A,$){if(!M.createStereoPanner)return A;let z=M.createStereoPanner();return z.pan.value=$,z.connect(A),z}function G(A,$,z,x,u,h,i,T2=K){let d=M.createGain(),r=M.currentTime+u;if(d.gain.setValueAtTime(0,r),d.gain.linearRampToValueAtTime(z,r+h),d.gain.exponentialRampToValueAtTime(0.00001,r+x),$.connect(d).connect(F(T2,i)),A.buffer)A.start(r,b2(0,Z.duration-x));else A.start(r);A.stop(r+x+0.01)}function O(A,$,z,x,u=0,h=0,i=0.004,T2){let d=M.createOscillator(),r=M.currentTime+u;d.frequency.setValueAtTime(A,r),d.frequency.exponentialRampToValueAtTime($,r+x*0.43),G(d,d,z,x,u,i,h,T2)}function k(A,$,z,x,u=0,h=0,i=0.004){let T2=M.createBufferSource(),d=M.createBiquadFilter();T2.buffer=Z,d.type="bandpass",d.frequency.value=A,d.Q.value=$,T2.connect(d),G(T2,d,z,x,u,i,h)}function V(A,$,z,x,u=_){let h=M.createBufferSource(),i=M.createBiquadFilter(),T2=M.createGain(),d=M.createOscillator(),r=M.createGain();h.buffer=Z,h.loop=!0,i.type="bandpass",i.Q.value=0.82,i.frequency.value=A,d.frequency.value=1/z,r.gain.value=$,d.connect(r).connect(i.frequency),d.start(),T2.gain.value=x,h.connect(i).connect(T2).connect(u),h.start(0,b2(0,Z.duration))}function L(){if(clearTimeout(W),E||!I())return;W=setTimeout(()=>{if(!I())return;let{pan:A,distance:$}=R[Math.random()<0.5?0:1],z=b2(1600,2450),x=0.034/($+1.3);if(O(z,z*1.34,x,0.24,0,A,0.042,X),O(z*1.28,z*0.94,x*0.92,0.26,0.145,A,0.035,X),Math.random()<0.55)O(z*1.13,z*1.43,x*0.7,0.19,0.34,A,0.025,X);L()},b2(6500,17000))}function D(){M=new T({latencyHint:"interactive"}),K=M.createGain(),K.gain.value=0;let A=M.createDynamicsCompressor();A.threshold.value=-10,A.knee.value=8,A.ratio.value=6,K.connect(A).connect(M.destination);for(let[z,x,u]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let h=M.createDelay(0.04),i=M.createGain();h.delayTime.value=z,i.gain.value=x,K.connect(h).connect(i).connect(F(A,u))}X=M.createGain(),X.connect(K),_=F(X,0),Z=M.createBuffer(1,M.sampleRate*4,M.sampleRate);let $=Z.getChannelData(0);for(let z=0;z<$.length;z++)$[z]=b2(-1,1);V(245,82,9.1,0.055),V(960,405,15.4,0.012),V(3410,380,7.2,0.0024),H=M.createGain(),H.connect(_),H.gain.value=E*0.65,V(350,130,6.4,0.082,H),V(1550,360,11.1,0.05,H),V(4300,540,4.6,0.016,H)}function n(){if(clearTimeout(B),!N||!J||document.hidden)return;try{if(!M)D();if(M.state!=="running")M.resume().catch(()=>{});K.gain.setTargetAtTime(T9,M.currentTime,0.018),L()}catch{J=!1}}function l(){if(clearTimeout(W),clearTimeout(B),M&&M.state!=="closed")if(K.gain.setTargetAtTime(0,M.currentTime,0.009),document.hidden)M.suspend().catch(()=>{});else B=setTimeout(()=>M.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?l():n());function m(A){let{x:$,z}=A.position,x=A.rotation.y;for(let[T2,d]of R.entries()){let r=I2-$,U2=P1[T2].z-z;d.distance=Math.hypot(r,U2),d.pan=(r*Math.cos(x)-U2*Math.sin(x))/Math.max(0.3,d.distance)*0.72}if(!I())return;let[u,h]=R,i=Math.min(u.distance,h.distance);if(_.pan)_.pan.setTargetAtTime((u.pan*h.distance+h.pan*u.distance)/(u.distance+h.distance),M.currentTime,0.12);X.gain.setTargetAtTime((q?0.27:1)*(0.56+1.6/(1+i)),M.currentTime,0.25)}function g(A,$,z){if(!I()||A<=0)return;if(S+=A,S<($?0.7:0.54)||M.currentTime-C<0.17)return;S=0,C=M.currentTime,U*=-1;let x=U*0.18,u=b2(0.59,0.81)*($?1.16:1)*(z?0.56:1),h=b2(0.96,1.04),i=z?0.17:1,T2=b2(0.066,0.095)*($?0.72:1);O(103*h,81,u*0.19,0.26,0,x,0.005),O(184*h,173*h,u*0.084,0.157,0.002,x,0.003),O(326*h,320*h,u*0.04*i,0.102,0.001,x,0.002),k(1210,1.3,0.14*u*i,0.042,0,x,0.001),O(131*h,99,u*0.084,0.164,T2,x,0.006),k(640,1.1,0.085*u*i,0.052,T2,x,0.002)}function f(A,$=0){if(!I())return;let z=b2(0.89,1.04);if(k(2300,0.64,0.18*z,0.048,0,$,0.001),A==="hat"||A==="crash"||A==="ride"){let x=A==="hat"?0.19:A==="ride"?1.45:2.1;for(let u of[5960,8450,11400])k(u,1.5,z*0.135,x,0,$,0.001);for(let u of[1422,2517,3360,4704,5863])O(u,u*0.998,z*0.021,x*0.8,0,$,0.001)}else{let x={snare:186,high:142,mid:117,low:91,kick:55}[A];if(O(x*1.5,x,z*0.25,0.49,0,$,0.001),O(x*2.2,x*1.61,z*0.14,0.34,0.002,$,0.001),A==="snare")k(3700,0.52,z*0.33,0.34,0.009,$,0.002)}}function e(A){if(!I())return;switch(A){case"entry":k(980,1.6,0.21,0.1),O(271,152,0.14,0.12,0.035);for(let[$,z]of[392,587.33,783.99].entries())O(z,z,0.115-$*0.019,1.28,0.09+$*0.105,0.17,0.014),O(z*2.001,z*2,0.021,0.55,0.093+$*0.105,0.17,0.008);break;case"chair":k(389,0.83,0.25,0.54,0,-0.14,0.09),k(670,0.65,0.12,0.51,0.17,0.06,0.13),O(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":k(1670,0.55,0.105,0.29,0,0.12,0.07),k(3360,0.72,0.073,0.195,0.086,-0.11,0.02),k(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":k(460,0.6,0.27,0.32,0.02,0,0.076),O(433,660,0.064,0.21,0.075),O(880,880,0.039,0.29,0.14);break;case"copy":O(659,659,0.064,0.24),O(988,988,0.051,0.32,0.067);break;case"key":k(1770,1.3,0.14,0.075),O(481,310,0.067,0.062),O(265,178,0.062,0.08,0.053);break}}return{get enabled(){return J},available:!!T,start(){if(!N)N=!0,n(),e("entry")},toggle(){if(J=!J,J)n(),e("key");else l()},setReading(A){q=A},setWeather(A){if(E=A,!M)return;H.gain.setTargetAtTime(A*0.65,M.currentTime,0.32),L()},thunder(){if(E!==2||!I())return;let A=b2(-0.45,0.45);k(99,1.7,0.56,3.5,0,A,0.12),k(171,1.15,0.27,2.1,0.14,A,0.09),k(68,1.2,0.72,3.4,0.61,-A,0.25)},listen:m,walk:g,drum:f,cue:e}}var S1=new c;function O2(T,J,N,M,K,X){let _=2*Math.PI*K/4,Z=Math.max(X-2*K,0),W=Math.PI/4;S1.copy(J),S1[M]=0,S1.normalize();let B=0.5*_/(_+Z),E=1-S1.angleTo(T)/W;if(Math.sign(S1[N])===1)return E*B;else return Z/(_+Z)+B+B*(1-E)}class K3 extends a1{constructor(T=1,J=1,N=1,M=2,K=0.1){let X=M*2+1;K=Math.min(T/2,J/2,N/2,K);super(1,1,1,X,X,X);if(this.type="RoundedBoxGeometry",this.parameters={width:T,height:J,depth:N,segments:M,radius:K},X===1)return;let _=this.toNonIndexed();this.index=null,this.attributes.position=_.attributes.position,this.attributes.normal=_.attributes.normal,this.attributes.uv=_.attributes.uv;let Z=new c,W=new c,B=new c(T,J,N).divideScalar(2).subScalar(K),E=this.attributes.position.array,H=this.attributes.normal.array,q=this.attributes.uv.array,S=E.length/6,U=new c,C=0.5/X;for(let R=0,I=0;R<E.length;R+=3,I+=2)switch(Z.fromArray(E,R),W.copy(Z),W.x-=Math.sign(W.x)*C,W.y-=Math.sign(W.y)*C,W.z-=Math.sign(W.z)*C,W.normalize(),E[R+0]=B.x*Math.sign(Z.x)+W.x*K,E[R+1]=B.y*Math.sign(Z.y)+W.y*K,E[R+2]=B.z*Math.sign(Z.z)+W.z*K,H[R+0]=W.x,H[R+1]=W.y,H[R+2]=W.z,Math.floor(R/S)){case 0:U.set(1,0,0),q[I+0]=O2(U,W,"z","y",K,N),q[I+1]=1-O2(U,W,"y","z",K,J);break;case 1:U.set(-1,0,0),q[I+0]=1-O2(U,W,"z","y",K,N),q[I+1]=1-O2(U,W,"y","z",K,J);break;case 2:U.set(0,1,0),q[I+0]=1-O2(U,W,"x","z",K,T),q[I+1]=O2(U,W,"z","x",K,N);break;case 3:U.set(0,-1,0),q[I+0]=1-O2(U,W,"x","z",K,T),q[I+1]=1-O2(U,W,"z","x",K,N);break;case 4:U.set(0,0,1),q[I+0]=1-O2(U,W,"x","y",K,T),q[I+1]=1-O2(U,W,"y","x",K,J);break;case 5:U.set(0,0,-1),q[I+0]=O2(U,W,"x","y",K,T),q[I+1]=1-O2(U,W,"y","x",K,J);break}}static fromJSON(T){return new K3(T.width,T.height,T.depth,T.segments,T.radius)}}var B1=(T)=>document.getElementById(T),Y3=0.00074,A1=new c(0.34299999999999997,0.569+11*Y3,A0+1.093-0.143),R0=new V0().setFromEuler(new U1(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),M9=matchMedia("(prefers-reduced-motion: reduce)");function T1(T,J,N,M,K,X,_,Z){let W=new K3(J,N,M,4,K),B=W.attributes.normal,E=[];for(let q=0;q<B.count;q++){let S=0.57+0.43*B.getZ(q)+0.24*B.getY(q)-0.22*B.getX(q);E.push(S*0.34,S*0.34,S*0.34)}W.setAttribute("color",new P0(E,3));let H=new A2(W,new q3({vertexColors:!0,color:X}));return H.position.set(0,_,Z),T.add(H),H}function C0(T,J,N,M,K,X){let _=document.createElement("canvas");_.width=512,_.height=Math.round(512*N/J);let Z=_.getContext("2d");Z.scale(512/J,512/J),Z.translate(J/2,N/2),X(Z);let W=new S0(_);W.colorSpace=c1;let B=new A2(new N1(J,N),new q3({map:W,transparent:!0}));B.position.set(0,M,K),T.add(B)}function D0(T,J,N,M){let{camera:K,weather:X}=T,_=new t1;T.dynamic.add(_);let Z=B1("weatherTag"),W=B1("handset"),B=new H1,E=new c,H=T1(_,72,166,20,10,8814448,0,-1);T1(_,72,166,4,2,3157801,0,1),T1(_,72,166,11,5.5,15590865,0,7),T1(_,56,23,3,1.5,1649192,57,13),C0(_,52,18,57,14.6,(V)=>{V.fillStyle="#afdfb9",V.font="bold 5px monospace",V.fillText("W E A T H E R",-23,2,33);for(let L=0;L<3;L++)V.fillRect(15+3*L,3-2*(L+1),2,2*(L+1))});for(let V=-2;V<=2;V++)T1(_,2,6,1,0.5,6446676,-70,12.6).position.x=V*4;let q=Array.from(document.querySelectorAll("#weather button"),(V,L)=>{let D=24-L*33;T1(_,58,30,4,2,4670524,D,13);let n=T1(_,55,27,6,3,16777215,D,16);C0(n,50,21,0,3.1,(m)=>{if(m.fillStyle=m.strokeStyle="#102720",m.font="bold 7px sans-serif",m.fillText(V.textContent,-3,2.5),m.translate(-22,-8),m.scale(0.6666666666666666,0.6666666666666666),m.lineWidth=2,m.lineCap=m.lineJoin="round",m.stroke(new Path2D(V.querySelector("path").getAttribute("d"))),!L)m.beginPath(),m.arc(12,12,4,0,2*Math.PI),m.stroke()});let l=document.createElement("button");return l.setAttribute("aria-label",V.textContent),l.onclick=()=>M(V.dataset.sky),W.insertBefore(l,B1("returnRemote")),{key:n,button:l,y:D}}),S=B1("skyStatus");new MutationObserver(()=>B1("remoteStatus").textContent=S.textContent).observe(S,{childList:!0});let U=!1,C=0,R=0;Z.onclick=B1("returnRemote").onclick=N,W.oncancel=(V)=>{V.preventDefault(),N()},W.onclick=(V)=>{if(V.target===W)N()};function I(V){if(U===V)return;if(U=V,R=performance.now(),V)W.showModal();else W.close();J()}function F(V){let L=M9.matches?1:Math.max(0,V-R)/440;R=V,C=U?Math.min(1,C+L):Math.max(0,C-L);let D=C*C*(3-2*C),n=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,l=0.14,m=2*l*Math.tan(K.fov*Math.PI/360)*n/innerHeight;E.set(0,0,-l).applyQuaternion(K.quaternion).add(K.position),_.position.lerpVectors(A1,E,D),_.position.y+=0.12*Math.sin(D*Math.PI),_.quaternion.slerpQuaternions(R0,K.quaternion,D),_.scale.setScalar(Y3+(m-Y3)*D),_.updateMatrixWorld();for(let[g,{key:f,button:e,y:A}]of q.entries()){let $=g===X.value;if(f.material.color.set($?16034883:14145995),f.position.z=$?15:16,e.setAttribute("aria-pressed",String($)),e.disabled=D!==1,D===1){let z=n*l/(l-m*(f.position.z+3));Object.assign(e.style,{width:56*z+"px",height:30*z+"px",top:"calc(50% - "+A*z+"px)"})}}return C!==Number(U)}function G(V){E.set(0,83,19).multiplyScalar(Y3).applyQuaternion(R0).add(A1).project(K);let L=(E.x+1)*innerWidth/2,D=(1-E.y)*innerHeight/2-14;if(Z.hidden=U||C>0||K.position.y<0.86||K.position.x<A1.x||K.position.distanceTo(A1)>2.35||Math.abs(E.z)>1||L<12||L>innerWidth-12||D<120||D>innerHeight-74,Z.hidden)return;Z.style.left=Math.max(85,Math.min(innerWidth-85,L))+"px",Z.style.top=D+"px",Z.classList.toggle("targeted",V&&O(innerWidth/2,innerHeight/2))}function O(V,L){if(Z.hidden||!Z.getClientRects().length)return!1;let D=Z.getBoundingClientRect();return V>=D.left&&V<=D.right&&L>=D.top&&L<=D.bottom}function k(V,L){if(C||K.position.y<A1.y)return!1;return B.setFromCamera({x:2*V/innerWidth-1,y:1-2*L/innerHeight},K),B.intersectObject(H,!1).length>0}return F(0),{set:I,update:F,positionTag:G,hit:k,hitLabel:O}}function K9(){let T=new U1(0,M1.yaw,0),J=new c(...M1.origin),N={...M1.drums,...M1.cymbals,kick:[0.018,0.227,0.119,0.122,Math.PI/2,0]};return Object.entries(N).map(([M,[K,X,_,Z,W,B]])=>{let E=M in M1.cymbals?new U1(W,0,B):new U1(W,B,0,"YXZ"),H=new c(0,1,0).applyEuler(E).applyEuler(T),q=new c(K,X,_).applyEuler(T).add(J);if(M in M1.drums)q.addScaledVector(H,0.0125);let S=new I3().setFromNormalAndCoplanarPoint(H,q);return{center:q,plane:S,name:M,r:Z}})}function L0({camera:T,screens:J,scene:N}){let M=V1(J.tv.geometry),K=new I3().setFromNormalAndCoplanarPoint(M.normal,M.center),X=document.getElementById("tvMail"),_=0,Z=0;new ResizeObserver(([R])=>{_=R.target.offsetWidth,Z=R.target.offsetHeight}).observe(X);let W=K9(),B=new H1,E=new c,H=[];B.far=2.6;let q=B.ray;function S(R,I){if(T.updateMatrixWorld(),B.setFromCamera({x:2*R/innerWidth-1,y:1-2*I/innerHeight},T),!H[0]?.parent)H=N.children.filter((O)=>O.name==="Black glass");if(B.intersectObjects(H,!1).length)return"phone";if(K.distanceToPoint(T.position)>0&&q.intersectPlane(K,E)){if(E.sub(M.center),Math.abs(E.dot(M.right))<M.width*0.5&&Math.abs(E.dot(M.up))<M.height*0.5)return"postcard"}let F=1/0,G=null;for(let{plane:O,center:k,name:V,r:L}of W){if(!q.intersectPlane(O,E))continue;let D=q.origin.distanceTo(E);if(D<F&&E.distanceTo(k)<L+0.017)F=D,G=V}return G}function U(R){let F=K.distanceToPoint(T.position)/M.center.distanceTo(T.position);E.copy(M.center).addScaledVector(M.up,M.height/2).project(T);let G=(E.x+1)*innerWidth*0.5,O=(1-E.y)*innerHeight*0.5-12;if(X.hidden=F<0.38||E.z>1||E.z<-1||G<96||G>innerWidth-96||O<115||O>innerHeight-90,X.classList.toggle("targeted",!X.hidden&&R&&Math.abs(G-innerWidth/2)<=_/2&&O>=innerHeight/2&&O-Z<=innerHeight/2),X.hidden)return;X.style.left=G+"px",X.style.top=O+"px"}function C(R,I){let F=document.createElement("span");F.className="strike",F.style.left=R+"px",F.style.top=I+"px",document.getElementById("stage").append(F),setTimeout(()=>F.remove(),350)}return{hit:S,positionTag:U,strike:C}}var s=(T)=>document.getElementById(T),E2=s("room"),_2=document.body,R2=new URLSearchParams(location.search),K1=(T,J,N)=>Math.min(Math.max(T,J),N),$0=(T)=>String(T).padStart(2,"0"),g2=R2.has("fast"),z0=R2.has("clean"),Y9=!R2.has("view")&&!g2&&!z0,Q3=matchMedia("(prefers-reduced-motion: reduce)"),J3=matchMedia("(pointer:coarse)"),q1=R2.has("mobile")||!R2.has("quality")&&(J3.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),j0=matchMedia("(max-width:760px), (max-height:550px)"),X3=()=>q1||J3.matches||j0.matches,Y2=()=>document.pointerLockElement===E2,x0=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),C3=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),N2=O0(),f2=s("stage"),F3=s("enter"),v0=s("loadStatus"),Q1=!1,$2=!1,o,G3=!1,w0,Y1,R3,k0,M2=q0({sound:N2,preference:V3,release(){if(!M2.open)G3=Y2();D1(),w0?.(),Y1?.(!0)},restore(){if(G3)P3();G3=!1},update(T){if(T!==void 0)o?.preview(T);else if(!M2.open)k0?.();Y1?.()}});function b0(){_2.classList.toggle("portable",X3()),s("projects").querySelector("use").setAttribute("href",X3()?"#icon-phone":"#icon-pc")}b0();for(let T of[j0,J3])T.addEventListener("change",b0);function Z3(){for(let T of document.querySelectorAll("[data-sound]")){T.hidden=!N2.available,T.setAttribute("aria-pressed",String(N2.enabled)),T.title=N2.enabled?"Mute sound (M)":"Turn on sound (M)",T.querySelector("use").setAttribute("href",N2.enabled?"#icon-audio":"#icon-quiet");let J=T.querySelector("span");if(J)J.textContent=N2.enabled?"Sound on":"Sound off"}if($2)v0.textContent=C3?"Opens in fullscreen"+(N2.enabled?" with sound":""):N2.enabled?"Opens with sound":"Explore with sound off"}function V3(){N2.toggle(),Y1?.(),Z3()}for(let T of document.querySelectorAll("[data-sound]"))T.onclick=V3;Z3();function D1(){if(Y2())document.exitPointerLock()}function f0(){if(x0()||!C3)return;let T=document.documentElement;try{if(T.requestFullscreen)T.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else T.webkitRequestFullscreen?.()}catch{}}function P3(){if(J3.matches||Y2()||q1)return;if(!E2.requestPointerLock){_2.classList.add("drag");return}try{E2.requestPointerLock()?.catch(()=>_2.classList.add("drag"))}catch{_2.classList.add("drag")}}function L1(T=!0){if(M2.open)return;let J=!Q1;if(Q1=!0,_2.classList.add("entered"),$2)f2.inert=!1,s("loading").inert=!0,E2.focus({preventScroll:!0});if(J)N2.start();if(T&&$2)P3();if(J)f0(),Z3(),R3?.()}s("projects").onclick=(T)=>{if(T.metaKey||T.ctrlKey||T.shiftKey||T.altKey)return;if(T.preventDefault(),L1(!1),!$2||X3())M2.read();else o.sit()};s("pocket").onclick=()=>M2.read();function O3(T){$2=T,f2.inert=!Q1||!$2,s("loading").inert=Q1&&$2,_2.classList.remove("failed"),_2.classList.toggle("loaded",$2),F3.disabled=!$2,F3.onclick=()=>L1(),F3.querySelector("span").textContent=$2?"Enter room":"Restoring room",Z3()}async function J6(T){let J=m3(),N=R2.has("entry")||!g2&&!R2.has("quality")&&J.slow,M=await B0(E2,{mobile:q1,onProgress:T,entry:N});M.network=J;let{camera:K,renderer:X,lighting:_}=M;window.engine=M,M.toRadiance=(Q)=>B3(M,Q);let Z=X.getContext(),W=Z.getExtension("WEBGL_debug_renderer_info"),B=!R2.has("quality")&&W&&/swiftshader|llvmpipe/i.test(Z.getParameter(W.UNMASKED_RENDERER_WEBGL)),E=g2||B?0:q1?navigator.deviceMemory<=2?3:5:8,H=0,q=0,S=g2,U=!0,C=0,R=!0,I=null,F,G=[0,0],O=0,k=0,V=0,L=0,D=1,n=0,l=0,m=!1,g=new Set,f=new Map,e=s("stick");function A(){if(clearTimeout(V),!k&&!document.hidden&&!m&&!M2.reading)k=requestAnimationFrame(w1)}function $(){U=!0,A()}k0=A;function z(){g.clear(),G=[0,0],f.clear(),F=null,O=0,e.firstElementChild.style.transform=""}o=G0(M,{invalidate:$,unlock:D1,resetInput:z,portfolio:M2,sound:N2,portable:X3});let x=L0(M),u=D0(M,$,()=>r("remote"),(Q)=>{N2.cue("key"),Z1(Q)});w0=()=>{z(),r(null)},Y1=(Q=M2.open||o.state==="laptop")=>{N2.setReading(Q),N2.listen(K)};let h=M.screens.tv.material.uniforms.power,i=!1,T2;if(Y9&&!Q3.matches)h.value=0;R3=()=>{i=h.value===0,z(),Y1(),$()};let d=[["settings","lights"],["help","guide"],["viewName","list"]];function r(Q){I=I===Q?null:Q,u.set(I==="remote");for(let[Y,P]of d)s(Y).setAttribute("aria-expanded",String(Y===I)),s(P).hidden=Y!==I;if(_2.classList.toggle("open",!!I),I)D1(),z(),_2.classList.remove("hide")}d.forEach(([Q])=>s(Q).onclick=()=>r(Q)),s("hud").addEventListener("click",(Q)=>{if(Q.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))N2.cue("key")});function U2(Q){if(z(),o.cancel(),q=0,C=(Q+h2.length)%h2.length,C!==0)i=!1,h.value=1;let[Y,P,j,w,,v]=h2[C],[t,a]=e1(C,K.aspect);R=!0,K.position.set(P,j,w),K.rotation.set(v,t,0,"YXZ"),K.fov=a,K.updateProjectionMatrix(),s("viewName").innerHTML="<i>"+$0(C+1)+"</i><span>"+Y+"</span>",Array.from(s("list").children).forEach((P2,B2)=>P2.classList.toggle("chosen",B2===C)),r(null),$()}for(let[Q,[Y]]of h2.entries()){let P=document.createElement("button");P.innerHTML="<i>"+$0(Q+1)+"</i>"+Y,P.onclick=()=>U2(Q),s("list").append(P)}s("prev").onclick=()=>U2(C-1),s("next").onclick=()=>U2(C+1),window.view=(Q,Y=!0)=>{if(U2(Q),Y){if(!g2)M.reflect();M.render(),p2(),Y1()}U=!1,S=g2||Y,H=performance.now(),window.converged=!1};function u2(Q,Y){if(f2.inert||M2.open||I||o.busy||o.state==="laptop"||!(Q||Y))return;R=!1,K.rotation.y-=Q*0.00214*K.fov/60,K.rotation.x=K1(K.rotation.x-Y*0.00214*K.fov/60,-1.536,1.536),$()}function b(Q){if(f2.inert||M2.open||o.busy||o.state==="laptop")return;K.fov=K1(K.fov+Q,26,112),K.updateProjectionMatrix(),$()}let p;function Q2(){clearTimeout(p),s("hint").textContent=Y2()?"WASD to walk · Space to sit · M for sound · C for email · Tab for controls":"Drag to look · WASD to walk · Tab for controls",s("hint").classList.add("show"),p=setTimeout(()=>s("hint").classList.remove("show"),4250)}let J2=!1;function C2(){if(o.state!=="walk"||f2.inert||M2.open)return;J2=Y2(),r(null),o.sit()}function i2(){if(o.state!=="laptop"||M2.open)return;if(o.stand(),J2)P3();J2=!1}s("sit").onclick=s("nearChair").onclick=C2,s("stand").onclick=i2;let z2=s("tvMail");function I1(Q,Y){if(f2.inert||M2.open||I||o.busy||o.state==="laptop")return null;if(Y2()){if(z2.classList.contains("targeted")&&!_2.matches(".hide,.clean"))return"postcard";Q=innerWidth/2,Y=innerHeight/2}if(u.hit(Q,Y)||Y2()&&u.hitLabel(Q,Y))return"remote";return o.hit(Q,Y)||x.hit(Q,Y)}function F1(Q,Y){let P=I1(Q,Y);if(P==="remote")r("remote");else if(P==="chair"||P==="laptop")C2();else if(P==="phone")M2.read();else if(P==="postcard")M2.contact();else if(P){if(Y2())Q=innerWidth/2,Y=innerHeight/2;x.strike(Q,Y),N2.drum(P,Q/innerWidth-0.5)}else if(!Y2())L1()}function p2(){x.positionTag(Y2()),u.positionTag(Y2());let Q=I1(innerWidth/2,innerHeight/2);_2.classList.toggle("chair-near",Q==="chair"),_2.classList.toggle("aimed",!!Q)}E2.onpointerdown=z2.onpointerdown=(Q)=>{if(f2.inert||M2.open||Q.button!==0)return;if(I){r(null);return}if(o.busy||o.state==="laptop")return;if(Y2())return F1(Q.clientX,Q.clientY);if(f.set(Q.pointerId,{x:Q.clientX,y:Q.clientY,startX:Q.clientX,startY:Q.clientY,moved:!1,mail:Q.currentTarget===z2}),f.size>1)for(let Y of f.values())Y.moved=!0;E2.setPointerCapture(Q.pointerId),F=Q.pointerId},E2.onpointermove=(Q)=>{if(Y2())return;let Y=f.get(Q.pointerId);if(!Y){if(Q.pointerType==="mouse")E2.classList.toggle("hit",!!I1(Q.clientX,Q.clientY));return}let P=Q.clientX-Y.x,j=Q.clientY-Y.y;if(Y.x=Q.clientX,Y.y=Q.clientY,Math.hypot(Y.x-Y.startX,Y.y-Y.startY)>5)Y.moved=!0;if(f.size===2){let[w,v]=f.values(),t=Math.hypot(w.x-v.x,w.y-v.y);if(O)b((O-t)*0.13);O=t;return}if(F===Q.pointerId&&Y.moved)u2(P,j)};function F2(Q){let Y=f.get(Q.pointerId);if(f.delete(Q.pointerId),O=0,F=f.keys().next().value,!Y||Y.moved||Q.type!=="pointerup"||Y2())return;if(Y.mail)M2.contact();else F1(Q.clientX,Q.clientY)}E2.onlostpointercapture=E2.onpointerup=E2.onpointercancel=F2;let c2=!R2.has("view");document.addEventListener("mousemove",(Q)=>{if(!Y2()||!(Q.movementX||Q.movementY))return;if(c2){if(c2=!1,Math.abs(Q.movementY)*0.00214*K.fov/60>=1.536)return}u2(Q.movementX,Q.movementY)}),document.addEventListener("pointerlockchange",()=>{if(_2.classList.toggle("locked",Y2()),f.clear(),g.clear(),Y2())_2.classList.remove("drag");else c2=!1;if(o.state==="walk"&&Y2())Q2();p2()}),document.addEventListener("pointerlockerror",()=>{_2.classList.add("drag"),Q2()}),E2.onwheel=(Q)=>{Q.preventDefault(),b(Q.deltaY*0.024)},e.onpointerdown=(Q)=>{if(f2.inert||M2.open||o.state!=="walk")return;e.setPointerCapture(Q.pointerId),e.onpointermove(Q)},e.onpointermove=(Q)=>{if(!e.hasPointerCapture(Q.pointerId))return;let Y=e.getBoundingClientRect(),P=Q.clientX-Y.x-Y.width*0.5,j=Q.clientY-Y.y-Y.height*0.5,w=Math.max(31,Math.hypot(P,j));G=[P/w,j/w],e.firstElementChild.style.transform="translate("+31*P/w+"px,"+31*j/w+"px)",A()},e.onlostpointercapture=()=>{G=[0,0],e.firstElementChild.style.transform=""};function G2(){if(!x0())f0();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}s("full").onclick=G2,s("full").hidden=!C3,s("hdr").hidden=!M.floating;let V2=[...document.querySelectorAll("input")];function o2(){V2.forEach((Q,Y)=>{if(Q.previousElementSibling.textContent=Q.value+(Y===3?" EV":"%"),Y<3)_.setComponent(Y,Q.value/100);else M.exposure.value=6*2**Number(Q.value)}),$()}V2.forEach((Q)=>Q.oninput=o2);function G1(Q){M.mode.value=Q,document.querySelectorAll("[data-mode]").forEach((Y)=>Y.classList.toggle("chosen",+Y.dataset.mode===Q)),o2()}document.querySelectorAll("[data-mode]").forEach((Q)=>Q.onclick=()=>G1(+Q.dataset.mode));let s2,m2=0,j2=1/0,l2=!1,x2=s("skyStatus"),X1=s("details");function J1(){if(M.detailed)return Promise.resolve();if(!s2)X1.hidden=!0,s2=M.refine().then(()=>{$()}).catch((Q)=>{throw s2=null,X1.hidden=!1,Q});return s2}X1.onclick=async()=>{x2.textContent="Loading full detail…";try{await J1(),x2.textContent=""}catch{x2.textContent="Still using the smaller room. Try again."}};let n2=["clear","rain","storm"];async function Z1(Q){let Y=n2.indexOf(Q);if(Y<0)return;let P=++m2;if(x2.textContent="",M.weather.value===Y)return;try{if(x2.textContent=M.detailed?"Loading light…":"Loading the full room and lighting…",await J1(),P!==m2)return;let j=await M.getLight(Q);if(P!==m2)return;M.applyLight(j),M.weather.value=Y,M.elapsed.value=M.stormLight.value=0,j2=Y===2?performance.now()+8200:1/0,l2=!1,N2.setWeather(Y);for(let w of document.querySelectorAll("[data-sky]"))w.setAttribute("aria-pressed",String(w.dataset.sky===Q));V2[0].value=[30,55,61][Y],V2[1].value=Y?0:100,V2[1].disabled=!!Y,V2[3].value=[-0.1,0.2,0.3][Y],x2.textContent="",o2()}catch(j){if(P===m2)x2.textContent="Couldn’t load this weather. Tap to retry.";console.warn(j)}}document.querySelectorAll("[data-sky]").forEach((Q)=>Q.onclick=()=>Z1(Q.dataset.sky)),s("reset").onclick=()=>{V2.forEach((Q,Y)=>{if(!M.weather.value||Y===2)Q.value=Q.defaultValue}),G1(0),Z1("clear")},Q3.addEventListener("change",()=>{M.stormLight.value=0,$()});function O1(Q,Y){let P=URL.createObjectURL(Q),j=document.createElement("a");j.href=P,j.download="Room-"+h2[C][0]+"."+Y,j.click(),setTimeout(()=>URL.revokeObjectURL(P),9000)}s("save").onclick=()=>{M.render(0,!1,q>0),E2.toBlob((Q)=>O1(Q,"png"))},s("hdr").onclick=()=>{if(q===0)M.render();O1(B3(M,q),"hdr")},window.onkeydown=(Q)=>{if(Q.ctrlKey||Q.altKey||Q.metaKey)return;let Y=Q.key.toLowerCase();if(Y==="m"&&!Q.repeat&&N2.available)return V3();if(M2.open||I==="remote")return;if(f2.inert){if($2&&!Q.repeat&&Y==="enter"&&(Q.target===_2||Q.target===E2))Q.preventDefault(),L1();return}if(Q.target instanceof HTMLInputElement&&Y.startsWith("arrow"))return;if((Q.target instanceof HTMLButtonElement||Q.target instanceof HTMLAnchorElement)&&(Y===" "||Y==="enter"))return;if(Y.startsWith("arrow")||Y===" ")Q.preventDefault();if(Q.repeat)return;if(Y==="escape"){if(o.state==="walk")r(null),D1();return}if(Y==="c"&&!o.busy)return M2.contact();if((Y==="b"||Y===" ")&&o.state==="laptop")return i2();if(o.busy||o.state==="laptop")return;if(Y==="f")return G2();if(Y===" ")return C2();if(Y==="enter"){if(Y2())F1(0,0);else L1();return}if(Y==="0")return U2(9);if(/^[1-9]$/.test(Y))return U2(Number(Y)-1);if(o.state==="walk"){if(Y==="tab"&&!Q.shiftKey&&(Y2()||Q.target===E2||Q.target===_2)&&(!I||I==="help")){if(Q.preventDefault(),r("help"),!I)s("help").focus();return}if(Y==="l")return r("settings");if(Y==="?")return r("help");if(Y==="h"){r(null),_2.classList.toggle("hide");return}}if(!I&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(Y))g.add(Y),A()},window.onkeyup=(Q)=>g.delete(Q.key.toLowerCase()),window.onblur=z;let $1=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,I2,2.17,3.51],[1.55,3.5,4.54,k2],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function z1(Q){let Y=(k1)=>Number(g.has(k1)),P=Y("d")-Y("a")+G[0],j=Y("s")-Y("w")+G[1],w=Y("e")-Y("q"),v=Y("arrowright")-Y("arrowleft"),t=Y("arrowdown")-Y("arrowup");if(v||t)u2(Q*v*732,Q*t*620);if(o.state!=="walk"||!(P||w||j))return;R=!1;let a=K.position,P2=K.rotation.y,B2=Math.cos(P2),v2=Math.sin(P2),X2=(g.has("shift")?2.22:1.16)*Q/Math.max(1,Math.hypot(P,j)),H2=K1(a.x+(P*B2+j*v2)*X2,0.204,I2-0.221),S3=K1(a.z+(j*B2-P*v2)*X2,0.19,k2-0.195),y0=a.x,h0=a.z,A3=(k1,D3)=>$1.some(([g0,u0,p0,c0])=>k1>g0&&k1<u0&&D3>p0&&D3<c0);if(!A3(H2,a.z))a.x=H2;if(!A3(a.x,S3))a.z=S3;a.y=K1(a.y+w*0.84*Q,0.73,1.93),N2.walk(Math.hypot(a.x-y0,a.z-h0),g.has("shift"),a.z<1.33&&a.x>1.94),U=!0}function r2(){let Q=K.aspect,[Y,P]=e1(C,Q);M.resize(D);let[j,w]=e1(C,K.aspect);o.resize(w-P,R?j-Y:0,Q),$()}window.onresize=r2;function j1(){z(),cancelAnimationFrame(k),k=L=0,clearTimeout(V)}document.addEventListener("visibilitychange",()=>document.hidden?j1():$()),E2.addEventListener("webglcontextlost",(Q)=>{Q.preventDefault(),m=!0,D1(),j1(),O3(!1),s("progressValue").textContent="",v0.textContent="Restoring the display…"}),E2.addEventListener("webglcontextrestored",()=>{m=!1,M.restore(),r2(),O3(!0)});let x1=B?1:navigator.deviceMemory<=2?1:navigator.deviceMemory<=4?1.35:1.8;function v1(Q){if(!q1||!H||i||Q>400||Q<=0||o.state==="laptop")return;if(n=Q>46?n+1:Math.max(0,n-1),l=Q<24?l+1:Math.max(0,l-3),n>=12&&D>0.62)D=Math.max(0.62,D*0.82),l=n=0,r2();else if(l>=60&&D<x1)D=Math.min(x1,D*1.18),l=n=0,r2()}function w1(Q){if(k=0,M2.reading){L=0;return}let Y=Q1&&M.weather.value>0&&!Q3.matches;if(Y){M.elapsed.value=Q*0.001;let v=Q-j2;if(M.stormLight.value=v>=0&&v<1300?Math.sin(Math.PI*Math.sqrt(v/1300))**2:0,v>=1650&&!l2)N2.thunder(),l2=!0;if(v>4100)j2=Q+14000+Math.random()*18000,l2=!1}let P=L?Q-L:16,j=Math.min(0.066,P*0.001);if(i){T2??=Q;let v=Q3.matches||o.busy?1:K1((Q-T2-440)/870,0,1);if(h.value!==v)h.value=v,U=!0;i=v<1}if(o.busy)o.tick(Q),U=!0;else if(!f2.inert&&!M2.open&&!I)z1(j);let w=U&&u.update(Q);if(U){if(Q1)Y1();if(v1(Q-H),!g2)M.reflect(!1);M.render(),p2(),H=Q,q=0,window.converged=!1,S=g2,U=!1}else if(!S&&Q-H>=185){let v=M.reflect();if(S=!0,v)M.render()}else if(S&&q<E&&Q-H>=205){if(!q)M.seedHistory();else M.render(q,!0);q++}else if(Y&&o.state==="walk"&&!M2.open&&window.converged)M.presentRain();if(w)U=!0;if(window.converged=!i&&S&&q===E,i||o.busy||g.size||G[0]||G[1]||U)L=Q,A();else if(L=0,!window.converged){let v=(S?205:185)-(performance.now()-H);if(v>1)V=setTimeout(A,v);else A()}else if(Y&&o.state==="walk"&&!M2.open)V=setTimeout(A,B?120:q1?45:25)}if(U2(K1(parseInt(R2.get("view"))||0,0,h2.length-1)),o2(),!g2)M.reflect(!1);if(M.render(),p2(),U=!1,H=performance.now(),O3(!0),Q1)R3();if(o.preview(M2.current),_2.classList.toggle("locked",Y2()),Y2())Q2();if(z0)_2.classList.add("clean");if(window.ready=window.completeFrame=!0,N){if(X1.hidden=!J.saveData,!J.saveData)setTimeout(()=>J1().catch(()=>{}),200)}if(R2.has("weather"))Z1(R2.get("weather"))}export{J6 as start};
