import{$ as y2,A as o5,B as b0,C as Q0,D as V1,E as K0,F as s5,G as w1,H as R1,I as T5,J as n5,K as r5,L as z5,M as j5,N as v2,O as s0,P as M5,Q as b1,R as J5,S as E5,W as S0,a as F1,aa as K5,b as Q5,ba as Z5,c as G1,ca as P0,d as a0,da as u5,e as d5,ea as D0,f as A5,fa as W1,g as q0,ga as p5,h as R0,ha as S1,i as C1,ia as Y5,j as X5,ja as V2,k as i0,ka as w0,l as o0,la as c2,m as h5,ma as v1,n as g5,na as A0,o as q1,oa as D5,p as U1,pa as _2,q as i5,r as e0,ra as N0,s as p2,t as k1,u as h,v as V0,w as b2,x as Y0,y as L0,z as _5}from"./three.js?v=p3ja4nr3";var L2=384,T0=128,C0=L2+2*T0,d2=[0.27,0.73].flatMap((K)=>[0.17,0.5,0.84].map((X)=>[+(V2*K).toFixed(3),1.22,+(c2*X).toFixed(3)])),C2=[0.03,0.09,0.2,0.38,0.62];function q5(K,X=1){let _=new s0(K,L2*d2.length/X,C0/X,g5,h5);return _.internalFormat="RGB9_E5",_.minFilter=_.magFilter=q0,_.generateMipmaps=!1,_.needsUpdate=!0,_}var n1=(K,X)=>{let _=new Uint32Array(X);for(let T=0;T<X;T++){let Q=Math.max(0,K[T*4]),Y=Math.max(0,K[T*4+1]),M=Math.max(0,K[T*4+2]),Z=Math.max(Q,Y,M,0.000001),E=Math.max(-16,Math.floor(Math.log2(Z)))+16,H=2**(E-24);if(Math.round(Z/H)>511)E++,H*=2;_[T]=(E<<27|Math.round(M/H)<<18|Math.round(Y/H)<<9|Math.round(Q/H))>>>0}return _};async function c5(K,X,_,T){let Q=new b2(L2*d2.length,C0,{type:i0,depthBuffer:!1}),Y=new v2(new S0(2,2),new y2({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new p2},tile:{value:1},size:{value:_}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));Y.frustumCulled=!1;let M=new P0(-1,1,1,-1,0,2),Z=Y.material.uniforms,E=Q.width*C0,H=new p5(_,{type:o0,generateMipmaps:!0,minFilter:R0}),N;T(null);for(let U=0;U<2;U++){for(let[S,W]of d2.entries()){console.info("Pass",U+1,"probe",S+1);let q=new u5(0.05,32,H);q.position.set(...W),q.update(K,X),Z.src.value=H.texture;for(let[G,F]of C2.entries()){let R=G?T0:L2,C=S*L2+(G?(G-1)%2*T0:0),$=G?L2+Math.floor((G-1)/2)*T0:0;Z.alpha.value=F,Z.tile.value=R,Z.origin.value.set(C,$),Q.viewport.set(C,$,R,R),Q.scissor.set(C,$,R,R),Q.scissorTest=!0;let s=K.autoClear;K.autoClear=!1,K.setRenderTarget(Q),K.render(Y,M),K.setRenderTarget(null),K.autoClear=s}}let I=new Float32Array(E*4);K.readRenderTargetPixels(Q,0,0,Q.width,C0,I),N=n1(I,E),T(q5(N))}return N}function r0(K,X){let _=new Int32Array(X).fill(-1),T=new Int32Array(X).fill(-1);for(let Q=0;Q<K.length;Q+=3)for(let Y=0;Y<3;Y++){let M=K[Q+Y],Z=K[Q+(Y+1)%3],E=K[Q+(Y+2)%3],H=Math.min(Z,E),N=Math.max(Z,E);if(N<M){if(T[M]<0||H>_[M]||H===_[M]&&N>T[M])_[M]=H,T[M]=N}else if(H<M&&T[M]<0)_[M]=Math.max(_[M],H)}for(let Q=0;Q<X;Q++){if(_[Q]<0)_[Q]=Q-1;if(T[Q]<0)T[Q]=_[Q]}return{a:_,b:T}}var m5=(K,X,_)=>{let T=K[X]|K[_+X]<<8;return T>>>1^-(T&1)};function r1(K,{a:X,b:_}){let T=K.length/2,Q=new Int32Array(T);for(let Y=0;Y<T;Y++)Q[Y]=(Y?Q[X[Y]]+Q[_[Y]]>>1:0)+m5(K,Y,T);return Q}function t0(K,X,_,{steps:T,turns:Q}){let Y=new Uint16Array(12*X);for(let E=0;E<12;E+=4){let[H,N,U,I]=[0,0,0,0].map(()=>r1(K(2*X),_));for(let S=0,W=E;S<X;S++,W+=12)Y[W]=Math.min(65535,(N[S]+H[S])*257/T+0.5),Y[W+1]=Math.min(65535,H[S]*257/T+0.5),Y[W+2]=Math.min(65535,(U[S]+H[S])*257/T+0.5),Y[W+3]=Math.min(65535,I[S]*257/Q+0.5)}return Y}var t1=0.002;function a1(K,X,_){let T=X%_?K[X-1]:0,Q=X>=_?K[X-_]:0,Y=X%_&&X>=_?K[X-_-1]:0;return Y>=Math.max(T,Q)?Math.min(T,Q):Y<=Math.min(T,Q)?Math.max(T,Q):T+Q-Y}function l5(K,X,_,T){let[Q,Y,M]=[0,0,0].map(()=>{let N=K(2*X),U=new Int32Array(X);for(let I=0;I<X;I++)U[I]=a1(U,I,_)+m5(N,I,X);return U}),Z=-16*T,E=Float32Array.from({length:32*T},(N,U)=>Math.max(0,2**((U+Z)/T)-t1)),H=new Uint32Array(X);for(let N=0;N<X;N++){let U=E[Q[N]-Z],I=E[Q[N]+Y[N]-Z],S=E[Q[N]+M[N]-Z],W=Math.max(I,U,S,0.000001),q=Math.max(-16,Math.floor(Math.log2(W)))+16,G=2**(24-q);if(Math.round(W*G)>511)q++,G*=0.5;H[N]=(q<<27|Math.round(S*G)<<18|Math.round(U*G)<<9|Math.round(I*G))>>>0}return H}async function t5(K){let X=await fetch(K);if(!X.ok)throw Error("Could not load "+K+" ("+X.status+")");return X}function e1(){return new Promise((K,X)=>{let _=new URL("./model-worker.js",import.meta.url);_.search=new URL(import.meta.url).search;let T=new Worker(_,{type:"module"});T.onmessage=(Q)=>{T.terminate(),K(Q.data)},T.onerror=(Q)=>{T.terminate(),X(Error(Q.message||"Could not build the room"))}})}function a5(){let K=navigator.connection,X=performance.getEntriesByType("resource").filter((Y)=>Y.transferSize>0&&Y.encodedBodySize>30000&&Y.responseEnd>Y.responseStart&&/\/(three\.js|poster[^/]*|doorway-[^/]*)($|\?)/.test(Y.name)),_=X.reduce((Y,M)=>Y+M.encodedBodySize,0),T=X.reduce((Y,M)=>Y+M.responseEnd-M.responseStart,0),Q=T?_*0.008/T:K?.downlink;return{mbps:Q,saveData:!!K?.saveData,slow:!!K?.saveData||Q<8||!T&&/2g|3g/.test(K?.effectiveType)}}async function R5(K,X){let _=await t5(K),T=Number(_.headers.get("content-length")),Q=_.body,Y=0;if(T&&X)Q=Q.pipeThrough(new TransformStream({transform(Z,E){Y+=Z.byteLength,X(Math.min(1,Y/T)),E.enqueue(Z)}}));let M=await new Response(Q.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();return X?.(1),M}async function TT(K,X,_){let T=await R5(K,_),Q=new Uint8Array(T),Y=0;function M(S){let W=Q.subarray(Y,Y+S);if(W.length!==S)throw Error("Incomplete room data");return Y+=S,W}function Z(S,W){let q=M(S*W),G=new Uint8Array(q.length);for(let F=0,R=0;F<W;F++){let C=0;for(let $=F;$<q.length;$+=W)C=G[$]=C+q[R++]&255}return G}function E(S,W){let q=W<65536?new Uint16Array(S):new Uint32Array(S),G=0;for(let F=0;F<S;F++){let R=0,C=0,$;do $=Q[Y++],R|=($&127)<<C,C+=7;while($>127);if(G+=R>>>1^-(R&1),G<0||G>=W)throw Error("Bad mesh index");q[F]=G}return q}let H=new DataView(T).getUint32(0,!0);Y=4;let N=JSON.parse(new TextDecoder().decode(M(H)));if(N.version!==4)throw Error("Room version mismatch. Reload the page.");let U={};for(let[S,W]of Object.entries(N.images||{}))U[S]=new Blob([M(W)],{type:"image/webp"});let I=N.atlas?l5(M,N.atlas,L2*d2.length/(X?2:1),N.reflectionSteps):null;return{info:N,images:U,atlas:I,take:M,indices:E,channels:Z,check:()=>{if(Y!==T.byteLength)throw Error("Room data size mismatch")}}}async function S5(K,X,_=!1){let[T,Q]=await Promise.all([K?null:e1(),TT(_?"./entry.dat":K?"./mobile/room.dat":"./room.dat",K,X)]),{info:Y,atlas:M,indices:Z,channels:E,take:H}=Q;if(T&&(T.count!==Y.count||T.meshes.length!==Y.models.length))throw Error("Lighting does not match the room. Refresh to load the new version.");let N=Y.models.map((U,I)=>{let S,W,q,G,F,R,C=U.v;if(K){G=Z(U.indices,C);let V=new Uint16Array(E(C,6).buffer);S=Float32Array.from(V,(P)=>P*0.0001-0.5),W=new Int8Array(H(3*C).slice().buffer),q=U.mapped?new Uint16Array(E(C,4).buffer):new Uint16Array(2*C),R=t0(H,C,r0(G,C),U),F=Y5(S,G,U.moving||U.skip)}else{let V=T.meshes[I];if(V.name!==U.name||V.position.length!==3*C)throw Error("Stale geometry data for "+U.name);S=V.position,W=V.normal,q=V.uv,G=V.indices,F=V.ranges,R=t0(H,C,r0(G,C),U)}let $=new T5;$.setAttribute("position",new K0(S,3)),$.setAttribute("normal",new K0(W,3,K)),$.setAttribute("uv",K?new s5(q,2):new K0(q,2)),$.setIndex(new K0(G,1));let s=new n5(R,12);["skyDirect","skyBounce","sunBounce"].forEach((V,P)=>$.setAttribute(V,new r5(s,4,4*P,!0)));let O=Z(U.proxy,C);return{g:$,m:{...U,color:new o5(...U.color)},ranges:F,proxy:O}});return Q.check(),{models:N,images:Q.images,atlas:M&&q5(M,K?2:1)}}async function P5(K,X,_,T){let Q=T?Object.keys(T):await(await t5("./textures.json")).json(),Y={},M=0,Z=new K5,E=Math.min(X?2:8,K.capabilities.getMaxAnisotropy());return await Promise.all(Q.map(async(H)=>{let N=T?URL.createObjectURL(T[H]):X?"./mobile/"+H+".webp":"./t/"+H+".jpg",U;try{U=Y[H]=await Z.loadAsync(N)}finally{if(T)URL.revokeObjectURL(N)}let I=H.startsWith("hills")||H==="ground";if(U.colorSpace=I?i5:e0,U.wrapS=U.wrapT=I?d5:a0,I)U.generateMipmaps=!1,U.minFilter=q0;U.anisotropy=E,_?.(++M/Q.length)})),Y}async function e5(K,X,_){let T=new Uint8Array(await R5((X?"./mobile/":"./")+K+".dat")),Q=5;if(T[0]!==4||new DataView(T.buffer).getUint32(1,!0)!==_.reduce((Z,{m:E})=>Z+E.v,0))throw Error("Weather version mismatch");let Y=(Z)=>T.subarray(Q,Q+=Z),M=_.map(({g:Z,m:E})=>t0(Y,E.v,r0(Z.index.array,E.v),E));if(Q!==T.length)throw Error("Weather data size mismatch");return M}async function T1(K,X,_){let T=await R5(K?"./entry-lamp.dat":X?"./mobile/lamp.dat":"./lamp.dat");if(T.byteLength!==_.reduce((Y,{m:M})=>Y+4*M.v,0))throw Error("Lamp version mismatch");let Q=0;for(let{m:Y,g:M}of _)M.setAttribute("lampLight",new K0(new Uint8Array(T,Q,4*Y.v),4,!0)),Q+=4*Y.v}function KT(K){return K.wrapS=K.wrapT=a0,K.magFilter=q0,K.minFilter=R0,K.generateMipmaps=!0,K.needsUpdate=!0,K}function K1(K){let X=K?512:1024,_=X/640,T=new Uint8Array(X*X*4),Q=973,Y=()=>(Q=Math.imul(Q,1664525)+1013904223>>>0)/4294967296,M=Math.PI*2;for(let Z=0;Z<16;Z++){let E=Y()*M,H=Y()*M,N=Y()*M,U=Y()*124-62;for(let I=0;I<X;I++){let S=M*I/X,W=128+U+34*Math.sin(3*S+E)+17*Math.sin(8*S+H)+8*Math.sin(19*S+N)+4*Math.sin(37*S+H),q=(I*X+Z*X/16)*4;for(let G=q;G<q+X/4;G+=4)T[G]=T[G+1]=128,T[G+3]=W}}for(let Z=0;Z<1550;Z++){let E=Y()*X,H=Y()*X,N=(0.55+2.45*Y()**4)*_,U=N*(0.88+Y()*0.4);for(let I=Math.floor(H-U);I<=H+U+1;I++)for(let S=Math.floor(E-N);S<=E+N+1;S++){let W=(S-E)/N,q=(I-H)/U,G=Math.min(1,0.5+(1-Math.sqrt(W*W+q*q))*N),F=4*((I&X-1)*X+(S&X-1));if(G*255<=T[F+2])continue;T[F]=128+W*G*126,T[F+1]=128+q*G*126,T[F+2]=G*255}}return KT(new s0(T,X,X))}var Y1=`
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
}`,Q1=`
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
}`;var H2=(K)=>K.toFixed(4),X1=`
attribute vec4 skyDirect, skyBounce, sunBounce, lampLight;
centroid varying vec3 mean;
uniform vec3 lighting;
uniform float night,lampReady;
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
  if(lampReady>.5){
   vec4 energy=lampLight*lampLight;
   energy*=energy;
   vec3 directLamp=vec3(1.,.425,.145)*energy.x;
   skylight+=3.2*directLamp;
   indirect+=3.2*energy.yzw*(lighting.z/16.);
   vec3 direction=normalize(vec3(.122,.836,3.485)-world);
   mean=mix(mean,direction*.76,directLamp.x/(.002+directLamp.x));
  }
 }
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,J1=`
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
uniform float probe,weather,night,lampReady;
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
const int PROBES=${d2.length};
const vec3 spot[PROBES]=vec3[PROBES](${d2.map((K)=>"vec3("+K.map(H2)+")")});
vec2 octa(vec3 d){
 d/=abs(d.x)+abs(d.y)+abs(d.z);
 return d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);
}
vec3 level(int probe,vec2 e,int l){
 float s=l==0?${H2(L2)}:${H2(T0)};
 vec2 at=vec2(float(probe)*${H2(L2)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${H2(T0)},${H2(L2)}+float((l-1)/2)*${H2(T0)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${H2(L2*d2.length)},${H2(C0)}),0.).rgb;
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
 float k=alpha<${H2(C2[1])}?(alpha-${H2(C2[0])})/${H2(C2[1]-C2[0])}:alpha<${H2(C2[2])}?1.+(alpha-${H2(C2[1])})/${H2(C2[2]-C2[1])}:alpha<${H2(C2[3])}?2.+(alpha-${H2(C2[2])})/${H2(C2[3]-C2[2])}:3.+(alpha-${H2(C2[3])})/${H2(C2[4]-C2[3])};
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
  // Keep an immediate approximation while the tier-specific bake downloads.
  if(lampReady<.5){
   vec3 lamp=vec3(.122,.836,3.485)-world;
   float r2=dot(lamp,lamp);
   float cosine=max(0.,dot(n,lamp)*inversesqrt(.001+r2));
   float shade=smoothstep(.53,.77,world.y);
   ambient+=vec3(1.,.425,.145)*(.032*(.06+.94*shade)*cosine/(.048+r2)+.014/(.72+r2));
  }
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
`,M1=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,Z1=`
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
}`,_1=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,E1=`
void main(){gl_FragColor=vec4(1.);}`,V5=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,N1=`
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
}`,H1=`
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
}`,B1=`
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
}`;function I1(K,X,_,T,Q,Y){let M=Math.min(Y?1024:4096,K.capabilities.maxTextureSize),Z=new P0,E=new h(V2/2,w0/2,c2/2);Z.position.copy(E).addScaledVector(Q,14),Z.lookAt(E),Z.updateMatrixWorld();let H=new Q0(new h(-0.2,-0.2,-0.2),new h(V2+0.35,w0+0.2,c2+0.2)).applyMatrix4(Z.matrixWorldInverse),{min:N,max:U}=H;Object.assign(Z,{left:N.x,right:U.x,bottom:N.y,top:U.y,near:-U.z-0.1,far:-N.z+0.1}),Z.updateProjectionMatrix();let I=new Y0().makeTranslation(0.5,0.5,0.5).multiply(new Y0().makeScale(0.5,0.5,0.5)).multiply(Z.projectionMatrix).multiply(Z.matrixWorldInverse),S=new V0(1/M,Math.max(U.x-N.x,U.y-N.y),Z.far-Z.near,0.006),W=(y,k)=>new b2(y,k,{depthTexture:new J5(y,k,Y?X5:i0),minFilter:A5,magFilter:A5,format:U1}),q=W(M,M),G=new y2({vertexShader:_1,fragmentShader:E1,side:Q5,colorWrite:!1}),F=new b0;F.overrideMaterial=G;let R=new Q0,C=new h;for(let y of T){if(y.parent!==X)continue;let k=new v2(y.geometry,G);k.matrix=y.matrix,k.matrixAutoUpdate=!1,F.add(k);let T2=y.geometry.attributes.position;for(let K2=0;K2<T2.count;K2++){C.fromBufferAttribute(T2,K2);let r=Math.hypot(C.x-_2.x,C.z-_2.z);R.expandByPoint(C.set(_2.x-r,C.y,_2.z-r)),R.expandByPoint(C.set(_2.x+r,C.y,_2.z+r))}}let $=[_,...X.children.filter((y)=>y.name==="Eyeglass lens"||T.includes(y))];R.applyMatrix4(I);let s=(y)=>Math.min(M,Math.max(0,Math.round(y*M))),O=new W1(new p2(s(R.min.x),s(R.min.y)),new p2(s(R.max.x),s(R.max.y))),V=O.getSize(new p2),P=W(V.x,V.y),l;function d(y){$.forEach((k)=>k.visible=!1),X.overrideMaterial=G,K.setRenderTarget(q),K.render(X,Z),K.setRenderTarget(null),X.overrideMaterial=null,$.forEach((k)=>k.visible=!0),K.initRenderTarget(P),K.copyTextureToTexture(q.depthTexture,P.depthTexture,O),l=void 0,g(y)}function g(y){if(l===y)return;if(l!==void 0)K.copyTextureToTexture(P.depthTexture,q.depthTexture,null,O.min);l=y,F.updateMatrixWorld(!0);let k=K.autoClear;K.autoClear=!1,K.setRenderTarget(q),K.render(F,Z),K.setRenderTarget(null),K.autoClear=k}return d(0),{dispose(){q.dispose(),P.dispose(),G.dispose()},map:q.depthTexture,matrix:I,info:S,update:g,restore:d}}function v0(K){let{position:X,uv:_}=K.attributes,T=[[0,1],[1,1],[1,0],[0,0]].map(([N,U])=>{for(let I=0;I<X.count;I++)if(_.getX(I)===N&&_.getY(I)===U)return new h().fromBufferAttribute(X,I);throw Error("Missing corner on display")}),Q=T[1].clone().sub(T[0]),Y=T[0].clone().sub(T[3]),M=Q.length(),Z=Y.length();Q.normalize(),Y.normalize();let E=Q.clone().cross(Y),H=T[2].clone().lerp(T[0],0.5);return{width:M,height:Z,right:Q,up:Y,normal:E,center:H,corners:T}}function O1(K,X,_){let{width:T,height:Q,center:Y,normal:M,right:Z,up:E,corners:H}=v0(K.geometry),N=new Z5,U=new b2(X?192:512,X?108:288,{type:_,generateMipmaps:!0,minFilter:R0,depthBuffer:!0}),I=new M5,S=new Y0,W=new h,q=N.position,G=new h,F=new h,R=K.material.uniforms,C=-1,$=!1,s=0;function O(){R.reflected.value=null,R.mirror.value=0,C=-1}function V(P,l,d,g,y){if(C===g&&F.equals(d.position)&&($||!y))return!1;W.subVectors(d.position,Y);let k=W.dot(M);if(k<0.035)return!1;if(d.updateMatrixWorld(),I.setFromProjectionMatrix(S.multiplyMatrices(d.projectionMatrix,d.matrixWorldInverse)),I.planes.some((D)=>H.every((L)=>D.distanceToPoint(L)<0)))return!1;let T2=W.dot(Z),K2=W.dot(E);q.copy(d.position).addScaledVector(M,-2*k),N.up.copy(E),N.lookAt(G.copy(q).add(M)),N.projectionMatrix.makePerspective(T2-T/2,T2+T/2,Q/2-K2,-Q/2-K2,k,k+10),N.projectionMatrixInverse.copy(N.projectionMatrix).invert();let r=P.getRenderTarget();K.visible=!1;try{P.setRenderTarget(U),P.render(l,N)}finally{K.visible=!0,P.setRenderTarget(r)}return F.copy(d.position),C=g,$=y,s++,R.reflected.value=U.texture,R.mirror.value=1,!0}return{dispose(){O(),U.dispose()},clear:O,capture:V,get captures(){return s}}}function YT(K){if(K.texture==="print")return 20;if(K.name.startsWith("Oak plank"))return 9;if(K.name==="Woven back")return 7;if(K.name==="Eyeglass lens")return 17;if(K.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(K.texture)&&K.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[K.name]||0}var w=(K)=>({value:K});function QT(K){return K.intersectsBox(this.geometry.boundingBox)}async function P1(K,{mobile:X=!1,onProgress:_,entry:T=!1}={}){let Q=new S1({canvas:K,powerPreference:X?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),Y=new Z5(68,1,0.021,32),M=new b0,Z=new b0,E=[],H=[],N=Q.extensions.has("EXT_color_buffer_float")||Q.extensions.has("EXT_color_buffer_half_float"),U={type:N?o0:C1,format:q1,depthBuffer:!1},I=0,S=0,W=()=>_?.(Math.round(42*I+38*S));async function q(A){return Promise.all([S5(X,A?(x)=>{I=x,W()}:void 0),P5(Q,X,A?(x)=>{S=x,W()}:void 0)])}async function G(){let A=await S5(!0,(x)=>_?.(Math.round(72*x)),!0);return[A,await P5(Q,!0,null,A.images)]}let[{models:F,atlas:R},C]=T?await G():await q(!0);_?.(85);let $=w(new h(1,1,1)),s=w(0),O=w(T?0:1),V=w(R),P=w(0),l=w(new h(...D5.dir)),d=w(new h(...D5.color)),g=w(null),y=w(new Y0),k=w(new V0),T2=w(0.36),K2=w(new h(V2,w0,c2)),r=w(A0.map((A)=>new V0(A.z,A.width/2,(A.top+A.bottom)/2,(A.top-A.bottom)/2))),D=X?{MOBILE:1}:{},L={},z=w(1),j=w(0),b=w(0),m=w(0),t=0,u=0;Q.setOpaqueSort((A,x)=>A.renderOrder-x.renderOrder||A.z-x.z||A.material.id-x.material.id);function i(A,x,p,{first:n,count:e,lo:Y2,hi:R2},l2,z2,G2){let U2=new T5;U2.attributes=x.attributes,U2.setIndex(p),U2.setDrawRange(n,e),U2.boundingBox=new Q0(new h(...Y2),new h(...R2)),U2.boundingSphere=U2.boundingBox.getBoundingSphere(new R1);let P2=new v2(U2,l2);if(P2.matrixAutoUpdate=!1,P2.name=z2.name,P2.renderOrder=G2,z2.moving)H.push(P2);else P2.intersectsFrustum=QT;return A.add(P2),P2}let X2=w(0),v;function a(){let A=F;return v??=T1(T,X,A).then(()=>{if(A!==F)return;X2.value=1,t++}).catch((x)=>{if(A===F)v=null;throw x})}let N2=[];function I2(){for(let[A,{g:x,m:p,ranges:n,proxy:e}]of F.entries()){let Y2=YT(p),R2=Y2===7||Y2===10||Y2===17,l2=N2[A]??=new y2({defines:D,vertexShader:X1,fragmentShader:J1,side:Q5,transparent:R2,depthWrite:!R2,uniforms:{lampReady:X2,night:j,weather:b,stormLight:m,finishType:w(Y2),reflected:w(null),mirror:w(0),power:z,lighting:$,mode:s,probe:O,reflections:V,sunDir:l,sunColor:d,shadowMap:g,shadowMatrix:y,shadowInfo:k,jitter:P,bounds:K2,sashes:r,albedo:w(p.color),paper:w(C.emulsion),surface:w(Y2===6?C.hills:C[p.texture]||C.emulsion),hasTexture:w(p.texture?1:0),params:w(new V0(p.rough,p.metal,p.bump,p.emit||0))}});l2.defaultAttributeValues.lampLight=[0,0,0,0];let z2=p.name==="Crease"?3:Y2===11||p.name==="Ceiling"?2:Y2===9?1:0;for(let G2 of n){let U2=i(M,x,x.index,G2,l2,p,z2);if(Y2===5||Y2===6)E.push(O1(U2,X,U.type));if(Y2===5)L.tv=U2;if(Y2===6)L.monitor=U2;if(Y2===15)L.laptop=U2}if(e.length&&Y2!==5&&Y2!==6){let G2=new K0(e,1),U2=Y5(x.attributes.position.array,e,p.moving||p.skip,X?6500:3000);for(let P2 of U2)i(Z,x,G2,P2,l2,p,z2)}}}I2();let S2=new v2(new E5(1,1,1),new y2({vertexShader:M1,fragmentShader:Z1,side:F1,depthWrite:!1,uniforms:{night:j,weather:b,stormLight:m,lighting:$,bounds:K2,sashes:r,sunDir:l,outdoorGain:T2,hills:w(C.hills),hillsDepth:w(C.hillsdepth),ground:w(C.ground)}}));S2.frustumCulled=!1,S2.renderOrder=100,M.add(S2),Z.add(S2.clone());let A2;function s2(){A2?.dispose(),A2=I1(Q,M,S2,H,l.value,X||T),g.value=A2.map,y.value=A2.matrix,k.value=A2.info}s2();let n2=new _5;M.add(n2);async function I0(){if(!T)return;let[A,x]=await q(!1);if(F.length!==A.models.length||F.some(({m:n},e)=>n.name!==A.models[e].m.name))throw Error("Room tiers do not match");for(let[n,e]of Object.entries(x)){let Y2=C[n];Y2.dispose(),Y2.image=e.image,Y2.anisotropy=e.anisotropy,Y2.needsUpdate=!0}M.remove(n2);for(let n of[M,Z])for(let e of[...n.children]){if(e.geometry===S2.geometry)continue;n.remove(e),e.geometry.dispose()}for(let n of E)n.dispose();E.length=H.length=0,X2.value=0,v=null,F=A.models,V.value=A.atlas,O.value=1,T=!1,I2();let p=u;u=NaN,B(p),s2(),M.add(n2)}let p0,r2=new Map;async function j0(A){if(T)throw Error("Waiting for the detailed room");if(p0??=F.map(({g:x})=>x.attributes.skyDirect.data.array.slice()),A==="clear")return p0;if(!r2.has(A)){let x=await e5(A,X,F);r2.clear(),r2.set(A,x)}return r2.get(A)}function c0(A){for(let[x,{g:p}]of F.entries()){let n=p.attributes.skyDirect.data;n.array.set(A[x]),n.needsUpdate=!0}t++}let w2=new J5(1,1,X5),q2=new b2(1,1,{...U,depthBuffer:!0,depthTexture:w2,samples:X?0:2}),X0=new P0(-1,1,1,-1,0,2),D2=new v2(new S0(2,2));D2.frustumCulled=!1;let t2=Array.from({length:5},()=>new b2(1,1,U)),O0=w(10.4),J0=w(0.088),g2=w(new h),a2=new y2({vertexShader:V5,fragmentShader:N1,uniforms:{src:w(null),size:w(new p2)},depthTest:!1}),u2=new y2({defines:D,vertexShader:H1,fragmentShader:B1,uniforms:{depth:w(w2),pixels:w(new p2),tangent:w(new p2),src:w(q2.texture),exposure:O0,glow:J0,sunScreen:g2,...Object.fromEntries(t2.map((A,x)=>["b"+(x+1),w(A.texture)]))},depthTest:!1}),F0=new b2(1,1,{depthBuffer:!1}),M0=w(0),m0=w(null),G0=new y2({defines:D,vertexShader:Y1,fragmentShader:Q1,depthTest:!1,uniforms:{night:j,weather:b,stormLight:m,elapsed:M0,glassMap:m0,sashes:r,wall:w(V2),eye:w(Y.matrixWorld),picture:w(F0.texture),tangent:u2.uniforms.tangent,pixels:u2.uniforms.pixels,depth:w(w2)}}),l0=A0.map(({width:A,z:x,bottom:p,top:n})=>new Q0(new h(V2,p,x-A/2),new h(V2,n,x+A/2))),d0=new M5,G5=new Y0,e2=!1,z0=!1;function x0(){z0=m.value>0,m0.value??=K1(X),D2.material=G0,Q.setRenderTarget(null),Q.render(D2,X0)}let Z0=new b2(1,1,U),C5=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],J=new y2({vertexShader:V5,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:w(q2.texture),weight:w(1)},depthTest:!1,transparent:!0,blending:G1});function B(A){if(A===u)return;u=A,t++;let x=Math.cos(A),p=Math.sin(A);for(let n of H)n.matrix.makeRotationY(A),n.matrix.setPosition(_2.x*(1-x)-_2.z*p,0,_2.z*(1-x)+_2.x*p),n.matrixWorldNeedsUpdate=!0}let f=new h;function J2(){for(let A of E)A.clear()}function Z2(A=!0){if(A2.update(u),s.value!==0)return!1;if(!$.value.equals(f))f.copy($.value),t++;P.value=0;let x=A&&!X,p=!1;for(let n of E)if(n.capture(Q,x?M:Z,Y,t,x))p=!0;return p}let Q2=(A)=>c5(Q,M,A,(x)=>{V.value=x,O.value=x?1:0;for(let p of E)p.clear()});function $2(A=1){let x=innerWidth*innerHeight,p=X?Math.min(devicePixelRatio,1.18*A,Math.sqrt(425000/x)*A):Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/x))*A,n=Math.max(1,Math.round(innerWidth*p)),e=Math.max(1,Math.round(innerHeight*p));Q.setSize(n,e,!1),q2.setSize(n,e),Z0.setSize(n,e),t2.forEach((Y2,R2)=>Y2.setSize(Math.max(1,n>>R2+1),Math.max(1,e>>R2+1))),Y.aspect=innerWidth/innerHeight,Y.updateProjectionMatrix(),u2.uniforms.pixels.value.set(1/n,1/e)}function _0(A){J.uniforms.weight.value=1/(A+1),D2.material=J,Q.setRenderTarget(Z0),Q.autoClear=!1,Q.render(D2,X0),Q.autoClear=!0}function O2(A=0,x=!1,p=!1,n=!1){if(A2.update(u),A>0){let[G2,U2]=C5[A],P2=innerWidth,k0=innerHeight;Y.setViewOffset(P2,k0,G2*P2/q2.width,U2*k0/q2.height,P2,k0)}if(P.value=A,!p)Q.setRenderTarget(q2),Q.render(M,Y);let e=p?Z0:q2;if(A>0)Y.clearViewOffset();if(x)_0(A),e=Z0;if(n)return;u2.uniforms.src.value=e.texture,D2.material=a2;for(let G2 of t2)a2.uniforms.src.value=e.texture,a2.uniforms.size.value.set(1.42/e.width,1.42/e.height),Q.setRenderTarget(G2),Q.render(D2,X0),e=G2;let Y2=Math.tan(Y.fov*Math.PI/360);u2.uniforms.tangent.value.set(Y2*Y.aspect,Y2),Y.updateMatrixWorld();let R2=l.value.clone().multiplyScalar(30).add(Y.position).applyMatrix4(Y.matrixWorldInverse),l2=-R2.z;if(R2.applyMatrix4(Y.projectionMatrix),g2.value.set(R2.x*0.5+0.5,R2.y*0.5+0.5,l2>0&&Math.max(Math.abs(R2.x),Math.abs(R2.y))<1&&s.value===0?$.value.y:0),D2.material=u2,b.value)d0.setFromProjectionMatrix(G5.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse)),e2=l0.some((G2)=>d0.intersectsBox(G2));let z2=b.value&&(e2||b.value===2);if(z2)F0.setSize(q2.width,q2.height);if(Q.setRenderTarget(z2?F0:null),Q.render(D2,X0),z2)x0()}return $2(),_?.(94),{loadLamp:a,lampReady:X2,dynamic:n2,mobile:X,night:j,weather:b,stormLight:m,elapsed:M0,presentRain:x0,get glassVisible(){return e2},get flashing(){return z0||m.value>0},refine:I0,getLight:j0,applyLight:c0,get detailed(){return!T},floating:N,panels:E,screens:L,setChair:B,get chairAngle(){return u},outdoorGain:T2,camera:Y,target:q2,history:Z0,renderer:Q,render:O2,resize:$2,bake:Q2,reflect:Z2,resetReflections:J2,lighting:$.value,probe:O,mode:s,exposure:O0,glow:J0,scene:M,refreshReflections(){t++},restore(){J2(),A2.restore(u)},seedHistory(){_0(0),Q.setRenderTarget(null)}}}function $5({target:K,renderer:X,history:_,exposure:T},Q){if(Q)K=_;let{width:Y,height:M}=K,Z=new Uint16Array(Y*M*4);X.readRenderTargetPixels(K,0,0,Y,M,Z);let E=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+M+" +X "+Y+`
`,H=4+4*(Y+Math.ceil(Y/128)),N=new Uint8Array(H*M),U=new Uint8Array(4*Y),I=0,S=(W)=>V1.fromHalfFloat(W)*T.value;for(let W=M-1;W>=0;W--){for(let q=0;q<Y;q++){let G=(W*Y+q)*4,F=S(Z[G]),R=S(Z[G+1]),C=S(Z[G+2]),$=Math.max(F,R,C),s=$<0.0000000000000000000000001?-128:Math.floor(Math.log2($))+1,O=$<0.0000000000000000000000001?0:256*2**-s;U[q]=F*O,U[q+Y]=R*O,U[q+2*Y]=C*O,U[q+3*Y]=s+128}N[I++]=2,N[I++]=2,N[I++]=Y>>8,N[I++]=Y&255;for(let q=0;q<4;q++)for(let G=0;G<Y;G+=128){let F=Math.min(128,Y-G);N[I++]=F,N.set(U.subarray(q*Y+G,q*Y+G+F),I),I+=F}}return new Blob([E,N],{type:"image/vnd.radiance"})}var i2=[["Doorway",0.54,1.5,4.72,-0.545,0,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],XT=i2.length-1;function N5(K,X){let[,,,,_,,T,Q]=i2[K];if(K===XT)return[_,Math.max(T,2*Math.atan(0.51/X)*180/Math.PI)];let Y=Math.min(1,Math.max(0,(1-X)/0.5)),[M,Z]=Q||[_,T+12];return[_+(M-_)*Y,T+(Z-T)*Y]}var H5="williamjhanlon@icloud.com";var f2=(K)=>document.getElementById(K);function L5(K,X){let _=document.createElement("iframe");return _.title="Will’s portfolio",_.src="./laptop/index.html"+(X?"?project="+X:""),_.onload=()=>{if(_.isConnected&&!K.inert&&K.getClientRects().length&&!f2("postcard").open)_.focus({preventScroll:!0})},K.append(_),_}function A1({sound:K,release:X,restore:_,update:T,preference:Q}){let Y=f2("phone"),M=f2("postcard"),Z=0,E,H=f2("email"),N=f2("copy"),U=f2("copyStatus");H.textContent=H5,f2("write").href="mailto:"+H5+"?subject="+encodeURIComponent("Junior opportunity for Will");function I(){clearTimeout(E),N.querySelector("span").textContent="Copy",N.querySelector("use").setAttribute("href","#icon-copy"),U.className="",U.textContent=""}function S(){let R=window.getSelection(),C=document.createRange();C.selectNodeContents(H),R.removeAllRanges(),R.addRange(C)}N.onclick=async()=>{I();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(H5);else{if(S(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}K.cue("copy"),N.querySelector("span").textContent="Copied",N.querySelector("use").setAttribute("href","#icon-check"),U.className="sr",U.textContent="Email copied",E=setTimeout(I,2400)}catch{S(),U.textContent="Address selected. Use Copy on your device."}};function W(){if(M.open)return;X(),I(),M.showModal(),M.scrollTop=0,K.cue("paper")}function q(){if(M.close(),!Y.open)_()}for(let R of document.querySelectorAll("[data-contact]"))R.onclick=(C)=>{C.preventDefault(),W()};f2("putDown").onclick=q,M.onpointerdown=(R)=>{if(R.target!==M)return;let C=M.getBoundingClientRect();if(R.clientX<C.left||R.clientX>C.right||R.clientY<C.top||R.clientY>C.bottom)q()},M.onclose=()=>{K.cue("paper"),I(),T()};function G(){if(Y.open)return;X(),Y.showModal(),L5(Y,Z),K.cue("phone")}function F(){if(!Y.open||Y.classList.contains("departing"))return;let R=()=>{Y.classList.remove("departing"),Y.close(),_()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return R();Y.classList.add("departing");let C=Y.getAnimations().find(($)=>$.animationName==="lower");if(C)C.finished.then(R,R);else R()}return f2("putAway").onclick=F,Y.oncancel=(R)=>{R.preventDefault(),F()},Y.onclose=()=>{Y.querySelector("iframe")?.remove(),K.cue("key"),T()},window.addEventListener("message",(R)=>{if(R.origin!==location.origin)return;let C=Y.open?Y:f2("computer");if(C.hidden||R.source!==C.querySelector("iframe")?.contentWindow)return;if(M.open)return;if(R.data==="leave-laptop")if(Y.open)F();else f2("stand").click();else if(R.data==="sound")Q();else if(R.data==="contact")W();else if(R.data==="key")K.cue("key");else if(Number.isInteger(R.data?.project)&&R.data.project>=0&&R.data.project<=4)Z=R.data.project,T(Z)}),{contact:W,read:G,get open(){return M.open||Y.open},get reading(){return Y.open},get current(){return Z}}}var D1=(K,X,_)=>K+(X-K)*_,JT=(K)=>Math.atan2(Math.sin(K),Math.cos(K)),$1=(K)=>K*K*(3-2*K),MT=(K)=>K*K*K*(10+K*(6*K-15)),B5=(K)=>document.getElementById(K);function L1(K,{invalidate:X,unlock:_,resetInput:T,portfolio:Q,sound:Y,portable:M}){let{camera:Z,screens:E}=K,H=v0(E.laptop.geometry),N=H.normal,U=H.center.clone().addScaledVector(N,0.375),I=Math.atan2(H.center.x-_2.x,H.center.z-_2.z)-_2.angle,S=new h,W=new h,q=matchMedia("(prefers-reduced-motion: reduce)"),G=document.body,F=B5("computer"),R=B5("deskActions"),C=new D0,$=new h,s=new Q0(new h(_2.x-0.31,0.34,_2.z-0.34),new h(_2.x+0.31,1.3,_2.z+0.34)),O="walk",V,P,l,d=E.laptop.material.uniforms.surface,g=d.value,y=0,k=0;async function T2(v){if(!Number.isInteger(v)||v<0||v===k)return;k=v;let a=g;if(v){try{a=await new K5().loadAsync("./laptop/previews/"+v+".webp")}catch{if(k===v)k=y;return}if(v!==k){a.dispose();return}a.colorSpace=g.colorSpace,a.anisotropy=g.anisotropy,a.wrapS=g.wrapS,a.wrapT=g.wrapT}if(d.value!==g)d.value.dispose();if(y=v,d.value=a,K.refreshReflections(),O!=="laptop")X()}let K2=()=>({p:Z.position.clone(),yaw:Z.rotation.y,pitch:Z.rotation.x,fov:Z.fov,chair:K.chairAngle});function r(){if(M())return 0.88;return Math.min(0.79,0.93*Z.aspect*H.height/H.width,Math.max(0.48,1-118/innerHeight))}function D(){let v=r()*innerHeight;F.style.width=v*H.width/H.height+"px",F.style.height=v+"px"}function L(v){if(O=v,G.dataset.place=O,R.hidden=O!=="laptop",F.inert=O!=="laptop",F.hidden=O==="walk",O==="laptop")l.focus({preventScroll:!0});else if(O==="walk")l?.remove(),l=null,z(!1)}function z(v){let a=B5("expand");a.setAttribute("aria-pressed",String(v)),a.textContent=v?"Shrink":"Expand",F.classList.toggle("expanded",v)}B5("expand").onclick=()=>{let v=l?.contentDocument,a=v?.querySelector("a[data-page][aria-current]"),N2=a&&v.getElementById(a.hash.slice(1));z(!F.classList.contains("expanded")),N2?.scrollIntoView({behavior:"instant"}),l?.focus()};function j(v){if(v===0)Z.position.copy(P.p),Z.rotation.set(P.pitch,P.yaw,0,"YXZ"),Z.fov=P.fov,K.setChair(P.chair);else{let a=MT(v),N2=1-a;S.set(_2.x-0.08,Math.max(P.p.y,1.46),_2.z-0.14),Z.position.copy(P.p).multiplyScalar(N2*N2).addScaledVector(S,2*a*N2).addScaledVector(U,a*a);let I2=1-$1(Math.min(1,v/0.7));W.subVectors(P.p,H.center);let S2=JT(P.yaw-Math.atan2(W.x,W.z)),A2=P.pitch+Math.atan2(W.y,Math.hypot(W.x,W.z));W.subVectors(Z.position,H.center),Z.rotation.set(-Math.atan2(W.y,Math.hypot(W.x,W.z))+A2*I2,Math.atan2(W.x,W.z)+S2*I2,0,"YXZ");let s2=Math.atan(H.height/(0.75*r()))*360/Math.PI;Z.fov=D1(P.fov,s2,$1(a)),K.setChair(D1(P.chair,I,a))}Z.updateProjectionMatrix()}function b(v){T(),L("moving"),Y.cue("chair");let a=v?1160:920,N2;V=(I2)=>{N2??=I2;let S2=q.matches?1:Math.min(1,Math.max(0,(I2-N2)/a));if(j(v?S2:1-S2),S2===1)V=null,L(v?"laptop":"walk")},X()}function m(){if(O!=="walk")return;P=K2(),_(),b(!0),D(),l=L5(F,Q.current)}function t(){if(O!=="laptop")return;K.renderer.domElement.focus({preventScroll:!0}),b(!1)}function u(){V=null,P=null,K.setChair(0),L("walk")}function i(v,a){if(V||O==="laptop")return null;Z.updateMatrixWorld(),C.setFromCamera({x:2*v/innerWidth-1,y:1-2*a/innerHeight},Z);let N2=N.dot(C.ray.direction);if(N2<-0.001){let I2=$.copy(H.center).sub(Z.position).dot(N)/N2;if(I2>0&&I2<3){if(C.ray.at(I2,$).sub(H.center),Math.abs($.dot(H.right))<H.width*0.59&&Math.abs($.dot(H.up))<H.height*0.67)return"laptop"}}if(!C.ray.intersectBox(s,$))return null;return $.distanceTo(Z.position)<3?"chair":null}function X2(v,a){let N2=(I2)=>Math.min(112,Math.max(26,I2+v));if(O==="walk"){Z.fov=N2(Z.fov),Z.rotation.y+=a,Z.updateProjectionMatrix();return}if(P)P.fov=N2(P.fov),P.yaw+=a;if(O==="laptop")j(1);if(M()||!matchMedia("(max-width:900px),(max-height:620px)").matches)z(!1);D()}return L("walk"),{get state(){return O},get busy(){return!!V},tick:(v)=>V?.(v),preview:T2,sit:m,stand:t,cancel:u,hit:i,resize:X2}}var j2=(K,X)=>K+Math.random()*(X-K),ZT=0.56;function j1(){let K=window.AudioContext||window.webkitAudioContext,X=!!K,_=!1,T,Q,Y,M,Z,E,H,N,U=0,I=0,S,W=!1,q=0.29,G=1,F=-1,R=A0.map(()=>({pan:0,distance:3})),C=()=>T&&X&&!document.hidden;function $(D,L){if(!T.createStereoPanner)return D;let z=T.createStereoPanner();return z.pan.value=L,z.connect(D),z}function s(D,L,z,j,b,m,t,u=Q){let i=T.createGain(),X2=T.currentTime+b;if(i.gain.setValueAtTime(0,X2),i.gain.linearRampToValueAtTime(z,X2+m),i.gain.exponentialRampToValueAtTime(0.00001,X2+j),L.connect(i).connect($(u,t)),D.buffer)D.start(X2,j2(0,E.duration-j));else D.start(X2);D.stop(X2+j+0.01)}function O(D,L,z,j,b=0,m=0,t=0.004,u){let i=T.createOscillator(),X2=T.currentTime+b;i.frequency.setValueAtTime(D,X2),i.frequency.exponentialRampToValueAtTime(L,X2+j*0.43),s(i,i,z,j,b,t,m,u)}function V(D,L,z,j,b=0,m=0,t=0.004){let u=T.createBufferSource(),i=T.createBiquadFilter();u.buffer=E,i.type="bandpass",i.frequency.value=D,i.Q.value=L,u.connect(i),s(u,i,z,j,b,t,m)}function P(D,L,z,j,b=Z){let m=T.createBufferSource(),t=T.createBiquadFilter(),u=T.createGain(),i=T.createOscillator(),X2=T.createGain();m.buffer=E,m.loop=!0,t.type="bandpass",t.Q.value=0.82,t.frequency.value=D,i.frequency.value=1/z,X2.gain.value=L,i.connect(X2).connect(t.frequency),i.start(),u.gain.value=j,m.connect(t).connect(u).connect(b),m.start(0,j2(0,E.duration))}function l(){if(clearTimeout(H),U||I||!C())return;H=setTimeout(()=>{if(!C())return;let{pan:D,distance:L}=R[Math.random()<0.5?0:1],z=j2(1600,2450),j=j2(0.011,0.019)/(L+1.3);if(O(z,z*j2(1.17,1.34),j,0.24,0,D,0.042,Y),O(z*1.28,z*0.94,j*0.82,0.26,j2(0.13,0.22),D,0.035,Y),Math.random()<0.55)O(z*1.13,z*1.43,j*0.7,0.19,0.34,D,0.025,Y);l()},j2(1e4,26000))}function d(){T=new K({latencyHint:"interactive"}),Q=T.createGain(),Q.gain.value=0;let D=T.createDynamicsCompressor();D.threshold.value=-10,D.knee.value=8,D.ratio.value=6,Q.connect(D).connect(T.destination);for(let[z,j,b]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let m=T.createDelay(0.04),t=T.createGain();m.delayTime.value=z,t.gain.value=j,Q.connect(m).connect(t).connect($(D,b))}Y=T.createGain(),Y.connect(Q),M=$(Y,0),Z=T.createGain(),Z.gain.value=U?1:0.45,Z.connect(M),E=T.createBuffer(1,T.sampleRate*4,T.sampleRate);let L=E.getChannelData(0);for(let z=0;z<L.length;z++)L[z]=j2(-1,1);P(245,82,9.1,0.055),P(960,405,15.4,0.012),P(3410,380,7.2,0.0024),S=T.createGain(),S.connect(M),S.gain.value=U*0.65,P(350,130,6.4,0.082,S),P(1550,360,11.1,0.05,S),P(4300,540,4.6,0.016,S)}function g(){if(clearTimeout(N),!_||!X||document.hidden)return;try{if(!T)d();if(T.state!=="running")T.resume().catch(()=>{});Q.gain.setTargetAtTime(ZT,T.currentTime,0.018),l()}catch{X=!1}}function y(){if(clearTimeout(H),clearTimeout(N),T&&T.state!=="closed")if(Q.gain.setTargetAtTime(0,T.currentTime,0.009),document.hidden)T.suspend().catch(()=>{});else N=setTimeout(()=>T.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?y():g());function k(D){let{x:L,z}=D.position,j=D.rotation.y;for(let[u,i]of R.entries()){let X2=V2-L,v=A0[u].z-z;i.distance=Math.hypot(X2,v),i.pan=(X2*Math.cos(j)-v*Math.sin(j))/Math.max(0.3,i.distance)*0.72}if(!C())return;let[b,m]=R,t=Math.min(b.distance,m.distance);if(M.pan)M.pan.setTargetAtTime((b.pan*m.distance+m.pan*b.distance)/(b.distance+m.distance),T.currentTime,0.12);Y.gain.setTargetAtTime((W?0.27:1)*(0.56+1.6/(1+t)),T.currentTime,0.25)}function T2(D,L,z){if(!C()||D<=0)return;if(q+=D,q<(L?0.7:0.54)||T.currentTime-F<0.17)return;q=0,F=T.currentTime,G*=-1;let j=G*0.18,b=j2(0.59,0.81)*(L?1.16:1)*(z?0.56:1),m=j2(0.96,1.04),t=z?0.17:1,u=j2(0.066,0.095)*(L?0.72:1);O(103*m,81,b*0.19,0.26,0,j,0.005),O(184*m,173*m,b*0.084,0.157,0.002,j,0.003),O(326*m,320*m,b*0.04*t,0.102,0.001,j,0.002),V(1210,1.3,0.14*b*t,0.042,0,j,0.001),O(131*m,99,b*0.084,0.164,u,j,0.006),V(640,1.1,0.085*b*t,0.052,u,j,0.002)}function K2(D,L=0){if(!C())return;let z=j2(0.89,1.04);if(V(2300,0.64,0.18*z,0.048,0,L,0.001),D==="hat"||D==="crash"||D==="ride"){let j=D==="hat"?0.19:D==="ride"?1.45:2.1;for(let b of[5960,8450,11400])V(b,1.5,z*0.135,j,0,L,0.001);for(let b of[1422,2517,3360,4704,5863])O(b,b*0.998,z*0.021,j*0.8,0,L,0.001)}else{let j={snare:186,high:142,mid:117,low:91,kick:55}[D];if(O(j*1.5,j,z*0.25,0.49,0,L,0.001),O(j*2.2,j*1.61,z*0.14,0.34,0.002,L,0.001),D==="snare")V(3700,0.52,z*0.33,0.34,0.009,L,0.002)}}function r(D){if(!C())return;switch(D){case"entry":{let L=U?1:0.55;V(980,1.6,0.21*L,0.1),O(271,152,0.14*L,0.12,0.035);for(let[z,j]of[392,587.33,783.99].entries())O(j,j,(0.115-z*0.019)*L,1.28,0.09+z*0.105,0.17,0.014),O(j*2.001,j*2,0.021*L,0.55,0.093+z*0.105,0.17,0.008);break}case"chair":V(389,0.83,0.25,0.54,0,-0.14,0.09),V(670,0.65,0.12,0.51,0.17,0.06,0.13),O(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":V(1670,0.55,0.105,0.29,0,0.12,0.07),V(3360,0.72,0.073,0.195,0.086,-0.11,0.02),V(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":V(460,0.6,0.27,0.32,0.02,0,0.076),O(433,660,0.064,0.21,0.075),O(880,880,0.039,0.29,0.14);break;case"copy":O(659,659,0.064,0.24),O(988,988,0.051,0.32,0.067);break;case"key":V(1770,1.3,0.14,0.075),O(481,310,0.067,0.062),O(265,178,0.062,0.08,0.053);break}}return{get enabled(){return X},available:!!K,start(){if(!_)_=!0,g(),r("entry")},toggle(){if(X=!X,X)g(),r("key");else y()},setReading(D){W=D},setWeather(D,L){if(I=L,U=D,!T)return;Z.gain.setTargetAtTime(D?1:0.45,T.currentTime,0.32),S.gain.setTargetAtTime(D*0.65,T.currentTime,0.32),l()},thunder(){if(U!==2||!C())return;let D=j2(-0.45,0.45);V(99,1.7,0.56,3.5,0,D,0.12),V(171,1.15,0.27,2.1,0.14,D,0.09),V(68,1.2,0.72,3.4,0.61,-D,0.25)},listen:k,walk:T2,drum:K2,cue:r}}var y0=new h;function x2(K,X,_,T,Q,Y){let M=2*Math.PI*Q/4,Z=Math.max(Y-2*Q,0),E=Math.PI/4;y0.copy(X),y0[T]=0,y0.normalize();let H=0.5*M/(M+Z),N=1-y0.angleTo(K)/E;if(Math.sign(y0[_])===1)return N*H;else return Z/(M+Z)+H+H*(1-N)}class U5 extends E5{constructor(K=1,X=1,_=1,T=2,Q=0.1){let Y=T*2+1;Q=Math.min(K/2,X/2,_/2,Q);super(1,1,1,Y,Y,Y);if(this.type="RoundedBoxGeometry",this.parameters={width:K,height:X,depth:_,segments:T,radius:Q},Y===1)return;let M=this.toNonIndexed();this.index=null,this.attributes.position=M.attributes.position,this.attributes.normal=M.attributes.normal,this.attributes.uv=M.attributes.uv;let Z=new h,E=new h,H=new h(K,X,_).divideScalar(2).subScalar(Q),N=this.attributes.position.array,U=this.attributes.normal.array,I=this.attributes.uv.array,S=N.length/6,W=new h,q=0.5/Y;for(let G=0,F=0;G<N.length;G+=3,F+=2)switch(Z.fromArray(N,G),E.copy(Z),E.x-=Math.sign(E.x)*q,E.y-=Math.sign(E.y)*q,E.z-=Math.sign(E.z)*q,E.normalize(),N[G+0]=H.x*Math.sign(Z.x)+E.x*Q,N[G+1]=H.y*Math.sign(Z.y)+E.y*Q,N[G+2]=H.z*Math.sign(Z.z)+E.z*Q,U[G+0]=E.x,U[G+1]=E.y,U[G+2]=E.z,Math.floor(G/S)){case 0:W.set(1,0,0),I[F+0]=x2(W,E,"z","y",Q,_),I[F+1]=1-x2(W,E,"y","z",Q,X);break;case 1:W.set(-1,0,0),I[F+0]=1-x2(W,E,"z","y",Q,_),I[F+1]=1-x2(W,E,"y","z",Q,X);break;case 2:W.set(0,1,0),I[F+0]=1-x2(W,E,"x","z",Q,K),I[F+1]=x2(W,E,"z","x",Q,_);break;case 3:W.set(0,-1,0),I[F+0]=1-x2(W,E,"x","z",Q,K),I[F+1]=1-x2(W,E,"z","x",Q,_);break;case 4:W.set(0,0,1),I[F+0]=1-x2(W,E,"x","y",Q,K),I[F+1]=1-x2(W,E,"y","x",Q,X);break;case 5:W.set(0,0,-1),I[F+0]=x2(W,E,"x","y",Q,K),I[F+1]=1-x2(W,E,"y","x",Q,X);break}}static fromJSON(K){return new U5(K.width,K.height,K.depth,K.segments,K.radius)}}var $0=(K)=>document.getElementById(K),W5=0.00074,f0=new h(0.34299999999999997,0.569+11*W5,v1+1.093-0.143),z1=new k1().setFromEuler(new L0(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),_T=matchMedia("(prefers-reduced-motion: reduce)");function E0(K,X,_,T,Q,Y,M,Z){let E=new U5(X,_,T,4,Q),H=E.attributes.normal,N=[];for(let I=0;I<H.count;I++){let S=0.57+0.43*H.getZ(I)+0.24*H.getY(I)-0.22*H.getX(I);N.push(S*0.34,S*0.34,S*0.34)}E.setAttribute("color",new w1(N,3));let U=new v2(E,new j5({vertexColors:!0,color:Y}));return U.position.set(0,M,Z),K.add(U),U}function x1(K,X,_,T,Q,Y){let M=document.createElement("canvas");M.width=512,M.height=Math.round(512*_/X);let Z=M.getContext("2d");Z.scale(512/X,512/X),Z.translate(X/2,_/2),Y(Z);let E=new b1(M);E.colorSpace=e0;let H=new v2(new S0(X,_),new j5({map:E,transparent:!0}));H.position.set(0,T,Q),K.add(H)}function y1(K,X,_,T){let{camera:Q}=K,Y=new _5;K.dynamic.add(Y);let M=$0("weatherTag"),Z=$0("handset"),E=new D0,H=new h,N=E0(Y,72,166,20,10,8814448,0,-1);E0(Y,72,166,4,2,3157801,0,1),E0(Y,72,166,11,5.5,15590865,0,7),E0(Y,56,23,3,1.5,1649192,57,13),x1(Y,52,18,57,14.6,(O)=>{O.fillStyle="#afdfb9",O.font="bold 5px monospace",O.fillText("W E A T H E R",-23,2,33);for(let V=0;V<3;V++)O.fillRect(15+3*V,3-2*(V+1),2,2*(V+1))});for(let O=-2;O<=2;O++)E0(Y,2,6,1,0.5,6446676,-70,12.6).position.x=O*4;let U=Array.from(document.querySelectorAll("#weather button"),(O,V)=>{let P=28-V*26;E0(Y,58,24,4,2,4670524,P,13);let l=E0(Y,55,21,6,3,16777215,P,16);l.material.userData.key=!0,x1(l,50,21,0,3.1,(g)=>{if(g.fillStyle=g.strokeStyle="#102720",g.font="bold 7px sans-serif",g.fillText(O.textContent,-3,2.5),g.translate(-22,-8),g.scale(0.6666666666666666,0.6666666666666666),g.lineWidth=2,g.lineCap=g.lineJoin="round",g.stroke(new Path2D(O.querySelector("path").getAttribute("d"))),!V)g.beginPath(),g.arc(12,12,4,0,2*Math.PI),g.stroke()});let d=document.createElement("button");return d.setAttribute("aria-label",O.textContent),d.onclick=()=>T(O.dataset.sky||O.id),Z.insertBefore(d,$0("returnRemote")),{key:l,button:d,y:P,source:O}}),I=$0("skyStatus");new MutationObserver(()=>$0("remoteStatus").textContent=I.textContent).observe(I,{childList:!0});let S=[];Y.traverse((O)=>{if(O.material)S.push([O.material,O.material.color.clone()])});let W=!1,q=0,G=0;M.onclick=$0("returnRemote").onclick=_,Z.oncancel=(O)=>{O.preventDefault(),_()},Z.onclick=(O)=>{if(O.target===Z)_()};function F(O){if(W===O)return;if(W=O,G=performance.now(),O)Z.showModal();else Z.close();X()}function R(O){let V=_T.matches?1:Math.max(0,O-G)/440;G=O,q=W?Math.min(1,q+V):Math.max(0,q-V);let P=q*q*(3-2*q),l=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,d=0.14,g=2*d*Math.tan(Q.fov*Math.PI/360)*l/innerHeight;H.set(0,0,-d).applyQuaternion(Q.quaternion).add(Q.position),Y.position.lerpVectors(f0,H,P),Y.position.y+=0.12*Math.sin(P*Math.PI),Y.quaternion.slerpQuaternions(z1,Q.quaternion,P),Y.scale.setScalar(W5+(g-W5)*P),Y.updateMatrixWorld();for(let{key:k,button:T2,y:K2,source:r}of U){let D=r.getAttribute("aria-pressed")==="true";if(k.material.color.set(D?16034883:14145995),k.position.z=D?15:16,T2.setAttribute("aria-pressed",String(D)),T2.disabled=P!==1,P===1){let L=l*d/(d-g*(k.position.z+3));Object.assign(T2.style,{width:56*L+"px",height:24*L+"px",top:"calc(50% - "+K2*L+"px)"})}}let y=K.night.value*(1-P);for(let[k,T2]of S){let K2=k.color;if(!k.userData.key)K2.copy(T2);K2.r*=1-0.58*y,K2.g*=1-0.77*y,K2.b*=1-0.91*y}return q!==Number(W)}function C(O){H.set(0,83,19).multiplyScalar(W5).applyQuaternion(z1).add(f0).project(Q);let V=(H.x+1)*innerWidth/2,P=(1-H.y)*innerHeight/2-14;if(M.hidden=W||q>0||Q.position.y<0.86||Q.position.x<f0.x||Q.position.distanceTo(f0)>2.35||Math.abs(H.z)>1||V<12||V>innerWidth-12||P<120||P>innerHeight-74,M.hidden)return;M.style.left=Math.max(85,Math.min(innerWidth-85,V))+"px",M.style.top=P+"px",M.classList.toggle("targeted",O&&$(innerWidth/2,innerHeight/2))}function $(O,V){if(M.hidden||!M.getClientRects().length)return!1;let P=M.getBoundingClientRect();return O>=P.left&&O<=P.right&&V>=P.top&&V<=P.bottom}function s(O,V){if(q||Q.position.y<f0.y)return!1;return E.setFromCamera({x:2*O/innerWidth-1,y:1-2*V/innerHeight},Q),E.intersectObject(N,!1).length>0}return R(0),{set:F,update:R,positionTag:C,hit:s,hitLabel:$}}function ET(){let K=new L0(0,N0.yaw,0),X=new h(...N0.origin),_={...N0.drums,...N0.cymbals,kick:[0.018,0.227,0.119,0.122,Math.PI/2,0]};return Object.entries(_).map(([T,[Q,Y,M,Z,E,H]])=>{let N=T in N0.cymbals?new L0(E,0,H):new L0(E,H,0,"YXZ"),U=new h(0,1,0).applyEuler(N).applyEuler(K),I=new h(Q,Y,M).applyEuler(K).add(X);if(T in N0.drums)I.addScaledVector(U,0.0125);let S=new z5().setFromNormalAndCoplanarPoint(U,I);return{center:I,plane:S,name:T,r:Z}})}function f1({camera:K,screens:X,scene:_}){let T=v0(X.tv.geometry),Q=new z5().setFromNormalAndCoplanarPoint(T.normal,T.center),Y=document.getElementById("tvMail"),M=0,Z=0;new ResizeObserver(([G])=>{M=G.target.offsetWidth,Z=G.target.offsetHeight}).observe(Y);let E=ET(),H=new D0,N=new h,U=[];H.far=2.6;let I=H.ray;function S(G,F){if(K.updateMatrixWorld(),H.setFromCamera({x:2*G/innerWidth-1,y:1-2*F/innerHeight},K),!U[0]?.parent)U=_.children.filter(($)=>$.name==="Black glass");if(H.intersectObjects(U,!1).length)return"phone";if(Q.distanceToPoint(K.position)>0&&I.intersectPlane(Q,N)){if(N.sub(T.center),Math.abs(N.dot(T.right))<T.width*0.5&&Math.abs(N.dot(T.up))<T.height*0.5)return"postcard"}let R=1/0,C=null;for(let{plane:$,center:s,name:O,r:V}of E){if(!I.intersectPlane($,N))continue;let P=I.origin.distanceTo(N);if(P<R&&N.distanceTo(s)<V+0.017)R=P,C=O}return C}function W(G){let R=Q.distanceToPoint(K.position)/T.center.distanceTo(K.position);N.copy(T.center).addScaledVector(T.up,T.height/2).project(K);let C=(N.x+1)*innerWidth*0.5,$=(1-N.y)*innerHeight*0.5-12;if(Y.hidden=R<0.38||N.z>1||N.z<-1||C<96||C>innerWidth-96||$<115||$>innerHeight-90,Y.classList.toggle("targeted",!Y.hidden&&G&&Math.abs(C-innerWidth/2)<=M/2&&$>=innerHeight/2&&$-Z<=innerHeight/2),Y.hidden)return;Y.style.left=C+"px",Y.style.top=$+"px"}function q(G,F){let R=document.createElement("span");R.className="strike",R.style.left=G+"px",R.style.top=F+"px",document.getElementById("stage").append(R),setTimeout(()=>R.remove(),350)}return{hit:S,positionTag:W,strike:q}}var c=(K)=>document.getElementById(K),F2=c("room"),B2=document.body,k2=new URLSearchParams(location.search),H0=(K,X,_)=>Math.min(Math.max(K,X),_),h1=(K)=>String(K).padStart(2,"0"),o2=k2.has("fast"),g1=k2.has("clean"),NT=!k2.has("view")&&!o2&&!g1,I5=matchMedia("(prefers-reduced-motion: reduce)"),u0=matchMedia("(pointer:coarse)"),B0=k2.has("mobile")||!k2.has("quality")&&(u0.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),u1=matchMedia("(max-width:760px), (max-height:550px)"),O5=()=>B0||u0.matches||u1.matches,W2=()=>document.pointerLockElement===F2,p1=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),v5=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),E2=j1(),m2=c("stage"),x5=c("enter"),c1=c("loadStatus"),W0=!1,h2=!1,o,k5=!1,m1,U0,b5,l1,M2=A1({sound:E2,preference:y5,release(){if(!M2.open)k5=W2();h0(),m1?.(),U0?.(!0)},restore(){if(k5)f5();k5=!1},update(K){if(K!==void 0)o?.preview(K);else if(!M2.open)l1?.();U0?.()}});function d1(){B2.classList.toggle("portable",O5()),c("projects").querySelector("use").setAttribute("href",O5()?"#icon-phone":"#icon-pc")}d1();for(let K of[u1,u0])K.addEventListener("change",d1);function F5(){for(let K of document.querySelectorAll("[data-sound]")){K.hidden=!E2.available,K.setAttribute("aria-pressed",String(E2.enabled)),K.title=E2.enabled?"Mute sound (M)":"Turn on sound (M)",K.querySelector("use").setAttribute("href",E2.enabled?"#icon-audio":"#icon-quiet");let X=K.querySelector("span");if(X)X.textContent=E2.enabled?"Sound on":"Sound off"}if(h2)c1.textContent=v5?"Opens in fullscreen"+(E2.enabled?" with sound":""):E2.enabled?"Opens with sound":"Explore with sound off"}function y5(){E2.toggle(),U0?.(),F5()}for(let K of document.querySelectorAll("[data-sound]"))K.onclick=y5;F5();function h0(){if(W2())document.exitPointerLock()}function i1(){if(p1()||!v5)return;let K=document.documentElement;try{if(K.requestFullscreen)K.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else K.webkitRequestFullscreen?.()}catch{}}function f5(){if(u0.matches||W2()||B0)return;if(!F2.requestPointerLock){B2.classList.add("drag");return}try{F2.requestPointerLock()?.catch(()=>B2.classList.add("drag"))}catch{B2.classList.add("drag")}}function g0(K=!0){if(M2.open)return;let X=!W0;if(W0=!0,B2.classList.add("entered"),h2)m2.inert=!1,c("loading").inert=!0,F2.focus({preventScroll:!0});if(X)E2.start();if(K&&h2)f5();if(X)i1(),F5(),b5?.()}c("projects").onclick=(K)=>{if(K.metaKey||K.ctrlKey||K.shiftKey||K.altKey)return;if(K.preventDefault(),g0(!1),!h2||O5())M2.read();else o.sit()};c("pocket").onclick=()=>M2.read();function w5(K){h2=K,m2.inert=!W0||!h2,c("loading").inert=W0&&h2,B2.classList.remove("failed"),B2.classList.toggle("loaded",h2),x5.disabled=!h2,x5.onclick=()=>g0(),x5.querySelector("span").textContent=h2?"Enter room":"Restoring room",F5()}async function W3(K){let X=a5(),_=k2.has("entry")||!o2&&!k2.has("quality")&&X.slow,T=await P1(F2,{mobile:B0,onProgress:K,entry:_});T.network=X;let{camera:Q,renderer:Y,lighting:M}=T;window.engine=T,T.toRadiance=(J)=>$5(T,J);let Z=Y.getContext(),E=Z.getExtension("WEBGL_debug_renderer_info"),H=!k2.has("quality")&&E&&/swiftshader|llvmpipe/i.test(Z.getParameter(E.UNMASKED_RENDERER_WEBGL)),N=o2||H?0:B0?navigator.deviceMemory<=2?3:5:8,U=0,I=0,S=o2,W=!0,q=0,G=!0,F=null,R,C=[0,0],$=0,s=0,O=0,V=0,P=1,l=0,d=0,g=!1,y=new Set,k=new Map,T2=c("stick");function K2(){if(clearTimeout(O),!s&&!document.hidden&&!g&&!M2.reading)s=requestAnimationFrame(C5)}function r(){W=!0,K2()}l1=K2;function D(){y.clear(),C=[0,0],k.clear(),R=null,$=0,T2.firstElementChild.style.transform=""}o=L1(T,{invalidate:r,unlock:h0,resetInput:D,portfolio:M2,sound:E2,portable:O5});let L=f1(T),z=y1(T,r,()=>u("remote"),(J)=>{if(E2.cue("key"),J==="night")M0();else G0(J)});m1=()=>{D(),u(null)},U0=(J=M2.open||o.state==="laptop")=>{E2.setReading(J),E2.listen(Q)};let j=T.screens.tv.material.uniforms.power,b=!1,m;if(NT&&!I5.matches)j.value=0;b5=()=>{if(b=j.value===0,!B0&&!u0.matches&&!M2.open)a();D(),U0(),r()};let t=[["settings","lights"],["help","guide"],["viewName","list"]];function u(J){F=F===J?null:J,z.set(F==="remote");for(let[B,f]of t)c(B).setAttribute("aria-expanded",String(B===F)),c(f).hidden=B!==F;if(B2.classList.toggle("open",!!F),F)h0(),D(),B2.classList.remove("hide")}t.forEach(([J])=>c(J).onclick=()=>u(J)),c("hud").addEventListener("click",(J)=>{if(J.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))E2.cue("key")});function i(J){if(D(),o.cancel(),I=0,q=(J+i2.length)%i2.length,q!==0)b=!1,j.value=1;let[B,f,J2,Z2,,Q2]=i2[q],[$2,_0]=N5(q,Q.aspect);G=!0,Q.position.set(f,J2,Z2),Q.rotation.set(Q2,$2,0,"YXZ"),Q.fov=_0,Q.updateProjectionMatrix(),c("viewName").innerHTML="<i>"+h1(q+1)+"</i><span>"+B+"</span>",Array.from(c("list").children).forEach((O2,A)=>O2.classList.toggle("chosen",A===q)),u(null),r()}for(let[J,[B]]of i2.entries()){let f=document.createElement("button");f.innerHTML="<i>"+h1(J+1)+"</i>"+B,f.onclick=()=>i(J),c("list").append(f)}c("prev").onclick=()=>i(q-1),c("next").onclick=()=>i(q+1),window.view=(J,B=!0)=>{if(i(J),B){if(!o2)T.reflect();T.render(),I0(),U0()}W=!1,S=o2||B,U=performance.now(),window.converged=!1};function X2(J,B){if(m2.inert||M2.open||F||o.busy||o.state==="laptop"||!(J||B))return;G=!1,Q.rotation.y-=J*0.00214*Q.fov/60,Q.rotation.x=H0(Q.rotation.x-B*0.00214*Q.fov/60,-1.536,1.536),r()}function v(J){if(m2.inert||M2.open||o.busy||o.state==="laptop")return;Q.fov=H0(Q.fov+J,26,112),Q.updateProjectionMatrix(),r()}function a(){c("hint").classList.add("show"),setTimeout(()=>c("hint").classList.remove("show"),8000)}let N2=!1;function I2(){if(o.state!=="walk"||m2.inert||M2.open)return;N2=W2(),u(null),o.sit()}function S2(){if(o.state!=="laptop"||M2.open)return;if(o.stand(),N2)f5();N2=!1}c("sit").onclick=c("nearChair").onclick=I2,c("stand").onclick=S2;let A2=c("tvMail");function s2(J,B){if(m2.inert||M2.open||F||o.busy||o.state==="laptop")return null;if(W2()){if(A2.classList.contains("targeted")&&!B2.matches(".hide,.clean"))return"postcard";J=innerWidth/2,B=innerHeight/2}if(z.hit(J,B)||W2()&&z.hitLabel(J,B))return"remote";return o.hit(J,B)||L.hit(J,B)}function n2(J,B){let f=s2(J,B);if(f==="remote")u("remote");else if(f==="chair"||f==="laptop")I2();else if(f==="phone")M2.read();else if(f==="postcard")M2.contact();else if(f){if(W2())J=innerWidth/2,B=innerHeight/2;L.strike(J,B),E2.drum(f,J/innerWidth-0.5)}else if(!W2())g0()}function I0(){L.positionTag(W2()),z.positionTag(W2());let J=s2(innerWidth/2,innerHeight/2);B2.classList.toggle("chair-near",J==="chair"),B2.classList.toggle("aimed",!!J)}F2.onpointerdown=A2.onpointerdown=(J)=>{if(m2.inert||M2.open||J.button!==0)return;if(F){u(null);return}if(o.busy||o.state==="laptop")return;if(W2())return n2(J.clientX,J.clientY);if(k.set(J.pointerId,{x:J.clientX,y:J.clientY,startX:J.clientX,startY:J.clientY,moved:!1,mail:J.currentTarget===A2}),k.size>1)for(let B of k.values())B.moved=!0;F2.setPointerCapture(J.pointerId),R=J.pointerId},F2.onpointermove=(J)=>{if(W2())return;let B=k.get(J.pointerId);if(!B){if(J.pointerType==="mouse")F2.classList.toggle("hit",!!s2(J.clientX,J.clientY));return}let f=J.clientX-B.x,J2=J.clientY-B.y;if(B.x=J.clientX,B.y=J.clientY,Math.hypot(B.x-B.startX,B.y-B.startY)>5)B.moved=!0;if(k.size===2){let[Z2,Q2]=k.values(),$2=Math.hypot(Z2.x-Q2.x,Z2.y-Q2.y);if($)v(($-$2)*0.13);$=$2;return}if(R===J.pointerId&&B.moved)X2(f,J2)};function p0(J){let B=k.get(J.pointerId);if(k.delete(J.pointerId),$=0,R=k.keys().next().value,!B||B.moved||J.type!=="pointerup"||W2())return;if(B.mail)M2.contact();else n2(J.clientX,J.clientY)}F2.onlostpointercapture=F2.onpointerup=F2.onpointercancel=p0;let r2=!0,j0=0;document.addEventListener("mousemove",(J)=>{if(W2()&&!r2&&performance.now()>=j0)X2(J.movementX,J.movementY)}),document.addEventListener("pointerlockchange",()=>{if(B2.classList.toggle("locked",W2()),k.clear(),y.clear(),W2()){if(r2)j0=performance.now()+200;r2=!1,B2.classList.remove("drag")}else j0=0;I0()}),document.addEventListener("pointerlockerror",()=>{B2.classList.add("drag")}),F2.onwheel=(J)=>{J.preventDefault(),v(J.deltaY*0.024)},T2.onpointerdown=(J)=>{if(m2.inert||M2.open||o.state!=="walk")return;T2.setPointerCapture(J.pointerId),T2.onpointermove(J)},T2.onpointermove=(J)=>{if(!T2.hasPointerCapture(J.pointerId))return;let B=T2.getBoundingClientRect(),f=J.clientX-B.x-B.width*0.5,J2=J.clientY-B.y-B.height*0.5,Z2=Math.max(31,Math.hypot(f,J2));C=[f/Z2,J2/Z2],T2.firstElementChild.style.transform="translate("+31*f/Z2+"px,"+31*J2/Z2+"px)",K2()},T2.onlostpointercapture=()=>{C=[0,0],T2.firstElementChild.style.transform=""};function c0(){if(!p1())i1();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}c("full").onclick=c0,c("full").hidden=!v5,c("hdr").hidden=!T.floating;let w2=[...document.querySelectorAll("input")];function q2(){w2[1].disabled=!!(T.night.value||T.weather.value),w2.forEach((J,B)=>{let f=J.disabled?0:J.value;if(J.previousElementSibling.textContent=f+(B===3?" EV":"%"),B<3)M.setComponent(B,f/100);else T.exposure.value=6*2**Number(J.value)}),r()}w2.forEach((J)=>J.oninput=q2);function X0(J){T.mode.value=J,document.querySelectorAll("[data-mode]").forEach((B)=>B.classList.toggle("chosen",+B.dataset.mode===J)),q2()}document.querySelectorAll("[data-mode]").forEach((J)=>J.onclick=()=>X0(+J.dataset.mode));let D2,t2=0,O0=1/0,J0=!1,g2=c("skyStatus"),a2=c("details");function u2(){if(T.detailed)return Promise.resolve();if(!D2)a2.hidden=!0,D2=T.refine().then(()=>{if(T.night.value)F0();r()}).catch((J)=>{throw D2=null,a2.hidden=!1,J});return D2}a2.onclick=async()=>{g2.textContent="Loading full detail…";try{await u2(),g2.textContent=""}catch{g2.textContent="Still using the smaller room. Try again."}};function F0(){T.loadLamp().then(()=>{if(T.night.value)r()}).catch((J)=>console.warn("Using approximate lamp lighting",J))}function M0(){if(T.night.value=1-T.night.value,c("night").setAttribute("aria-pressed",String(!!T.night.value)),T.night.value)F0();T.resetReflections(),E2.setWeather(T.weather.value,T.night.value),q2()}c("night").onclick=M0;let m0=["clear","rain","storm"];async function G0(J){let B=m0.indexOf(J);if(B<0)return;let f=++t2;if(g2.textContent="",T.weather.value===B)return;try{if(g2.textContent=T.detailed?"Loading light…":"Loading the full room and lighting…",await u2(),f!==t2)return;let J2=await T.getLight(J);if(f!==t2)return;T.applyLight(J2),T.weather.value=B,T.elapsed.value=T.stormLight.value=0,O0=B===2?performance.now()+8200:1/0,J0=!1,E2.setWeather(B,T.night.value);for(let Z2 of document.querySelectorAll("[data-sky]"))Z2.setAttribute("aria-pressed",String(Z2.dataset.sky===J));w2[0].value=[30,55,61][B],w2[1].value=B?0:100,w2[3].value=[-0.1,0.2,0.3][B],g2.textContent="",q2()}catch(J2){if(f===t2)g2.textContent="Couldn’t load this weather. Tap to retry.";console.warn(J2)}}document.querySelectorAll("[data-sky]").forEach((J)=>J.onclick=()=>G0(J.dataset.sky)),c("reset").onclick=()=>{if(T.night.value)M0();w2.forEach((J,B)=>{if(!T.weather.value||B===2)J.value=J.defaultValue}),X0(0),G0("clear")},I5.addEventListener("change",()=>{T.stormLight.value=0,r()});function l0(J,B){let f=URL.createObjectURL(J),J2=document.createElement("a");J2.href=f,J2.download="Room-"+i2[q][0]+"."+B,J2.click(),setTimeout(()=>URL.revokeObjectURL(f),9000)}c("save").onclick=()=>{T.render(0,!1,I>0),F2.toBlob((J)=>l0(J,"png"))},c("hdr").onclick=()=>{if(I===0)T.render();l0($5(T,I),"hdr")},window.onkeydown=(J)=>{if(J.ctrlKey||J.altKey||J.metaKey)return;let B=J.key.toLowerCase();if(B==="m"&&!J.repeat&&E2.available)return y5();if(M2.open||F==="remote")return;if(m2.inert){if(h2&&!J.repeat&&B==="enter"&&(J.target===B2||J.target===F2))J.preventDefault(),g0();return}if(J.target instanceof HTMLInputElement&&B.startsWith("arrow"))return;if((J.target instanceof HTMLButtonElement||J.target instanceof HTMLAnchorElement)&&(B===" "||B==="enter"))return;if(B.startsWith("arrow")||B===" ")J.preventDefault();if(J.repeat)return;if(B==="escape"){if(o.state==="walk")u(null),h0();return}if(B==="c"&&!o.busy)return M2.contact();if((B==="b"||B===" ")&&o.state==="laptop")return S2();if(o.busy||o.state==="laptop")return;if(B==="f")return c0();if(B===" ")return I2();if(B==="enter"){if(W2())n2(0,0);else g0();return}if(B==="0")return i(9);if(/^[1-9]$/.test(B))return i(Number(B)-1);if(o.state==="walk"){if(B==="tab"&&!J.shiftKey&&(W2()||J.target===F2||J.target===B2)&&(!F||F==="help")){if(J.preventDefault(),u("help"),!F)c("help").focus();return}if(B==="l")return u("settings");if(B==="?")return u("help");if(B==="h"){u(null),B2.classList.toggle("hide");return}}if(!F&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(B))y.add(B),K2()},window.onkeyup=(J)=>y.delete(J.key.toLowerCase()),window.onblur=D;let d0=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,V2,2.17,3.51],[1.55,3.5,4.54,c2],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function G5(J){let B=(G2)=>Number(y.has(G2)),f=B("arrowright")-B("arrowleft"),J2=B("arrowdown")-B("arrowup"),Z2=y.has("shift");if(Z2&&(f||J2))X2(J*f*732,J*J2*620);let Q2=B("d")-B("a")+C[0]+(Z2?0:f),$2=B("s")-B("w")+C[1]+(Z2?0:J2),_0=B("e")-B("q");if(o.state!=="walk"||!(Q2||_0||$2))return;if(Q2||$2)c("hint").classList.remove("show");G=!1;let O2=Q.position,A=Q.rotation.y,x=Math.cos(A),p=Math.sin(A),n=(y.has("shift")?2.22:1.16)*J/Math.max(1,Math.hypot(Q2,$2)),e=H0(O2.x+(Q2*x+$2*p)*n,0.204,V2-0.221),Y2=H0(O2.z+($2*x-Q2*p)*n,0.19,c2-0.195),R2=O2.x,l2=O2.z,z2=(G2,U2)=>d0.some(([P2,k0,o1,s1])=>G2>P2&&G2<k0&&U2>o1&&U2<s1);if(!z2(e,O2.z))O2.x=e;if(!z2(O2.x,Y2))O2.z=Y2;O2.y=H0(O2.y+_0*0.84*J,0.73,1.93),E2.walk(Math.hypot(O2.x-R2,O2.z-l2),y.has("shift"),O2.z<1.33&&O2.x>1.94),W=!0}function e2(){let J=Q.aspect,[B,f]=N5(q,J);T.resize(P);let[J2,Z2]=N5(q,Q.aspect);o.resize(Z2-f,G?J2-B:0,J),r()}window.onresize=e2;function z0(){D(),cancelAnimationFrame(s),s=V=0,clearTimeout(O)}document.addEventListener("visibilitychange",()=>document.hidden?z0():r()),F2.addEventListener("webglcontextlost",(J)=>{J.preventDefault(),g=!0,h0(),z0(),w5(!1),c("progressValue").textContent="",c1.textContent="Restoring the display…"}),F2.addEventListener("webglcontextrestored",()=>{g=!1,T.restore(),e2(),w5(!0)});let x0=H?1:navigator.deviceMemory<=2?1:navigator.deviceMemory<=4?1.35:1.8;function Z0(J){if(!B0||!U||b||J>400||J<=0||o.state==="laptop")return;if(l=J>46?l+1:Math.max(0,l-1),d=J<24?d+1:Math.max(0,d-3),l>=12&&P>0.62)P=Math.max(0.62,P*0.82),d=l=0,e2();else if(d>=60&&P<x0)P=Math.min(x0,P*1.18),d=l=0,e2()}function C5(J){if(s=0,M2.reading){V=0;return}let B=W0&&T.weather.value>0&&!I5.matches;if(B){T.elapsed.value=J*0.001;let Q2=J-O0;if(T.stormLight.value=Q2>=0&&Q2<1300?Math.sin(Math.PI*Math.sqrt(Q2/1300))**2:0,Q2>=1650&&!J0)E2.thunder(),J0=!0;if(Q2>4100)O0=J+14000+Math.random()*18000,J0=!1}let f=V?J-V:16,J2=Math.min(0.066,f*0.001);if(b){m??=J;let Q2=I5.matches||o.busy?1:H0((J-m-440)/870,0,1);if(j.value!==Q2)j.value=Q2,W=!0;b=Q2<1}if(o.busy)o.tick(J),W=!0;else if(!m2.inert&&!M2.open&&!F)G5(J2);let Z2=W&&z.update(J);if(W){if(W0)U0();if(Z0(J-U),!o2)T.reflect(!1);T.render(),I0(),U=J,I=0,window.converged=!1,S=o2,W=!1}else if(!S&&J-U>=185){let Q2=T.reflect();if(S=!0,Q2)T.render()}else if(S&&I<N&&J-U>=205){if(!I)T.seedHistory();else T.render(I,!0);I++}else if(B&&o.state==="walk"&&!M2.open&&window.converged){if(T.glassVisible||T.flashing)T.presentRain()}if(Z2)W=!0;if(window.converged=!b&&S&&I===N,b||o.busy||y.size||C[0]||C[1]||W)V=J,K2();else if(V=0,!window.converged){let Q2=(S?205:185)-(performance.now()-U);if(Q2>1)O=setTimeout(K2,Q2);else K2()}else if(B&&o.state==="walk"&&!M2.open&&(T.glassVisible||T.weather.value===2))O=setTimeout(K2,H?120:B0?45:25)}if(k2.has("night"))M0();if(i(H0(parseInt(k2.get("view"))||0,0,i2.length-1)),q2(),!o2)T.reflect(!1);if(T.render(),I0(),W=!1,U=performance.now(),w5(!0),W0)b5();if(o.preview(M2.current),B2.classList.toggle("locked",W2()),g1)B2.classList.add("clean");if(window.ready=window.completeFrame=!0,_){if(a2.hidden=!X.saveData,!X.saveData)setTimeout(()=>u2().catch(()=>{}),200)}if(k2.has("weather"))G0(k2.get("weather"))}export{W3 as start};
