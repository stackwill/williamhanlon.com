import{$ as x2,A as m5,B as k0,C as T0,D as q1,E as M0,F as c5,G as L1,H as O1,I as t0,J as l5,K as d5,L as A5,M as V5,N as k2,O as d0,P as Q5,Q as j1,R as Y5,S as M5,W as R0,a as B1,aa as a0,b as T5,ba as X5,c as U1,ca as q0,d as n0,da as v5,e as u5,ea as S0,f as G5,fa as N1,g as O0,ga as y5,h as F0,ha as F1,i as W1,ia as e0,j as K5,ja as q2,k as c0,ka as z0,l as l0,la as p2,m as w5,ma as z1,n as b5,na as C0,o as I1,oa as C5,p as _1,pa as Z2,q as p5,r as r0,ra as _0,s as u2,t as $1,u,v as G0,w as z2,x as e2,y as V0,z as J5}from"./three.js?v=p3ja4nr3";var S2=384,a2=128,I0=S2+2*a2,l2=[0.27,0.73].flatMap((T)=>[0.17,0.5,0.84].map((X)=>[+(q2*T).toFixed(3),1.22,+(p2*X).toFixed(3)])),R2=[0.03,0.09,0.2,0.38,0.62];function O5(T,X=1){let _=new d0(T,S2*l2.length/X,I0/X,b5,w5);return _.internalFormat="RGB9_E5",_.minFilter=_.magFilter=O0,_.generateMipmaps=!1,_.needsUpdate=!0,_}var i1=(T,X)=>{let _=new Uint32Array(X);for(let K=0;K<X;K++){let Y=Math.max(0,T[K*4]),Q=Math.max(0,T[K*4+1]),Z=Math.max(0,T[K*4+2]),M=Math.max(Y,Q,Z,0.000001),N=Math.max(-16,Math.floor(Math.log2(M)))+16,B=2**(N-24);if(Math.round(M/B)>511)N++,B*=2;_[K]=(N<<27|Math.round(Z/B)<<18|Math.round(Q/B)<<9|Math.round(Y/B))>>>0}return _};async function f5(T,X,_,K){let Y=new z2(S2*l2.length,I0,{type:c0,depthBuffer:!1}),Q=new k2(new R0(2,2),new x2({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new u2},tile:{value:1},size:{value:_}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));Q.frustumCulled=!1;let Z=new q0(-1,1,1,-1,0,2),M=Q.material.uniforms,N=Y.width*I0,B=new y5(_,{type:l0,generateMipmaps:!0,minFilter:F0}),E;K(null);for(let U=0;U<2;U++){for(let[S,I]of l2.entries()){console.info("Pass",U+1,"probe",S+1);let G=new v5(0.05,32,B);G.position.set(...I),G.update(T,X),M.src.value=B.texture;for(let[F,O]of R2.entries()){let R=F?a2:S2,C=S*S2+(F?(F-1)%2*a2:0),D=F?S2+Math.floor((F-1)/2)*a2:0;M.alpha.value=O,M.tile.value=R,M.origin.value.set(C,D),Y.viewport.set(C,D,R,R),Y.scissor.set(C,D,R,R),Y.scissorTest=!0;let k=T.autoClear;T.autoClear=!1,T.setRenderTarget(Y),T.render(Q,Z),T.setRenderTarget(null),T.autoClear=k}}let W=new Float32Array(N*4);T.readRenderTargetPixels(Y,0,0,Y.width,I0,W),E=i1(W,N),K(O5(E))}return E}function o0(T,X){let _=new Int32Array(X).fill(-1),K=new Int32Array(X).fill(-1);for(let Y=0;Y<T.length;Y+=3)for(let Q=0;Q<3;Q++){let Z=T[Y+Q],M=T[Y+(Q+1)%3],N=T[Y+(Q+2)%3],B=Math.min(M,N),E=Math.max(M,N);if(E<Z){if(K[Z]<0||B>_[Z]||B===_[Z]&&E>K[Z])_[Z]=B,K[Z]=E}else if(B<Z&&K[Z]<0)_[Z]=Math.max(_[Z],B)}for(let Y=0;Y<X;Y++){if(_[Y]<0)_[Y]=Y-1;if(K[Y]<0)K[Y]=_[Y]}return{a:_,b:K}}var h5=(T,X,_)=>{let K=T[X]|T[_+X]<<8;return K>>>1^-(K&1)};function o1(T,{a:X,b:_}){let K=T.length/2,Y=new Int32Array(K);for(let Q=0;Q<K;Q++)Y[Q]=(Q?Y[X[Q]]+Y[_[Q]]>>1:0)+h5(T,Q,K);return Y}function s0(T,X,_,{steps:K,turns:Y}){let Q=new Uint16Array(12*X);for(let N=0;N<12;N+=4){let[B,E,U,W]=[0,0,0,0].map(()=>o1(T(2*X),_));for(let S=0,I=N;S<X;S++,I+=12)Q[I]=Math.min(65535,(E[S]+B[S])*257/K+0.5),Q[I+1]=Math.min(65535,B[S]*257/K+0.5),Q[I+2]=Math.min(65535,(U[S]+B[S])*257/K+0.5),Q[I+3]=Math.min(65535,W[S]*257/Y+0.5)}return Q}var s1=0.002;function n1(T,X,_){let K=X%_?T[X-1]:0,Y=X>=_?T[X-_]:0,Q=X%_&&X>=_?T[X-_-1]:0;return Q>=Math.max(K,Y)?Math.min(K,Y):Q<=Math.min(K,Y)?Math.max(K,Y):K+Y-Q}function g5(T,X,_,K){let[Y,Q,Z]=[0,0,0].map(()=>{let E=T(2*X),U=new Int32Array(X);for(let W=0;W<X;W++)U[W]=n1(U,W,_)+h5(E,W,X);return U}),M=-16*K,N=Float32Array.from({length:32*K},(E,U)=>Math.max(0,2**((U+M)/K)-s1)),B=new Uint32Array(X);for(let E=0;E<X;E++){let U=N[Y[E]-M],W=N[Y[E]+Q[E]-M],S=N[Y[E]+Z[E]-M],I=Math.max(W,U,S,0.000001),G=Math.max(-16,Math.floor(Math.log2(I)))+16,F=2**(24-G);if(Math.round(I*F)>511)G++,F*=0.5;B[E]=(G<<27|Math.round(S*F)<<18|Math.round(U*F)<<9|Math.round(W*F))>>>0}return B}async function i5(T){let X=await fetch(T);if(!X.ok)throw Error("Could not load "+T+" ("+X.status+")");return X}function r1(){return new Promise((T,X)=>{let _=new URL("./model-worker.js",import.meta.url);_.search=new URL(import.meta.url).search;let K=new Worker(_,{type:"module"});K.onmessage=(Y)=>{K.terminate(),T(Y.data)},K.onerror=(Y)=>{K.terminate(),X(Error(Y.message||"Could not build the room"))}})}function o5(){let T=navigator.connection,X=performance.getEntriesByType("resource").filter((Q)=>Q.transferSize>0&&Q.encodedBodySize>30000&&Q.responseEnd>Q.responseStart&&/\/(three\.js|poster[^/]*|doorway-[^/]*)($|\?)/.test(Q.name)),_=X.reduce((Q,Z)=>Q+Z.encodedBodySize,0),K=X.reduce((Q,Z)=>Q+Z.responseEnd-Z.responseStart,0),Y=K?_*0.008/K:T?.downlink;return{mbps:Y,saveData:!!T?.saveData,slow:!!T?.saveData||Y<8||!K&&/2g|3g/.test(T?.effectiveType)}}async function s5(T,X){let _=await i5(T),K=Number(_.headers.get("content-length")),Y=_.body,Q=0;if(K&&X)Y=Y.pipeThrough(new TransformStream({transform(M,N){Q+=M.byteLength,X(Math.min(1,Q/K)),N.enqueue(M)}}));let Z=await new Response(Y.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return X?.(1),Z}async function t1(T,X,_){let K=await s5(T,_),Y=new Uint8Array(K),Q=0;function Z(S){let I=Y.subarray(Q,Q+S);if(I.length!==S)throw Error("Incomplete room data");return Q+=S,I}function M(S,I){let G=Z(S*I),F=new Uint8Array(G.length);for(let O=0,R=0;O<I;O++){let C=0;for(let D=O;D<G.length;D+=I)C=F[D]=C+G[R++]&255}return F}function N(S,I){let G=I<65536?new Uint16Array(S):new Uint32Array(S),F=0;for(let O=0;O<S;O++){let R=0,C=0,D;do D=Y[Q++],R|=(D&127)<<C,C+=7;while(D>127);if(F+=R>>>1^-(R&1),F<0||F>=I)throw Error("Bad mesh index");G[O]=F}return G}let B=new DataView(K).getUint32(0,!0);Q=4;let E=JSON.parse(new TextDecoder().decode(Z(B)));if(E.version!==4)throw Error("Room version mismatch. Reload the page.");let U={};for(let[S,I]of Object.entries(E.images||{}))U[S]=new Blob([Z(I)],{type:"image/webp"});let W=E.atlas?g5(Z,E.atlas,S2*l2.length/(X?2:1),E.reflectionSteps):null;return{info:E,images:U,atlas:W,take:Z,indices:N,channels:M,check:()=>{if(Q!==K.byteLength)throw Error("Room data size mismatch")}}}async function F5(T,X,_=!1){let[K,Y]=await Promise.all([T?null:r1(),t1(_?"./entry.dat":T?"./mobile/room.dat":"./room.dat",T,X)]),{info:Q,atlas:Z,indices:M,channels:N,take:B}=Y;if(K&&(K.count!==Q.count||K.meshes.length!==Q.models.length))throw Error("Lighting does not match the room. Refresh to load the new version.");let E=Q.models.map((U,W)=>{let S,I,G,F,O,R,C=U.v;if(T){F=M(U.indices,C);let $=new Uint16Array(N(C,6).buffer);S=Float32Array.from($,(V)=>V*0.0001-0.5),I=new Int8Array(B(3*C).slice().buffer),G=U.mapped?new Uint16Array(N(C,4).buffer):new Uint16Array(2*C),R=s0(B,C,o0(F,C),U),O=e0(S,F,U.moving||U.skip)}else{let $=K.meshes[W];if($.name!==U.name||$.position.length!==3*C)throw Error("Stale geometry data for "+U.name);S=$.position,I=$.normal,G=$.uv,F=$.indices,O=$.ranges,R=s0(B,C,o0(F,C),U)}let D=new t0;D.setAttribute("position",new M0(S,3)),D.setAttribute("normal",new M0(I,3,T)),D.setAttribute("uv",T?new c5(G,2):new M0(G,2)),D.setIndex(new M0(F,1));let k=new l5(R,12);["skyDirect","skyBounce","sunBounce"].forEach(($,V)=>D.setAttribute($,new d5(k,4,4*V,!0)));let q=M(U.proxy,C);return{g:D,m:{...U,color:new m5(...U.color)},ranges:O,proxy:q}});return Y.check(),{models:E,images:Y.images,atlas:Z&&O5(Z,T?2:1)}}async function R5(T,X,_,K){let Y=K?Object.keys(K):await(await i5("./textures.json")).json(),Q={},Z=0,M=new a0,N=Math.min(X?2:8,T.capabilities.getMaxAnisotropy());return await Promise.all(Y.map(async(B)=>{let E=K?URL.createObjectURL(K[B]):X?"./mobile/"+B+".webp":"./t/"+B+".jpg",U;try{U=Q[B]=await M.loadAsync(E)}finally{if(K)URL.revokeObjectURL(E)}let W=B.startsWith("hills")||B==="ground";if(U.colorSpace=W?p5:r0,U.wrapS=U.wrapT=W?u5:n0,W)U.generateMipmaps=!1,U.minFilter=O0;U.anisotropy=N,_?.(++Z/Y.length)})),Q}async function n5(T,X,_){let K=new Uint8Array(await s5((X?"./mobile/":"./")+T+".dat")),Y=5;if(K[0]!==4||new DataView(K.buffer).getUint32(1,!0)!==_.reduce((M,{m:N})=>M+N.v,0))throw Error("Weather version mismatch");let Q=(M)=>K.subarray(Y,Y+=M),Z=_.map(({g:M,m:N})=>s0(Q,N.v,o0(M.index.array,N.v),N));if(Y!==K.length)throw Error("Weather data size mismatch");return Z}function a1(T){return T.wrapS=T.wrapT=n0,T.magFilter=O0,T.minFilter=F0,T.generateMipmaps=!0,T.needsUpdate=!0,T}function r5(T){let X=T?512:1024,_=X/640,K=new Uint8Array(X*X*4),Y=973,Q=()=>(Y=Math.imul(Y,1664525)+1013904223>>>0)/4294967296,Z=Math.PI*2;for(let M=0;M<16;M++){let N=Q()*Z,B=Q()*Z,E=Q()*Z,U=Q()*124-62;for(let W=0;W<X;W++){let S=Z*W/X,I=128+U+34*Math.sin(3*S+N)+17*Math.sin(8*S+B)+8*Math.sin(19*S+E)+4*Math.sin(37*S+B),G=(W*X+M*X/16)*4;for(let F=G;F<G+X/4;F+=4)K[F]=K[F+1]=128,K[F+3]=I}}for(let M=0;M<1550;M++){let N=Q()*X,B=Q()*X,E=(0.55+2.45*Q()**4)*_,U=E*(0.88+Q()*0.4);for(let W=Math.floor(B-U);W<=B+U+1;W++)for(let S=Math.floor(N-E);S<=N+E+1;S++){let I=(S-N)/E,G=(W-B)/U,F=Math.min(1,0.5+(1-Math.sqrt(I*I+G*G))*E),O=4*((W&X-1)*X+(S&X-1));if(F*255<=K[O+2])continue;K[O]=128+I*F*126,K[O+1]=128+G*F*126,K[O+2]=F*255}}return a1(new d0(K,X,X))}var t5=`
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
}`,a5=`
varying vec2 uv0,wind;
varying vec3 ray;
uniform sampler2D picture,depth,glassMap;
uniform vec2 pixels;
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
   vec3 drop=reflected*(.84-.33*normal.y-.12*dot(normal,normal))+vec3(.84,.92,1.)*glint*.75;
   color=mix(color,drop,water*.93);
  }
  color=mix(color,vec3(.91,.95,1.),streaks*(.38+.19*storm));
  color+=vec3(.32,.39,.47)*stormLight;
 }
 color+=vec3(.14,.19,.25)*stormLight*color;
 gl_FragColor=vec4(color,1.);
}`;var E2=(T)=>T.toFixed(4),e5=`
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
}`,T1=`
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
const int PROBES=${l2.length};
const vec3 spot[PROBES]=vec3[PROBES](${l2.map((T)=>"vec3("+T.map(E2)+")")});
vec2 octa(vec3 d){
 d/=abs(d.x)+abs(d.y)+abs(d.z);
 return d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);
}
vec3 level(int probe,vec2 e,int l){
 float s=l==0?${E2(S2)}:${E2(a2)};
 vec2 at=vec2(float(probe)*${E2(S2)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${E2(a2)},${E2(S2)}+float((l-1)/2)*${E2(a2)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${E2(S2*l2.length)},${E2(I0)}),0.).rgb;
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
 float k=alpha<${E2(R2[1])}?(alpha-${E2(R2[0])})/${E2(R2[1]-R2[0])}:alpha<${E2(R2[2])}?1.+(alpha-${E2(R2[1])})/${E2(R2[2]-R2[1])}:alpha<${E2(R2[3])}?2.+(alpha-${E2(R2[2])})/${E2(R2[3]-R2[2])}:3.+(alpha-${E2(R2[3])})/${E2(R2[4]-R2[3])};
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
`,K1=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,Y1=`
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
}`,Q1=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,X1=`
void main(){gl_FragColor=vec4(1.);}`,q5=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,J1=`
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
}`,M1=`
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
}`,Z1=`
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
}`;function E1(T,X,_,K,Y,Q){let Z=Math.min(Q?1024:4096,T.capabilities.maxTextureSize),M=new q0,N=new u(q2/2,z0/2,p2/2);M.position.copy(N).addScaledVector(Y,14),M.lookAt(N),M.updateMatrixWorld();let B=new T0(new u(-0.2,-0.2,-0.2),new u(q2+0.35,z0+0.2,p2+0.2)).applyMatrix4(M.matrixWorldInverse),{min:E,max:U}=B;Object.assign(M,{left:E.x,right:U.x,bottom:E.y,top:U.y,near:-U.z-0.1,far:-E.z+0.1}),M.updateProjectionMatrix();let W=new e2().makeTranslation(0.5,0.5,0.5).multiply(new e2().makeScale(0.5,0.5,0.5)).multiply(M.projectionMatrix).multiply(M.matrixWorldInverse),S=new G0(1/Z,Math.max(U.x-E.x,U.y-E.y),M.far-M.near,0.006),I=(p,v)=>new z2(p,v,{depthTexture:new Y5(p,v,Q?K5:c0),minFilter:G5,magFilter:G5,format:_1}),G=I(Z,Z),F=new x2({vertexShader:Q1,fragmentShader:X1,side:T5,colorWrite:!1}),O=new k0;O.overrideMaterial=F;let R=new T0,C=new u;for(let p of K){if(p.parent!==X)continue;let v=new k2(p.geometry,F);v.matrix=p.matrix,v.matrixAutoUpdate=!1,O.add(v);let K2=p.geometry.attributes.position;for(let Q2=0;Q2<K2.count;Q2++){C.fromBufferAttribute(K2,Q2);let P=Math.hypot(C.x-Z2.x,C.z-Z2.z);R.expandByPoint(C.set(Z2.x-P,C.y,Z2.z-P)),R.expandByPoint(C.set(Z2.x+P,C.y,Z2.z+P))}}let D=[_,...X.children.filter((p)=>p.name==="Eyeglass lens"||K.includes(p))];R.applyMatrix4(W);let k=(p)=>Math.min(Z,Math.max(0,Math.round(p*Z))),q=new N1(new u2(k(R.min.x),k(R.min.y)),new u2(k(R.max.x),k(R.max.y))),$=q.getSize(new u2),V=I($.x,$.y),n;function c(p){D.forEach((v)=>v.visible=!1),X.overrideMaterial=F,T.setRenderTarget(G),T.render(X,M),T.setRenderTarget(null),X.overrideMaterial=null,D.forEach((v)=>v.visible=!0),T.initRenderTarget(V),T.copyTextureToTexture(G.depthTexture,V.depthTexture,q),n=void 0,m(p)}function m(p){if(n===p)return;if(n!==void 0)T.copyTextureToTexture(V.depthTexture,G.depthTexture,null,q.min);n=p,O.updateMatrixWorld(!0);let v=T.autoClear;T.autoClear=!1,T.setRenderTarget(G),T.render(O,M),T.setRenderTarget(null),T.autoClear=v}return c(0),{dispose(){G.dispose(),V.dispose(),F.dispose()},map:G.depthTexture,matrix:W,info:S,update:m,restore:c}}function x0(T){let{position:X,uv:_}=T.attributes,K=[[0,1],[1,1],[1,0],[0,0]].map(([E,U])=>{for(let W=0;W<X.count;W++)if(_.getX(W)===E&&_.getY(W)===U)return new u().fromBufferAttribute(X,W);throw Error("Missing corner on display")}),Y=K[1].clone().sub(K[0]),Q=K[0].clone().sub(K[3]),Z=Y.length(),M=Q.length();Y.normalize(),Q.normalize();let N=Y.clone().cross(Q),B=K[2].clone().lerp(K[0],0.5);return{width:Z,height:M,right:Y,up:Q,normal:N,center:B,corners:K}}function H1(T,X,_){let{width:K,height:Y,center:Q,normal:Z,right:M,up:N,corners:B}=x0(T.geometry),E=new X5,U=new z2(X?192:512,X?108:288,{type:_,generateMipmaps:!0,minFilter:F0,depthBuffer:!0}),W=new Q5,S=new e2,I=new u,G=E.position,F=new u,O=new u,R=T.material.uniforms,C=-1,D=!1,k=0;function q(){R.reflected.value=null,R.mirror.value=0,C=-1}function $(V,n,c,m,p){if(C===m&&O.equals(c.position)&&(D||!p))return!1;I.subVectors(c.position,Q);let v=I.dot(Z);if(v<0.035)return!1;if(c.updateMatrixWorld(),W.setFromProjectionMatrix(S.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)),W.planes.some((z)=>B.every((j)=>z.distanceToPoint(j)<0)))return!1;let K2=I.dot(M),Q2=I.dot(N);G.copy(c.position).addScaledVector(Z,-2*v),E.up.copy(N),E.lookAt(F.copy(G).add(Z)),E.projectionMatrix.makePerspective(K2-K/2,K2+K/2,Y/2-Q2,-Y/2-Q2,v,v+10),E.projectionMatrixInverse.copy(E.projectionMatrix).invert();let P=V.getRenderTarget();T.visible=!1;try{V.setRenderTarget(U),V.render(n,E)}finally{T.visible=!0,V.setRenderTarget(P)}return O.copy(c.position),C=m,D=p,k++,R.reflected.value=U.texture,R.mirror.value=1,!0}return{dispose(){q(),U.dispose()},clear:q,capture:$,get captures(){return k}}}function e1(T){if(T.texture==="print")return 20;if(T.name.startsWith("Oak plank"))return 9;if(T.name==="Woven back")return 7;if(T.name==="Eyeglass lens")return 17;if(T.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(T.texture)&&T.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[T.name]||0}var b=(T)=>({value:T});function TT(T){return T.intersectsBox(this.geometry.boundingBox)}async function R1(T,{mobile:X=!1,onProgress:_,entry:K=!1}={}){let Y=new F1({canvas:T,powerPreference:X?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),Q=new X5(68,1,0.021,32),Z=new k0,M=new k0,N=[],B=[],E=Y.extensions.has("EXT_color_buffer_float")||Y.extensions.has("EXT_color_buffer_half_float"),U={type:E?l0:W1,format:I1,depthBuffer:!1},W=0,S=0,I=()=>_?.(Math.round(42*W+38*S));async function G(A){return Promise.all([F5(X,A?(L)=>{W=L,I()}:void 0),R5(Y,X,A?(L)=>{S=L,I()}:void 0)])}async function F(){let A=await F5(!0,(L)=>_?.(Math.round(72*L)),!0);return[A,await R5(Y,!0,null,A.images)]}let[{models:O,atlas:R},C]=K?await F():await G(!0);_?.(85);let D=b(new u(1,1,1)),k=b(0),q=b(K?0:1),$=b(R),V=b(0),n=b(new u(...C5.dir)),c=b(new u(...C5.color)),m=b(null),p=b(new e2),v=b(new G0),K2=b(0.36),Q2=b(new u(q2,z0,p2)),P=b(C0.map((A)=>new G0(A.z,A.width/2,(A.top+A.bottom)/2,(A.top-A.bottom)/2))),z=X?{MOBILE:1}:{},j={},x=b(1),y=b(0),f=b(0),r=0,a=0;Y.setOpaqueSort((A,L)=>A.renderOrder-L.renderOrder||A.z-L.z||A.material.id-L.material.id);function h(A,L,g,{first:s,count:t,lo:T2,hi:F2},c2,j2,C2){let U2=new t0;U2.attributes=L.attributes,U2.setIndex(g),U2.setDrawRange(s,t),U2.boundingBox=new T0(new u(...T2),new u(...F2)),U2.boundingSphere=U2.boundingBox.getBoundingSphere(new O1);let I2=new k2(U2,c2);if(I2.matrixAutoUpdate=!1,I2.name=j2.name,I2.renderOrder=C2,j2.moving)B.push(I2);else I2.intersectsFrustum=TT;return A.add(I2),I2}let Y2=[];function $2(){for(let[A,{g:L,m:g,ranges:s,proxy:t}]of O.entries()){let T2=e1(g),F2=T2===7||T2===10||T2===17,c2=Y2[A]??=new x2({defines:z,vertexShader:e5,fragmentShader:T1,side:T5,transparent:F2,depthWrite:!F2,uniforms:{weather:y,stormLight:f,finishType:b(T2),reflected:b(null),mirror:b(0),power:x,lighting:D,mode:k,probe:q,reflections:$,sunDir:n,sunColor:c,shadowMap:m,shadowMatrix:p,shadowInfo:v,jitter:V,bounds:Q2,sashes:P,albedo:b(g.color),paper:b(C.emulsion),surface:b(C[g.texture]||C.emulsion),hasTexture:b(g.texture?1:0),params:b(new G0(g.rough,g.metal,g.bump,g.emit||0))}}),j2=g.name==="Crease"?3:T2===11||g.name==="Ceiling"?2:T2===9?1:0;for(let C2 of s){let U2=h(Z,L,L.index,C2,c2,g,j2);if(T2===5||T2===6)N.push(H1(U2,X,U.type));if(T2===5)j.tv=U2;if(T2===6)j.monitor=U2;if(T2===15)j.laptop=U2}if(t.length&&T2!==5&&T2!==6){let C2=new M0(t,1),U2=e0(L.attributes.position.array,t,g.moving||g.skip,X?6500:3000);for(let I2 of U2)h(M,L,C2,I2,c2,g,j2)}}}$2();let w=new k2(new M5(1,1,1),new x2({vertexShader:K1,fragmentShader:Y1,side:B1,depthWrite:!1,uniforms:{weather:y,stormLight:f,lighting:D,bounds:Q2,sashes:P,sunDir:n,outdoorGain:K2,hills:b(C.hills),hillsDepth:b(C.hillsdepth),ground:b(C.ground)}}));w.frustumCulled=!1,w.renderOrder=100,Z.add(w),M.add(w.clone());let l;function _2(){l?.dispose(),l=E1(Y,Z,w,B,n.value,X||K),m.value=l.map,p.value=l.matrix,v.value=l.info}_2();let N2=new J5;Z.add(N2);async function y2(){if(!K)return;let[A,L]=await G(!1);if(O.length!==A.models.length||O.some(({m:s},t)=>s.name!==A.models[t].m.name))throw Error("Room tiers do not match");for(let[s,t]of Object.entries(L)){let T2=C[s];T2.dispose(),T2.image=t.image,T2.anisotropy=t.anisotropy,T2.needsUpdate=!0}Z.remove(N2);for(let s of[Z,M])for(let t of[...s.children]){if(t.geometry===w.geometry)continue;s.remove(t),t.geometry.dispose()}for(let s of N)s.dispose();N.length=B.length=0,O=A.models,$.value=A.atlas,q.value=1,K=!1,$2();let g=a;a=NaN,m0(g),_2(),Z.add(N2)}let o2,f2=new Map;async function A0(A){if(K)throw Error("Waiting for the detailed room");if(o2??=O.map(({g:L})=>L.attributes.skyDirect.data.array.slice()),A==="clear")return o2;if(!f2.has(A)){let L=await n5(A,X,O);f2.clear(),f2.set(A,L)}return f2.get(A)}function U0(A){for(let[L,{g}]of O.entries()){let s=g.attributes.skyDirect.data;s.array.set(A[L]),s.needsUpdate=!0}r++}let D0=new Y5(1,1,K5),G2=new z2(1,1,{...U,depthBuffer:!0,depthTexture:D0,samples:X?0:2}),s2=new q0(-1,1,1,-1,0,2),V2=new k2(new R0(2,2));V2.frustumCulled=!1;let L2=Array.from({length:5},()=>new z2(1,1,U)),K0=b(10.4),$0=b(0.088),Y0=b(new u),n2=new x2({vertexShader:q5,fragmentShader:J1,uniforms:{src:b(null),size:b(new u2)},depthTest:!1}),h2=new x2({defines:z,vertexShader:M1,fragmentShader:Z1,uniforms:{depth:b(D0),pixels:b(new u2),tangent:b(new u2),src:b(G2.texture),exposure:K0,glow:$0,sunScreen:Y0,...Object.fromEntries(L2.map((A,L)=>["b"+(L+1),b(A.texture)]))},depthTest:!1}),r2=new z2(1,1,{depthBuffer:!1}),g2=b(0),Q0=b(null),L0=new x2({defines:z,vertexShader:t5,fragmentShader:a5,depthTest:!1,uniforms:{weather:y,stormLight:f,elapsed:g2,glassMap:Q0,sashes:P,wall:b(q2),eye:b(Q.matrixWorld),picture:b(r2.texture),tangent:h2.uniforms.tangent,pixels:h2.uniforms.pixels,depth:b(D0)}}),I5=C0.map(({width:A,z:L,bottom:g,top:s})=>new T0(new u(q2,g,L-A/2),new u(q2,s,L+A/2))),X0=new Q5,h0=new e2,j0=!1,g0=!1;function J0(){g0=f.value>0,Q0.value??=r5(X),V2.material=L0,Y.setRenderTarget(null),Y.render(V2,s2)}let t2=new z2(1,1,U),u0=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],p0=new x2({vertexShader:q5,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:b(G2.texture),weight:b(1)},depthTest:!1,transparent:!0,blending:U1});function m0(A){if(A===a)return;a=A,r++;let L=Math.cos(A),g=Math.sin(A);for(let s of B)s.matrix.makeRotationY(A),s.matrix.setPosition(Z2.x*(1-L)-Z2.z*g,0,Z2.z*(1-L)+Z2.x*g),s.matrixWorldNeedsUpdate=!0}let J=new u;function H(){for(let A of N)A.clear()}function d(A=!0){if(l.update(a),k.value!==0)return!1;if(!D.value.equals(J))J.copy(D.value),r++;V.value=0;let L=A&&!X,g=!1;for(let s of N)if(s.capture(Y,L?Z:M,Q,r,L))g=!0;return g}let J2=(A)=>f5(Y,Z,A,(L)=>{$.value=L,q.value=L?1:0;for(let g of N)g.clear()});function M2(A=1){let L=innerWidth*innerHeight,g=X?Math.min(devicePixelRatio,1.18*A,Math.sqrt(425000/L)*A):Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/L))*A,s=Math.max(1,Math.round(innerWidth*g)),t=Math.max(1,Math.round(innerHeight*g));Y.setSize(s,t,!1),G2.setSize(s,t),t2.setSize(s,t),L2.forEach((T2,F2)=>T2.setSize(Math.max(1,s>>F2+1),Math.max(1,t>>F2+1))),Q.aspect=innerWidth/innerHeight,Q.updateProjectionMatrix(),h2.uniforms.pixels.value.set(1/s,1/t)}function e(A){p0.uniforms.weight.value=1/(A+1),V2.material=p0,Y.setRenderTarget(t2),Y.autoClear=!1,Y.render(V2,s2),Y.autoClear=!0}function A2(A=0,L=!1,g=!1,s=!1){if(l.update(a),A>0){let[C2,U2]=u0[A],I2=innerWidth,W0=innerHeight;Q.setViewOffset(I2,W0,C2*I2/G2.width,U2*W0/G2.height,I2,W0)}if(V.value=A,!g)Y.setRenderTarget(G2),Y.render(Z,Q);let t=g?t2:G2;if(A>0)Q.clearViewOffset();if(L)e(A),t=t2;if(s)return;h2.uniforms.src.value=t.texture,V2.material=n2;for(let C2 of L2)n2.uniforms.src.value=t.texture,n2.uniforms.size.value.set(1.42/t.width,1.42/t.height),Y.setRenderTarget(C2),Y.render(V2,s2),t=C2;let T2=Math.tan(Q.fov*Math.PI/360);h2.uniforms.tangent.value.set(T2*Q.aspect,T2),Q.updateMatrixWorld();let F2=n.value.clone().multiplyScalar(30).add(Q.position).applyMatrix4(Q.matrixWorldInverse),c2=-F2.z;if(F2.applyMatrix4(Q.projectionMatrix),Y0.value.set(F2.x*0.5+0.5,F2.y*0.5+0.5,c2>0&&Math.max(Math.abs(F2.x),Math.abs(F2.y))<1&&k.value===0?D.value.y:0),V2.material=h2,y.value)X0.setFromProjectionMatrix(h0.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse)),j0=I5.some((C2)=>X0.intersectsBox(C2));let j2=y.value&&(j0||y.value===2);if(j2)r2.setSize(G2.width,G2.height);if(Y.setRenderTarget(j2?r2:null),Y.render(V2,s2),j2)J0()}return M2(),_?.(94),{dynamic:N2,mobile:X,weather:y,stormLight:f,elapsed:g2,presentRain:J0,get glassVisible(){return j0},get flashing(){return g0||f.value>0},refine:y2,getLight:A0,applyLight:U0,get detailed(){return!K},floating:E,panels:N,screens:j,setChair:m0,get chairAngle(){return a},outdoorGain:K2,camera:Q,target:G2,history:t2,renderer:Y,render:A2,resize:M2,bake:J2,reflect:d,resetReflections:H,lighting:D.value,probe:q,mode:k,exposure:K0,glow:$0,scene:Z,refreshReflections(){r++},restore(){H(),l.restore(a)},seedHistory(){e(0),Y.setRenderTarget(null)}}}function S5({target:T,renderer:X,history:_,exposure:K},Y){if(Y)T=_;let{width:Q,height:Z}=T,M=new Uint16Array(Q*Z*4);X.readRenderTargetPixels(T,0,0,Q,Z,M);let N=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+Z+" +X "+Q+`
`,B=4+4*(Q+Math.ceil(Q/128)),E=new Uint8Array(B*Z),U=new Uint8Array(4*Q),W=0,S=(I)=>q1.fromHalfFloat(I)*K.value;for(let I=Z-1;I>=0;I--){for(let G=0;G<Q;G++){let F=(I*Q+G)*4,O=S(M[F]),R=S(M[F+1]),C=S(M[F+2]),D=Math.max(O,R,C),k=D<0.0000000000000000000000001?-128:Math.floor(Math.log2(D))+1,q=D<0.0000000000000000000000001?0:256*2**-k;U[G]=O*q,U[G+Q]=R*q,U[G+2*Q]=C*q,U[G+3*Q]=k+128}E[W++]=2,E[W++]=2,E[W++]=Q>>8,E[W++]=Q&255;for(let G=0;G<4;G++)for(let F=0;F<Q;F+=128){let O=Math.min(128,Q-F);E[W++]=O,E.set(U.subarray(G*Q+F,G*Q+F+O),W),W+=O}}return new Blob([N,E],{type:"image/vnd.radiance"})}var d2=[["Doorway",0.54,1.5,4.72,-0.545,0,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],KT=d2.length-1;function Z5(T,X){let[,,,,_,,K,Y]=d2[T];if(T===KT)return[_,Math.max(K,2*Math.atan(0.51/X)*180/Math.PI)];let Q=Math.min(1,Math.max(0,(1-X)/0.5)),[Z,M]=Y||[_,K+12];return[_+(Z-_)*Q,K+(M-K)*Q]}var _5="williamjhanlon@icloud.com";var w2=(T)=>document.getElementById(T);function P5(T,X){let _=document.createElement("iframe");return _.title="Will’s portfolio",_.src="./laptop/index.html"+(X?"?project="+X:""),_.onload=()=>{if(_.isConnected&&!T.inert&&T.getClientRects().length&&!w2("postcard").open)_.focus({preventScroll:!0})},T.append(_),_}function G1({sound:T,release:X,restore:_,update:K,preference:Y}){let Q=w2("phone"),Z=w2("postcard"),M=0,N,B=w2("email"),E=w2("copy"),U=w2("copyStatus");B.textContent=_5,w2("write").href="mailto:"+_5+"?subject="+encodeURIComponent("Junior opportunity for Will");function W(){clearTimeout(N),E.querySelector("span").textContent="Copy",E.querySelector("use").setAttribute("href","#icon-copy"),U.className="",U.textContent=""}function S(){let R=window.getSelection(),C=document.createRange();C.selectNodeContents(B),R.removeAllRanges(),R.addRange(C)}E.onclick=async()=>{W();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(_5);else{if(S(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}T.cue("copy"),E.querySelector("span").textContent="Copied",E.querySelector("use").setAttribute("href","#icon-check"),U.className="sr",U.textContent="Email copied",N=setTimeout(W,2400)}catch{S(),U.textContent="Address selected. Use Copy on your device."}};function I(){if(Z.open)return;X(),W(),Z.showModal(),Z.scrollTop=0,T.cue("paper")}function G(){if(Z.close(),!Q.open)_()}for(let R of document.querySelectorAll("[data-contact]"))R.onclick=(C)=>{C.preventDefault(),I()};w2("putDown").onclick=G,Z.onpointerdown=(R)=>{if(R.target!==Z)return;let C=Z.getBoundingClientRect();if(R.clientX<C.left||R.clientX>C.right||R.clientY<C.top||R.clientY>C.bottom)G()},Z.onclose=()=>{T.cue("paper"),W(),K()};function F(){if(Q.open)return;X(),Q.showModal(),P5(Q,M),T.cue("phone")}function O(){if(!Q.open||Q.classList.contains("departing"))return;let R=()=>{Q.classList.remove("departing"),Q.close(),_()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return R();Q.classList.add("departing");let C=Q.getAnimations().find((D)=>D.animationName==="lower");if(C)C.finished.then(R,R);else R()}return w2("putAway").onclick=O,Q.oncancel=(R)=>{R.preventDefault(),O()},Q.onclose=()=>{Q.querySelector("iframe")?.remove(),T.cue("key"),K()},window.addEventListener("message",(R)=>{if(R.origin!==location.origin)return;let C=Q.open?Q:w2("computer");if(C.hidden||R.source!==C.querySelector("iframe")?.contentWindow)return;if(Z.open)return;if(R.data==="leave-laptop")if(Q.open)O();else w2("stand").click();else if(R.data==="sound")Y();else if(R.data==="contact")I();else if(R.data==="key")T.cue("key");else if(Number.isInteger(R.data?.project)&&R.data.project>=0&&R.data.project<=4)M=R.data.project,K(M)}),{contact:I,read:F,get open(){return Z.open||Q.open},get reading(){return Q.open},get current(){return M}}}var C1=(T,X,_)=>T+(X-T)*_,YT=(T)=>Math.atan2(Math.sin(T),Math.cos(T)),S1=(T)=>T*T*(3-2*T),QT=(T)=>T*T*T*(10+T*(6*T-15)),N5=(T)=>document.getElementById(T);function P1(T,{invalidate:X,unlock:_,resetInput:K,portfolio:Y,sound:Q,portable:Z}){let{camera:M,screens:N}=T,B=x0(N.laptop.geometry),E=B.normal,U=B.center.clone().addScaledVector(E,0.375),W=Math.atan2(B.center.x-Z2.x,B.center.z-Z2.z)-Z2.angle,S=new u,I=new u,G=matchMedia("(prefers-reduced-motion: reduce)"),F=document.body,O=N5("computer"),R=N5("deskActions"),C=new S0,D=new u,k=new T0(new u(Z2.x-0.31,0.34,Z2.z-0.34),new u(Z2.x+0.31,1.3,Z2.z+0.34)),q="walk",$,V,n,c=N.laptop.material.uniforms.surface,m=c.value,p=0,v=0;async function K2(w){if(!Number.isInteger(w)||w<0||w===v)return;v=w;let l=m;if(w){try{l=await new a0().loadAsync("./laptop/previews/"+w+".webp")}catch{if(v===w)v=p;return}if(w!==v){l.dispose();return}l.colorSpace=m.colorSpace,l.anisotropy=m.anisotropy,l.wrapS=m.wrapS,l.wrapT=m.wrapT}if(c.value!==m)c.value.dispose();if(p=w,c.value=l,T.refreshReflections(),q!=="laptop")X()}let Q2=()=>({p:M.position.clone(),yaw:M.rotation.y,pitch:M.rotation.x,fov:M.fov,chair:T.chairAngle});function P(){if(Z())return 0.88;return Math.min(0.79,0.93*M.aspect*B.height/B.width,Math.max(0.48,1-118/innerHeight))}function z(){let w=P()*innerHeight;O.style.width=w*B.width/B.height+"px",O.style.height=w+"px"}function j(w){if(q=w,F.dataset.place=q,R.hidden=q!=="laptop",O.inert=q!=="laptop",O.hidden=q==="walk",q==="laptop")n.focus({preventScroll:!0});else if(q==="walk")n?.remove(),n=null,x(!1)}function x(w){let l=N5("expand");l.setAttribute("aria-pressed",String(w)),l.textContent=w?"Shrink":"Expand",O.classList.toggle("expanded",w)}N5("expand").onclick=()=>{let w=n?.contentDocument,l=w?.querySelector("a[data-page][aria-current]"),_2=l&&w.getElementById(l.hash.slice(1));x(!O.classList.contains("expanded")),_2?.scrollIntoView({behavior:"instant"}),n?.focus()};function y(w){if(w===0)M.position.copy(V.p),M.rotation.set(V.pitch,V.yaw,0,"YXZ"),M.fov=V.fov,T.setChair(V.chair);else{let l=QT(w),_2=1-l;S.set(Z2.x-0.08,Math.max(V.p.y,1.46),Z2.z-0.14),M.position.copy(V.p).multiplyScalar(_2*_2).addScaledVector(S,2*l*_2).addScaledVector(U,l*l);let N2=1-S1(Math.min(1,w/0.7));I.subVectors(V.p,B.center);let y2=YT(V.yaw-Math.atan2(I.x,I.z)),o2=V.pitch+Math.atan2(I.y,Math.hypot(I.x,I.z));I.subVectors(M.position,B.center),M.rotation.set(-Math.atan2(I.y,Math.hypot(I.x,I.z))+o2*N2,Math.atan2(I.x,I.z)+y2*N2,0,"YXZ");let f2=Math.atan(B.height/(0.75*P()))*360/Math.PI;M.fov=C1(V.fov,f2,S1(l)),T.setChair(C1(V.chair,W,l))}M.updateProjectionMatrix()}function f(w){K(),j("moving"),Q.cue("chair");let l=w?1160:920,_2;$=(N2)=>{_2??=N2;let y2=G.matches?1:Math.min(1,Math.max(0,(N2-_2)/l));if(y(w?y2:1-y2),y2===1)$=null,j(w?"laptop":"walk")},X()}function r(){if(q!=="walk")return;V=Q2(),_(),f(!0),z(),n=P5(O,Y.current)}function a(){if(q!=="laptop")return;T.renderer.domElement.focus({preventScroll:!0}),f(!1)}function h(){$=null,V=null,T.setChair(0),j("walk")}function Y2(w,l){if($||q==="laptop")return null;M.updateMatrixWorld(),C.setFromCamera({x:2*w/innerWidth-1,y:1-2*l/innerHeight},M);let _2=E.dot(C.ray.direction);if(_2<-0.001){let N2=D.copy(B.center).sub(M.position).dot(E)/_2;if(N2>0&&N2<3){if(C.ray.at(N2,D).sub(B.center),Math.abs(D.dot(B.right))<B.width*0.59&&Math.abs(D.dot(B.up))<B.height*0.67)return"laptop"}}if(!C.ray.intersectBox(k,D))return null;return D.distanceTo(M.position)<3?"chair":null}function $2(w,l){let _2=(N2)=>Math.min(112,Math.max(26,N2+w));if(q==="walk"){M.fov=_2(M.fov),M.rotation.y+=l,M.updateProjectionMatrix();return}if(V)V.fov=_2(V.fov),V.yaw+=l;if(q==="laptop")y(1);if(Z()||!matchMedia("(max-width:900px),(max-height:620px)").matches)x(!1);z()}return j("walk"),{get state(){return q},get busy(){return!!$},tick:(w)=>$?.(w),preview:K2,sit:r,stand:a,cancel:h,hit:Y2,resize:$2}}var P2=(T,X)=>T+Math.random()*(X-T),XT=0.56;function V1(){let T=window.AudioContext||window.webkitAudioContext,X=!!T,_=!1,K,Y,Q,Z,M,N,B,E,U=0,W,S=!1,I=0.29,G=1,F=-1,O=C0.map(()=>({pan:0,distance:3})),R=()=>K&&X&&!document.hidden;function C(P,z){if(!K.createStereoPanner)return P;let j=K.createStereoPanner();return j.pan.value=z,j.connect(P),j}function D(P,z,j,x,y,f,r,a=Y){let h=K.createGain(),Y2=K.currentTime+y;if(h.gain.setValueAtTime(0,Y2),h.gain.linearRampToValueAtTime(j,Y2+f),h.gain.exponentialRampToValueAtTime(0.00001,Y2+x),z.connect(h).connect(C(a,r)),P.buffer)P.start(Y2,P2(0,N.duration-x));else P.start(Y2);P.stop(Y2+x+0.01)}function k(P,z,j,x,y=0,f=0,r=0.004,a){let h=K.createOscillator(),Y2=K.currentTime+y;h.frequency.setValueAtTime(P,Y2),h.frequency.exponentialRampToValueAtTime(z,Y2+x*0.43),D(h,h,j,x,y,r,f,a)}function q(P,z,j,x,y=0,f=0,r=0.004){let a=K.createBufferSource(),h=K.createBiquadFilter();a.buffer=N,h.type="bandpass",h.frequency.value=P,h.Q.value=z,a.connect(h),D(a,h,j,x,y,r,f)}function $(P,z,j,x,y=M){let f=K.createBufferSource(),r=K.createBiquadFilter(),a=K.createGain(),h=K.createOscillator(),Y2=K.createGain();f.buffer=N,f.loop=!0,r.type="bandpass",r.Q.value=0.82,r.frequency.value=P,h.frequency.value=1/j,Y2.gain.value=z,h.connect(Y2).connect(r.frequency),h.start(),a.gain.value=x,f.connect(r).connect(a).connect(y),f.start(0,P2(0,N.duration))}function V(){if(clearTimeout(B),U||!R())return;B=setTimeout(()=>{if(!R())return;let{pan:P,distance:z}=O[Math.random()<0.5?0:1],j=P2(1600,2450),x=P2(0.011,0.019)/(z+1.3);if(k(j,j*P2(1.17,1.34),x,0.24,0,P,0.042,Q),k(j*1.28,j*0.94,x*0.82,0.26,P2(0.13,0.22),P,0.035,Q),Math.random()<0.55)k(j*1.13,j*1.43,x*0.7,0.19,0.34,P,0.025,Q);V()},P2(1e4,26000))}function n(){K=new T({latencyHint:"interactive"}),Y=K.createGain(),Y.gain.value=0;let P=K.createDynamicsCompressor();P.threshold.value=-10,P.knee.value=8,P.ratio.value=6,Y.connect(P).connect(K.destination);for(let[j,x,y]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let f=K.createDelay(0.04),r=K.createGain();f.delayTime.value=j,r.gain.value=x,Y.connect(f).connect(r).connect(C(P,y))}Q=K.createGain(),Q.connect(Y),Z=C(Q,0),M=K.createGain(),M.gain.value=U?1:0.45,M.connect(Z),N=K.createBuffer(1,K.sampleRate*4,K.sampleRate);let z=N.getChannelData(0);for(let j=0;j<z.length;j++)z[j]=P2(-1,1);$(245,82,9.1,0.055),$(960,405,15.4,0.012),$(3410,380,7.2,0.0024),W=K.createGain(),W.connect(Z),W.gain.value=U*0.65,$(350,130,6.4,0.082,W),$(1550,360,11.1,0.05,W),$(4300,540,4.6,0.016,W)}function c(){if(clearTimeout(E),!_||!X||document.hidden)return;try{if(!K)n();if(K.state!=="running")K.resume().catch(()=>{});Y.gain.setTargetAtTime(XT,K.currentTime,0.018),V()}catch{X=!1}}function m(){if(clearTimeout(B),clearTimeout(E),K&&K.state!=="closed")if(Y.gain.setTargetAtTime(0,K.currentTime,0.009),document.hidden)K.suspend().catch(()=>{});else E=setTimeout(()=>K.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?m():c());function p(P){let{x:z,z:j}=P.position,x=P.rotation.y;for(let[a,h]of O.entries()){let Y2=q2-z,$2=C0[a].z-j;h.distance=Math.hypot(Y2,$2),h.pan=(Y2*Math.cos(x)-$2*Math.sin(x))/Math.max(0.3,h.distance)*0.72}if(!R())return;let[y,f]=O,r=Math.min(y.distance,f.distance);if(Z.pan)Z.pan.setTargetAtTime((y.pan*f.distance+f.pan*y.distance)/(y.distance+f.distance),K.currentTime,0.12);Q.gain.setTargetAtTime((S?0.27:1)*(0.56+1.6/(1+r)),K.currentTime,0.25)}function v(P,z,j){if(!R()||P<=0)return;if(I+=P,I<(z?0.7:0.54)||K.currentTime-F<0.17)return;I=0,F=K.currentTime,G*=-1;let x=G*0.18,y=P2(0.59,0.81)*(z?1.16:1)*(j?0.56:1),f=P2(0.96,1.04),r=j?0.17:1,a=P2(0.066,0.095)*(z?0.72:1);k(103*f,81,y*0.19,0.26,0,x,0.005),k(184*f,173*f,y*0.084,0.157,0.002,x,0.003),k(326*f,320*f,y*0.04*r,0.102,0.001,x,0.002),q(1210,1.3,0.14*y*r,0.042,0,x,0.001),k(131*f,99,y*0.084,0.164,a,x,0.006),q(640,1.1,0.085*y*r,0.052,a,x,0.002)}function K2(P,z=0){if(!R())return;let j=P2(0.89,1.04);if(q(2300,0.64,0.18*j,0.048,0,z,0.001),P==="hat"||P==="crash"||P==="ride"){let x=P==="hat"?0.19:P==="ride"?1.45:2.1;for(let y of[5960,8450,11400])q(y,1.5,j*0.135,x,0,z,0.001);for(let y of[1422,2517,3360,4704,5863])k(y,y*0.998,j*0.021,x*0.8,0,z,0.001)}else{let x={snare:186,high:142,mid:117,low:91,kick:55}[P];if(k(x*1.5,x,j*0.25,0.49,0,z,0.001),k(x*2.2,x*1.61,j*0.14,0.34,0.002,z,0.001),P==="snare")q(3700,0.52,j*0.33,0.34,0.009,z,0.002)}}function Q2(P){if(!R())return;switch(P){case"entry":{let z=U?1:0.55;q(980,1.6,0.21*z,0.1),k(271,152,0.14*z,0.12,0.035);for(let[j,x]of[392,587.33,783.99].entries())k(x,x,(0.115-j*0.019)*z,1.28,0.09+j*0.105,0.17,0.014),k(x*2.001,x*2,0.021*z,0.55,0.093+j*0.105,0.17,0.008);break}case"chair":q(389,0.83,0.25,0.54,0,-0.14,0.09),q(670,0.65,0.12,0.51,0.17,0.06,0.13),k(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":q(1670,0.55,0.105,0.29,0,0.12,0.07),q(3360,0.72,0.073,0.195,0.086,-0.11,0.02),q(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":q(460,0.6,0.27,0.32,0.02,0,0.076),k(433,660,0.064,0.21,0.075),k(880,880,0.039,0.29,0.14);break;case"copy":k(659,659,0.064,0.24),k(988,988,0.051,0.32,0.067);break;case"key":q(1770,1.3,0.14,0.075),k(481,310,0.067,0.062),k(265,178,0.062,0.08,0.053);break}}return{get enabled(){return X},available:!!T,start(){if(!_)_=!0,c(),Q2("entry")},toggle(){if(X=!X,X)c(),Q2("key");else m()},setReading(P){S=P},setWeather(P){if(U=P,!K)return;M.gain.setTargetAtTime(P?1:0.45,K.currentTime,0.32),W.gain.setTargetAtTime(P*0.65,K.currentTime,0.32),V()},thunder(){if(U!==2||!R())return;let P=P2(-0.45,0.45);q(99,1.7,0.56,3.5,0,P,0.12),q(171,1.15,0.27,2.1,0.14,P,0.09),q(68,1.2,0.72,3.4,0.61,-P,0.25)},listen:p,walk:v,drum:K2,cue:Q2}}var w0=new u;function D2(T,X,_,K,Y,Q){let Z=2*Math.PI*Y/4,M=Math.max(Q-2*Y,0),N=Math.PI/4;w0.copy(X),w0[K]=0,w0.normalize();let B=0.5*Z/(Z+M),E=1-w0.angleTo(T)/N;if(Math.sign(w0[_])===1)return E*B;else return M/(Z+M)+B+B*(1-E)}class E5 extends M5{constructor(T=1,X=1,_=1,K=2,Y=0.1){let Q=K*2+1;Y=Math.min(T/2,X/2,_/2,Y);super(1,1,1,Q,Q,Q);if(this.type="RoundedBoxGeometry",this.parameters={width:T,height:X,depth:_,segments:K,radius:Y},Q===1)return;let Z=this.toNonIndexed();this.index=null,this.attributes.position=Z.attributes.position,this.attributes.normal=Z.attributes.normal,this.attributes.uv=Z.attributes.uv;let M=new u,N=new u,B=new u(T,X,_).divideScalar(2).subScalar(Y),E=this.attributes.position.array,U=this.attributes.normal.array,W=this.attributes.uv.array,S=E.length/6,I=new u,G=0.5/Q;for(let F=0,O=0;F<E.length;F+=3,O+=2)switch(M.fromArray(E,F),N.copy(M),N.x-=Math.sign(N.x)*G,N.y-=Math.sign(N.y)*G,N.z-=Math.sign(N.z)*G,N.normalize(),E[F+0]=B.x*Math.sign(M.x)+N.x*Y,E[F+1]=B.y*Math.sign(M.y)+N.y*Y,E[F+2]=B.z*Math.sign(M.z)+N.z*Y,U[F+0]=N.x,U[F+1]=N.y,U[F+2]=N.z,Math.floor(F/S)){case 0:I.set(1,0,0),W[O+0]=D2(I,N,"z","y",Y,_),W[O+1]=1-D2(I,N,"y","z",Y,X);break;case 1:I.set(-1,0,0),W[O+0]=1-D2(I,N,"z","y",Y,_),W[O+1]=1-D2(I,N,"y","z",Y,X);break;case 2:I.set(0,1,0),W[O+0]=1-D2(I,N,"x","z",Y,T),W[O+1]=D2(I,N,"z","x",Y,_);break;case 3:I.set(0,-1,0),W[O+0]=1-D2(I,N,"x","z",Y,T),W[O+1]=1-D2(I,N,"z","x",Y,_);break;case 4:I.set(0,0,1),W[O+0]=1-D2(I,N,"x","y",Y,T),W[O+1]=1-D2(I,N,"y","x",Y,X);break;case 5:I.set(0,0,-1),W[O+0]=D2(I,N,"x","y",Y,T),W[O+1]=1-D2(I,N,"y","x",Y,X);break}}static fromJSON(T){return new E5(T.width,T.height,T.depth,T.segments,T.radius)}}var P0=(T)=>document.getElementById(T),H5=0.00074,b0=new u(0.34299999999999997,0.569+11*H5,z1+1.093-0.143),A1=new $1().setFromEuler(new V0(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),JT=matchMedia("(prefers-reduced-motion: reduce)");function Z0(T,X,_,K,Y,Q,Z,M){let N=new E5(X,_,K,4,Y),B=N.attributes.normal,E=[];for(let W=0;W<B.count;W++){let S=0.57+0.43*B.getZ(W)+0.24*B.getY(W)-0.22*B.getX(W);E.push(S*0.34,S*0.34,S*0.34)}N.setAttribute("color",new L1(E,3));let U=new k2(N,new V5({vertexColors:!0,color:Q}));return U.position.set(0,Z,M),T.add(U),U}function D1(T,X,_,K,Y,Q){let Z=document.createElement("canvas");Z.width=512,Z.height=Math.round(512*_/X);let M=Z.getContext("2d");M.scale(512/X,512/X),M.translate(X/2,_/2),Q(M);let N=new j1(Z);N.colorSpace=r0;let B=new k2(new R0(X,_),new V5({map:N,transparent:!0}));B.position.set(0,K,Y),T.add(B)}function k1(T,X,_,K){let{camera:Y,weather:Q}=T,Z=new J5;T.dynamic.add(Z);let M=P0("weatherTag"),N=P0("handset"),B=new S0,E=new u,U=Z0(Z,72,166,20,10,8814448,0,-1);Z0(Z,72,166,4,2,3157801,0,1),Z0(Z,72,166,11,5.5,15590865,0,7),Z0(Z,56,23,3,1.5,1649192,57,13),D1(Z,52,18,57,14.6,(q)=>{q.fillStyle="#afdfb9",q.font="bold 5px monospace",q.fillText("W E A T H E R",-23,2,33);for(let $=0;$<3;$++)q.fillRect(15+3*$,3-2*($+1),2,2*($+1))});for(let q=-2;q<=2;q++)Z0(Z,2,6,1,0.5,6446676,-70,12.6).position.x=q*4;let W=Array.from(document.querySelectorAll("#weather button"),(q,$)=>{let V=24-$*33;Z0(Z,58,30,4,2,4670524,V,13);let n=Z0(Z,55,27,6,3,16777215,V,16);D1(n,50,21,0,3.1,(m)=>{if(m.fillStyle=m.strokeStyle="#102720",m.font="bold 7px sans-serif",m.fillText(q.textContent,-3,2.5),m.translate(-22,-8),m.scale(0.6666666666666666,0.6666666666666666),m.lineWidth=2,m.lineCap=m.lineJoin="round",m.stroke(new Path2D(q.querySelector("path").getAttribute("d"))),!$)m.beginPath(),m.arc(12,12,4,0,2*Math.PI),m.stroke()});let c=document.createElement("button");return c.setAttribute("aria-label",q.textContent),c.onclick=()=>K(q.dataset.sky),N.insertBefore(c,P0("returnRemote")),{key:n,button:c,y:V}}),S=P0("skyStatus");new MutationObserver(()=>P0("remoteStatus").textContent=S.textContent).observe(S,{childList:!0});let I=!1,G=0,F=0;M.onclick=P0("returnRemote").onclick=_,N.oncancel=(q)=>{q.preventDefault(),_()},N.onclick=(q)=>{if(q.target===N)_()};function O(q){if(I===q)return;if(I=q,F=performance.now(),q)N.showModal();else N.close();X()}function R(q){let $=JT.matches?1:Math.max(0,q-F)/440;F=q,G=I?Math.min(1,G+$):Math.max(0,G-$);let V=G*G*(3-2*G),n=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,c=0.14,m=2*c*Math.tan(Y.fov*Math.PI/360)*n/innerHeight;E.set(0,0,-c).applyQuaternion(Y.quaternion).add(Y.position),Z.position.lerpVectors(b0,E,V),Z.position.y+=0.12*Math.sin(V*Math.PI),Z.quaternion.slerpQuaternions(A1,Y.quaternion,V),Z.scale.setScalar(H5+(m-H5)*V),Z.updateMatrixWorld();for(let[p,{key:v,button:K2,y:Q2}]of W.entries()){let P=p===Q.value;if(v.material.color.set(P?16034883:14145995),v.position.z=P?15:16,K2.setAttribute("aria-pressed",String(P)),K2.disabled=V!==1,V===1){let z=n*c/(c-m*(v.position.z+3));Object.assign(K2.style,{width:56*z+"px",height:30*z+"px",top:"calc(50% - "+Q2*z+"px)"})}}return G!==Number(I)}function C(q){E.set(0,83,19).multiplyScalar(H5).applyQuaternion(A1).add(b0).project(Y);let $=(E.x+1)*innerWidth/2,V=(1-E.y)*innerHeight/2-14;if(M.hidden=I||G>0||Y.position.y<0.86||Y.position.x<b0.x||Y.position.distanceTo(b0)>2.35||Math.abs(E.z)>1||$<12||$>innerWidth-12||V<120||V>innerHeight-74,M.hidden)return;M.style.left=Math.max(85,Math.min(innerWidth-85,$))+"px",M.style.top=V+"px",M.classList.toggle("targeted",q&&D(innerWidth/2,innerHeight/2))}function D(q,$){if(M.hidden||!M.getClientRects().length)return!1;let V=M.getBoundingClientRect();return q>=V.left&&q<=V.right&&$>=V.top&&$<=V.bottom}function k(q,$){if(G||Y.position.y<b0.y)return!1;return B.setFromCamera({x:2*q/innerWidth-1,y:1-2*$/innerHeight},Y),B.intersectObject(U,!1).length>0}return R(0),{set:O,update:R,positionTag:C,hit:k,hitLabel:D}}function MT(){let T=new V0(0,_0.yaw,0),X=new u(..._0.origin),_={..._0.drums,..._0.cymbals,kick:[0.018,0.227,0.119,0.122,Math.PI/2,0]};return Object.entries(_).map(([K,[Y,Q,Z,M,N,B]])=>{let E=K in _0.cymbals?new V0(N,0,B):new V0(N,B,0,"YXZ"),U=new u(0,1,0).applyEuler(E).applyEuler(T),W=new u(Y,Q,Z).applyEuler(T).add(X);if(K in _0.drums)W.addScaledVector(U,0.0125);let S=new A5().setFromNormalAndCoplanarPoint(U,W);return{center:W,plane:S,name:K,r:M}})}function x1({camera:T,screens:X,scene:_}){let K=x0(X.tv.geometry),Y=new A5().setFromNormalAndCoplanarPoint(K.normal,K.center),Q=document.getElementById("tvMail"),Z=0,M=0;new ResizeObserver(([F])=>{Z=F.target.offsetWidth,M=F.target.offsetHeight}).observe(Q);let N=MT(),B=new S0,E=new u,U=[];B.far=2.6;let W=B.ray;function S(F,O){if(T.updateMatrixWorld(),B.setFromCamera({x:2*F/innerWidth-1,y:1-2*O/innerHeight},T),!U[0]?.parent)U=_.children.filter((D)=>D.name==="Black glass");if(B.intersectObjects(U,!1).length)return"phone";if(Y.distanceToPoint(T.position)>0&&W.intersectPlane(Y,E)){if(E.sub(K.center),Math.abs(E.dot(K.right))<K.width*0.5&&Math.abs(E.dot(K.up))<K.height*0.5)return"postcard"}let R=1/0,C=null;for(let{plane:D,center:k,name:q,r:$}of N){if(!W.intersectPlane(D,E))continue;let V=W.origin.distanceTo(E);if(V<R&&E.distanceTo(k)<$+0.017)R=V,C=q}return C}function I(F){let R=Y.distanceToPoint(T.position)/K.center.distanceTo(T.position);E.copy(K.center).addScaledVector(K.up,K.height/2).project(T);let C=(E.x+1)*innerWidth*0.5,D=(1-E.y)*innerHeight*0.5-12;if(Q.hidden=R<0.38||E.z>1||E.z<-1||C<96||C>innerWidth-96||D<115||D>innerHeight-90,Q.classList.toggle("targeted",!Q.hidden&&F&&Math.abs(C-innerWidth/2)<=Z/2&&D>=innerHeight/2&&D-M<=innerHeight/2),Q.hidden)return;Q.style.left=C+"px",Q.style.top=D+"px"}function G(F,O){let R=document.createElement("span");R.className="strike",R.style.left=F+"px",R.style.top=O+"px",document.getElementById("stage").append(R),setTimeout(()=>R.remove(),350)}return{hit:S,positionTag:I,strike:G}}var i=(T)=>document.getElementById(T),O2=i("room"),H2=document.body,b2=new URLSearchParams(location.search),N0=(T,X,_)=>Math.min(Math.max(T,X),_),w1=(T)=>String(T).padStart(2,"0"),i2=b2.has("fast"),b1=b2.has("clean"),ZT=!b2.has("view")&&!i2&&!b1,B5=matchMedia("(prefers-reduced-motion: reduce)"),f0=matchMedia("(pointer:coarse)"),E0=b2.has("mobile")||!b2.has("quality")&&(f0.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),v1=matchMedia("(max-width:760px), (max-height:550px)"),U5=()=>E0||f0.matches||v1.matches,W2=()=>document.pointerLockElement===O2,y1=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),z5=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),B2=V1(),m2=i("stage"),D5=i("enter"),f1=i("loadStatus"),B0=!1,v2=!1,o,$5=!1,h1,H0,j5,g1,X2=G1({sound:B2,preference:k5,release(){if(!X2.open)$5=W2();v0(),h1?.(),H0?.(!0)},restore(){if($5)x5();$5=!1},update(T){if(T!==void 0)o?.preview(T);else if(!X2.open)g1?.();H0?.()}});function u1(){H2.classList.toggle("portable",U5()),i("projects").querySelector("use").setAttribute("href",U5()?"#icon-phone":"#icon-pc")}u1();for(let T of[v1,f0])T.addEventListener("change",u1);function W5(){for(let T of document.querySelectorAll("[data-sound]")){T.hidden=!B2.available,T.setAttribute("aria-pressed",String(B2.enabled)),T.title=B2.enabled?"Mute sound (M)":"Turn on sound (M)",T.querySelector("use").setAttribute("href",B2.enabled?"#icon-audio":"#icon-quiet");let X=T.querySelector("span");if(X)X.textContent=B2.enabled?"Sound on":"Sound off"}if(v2)f1.textContent=z5?"Opens in fullscreen"+(B2.enabled?" with sound":""):B2.enabled?"Opens with sound":"Explore with sound off"}function k5(){B2.toggle(),H0?.(),W5()}for(let T of document.querySelectorAll("[data-sound]"))T.onclick=k5;W5();function v0(){if(W2())document.exitPointerLock()}function p1(){if(y1()||!z5)return;let T=document.documentElement;try{if(T.requestFullscreen)T.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else T.webkitRequestFullscreen?.()}catch{}}function x5(){if(f0.matches||W2()||E0)return;if(!O2.requestPointerLock){H2.classList.add("drag");return}try{O2.requestPointerLock()?.catch(()=>H2.classList.add("drag"))}catch{H2.classList.add("drag")}}function y0(T=!0){if(X2.open)return;let X=!B0;if(B0=!0,H2.classList.add("entered"),v2)m2.inert=!1,i("loading").inert=!0,O2.focus({preventScroll:!0});if(X)B2.start();if(T&&v2)x5();if(X)p1(),W5(),j5?.()}i("projects").onclick=(T)=>{if(T.metaKey||T.ctrlKey||T.shiftKey||T.altKey)return;if(T.preventDefault(),y0(!1),!v2||U5())X2.read();else o.sit()};i("pocket").onclick=()=>X2.read();function L5(T){v2=T,m2.inert=!B0||!v2,i("loading").inert=B0&&v2,H2.classList.remove("failed"),H2.classList.toggle("loaded",v2),D5.disabled=!v2,D5.onclick=()=>y0(),D5.querySelector("span").textContent=v2?"Enter room":"Restoring room",W5()}async function H3(T){let X=o5(),_=b2.has("entry")||!i2&&!b2.has("quality")&&X.slow,K=await R1(O2,{mobile:E0,onProgress:T,entry:_});K.network=X;let{camera:Y,renderer:Q,lighting:Z}=K;window.engine=K,K.toRadiance=(J)=>S5(K,J);let M=Q.getContext(),N=M.getExtension("WEBGL_debug_renderer_info"),B=!b2.has("quality")&&N&&/swiftshader|llvmpipe/i.test(M.getParameter(N.UNMASKED_RENDERER_WEBGL)),E=i2||B?0:E0?navigator.deviceMemory<=2?3:5:8,U=0,W=0,S=i2,I=!0,G=0,F=!0,O=null,R,C=[0,0],D=0,k=0,q=0,$=0,V=1,n=0,c=0,m=!1,p=new Set,v=new Map,K2=i("stick");function Q2(){if(clearTimeout(q),!k&&!document.hidden&&!m&&!X2.reading)k=requestAnimationFrame(m0)}function P(){I=!0,Q2()}g1=Q2;function z(){p.clear(),C=[0,0],v.clear(),R=null,D=0,K2.firstElementChild.style.transform=""}o=P1(K,{invalidate:P,unlock:v0,resetInput:z,portfolio:X2,sound:B2,portable:U5});let j=x1(K),x=k1(K,P,()=>h("remote"),(J)=>{B2.cue("key"),X0(J)});h1=()=>{z(),h(null)},H0=(J=X2.open||o.state==="laptop")=>{B2.setReading(J),B2.listen(Y)};let y=K.screens.tv.material.uniforms.power,f=!1,r;if(ZT&&!B5.matches)y.value=0;j5=()=>{if(f=y.value===0,!E0&&!f0.matches&&!X2.open)l();z(),H0(),P()};let a=[["settings","lights"],["help","guide"],["viewName","list"]];function h(J){O=O===J?null:J,x.set(O==="remote");for(let[H,d]of a)i(H).setAttribute("aria-expanded",String(H===O)),i(d).hidden=H!==O;if(H2.classList.toggle("open",!!O),O)v0(),z(),H2.classList.remove("hide")}a.forEach(([J])=>i(J).onclick=()=>h(J)),i("hud").addEventListener("click",(J)=>{if(J.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))B2.cue("key")});function Y2(J){if(z(),o.cancel(),W=0,G=(J+d2.length)%d2.length,G!==0)f=!1,y.value=1;let[H,d,J2,M2,,e]=d2[G],[A2,A]=Z5(G,Y.aspect);F=!0,Y.position.set(d,J2,M2),Y.rotation.set(e,A2,0,"YXZ"),Y.fov=A,Y.updateProjectionMatrix(),i("viewName").innerHTML="<i>"+w1(G+1)+"</i><span>"+H+"</span>",Array.from(i("list").children).forEach((L,g)=>L.classList.toggle("chosen",g===G)),h(null),P()}for(let[J,[H]]of d2.entries()){let d=document.createElement("button");d.innerHTML="<i>"+w1(J+1)+"</i>"+H,d.onclick=()=>Y2(J),i("list").append(d)}i("prev").onclick=()=>Y2(G-1),i("next").onclick=()=>Y2(G+1),window.view=(J,H=!0)=>{if(Y2(J),H){if(!i2)K.reflect();K.render(),U0(),H0()}I=!1,S=i2||H,U=performance.now(),window.converged=!1};function $2(J,H){if(m2.inert||X2.open||O||o.busy||o.state==="laptop"||!(J||H))return;F=!1,Y.rotation.y-=J*0.00214*Y.fov/60,Y.rotation.x=N0(Y.rotation.x-H*0.00214*Y.fov/60,-1.536,1.536),P()}function w(J){if(m2.inert||X2.open||o.busy||o.state==="laptop")return;Y.fov=N0(Y.fov+J,26,112),Y.updateProjectionMatrix(),P()}function l(){i("hint").classList.add("show"),setTimeout(()=>i("hint").classList.remove("show"),8000)}let _2=!1;function N2(){if(o.state!=="walk"||m2.inert||X2.open)return;_2=W2(),h(null),o.sit()}function y2(){if(o.state!=="laptop"||X2.open)return;if(o.stand(),_2)x5();_2=!1}i("sit").onclick=i("nearChair").onclick=N2,i("stand").onclick=y2;let o2=i("tvMail");function f2(J,H){if(m2.inert||X2.open||O||o.busy||o.state==="laptop")return null;if(W2()){if(o2.classList.contains("targeted")&&!H2.matches(".hide,.clean"))return"postcard";J=innerWidth/2,H=innerHeight/2}if(x.hit(J,H)||W2()&&x.hitLabel(J,H))return"remote";return o.hit(J,H)||j.hit(J,H)}function A0(J,H){let d=f2(J,H);if(d==="remote")h("remote");else if(d==="chair"||d==="laptop")N2();else if(d==="phone")X2.read();else if(d==="postcard")X2.contact();else if(d){if(W2())J=innerWidth/2,H=innerHeight/2;j.strike(J,H),B2.drum(d,J/innerWidth-0.5)}else if(!W2())y0()}function U0(){j.positionTag(W2()),x.positionTag(W2());let J=f2(innerWidth/2,innerHeight/2);H2.classList.toggle("chair-near",J==="chair"),H2.classList.toggle("aimed",!!J)}O2.onpointerdown=o2.onpointerdown=(J)=>{if(m2.inert||X2.open||J.button!==0)return;if(O){h(null);return}if(o.busy||o.state==="laptop")return;if(W2())return A0(J.clientX,J.clientY);if(v.set(J.pointerId,{x:J.clientX,y:J.clientY,startX:J.clientX,startY:J.clientY,moved:!1,mail:J.currentTarget===o2}),v.size>1)for(let H of v.values())H.moved=!0;O2.setPointerCapture(J.pointerId),R=J.pointerId},O2.onpointermove=(J)=>{if(W2())return;let H=v.get(J.pointerId);if(!H){if(J.pointerType==="mouse")O2.classList.toggle("hit",!!f2(J.clientX,J.clientY));return}let d=J.clientX-H.x,J2=J.clientY-H.y;if(H.x=J.clientX,H.y=J.clientY,Math.hypot(H.x-H.startX,H.y-H.startY)>5)H.moved=!0;if(v.size===2){let[M2,e]=v.values(),A2=Math.hypot(M2.x-e.x,M2.y-e.y);if(D)w((D-A2)*0.13);D=A2;return}if(R===J.pointerId&&H.moved)$2(d,J2)};function D0(J){let H=v.get(J.pointerId);if(v.delete(J.pointerId),D=0,R=v.keys().next().value,!H||H.moved||J.type!=="pointerup"||W2())return;if(H.mail)X2.contact();else A0(J.clientX,J.clientY)}O2.onlostpointercapture=O2.onpointerup=O2.onpointercancel=D0;let G2=!0,s2=0;document.addEventListener("mousemove",(J)=>{if(W2()&&!G2&&performance.now()>=s2)$2(J.movementX,J.movementY)}),document.addEventListener("pointerlockchange",()=>{if(H2.classList.toggle("locked",W2()),v.clear(),p.clear(),W2()){if(G2)s2=performance.now()+200;G2=!1,H2.classList.remove("drag")}else s2=0;U0()}),document.addEventListener("pointerlockerror",()=>{H2.classList.add("drag")}),O2.onwheel=(J)=>{J.preventDefault(),w(J.deltaY*0.024)},K2.onpointerdown=(J)=>{if(m2.inert||X2.open||o.state!=="walk")return;K2.setPointerCapture(J.pointerId),K2.onpointermove(J)},K2.onpointermove=(J)=>{if(!K2.hasPointerCapture(J.pointerId))return;let H=K2.getBoundingClientRect(),d=J.clientX-H.x-H.width*0.5,J2=J.clientY-H.y-H.height*0.5,M2=Math.max(31,Math.hypot(d,J2));C=[d/M2,J2/M2],K2.firstElementChild.style.transform="translate("+31*d/M2+"px,"+31*J2/M2+"px)",Q2()},K2.onlostpointercapture=()=>{C=[0,0],K2.firstElementChild.style.transform=""};function V2(){if(!y1())p1();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}i("full").onclick=V2,i("full").hidden=!z5,i("hdr").hidden=!K.floating;let L2=[...document.querySelectorAll("input")];function K0(){L2.forEach((J,H)=>{if(J.previousElementSibling.textContent=J.value+(H===3?" EV":"%"),H<3)Z.setComponent(H,J.value/100);else K.exposure.value=6*2**Number(J.value)}),P()}L2.forEach((J)=>J.oninput=K0);function $0(J){K.mode.value=J,document.querySelectorAll("[data-mode]").forEach((H)=>H.classList.toggle("chosen",+H.dataset.mode===J)),K0()}document.querySelectorAll("[data-mode]").forEach((J)=>J.onclick=()=>$0(+J.dataset.mode));let Y0,n2=0,h2=1/0,r2=!1,g2=i("skyStatus"),Q0=i("details");function L0(){if(K.detailed)return Promise.resolve();if(!Y0)Q0.hidden=!0,Y0=K.refine().then(()=>{P()}).catch((J)=>{throw Y0=null,Q0.hidden=!1,J});return Y0}Q0.onclick=async()=>{g2.textContent="Loading full detail…";try{await L0(),g2.textContent=""}catch{g2.textContent="Still using the smaller room. Try again."}};let I5=["clear","rain","storm"];async function X0(J){let H=I5.indexOf(J);if(H<0)return;let d=++n2;if(g2.textContent="",K.weather.value===H)return;try{if(g2.textContent=K.detailed?"Loading light…":"Loading the full room and lighting…",await L0(),d!==n2)return;let J2=await K.getLight(J);if(d!==n2)return;K.applyLight(J2),K.weather.value=H,K.elapsed.value=K.stormLight.value=0,h2=H===2?performance.now()+8200:1/0,r2=!1,B2.setWeather(H);for(let M2 of document.querySelectorAll("[data-sky]"))M2.setAttribute("aria-pressed",String(M2.dataset.sky===J));L2[0].value=[30,55,61][H],L2[1].value=H?0:100,L2[1].disabled=!!H,L2[3].value=[-0.1,0.2,0.3][H],g2.textContent="",K0()}catch(J2){if(d===n2)g2.textContent="Couldn’t load this weather. Tap to retry.";console.warn(J2)}}document.querySelectorAll("[data-sky]").forEach((J)=>J.onclick=()=>X0(J.dataset.sky)),i("reset").onclick=()=>{L2.forEach((J,H)=>{if(!K.weather.value||H===2)J.value=J.defaultValue}),$0(0),X0("clear")},B5.addEventListener("change",()=>{K.stormLight.value=0,P()});function h0(J,H){let d=URL.createObjectURL(J),J2=document.createElement("a");J2.href=d,J2.download="Room-"+d2[G][0]+"."+H,J2.click(),setTimeout(()=>URL.revokeObjectURL(d),9000)}i("save").onclick=()=>{K.render(0,!1,W>0),O2.toBlob((J)=>h0(J,"png"))},i("hdr").onclick=()=>{if(W===0)K.render();h0(S5(K,W),"hdr")},window.onkeydown=(J)=>{if(J.ctrlKey||J.altKey||J.metaKey)return;let H=J.key.toLowerCase();if(H==="m"&&!J.repeat&&B2.available)return k5();if(X2.open||O==="remote")return;if(m2.inert){if(v2&&!J.repeat&&H==="enter"&&(J.target===H2||J.target===O2))J.preventDefault(),y0();return}if(J.target instanceof HTMLInputElement&&H.startsWith("arrow"))return;if((J.target instanceof HTMLButtonElement||J.target instanceof HTMLAnchorElement)&&(H===" "||H==="enter"))return;if(H.startsWith("arrow")||H===" ")J.preventDefault();if(J.repeat)return;if(H==="escape"){if(o.state==="walk")h(null),v0();return}if(H==="c"&&!o.busy)return X2.contact();if((H==="b"||H===" ")&&o.state==="laptop")return y2();if(o.busy||o.state==="laptop")return;if(H==="f")return V2();if(H===" ")return N2();if(H==="enter"){if(W2())A0(0,0);else y0();return}if(H==="0")return Y2(9);if(/^[1-9]$/.test(H))return Y2(Number(H)-1);if(o.state==="walk"){if(H==="tab"&&!J.shiftKey&&(W2()||J.target===O2||J.target===H2)&&(!O||O==="help")){if(J.preventDefault(),h("help"),!O)i("help").focus();return}if(H==="l")return h("settings");if(H==="?")return h("help");if(H==="h"){h(null),H2.classList.toggle("hide");return}}if(!O&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(H))p.add(H),Q2()},window.onkeyup=(J)=>p.delete(J.key.toLowerCase()),window.onblur=z;let j0=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,q2,2.17,3.51],[1.55,3.5,4.54,p2],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function g0(J){let H=(I2)=>Number(p.has(I2)),d=H("arrowright")-H("arrowleft"),J2=H("arrowdown")-H("arrowup"),M2=p.has("shift");if(M2&&(d||J2))$2(J*d*732,J*J2*620);let e=H("d")-H("a")+C[0]+(M2?0:d),A2=H("s")-H("w")+C[1]+(M2?0:J2),A=H("e")-H("q");if(o.state!=="walk"||!(e||A||A2))return;if(e||A2)i("hint").classList.remove("show");F=!1;let L=Y.position,g=Y.rotation.y,s=Math.cos(g),t=Math.sin(g),T2=(p.has("shift")?2.22:1.16)*J/Math.max(1,Math.hypot(e,A2)),F2=N0(L.x+(e*s+A2*t)*T2,0.204,q2-0.221),c2=N0(L.z+(A2*s-e*t)*T2,0.19,p2-0.195),j2=L.x,C2=L.z,U2=(I2,W0)=>j0.some(([m1,c1,l1,d1])=>I2>m1&&I2<c1&&W0>l1&&W0<d1);if(!U2(F2,L.z))L.x=F2;if(!U2(L.x,c2))L.z=c2;L.y=N0(L.y+A*0.84*J,0.73,1.93),B2.walk(Math.hypot(L.x-j2,L.z-C2),p.has("shift"),L.z<1.33&&L.x>1.94),I=!0}function J0(){let J=Y.aspect,[H,d]=Z5(G,J);K.resize(V);let[J2,M2]=Z5(G,Y.aspect);o.resize(M2-d,F?J2-H:0,J),P()}window.onresize=J0;function t2(){z(),cancelAnimationFrame(k),k=$=0,clearTimeout(q)}document.addEventListener("visibilitychange",()=>document.hidden?t2():P()),O2.addEventListener("webglcontextlost",(J)=>{J.preventDefault(),m=!0,v0(),t2(),L5(!1),i("progressValue").textContent="",f1.textContent="Restoring the display…"}),O2.addEventListener("webglcontextrestored",()=>{m=!1,K.restore(),J0(),L5(!0)});let u0=B?1:navigator.deviceMemory<=2?1:navigator.deviceMemory<=4?1.35:1.8;function p0(J){if(!E0||!U||f||J>400||J<=0||o.state==="laptop")return;if(n=J>46?n+1:Math.max(0,n-1),c=J<24?c+1:Math.max(0,c-3),n>=12&&V>0.62)V=Math.max(0.62,V*0.82),c=n=0,J0();else if(c>=60&&V<u0)V=Math.min(u0,V*1.18),c=n=0,J0()}function m0(J){if(k=0,X2.reading){$=0;return}let H=B0&&K.weather.value>0&&!B5.matches;if(H){K.elapsed.value=J*0.001;let e=J-h2;if(K.stormLight.value=e>=0&&e<1300?Math.sin(Math.PI*Math.sqrt(e/1300))**2:0,e>=1650&&!r2)B2.thunder(),r2=!0;if(e>4100)h2=J+14000+Math.random()*18000,r2=!1}let d=$?J-$:16,J2=Math.min(0.066,d*0.001);if(f){r??=J;let e=B5.matches||o.busy?1:N0((J-r-440)/870,0,1);if(y.value!==e)y.value=e,I=!0;f=e<1}if(o.busy)o.tick(J),I=!0;else if(!m2.inert&&!X2.open&&!O)g0(J2);let M2=I&&x.update(J);if(I){if(B0)H0();if(p0(J-U),!i2)K.reflect(!1);K.render(),U0(),U=J,W=0,window.converged=!1,S=i2,I=!1}else if(!S&&J-U>=185){let e=K.reflect();if(S=!0,e)K.render()}else if(S&&W<E&&J-U>=205){if(!W)K.seedHistory();else K.render(W,!0);W++}else if(H&&o.state==="walk"&&!X2.open&&window.converged){if(K.glassVisible||K.flashing)K.presentRain()}if(M2)I=!0;if(window.converged=!f&&S&&W===E,f||o.busy||p.size||C[0]||C[1]||I)$=J,Q2();else if($=0,!window.converged){let e=(S?205:185)-(performance.now()-U);if(e>1)q=setTimeout(Q2,e);else Q2()}else if(H&&o.state==="walk"&&!X2.open&&(K.glassVisible||K.weather.value===2))q=setTimeout(Q2,B?120:E0?45:25)}if(Y2(N0(parseInt(b2.get("view"))||0,0,d2.length-1)),K0(),!i2)K.reflect(!1);if(K.render(),U0(),I=!1,U=performance.now(),L5(!0),B0)j5();if(o.preview(X2.current),H2.classList.toggle("locked",W2()),b1)H2.classList.add("clean");if(window.ready=window.completeFrame=!0,_){if(Q0.hidden=!X.saveData,!X.saveData)setTimeout(()=>L0().catch(()=>{}),200)}if(b2.has("weather"))X0(b2.get("weather"))}export{H3 as start};
