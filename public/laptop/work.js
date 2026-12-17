var L=[{color:"#f3c56c",x:0.12,drift:0.06,radius:0.2,speed:0.045,phase:0},{color:"#f0a27f",x:0.86,drift:0.05,radius:0.22,speed:0.038,phase:2.1},{color:"#b3c9a0",x:0.62,drift:0.08,radius:0.17,speed:0.052,phase:4},{color:"#a9c8dd",x:0.3,drift:0.07,radius:0.15,speed:0.06,phase:1.2},{color:"#f3c56c",x:0.74,drift:0.06,radius:0.13,speed:0.07,phase:5.3},{color:"#e58a5c",x:0.45,drift:0.09,radius:0.1,speed:0.08,phase:3.1},{color:"#b3c9a0",x:0.04,drift:0.04,radius:0.14,speed:0.05,phase:2.7},{color:"#a9c8dd",x:0.96,drift:0.04,radius:0.12,speed:0.065,phase:0.6}],d=L.length;var Aq=`#version 300 es
precision highp float;
#define N ${d}
uniform vec3 uBalls[N];   // x, y, radius in device pixels
uniform vec3 uColors[N];  // OKLab
uniform float uStrength;
uniform float uTime;
uniform float uScale;     // device pixels per CSS pixel
uniform float uTilt;      // converts field gradient into surface slope
out vec4 outColor;

// --- colour: mix in OKLab so merges stay clean and vivid ---
vec3 oklabToLinear(vec3 c) {
  float l_ = c.x + 0.3963377774 * c.y + 0.2158037573 * c.z;
  float m_ = c.x - 0.1055613458 * c.y - 0.0638541728 * c.z;
  float s_ = c.x - 0.0894841775 * c.y - 1.2914855480 * c.z;
  float l = l_ * l_ * l_, m = m_ * m_ * m_, s = s_ * s_ * s_;
  return vec3(
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
   -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
   -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s);
}

vec3 linearToSrgb(vec3 c) {
  c = clamp(c, 0.0, 1.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// --- smooth value noise for the organic edge wobble ---
float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x),
             mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}

void main() {
  vec2 p = gl_FragCoord.xy;

  // Warp space slightly so wax edges ripple instead of staying perfect circles
  vec2 q = p / (uScale * 220.0);
  vec2 warp = vec2(noise(q + vec2(0.0, uTime * 0.05)), noise(q + vec2(5.2, -uTime * 0.04))) - 0.5;
  p += warp * 26.0 * uScale;

  float field = 0.0;
  vec2 grad = vec2(0.0);
  vec3 lab = vec3(0.0);
  float weight = 0.0;

  for (int i = 0; i < N; i++) {
    vec2 d = p - uBalls[i].xy;
    float r = uBalls[i].z;
    // Compact kernel: zero beyond r, so blobs keep clean gaps between them
    float k = max(0.0, 1.0 - dot(d, d) / (r * r));
    float f = k * k * k;
    field += f;
    grad += -6.0 * k * k * d / (r * r);
    // Colour weighted toward the nearest wax, blended softly where blobs meet
    float w = f * f;
    lab += uColors[i] * w;
    weight += w;
  }

  // Soft wax edge (the look you liked), now at full resolution
  float body = smoothstep(0.24, 0.32, field);
  if (body <= 0.0) { outColor = vec4(0.0); return; }

  vec3 base = lab / max(weight, 1e-6);

  // Pseudo-normal from the field gradient: gentle top-left light, soft shade
  vec3 n = normalize(vec3(-grad * uTilt, 1.0));
  vec3 light = normalize(vec3(-0.45, 0.6, 0.66));
  float diffuse = clamp(dot(n, light), 0.0, 1.0);
  float lift = (diffuse - 0.75) * 0.12;                 // lighten lit side, deepen far side
  float sheen = pow(clamp(dot(n, normalize(light + vec3(0, 0, 1))), 0.0, 1.0), 24.0) * 0.06;
  base.x += lift + sheen;
  base.yz *= 1.0 + 0.08 * (1.0 - diffuse);              // shadow side a touch richer

  vec3 color = linearToSrgb(oklabToLinear(base));

  // Fine triangular dither so soft gradients never band
  float dither = (hash(gl_FragCoord.xy + fract(uTime) * 61.0) + hash(gl_FragCoord.yx * 1.31) - 1.0) / 255.0;
  color += dither;

  float a = body * uStrength;
  outColor = vec4(color * a, a);
}
`,Bq=(A)=>{let q=Number.parseInt(A.slice(1),16),[E,B,C]=[q>>16&255,q>>8&255,q&255].map((z)=>{let Z=z/255;return Z<=0.04045?Z/12.92:((Z+0.055)/1.055)**2.4}),X=Math.cbrt(0.4122214708*E+0.5363015719*B+0.0514459929*C),I=Math.cbrt(0.2119034982*E+0.6806995451*B+0.1073969566*C),Y=Math.cbrt(0.0883024619*E+0.2817188376*B+0.6299787005*C);return[0.2104542553*X+0.793617785*I-0.0040720468*Y,1.9779984951*X-2.428592205*I+0.4505937099*Y,0.0259040371*X+0.7827717662*I-0.808675766*Y]},b=(A,q,E)=>{let B=A.createShader(q);if(!B)return null;return A.shaderSource(B,E),A.compileShader(B),A.getShaderParameter(B,A.COMPILE_STATUS)?B:null},g=()=>{let A=document.createElement("canvas");A.className="lava-lamp",A.setAttribute("aria-hidden","true");let q=A.getContext("webgl2",{premultipliedAlpha:!0,antialias:!1,alpha:!0});if(!q)return;let E=b(q,q.VERTEX_SHADER,`#version 300 es
in vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`),B=b(q,q.FRAGMENT_SHADER,Aq),C=q.createProgram();if(!E||!B||!C)return;if(q.attachShader(C,E),q.attachShader(C,B),q.linkProgram(C),!q.getProgramParameter(C,q.LINK_STATUS))return;q.useProgram(C);let X=q.createBuffer();q.bindBuffer(q.ARRAY_BUFFER,X),q.bufferData(q.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),q.STATIC_DRAW);let I=q.getAttribLocation(C,"position");q.enableVertexAttribArray(I),q.vertexAttribPointer(I,2,q.FLOAT,!1,0,0);let Y=q.getUniformLocation(C,"uBalls"),z=q.getUniformLocation(C,"uTime"),Z=q.getUniformLocation(C,"uScale"),i=q.getUniformLocation(C,"uTilt");q.uniform3fv(q.getUniformLocation(C,"uColors"),new Float32Array(L.flatMap((G)=>Bq(G.color)))),q.uniform1f(q.getUniformLocation(C,"uStrength"),0.7),document.body.prepend(A);let $=new Float32Array(d*3),J=0,Q=0,K=1,w=q.getExtension("WEBGL_debug_renderer_info"),y=w&&/swiftshader|llvmpipe/i.test(q.getParameter(w.UNMASKED_RENDERER_WEBGL)),s=matchMedia("(pointer: coarse)").matches,o=y?75000:s?150000:550000,h=()=>{K=Math.min(window.devicePixelRatio||1,1.5,Math.sqrt(o/(innerWidth*innerHeight))),J=Math.max(1,Math.round(window.innerWidth*K)),Q=Math.max(1,Math.round(window.innerHeight*K)),A.width=J,A.height=Q,q.viewport(0,0,J,Q),q.uniform1f(Z,K),q.uniform1f(i,Math.max(J,Q)*0.05)},W=(G)=>{let t=Math.max(J,Q);L.forEach((U,T)=>{let S=G*U.speed+U.phase,l=0.5-0.62*Math.cos(S),e=U.x+U.drift*Math.sin(S*1.7+U.phase*2),qq=1+0.12*Math.sin(S*2.3+T);$[T*3]=e*J,$[T*3+1]=l*Q,$[T*3+2]=U.radius*t*qq}),q.uniform3fv(Y,$),q.uniform1f(z,G),q.clearColor(0,0,0,0),q.clear(q.COLOR_BUFFER_BIT),q.drawArrays(q.TRIANGLES,0,3)};h();let O=window.matchMedia("(prefers-reduced-motion: reduce)"),n=performance.now(),M=0,v=!0,P=!1,p=0,u=0,m=(G)=>{if(M=window.requestAnimationFrame(m),G-u<(y?100:40))return;u=G,W((G-n)/1000+40)},R=()=>{if(window.cancelAnimationFrame(M),!v||P||document.hidden)return;if(O.matches)W(40);else M=window.requestAnimationFrame(m)};window.addEventListener("resize",()=>{if(h(),O.matches)W(40)}),window.addEventListener("scroll",()=>{if(O.matches)return;if(!P)P=!0,R();clearTimeout(p),p=window.setTimeout(()=>{P=!1,R()},220)},{passive:!0}),O.addEventListener("change",R),document.addEventListener("visibilitychange",R),new IntersectionObserver(([G])=>{v=G.isIntersecting,R()}).observe(A),R()};g();var j=matchMedia("(max-width: 42rem)");for(let A of document.querySelectorAll(".mobile-project-details")){let q=!1,E=()=>{A.open=!j.matches||q};A.ontoggle=()=>{if(j.matches)q=A.open},j.addEventListener("change",E),E()}var x=Array.from(document.querySelectorAll("[data-page]")),_=x.map((A)=>document.querySelector(A.hash)),D=document.querySelector("nav"),V=document.querySelector("#gallery"),c=V.querySelector("img"),Cq=V.querySelector("figcaption"),F=window.parent!==window,Eq=new Map([["b","leave-laptop"],[" ","leave-laptop"],["c","contact"],["m","sound"]]),H=-1,k=innerWidth,a=0;function N(){if(!innerWidth||innerWidth!==k)return;let A=D.offsetHeight+(innerHeight-D.offsetHeight)*0.38,q=0;if(_.forEach((B,C)=>{if(B.getBoundingClientRect().top<=A)q=C}),scrollY+innerHeight>=document.documentElement.scrollHeight-2)q=_.length-1;let E=_[q].getBoundingClientRect();if(a=Math.max(0,(D.offsetHeight-E.top)/Math.max(1,E.height)),q===H)return;if(x[H]?.removeAttribute("aria-current"),H=q,x[H].setAttribute("aria-current","location"),F)window.parent.postMessage({project:H},location.origin)}function Gq(A){_[A]?.scrollIntoView({behavior:"instant"}),N()}document.fonts.ready.then(()=>{if(!location.hash)Gq(Number(new URLSearchParams(location.search).get("project"))||0);else N()});window.addEventListener("scroll",N,{passive:!0});window.addEventListener("resize",()=>{if(!innerWidth)return;if(k!==innerWidth&&H>=0&&F){let A=_[H].getBoundingClientRect(),q=scrollY+A.top-D.offsetHeight+a*A.height;window.scrollTo({top:q,behavior:"instant"})}k=innerWidth,N()});if(F)document.addEventListener("click",(A)=>{if(A.target.closest("a,button,summary"))window.parent.postMessage("key",location.origin)}),document.querySelectorAll('a[href^="#"]').forEach((A)=>{A.onclick=(q)=>{if(q.preventDefault(),document.querySelector(A.hash)?.scrollIntoView(),A.classList.contains("skip"))document.querySelector(A.hash)?.focus({preventScroll:!0})}});document.querySelectorAll("[data-lightbox-src]").forEach((A)=>{A.onclick=()=>{c.src=A.dataset.lightboxSrc,c.alt=A.dataset.lightboxAlt,Cq.textContent=A.dataset.lightboxCaption,V.showModal()}});V.onclick=()=>V.close();window.addEventListener("keydown",(A)=>{if(A.metaKey||A.ctrlKey||A.altKey||A.repeat)return;if(V.open||!F)return;if(A.key===" "&&A.target.closest("button,summary,input,textarea,select,[contenteditable]"))return;let q=Eq.get(A.key.toLowerCase());if(!q)return;A.preventDefault(),window.parent.postMessage(q,location.origin)});var f=document.querySelectorAll(".carousel-dot"),r=document.querySelectorAll(".carousel-slide");f.forEach((A,q)=>{A.onclick=()=>{f.forEach((E,B)=>{E.setAttribute("aria-current",String(q===B)),r[B].dataset.active=String(q===B),r[B].ariaHidden=String(q!==B)}),document.querySelector(".carousel-status-value").textContent=q+1+"/"+f.length}});
