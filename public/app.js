import{$ as A2,A as g3,B as C1,C as a2,D as q0,E as r2,F as u3,G as S0,H as H0,I as l1,J as p3,K as c3,L as I3,M as q3,N as D2,O as j3,P as J0,Q as D0,R as r1,S as e1,W as E1,a as _0,aa as d1,b as s1,ba as t1,c as N0,ca as W1,d as f3,da as x3,e as y3,ea as B1,f as W3,fa as Q0,g as f1,ga as w3,h as y1,ha as B0,i as E0,ia as i1,j as n1,ja as O2,k as h1,ka as G1,l as g1,la as f2,m as $3,ma as A0,n as z3,na as P1,o as W0,oa as H3,p as Y0,pa as Y2,q as h3,r as m1,ra as T1,s as b2,t as P0,u as m,v as H1,w as S2,x as t2,y as q1,z as a1}from"./three.js?v=p3ja4nr3";var F2=384,d2=128,N1=F2+2*d2,h2=[0.27,0.73].flatMap((T)=>[0.17,0.5,0.84].map((J)=>[+(O2*T).toFixed(3),1.22,+(f2*J).toFixed(3)])),B2=[0.03,0.09,0.2,0.38,0.62];function _3(T,J=1){let N=new j3(T,F2*h2.length/J,N1/J,z3,$3);return N.internalFormat="RGB9_E5",N.minFilter=N.magFilter=f1,N.generateMipmaps=!1,N.needsUpdate=!0,N}var l0=(T,J)=>{let N=new Uint32Array(J);for(let M=0;M<J;M++){let K=Math.max(0,T[M*4]),Q=Math.max(0,T[M*4+1]),Z=Math.max(0,T[M*4+2]),_=Math.max(K,Q,Z,0.000001),E=Math.max(-16,Math.floor(Math.log2(_)))+16,H=2**(E-24);if(Math.round(_/H)>511)E++,H*=2;N[M]=(E<<27|Math.round(Z/H)<<18|Math.round(Q/H)<<9|Math.round(K/H))>>>0}return N};async function v3(T,J,N,M){let K=new S2(F2*h2.length,N1,{type:h1,depthBuffer:!1}),Q=new D2(new E1(2,2),new A2({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new b2},tile:{value:1},size:{value:N}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));Q.frustumCulled=!1;let Z=new W1(-1,1,1,-1,0,2),_=Q.material.uniforms,E=K.width*N1,H=new w3(N,{type:g1,generateMipmaps:!0,minFilter:y1}),W;M(null);for(let B=0;B<2;B++){for(let[S,U]of h2.entries()){console.info("Pass",B+1,"probe",S+1);let C=new x3(0.05,32,H);C.position.set(...U),C.update(T,J),_.src.value=H.texture;for(let[G,F]of B2.entries()){let I=G?d2:F2,R=S*F2+(G?(G-1)%2*d2:0),A=G?F2+Math.floor((G-1)/2)*d2:0;_.alpha.value=F,_.tile.value=I,_.origin.value.set(R,A),K.viewport.set(R,A,I,I),K.scissor.set(R,A,I,I),K.scissorTest=!0;let x=T.autoClear;T.autoClear=!1,T.setRenderTarget(K),T.render(Q,Z),T.setRenderTarget(null),T.autoClear=x}}let q=new Float32Array(E*4);T.readRenderTargetPixels(K,0,0,K.width,N1,q),W=l0(q,E),M(_3(W))}return W}function p1(T,J){let N=new Int32Array(J).fill(-1),M=new Int32Array(J).fill(-1);for(let K=0;K<T.length;K+=3)for(let Q=0;Q<3;Q++){let Z=T[K+Q],_=T[K+(Q+1)%3],E=T[K+(Q+2)%3],H=Math.min(_,E),W=Math.max(_,E);if(W<Z){if(M[Z]<0||H>N[Z]||H===N[Z]&&W>M[Z])N[Z]=H,M[Z]=W}else if(H<Z&&M[Z]<0)N[Z]=Math.max(N[Z],H)}for(let K=0;K<J;K++){if(N[K]<0)N[K]=K-1;if(M[K]<0)M[K]=N[K]}return{a:N,b:M}}var k3=(T,J,N)=>{let M=T[J]|T[N+J]<<8;return M>>>1^-(M&1)};function d0(T,{a:J,b:N}){let M=T.length/2,K=new Int32Array(M);for(let Q=0;Q<M;Q++)K[Q]=(Q?K[J[Q]]+K[N[Q]]>>1:0)+k3(T,Q,M);return K}function c1(T,J,N,{steps:M,turns:K}){let Q=new Uint16Array(12*J);for(let E=0;E<12;E+=4){let[H,W,B,q]=[0,0,0,0].map(()=>d0(T(2*J),N));for(let S=0,U=E;S<J;S++,U+=12)Q[U]=Math.min(65535,(W[S]+H[S])*257/M+0.5),Q[U+1]=Math.min(65535,H[S]*257/M+0.5),Q[U+2]=Math.min(65535,(B[S]+H[S])*257/M+0.5),Q[U+3]=Math.min(65535,q[S]*257/K+0.5)}return Q}var i0=0.002;function o0(T,J,N){let M=J%N?T[J-1]:0,K=J>=N?T[J-N]:0,Q=J%N&&J>=N?T[J-N-1]:0;return Q>=Math.max(M,K)?Math.min(M,K):Q<=Math.min(M,K)?Math.max(M,K):M+K-Q}function b3(T,J,N,M){let[K,Q,Z]=[0,0,0].map(()=>{let W=T(2*J),B=new Int32Array(J);for(let q=0;q<J;q++)B[q]=o0(B,q,N)+k3(W,q,J);return B}),_=-16*M,E=Float32Array.from({length:32*M},(W,B)=>Math.max(0,2**((B+_)/M)-i0)),H=new Uint32Array(J);for(let W=0;W<J;W++){let B=E[K[W]-_],q=E[K[W]+Q[W]-_],S=E[K[W]+Z[W]-_],U=Math.max(q,B,S,0.000001),C=Math.max(-16,Math.floor(Math.log2(U)))+16,G=2**(24-C);if(Math.round(U*G)>511)C++,G*=0.5;H[W]=(C<<27|Math.round(S*G)<<18|Math.round(B*G)<<9|Math.round(q*G))>>>0}return H}async function m3(T){let J=await fetch(T);if(!J.ok)throw Error("Could not load "+T+" ("+J.status+")");return J}function s0(){return new Promise((T,J)=>{let N=new URL("./model-worker.js",import.meta.url);N.search=new URL(import.meta.url).search;let M=new Worker(N,{type:"module"});M.onmessage=(K)=>{M.terminate(),T(K.data)},M.onerror=(K)=>{M.terminate(),J(Error(K.message||"Could not build the room"))}})}function l3(){let T=navigator.connection,J=performance.getEntriesByType("resource").filter((Q)=>Q.transferSize>0&&Q.encodedBodySize>30000&&Q.responseEnd>Q.responseStart&&/\/(three\.js|poster[^/]*|doorway-[^/]*)($|\?)/.test(Q.name)),N=J.reduce((Q,Z)=>Q+Z.encodedBodySize,0),M=J.reduce((Q,Z)=>Q+Z.responseEnd-Z.responseStart,0),K=M?N*0.008/M:T?.downlink;return{mbps:K,saveData:!!T?.saveData,slow:!!T?.saveData||K<8||!M&&/2g|3g/.test(T?.effectiveType)}}async function d3(T,J){let N=await m3(T),M=Number(N.headers.get("content-length")),K=N.body,Q=0;if(M&&J)K=K.pipeThrough(new TransformStream({transform(_,E){Q+=_.byteLength,J(Math.min(1,Q/M)),E.enqueue(_)}}));let Z=await new Response(K.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return J?.(1),Z}async function n0(T,J,N){let M=await d3(T,N),K=new Uint8Array(M),Q=0;function Z(S){let U=K.subarray(Q,Q+S);if(U.length!==S)throw Error("Incomplete room data");return Q+=S,U}function _(S,U){let C=Z(S*U),G=new Uint8Array(C.length);for(let F=0,I=0;F<U;F++){let R=0;for(let A=F;A<C.length;A+=U)R=G[A]=R+C[I++]&255}return G}function E(S,U){let C=U<65536?new Uint16Array(S):new Uint32Array(S),G=0;for(let F=0;F<S;F++){let I=0,R=0,A;do A=K[Q++],I|=(A&127)<<R,R+=7;while(A>127);if(G+=I>>>1^-(I&1),G<0||G>=U)throw Error("Bad mesh index");C[F]=G}return C}let H=new DataView(M).getUint32(0,!0);Q=4;let W=JSON.parse(new TextDecoder().decode(Z(H)));if(W.version!==4)throw Error("Room version mismatch. Reload the page.");let B={};for(let[S,U]of Object.entries(W.images||{}))B[S]=new Blob([Z(U)],{type:"image/webp"});let q=W.atlas?b3(Z,W.atlas,F2*h2.length/(J?2:1),W.reflectionSteps):null;return{info:W,images:B,atlas:q,take:Z,indices:E,channels:_,check:()=>{if(Q!==M.byteLength)throw Error("Room data size mismatch")}}}async function N3(T,J,N=!1){let[M,K]=await Promise.all([T?null:s0(),n0(N?"./entry.dat":T?"./mobile/room.dat":"./room.dat",T,J)]),{info:Q,atlas:Z,indices:_,channels:E,take:H}=K;if(M&&(M.count!==Q.count||M.meshes.length!==Q.models.length))throw Error("Lighting does not match the room. Refresh to load the new version.");let W=Q.models.map((B,q)=>{let S,U,C,G,F,I,R=B.v;if(T){G=_(B.indices,R);let L=new Uint16Array(E(R,6).buffer);S=Float32Array.from(L,(D)=>D*0.0001-0.5),U=new Int8Array(H(3*R).slice().buffer),C=B.mapped?new Uint16Array(E(R,4).buffer):new Uint16Array(2*R),I=c1(H,R,p1(G,R),B),F=i1(S,G,B.moving||B.skip)}else{let L=M.meshes[q];if(L.name!==B.name||L.position.length!==3*R)throw Error("Stale geometry data for "+B.name);S=L.position,U=L.normal,C=L.uv,G=L.indices,F=L.ranges,I=c1(H,R,p1(G,R),B)}let A=new l1;A.setAttribute("position",new r2(S,3)),A.setAttribute("normal",new r2(U,3,T)),A.setAttribute("uv",T?new u3(C,2):new r2(C,2)),A.setIndex(new r2(G,1));let x=new p3(I,12);["skyDirect","skyBounce","sunBounce"].forEach((L,D)=>A.setAttribute(L,new c3(x,4,4*D,!0)));let O=_(B.proxy,R);return{g:A,m:{...B,color:new g3(...B.color)},ranges:F,proxy:O}});return K.check(),{models:W,images:K.images,atlas:Z&&_3(Z,T?2:1)}}async function E3(T,J,N,M){let K=M?Object.keys(M):await(await m3("./textures.json")).json(),Q={},Z=0,_=new d1,E=Math.min(J?2:8,T.capabilities.getMaxAnisotropy());return await Promise.all(K.map(async(H)=>{let W=M?URL.createObjectURL(M[H]):J?"./mobile/"+H+".webp":"./t/"+H+".jpg",B;try{B=Q[H]=await _.loadAsync(W)}finally{if(M)URL.revokeObjectURL(W)}let q=H.startsWith("hills")||H==="ground";if(B.colorSpace=q?h3:m1,B.wrapS=B.wrapT=q?y3:f3,q)B.generateMipmaps=!1,B.minFilter=f1;B.anisotropy=E,N?.(++Z/K.length)})),Q}async function i3(T,J,N){let M=new Uint8Array(await d3((J?"./mobile/":"./")+T+".dat")),K=5;if(M[0]!==4||new DataView(M.buffer).getUint32(1,!0)!==N.reduce((_,{m:E})=>_+E.v,0))throw Error("Weather version mismatch");let Q=(_)=>M.subarray(K,K+=_),Z=N.map(({g:_,m:E})=>c1(Q,E.v,p1(_.index.array,E.v),E));if(K!==M.length)throw Error("Weather data size mismatch");return Z}var o3=`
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
}`;var Z2=(T)=>T.toFixed(4),s3=`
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
}`,n3=`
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
 float s=l==0?${Z2(F2)}:${Z2(d2)};
 vec2 at=vec2(float(probe)*${Z2(F2)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${Z2(d2)},${Z2(F2)}+float((l-1)/2)*${Z2(d2)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${Z2(F2*h2.length)},${Z2(N1)}),0.).rgb;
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
`,r3=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,t3=`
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
}`,a3=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,e3=`
void main(){gl_FragColor=vec4(1.);}`,o1=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,T0=`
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
}`,M0=`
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
}`,K0=`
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
}`;function X0(T,J,N,M,K,Q){let Z=Math.min(Q?1024:4096,T.capabilities.maxTextureSize),_=new W1,E=new m(O2/2,G1/2,f2/2);_.position.copy(E).addScaledVector(K,14),_.lookAt(E),_.updateMatrixWorld();let H=new a2(new m(-0.2,-0.2,-0.2),new m(O2+0.35,G1+0.2,f2+0.2)).applyMatrix4(_.matrixWorldInverse),{min:W,max:B}=H;Object.assign(_,{left:W.x,right:B.x,bottom:W.y,top:B.y,near:-B.z-0.1,far:-W.z+0.1}),_.updateProjectionMatrix();let q=new t2().makeTranslation(0.5,0.5,0.5).multiply(new t2().makeScale(0.5,0.5,0.5)).multiply(_.projectionMatrix).multiply(_.matrixWorldInverse),S=new H1(1/Z,Math.max(B.x-W.x,B.y-W.y),_.far-_.near,0.006),U=(p,f)=>new S2(p,f,{depthTexture:new r1(p,f,Q?n1:h1),minFilter:W3,magFilter:W3,format:Y0}),C=U(Z,Z),G=new A2({vertexShader:a3,fragmentShader:e3,side:s1,colorWrite:!1}),F=new C1;F.overrideMaterial=G;let I=new a2,R=new m;for(let p of M){if(p.parent!==J)continue;let f=new D2(p.geometry,G);f.matrix=p.matrix,f.matrixAutoUpdate=!1,F.add(f);let a=p.geometry.attributes.position;for(let T2=0;T2<a.count;T2++){R.fromBufferAttribute(a,T2);let V=Math.hypot(R.x-Y2.x,R.z-Y2.z);I.expandByPoint(R.set(Y2.x-V,R.y,Y2.z-V)),I.expandByPoint(R.set(Y2.x+V,R.y,Y2.z+V))}}let A=[N,...J.children.filter((p)=>p.name==="Eyeglass lens"||M.includes(p))];I.applyMatrix4(q);let x=(p)=>Math.min(Z,Math.max(0,Math.round(p*Z))),O=new Q0(new b2(x(I.min.x),x(I.min.y)),new b2(x(I.max.x),x(I.max.y))),L=O.getSize(new b2),D=U(L.x,L.y),n;function l(p){A.forEach((f)=>f.visible=!1),J.overrideMaterial=G,T.setRenderTarget(C),T.render(J,_),T.setRenderTarget(null),J.overrideMaterial=null,A.forEach((f)=>f.visible=!0),T.initRenderTarget(D),T.copyTextureToTexture(C.depthTexture,D.depthTexture,O),n=void 0,c(p)}function c(p){if(n===p)return;if(n!==void 0)T.copyTextureToTexture(D.depthTexture,C.depthTexture,null,O.min);n=p,F.updateMatrixWorld(!0);let f=T.autoClear;T.autoClear=!1,T.setRenderTarget(C),T.render(F,_),T.setRenderTarget(null),T.autoClear=f}return l(0),{dispose(){C.dispose(),D.dispose(),G.dispose()},map:C.depthTexture,matrix:q,info:S,update:c,restore:l}}function V1(T){let{position:J,uv:N}=T.attributes,M=[[0,1],[1,1],[1,0],[0,0]].map(([W,B])=>{for(let q=0;q<J.count;q++)if(N.getX(q)===W&&N.getY(q)===B)return new m().fromBufferAttribute(J,q);throw Error("Missing corner on display")}),K=M[1].clone().sub(M[0]),Q=M[0].clone().sub(M[3]),Z=K.length(),_=Q.length();K.normalize(),Q.normalize();let E=K.clone().cross(Q),H=M[2].clone().lerp(M[0],0.5);return{width:Z,height:_,right:K,up:Q,normal:E,center:H,corners:M}}function Z0(T,J,N){let{width:M,height:K,center:Q,normal:Z,right:_,up:E,corners:H}=V1(T.geometry),W=new t1,B=new S2(J?192:512,J?108:288,{type:N,generateMipmaps:!0,minFilter:y1,depthBuffer:!0}),q=new J0,S=new t2,U=new m,C=W.position,G=new m,F=new m,I=T.material.uniforms,R=-1,A=!1,x=0;function O(){I.reflected.value=null,I.mirror.value=0,R=-1}function L(D,n,l,c,p){if(R===c&&F.equals(l.position)&&(A||!p))return!1;U.subVectors(l.position,Q);let f=U.dot(Z);if(f<0.035)return!1;if(l.updateMatrixWorld(),q.setFromProjectionMatrix(S.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse)),q.planes.some((w)=>H.every((z)=>w.distanceToPoint(z)<0)))return!1;let a=U.dot(_),T2=U.dot(E);C.copy(l.position).addScaledVector(Z,-2*f),W.up.copy(E),W.lookAt(G.copy(C).add(Z)),W.projectionMatrix.makePerspective(a-M/2,a+M/2,K/2-T2,-K/2-T2,f,f+10),W.projectionMatrixInverse.copy(W.projectionMatrix).invert();let V=D.getRenderTarget();T.visible=!1;try{D.setRenderTarget(B),D.render(n,W)}finally{T.visible=!0,D.setRenderTarget(V)}return F.copy(l.position),R=c,A=p,x++,I.reflected.value=B.texture,I.mirror.value=1,!0}return{dispose(){O(),B.dispose()},clear:O,capture:L,get captures(){return x}}}function r0(T){if(T.texture==="print")return 20;if(T.name.startsWith("Oak plank"))return 9;if(T.name==="Woven back")return 7;if(T.name==="Eyeglass lens")return 17;if(T.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(T.texture)&&T.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[T.name]||0}var h=(T)=>({value:T});function t0(T){return T.intersectsBox(this.geometry.boundingBox)}async function U0(T,{mobile:J=!1,onProgress:N,entry:M=!1}={}){let K=new B0({canvas:T,powerPreference:J?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),Q=new t1(68,1,0.021,32),Z=new C1,_=new C1,E=[],H=[],W=K.extensions.has("EXT_color_buffer_float")||K.extensions.has("EXT_color_buffer_half_float"),B={type:W?g1:E0,format:W0,depthBuffer:!1},q=0,S=0,U=()=>N?.(Math.round(42*q+38*S));async function C(Y){return Promise.all([N3(J,Y?(P)=>{q=P,U()}:void 0),E3(K,J,Y?(P)=>{S=P,U()}:void 0)])}async function G(){let Y=await N3(!0,(P)=>N?.(Math.round(72*P)),!0);return[Y,await E3(K,!0,null,Y.images)]}let[{models:F,atlas:I},R]=M?await G():await C(!0);N?.(85);let A=h(new m(1,1,1)),x=h(0),O=h(M?0:1),L=h(I),D=h(0),n=h(new m(...H3.dir)),l=h(new m(...H3.color)),c=h(null),p=h(new t2),f=h(new H1),a=h(0.36),T2=h(new m(O2,G1,f2)),V=h(P1.map((Y)=>new H1(Y.z,Y.width/2,(Y.top+Y.bottom)/2,(Y.top-Y.bottom)/2))),w=J?{MOBILE:1}:{},z={},v=h(1),y=h(0),g=h(0),r=0,t=0;K.setOpaqueSort((Y,P)=>Y.renderOrder-P.renderOrder||Y.z-P.z||Y.material.id-P.material.id);function u(Y,P,$,{first:k,count:j,lo:i,hi:E2},K2,q2,k2){let X2=new l1;X2.attributes=P.attributes,X2.setIndex($),X2.setDrawRange(k,j),X2.boundingBox=new a2(new m(...i),new m(...E2)),X2.boundingSphere=X2.boundingBox.getBoundingSphere(new H0);let U2=new D2(X2,K2);if(U2.matrixAutoUpdate=!1,U2.name=q2.name,U2.renderOrder=k2,q2.moving)H.push(U2);else U2.intersectsFrustum=t0;return Y.add(U2),U2}let e=[];function V2(){for(let[Y,{g:P,m:$,ranges:k,proxy:j}]of F.entries()){let i=r0($),E2=i===7||i===10||i===17,K2=e[Y]??=new A2({defines:w,vertexShader:s3,fragmentShader:n3,side:s1,transparent:E2,depthWrite:!E2,uniforms:{weather:y,stormLight:g,finishType:h(i),reflected:h(null),mirror:h(0),power:v,lighting:A,mode:x,probe:O,reflections:L,sunDir:n,sunColor:l,shadowMap:c,shadowMatrix:p,shadowInfo:f,jitter:D,bounds:T2,sashes:V,albedo:h($.color),paper:h(R.emulsion),surface:h(R[$.texture]||R.emulsion),hasTexture:h($.texture?1:0),params:h(new H1($.rough,$.metal,$.bump,$.emit||0))}}),q2=$.name==="Crease"?3:i===11||$.name==="Ceiling"?2:i===9?1:0;for(let k2 of k){let X2=u(Z,P,P.index,k2,K2,$,q2);if(i===5||i===6)E.push(Z0(X2,J,B.type));if(i===5)z.tv=X2;if(i===6)z.monitor=X2;if(i===15)z.laptop=X2}if(j.length&&i!==5&&i!==6){let k2=new r2(j,1),X2=i1(P.attributes.position.array,j,$.moving||$.skip,J?6500:3000);for(let U2 of X2)u(_,P,k2,U2,K2,$,q2)}}}V2();let b=new D2(new e1(1,1,1),new A2({vertexShader:r3,fragmentShader:t3,side:_0,depthWrite:!1,uniforms:{weather:y,stormLight:g,lighting:A,bounds:T2,sashes:V,sunDir:n,outdoorGain:a,hills:h(R.hills),hillsDepth:h(R.hillsdepth),ground:h(R.ground)}}));b.frustumCulled=!1,b.renderOrder=100,Z.add(b),_.add(b.clone());let d;function Q2(){d?.dispose(),d=X0(K,Z,b,H,n.value,J||M),c.value=d.map,p.value=d.matrix,f.value=d.info}Q2();let J2=new a1;Z.add(J2);async function j2(){if(!M)return;let[Y,P]=await C(!1);if(F.length!==Y.models.length||F.some(({m:k},j)=>k.name!==Y.models[j].m.name))throw Error("Room tiers do not match");for(let[k,j]of Object.entries(P)){let i=R[k];i.dispose(),i.image=j.image,i.anisotropy=j.anisotropy,i.needsUpdate=!0}Z.remove(J2);for(let k of[Z,_])for(let j of[...k.children]){if(j.geometry===b.geometry)continue;k.remove(j),j.geometry.dispose()}for(let k of E)k.dispose();E.length=H.length=0,F=Y.models,L.value=Y.atlas,O.value=1,M=!1,V2();let $=t;t=NaN,z1($),Q2(),Z.add(J2)}let p2,x2=new Map;async function I1(Y){if(M)throw Error("Waiting for the detailed room");if(p2??=F.map(({g:P})=>P.attributes.skyDirect.data.array.slice()),Y==="clear")return p2;if(!x2.has(Y)){let P=await i3(Y,J,F);x2.clear(),x2.set(Y,P)}return x2.get(Y)}function X1(Y){for(let[P,{g:$}]of F.entries()){let k=$.attributes.skyDirect.data;k.array.set(Y[P]),k.needsUpdate=!0}r++}let F1=new r1(1,1,n1),I2=new S2(1,1,{...B,depthBuffer:!0,depthTexture:F1,samples:J?0:2}),c2=new W1(-1,1,1,-1,0,2),G2=new D2(new E1(2,2));G2.frustumCulled=!1;let P2=Array.from({length:5},()=>new S2(1,1,B)),i2=h(10.4),O1=h(0.088),o2=h(new m),m2=new A2({vertexShader:o1,fragmentShader:T0,uniforms:{src:h(null),size:h(new b2)},depthTest:!1}),w2=new A2({defines:w,vertexShader:M0,fragmentShader:K0,uniforms:{depth:h(F1),pixels:h(new b2),tangent:h(new b2),src:h(I2.texture),exposure:i2,glow:O1,sunScreen:o2,...Object.fromEntries(P2.map((Y,P)=>["b"+(P+1),h(Y.texture)]))},depthTest:!1}),l2=new S2(1,1,{depthBuffer:!1}),v2=h(0),J1=new A2({vertexShader:o1,fragmentShader:o3,depthTest:!1,uniforms:{weather:y,stormLight:g,elapsed:v2,sashes:V,wall:h(O2),eye:h(Q.matrixWorld),picture:h(l2.texture),tangent:w2.uniforms.tangent,pixels:w2.uniforms.pixels,depth:h(F1)}});function Z1(){G2.material=J1,K.setRenderTarget(null),K.render(G2,c2)}let s2=new S2(1,1,B),_1=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],R1=new A2({vertexShader:o1,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:h(I2.texture),weight:h(1)},depthTest:!1,transparent:!0,blending:N0});function z1(Y){if(Y===t)return;t=Y,r++;let P=Math.cos(Y),$=Math.sin(Y);for(let k of H)k.matrix.makeRotationY(Y),k.matrix.setPosition(Y2.x*(1-P)-Y2.z*$,0,Y2.z*(1-P)+Y2.x*$),k.matrixWorldNeedsUpdate=!0}let j1=new m;function n2(){for(let Y of E)Y.clear()}function x1(Y=!0){if(d.update(t),x.value!==0)return!1;if(!A.value.equals(j1))j1.copy(A.value),r++;D.value=0;let P=Y&&!J,$=!1;for(let k of E)if(k.capture(K,P?Z:_,Q,r,P))$=!0;return $}let w1=(Y)=>v3(K,Z,Y,(P)=>{L.value=P,O.value=P?1:0;for(let $ of E)$.clear()});function v1(Y=1){let P=innerWidth*innerHeight,$=J?Math.min(devicePixelRatio,1.18*Y,Math.sqrt(425000/P)*Y):Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/P))*Y,k=Math.max(1,Math.round(innerWidth*$)),j=Math.max(1,Math.round(innerHeight*$));K.setSize(k,j,!1),I2.setSize(k,j),s2.setSize(k,j),P2.forEach((i,E2)=>i.setSize(Math.max(1,k>>E2+1),Math.max(1,j>>E2+1))),Q.aspect=innerWidth/innerHeight,Q.updateProjectionMatrix(),w2.uniforms.pixels.value.set(1/k,1/j)}function k1(Y){R1.uniforms.weight.value=1/(Y+1),G2.material=R1,K.setRenderTarget(s2),K.autoClear=!1,K.render(G2,c2),K.autoClear=!0}function X(Y=0,P=!1,$=!1,k=!1){if(d.update(t),Y>0){let[q2,k2]=_1[Y],X2=innerWidth,U2=innerHeight;Q.setViewOffset(X2,U2,q2*X2/I2.width,k2*U2/I2.height,X2,U2)}if(D.value=Y,!$)K.setRenderTarget(I2),K.render(Z,Q);let j=$?s2:I2;if(Y>0)Q.clearViewOffset();if(P)k1(Y),j=s2;if(k)return;w2.uniforms.src.value=j.texture,G2.material=m2;for(let q2 of P2)m2.uniforms.src.value=j.texture,m2.uniforms.size.value.set(1.42/j.width,1.42/j.height),K.setRenderTarget(q2),K.render(G2,c2),j=q2;let i=Math.tan(Q.fov*Math.PI/360);w2.uniforms.tangent.value.set(i*Q.aspect,i),Q.updateMatrixWorld();let E2=n.value.clone().multiplyScalar(30).add(Q.position).applyMatrix4(Q.matrixWorldInverse),K2=-E2.z;if(E2.applyMatrix4(Q.projectionMatrix),o2.value.set(E2.x*0.5+0.5,E2.y*0.5+0.5,K2>0&&Math.max(Math.abs(E2.x),Math.abs(E2.y))<1&&x.value===0?A.value.y:0),G2.material=w2,y.value)l2.setSize(I2.width,I2.height);if(K.setRenderTarget(y.value?l2:null),K.render(G2,c2),y.value)Z1()}return v1(),N?.(94),{dynamic:J2,mobile:J,weather:y,stormLight:g,elapsed:v2,presentRain:Z1,refine:j2,getLight:I1,applyLight:X1,get detailed(){return!M},floating:W,panels:E,screens:z,setChair:z1,get chairAngle(){return t},outdoorGain:a,camera:Q,target:I2,history:s2,renderer:K,render:X,resize:v1,bake:w1,reflect:x1,resetReflections:n2,lighting:A.value,probe:O,mode:x,exposure:i2,glow:O1,scene:Z,refreshReflections(){r++},restore(){n2(),d.restore(t)},seedHistory(){k1(0),K.setRenderTarget(null)}}}function B3({target:T,renderer:J,history:N,exposure:M},K){if(K)T=N;let{width:Q,height:Z}=T,_=new Uint16Array(Q*Z*4);J.readRenderTargetPixels(T,0,0,Q,Z,_);let E=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+Z+" +X "+Q+`
`,H=4+4*(Q+Math.ceil(Q/128)),W=new Uint8Array(H*Z),B=new Uint8Array(4*Q),q=0,S=(U)=>q0.fromHalfFloat(U)*M.value;for(let U=Z-1;U>=0;U--){for(let C=0;C<Q;C++){let G=(U*Q+C)*4,F=S(_[G]),I=S(_[G+1]),R=S(_[G+2]),A=Math.max(F,I,R),x=A<0.0000000000000000000000001?-128:Math.floor(Math.log2(A))+1,O=A<0.0000000000000000000000001?0:256*2**-x;B[C]=F*O,B[C+Q]=I*O,B[C+2*Q]=R*O,B[C+3*Q]=x+128}W[q++]=2,W[q++]=2,W[q++]=Q>>8,W[q++]=Q&255;for(let C=0;C<4;C++)for(let G=0;G<Q;G+=128){let F=Math.min(128,Q-G);W[q++]=F,W.set(B.subarray(C*Q+G,C*Q+G+F),q),q+=F}}return new Blob([E,W],{type:"image/vnd.radiance"})}var g2=[["Doorway",0.54,1.5,4.72,-0.545,0,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],a0=g2.length-1;function T3(T,J){let[,,,,N,,M,K]=g2[T];if(T===a0)return[N,Math.max(M,2*Math.atan(0.51/J)*180/Math.PI)];let Q=Math.min(1,Math.max(0,(1-J)/0.5)),[Z,_]=K||[N,M+12];return[N+(Z-N)*Q,M+(_-M)*Q]}var M3="williamjhanlon@icloud.com";var L2=(T)=>document.getElementById(T);function U3(T,J){let N=document.createElement("iframe");return N.title="Will’s portfolio",N.src="./laptop/index.html"+(J?"?project="+J:""),N.onload=()=>{if(N.isConnected&&!T.inert&&T.getClientRects().length&&!L2("postcard").open)N.focus({preventScroll:!0})},T.append(N),N}function I0({sound:T,release:J,restore:N,update:M,preference:K}){let Q=L2("phone"),Z=L2("postcard"),_=0,E,H=L2("email"),W=L2("copy"),B=L2("copyStatus");H.textContent=M3,L2("write").href="mailto:"+M3+"?subject="+encodeURIComponent("Junior opportunity for Will");function q(){clearTimeout(E),W.querySelector("span").textContent="Copy",W.querySelector("use").setAttribute("href","#icon-copy"),B.className="",B.textContent=""}function S(){let I=window.getSelection(),R=document.createRange();R.selectNodeContents(H),I.removeAllRanges(),I.addRange(R)}W.onclick=async()=>{q();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(M3);else{if(S(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}T.cue("copy"),W.querySelector("span").textContent="Copied",W.querySelector("use").setAttribute("href","#icon-check"),B.className="sr",B.textContent="Email copied",E=setTimeout(q,2400)}catch{S(),B.textContent="Address selected. Use Copy on your device."}};function U(){if(Z.open)return;J(),q(),Z.showModal(),Z.scrollTop=0,T.cue("paper")}function C(){if(Z.close(),!Q.open)N()}for(let I of document.querySelectorAll("[data-contact]"))I.onclick=(R)=>{R.preventDefault(),U()};L2("putDown").onclick=C,Z.onpointerdown=(I)=>{if(I.target!==Z)return;let R=Z.getBoundingClientRect();if(I.clientX<R.left||I.clientX>R.right||I.clientY<R.top||I.clientY>R.bottom)C()},Z.onclose=()=>{T.cue("paper"),q(),M()};function G(){if(Q.open)return;J(),Q.showModal(),U3(Q,_),T.cue("phone")}function F(){if(!Q.open||Q.classList.contains("departing"))return;let I=()=>{Q.classList.remove("departing"),Q.close(),N()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return I();Q.classList.add("departing");let R=Q.getAnimations().find((A)=>A.animationName==="lower");if(R)R.finished.then(I,I);else I()}return L2("putAway").onclick=F,Q.oncancel=(I)=>{I.preventDefault(),F()},Q.onclose=()=>{Q.querySelector("iframe")?.remove(),T.cue("key"),M()},window.addEventListener("message",(I)=>{if(I.origin!==location.origin)return;let R=Q.open?Q:L2("computer");if(R.hidden||I.source!==R.querySelector("iframe")?.contentWindow)return;if(Z.open)return;if(I.data==="leave-laptop")if(Q.open)F();else L2("stand").click();else if(I.data==="sound")K();else if(I.data==="contact")U();else if(I.data==="key")T.cue("key");else if(Number.isInteger(I.data?.project)&&I.data.project>=0&&I.data.project<=4)_=I.data.project,M(_)}),{contact:U,read:G,get open(){return Z.open||Q.open},get reading(){return Q.open},get current(){return _}}}var F0=(T,J,N)=>T+(J-T)*N,e0=(T)=>Math.atan2(Math.sin(T),Math.cos(T)),O0=(T)=>T*T*(3-2*T),T9=(T)=>T*T*T*(10+T*(6*T-15)),K3=(T)=>document.getElementById(T);function R0(T,{invalidate:J,unlock:N,resetInput:M,portfolio:K,sound:Q,portable:Z}){let{camera:_,screens:E}=T,H=V1(E.laptop.geometry),W=H.normal,B=H.center.clone().addScaledVector(W,0.375),q=Math.atan2(H.center.x-Y2.x,H.center.z-Y2.z)-Y2.angle,S=new m,U=new m,C=matchMedia("(prefers-reduced-motion: reduce)"),G=document.body,F=K3("computer"),I=K3("deskActions"),R=new B1,A=new m,x=new a2(new m(Y2.x-0.31,0.34,Y2.z-0.34),new m(Y2.x+0.31,1.3,Y2.z+0.34)),O="walk",L,D,n,l=E.laptop.material.uniforms.surface,c=l.value,p=0,f=0;async function a(b){if(!Number.isInteger(b)||b<0||b===f)return;f=b;let d=c;if(b){try{d=await new d1().loadAsync("./laptop/previews/"+b+".webp")}catch{if(f===b)f=p;return}if(b!==f){d.dispose();return}d.colorSpace=c.colorSpace,d.anisotropy=c.anisotropy,d.wrapS=c.wrapS,d.wrapT=c.wrapT}if(l.value!==c)l.value.dispose();if(p=b,l.value=d,T.refreshReflections(),O!=="laptop")J()}let T2=()=>({p:_.position.clone(),yaw:_.rotation.y,pitch:_.rotation.x,fov:_.fov,chair:T.chairAngle});function V(){if(Z())return 0.88;return Math.min(0.79,0.93*_.aspect*H.height/H.width,Math.max(0.48,1-118/innerHeight))}function w(){let b=V()*innerHeight;F.style.width=b*H.width/H.height+"px",F.style.height=b+"px"}function z(b){if(O=b,G.dataset.place=O,I.hidden=O!=="laptop",F.inert=O!=="laptop",F.hidden=O==="walk",O==="laptop")n.focus({preventScroll:!0});else if(O==="walk")n?.remove(),n=null,v(!1)}function v(b){let d=K3("expand");d.setAttribute("aria-pressed",String(b)),d.textContent=b?"Shrink":"Expand",F.classList.toggle("expanded",b)}K3("expand").onclick=()=>{let b=n?.contentDocument,d=b?.querySelector("a[data-page][aria-current]"),Q2=d&&b.getElementById(d.hash.slice(1));v(!F.classList.contains("expanded")),Q2?.scrollIntoView({behavior:"instant"}),n?.focus()};function y(b){if(b===0)_.position.copy(D.p),_.rotation.set(D.pitch,D.yaw,0,"YXZ"),_.fov=D.fov,T.setChair(D.chair);else{let d=T9(b),Q2=1-d;S.set(Y2.x-0.08,Math.max(D.p.y,1.46),Y2.z-0.14),_.position.copy(D.p).multiplyScalar(Q2*Q2).addScaledVector(S,2*d*Q2).addScaledVector(B,d*d);let J2=1-O0(Math.min(1,b/0.7));U.subVectors(D.p,H.center);let j2=e0(D.yaw-Math.atan2(U.x,U.z)),p2=D.pitch+Math.atan2(U.y,Math.hypot(U.x,U.z));U.subVectors(_.position,H.center),_.rotation.set(-Math.atan2(U.y,Math.hypot(U.x,U.z))+p2*J2,Math.atan2(U.x,U.z)+j2*J2,0,"YXZ");let x2=Math.atan(H.height/(0.75*V()))*360/Math.PI;_.fov=F0(D.fov,x2,O0(d)),T.setChair(F0(D.chair,q,d))}_.updateProjectionMatrix()}function g(b){M(),z("moving"),Q.cue("chair");let d=b?1160:920,Q2;L=(J2)=>{Q2??=J2;let j2=C.matches?1:Math.min(1,Math.max(0,(J2-Q2)/d));if(y(b?j2:1-j2),j2===1)L=null,z(b?"laptop":"walk")},J()}function r(){if(O!=="walk")return;D=T2(),N(),g(!0),w(),n=U3(F,K.current)}function t(){if(O!=="laptop")return;T.renderer.domElement.focus({preventScroll:!0}),g(!1)}function u(){L=null,D=null,T.setChair(0),z("walk")}function e(b,d){if(L||O==="laptop")return null;_.updateMatrixWorld(),R.setFromCamera({x:2*b/innerWidth-1,y:1-2*d/innerHeight},_);let Q2=W.dot(R.ray.direction);if(Q2<-0.001){let J2=A.copy(H.center).sub(_.position).dot(W)/Q2;if(J2>0&&J2<3){if(R.ray.at(J2,A).sub(H.center),Math.abs(A.dot(H.right))<H.width*0.59&&Math.abs(A.dot(H.up))<H.height*0.67)return"laptop"}}if(!R.ray.intersectBox(x,A))return null;return A.distanceTo(_.position)<3?"chair":null}function V2(b,d){let Q2=(J2)=>Math.min(112,Math.max(26,J2+b));if(O==="walk"){_.fov=Q2(_.fov),_.rotation.y+=d,_.updateProjectionMatrix();return}if(D)D.fov=Q2(D.fov),D.yaw+=d;if(O==="laptop")y(1);if(Z()||!matchMedia("(max-width:900px),(max-height:620px)").matches)v(!1);w()}return z("walk"),{get state(){return O},get busy(){return!!L},tick:(b)=>L?.(b),preview:a,sit:r,stand:t,cancel:u,hit:e,resize:V2}}var R2=(T,J)=>T+Math.random()*(J-T),M9=0.56;function G0(){let T=window.AudioContext||window.webkitAudioContext,J=!!T,N=!1,M,K,Q,Z,_,E,H,W,B=0,q,S=!1,U=0.29,C=1,G=-1,F=P1.map(()=>({pan:0,distance:3})),I=()=>M&&J&&!document.hidden;function R(V,w){if(!M.createStereoPanner)return V;let z=M.createStereoPanner();return z.pan.value=w,z.connect(V),z}function A(V,w,z,v,y,g,r,t=K){let u=M.createGain(),e=M.currentTime+y;if(u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(z,e+g),u.gain.exponentialRampToValueAtTime(0.00001,e+v),w.connect(u).connect(R(t,r)),V.buffer)V.start(e,R2(0,E.duration-v));else V.start(e);V.stop(e+v+0.01)}function x(V,w,z,v,y=0,g=0,r=0.004,t){let u=M.createOscillator(),e=M.currentTime+y;u.frequency.setValueAtTime(V,e),u.frequency.exponentialRampToValueAtTime(w,e+v*0.43),A(u,u,z,v,y,r,g,t)}function O(V,w,z,v,y=0,g=0,r=0.004){let t=M.createBufferSource(),u=M.createBiquadFilter();t.buffer=E,u.type="bandpass",u.frequency.value=V,u.Q.value=w,t.connect(u),A(t,u,z,v,y,r,g)}function L(V,w,z,v,y=_){let g=M.createBufferSource(),r=M.createBiquadFilter(),t=M.createGain(),u=M.createOscillator(),e=M.createGain();g.buffer=E,g.loop=!0,r.type="bandpass",r.Q.value=0.82,r.frequency.value=V,u.frequency.value=1/z,e.gain.value=w,u.connect(e).connect(r.frequency),u.start(),t.gain.value=v,g.connect(r).connect(t).connect(y),g.start(0,R2(0,E.duration))}function D(){if(clearTimeout(H),B||!I())return;H=setTimeout(()=>{if(!I())return;let{pan:V,distance:w}=F[Math.random()<0.5?0:1],z=R2(1600,2450),v=R2(0.011,0.019)/(w+1.3);if(x(z,z*R2(1.17,1.34),v,0.24,0,V,0.042,Q),x(z*1.28,z*0.94,v*0.82,0.26,R2(0.13,0.22),V,0.035,Q),Math.random()<0.55)x(z*1.13,z*1.43,v*0.7,0.19,0.34,V,0.025,Q);D()},R2(1e4,26000))}function n(){M=new T({latencyHint:"interactive"}),K=M.createGain(),K.gain.value=0;let V=M.createDynamicsCompressor();V.threshold.value=-10,V.knee.value=8,V.ratio.value=6,K.connect(V).connect(M.destination);for(let[z,v,y]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let g=M.createDelay(0.04),r=M.createGain();g.delayTime.value=z,r.gain.value=v,K.connect(g).connect(r).connect(R(V,y))}Q=M.createGain(),Q.connect(K),Z=R(Q,0),_=M.createGain(),_.gain.value=B?1:0.45,_.connect(Z),E=M.createBuffer(1,M.sampleRate*4,M.sampleRate);let w=E.getChannelData(0);for(let z=0;z<w.length;z++)w[z]=R2(-1,1);L(245,82,9.1,0.055),L(960,405,15.4,0.012),L(3410,380,7.2,0.0024),q=M.createGain(),q.connect(Z),q.gain.value=B*0.65,L(350,130,6.4,0.082,q),L(1550,360,11.1,0.05,q),L(4300,540,4.6,0.016,q)}function l(){if(clearTimeout(W),!N||!J||document.hidden)return;try{if(!M)n();if(M.state!=="running")M.resume().catch(()=>{});K.gain.setTargetAtTime(M9,M.currentTime,0.018),D()}catch{J=!1}}function c(){if(clearTimeout(H),clearTimeout(W),M&&M.state!=="closed")if(K.gain.setTargetAtTime(0,M.currentTime,0.009),document.hidden)M.suspend().catch(()=>{});else W=setTimeout(()=>M.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?c():l());function p(V){let{x:w,z}=V.position,v=V.rotation.y;for(let[t,u]of F.entries()){let e=O2-w,V2=P1[t].z-z;u.distance=Math.hypot(e,V2),u.pan=(e*Math.cos(v)-V2*Math.sin(v))/Math.max(0.3,u.distance)*0.72}if(!I())return;let[y,g]=F,r=Math.min(y.distance,g.distance);if(Z.pan)Z.pan.setTargetAtTime((y.pan*g.distance+g.pan*y.distance)/(y.distance+g.distance),M.currentTime,0.12);Q.gain.setTargetAtTime((S?0.27:1)*(0.56+1.6/(1+r)),M.currentTime,0.25)}function f(V,w,z){if(!I()||V<=0)return;if(U+=V,U<(w?0.7:0.54)||M.currentTime-G<0.17)return;U=0,G=M.currentTime,C*=-1;let v=C*0.18,y=R2(0.59,0.81)*(w?1.16:1)*(z?0.56:1),g=R2(0.96,1.04),r=z?0.17:1,t=R2(0.066,0.095)*(w?0.72:1);x(103*g,81,y*0.19,0.26,0,v,0.005),x(184*g,173*g,y*0.084,0.157,0.002,v,0.003),x(326*g,320*g,y*0.04*r,0.102,0.001,v,0.002),O(1210,1.3,0.14*y*r,0.042,0,v,0.001),x(131*g,99,y*0.084,0.164,t,v,0.006),O(640,1.1,0.085*y*r,0.052,t,v,0.002)}function a(V,w=0){if(!I())return;let z=R2(0.89,1.04);if(O(2300,0.64,0.18*z,0.048,0,w,0.001),V==="hat"||V==="crash"||V==="ride"){let v=V==="hat"?0.19:V==="ride"?1.45:2.1;for(let y of[5960,8450,11400])O(y,1.5,z*0.135,v,0,w,0.001);for(let y of[1422,2517,3360,4704,5863])x(y,y*0.998,z*0.021,v*0.8,0,w,0.001)}else{let v={snare:186,high:142,mid:117,low:91,kick:55}[V];if(x(v*1.5,v,z*0.25,0.49,0,w,0.001),x(v*2.2,v*1.61,z*0.14,0.34,0.002,w,0.001),V==="snare")O(3700,0.52,z*0.33,0.34,0.009,w,0.002)}}function T2(V){if(!I())return;switch(V){case"entry":{let w=B?1:0.55;O(980,1.6,0.21*w,0.1),x(271,152,0.14*w,0.12,0.035);for(let[z,v]of[392,587.33,783.99].entries())x(v,v,(0.115-z*0.019)*w,1.28,0.09+z*0.105,0.17,0.014),x(v*2.001,v*2,0.021*w,0.55,0.093+z*0.105,0.17,0.008);break}case"chair":O(389,0.83,0.25,0.54,0,-0.14,0.09),O(670,0.65,0.12,0.51,0.17,0.06,0.13),x(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":O(1670,0.55,0.105,0.29,0,0.12,0.07),O(3360,0.72,0.073,0.195,0.086,-0.11,0.02),O(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":O(460,0.6,0.27,0.32,0.02,0,0.076),x(433,660,0.064,0.21,0.075),x(880,880,0.039,0.29,0.14);break;case"copy":x(659,659,0.064,0.24),x(988,988,0.051,0.32,0.067);break;case"key":O(1770,1.3,0.14,0.075),x(481,310,0.067,0.062),x(265,178,0.062,0.08,0.053);break}}return{get enabled(){return J},available:!!T,start(){if(!N)N=!0,l(),T2("entry")},toggle(){if(J=!J,J)l(),T2("key");else c()},setReading(V){S=V},setWeather(V){if(B=V,!M)return;_.gain.setTargetAtTime(V?1:0.45,M.currentTime,0.32),q.gain.setTargetAtTime(V*0.65,M.currentTime,0.32),D()},thunder(){if(B!==2||!I())return;let V=R2(-0.45,0.45);O(99,1.7,0.56,3.5,0,V,0.12),O(171,1.15,0.27,2.1,0.14,V,0.09),O(68,1.2,0.72,3.4,0.61,-V,0.25)},listen:p,walk:f,drum:a,cue:T2}}var S1=new m;function C2(T,J,N,M,K,Q){let Z=2*Math.PI*K/4,_=Math.max(Q-2*K,0),E=Math.PI/4;S1.copy(J),S1[M]=0,S1.normalize();let H=0.5*Z/(Z+_),W=1-S1.angleTo(T)/E;if(Math.sign(S1[N])===1)return W*H;else return _/(Z+_)+H+H*(1-W)}class Y3 extends e1{constructor(T=1,J=1,N=1,M=2,K=0.1){let Q=M*2+1;K=Math.min(T/2,J/2,N/2,K);super(1,1,1,Q,Q,Q);if(this.type="RoundedBoxGeometry",this.parameters={width:T,height:J,depth:N,segments:M,radius:K},Q===1)return;let Z=this.toNonIndexed();this.index=null,this.attributes.position=Z.attributes.position,this.attributes.normal=Z.attributes.normal,this.attributes.uv=Z.attributes.uv;let _=new m,E=new m,H=new m(T,J,N).divideScalar(2).subScalar(K),W=this.attributes.position.array,B=this.attributes.normal.array,q=this.attributes.uv.array,S=W.length/6,U=new m,C=0.5/Q;for(let G=0,F=0;G<W.length;G+=3,F+=2)switch(_.fromArray(W,G),E.copy(_),E.x-=Math.sign(E.x)*C,E.y-=Math.sign(E.y)*C,E.z-=Math.sign(E.z)*C,E.normalize(),W[G+0]=H.x*Math.sign(_.x)+E.x*K,W[G+1]=H.y*Math.sign(_.y)+E.y*K,W[G+2]=H.z*Math.sign(_.z)+E.z*K,B[G+0]=E.x,B[G+1]=E.y,B[G+2]=E.z,Math.floor(G/S)){case 0:U.set(1,0,0),q[F+0]=C2(U,E,"z","y",K,N),q[F+1]=1-C2(U,E,"y","z",K,J);break;case 1:U.set(-1,0,0),q[F+0]=1-C2(U,E,"z","y",K,N),q[F+1]=1-C2(U,E,"y","z",K,J);break;case 2:U.set(0,1,0),q[F+0]=1-C2(U,E,"x","z",K,T),q[F+1]=C2(U,E,"z","x",K,N);break;case 3:U.set(0,-1,0),q[F+0]=1-C2(U,E,"x","z",K,T),q[F+1]=1-C2(U,E,"z","x",K,N);break;case 4:U.set(0,0,1),q[F+0]=1-C2(U,E,"x","y",K,T),q[F+1]=1-C2(U,E,"y","x",K,J);break;case 5:U.set(0,0,-1),q[F+0]=C2(U,E,"x","y",K,T),q[F+1]=1-C2(U,E,"y","x",K,J);break}}static fromJSON(T){return new Y3(T.width,T.height,T.depth,T.segments,T.radius)}}var U1=(T)=>document.getElementById(T),Q3=0.00074,D1=new m(0.34299999999999997,0.569+11*Q3,A0+1.093-0.143),C0=new P0().setFromEuler(new q1(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),K9=matchMedia("(prefers-reduced-motion: reduce)");function e2(T,J,N,M,K,Q,Z,_){let E=new Y3(J,N,M,4,K),H=E.attributes.normal,W=[];for(let q=0;q<H.count;q++){let S=0.57+0.43*H.getZ(q)+0.24*H.getY(q)-0.22*H.getX(q);W.push(S*0.34,S*0.34,S*0.34)}E.setAttribute("color",new S0(W,3));let B=new D2(E,new q3({vertexColors:!0,color:Q}));return B.position.set(0,Z,_),T.add(B),B}function V0(T,J,N,M,K,Q){let Z=document.createElement("canvas");Z.width=512,Z.height=Math.round(512*N/J);let _=Z.getContext("2d");_.scale(512/J,512/J),_.translate(J/2,N/2),Q(_);let E=new D0(Z);E.colorSpace=m1;let H=new D2(new E1(J,N),new q3({map:E,transparent:!0}));H.position.set(0,M,K),T.add(H)}function L0(T,J,N,M){let{camera:K,weather:Q}=T,Z=new a1;T.dynamic.add(Z);let _=U1("weatherTag"),E=U1("handset"),H=new B1,W=new m,B=e2(Z,72,166,20,10,8814448,0,-1);e2(Z,72,166,4,2,3157801,0,1),e2(Z,72,166,11,5.5,15590865,0,7),e2(Z,56,23,3,1.5,1649192,57,13),V0(Z,52,18,57,14.6,(O)=>{O.fillStyle="#afdfb9",O.font="bold 5px monospace",O.fillText("W E A T H E R",-23,2,33);for(let L=0;L<3;L++)O.fillRect(15+3*L,3-2*(L+1),2,2*(L+1))});for(let O=-2;O<=2;O++)e2(Z,2,6,1,0.5,6446676,-70,12.6).position.x=O*4;let q=Array.from(document.querySelectorAll("#weather button"),(O,L)=>{let D=24-L*33;e2(Z,58,30,4,2,4670524,D,13);let n=e2(Z,55,27,6,3,16777215,D,16);V0(n,50,21,0,3.1,(c)=>{if(c.fillStyle=c.strokeStyle="#102720",c.font="bold 7px sans-serif",c.fillText(O.textContent,-3,2.5),c.translate(-22,-8),c.scale(0.6666666666666666,0.6666666666666666),c.lineWidth=2,c.lineCap=c.lineJoin="round",c.stroke(new Path2D(O.querySelector("path").getAttribute("d"))),!L)c.beginPath(),c.arc(12,12,4,0,2*Math.PI),c.stroke()});let l=document.createElement("button");return l.setAttribute("aria-label",O.textContent),l.onclick=()=>M(O.dataset.sky),E.insertBefore(l,U1("returnRemote")),{key:n,button:l,y:D}}),S=U1("skyStatus");new MutationObserver(()=>U1("remoteStatus").textContent=S.textContent).observe(S,{childList:!0});let U=!1,C=0,G=0;_.onclick=U1("returnRemote").onclick=N,E.oncancel=(O)=>{O.preventDefault(),N()},E.onclick=(O)=>{if(O.target===E)N()};function F(O){if(U===O)return;if(U=O,G=performance.now(),O)E.showModal();else E.close();J()}function I(O){let L=K9.matches?1:Math.max(0,O-G)/440;G=O,C=U?Math.min(1,C+L):Math.max(0,C-L);let D=C*C*(3-2*C),n=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,l=0.14,c=2*l*Math.tan(K.fov*Math.PI/360)*n/innerHeight;W.set(0,0,-l).applyQuaternion(K.quaternion).add(K.position),Z.position.lerpVectors(D1,W,D),Z.position.y+=0.12*Math.sin(D*Math.PI),Z.quaternion.slerpQuaternions(C0,K.quaternion,D),Z.scale.setScalar(Q3+(c-Q3)*D),Z.updateMatrixWorld();for(let[p,{key:f,button:a,y:T2}]of q.entries()){let V=p===Q.value;if(f.material.color.set(V?16034883:14145995),f.position.z=V?15:16,a.setAttribute("aria-pressed",String(V)),a.disabled=D!==1,D===1){let w=n*l/(l-c*(f.position.z+3));Object.assign(a.style,{width:56*w+"px",height:30*w+"px",top:"calc(50% - "+T2*w+"px)"})}}return C!==Number(U)}function R(O){W.set(0,83,19).multiplyScalar(Q3).applyQuaternion(C0).add(D1).project(K);let L=(W.x+1)*innerWidth/2,D=(1-W.y)*innerHeight/2-14;if(_.hidden=U||C>0||K.position.y<0.86||K.position.x<D1.x||K.position.distanceTo(D1)>2.35||Math.abs(W.z)>1||L<12||L>innerWidth-12||D<120||D>innerHeight-74,_.hidden)return;_.style.left=Math.max(85,Math.min(innerWidth-85,L))+"px",_.style.top=D+"px",_.classList.toggle("targeted",O&&A(innerWidth/2,innerHeight/2))}function A(O,L){if(_.hidden||!_.getClientRects().length)return!1;let D=_.getBoundingClientRect();return O>=D.left&&O<=D.right&&L>=D.top&&L<=D.bottom}function x(O,L){if(C||K.position.y<D1.y)return!1;return H.setFromCamera({x:2*O/innerWidth-1,y:1-2*L/innerHeight},K),H.intersectObject(B,!1).length>0}return I(0),{set:F,update:I,positionTag:R,hit:x,hitLabel:A}}function Y9(){let T=new q1(0,T1.yaw,0),J=new m(...T1.origin),N={...T1.drums,...T1.cymbals,kick:[0.018,0.227,0.119,0.122,Math.PI/2,0]};return Object.entries(N).map(([M,[K,Q,Z,_,E,H]])=>{let W=M in T1.cymbals?new q1(E,0,H):new q1(E,H,0,"YXZ"),B=new m(0,1,0).applyEuler(W).applyEuler(T),q=new m(K,Q,Z).applyEuler(T).add(J);if(M in T1.drums)q.addScaledVector(B,0.0125);let S=new I3().setFromNormalAndCoplanarPoint(B,q);return{center:q,plane:S,name:M,r:_}})}function $0({camera:T,screens:J,scene:N}){let M=V1(J.tv.geometry),K=new I3().setFromNormalAndCoplanarPoint(M.normal,M.center),Q=document.getElementById("tvMail"),Z=0,_=0;new ResizeObserver(([G])=>{Z=G.target.offsetWidth,_=G.target.offsetHeight}).observe(Q);let E=Y9(),H=new B1,W=new m,B=[];H.far=2.6;let q=H.ray;function S(G,F){if(T.updateMatrixWorld(),H.setFromCamera({x:2*G/innerWidth-1,y:1-2*F/innerHeight},T),!B[0]?.parent)B=N.children.filter((A)=>A.name==="Black glass");if(H.intersectObjects(B,!1).length)return"phone";if(K.distanceToPoint(T.position)>0&&q.intersectPlane(K,W)){if(W.sub(M.center),Math.abs(W.dot(M.right))<M.width*0.5&&Math.abs(W.dot(M.up))<M.height*0.5)return"postcard"}let I=1/0,R=null;for(let{plane:A,center:x,name:O,r:L}of E){if(!q.intersectPlane(A,W))continue;let D=q.origin.distanceTo(W);if(D<I&&W.distanceTo(x)<L+0.017)I=D,R=O}return R}function U(G){let I=K.distanceToPoint(T.position)/M.center.distanceTo(T.position);W.copy(M.center).addScaledVector(M.up,M.height/2).project(T);let R=(W.x+1)*innerWidth*0.5,A=(1-W.y)*innerHeight*0.5-12;if(Q.hidden=I<0.38||W.z>1||W.z<-1||R<96||R>innerWidth-96||A<115||A>innerHeight-90,Q.classList.toggle("targeted",!Q.hidden&&G&&Math.abs(R-innerWidth/2)<=Z/2&&A>=innerHeight/2&&A-_<=innerHeight/2),Q.hidden)return;Q.style.left=R+"px",Q.style.top=A+"px"}function C(G,F){let I=document.createElement("span");I.className="strike",I.style.left=G+"px",I.style.top=F+"px",document.getElementById("stage").append(I),setTimeout(()=>I.remove(),350)}return{hit:S,positionTag:U,strike:C}}var o=(T)=>document.getElementById(T),H2=o("room"),_2=document.body,$2=new URLSearchParams(location.search),M1=(T,J,N)=>Math.min(Math.max(T,J),N),z0=(T)=>String(T).padStart(2,"0"),u2=$2.has("fast"),j0=$2.has("clean"),Q9=!$2.has("view")&&!u2&&!j0,X3=matchMedia("(prefers-reduced-motion: reduce)"),$1=matchMedia("(pointer:coarse)"),K1=$2.has("mobile")||!$2.has("quality")&&($1.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),x0=matchMedia("(max-width:760px), (max-height:550px)"),J3=()=>K1||$1.matches||x0.matches,W2=()=>document.pointerLockElement===H2,w0=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),C3=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),N2=G0(),y2=o("stage"),F3=o("enter"),v0=o("loadStatus"),Q1=!1,z2=!1,s,O3=!1,k0,Y1,G3,b0,M2=I0({sound:N2,preference:V3,release(){if(!M2.open)O3=W2();A1(),k0?.(),Y1?.(!0)},restore(){if(O3)P3();O3=!1},update(T){if(T!==void 0)s?.preview(T);else if(!M2.open)b0?.();Y1?.()}});function f0(){_2.classList.toggle("portable",J3()),o("projects").querySelector("use").setAttribute("href",J3()?"#icon-phone":"#icon-pc")}f0();for(let T of[x0,$1])T.addEventListener("change",f0);function Z3(){for(let T of document.querySelectorAll("[data-sound]")){T.hidden=!N2.available,T.setAttribute("aria-pressed",String(N2.enabled)),T.title=N2.enabled?"Mute sound (M)":"Turn on sound (M)",T.querySelector("use").setAttribute("href",N2.enabled?"#icon-audio":"#icon-quiet");let J=T.querySelector("span");if(J)J.textContent=N2.enabled?"Sound on":"Sound off"}if(z2)v0.textContent=C3?"Opens in fullscreen"+(N2.enabled?" with sound":""):N2.enabled?"Opens with sound":"Explore with sound off"}function V3(){N2.toggle(),Y1?.(),Z3()}for(let T of document.querySelectorAll("[data-sound]"))T.onclick=V3;Z3();function A1(){if(W2())document.exitPointerLock()}function y0(){if(w0()||!C3)return;let T=document.documentElement;try{if(T.requestFullscreen)T.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else T.webkitRequestFullscreen?.()}catch{}}function P3(){if($1.matches||W2()||K1)return;if(!H2.requestPointerLock){_2.classList.add("drag");return}try{H2.requestPointerLock()?.catch(()=>_2.classList.add("drag"))}catch{_2.classList.add("drag")}}function L1(T=!0){if(M2.open)return;let J=!Q1;if(Q1=!0,_2.classList.add("entered"),z2)y2.inert=!1,o("loading").inert=!0,H2.focus({preventScroll:!0});if(J)N2.start();if(T&&z2)P3();if(J)y0(),Z3(),G3?.()}o("projects").onclick=(T)=>{if(T.metaKey||T.ctrlKey||T.shiftKey||T.altKey)return;if(T.preventDefault(),L1(!1),!z2||J3())M2.read();else s.sit()};o("pocket").onclick=()=>M2.read();function R3(T){z2=T,y2.inert=!Q1||!z2,o("loading").inert=Q1&&z2,_2.classList.remove("failed"),_2.classList.toggle("loaded",z2),F3.disabled=!z2,F3.onclick=()=>L1(),F3.querySelector("span").textContent=z2?"Enter room":"Restoring room",Z3()}async function Z6(T){let J=l3(),N=$2.has("entry")||!u2&&!$2.has("quality")&&J.slow,M=await U0(H2,{mobile:K1,onProgress:T,entry:N});M.network=J;let{camera:K,renderer:Q,lighting:Z}=M;window.engine=M,M.toRadiance=(X)=>B3(M,X);let _=Q.getContext(),E=_.getExtension("WEBGL_debug_renderer_info"),H=!$2.has("quality")&&E&&/swiftshader|llvmpipe/i.test(_.getParameter(E.UNMASKED_RENDERER_WEBGL)),W=u2||H?0:K1?navigator.deviceMemory<=2?3:5:8,B=0,q=0,S=u2,U=!0,C=0,G=!0,F=null,I,R=[0,0],A=0,x=0,O=0,L=0,D=1,n=0,l=0,c=!1,p=new Set,f=new Map,a=o("stick");function T2(){if(clearTimeout(O),!x&&!document.hidden&&!c&&!M2.reading)x=requestAnimationFrame(k1)}function V(){U=!0,T2()}b0=T2;function w(){p.clear(),R=[0,0],f.clear(),I=null,A=0,a.firstElementChild.style.transform=""}s=R0(M,{invalidate:V,unlock:A1,resetInput:w,portfolio:M2,sound:N2,portable:J3});let z=$0(M),v=L0(M,V,()=>u("remote"),(X)=>{N2.cue("key"),_1(X)});k0=()=>{w(),u(null)},Y1=(X=M2.open||s.state==="laptop")=>{N2.setReading(X),N2.listen(K)};let y=M.screens.tv.material.uniforms.power,g=!1,r;if(Q9&&!X3.matches)y.value=0;G3=()=>{if(g=y.value===0,!K1&&!$1.matches&&!M2.open)d();w(),Y1(),V()};let t=[["settings","lights"],["help","guide"],["viewName","list"]];function u(X){F=F===X?null:X,v.set(F==="remote");for(let[Y,P]of t)o(Y).setAttribute("aria-expanded",String(Y===F)),o(P).hidden=Y!==F;if(_2.classList.toggle("open",!!F),F)A1(),w(),_2.classList.remove("hide")}t.forEach(([X])=>o(X).onclick=()=>u(X)),o("hud").addEventListener("click",(X)=>{if(X.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))N2.cue("key")});function e(X){if(w(),s.cancel(),q=0,C=(X+g2.length)%g2.length,C!==0)g=!1,y.value=1;let[Y,P,$,k,,j]=g2[C],[i,E2]=T3(C,K.aspect);G=!0,K.position.set(P,$,k),K.rotation.set(j,i,0,"YXZ"),K.fov=E2,K.updateProjectionMatrix(),o("viewName").innerHTML="<i>"+z0(C+1)+"</i><span>"+Y+"</span>",Array.from(o("list").children).forEach((K2,q2)=>K2.classList.toggle("chosen",q2===C)),u(null),V()}for(let[X,[Y]]of g2.entries()){let P=document.createElement("button");P.innerHTML="<i>"+z0(X+1)+"</i>"+Y,P.onclick=()=>e(X),o("list").append(P)}o("prev").onclick=()=>e(C-1),o("next").onclick=()=>e(C+1),window.view=(X,Y=!0)=>{if(e(X),Y){if(!u2)M.reflect();M.render(),X1(),Y1()}U=!1,S=u2||Y,B=performance.now(),window.converged=!1};function V2(X,Y){if(y2.inert||M2.open||F||s.busy||s.state==="laptop"||!(X||Y))return;G=!1,K.rotation.y-=X*0.00214*K.fov/60,K.rotation.x=M1(K.rotation.x-Y*0.00214*K.fov/60,-1.536,1.536),V()}function b(X){if(y2.inert||M2.open||s.busy||s.state==="laptop")return;K.fov=M1(K.fov+X,26,112),K.updateProjectionMatrix(),V()}function d(){o("hint").classList.add("show"),setTimeout(()=>o("hint").classList.remove("show"),8000)}let Q2=!1;function J2(){if(s.state!=="walk"||y2.inert||M2.open)return;Q2=W2(),u(null),s.sit()}function j2(){if(s.state!=="laptop"||M2.open)return;if(s.stand(),Q2)P3();Q2=!1}o("sit").onclick=o("nearChair").onclick=J2,o("stand").onclick=j2;let p2=o("tvMail");function x2(X,Y){if(y2.inert||M2.open||F||s.busy||s.state==="laptop")return null;if(W2()){if(p2.classList.contains("targeted")&&!_2.matches(".hide,.clean"))return"postcard";X=innerWidth/2,Y=innerHeight/2}if(v.hit(X,Y)||W2()&&v.hitLabel(X,Y))return"remote";return s.hit(X,Y)||z.hit(X,Y)}function I1(X,Y){let P=x2(X,Y);if(P==="remote")u("remote");else if(P==="chair"||P==="laptop")J2();else if(P==="phone")M2.read();else if(P==="postcard")M2.contact();else if(P){if(W2())X=innerWidth/2,Y=innerHeight/2;z.strike(X,Y),N2.drum(P,X/innerWidth-0.5)}else if(!W2())L1()}function X1(){z.positionTag(W2()),v.positionTag(W2());let X=x2(innerWidth/2,innerHeight/2);_2.classList.toggle("chair-near",X==="chair"),_2.classList.toggle("aimed",!!X)}H2.onpointerdown=p2.onpointerdown=(X)=>{if(y2.inert||M2.open||X.button!==0)return;if(F){u(null);return}if(s.busy||s.state==="laptop")return;if(W2())return I1(X.clientX,X.clientY);if(f.set(X.pointerId,{x:X.clientX,y:X.clientY,startX:X.clientX,startY:X.clientY,moved:!1,mail:X.currentTarget===p2}),f.size>1)for(let Y of f.values())Y.moved=!0;H2.setPointerCapture(X.pointerId),I=X.pointerId},H2.onpointermove=(X)=>{if(W2())return;let Y=f.get(X.pointerId);if(!Y){if(X.pointerType==="mouse")H2.classList.toggle("hit",!!x2(X.clientX,X.clientY));return}let P=X.clientX-Y.x,$=X.clientY-Y.y;if(Y.x=X.clientX,Y.y=X.clientY,Math.hypot(Y.x-Y.startX,Y.y-Y.startY)>5)Y.moved=!0;if(f.size===2){let[k,j]=f.values(),i=Math.hypot(k.x-j.x,k.y-j.y);if(A)b((A-i)*0.13);A=i;return}if(I===X.pointerId&&Y.moved)V2(P,$)};function F1(X){let Y=f.get(X.pointerId);if(f.delete(X.pointerId),A=0,I=f.keys().next().value,!Y||Y.moved||X.type!=="pointerup"||W2())return;if(Y.mail)M2.contact();else I1(X.clientX,X.clientY)}H2.onlostpointercapture=H2.onpointerup=H2.onpointercancel=F1;let I2=!0,c2=0;document.addEventListener("mousemove",(X)=>{if(W2()&&!I2&&performance.now()>=c2)V2(X.movementX,X.movementY)}),document.addEventListener("pointerlockchange",()=>{if(_2.classList.toggle("locked",W2()),f.clear(),p.clear(),W2()){if(I2)c2=performance.now()+200;I2=!1,_2.classList.remove("drag")}else c2=0;X1()}),document.addEventListener("pointerlockerror",()=>{_2.classList.add("drag")}),H2.onwheel=(X)=>{X.preventDefault(),b(X.deltaY*0.024)},a.onpointerdown=(X)=>{if(y2.inert||M2.open||s.state!=="walk")return;a.setPointerCapture(X.pointerId),a.onpointermove(X)},a.onpointermove=(X)=>{if(!a.hasPointerCapture(X.pointerId))return;let Y=a.getBoundingClientRect(),P=X.clientX-Y.x-Y.width*0.5,$=X.clientY-Y.y-Y.height*0.5,k=Math.max(31,Math.hypot(P,$));R=[P/k,$/k],a.firstElementChild.style.transform="translate("+31*P/k+"px,"+31*$/k+"px)",T2()},a.onlostpointercapture=()=>{R=[0,0],a.firstElementChild.style.transform=""};function G2(){if(!w0())y0();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}o("full").onclick=G2,o("full").hidden=!C3,o("hdr").hidden=!M.floating;let P2=[...document.querySelectorAll("input")];function i2(){P2.forEach((X,Y)=>{if(X.previousElementSibling.textContent=X.value+(Y===3?" EV":"%"),Y<3)Z.setComponent(Y,X.value/100);else M.exposure.value=6*2**Number(X.value)}),V()}P2.forEach((X)=>X.oninput=i2);function O1(X){M.mode.value=X,document.querySelectorAll("[data-mode]").forEach((Y)=>Y.classList.toggle("chosen",+Y.dataset.mode===X)),i2()}document.querySelectorAll("[data-mode]").forEach((X)=>X.onclick=()=>O1(+X.dataset.mode));let o2,m2=0,w2=1/0,l2=!1,v2=o("skyStatus"),J1=o("details");function Z1(){if(M.detailed)return Promise.resolve();if(!o2)J1.hidden=!0,o2=M.refine().then(()=>{V()}).catch((X)=>{throw o2=null,J1.hidden=!1,X});return o2}J1.onclick=async()=>{v2.textContent="Loading full detail…";try{await Z1(),v2.textContent=""}catch{v2.textContent="Still using the smaller room. Try again."}};let s2=["clear","rain","storm"];async function _1(X){let Y=s2.indexOf(X);if(Y<0)return;let P=++m2;if(v2.textContent="",M.weather.value===Y)return;try{if(v2.textContent=M.detailed?"Loading light…":"Loading the full room and lighting…",await Z1(),P!==m2)return;let $=await M.getLight(X);if(P!==m2)return;M.applyLight($),M.weather.value=Y,M.elapsed.value=M.stormLight.value=0,w2=Y===2?performance.now()+8200:1/0,l2=!1,N2.setWeather(Y);for(let k of document.querySelectorAll("[data-sky]"))k.setAttribute("aria-pressed",String(k.dataset.sky===X));P2[0].value=[30,55,61][Y],P2[1].value=Y?0:100,P2[1].disabled=!!Y,P2[3].value=[-0.1,0.2,0.3][Y],v2.textContent="",i2()}catch($){if(P===m2)v2.textContent="Couldn’t load this weather. Tap to retry.";console.warn($)}}document.querySelectorAll("[data-sky]").forEach((X)=>X.onclick=()=>_1(X.dataset.sky)),o("reset").onclick=()=>{P2.forEach((X,Y)=>{if(!M.weather.value||Y===2)X.value=X.defaultValue}),O1(0),_1("clear")},X3.addEventListener("change",()=>{M.stormLight.value=0,V()});function R1(X,Y){let P=URL.createObjectURL(X),$=document.createElement("a");$.href=P,$.download="Room-"+g2[C][0]+"."+Y,$.click(),setTimeout(()=>URL.revokeObjectURL(P),9000)}o("save").onclick=()=>{M.render(0,!1,q>0),H2.toBlob((X)=>R1(X,"png"))},o("hdr").onclick=()=>{if(q===0)M.render();R1(B3(M,q),"hdr")},window.onkeydown=(X)=>{if(X.ctrlKey||X.altKey||X.metaKey)return;let Y=X.key.toLowerCase();if(Y==="m"&&!X.repeat&&N2.available)return V3();if(M2.open||F==="remote")return;if(y2.inert){if(z2&&!X.repeat&&Y==="enter"&&(X.target===_2||X.target===H2))X.preventDefault(),L1();return}if(X.target instanceof HTMLInputElement&&Y.startsWith("arrow"))return;if((X.target instanceof HTMLButtonElement||X.target instanceof HTMLAnchorElement)&&(Y===" "||Y==="enter"))return;if(Y.startsWith("arrow")||Y===" ")X.preventDefault();if(X.repeat)return;if(Y==="escape"){if(s.state==="walk")u(null),A1();return}if(Y==="c"&&!s.busy)return M2.contact();if((Y==="b"||Y===" ")&&s.state==="laptop")return j2();if(s.busy||s.state==="laptop")return;if(Y==="f")return G2();if(Y===" ")return J2();if(Y==="enter"){if(W2())I1(0,0);else L1();return}if(Y==="0")return e(9);if(/^[1-9]$/.test(Y))return e(Number(Y)-1);if(s.state==="walk"){if(Y==="tab"&&!X.shiftKey&&(W2()||X.target===H2||X.target===_2)&&(!F||F==="help")){if(X.preventDefault(),u("help"),!F)o("help").focus();return}if(Y==="l")return u("settings");if(Y==="?")return u("help");if(Y==="h"){u(null),_2.classList.toggle("hide");return}}if(!F&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(Y))p.add(Y),T2()},window.onkeyup=(X)=>p.delete(X.key.toLowerCase()),window.onblur=w;let z1=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,O2,2.17,3.51],[1.55,3.5,4.54,f2],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function j1(X){let Y=(b1)=>Number(p.has(b1)),P=Y("arrowright")-Y("arrowleft"),$=Y("arrowdown")-Y("arrowup"),k=p.has("shift");if(k&&(P||$))V2(X*P*732,X*$*620);let j=Y("d")-Y("a")+R[0]+(k?0:P),i=Y("s")-Y("w")+R[1]+(k?0:$),E2=Y("e")-Y("q");if(s.state!=="walk"||!(j||E2||i))return;if(j||i)o("hint").classList.remove("show");G=!1;let K2=K.position,q2=K.rotation.y,k2=Math.cos(q2),X2=Math.sin(q2),U2=(p.has("shift")?2.22:1.16)*X/Math.max(1,Math.hypot(j,i)),S3=M1(K2.x+(j*k2+i*X2)*U2,0.204,O2-0.221),D3=M1(K2.z+(i*k2-j*X2)*U2,0.19,f2-0.195),h0=K2.x,g0=K2.z,A3=(b1,L3)=>z1.some(([u0,p0,c0,m0])=>b1>u0&&b1<p0&&L3>c0&&L3<m0);if(!A3(S3,K2.z))K2.x=S3;if(!A3(K2.x,D3))K2.z=D3;K2.y=M1(K2.y+E2*0.84*X,0.73,1.93),N2.walk(Math.hypot(K2.x-h0,K2.z-g0),p.has("shift"),K2.z<1.33&&K2.x>1.94),U=!0}function n2(){let X=K.aspect,[Y,P]=T3(C,X);M.resize(D);let[$,k]=T3(C,K.aspect);s.resize(k-P,G?$-Y:0,X),V()}window.onresize=n2;function x1(){w(),cancelAnimationFrame(x),x=L=0,clearTimeout(O)}document.addEventListener("visibilitychange",()=>document.hidden?x1():V()),H2.addEventListener("webglcontextlost",(X)=>{X.preventDefault(),c=!0,A1(),x1(),R3(!1),o("progressValue").textContent="",v0.textContent="Restoring the display…"}),H2.addEventListener("webglcontextrestored",()=>{c=!1,M.restore(),n2(),R3(!0)});let w1=H?1:navigator.deviceMemory<=2?1:navigator.deviceMemory<=4?1.35:1.8;function v1(X){if(!K1||!B||g||X>400||X<=0||s.state==="laptop")return;if(n=X>46?n+1:Math.max(0,n-1),l=X<24?l+1:Math.max(0,l-3),n>=12&&D>0.62)D=Math.max(0.62,D*0.82),l=n=0,n2();else if(l>=60&&D<w1)D=Math.min(w1,D*1.18),l=n=0,n2()}function k1(X){if(x=0,M2.reading){L=0;return}let Y=Q1&&M.weather.value>0&&!X3.matches;if(Y){M.elapsed.value=X*0.001;let j=X-w2;if(M.stormLight.value=j>=0&&j<1300?Math.sin(Math.PI*Math.sqrt(j/1300))**2:0,j>=1650&&!l2)N2.thunder(),l2=!0;if(j>4100)w2=X+14000+Math.random()*18000,l2=!1}let P=L?X-L:16,$=Math.min(0.066,P*0.001);if(g){r??=X;let j=X3.matches||s.busy?1:M1((X-r-440)/870,0,1);if(y.value!==j)y.value=j,U=!0;g=j<1}if(s.busy)s.tick(X),U=!0;else if(!y2.inert&&!M2.open&&!F)j1($);let k=U&&v.update(X);if(U){if(Q1)Y1();if(v1(X-B),!u2)M.reflect(!1);M.render(),X1(),B=X,q=0,window.converged=!1,S=u2,U=!1}else if(!S&&X-B>=185){let j=M.reflect();if(S=!0,j)M.render()}else if(S&&q<W&&X-B>=205){if(!q)M.seedHistory();else M.render(q,!0);q++}else if(Y&&s.state==="walk"&&!M2.open&&window.converged)M.presentRain();if(k)U=!0;if(window.converged=!g&&S&&q===W,g||s.busy||p.size||R[0]||R[1]||U)L=X,T2();else if(L=0,!window.converged){let j=(S?205:185)-(performance.now()-B);if(j>1)O=setTimeout(T2,j);else T2()}else if(Y&&s.state==="walk"&&!M2.open)O=setTimeout(T2,H?120:K1?45:25)}if(e(M1(parseInt($2.get("view"))||0,0,g2.length-1)),i2(),!u2)M.reflect(!1);if(M.render(),X1(),U=!1,B=performance.now(),R3(!0),Q1)G3();if(s.preview(M2.current),_2.classList.toggle("locked",W2()),j0)_2.classList.add("clean");if(window.ready=window.completeFrame=!0,N){if(J1.hidden=!J.saveData,!J.saveData)setTimeout(()=>Z1().catch(()=>{}),200)}if($2.has("weather"))_1($2.get("weather"))}export{Z6 as start};
