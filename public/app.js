import{$ as v2,A as c5,B as x0,C as t2,D as G1,E as Z0,F as l5,G as j1,H as F1,I as t0,J as d5,K as i5,L as D5,M as A5,N as b2,O as d0,P as Q5,Q as z1,R as Y5,S as M5,W as C0,a as U1,aa as a0,b as T5,ba as X5,c as W1,ca as S0,d as n0,da as y5,e as p5,ea as A0,f as C5,fa as N1,g as q0,ga as f5,h as G0,ha as R1,i as I1,ia as e0,j as K5,ja as C2,k as c0,ka as z0,l as l0,la as g2,m as b5,ma as x1,n as v5,na as V0,o as O1,oa as S5,p as E1,pa as E2,q as m5,r as r0,ra as E0,s as h2,t as L1,u as g,v as P0,w as w2,x as r2,y as $0,z as J5}from"./three.js?v=p3ja4nr3";var A2=384,n2=128,R0=A2+2*n2,c2=[0.27,0.73].flatMap((K)=>[0.17,0.5,0.84].map((X)=>[+(C2*K).toFixed(3),1.22,+(g2*X).toFixed(3)])),G2=[0.03,0.09,0.2,0.38,0.62];function F5(K,X=1){let _=new d0(K,A2*c2.length/X,R0/X,v5,b5);return _.internalFormat="RGB9_E5",_.minFilter=_.magFilter=q0,_.generateMipmaps=!1,_.needsUpdate=!0,_}var o1=(K,X)=>{let _=new Uint32Array(X);for(let T=0;T<X;T++){let Q=Math.max(0,K[T*4]),Y=Math.max(0,K[T*4+1]),Z=Math.max(0,K[T*4+2]),M=Math.max(Q,Y,Z,0.000001),E=Math.max(-16,Math.floor(Math.log2(M)))+16,H=2**(E-24);if(Math.round(M/H)>511)E++,H*=2;_[T]=(E<<27|Math.round(Z/H)<<18|Math.round(Y/H)<<9|Math.round(Q/H))>>>0}return _};async function h5(K,X,_,T){let Q=new w2(A2*c2.length,R0,{type:c0,depthBuffer:!1}),Y=new b2(new C0(2,2),new v2({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new h2},tile:{value:1},size:{value:_}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));Y.frustumCulled=!1;let Z=new S0(-1,1,1,-1,0,2),M=Y.material.uniforms,E=Q.width*R0,H=new f5(_,{type:l0,generateMipmaps:!0,minFilter:G0}),N;T(null);for(let U=0;U<2;U++){for(let[S,W]of c2.entries()){console.info("Pass",U+1,"probe",S+1);let G=new y5(0.05,32,H);G.position.set(...W),G.update(K,X),M.src.value=H.texture;for(let[R,F]of G2.entries()){let C=R?n2:A2,q=S*A2+(R?(R-1)%2*n2:0),D=R?A2+Math.floor((R-1)/2)*n2:0;M.alpha.value=F,M.tile.value=C,M.origin.value.set(q,D),Q.viewport.set(q,D,C,C),Q.scissor.set(q,D,C,C),Q.scissorTest=!0;let n=K.autoClear;K.autoClear=!1,K.setRenderTarget(Q),K.render(Y,Z),K.setRenderTarget(null),K.autoClear=n}}let I=new Float32Array(E*4);K.readRenderTargetPixels(Q,0,0,Q.width,R0,I),N=o1(I,E),T(F5(N))}return N}function o0(K,X){let _=new Int32Array(X).fill(-1),T=new Int32Array(X).fill(-1);for(let Q=0;Q<K.length;Q+=3)for(let Y=0;Y<3;Y++){let Z=K[Q+Y],M=K[Q+(Y+1)%3],E=K[Q+(Y+2)%3],H=Math.min(M,E),N=Math.max(M,E);if(N<Z){if(T[Z]<0||H>_[Z]||H===_[Z]&&N>T[Z])_[Z]=H,T[Z]=N}else if(H<Z&&T[Z]<0)_[Z]=Math.max(_[Z],H)}for(let Q=0;Q<X;Q++){if(_[Q]<0)_[Q]=Q-1;if(T[Q]<0)T[Q]=_[Q]}return{a:_,b:T}}var g5=(K,X,_)=>{let T=K[X]|K[_+X]<<8;return T>>>1^-(T&1)};function s1(K,{a:X,b:_}){let T=K.length/2,Q=new Int32Array(T);for(let Y=0;Y<T;Y++)Q[Y]=(Y?Q[X[Y]]+Q[_[Y]]>>1:0)+g5(K,Y,T);return Q}function s0(K,X,_,{steps:T,turns:Q}){let Y=new Uint16Array(12*X);for(let E=0;E<12;E+=4){let[H,N,U,I]=[0,0,0,0].map(()=>s1(K(2*X),_));for(let S=0,W=E;S<X;S++,W+=12)Y[W]=Math.min(65535,(N[S]+H[S])*257/T+0.5),Y[W+1]=Math.min(65535,H[S]*257/T+0.5),Y[W+2]=Math.min(65535,(U[S]+H[S])*257/T+0.5),Y[W+3]=Math.min(65535,I[S]*257/Q+0.5)}return Y}var n1=0.002;function r1(K,X,_){let T=X%_?K[X-1]:0,Q=X>=_?K[X-_]:0,Y=X%_&&X>=_?K[X-_-1]:0;return Y>=Math.max(T,Q)?Math.min(T,Q):Y<=Math.min(T,Q)?Math.max(T,Q):T+Q-Y}function u5(K,X,_,T){let[Q,Y,Z]=[0,0,0].map(()=>{let N=K(2*X),U=new Int32Array(X);for(let I=0;I<X;I++)U[I]=r1(U,I,_)+g5(N,I,X);return U}),M=-16*T,E=Float32Array.from({length:32*T},(N,U)=>Math.max(0,2**((U+M)/T)-n1)),H=new Uint32Array(X);for(let N=0;N<X;N++){let U=E[Q[N]-M],I=E[Q[N]+Y[N]-M],S=E[Q[N]+Z[N]-M],W=Math.max(I,U,S,0.000001),G=Math.max(-16,Math.floor(Math.log2(W)))+16,R=2**(24-G);if(Math.round(W*R)>511)G++,R*=0.5;H[N]=(G<<27|Math.round(S*R)<<18|Math.round(U*R)<<9|Math.round(I*R))>>>0}return H}async function o5(K){let X=await fetch(K);if(!X.ok)throw Error("Could not load "+K+" ("+X.status+")");return X}function t1(){return new Promise((K,X)=>{let _=new URL("./model-worker.js",import.meta.url);_.search=new URL(import.meta.url).search;let T=new Worker(_,{type:"module"});T.onmessage=(Q)=>{T.terminate(),K(Q.data)},T.onerror=(Q)=>{T.terminate(),X(Error(Q.message||"Could not build the room"))}})}function s5(){let K=navigator.connection,X=performance.getEntriesByType("resource").filter((Y)=>Y.transferSize>0&&Y.encodedBodySize>30000&&Y.responseEnd>Y.responseStart&&/\/(three\.js|poster[^/]*|doorway-[^/]*)($|\?)/.test(Y.name)),_=X.reduce((Y,Z)=>Y+Z.encodedBodySize,0),T=X.reduce((Y,Z)=>Y+Z.responseEnd-Z.responseStart,0),Q=T?_*0.008/T:K?.downlink;return{mbps:Q,saveData:!!K?.saveData,slow:!!K?.saveData||Q<8||!T&&/2g|3g/.test(K?.effectiveType)}}async function n5(K,X){let _=await o5(K),T=Number(_.headers.get("content-length")),Q=_.body,Y=0;if(T&&X)Q=Q.pipeThrough(new TransformStream({transform(M,E){Y+=M.byteLength,X(Math.min(1,Y/T)),E.enqueue(M)}}));let Z=await new Response(Q.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return X?.(1),Z}async function a1(K,X,_){let T=await n5(K,_),Q=new Uint8Array(T),Y=0;function Z(S){let W=Q.subarray(Y,Y+S);if(W.length!==S)throw Error("Incomplete room data");return Y+=S,W}function M(S,W){let G=Z(S*W),R=new Uint8Array(G.length);for(let F=0,C=0;F<W;F++){let q=0;for(let D=F;D<G.length;D+=W)q=R[D]=q+G[C++]&255}return R}function E(S,W){let G=W<65536?new Uint16Array(S):new Uint32Array(S),R=0;for(let F=0;F<S;F++){let C=0,q=0,D;do D=Q[Y++],C|=(D&127)<<q,q+=7;while(D>127);if(R+=C>>>1^-(C&1),R<0||R>=W)throw Error("Bad mesh index");G[F]=R}return G}let H=new DataView(T).getUint32(0,!0);Y=4;let N=JSON.parse(new TextDecoder().decode(Z(H)));if(N.version!==4)throw Error("Room version mismatch. Reload the page.");let U={};for(let[S,W]of Object.entries(N.images||{}))U[S]=new Blob([Z(W)],{type:"image/webp"});let I=N.atlas?u5(Z,N.atlas,A2*c2.length/(X?2:1),N.reflectionSteps):null;return{info:N,images:U,atlas:I,take:Z,indices:E,channels:M,check:()=>{if(Y!==T.byteLength)throw Error("Room data size mismatch")}}}async function R5(K,X,_=!1){let[T,Q]=await Promise.all([K?null:t1(),a1(_?"./entry.dat":K?"./mobile/room.dat":"./room.dat",K,X)]),{info:Y,atlas:Z,indices:M,channels:E,take:H}=Q;if(T&&(T.count!==Y.count||T.meshes.length!==Y.models.length))throw Error("Lighting does not match the room. Refresh to load the new version.");let N=Y.models.map((U,I)=>{let S,W,G,R,F,C,q=U.v;if(K){R=M(U.indices,q);let V=new Uint16Array(E(q,6).buffer);S=Float32Array.from(V,(P)=>P*0.0001-0.5),W=new Int8Array(H(3*q).slice().buffer),G=U.mapped?new Uint16Array(E(q,4).buffer):new Uint16Array(2*q),C=s0(H,q,o0(R,q),U),F=e0(S,R,U.moving||U.skip)}else{let V=T.meshes[I];if(V.name!==U.name||V.position.length!==3*q)throw Error("Stale geometry data for "+U.name);S=V.position,W=V.normal,G=V.uv,R=V.indices,F=V.ranges,C=s0(H,q,o0(R,q),U)}let D=new t0;D.setAttribute("position",new Z0(S,3)),D.setAttribute("normal",new Z0(W,3,K)),D.setAttribute("uv",K?new l5(G,2):new Z0(G,2)),D.setIndex(new Z0(R,1));let n=new d5(C,12);["skyDirect","skyBounce","sunBounce"].forEach((V,P)=>D.setAttribute(V,new i5(n,4,4*P,!0)));let O=M(U.proxy,q);return{g:D,m:{...U,color:new c5(...U.color)},ranges:F,proxy:O}});return Q.check(),{models:N,images:Q.images,atlas:Z&&F5(Z,K?2:1)}}async function q5(K,X,_,T){let Q=T?Object.keys(T):await(await o5("./textures.json")).json(),Y={},Z=0,M=new a0,E=Math.min(X?2:8,K.capabilities.getMaxAnisotropy());return await Promise.all(Q.map(async(H)=>{let N=T?URL.createObjectURL(T[H]):X?"./mobile/"+H+".webp":"./t/"+H+".jpg",U;try{U=Y[H]=await M.loadAsync(N)}finally{if(T)URL.revokeObjectURL(N)}let I=H.startsWith("hills")||H==="ground";if(U.colorSpace=I?m5:r0,U.wrapS=U.wrapT=I?p5:n0,I)U.generateMipmaps=!1,U.minFilter=q0;U.anisotropy=E,_?.(++Z/Q.length)})),Y}async function r5(K,X,_){let T=new Uint8Array(await n5((X?"./mobile/":"./")+K+".dat")),Q=5;if(T[0]!==4||new DataView(T.buffer).getUint32(1,!0)!==_.reduce((M,{m:E})=>M+E.v,0))throw Error("Weather version mismatch");let Y=(M)=>T.subarray(Q,Q+=M),Z=_.map(({g:M,m:E})=>s0(Y,E.v,o0(M.index.array,E.v),E));if(Q!==T.length)throw Error("Weather data size mismatch");return Z}function e1(K){return K.wrapS=K.wrapT=n0,K.magFilter=q0,K.minFilter=G0,K.generateMipmaps=!0,K.needsUpdate=!0,K}function t5(K){let X=K?512:1024,_=X/640,T=new Uint8Array(X*X*4),Q=973,Y=()=>(Q=Math.imul(Q,1664525)+1013904223>>>0)/4294967296,Z=Math.PI*2;for(let M=0;M<16;M++){let E=Y()*Z,H=Y()*Z,N=Y()*Z,U=Y()*124-62;for(let I=0;I<X;I++){let S=Z*I/X,W=128+U+34*Math.sin(3*S+E)+17*Math.sin(8*S+H)+8*Math.sin(19*S+N)+4*Math.sin(37*S+H),G=(I*X+M*X/16)*4;for(let R=G;R<G+X/4;R+=4)T[R]=T[R+1]=128,T[R+3]=W}}for(let M=0;M<1550;M++){let E=Y()*X,H=Y()*X,N=(0.55+2.45*Y()**4)*_,U=N*(0.88+Y()*0.4);for(let I=Math.floor(H-U);I<=H+U+1;I++)for(let S=Math.floor(E-N);S<=E+N+1;S++){let W=(S-E)/N,G=(I-H)/U,R=Math.min(1,0.5+(1-Math.sqrt(W*W+G*G))*N),F=4*((I&X-1)*X+(S&X-1));if(R*255<=T[F+2])continue;T[F]=128+W*R*126,T[F+1]=128+G*R*126,T[F+2]=R*255}}return e1(new d0(T,X,X))}var a5=`
uniform mat4 eye;
uniform vec2 tangent;
uniform float elapsed,weather;
varying vec2 uv0,wind;
varying vec3 ray;
void main(){
 uv0=uv;
 ray=mat3(eye)*vec3(position.xy*tangent,-1.);
 float gust=sin(elapsed*1.17)+.48*sin(elapsed*2.37);
 float storm=weather-1.;
 wind.x=.21+.27*storm+.045*gust;
 // A continuous, strictly increasing clock avoids jumps in running drops.
 wind.y=(elapsed-.18*cos(elapsed*1.17)-.04*cos(elapsed*2.37))*(1.+.45*storm);
 gl_Position=vec4(position.xy,0.,1.);
}`,e5=`
varying vec2 uv0,wind;
varying vec3 ray;
uniform sampler2D picture,depth,glassMap;
uniform vec2 pixels;
uniform mat4 eye;
uniform vec4 sashes[2];
uniform float elapsed,weather,stormLight,wall,night;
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
 vec2 q=fract(p)-.15-.7*vec2(r,fract(r*71.));
 float w=min(.16,.018+fwidth(p.x)*.6);
 return (1.-smoothstep(.0,w,abs(q.x)))*(1.-smoothstep(.0,.19,abs(q.y)))*smoothstep(.32,.92,r);
}
void main(){
 vec3 color=texture2D(picture,uv0).rgb;
 vec3 dir=ray;
 vec3 origin=eye[3].xyz;
 float storm=weather-1.;
 float z=texture2D(depth,uv0).r;
 float distanceToGlass=(wall-origin.x)/max(.001,dir.x);
 vec2 at=origin.zy+dir.zy*distanceToGlass;
 vec2 left=abs(at-sashes[0].xz)-sashes[0].yw;
 vec2 right=abs(at-sashes[1].xz)-sashes[1].yw;
 if(dir.x>0.&&z>.99999&&min(max(left.x,left.y),max(right.x,right.y))<.001){
  vec2 slope=dir.zy/dir.x;
  float streaks=shower(at+slope*.83,4.8,wind.x,17.);
  #ifndef MOBILE
   streaks+=.7*shower(at+slope*2.3,6.6,wind.x*.86,41.);
  #endif
  // Wind pushes free rain further than water in contact with the glass.
  // Keep the path fixed as gusts pass so old trails never slide sideways.
  vec2 pane=vec2(at.x+(at.y-sashes[0].z)*(.064+.074*storm),at.y);
  vec4 film=texture2D(glassMap,pane/.64);
  float x=(fract(pane.x*25.)-.5)*.04-(film.a-.5)*.028;
  float footprint=fwidth(pane.x);
  float micro=.66+.18*storm;
  vec2 normal=(film.rg-128./255.)*(2.*micro);
  float water=film.b*micro;
  if(abs(x)<.007+footprint){
   float lane=floor(pane.x*25.);
   float seed=fract(lane*(lane*.1031+.713));
   float clock=wind.y*(.132+.135*seed)+seed*97.;
   float phase=fract(clock);
   float slip=smoothstep(.19,.49,phase);
   float second=smoothstep(.56,.95,phase);
   float run=floor(clock)+.31*phase+.44*slip+.25*second;
   float speed=4.*slip*(1.-slip)+2.5*second*(1.-second);
   float spacing=.32+.19*fract(seed*31.);
   float along=at.y/spacing+run;
   float id=mod(floor(along+.24),64.);
   float size=fract((id*.1031+seed)*(id+31.73));
   float y=(fract(along+.24)-.24)*spacing;
   float radius=(.0021+.0031*size)*(.93+.16*storm+.26*(phase-slip));
   float width=radius*(1.-.14*speed);
   vec2 lens=vec2(x/width,y/(radius*(1.18+.65*speed)));
   // Moving drops stretch at the neck and round out at the lower lip.
   lens.x*=1.+(.1+.18*speed)*clamp(lens.y,-.6,1.);
   float edge=clamp(footprint*.5/width,.08,1.);
   float activeDrop=smoothstep(.11-.1*storm,.35-.16*storm,size);
   float dist=length(lens);
   float head=(1.-smoothstep(1.-edge,1.+edge,dist))*activeDrop;
   // The head feeds a narrow thread below it. The wider wake above
   // tapers as surface tension draws the remaining water into beads.
   float wake=smoothstep(-radius,0.,y)*(1.-smoothstep(0.,.08+.1*size+.05*speed,y));
   float drip=.72*smoothstep(-.024-.048*size,-radius,y);
   float fade=activeDrop*max(wake,drip*step(y,0.));
   float track=x/(width*(.17+.49*fade));
   float trail=(1.-smoothstep(.52,1.12+edge,abs(track)))*fade;
   normal=mix(normal,vec2(track*.55,.08),trail);
   normal=mix(normal,lens*(.76+.44*min(dist,1.)),head);
   water=max(water*(1.-trail),max(trail*.69,head));
  }
  if(water>.01){
   vec2 uv=clamp(uv0-normal*.011,pixels,1.-pixels);
   vec3 reflected=texture2D(picture,uv).rgb;
   float glint=1.-smoothstep(.0,.43,length(normal-vec2(-.24,.31)));
   vec3 drop=reflected*(.84-.33*normal.y-.12*dot(normal,normal))+vec3(.84,.92,1.)*glint*(.75-.49*night);
   color=mix(color,drop,water*.93);
  }
  color=mix(color,vec3(.91,.95,1.),streaks*(.38+.19*storm)*(1.-.65*night));
  color+=vec3(.32,.39,.47)*stormLight;
 }
 color+=vec3(.14,.19,.25)*stormLight*color;
 gl_FragColor=vec4(color,1.);
}`;var H2=(K)=>K.toFixed(4),T1=`
attribute vec4 skyDirect, skyBounce, sunBounce;
centroid varying vec3 mean;
uniform vec3 lighting;
uniform float night;
centroid varying vec3 world, N, indirect, skylight;
centroid varying vec2 tex;
void main(){
 world=(modelMatrix*vec4(position,1.)).xyz;
 N=mat3(modelMatrix)*normal;
 tex=uv;
 mean=vec3(skyDirect.a,skyBounce.a,sunBounce.a)*2.-1.;
 skylight=3.3*lighting.x*skyDirect.rgb*skyDirect.rgb;
 indirect=(3.3*lighting.x*skyBounce.rgb*skyBounce.rgb+2.007*lighting.y*sunBounce.rgb*sunBounce.rgb)*lighting.z;
 if(night>.5){
  vec3 moon=vec3(.026,.061,.14)/(1.+lighting.x);
  skylight*=moon;
  indirect*=moon;
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,K1=`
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
uniform float probe,weather,night;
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
const int PROBES=${c2.length};
const vec3 spot[PROBES]=vec3[PROBES](${c2.map((K)=>"vec3("+K.map(H2)+")")});
vec2 octa(vec3 d){
 d/=abs(d.x)+abs(d.y)+abs(d.z);
 return d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);
}
vec3 level(int probe,vec2 e,int l){
 float s=l==0?${H2(A2)}:${H2(n2)};
 vec2 at=vec2(float(probe)*${H2(A2)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${H2(n2)},${H2(A2)}+float((l-1)/2)*${H2(n2)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${H2(A2*c2.length)},${H2(R0)}),0.).rgb;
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
 if(night>.5||weather>.5)return (skylight+indirect)*.65;
 int a=nearA,b=nearB;
 vec3 inside=clamp(world,vec3(.01),bounds-.01);
 vec3 t=(mix(vec3(0.),bounds,step(vec3(0.),d))-inside)/(d+vec3(1e-5));
 vec3 hit=inside+max(0.,min(min(t.x,t.y),t.z))*d;
 float k=alpha<${H2(G2[1])}?(alpha-${H2(G2[0])})/${H2(G2[1]-G2[0])}:alpha<${H2(G2[2])}?1.+(alpha-${H2(G2[1])})/${H2(G2[2]-G2[1])}:alpha<${H2(G2[3])}?2.+(alpha-${H2(G2[2])})/${H2(G2[3]-G2[2])}:3.+(alpha-${H2(G2[3])})/${H2(G2[4]-G2[3])};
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
 // Local illumination from the opal globe and the desk display.
 if(night>.5){
  vec3 lamp=vec3(.122,.836,3.485)-world;
  float r2=dot(lamp,lamp);
  float cosine=max(0.,dot(n,lamp)*inversesqrt(.001+r2));
  float shade=smoothstep(.53,.77,world.y);
  ambient+=vec3(1.,.425,.145)*(.032*(.06+.94*shade)*cosine/(.048+r2)+.014/(.72+r2));
  vec3 screen=vec3(2.726,1.15,5.21)-world;
  float d2=dot(screen,screen);
  ambient+=vec3(.32,.58,1.)*.014*max(0.,dot(n,screen))*max(0.,screen.z)/((d2+.12)*(d2+.12));
 }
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
 if(finishType==14.)c+=indirect*.16+night*vec3(2.4,1.13,.36)*(.55+.45*nv);
 if(finishType==6.&&night>.5){
  // Reuse the panorama as a dim blue-hour wallpaper on the monitor.
  vec2 uv=vec2(.34,.34)+tex*vec2(.32,.36);
  float dusk=luma(texture2D(surface,uv).rgb);
  c+=mix(vec3(.001,.003,.009),vec3(.038,.094,.19),dusk*dusk);
 }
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
`,Y1=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,Q1=`
uniform sampler2D hills,hillsDepth,ground;
uniform vec3 lighting,bounds,sunDir;
uniform vec4 sashes[2];
uniform float outdoorGain,weather,night;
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
 if(night>.5){
  float light=dot(c,vec3(.2126,.7152,.0722));
  c=vec3(.034,.084,.20)*light/(1.+2.*light);
  if(weather<.5){
   float radius=length(d-normalize(vec3(1.,.19,.24)));
   c+=vec3(.65,.82,1.)*((1.-smoothstep(.011,.013,radius))*.95+.038*exp(-radius*16.));
  }
 }
 // Solar disc and the bright aureole around it.
 float ang=acos(min(1.,mu));
 c+=lighting.y*vec3(1.,.86,.62)*(46.*(1.-smoothstep(.0052,.0075,ang))+2.6*exp(-ang*34.)+.35*exp(-ang*7.));
 gl_FragColor=vec4(c,1.);
}`,X1=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,J1=`
void main(){gl_FragColor=vec4(1.);}`,G5=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,M1=`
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
}`,Z1=`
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
}`,_1=`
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
}`;function H1(K,X,_,T,Q,Y){let Z=Math.min(Y?1024:4096,K.capabilities.maxTextureSize),M=new S0,E=new g(C2/2,z0/2,g2/2);M.position.copy(E).addScaledVector(Q,14),M.lookAt(E),M.updateMatrixWorld();let H=new t2(new g(-0.2,-0.2,-0.2),new g(C2+0.35,z0+0.2,g2+0.2)).applyMatrix4(M.matrixWorldInverse),{min:N,max:U}=H;Object.assign(M,{left:N.x,right:U.x,bottom:N.y,top:U.y,near:-U.z-0.1,far:-N.z+0.1}),M.updateProjectionMatrix();let I=new r2().makeTranslation(0.5,0.5,0.5).multiply(new r2().makeScale(0.5,0.5,0.5)).multiply(M.projectionMatrix).multiply(M.matrixWorldInverse),S=new P0(1/Z,Math.max(U.x-N.x,U.y-N.y),M.far-M.near,0.006),W=(y,k)=>new w2(y,k,{depthTexture:new Y5(y,k,Y?K5:c0),minFilter:C5,magFilter:C5,format:E1}),G=W(Z,Z),R=new v2({vertexShader:X1,fragmentShader:J1,side:T5,colorWrite:!1}),F=new x0;F.overrideMaterial=R;let C=new t2,q=new g;for(let y of T){if(y.parent!==X)continue;let k=new b2(y.geometry,R);k.matrix=y.matrix,k.matrixAutoUpdate=!1,F.add(k);let T2=y.geometry.attributes.position;for(let K2=0;K2<T2.count;K2++){q.fromBufferAttribute(T2,K2);let t=Math.hypot(q.x-E2.x,q.z-E2.z);C.expandByPoint(q.set(E2.x-t,q.y,E2.z-t)),C.expandByPoint(q.set(E2.x+t,q.y,E2.z+t))}}let D=[_,...X.children.filter((y)=>y.name==="Eyeglass lens"||T.includes(y))];C.applyMatrix4(I);let n=(y)=>Math.min(Z,Math.max(0,Math.round(y*Z))),O=new N1(new h2(n(C.min.x),n(C.min.y)),new h2(n(C.max.x),n(C.max.y))),V=O.getSize(new h2),P=W(V.x,V.y),l;function d(y){D.forEach((k)=>k.visible=!1),X.overrideMaterial=R,K.setRenderTarget(G),K.render(X,M),K.setRenderTarget(null),X.overrideMaterial=null,D.forEach((k)=>k.visible=!0),K.initRenderTarget(P),K.copyTextureToTexture(G.depthTexture,P.depthTexture,O),l=void 0,u(y)}function u(y){if(l===y)return;if(l!==void 0)K.copyTextureToTexture(P.depthTexture,G.depthTexture,null,O.min);l=y,F.updateMatrixWorld(!0);let k=K.autoClear;K.autoClear=!1,K.setRenderTarget(G),K.render(F,M),K.setRenderTarget(null),K.autoClear=k}return d(0),{dispose(){G.dispose(),P.dispose(),R.dispose()},map:G.depthTexture,matrix:I,info:S,update:u,restore:d}}function k0(K){let{position:X,uv:_}=K.attributes,T=[[0,1],[1,1],[1,0],[0,0]].map(([N,U])=>{for(let I=0;I<X.count;I++)if(_.getX(I)===N&&_.getY(I)===U)return new g().fromBufferAttribute(X,I);throw Error("Missing corner on display")}),Q=T[1].clone().sub(T[0]),Y=T[0].clone().sub(T[3]),Z=Q.length(),M=Y.length();Q.normalize(),Y.normalize();let E=Q.clone().cross(Y),H=T[2].clone().lerp(T[0],0.5);return{width:Z,height:M,right:Q,up:Y,normal:E,center:H,corners:T}}function B1(K,X,_){let{width:T,height:Q,center:Y,normal:Z,right:M,up:E,corners:H}=k0(K.geometry),N=new X5,U=new w2(X?192:512,X?108:288,{type:_,generateMipmaps:!0,minFilter:G0,depthBuffer:!0}),I=new Q5,S=new r2,W=new g,G=N.position,R=new g,F=new g,C=K.material.uniforms,q=-1,D=!1,n=0;function O(){C.reflected.value=null,C.mirror.value=0,q=-1}function V(P,l,d,u,y){if(q===u&&F.equals(d.position)&&(D||!y))return!1;W.subVectors(d.position,Y);let k=W.dot(Z);if(k<0.035)return!1;if(d.updateMatrixWorld(),I.setFromProjectionMatrix(S.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),I.planes.some((A)=>H.every((j)=>A.distanceToPoint(j)<0)))return!1;let T2=W.dot(M),K2=W.dot(E);G.copy(d.position).addScaledVector(Z,-2*k),N.up.copy(E),N.lookAt(R.copy(G).add(Z)),N.projectionMatrix.makePerspective(T2-T/2,T2+T/2,Q/2-K2,-Q/2-K2,k,k+10),N.projectionMatrixInverse.copy(N.projectionMatrix).invert();let t=P.getRenderTarget();K.visible=!1;try{P.setRenderTarget(U),P.render(l,N)}finally{K.visible=!0,P.setRenderTarget(t)}return F.copy(d.position),q=u,D=y,n++,C.reflected.value=U.texture,C.mirror.value=1,!0}return{dispose(){O(),U.dispose()},clear:O,capture:V,get captures(){return n}}}function TT(K){if(K.texture==="print")return 20;if(K.name.startsWith("Oak plank"))return 9;if(K.name==="Woven back")return 7;if(K.name==="Eyeglass lens")return 17;if(K.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(K.texture)&&K.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[K.name]||0}var b=(K)=>({value:K});function KT(K){return K.intersectsBox(this.geometry.boundingBox)}async function q1(K,{mobile:X=!1,onProgress:_,entry:T=!1}={}){let Q=new R1({canvas:K,powerPreference:X?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),Y=new X5(68,1,0.021,32),Z=new x0,M=new x0,E=[],H=[],N=Q.extensions.has("EXT_color_buffer_float")||Q.extensions.has("EXT_color_buffer_half_float"),U={type:N?l0:I1,format:O1,depthBuffer:!1},I=0,S=0,W=()=>_?.(Math.round(42*I+38*S));async function G($){return Promise.all([R5(X,$?(L)=>{I=L,W()}:void 0),q5(Q,X,$?(L)=>{S=L,W()}:void 0)])}async function R(){let $=await R5(!0,(L)=>_?.(Math.round(72*L)),!0);return[$,await q5(Q,!0,null,$.images)]}let[{models:F,atlas:C},q]=T?await R():await G(!0);_?.(85);let D=b(new g(1,1,1)),n=b(0),O=b(T?0:1),V=b(C),P=b(0),l=b(new g(...S5.dir)),d=b(new g(...S5.color)),u=b(null),y=b(new r2),k=b(new P0),T2=b(0.36),K2=b(new g(C2,z0,g2)),t=b(V0.map(($)=>new P0($.z,$.width/2,($.top+$.bottom)/2,($.top-$.bottom)/2))),A=X?{MOBILE:1}:{},j={},x=b(1),z=b(0),w=b(0),c=b(0),a=0,p=0;Q.setOpaqueSort(($,L)=>$.renderOrder-L.renderOrder||$.z-L.z||$.material.id-L.material.id);function i($,L,h,{first:r,count:e,lo:Y2,hi:q2},m2,k2,P2){let U2=new t0;U2.attributes=L.attributes,U2.setIndex(h),U2.setDrawRange(r,e),U2.boundingBox=new t2(new g(...Y2),new g(...q2)),U2.boundingSphere=U2.boundingBox.getBoundingSphere(new F1);let O2=new b2(U2,m2);if(O2.matrixAutoUpdate=!1,O2.name=k2.name,O2.renderOrder=P2,k2.moving)H.push(O2);else O2.intersectsFrustum=KT;return $.add(O2),O2}let Z2=[];function v(){for(let[$,{g:L,m:h,ranges:r,proxy:e}]of F.entries()){let Y2=TT(h),q2=Y2===7||Y2===10||Y2===17,m2=Z2[$]??=new v2({defines:A,vertexShader:T1,fragmentShader:K1,side:T5,transparent:q2,depthWrite:!q2,uniforms:{night:z,weather:w,stormLight:c,finishType:b(Y2),reflected:b(null),mirror:b(0),power:x,lighting:D,mode:n,probe:O,reflections:V,sunDir:l,sunColor:d,shadowMap:u,shadowMatrix:y,shadowInfo:k,jitter:P,bounds:K2,sashes:t,albedo:b(h.color),paper:b(q.emulsion),surface:b(Y2===6?q.hills:q[h.texture]||q.emulsion),hasTexture:b(h.texture?1:0),params:b(new P0(h.rough,h.metal,h.bump,h.emit||0))}}),k2=h.name==="Crease"?3:Y2===11||h.name==="Ceiling"?2:Y2===9?1:0;for(let P2 of r){let U2=i(Z,L,L.index,P2,m2,h,k2);if(Y2===5||Y2===6)E.push(B1(U2,X,U.type));if(Y2===5)j.tv=U2;if(Y2===6)j.monitor=U2;if(Y2===15)j.laptop=U2}if(e.length&&Y2!==5&&Y2!==6){let P2=new Z0(e,1),U2=e0(L.attributes.position.array,e,h.moving||h.skip,X?6500:3000);for(let O2 of U2)i(M,L,P2,O2,m2,h,k2)}}}v();let o=new b2(new M5(1,1,1),new v2({vertexShader:Y1,fragmentShader:Q1,side:U1,depthWrite:!1,uniforms:{night:z,weather:w,stormLight:c,lighting:D,bounds:K2,sashes:t,sunDir:l,outdoorGain:T2,hills:b(q.hills),hillsDepth:b(q.hillsdepth),ground:b(q.ground)}}));o.frustumCulled=!1,o.renderOrder=100,Z.add(o),M.add(o.clone());let X2;function I2(){X2?.dispose(),X2=H1(Q,Z,o,H,l.value,X||T),u.value=X2.map,y.value=X2.matrix,k.value=X2.info}I2();let V2=new J5;Z.add(V2);async function a2(){if(!T)return;let[$,L]=await G(!1);if(F.length!==$.models.length||F.some(({m:r},e)=>r.name!==$.models[e].m.name))throw Error("Room tiers do not match");for(let[r,e]of Object.entries(L)){let Y2=q[r];Y2.dispose(),Y2.image=e.image,Y2.anisotropy=e.anisotropy,Y2.needsUpdate=!0}Z.remove(V2);for(let r of[Z,M])for(let e of[...r.children]){if(e.geometry===o.geometry)continue;r.remove(e),e.geometry.dispose()}for(let r of E)r.dispose();E.length=H.length=0,F=$.models,V.value=$.atlas,O.value=1,T=!1,v();let h=p;p=NaN,m0(h),I2(),Z.add(V2)}let i2,o2=new Map;async function W0($){if(T)throw Error("Waiting for the detailed room");if(i2??=F.map(({g:L})=>L.attributes.skyDirect.data.array.slice()),$==="clear")return i2;if(!o2.has($)){let L=await r5($,X,F);o2.clear(),o2.set($,L)}return o2.get($)}function I5($){for(let[L,{g:h}]of F.entries()){let r=h.attributes.skyDirect.data;r.array.set($[L]),r.needsUpdate=!0}a++}let e2=new Y5(1,1,K5),S2=new w2(1,1,{...U,depthBuffer:!0,depthTexture:e2,samples:X?0:2}),T0=new S0(-1,1,1,-1,0,2),R2=new b2(new C0(2,2));R2.frustumCulled=!1;let p2=Array.from({length:5},()=>new w2(1,1,U)),L0=b(10.4),K0=b(0.088),Y0=b(new g),Q0=new v2({vertexShader:G5,fragmentShader:M1,uniforms:{src:b(null),size:b(new h2)},depthTest:!1}),z2=new v2({defines:A,vertexShader:Z1,fragmentShader:_1,uniforms:{depth:b(e2),pixels:b(new h2),tangent:b(new h2),src:b(S2.texture),exposure:L0,glow:K0,sunScreen:Y0,...Object.fromEntries(p2.map(($,L)=>["b"+(L+1),b($.texture)]))},depthTest:!1}),x2=new w2(1,1,{depthBuffer:!1}),X0=b(0),I0=b(null),O0=new v2({defines:A,vertexShader:a5,fragmentShader:e5,depthTest:!1,uniforms:{night:z,weather:w,stormLight:c,elapsed:X0,glassMap:I0,sashes:t,wall:b(C2),eye:b(Y.matrixWorld),picture:b(x2.texture),tangent:z2.uniforms.tangent,pixels:z2.uniforms.pixels,depth:b(e2)}}),O5=V0.map(({width:$,z:L,bottom:h,top:r})=>new t2(new g(C2,h,L-$/2),new g(C2,r,L+$/2))),J0=new Q5,h0=new r2,j0=!1,g0=!1;function M0(){g0=c.value>0,I0.value??=t5(X),R2.material=O0,Q.setRenderTarget(null),Q.render(R2,T0)}let s2=new w2(1,1,U),u0=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],p0=new v2({vertexShader:G5,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:b(S2.texture),weight:b(1)},depthTest:!1,transparent:!0,blending:W1});function m0($){if($===p)return;p=$,a++;let L=Math.cos($),h=Math.sin($);for(let r of H)r.matrix.makeRotationY($),r.matrix.setPosition(E2.x*(1-L)-E2.z*h,0,E2.z*(1-L)+E2.x*h),r.matrixWorldNeedsUpdate=!0}let J=new g;function B(){for(let $ of E)$.clear()}function f($=!0){if(X2.update(p),n.value!==0)return!1;if(!D.value.equals(J))J.copy(D.value),a++;P.value=0;let L=$&&!X,h=!1;for(let r of E)if(r.capture(Q,L?Z:M,Y,a,L))h=!0;return h}let M2=($)=>h5(Q,Z,$,(L)=>{V.value=L,O.value=L?1:0;for(let h of E)h.clear()});function _2($=1){let L=innerWidth*innerHeight,h=X?Math.min(devicePixelRatio,1.18*$,Math.sqrt(425000/L)*$):Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/L))*$,r=Math.max(1,Math.round(innerWidth*h)),e=Math.max(1,Math.round(innerHeight*h));Q.setSize(r,e,!1),S2.setSize(r,e),s2.setSize(r,e),p2.forEach((Y2,q2)=>Y2.setSize(Math.max(1,r>>q2+1),Math.max(1,e>>q2+1))),Y.aspect=innerWidth/innerHeight,Y.updateProjectionMatrix(),z2.uniforms.pixels.value.set(1/r,1/e)}function Q2($){p0.uniforms.weight.value=1/($+1),R2.material=p0,Q.setRenderTarget(s2),Q.autoClear=!1,Q.render(R2,T0),Q.autoClear=!0}function $2($=0,L=!1,h=!1,r=!1){if(X2.update(p),$>0){let[P2,U2]=u0[$],O2=innerWidth,F0=innerHeight;Y.setViewOffset(O2,F0,P2*O2/S2.width,U2*F0/S2.height,O2,F0)}if(P.value=$,!h)Q.setRenderTarget(S2),Q.render(Z,Y);let e=h?s2:S2;if($>0)Y.clearViewOffset();if(L)Q2($),e=s2;if(r)return;z2.uniforms.src.value=e.texture,R2.material=Q0;for(let P2 of p2)Q0.uniforms.src.value=e.texture,Q0.uniforms.size.value.set(1.42/e.width,1.42/e.height),Q.setRenderTarget(P2),Q.render(R2,T0),e=P2;let Y2=Math.tan(Y.fov*Math.PI/360);z2.uniforms.tangent.value.set(Y2*Y.aspect,Y2),Y.updateMatrixWorld();let q2=l.value.clone().multiplyScalar(30).add(Y.position).applyMatrix4(Y.matrixWorldInverse),m2=-q2.z;if(q2.applyMatrix4(Y.projectionMatrix),Y0.value.set(q2.x*0.5+0.5,q2.y*0.5+0.5,m2>0&&Math.max(Math.abs(q2.x),Math.abs(q2.y))<1&&n.value===0?D.value.y:0),R2.material=z2,w.value)J0.setFromProjectionMatrix(h0.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse)),j0=O5.some((P2)=>J0.intersectsBox(P2));let k2=w.value&&(j0||w.value===2);if(k2)x2.setSize(S2.width,S2.height);if(Q.setRenderTarget(k2?x2:null),Q.render(R2,T0),k2)M0()}return _2(),_?.(94),{dynamic:V2,mobile:X,night:z,weather:w,stormLight:c,elapsed:X0,presentRain:M0,get glassVisible(){return j0},get flashing(){return g0||c.value>0},refine:a2,getLight:W0,applyLight:I5,get detailed(){return!T},floating:N,panels:E,screens:j,setChair:m0,get chairAngle(){return p},outdoorGain:T2,camera:Y,target:S2,history:s2,renderer:Q,render:$2,resize:_2,bake:M2,reflect:f,resetReflections:B,lighting:D.value,probe:O,mode:n,exposure:L0,glow:K0,scene:Z,refreshReflections(){a++},restore(){B(),X2.restore(p)},seedHistory(){Q2(0),Q.setRenderTarget(null)}}}function P5({target:K,renderer:X,history:_,exposure:T},Q){if(Q)K=_;let{width:Y,height:Z}=K,M=new Uint16Array(Y*Z*4);X.readRenderTargetPixels(K,0,0,Y,Z,M);let E=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+Z+" +X "+Y+`
`,H=4+4*(Y+Math.ceil(Y/128)),N=new Uint8Array(H*Z),U=new Uint8Array(4*Y),I=0,S=(W)=>G1.fromHalfFloat(W)*T.value;for(let W=Z-1;W>=0;W--){for(let G=0;G<Y;G++){let R=(W*Y+G)*4,F=S(M[R]),C=S(M[R+1]),q=S(M[R+2]),D=Math.max(F,C,q),n=D<0.0000000000000000000000001?-128:Math.floor(Math.log2(D))+1,O=D<0.0000000000000000000000001?0:256*2**-n;U[G]=F*O,U[G+Y]=C*O,U[G+2*Y]=q*O,U[G+3*Y]=n+128}N[I++]=2,N[I++]=2,N[I++]=Y>>8,N[I++]=Y&255;for(let G=0;G<4;G++)for(let R=0;R<Y;R+=128){let F=Math.min(128,Y-R);N[I++]=F,N.set(U.subarray(G*Y+R,G*Y+R+F),I),I+=F}}return new Blob([E,N],{type:"image/vnd.radiance"})}var l2=[["Doorway",0.54,1.5,4.72,-0.545,0,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],YT=l2.length-1;function Z5(K,X){let[,,,,_,,T,Q]=l2[K];if(K===YT)return[_,Math.max(T,2*Math.atan(0.51/X)*180/Math.PI)];let Y=Math.min(1,Math.max(0,(1-X)/0.5)),[Z,M]=Q||[_,T+12];return[_+(Z-_)*Y,T+(M-T)*Y]}var _5="williamjhanlon@icloud.com";var y2=(K)=>document.getElementById(K);function V5(K,X){let _=document.createElement("iframe");return _.title="Will’s portfolio",_.src="./laptop/index.html"+(X?"?project="+X:""),_.onload=()=>{if(_.isConnected&&!K.inert&&K.getClientRects().length&&!y2("postcard").open)_.focus({preventScroll:!0})},K.append(_),_}function C1({sound:K,release:X,restore:_,update:T,preference:Q}){let Y=y2("phone"),Z=y2("postcard"),M=0,E,H=y2("email"),N=y2("copy"),U=y2("copyStatus");H.textContent=_5,y2("write").href="mailto:"+_5+"?subject="+encodeURIComponent("Junior opportunity for Will");function I(){clearTimeout(E),N.querySelector("span").textContent="Copy",N.querySelector("use").setAttribute("href","#icon-copy"),U.className="",U.textContent=""}function S(){let C=window.getSelection(),q=document.createRange();q.selectNodeContents(H),C.removeAllRanges(),C.addRange(q)}N.onclick=async()=>{I();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(_5);else{if(S(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}K.cue("copy"),N.querySelector("span").textContent="Copied",N.querySelector("use").setAttribute("href","#icon-check"),U.className="sr",U.textContent="Email copied",E=setTimeout(I,2400)}catch{S(),U.textContent="Address selected. Use Copy on your device."}};function W(){if(Z.open)return;X(),I(),Z.showModal(),Z.scrollTop=0,K.cue("paper")}function G(){if(Z.close(),!Y.open)_()}for(let C of document.querySelectorAll("[data-contact]"))C.onclick=(q)=>{q.preventDefault(),W()};y2("putDown").onclick=G,Z.onpointerdown=(C)=>{if(C.target!==Z)return;let q=Z.getBoundingClientRect();if(C.clientX<q.left||C.clientX>q.right||C.clientY<q.top||C.clientY>q.bottom)G()},Z.onclose=()=>{K.cue("paper"),I(),T()};function R(){if(Y.open)return;X(),Y.showModal(),V5(Y,M),K.cue("phone")}function F(){if(!Y.open||Y.classList.contains("departing"))return;let C=()=>{Y.classList.remove("departing"),Y.close(),_()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return C();Y.classList.add("departing");let q=Y.getAnimations().find((D)=>D.animationName==="lower");if(q)q.finished.then(C,C);else C()}return y2("putAway").onclick=F,Y.oncancel=(C)=>{C.preventDefault(),F()},Y.onclose=()=>{Y.querySelector("iframe")?.remove(),K.cue("key"),T()},window.addEventListener("message",(C)=>{if(C.origin!==location.origin)return;let q=Y.open?Y:y2("computer");if(q.hidden||C.source!==q.querySelector("iframe")?.contentWindow)return;if(Z.open)return;if(C.data==="leave-laptop")if(Y.open)F();else y2("stand").click();else if(C.data==="sound")Q();else if(C.data==="contact")W();else if(C.data==="key")K.cue("key");else if(Number.isInteger(C.data?.project)&&C.data.project>=0&&C.data.project<=4)M=C.data.project,T(M)}),{contact:W,read:R,get open(){return Z.open||Y.open},get reading(){return Y.open},get current(){return M}}}var S1=(K,X,_)=>K+(X-K)*_,QT=(K)=>Math.atan2(Math.sin(K),Math.cos(K)),P1=(K)=>K*K*(3-2*K),XT=(K)=>K*K*K*(10+K*(6*K-15)),E5=(K)=>document.getElementById(K);function V1(K,{invalidate:X,unlock:_,resetInput:T,portfolio:Q,sound:Y,portable:Z}){let{camera:M,screens:E}=K,H=k0(E.laptop.geometry),N=H.normal,U=H.center.clone().addScaledVector(N,0.375),I=Math.atan2(H.center.x-E2.x,H.center.z-E2.z)-E2.angle,S=new g,W=new g,G=matchMedia("(prefers-reduced-motion: reduce)"),R=document.body,F=E5("computer"),C=E5("deskActions"),q=new A0,D=new g,n=new t2(new g(E2.x-0.31,0.34,E2.z-0.34),new g(E2.x+0.31,1.3,E2.z+0.34)),O="walk",V,P,l,d=E.laptop.material.uniforms.surface,u=d.value,y=0,k=0;async function T2(v){if(!Number.isInteger(v)||v<0||v===k)return;k=v;let o=u;if(v){try{o=await new a0().loadAsync("./laptop/previews/"+v+".webp")}catch{if(k===v)k=y;return}if(v!==k){o.dispose();return}o.colorSpace=u.colorSpace,o.anisotropy=u.anisotropy,o.wrapS=u.wrapS,o.wrapT=u.wrapT}if(d.value!==u)d.value.dispose();if(y=v,d.value=o,K.refreshReflections(),O!=="laptop")X()}let K2=()=>({p:M.position.clone(),yaw:M.rotation.y,pitch:M.rotation.x,fov:M.fov,chair:K.chairAngle});function t(){if(Z())return 0.88;return Math.min(0.79,0.93*M.aspect*H.height/H.width,Math.max(0.48,1-118/innerHeight))}function A(){let v=t()*innerHeight;F.style.width=v*H.width/H.height+"px",F.style.height=v+"px"}function j(v){if(O=v,R.dataset.place=O,C.hidden=O!=="laptop",F.inert=O!=="laptop",F.hidden=O==="walk",O==="laptop")l.focus({preventScroll:!0});else if(O==="walk")l?.remove(),l=null,x(!1)}function x(v){let o=E5("expand");o.setAttribute("aria-pressed",String(v)),o.textContent=v?"Shrink":"Expand",F.classList.toggle("expanded",v)}E5("expand").onclick=()=>{let v=l?.contentDocument,o=v?.querySelector("a[data-page][aria-current]"),X2=o&&v.getElementById(o.hash.slice(1));x(!F.classList.contains("expanded")),X2?.scrollIntoView({behavior:"instant"}),l?.focus()};function z(v){if(v===0)M.position.copy(P.p),M.rotation.set(P.pitch,P.yaw,0,"YXZ"),M.fov=P.fov,K.setChair(P.chair);else{let o=XT(v),X2=1-o;S.set(E2.x-0.08,Math.max(P.p.y,1.46),E2.z-0.14),M.position.copy(P.p).multiplyScalar(X2*X2).addScaledVector(S,2*o*X2).addScaledVector(U,o*o);let I2=1-P1(Math.min(1,v/0.7));W.subVectors(P.p,H.center);let V2=QT(P.yaw-Math.atan2(W.x,W.z)),a2=P.pitch+Math.atan2(W.y,Math.hypot(W.x,W.z));W.subVectors(M.position,H.center),M.rotation.set(-Math.atan2(W.y,Math.hypot(W.x,W.z))+a2*I2,Math.atan2(W.x,W.z)+V2*I2,0,"YXZ");let i2=Math.atan(H.height/(0.75*t()))*360/Math.PI;M.fov=S1(P.fov,i2,P1(o)),K.setChair(S1(P.chair,I,o))}M.updateProjectionMatrix()}function w(v){T(),j("moving"),Y.cue("chair");let o=v?1160:920,X2;V=(I2)=>{X2??=I2;let V2=G.matches?1:Math.min(1,Math.max(0,(I2-X2)/o));if(z(v?V2:1-V2),V2===1)V=null,j(v?"laptop":"walk")},X()}function c(){if(O!=="walk")return;P=K2(),_(),w(!0),A(),l=V5(F,Q.current)}function a(){if(O!=="laptop")return;K.renderer.domElement.focus({preventScroll:!0}),w(!1)}function p(){V=null,P=null,K.setChair(0),j("walk")}function i(v,o){if(V||O==="laptop")return null;M.updateMatrixWorld(),q.setFromCamera({x:2*v/innerWidth-1,y:1-2*o/innerHeight},M);let X2=N.dot(q.ray.direction);if(X2<-0.001){let I2=D.copy(H.center).sub(M.position).dot(N)/X2;if(I2>0&&I2<3){if(q.ray.at(I2,D).sub(H.center),Math.abs(D.dot(H.right))<H.width*0.59&&Math.abs(D.dot(H.up))<H.height*0.67)return"laptop"}}if(!q.ray.intersectBox(n,D))return null;return D.distanceTo(M.position)<3?"chair":null}function Z2(v,o){let X2=(I2)=>Math.min(112,Math.max(26,I2+v));if(O==="walk"){M.fov=X2(M.fov),M.rotation.y+=o,M.updateProjectionMatrix();return}if(P)P.fov=X2(P.fov),P.yaw+=o;if(O==="laptop")z(1);if(Z()||!matchMedia("(max-width:900px),(max-height:620px)").matches)x(!1);A()}return j("walk"),{get state(){return O},get busy(){return!!V},tick:(v)=>V?.(v),preview:T2,sit:c,stand:a,cancel:p,hit:i,resize:Z2}}var D2=(K,X)=>K+Math.random()*(X-K),JT=0.56;function A1(){let K=window.AudioContext||window.webkitAudioContext,X=!!K,_=!1,T,Q,Y,Z,M,E,H,N,U=0,I=0,S,W=!1,G=0.29,R=1,F=-1,C=V0.map(()=>({pan:0,distance:3})),q=()=>T&&X&&!document.hidden;function D(A,j){if(!T.createStereoPanner)return A;let x=T.createStereoPanner();return x.pan.value=j,x.connect(A),x}function n(A,j,x,z,w,c,a,p=Q){let i=T.createGain(),Z2=T.currentTime+w;if(i.gain.setValueAtTime(0,Z2),i.gain.linearRampToValueAtTime(x,Z2+c),i.gain.exponentialRampToValueAtTime(0.00001,Z2+z),j.connect(i).connect(D(p,a)),A.buffer)A.start(Z2,D2(0,E.duration-z));else A.start(Z2);A.stop(Z2+z+0.01)}function O(A,j,x,z,w=0,c=0,a=0.004,p){let i=T.createOscillator(),Z2=T.currentTime+w;i.frequency.setValueAtTime(A,Z2),i.frequency.exponentialRampToValueAtTime(j,Z2+z*0.43),n(i,i,x,z,w,a,c,p)}function V(A,j,x,z,w=0,c=0,a=0.004){let p=T.createBufferSource(),i=T.createBiquadFilter();p.buffer=E,i.type="bandpass",i.frequency.value=A,i.Q.value=j,p.connect(i),n(p,i,x,z,w,a,c)}function P(A,j,x,z,w=M){let c=T.createBufferSource(),a=T.createBiquadFilter(),p=T.createGain(),i=T.createOscillator(),Z2=T.createGain();c.buffer=E,c.loop=!0,a.type="bandpass",a.Q.value=0.82,a.frequency.value=A,i.frequency.value=1/x,Z2.gain.value=j,i.connect(Z2).connect(a.frequency),i.start(),p.gain.value=z,c.connect(a).connect(p).connect(w),c.start(0,D2(0,E.duration))}function l(){if(clearTimeout(H),U||I||!q())return;H=setTimeout(()=>{if(!q())return;let{pan:A,distance:j}=C[Math.random()<0.5?0:1],x=D2(1600,2450),z=D2(0.011,0.019)/(j+1.3);if(O(x,x*D2(1.17,1.34),z,0.24,0,A,0.042,Y),O(x*1.28,x*0.94,z*0.82,0.26,D2(0.13,0.22),A,0.035,Y),Math.random()<0.55)O(x*1.13,x*1.43,z*0.7,0.19,0.34,A,0.025,Y);l()},D2(1e4,26000))}function d(){T=new K({latencyHint:"interactive"}),Q=T.createGain(),Q.gain.value=0;let A=T.createDynamicsCompressor();A.threshold.value=-10,A.knee.value=8,A.ratio.value=6,Q.connect(A).connect(T.destination);for(let[x,z,w]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let c=T.createDelay(0.04),a=T.createGain();c.delayTime.value=x,a.gain.value=z,Q.connect(c).connect(a).connect(D(A,w))}Y=T.createGain(),Y.connect(Q),Z=D(Y,0),M=T.createGain(),M.gain.value=U?1:0.45,M.connect(Z),E=T.createBuffer(1,T.sampleRate*4,T.sampleRate);let j=E.getChannelData(0);for(let x=0;x<j.length;x++)j[x]=D2(-1,1);P(245,82,9.1,0.055),P(960,405,15.4,0.012),P(3410,380,7.2,0.0024),S=T.createGain(),S.connect(Z),S.gain.value=U*0.65,P(350,130,6.4,0.082,S),P(1550,360,11.1,0.05,S),P(4300,540,4.6,0.016,S)}function u(){if(clearTimeout(N),!_||!X||document.hidden)return;try{if(!T)d();if(T.state!=="running")T.resume().catch(()=>{});Q.gain.setTargetAtTime(JT,T.currentTime,0.018),l()}catch{X=!1}}function y(){if(clearTimeout(H),clearTimeout(N),T&&T.state!=="closed")if(Q.gain.setTargetAtTime(0,T.currentTime,0.009),document.hidden)T.suspend().catch(()=>{});else N=setTimeout(()=>T.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?y():u());function k(A){let{x:j,z:x}=A.position,z=A.rotation.y;for(let[p,i]of C.entries()){let Z2=C2-j,v=V0[p].z-x;i.distance=Math.hypot(Z2,v),i.pan=(Z2*Math.cos(z)-v*Math.sin(z))/Math.max(0.3,i.distance)*0.72}if(!q())return;let[w,c]=C,a=Math.min(w.distance,c.distance);if(Z.pan)Z.pan.setTargetAtTime((w.pan*c.distance+c.pan*w.distance)/(w.distance+c.distance),T.currentTime,0.12);Y.gain.setTargetAtTime((W?0.27:1)*(0.56+1.6/(1+a)),T.currentTime,0.25)}function T2(A,j,x){if(!q()||A<=0)return;if(G+=A,G<(j?0.7:0.54)||T.currentTime-F<0.17)return;G=0,F=T.currentTime,R*=-1;let z=R*0.18,w=D2(0.59,0.81)*(j?1.16:1)*(x?0.56:1),c=D2(0.96,1.04),a=x?0.17:1,p=D2(0.066,0.095)*(j?0.72:1);O(103*c,81,w*0.19,0.26,0,z,0.005),O(184*c,173*c,w*0.084,0.157,0.002,z,0.003),O(326*c,320*c,w*0.04*a,0.102,0.001,z,0.002),V(1210,1.3,0.14*w*a,0.042,0,z,0.001),O(131*c,99,w*0.084,0.164,p,z,0.006),V(640,1.1,0.085*w*a,0.052,p,z,0.002)}function K2(A,j=0){if(!q())return;let x=D2(0.89,1.04);if(V(2300,0.64,0.18*x,0.048,0,j,0.001),A==="hat"||A==="crash"||A==="ride"){let z=A==="hat"?0.19:A==="ride"?1.45:2.1;for(let w of[5960,8450,11400])V(w,1.5,x*0.135,z,0,j,0.001);for(let w of[1422,2517,3360,4704,5863])O(w,w*0.998,x*0.021,z*0.8,0,j,0.001)}else{let z={snare:186,high:142,mid:117,low:91,kick:55}[A];if(O(z*1.5,z,x*0.25,0.49,0,j,0.001),O(z*2.2,z*1.61,x*0.14,0.34,0.002,j,0.001),A==="snare")V(3700,0.52,x*0.33,0.34,0.009,j,0.002)}}function t(A){if(!q())return;switch(A){case"entry":{let j=U?1:0.55;V(980,1.6,0.21*j,0.1),O(271,152,0.14*j,0.12,0.035);for(let[x,z]of[392,587.33,783.99].entries())O(z,z,(0.115-x*0.019)*j,1.28,0.09+x*0.105,0.17,0.014),O(z*2.001,z*2,0.021*j,0.55,0.093+x*0.105,0.17,0.008);break}case"chair":V(389,0.83,0.25,0.54,0,-0.14,0.09),V(670,0.65,0.12,0.51,0.17,0.06,0.13),O(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":V(1670,0.55,0.105,0.29,0,0.12,0.07),V(3360,0.72,0.073,0.195,0.086,-0.11,0.02),V(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":V(460,0.6,0.27,0.32,0.02,0,0.076),O(433,660,0.064,0.21,0.075),O(880,880,0.039,0.29,0.14);break;case"copy":O(659,659,0.064,0.24),O(988,988,0.051,0.32,0.067);break;case"key":V(1770,1.3,0.14,0.075),O(481,310,0.067,0.062),O(265,178,0.062,0.08,0.053);break}}return{get enabled(){return X},available:!!K,start(){if(!_)_=!0,u(),t("entry")},toggle(){if(X=!X,X)u(),t("key");else y()},setReading(A){W=A},setWeather(A,j){if(I=j,U=A,!T)return;M.gain.setTargetAtTime(A?1:0.45,T.currentTime,0.32),S.gain.setTargetAtTime(A*0.65,T.currentTime,0.32),l()},thunder(){if(U!==2||!q())return;let A=D2(-0.45,0.45);V(99,1.7,0.56,3.5,0,A,0.12),V(171,1.15,0.27,2.1,0.14,A,0.09),V(68,1.2,0.72,3.4,0.61,-A,0.25)},listen:k,walk:T2,drum:K2,cue:t}}var w0=new g;function L2(K,X,_,T,Q,Y){let Z=2*Math.PI*Q/4,M=Math.max(Y-2*Q,0),E=Math.PI/4;w0.copy(X),w0[T]=0,w0.normalize();let H=0.5*Z/(Z+M),N=1-w0.angleTo(K)/E;if(Math.sign(w0[_])===1)return N*H;else return M/(Z+M)+H+H*(1-N)}class N5 extends M5{constructor(K=1,X=1,_=1,T=2,Q=0.1){let Y=T*2+1;Q=Math.min(K/2,X/2,_/2,Q);super(1,1,1,Y,Y,Y);if(this.type="RoundedBoxGeometry",this.parameters={width:K,height:X,depth:_,segments:T,radius:Q},Y===1)return;let Z=this.toNonIndexed();this.index=null,this.attributes.position=Z.attributes.position,this.attributes.normal=Z.attributes.normal,this.attributes.uv=Z.attributes.uv;let M=new g,E=new g,H=new g(K,X,_).divideScalar(2).subScalar(Q),N=this.attributes.position.array,U=this.attributes.normal.array,I=this.attributes.uv.array,S=N.length/6,W=new g,G=0.5/Y;for(let R=0,F=0;R<N.length;R+=3,F+=2)switch(M.fromArray(N,R),E.copy(M),E.x-=Math.sign(E.x)*G,E.y-=Math.sign(E.y)*G,E.z-=Math.sign(E.z)*G,E.normalize(),N[R+0]=H.x*Math.sign(M.x)+E.x*Q,N[R+1]=H.y*Math.sign(M.y)+E.y*Q,N[R+2]=H.z*Math.sign(M.z)+E.z*Q,U[R+0]=E.x,U[R+1]=E.y,U[R+2]=E.z,Math.floor(R/S)){case 0:W.set(1,0,0),I[F+0]=L2(W,E,"z","y",Q,_),I[F+1]=1-L2(W,E,"y","z",Q,X);break;case 1:W.set(-1,0,0),I[F+0]=1-L2(W,E,"z","y",Q,_),I[F+1]=1-L2(W,E,"y","z",Q,X);break;case 2:W.set(0,1,0),I[F+0]=1-L2(W,E,"x","z",Q,K),I[F+1]=L2(W,E,"z","x",Q,_);break;case 3:W.set(0,-1,0),I[F+0]=1-L2(W,E,"x","z",Q,K),I[F+1]=1-L2(W,E,"z","x",Q,_);break;case 4:W.set(0,0,1),I[F+0]=1-L2(W,E,"x","y",Q,K),I[F+1]=1-L2(W,E,"y","x",Q,X);break;case 5:W.set(0,0,-1),I[F+0]=L2(W,E,"x","y",Q,K),I[F+1]=1-L2(W,E,"y","x",Q,X);break}}static fromJSON(K){return new N5(K.width,K.height,K.depth,K.segments,K.radius)}}var D0=(K)=>document.getElementById(K),H5=0.00074,b0=new g(0.34299999999999997,0.569+11*H5,x1+1.093-0.143),D1=new L1().setFromEuler(new $0(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),MT=matchMedia("(prefers-reduced-motion: reduce)");function _0(K,X,_,T,Q,Y,Z,M){let E=new N5(X,_,T,4,Q),H=E.attributes.normal,N=[];for(let I=0;I<H.count;I++){let S=0.57+0.43*H.getZ(I)+0.24*H.getY(I)-0.22*H.getX(I);N.push(S*0.34,S*0.34,S*0.34)}E.setAttribute("color",new j1(N,3));let U=new b2(E,new A5({vertexColors:!0,color:Y}));return U.position.set(0,Z,M),K.add(U),U}function $1(K,X,_,T,Q,Y){let Z=document.createElement("canvas");Z.width=512,Z.height=Math.round(512*_/X);let M=Z.getContext("2d");M.scale(512/X,512/X),M.translate(X/2,_/2),Y(M);let E=new z1(Z);E.colorSpace=r0;let H=new b2(new C0(X,_),new A5({map:E,transparent:!0}));H.position.set(0,T,Q),K.add(H)}function k1(K,X,_,T){let{camera:Q}=K,Y=new J5;K.dynamic.add(Y);let Z=D0("weatherTag"),M=D0("handset"),E=new A0,H=new g,N=_0(Y,72,166,20,10,8814448,0,-1);_0(Y,72,166,4,2,3157801,0,1),_0(Y,72,166,11,5.5,15590865,0,7),_0(Y,56,23,3,1.5,1649192,57,13),$1(Y,52,18,57,14.6,(O)=>{O.fillStyle="#afdfb9",O.font="bold 5px monospace",O.fillText("W E A T H E R",-23,2,33);for(let V=0;V<3;V++)O.fillRect(15+3*V,3-2*(V+1),2,2*(V+1))});for(let O=-2;O<=2;O++)_0(Y,2,6,1,0.5,6446676,-70,12.6).position.x=O*4;let U=Array.from(document.querySelectorAll("#weather button"),(O,V)=>{let P=28-V*26;_0(Y,58,24,4,2,4670524,P,13);let l=_0(Y,55,21,6,3,16777215,P,16);l.material.userData.key=!0,$1(l,50,21,0,3.1,(u)=>{if(u.fillStyle=u.strokeStyle="#102720",u.font="bold 7px sans-serif",u.fillText(O.textContent,-3,2.5),u.translate(-22,-8),u.scale(0.6666666666666666,0.6666666666666666),u.lineWidth=2,u.lineCap=u.lineJoin="round",u.stroke(new Path2D(O.querySelector("path").getAttribute("d"))),!V)u.beginPath(),u.arc(12,12,4,0,2*Math.PI),u.stroke()});let d=document.createElement("button");return d.setAttribute("aria-label",O.textContent),d.onclick=()=>T(O.dataset.sky||O.id),M.insertBefore(d,D0("returnRemote")),{key:l,button:d,y:P,source:O}}),I=D0("skyStatus");new MutationObserver(()=>D0("remoteStatus").textContent=I.textContent).observe(I,{childList:!0});let S=[];Y.traverse((O)=>{if(O.material)S.push([O.material,O.material.color.clone()])});let W=!1,G=0,R=0;Z.onclick=D0("returnRemote").onclick=_,M.oncancel=(O)=>{O.preventDefault(),_()},M.onclick=(O)=>{if(O.target===M)_()};function F(O){if(W===O)return;if(W=O,R=performance.now(),O)M.showModal();else M.close();X()}function C(O){let V=MT.matches?1:Math.max(0,O-R)/440;R=O,G=W?Math.min(1,G+V):Math.max(0,G-V);let P=G*G*(3-2*G),l=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,d=0.14,u=2*d*Math.tan(Q.fov*Math.PI/360)*l/innerHeight;H.set(0,0,-d).applyQuaternion(Q.quaternion).add(Q.position),Y.position.lerpVectors(b0,H,P),Y.position.y+=0.12*Math.sin(P*Math.PI),Y.quaternion.slerpQuaternions(D1,Q.quaternion,P),Y.scale.setScalar(H5+(u-H5)*P),Y.updateMatrixWorld();for(let{key:k,button:T2,y:K2,source:t}of U){let A=t.getAttribute("aria-pressed")==="true";if(k.material.color.set(A?16034883:14145995),k.position.z=A?15:16,T2.setAttribute("aria-pressed",String(A)),T2.disabled=P!==1,P===1){let j=l*d/(d-u*(k.position.z+3));Object.assign(T2.style,{width:56*j+"px",height:24*j+"px",top:"calc(50% - "+K2*j+"px)"})}}let y=K.night.value*(1-P);for(let[k,T2]of S){let K2=k.color;if(!k.userData.key)K2.copy(T2);K2.r*=1-0.58*y,K2.g*=1-0.77*y,K2.b*=1-0.91*y}return G!==Number(W)}function q(O){H.set(0,83,19).multiplyScalar(H5).applyQuaternion(D1).add(b0).project(Q);let V=(H.x+1)*innerWidth/2,P=(1-H.y)*innerHeight/2-14;if(Z.hidden=W||G>0||Q.position.y<0.86||Q.position.x<b0.x||Q.position.distanceTo(b0)>2.35||Math.abs(H.z)>1||V<12||V>innerWidth-12||P<120||P>innerHeight-74,Z.hidden)return;Z.style.left=Math.max(85,Math.min(innerWidth-85,V))+"px",Z.style.top=P+"px",Z.classList.toggle("targeted",O&&D(innerWidth/2,innerHeight/2))}function D(O,V){if(Z.hidden||!Z.getClientRects().length)return!1;let P=Z.getBoundingClientRect();return O>=P.left&&O<=P.right&&V>=P.top&&V<=P.bottom}function n(O,V){if(G||Q.position.y<b0.y)return!1;return E.setFromCamera({x:2*O/innerWidth-1,y:1-2*V/innerHeight},Q),E.intersectObject(N,!1).length>0}return C(0),{set:F,update:C,positionTag:q,hit:n,hitLabel:D}}function ZT(){let K=new $0(0,E0.yaw,0),X=new g(...E0.origin),_={...E0.drums,...E0.cymbals,kick:[0.018,0.227,0.119,0.122,Math.PI/2,0]};return Object.entries(_).map(([T,[Q,Y,Z,M,E,H]])=>{let N=T in E0.cymbals?new $0(E,0,H):new $0(E,H,0,"YXZ"),U=new g(0,1,0).applyEuler(N).applyEuler(K),I=new g(Q,Y,Z).applyEuler(K).add(X);if(T in E0.drums)I.addScaledVector(U,0.0125);let S=new D5().setFromNormalAndCoplanarPoint(U,I);return{center:I,plane:S,name:T,r:M}})}function w1({camera:K,screens:X,scene:_}){let T=k0(X.tv.geometry),Q=new D5().setFromNormalAndCoplanarPoint(T.normal,T.center),Y=document.getElementById("tvMail"),Z=0,M=0;new ResizeObserver(([R])=>{Z=R.target.offsetWidth,M=R.target.offsetHeight}).observe(Y);let E=ZT(),H=new A0,N=new g,U=[];H.far=2.6;let I=H.ray;function S(R,F){if(K.updateMatrixWorld(),H.setFromCamera({x:2*R/innerWidth-1,y:1-2*F/innerHeight},K),!U[0]?.parent)U=_.children.filter((D)=>D.name==="Black glass");if(H.intersectObjects(U,!1).length)return"phone";if(Q.distanceToPoint(K.position)>0&&I.intersectPlane(Q,N)){if(N.sub(T.center),Math.abs(N.dot(T.right))<T.width*0.5&&Math.abs(N.dot(T.up))<T.height*0.5)return"postcard"}let C=1/0,q=null;for(let{plane:D,center:n,name:O,r:V}of E){if(!I.intersectPlane(D,N))continue;let P=I.origin.distanceTo(N);if(P<C&&N.distanceTo(n)<V+0.017)C=P,q=O}return q}function W(R){let C=Q.distanceToPoint(K.position)/T.center.distanceTo(K.position);N.copy(T.center).addScaledVector(T.up,T.height/2).project(K);let q=(N.x+1)*innerWidth*0.5,D=(1-N.y)*innerHeight*0.5-12;if(Y.hidden=C<0.38||N.z>1||N.z<-1||q<96||q>innerWidth-96||D<115||D>innerHeight-90,Y.classList.toggle("targeted",!Y.hidden&&R&&Math.abs(q-innerWidth/2)<=Z/2&&D>=innerHeight/2&&D-M<=innerHeight/2),Y.hidden)return;Y.style.left=q+"px",Y.style.top=D+"px"}function G(R,F){let C=document.createElement("span");C.className="strike",C.style.left=R+"px",C.style.top=F+"px",document.getElementById("stage").append(C),setTimeout(()=>C.remove(),350)}return{hit:S,positionTag:W,strike:G}}var m=(K)=>document.getElementById(K),F2=m("room"),B2=document.body,j2=new URLSearchParams(location.search),N0=(K,X,_)=>Math.min(Math.max(K,X),_),b1=(K)=>String(K).padStart(2,"0"),d2=j2.has("fast"),v1=j2.has("clean"),_T=!j2.has("view")&&!d2&&!v1,B5=matchMedia("(prefers-reduced-motion: reduce)"),f0=matchMedia("(pointer:coarse)"),H0=j2.has("mobile")||!j2.has("quality")&&(f0.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),y1=matchMedia("(max-width:760px), (max-height:550px)"),U5=()=>H0||f0.matches||y1.matches,W2=()=>document.pointerLockElement===F2,f1=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),x5=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),N2=A1(),u2=m("stage"),$5=m("enter"),h1=m("loadStatus"),U0=!1,f2=!1,s,L5=!1,g1,B0,z5,u1,J2=C1({sound:N2,preference:k5,release(){if(!J2.open)L5=W2();v0(),g1?.(),B0?.(!0)},restore(){if(L5)w5();L5=!1},update(K){if(K!==void 0)s?.preview(K);else if(!J2.open)u1?.();B0?.()}});function p1(){B2.classList.toggle("portable",U5()),m("projects").querySelector("use").setAttribute("href",U5()?"#icon-phone":"#icon-pc")}p1();for(let K of[y1,f0])K.addEventListener("change",p1);function W5(){for(let K of document.querySelectorAll("[data-sound]")){K.hidden=!N2.available,K.setAttribute("aria-pressed",String(N2.enabled)),K.title=N2.enabled?"Mute sound (M)":"Turn on sound (M)",K.querySelector("use").setAttribute("href",N2.enabled?"#icon-audio":"#icon-quiet");let X=K.querySelector("span");if(X)X.textContent=N2.enabled?"Sound on":"Sound off"}if(f2)h1.textContent=x5?"Opens in fullscreen"+(N2.enabled?" with sound":""):N2.enabled?"Opens with sound":"Explore with sound off"}function k5(){N2.toggle(),B0?.(),W5()}for(let K of document.querySelectorAll("[data-sound]"))K.onclick=k5;W5();function v0(){if(W2())document.exitPointerLock()}function m1(){if(f1()||!x5)return;let K=document.documentElement;try{if(K.requestFullscreen)K.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else K.webkitRequestFullscreen?.()}catch{}}function w5(){if(f0.matches||W2()||H0)return;if(!F2.requestPointerLock){B2.classList.add("drag");return}try{F2.requestPointerLock()?.catch(()=>B2.classList.add("drag"))}catch{B2.classList.add("drag")}}function y0(K=!0){if(J2.open)return;let X=!U0;if(U0=!0,B2.classList.add("entered"),f2)u2.inert=!1,m("loading").inert=!0,F2.focus({preventScroll:!0});if(X)N2.start();if(K&&f2)w5();if(X)m1(),W5(),z5?.()}m("projects").onclick=(K)=>{if(K.metaKey||K.ctrlKey||K.shiftKey||K.altKey)return;if(K.preventDefault(),y0(!1),!f2||U5())J2.read();else s.sit()};m("pocket").onclick=()=>J2.read();function j5(K){f2=K,u2.inert=!U0||!f2,m("loading").inert=U0&&f2,B2.classList.remove("failed"),B2.classList.toggle("loaded",f2),$5.disabled=!f2,$5.onclick=()=>y0(),$5.querySelector("span").textContent=f2?"Enter room":"Restoring room",W5()}async function B3(K){let X=s5(),_=j2.has("entry")||!d2&&!j2.has("quality")&&X.slow,T=await q1(F2,{mobile:H0,onProgress:K,entry:_});T.network=X;let{camera:Q,renderer:Y,lighting:Z}=T;window.engine=T,T.toRadiance=(J)=>P5(T,J);let M=Y.getContext(),E=M.getExtension("WEBGL_debug_renderer_info"),H=!j2.has("quality")&&E&&/swiftshader|llvmpipe/i.test(M.getParameter(E.UNMASKED_RENDERER_WEBGL)),N=d2||H?0:H0?navigator.deviceMemory<=2?3:5:8,U=0,I=0,S=d2,W=!0,G=0,R=!0,F=null,C,q=[0,0],D=0,n=0,O=0,V=0,P=1,l=0,d=0,u=!1,y=new Set,k=new Map,T2=m("stick");function K2(){if(clearTimeout(O),!n&&!document.hidden&&!u&&!J2.reading)n=requestAnimationFrame(m0)}function t(){W=!0,K2()}u1=K2;function A(){y.clear(),q=[0,0],k.clear(),C=null,D=0,T2.firstElementChild.style.transform=""}s=V1(T,{invalidate:t,unlock:v0,resetInput:A,portfolio:J2,sound:N2,portable:U5});let j=w1(T),x=k1(T,t,()=>p("remote"),(J)=>{if(N2.cue("key"),J==="night")O0();else J0(J)});g1=()=>{A(),p(null)},B0=(J=J2.open||s.state==="laptop")=>{N2.setReading(J),N2.listen(Q)};let z=T.screens.tv.material.uniforms.power,w=!1,c;if(_T&&!B5.matches)z.value=0;z5=()=>{if(w=z.value===0,!H0&&!f0.matches&&!J2.open)o();A(),B0(),t()};let a=[["settings","lights"],["help","guide"],["viewName","list"]];function p(J){F=F===J?null:J,x.set(F==="remote");for(let[B,f]of a)m(B).setAttribute("aria-expanded",String(B===F)),m(f).hidden=B!==F;if(B2.classList.toggle("open",!!F),F)v0(),A(),B2.classList.remove("hide")}a.forEach(([J])=>m(J).onclick=()=>p(J)),m("hud").addEventListener("click",(J)=>{if(J.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))N2.cue("key")});function i(J){if(A(),s.cancel(),I=0,G=(J+l2.length)%l2.length,G!==0)w=!1,z.value=1;let[B,f,M2,_2,,Q2]=l2[G],[$2,$]=Z5(G,Q.aspect);R=!0,Q.position.set(f,M2,_2),Q.rotation.set(Q2,$2,0,"YXZ"),Q.fov=$,Q.updateProjectionMatrix(),m("viewName").innerHTML="<i>"+b1(G+1)+"</i><span>"+B+"</span>",Array.from(m("list").children).forEach((L,h)=>L.classList.toggle("chosen",h===G)),p(null),t()}for(let[J,[B]]of l2.entries()){let f=document.createElement("button");f.innerHTML="<i>"+b1(J+1)+"</i>"+B,f.onclick=()=>i(J),m("list").append(f)}m("prev").onclick=()=>i(G-1),m("next").onclick=()=>i(G+1),window.view=(J,B=!0)=>{if(i(J),B){if(!d2)T.reflect();T.render(),W0(),B0()}W=!1,S=d2||B,U=performance.now(),window.converged=!1};function Z2(J,B){if(u2.inert||J2.open||F||s.busy||s.state==="laptop"||!(J||B))return;R=!1,Q.rotation.y-=J*0.00214*Q.fov/60,Q.rotation.x=N0(Q.rotation.x-B*0.00214*Q.fov/60,-1.536,1.536),t()}function v(J){if(u2.inert||J2.open||s.busy||s.state==="laptop")return;Q.fov=N0(Q.fov+J,26,112),Q.updateProjectionMatrix(),t()}function o(){m("hint").classList.add("show"),setTimeout(()=>m("hint").classList.remove("show"),8000)}let X2=!1;function I2(){if(s.state!=="walk"||u2.inert||J2.open)return;X2=W2(),p(null),s.sit()}function V2(){if(s.state!=="laptop"||J2.open)return;if(s.stand(),X2)w5();X2=!1}m("sit").onclick=m("nearChair").onclick=I2,m("stand").onclick=V2;let a2=m("tvMail");function i2(J,B){if(u2.inert||J2.open||F||s.busy||s.state==="laptop")return null;if(W2()){if(a2.classList.contains("targeted")&&!B2.matches(".hide,.clean"))return"postcard";J=innerWidth/2,B=innerHeight/2}if(x.hit(J,B)||W2()&&x.hitLabel(J,B))return"remote";return s.hit(J,B)||j.hit(J,B)}function o2(J,B){let f=i2(J,B);if(f==="remote")p("remote");else if(f==="chair"||f==="laptop")I2();else if(f==="phone")J2.read();else if(f==="postcard")J2.contact();else if(f){if(W2())J=innerWidth/2,B=innerHeight/2;j.strike(J,B),N2.drum(f,J/innerWidth-0.5)}else if(!W2())y0()}function W0(){j.positionTag(W2()),x.positionTag(W2());let J=i2(innerWidth/2,innerHeight/2);B2.classList.toggle("chair-near",J==="chair"),B2.classList.toggle("aimed",!!J)}F2.onpointerdown=a2.onpointerdown=(J)=>{if(u2.inert||J2.open||J.button!==0)return;if(F){p(null);return}if(s.busy||s.state==="laptop")return;if(W2())return o2(J.clientX,J.clientY);if(k.set(J.pointerId,{x:J.clientX,y:J.clientY,startX:J.clientX,startY:J.clientY,moved:!1,mail:J.currentTarget===a2}),k.size>1)for(let B of k.values())B.moved=!0;F2.setPointerCapture(J.pointerId),C=J.pointerId},F2.onpointermove=(J)=>{if(W2())return;let B=k.get(J.pointerId);if(!B){if(J.pointerType==="mouse")F2.classList.toggle("hit",!!i2(J.clientX,J.clientY));return}let f=J.clientX-B.x,M2=J.clientY-B.y;if(B.x=J.clientX,B.y=J.clientY,Math.hypot(B.x-B.startX,B.y-B.startY)>5)B.moved=!0;if(k.size===2){let[_2,Q2]=k.values(),$2=Math.hypot(_2.x-Q2.x,_2.y-Q2.y);if(D)v((D-$2)*0.13);D=$2;return}if(C===J.pointerId&&B.moved)Z2(f,M2)};function I5(J){let B=k.get(J.pointerId);if(k.delete(J.pointerId),D=0,C=k.keys().next().value,!B||B.moved||J.type!=="pointerup"||W2())return;if(B.mail)J2.contact();else o2(J.clientX,J.clientY)}F2.onlostpointercapture=F2.onpointerup=F2.onpointercancel=I5;let e2=!0,S2=0;document.addEventListener("mousemove",(J)=>{if(W2()&&!e2&&performance.now()>=S2)Z2(J.movementX,J.movementY)}),document.addEventListener("pointerlockchange",()=>{if(B2.classList.toggle("locked",W2()),k.clear(),y.clear(),W2()){if(e2)S2=performance.now()+200;e2=!1,B2.classList.remove("drag")}else S2=0;W0()}),document.addEventListener("pointerlockerror",()=>{B2.classList.add("drag")}),F2.onwheel=(J)=>{J.preventDefault(),v(J.deltaY*0.024)},T2.onpointerdown=(J)=>{if(u2.inert||J2.open||s.state!=="walk")return;T2.setPointerCapture(J.pointerId),T2.onpointermove(J)},T2.onpointermove=(J)=>{if(!T2.hasPointerCapture(J.pointerId))return;let B=T2.getBoundingClientRect(),f=J.clientX-B.x-B.width*0.5,M2=J.clientY-B.y-B.height*0.5,_2=Math.max(31,Math.hypot(f,M2));q=[f/_2,M2/_2],T2.firstElementChild.style.transform="translate("+31*f/_2+"px,"+31*M2/_2+"px)",K2()},T2.onlostpointercapture=()=>{q=[0,0],T2.firstElementChild.style.transform=""};function T0(){if(!f1())m1();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}m("full").onclick=T0,m("full").hidden=!x5,m("hdr").hidden=!T.floating;let R2=[...document.querySelectorAll("input")];function p2(){R2[1].disabled=!!(T.night.value||T.weather.value),R2.forEach((J,B)=>{let f=J.disabled?0:J.value;if(J.previousElementSibling.textContent=f+(B===3?" EV":"%"),B<3)Z.setComponent(B,f/100);else T.exposure.value=6*2**Number(J.value)}),t()}R2.forEach((J)=>J.oninput=p2);function L0(J){T.mode.value=J,document.querySelectorAll("[data-mode]").forEach((B)=>B.classList.toggle("chosen",+B.dataset.mode===J)),p2()}document.querySelectorAll("[data-mode]").forEach((J)=>J.onclick=()=>L0(+J.dataset.mode));let K0,Y0=0,Q0=1/0,z2=!1,x2=m("skyStatus"),X0=m("details");function I0(){if(T.detailed)return Promise.resolve();if(!K0)X0.hidden=!0,K0=T.refine().then(()=>{t()}).catch((J)=>{throw K0=null,X0.hidden=!1,J});return K0}X0.onclick=async()=>{x2.textContent="Loading full detail…";try{await I0(),x2.textContent=""}catch{x2.textContent="Still using the smaller room. Try again."}};function O0(){T.night.value=1-T.night.value,m("night").setAttribute("aria-pressed",String(!!T.night.value)),T.resetReflections(),N2.setWeather(T.weather.value,T.night.value),p2()}m("night").onclick=O0;let O5=["clear","rain","storm"];async function J0(J){let B=O5.indexOf(J);if(B<0)return;let f=++Y0;if(x2.textContent="",T.weather.value===B)return;try{if(x2.textContent=T.detailed?"Loading light…":"Loading the full room and lighting…",await I0(),f!==Y0)return;let M2=await T.getLight(J);if(f!==Y0)return;T.applyLight(M2),T.weather.value=B,T.elapsed.value=T.stormLight.value=0,Q0=B===2?performance.now()+8200:1/0,z2=!1,N2.setWeather(B,T.night.value);for(let _2 of document.querySelectorAll("[data-sky]"))_2.setAttribute("aria-pressed",String(_2.dataset.sky===J));R2[0].value=[30,55,61][B],R2[1].value=B?0:100,R2[3].value=[-0.1,0.2,0.3][B],x2.textContent="",p2()}catch(M2){if(f===Y0)x2.textContent="Couldn’t load this weather. Tap to retry.";console.warn(M2)}}document.querySelectorAll("[data-sky]").forEach((J)=>J.onclick=()=>J0(J.dataset.sky)),m("reset").onclick=()=>{if(T.night.value)O0();R2.forEach((J,B)=>{if(!T.weather.value||B===2)J.value=J.defaultValue}),L0(0),J0("clear")},B5.addEventListener("change",()=>{T.stormLight.value=0,t()});function h0(J,B){let f=URL.createObjectURL(J),M2=document.createElement("a");M2.href=f,M2.download="Room-"+l2[G][0]+"."+B,M2.click(),setTimeout(()=>URL.revokeObjectURL(f),9000)}m("save").onclick=()=>{T.render(0,!1,I>0),F2.toBlob((J)=>h0(J,"png"))},m("hdr").onclick=()=>{if(I===0)T.render();h0(P5(T,I),"hdr")},window.onkeydown=(J)=>{if(J.ctrlKey||J.altKey||J.metaKey)return;let B=J.key.toLowerCase();if(B==="m"&&!J.repeat&&N2.available)return k5();if(J2.open||F==="remote")return;if(u2.inert){if(f2&&!J.repeat&&B==="enter"&&(J.target===B2||J.target===F2))J.preventDefault(),y0();return}if(J.target instanceof HTMLInputElement&&B.startsWith("arrow"))return;if((J.target instanceof HTMLButtonElement||J.target instanceof HTMLAnchorElement)&&(B===" "||B==="enter"))return;if(B.startsWith("arrow")||B===" ")J.preventDefault();if(J.repeat)return;if(B==="escape"){if(s.state==="walk")p(null),v0();return}if(B==="c"&&!s.busy)return J2.contact();if((B==="b"||B===" ")&&s.state==="laptop")return V2();if(s.busy||s.state==="laptop")return;if(B==="f")return T0();if(B===" ")return I2();if(B==="enter"){if(W2())o2(0,0);else y0();return}if(B==="0")return i(9);if(/^[1-9]$/.test(B))return i(Number(B)-1);if(s.state==="walk"){if(B==="tab"&&!J.shiftKey&&(W2()||J.target===F2||J.target===B2)&&(!F||F==="help")){if(J.preventDefault(),p("help"),!F)m("help").focus();return}if(B==="l")return p("settings");if(B==="?")return p("help");if(B==="h"){p(null),B2.classList.toggle("hide");return}}if(!F&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(B))y.add(B),K2()},window.onkeyup=(J)=>y.delete(J.key.toLowerCase()),window.onblur=A;let j0=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,C2,2.17,3.51],[1.55,3.5,4.54,g2],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function g0(J){let B=(O2)=>Number(y.has(O2)),f=B("arrowright")-B("arrowleft"),M2=B("arrowdown")-B("arrowup"),_2=y.has("shift");if(_2&&(f||M2))Z2(J*f*732,J*M2*620);let Q2=B("d")-B("a")+q[0]+(_2?0:f),$2=B("s")-B("w")+q[1]+(_2?0:M2),$=B("e")-B("q");if(s.state!=="walk"||!(Q2||$||$2))return;if(Q2||$2)m("hint").classList.remove("show");R=!1;let L=Q.position,h=Q.rotation.y,r=Math.cos(h),e=Math.sin(h),Y2=(y.has("shift")?2.22:1.16)*J/Math.max(1,Math.hypot(Q2,$2)),q2=N0(L.x+(Q2*r+$2*e)*Y2,0.204,C2-0.221),m2=N0(L.z+($2*r-Q2*e)*Y2,0.19,g2-0.195),k2=L.x,P2=L.z,U2=(O2,F0)=>j0.some(([c1,l1,d1,i1])=>O2>c1&&O2<l1&&F0>d1&&F0<i1);if(!U2(q2,L.z))L.x=q2;if(!U2(L.x,m2))L.z=m2;L.y=N0(L.y+$*0.84*J,0.73,1.93),N2.walk(Math.hypot(L.x-k2,L.z-P2),y.has("shift"),L.z<1.33&&L.x>1.94),W=!0}function M0(){let J=Q.aspect,[B,f]=Z5(G,J);T.resize(P);let[M2,_2]=Z5(G,Q.aspect);s.resize(_2-f,R?M2-B:0,J),t()}window.onresize=M0;function s2(){A(),cancelAnimationFrame(n),n=V=0,clearTimeout(O)}document.addEventListener("visibilitychange",()=>document.hidden?s2():t()),F2.addEventListener("webglcontextlost",(J)=>{J.preventDefault(),u=!0,v0(),s2(),j5(!1),m("progressValue").textContent="",h1.textContent="Restoring the display…"}),F2.addEventListener("webglcontextrestored",()=>{u=!1,T.restore(),M0(),j5(!0)});let u0=H?1:navigator.deviceMemory<=2?1:navigator.deviceMemory<=4?1.35:1.8;function p0(J){if(!H0||!U||w||J>400||J<=0||s.state==="laptop")return;if(l=J>46?l+1:Math.max(0,l-1),d=J<24?d+1:Math.max(0,d-3),l>=12&&P>0.62)P=Math.max(0.62,P*0.82),d=l=0,M0();else if(d>=60&&P<u0)P=Math.min(u0,P*1.18),d=l=0,M0()}function m0(J){if(n=0,J2.reading){V=0;return}let B=U0&&T.weather.value>0&&!B5.matches;if(B){T.elapsed.value=J*0.001;let Q2=J-Q0;if(T.stormLight.value=Q2>=0&&Q2<1300?Math.sin(Math.PI*Math.sqrt(Q2/1300))**2:0,Q2>=1650&&!z2)N2.thunder(),z2=!0;if(Q2>4100)Q0=J+14000+Math.random()*18000,z2=!1}let f=V?J-V:16,M2=Math.min(0.066,f*0.001);if(w){c??=J;let Q2=B5.matches||s.busy?1:N0((J-c-440)/870,0,1);if(z.value!==Q2)z.value=Q2,W=!0;w=Q2<1}if(s.busy)s.tick(J),W=!0;else if(!u2.inert&&!J2.open&&!F)g0(M2);let _2=W&&x.update(J);if(W){if(U0)B0();if(p0(J-U),!d2)T.reflect(!1);T.render(),W0(),U=J,I=0,window.converged=!1,S=d2,W=!1}else if(!S&&J-U>=185){let Q2=T.reflect();if(S=!0,Q2)T.render()}else if(S&&I<N&&J-U>=205){if(!I)T.seedHistory();else T.render(I,!0);I++}else if(B&&s.state==="walk"&&!J2.open&&window.converged){if(T.glassVisible||T.flashing)T.presentRain()}if(_2)W=!0;if(window.converged=!w&&S&&I===N,w||s.busy||y.size||q[0]||q[1]||W)V=J,K2();else if(V=0,!window.converged){let Q2=(S?205:185)-(performance.now()-U);if(Q2>1)O=setTimeout(K2,Q2);else K2()}else if(B&&s.state==="walk"&&!J2.open&&(T.glassVisible||T.weather.value===2))O=setTimeout(K2,H?120:H0?45:25)}if(j2.has("night"))O0();if(i(N0(parseInt(j2.get("view"))||0,0,l2.length-1)),p2(),!d2)T.reflect(!1);if(T.render(),W0(),W=!1,U=performance.now(),j5(!0),U0)z5();if(s.preview(J2.current),B2.classList.toggle("locked",W2()),v1)B2.classList.add("clean");if(window.ready=window.completeFrame=!0,_){if(X0.hidden=!X.saveData,!X.saveData)setTimeout(()=>I0().catch(()=>{}),200)}if(j2.has("weather"))J0(j2.get("weather"))}export{B3 as start};
