var TW="187";var wW=0,ZZ=1,SW=2;var i7=1,jW=2,A7=3,z7=0,q8=1,F8=2,u9=0,c9=1,KZ=2,WZ=3,HZ=4,vW=5;var P7=100,yW=101,fW=102,bW=103,hW=104,xW=200,gW=201,pW=202,mW=203,lW=204,dW=205,uW=206,cW=207,nW=208,sW=209,iW=210,oW=211,aW=212,rW=213,tW=214,eW=0,JH=1,QH=2,YZ=3,ZH=4,KH=5,WH=6,HH=7,YH=0,$H=1,XH=2,H9=0,$Z=1,XZ=2,UZ=3,GZ=4,NZ=5,EZ=6,qZ=7;var o7=301,k7=302,d6=303,u6=304,C7=1000,T7=1001,UH=1002,o8=1003,GH=1004;var a7=1005;var K8=1006,c6=1007;var z8=1008;var w8=1009,NH=1010,EH=1011,r7=1012,FZ=1013,g8=1014,S8=1015,P8=1016,OZ=1017,DZ=1018,n9=1020,n6=35902,qH=35899,FH=1021,s6=1022,a8=1023,w7=1026,j9=1027,i6=1028,RZ=1029,s9=1030,MZ=1031;var LZ=1033,o6=33776,a6=33777,r6=33778,t6=33779,VZ=35840,BZ=35841,IZ=35842,_Z=35843,AZ=36196,zZ=37492,PZ=37496,kZ=37488,CZ=37489,e6=37490,TZ=37491,wZ=37808,SZ=37809,jZ=37810,vZ=37811,yZ=37812,fZ=37813,bZ=37814,hZ=37815,xZ=37816,gZ=37817,pZ=37818,mZ=37819,lZ=37820,dZ=37821,uZ=36492,cZ=36494,nZ=36495,sZ=36283,iZ=36284,JQ=36285,oZ=36286;var aZ=0,OH=1,B9="",v9="srgb",rZ="srgb-linear",tZ="linear",zJ="srgb";var DH=512,RH=513,MH=514,eZ=515,LH=516,VH=517,JK=518,QK=519;var ZK="300 es",KK=2000;function N$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function E$(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function I7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function BH(){let J=I7("canvas");return J.style.display="block",J}var eK={},_7=null;function s7(...J){let Q="THREE."+J.shift();if(_7)_7("log",Q,...J);else console.log(Q,...J)}function IH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let Z=J[1];if(Z&&Z.isStackTrace)J[0]+=" "+Z.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function m0(...J){J=IH(J);let Q="THREE."+J.shift();if(_7)_7("warn",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.warn(Z.getError(Q));else console.warn(Q,...J)}}function u0(...J){J=IH(J);let Q="THREE."+J.shift();if(_7)_7("error",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.error(Z.getError(Q));else console.error(Q,...J)}}function n7(...J){let Q=J.join(" ");if(Q in eK)return;eK[Q]=!0,m0(...J)}function _H(J,Q,Z){return new Promise(function(K,W){function H(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(H,Z);break;default:K()}}setTimeout(H,Z)})}var AH={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class I9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let K=Z[J];if(K!==void 0){let W=K.indexOf(Q);if(W!==-1)K.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let K=Z.slice(0);for(let W=0,H=K.length;W<H;W++)K[W].call(this,J);J.target=null}}}var G8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vQ=Math.PI/180,p6=180/Math.PI;function i9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(G8[J&255]+G8[J>>8&255]+G8[J>>16&255]+G8[J>>24&255]+"-"+G8[Q&255]+G8[Q>>8&255]+"-"+G8[Q>>16&15|64]+G8[Q>>24&255]+"-"+G8[Z&63|128]+G8[Z>>8&255]+"-"+G8[Z>>16&255]+G8[Z>>24&255]+G8[K&255]+G8[K>>8&255]+G8[K>>16&255]+G8[K>>24&255]).toLowerCase()}function ZJ(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function q$(J,Q){return(J%Q+Q)%Q}function yQ(J,Q,Z){return(1-Z)*J+Z*Q}function zH(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function QQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V7(J,Q){if(Q.constructor===Float32Array)return J;let Z=QQ(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/Z,-1)}function M8(J,Q){if(Q.constructor===Float32Array)return J;let Z=QQ(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*Z)}class l0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*Z+K[6],this.y=K[1]*Q+K[4]*Z+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=ZJ(this.x,J.x,Q.x),this.y=ZJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=ZJ(this.x,J,Q),this.y=ZJ(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(ZJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(ZJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),W=this.x-J.x,H=this.y-J.y;return this.x=W*Z-H*K+J.x,this.y=W*K+H*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class r8{constructor(J=0,Q=0,Z=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=K}static slerpFlat(J,Q,Z,K,W,H,Y){let $=Z[K+0],X=Z[K+1],U=Z[K+2],N=Z[K+3],E=W[H+0],G=W[H+1],O=W[H+2],R=W[H+3];if(N!==R||$!==E||X!==G||U!==O){let I=$*E+X*G+U*O+N*R;if(I<0)E=-E,G=-G,O=-O,R=-R,I=-I;let F=1-Y;if(I<0.9995){let q=Math.acos(I),L=Math.sin(q);F=Math.sin(F*q)/L,Y=Math.sin(Y*q)/L,$=$*F+E*Y,X=X*F+G*Y,U=U*F+O*Y,N=N*F+R*Y}else{$=$*F+E*Y,X=X*F+G*Y,U=U*F+O*Y,N=N*F+R*Y;let q=1/Math.sqrt($*$+X*X+U*U+N*N);$*=q,X*=q,U*=q,N*=q}}J[Q]=$,J[Q+1]=X,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,Z,K,W,H){let Y=Z[K],$=Z[K+1],X=Z[K+2],U=Z[K+3],N=W[H],E=W[H+1],G=W[H+2],O=W[H+3];return J[Q]=Y*O+U*N+$*G-X*E,J[Q+1]=$*O+U*E+X*N-Y*G,J[Q+2]=X*O+U*G+Y*E-$*N,J[Q+3]=U*O-Y*N-$*E-X*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,K){return this._x=J,this._y=Q,this._z=Z,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:K,_z:W,_order:H}=J,Y=Math.cos,$=Math.sin,X=Y(Z/2),U=Y(K/2),N=Y(W/2),E=$(Z/2),G=$(K/2),O=$(W/2);switch(H){case"XYZ":this._x=E*U*N+X*G*O,this._y=X*G*N-E*U*O,this._z=X*U*O+E*G*N,this._w=X*U*N-E*G*O;break;case"YXZ":this._x=E*U*N+X*G*O,this._y=X*G*N-E*U*O,this._z=X*U*O-E*G*N,this._w=X*U*N+E*G*O;break;case"ZXY":this._x=E*U*N-X*G*O,this._y=X*G*N+E*U*O,this._z=X*U*O+E*G*N,this._w=X*U*N-E*G*O;break;case"ZYX":this._x=E*U*N-X*G*O,this._y=X*G*N+E*U*O,this._z=X*U*O-E*G*N,this._w=X*U*N+E*G*O;break;case"YZX":this._x=E*U*N+X*G*O,this._y=X*G*N+E*U*O,this._z=X*U*O-E*G*N,this._w=X*U*N-E*G*O;break;case"XZY":this._x=E*U*N-X*G*O,this._y=X*G*N-E*U*O,this._z=X*U*O+E*G*N,this._w=X*U*N+E*G*O;break;default:m0("Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,K=Math.sin(Z);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],K=Q[4],W=Q[8],H=Q[1],Y=Q[5],$=Q[9],X=Q[2],U=Q[6],N=Q[10],E=Z+Y+N;if(E>0){let G=0.5/Math.sqrt(E+1);this._w=0.25/G,this._x=(U-$)*G,this._y=(W-X)*G,this._z=(H-K)*G}else if(Z>Y&&Z>N){let G=2*Math.sqrt(1+Z-Y-N);this._w=(U-$)/G,this._x=0.25*G,this._y=(K+H)/G,this._z=(W+X)/G}else if(Y>N){let G=2*Math.sqrt(1+Y-Z-N);this._w=(W-X)/G,this._x=(K+H)/G,this._y=0.25*G,this._z=($+U)/G}else{let G=2*Math.sqrt(1+N-Z-Y);this._w=(H-K)/G,this._x=(W+X)/G,this._y=($+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(ZJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let K=Math.min(1,Q/Z);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:K,_z:W,_w:H}=J,Y=Q._x,$=Q._y,X=Q._z,U=Q._w;return this._x=Z*U+H*Y+K*X-W*$,this._y=K*U+H*$+W*Y-Z*X,this._z=W*U+H*X+Z*$-K*Y,this._w=H*U-Z*Y-K*$-W*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:Z,_y:K,_z:W,_w:H}=J,Y=this.dot(J);if(Y<0)Z=-Z,K=-K,W=-W,H=-H,Y=-Y;let $=1-Q;if(Y<0.9995){let X=Math.acos(Y),U=Math.sin(X);$=Math.sin($*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*$+Z*Q,this._y=this._y*$+K*Q,this._z=this._z*$+W*Q,this._w=this._w*$+H*Q,this._onChangeCallback()}else this._x=this._x*$+Z*Q,this._y=this._y*$+K*Q,this._z=this._z*$+W*Q,this._w=this._w*$+H*Q,this.normalize();return this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),K=Math.sqrt(1-Z),W=Math.sqrt(Z);return this.set(K*Math.sin(J),K*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class b{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,Z=0){this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(JW.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(JW.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6]*K,this.y=W[1]*Q+W[4]*Z+W[7]*K,this.z=W[2]*Q+W[5]*Z+W[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements,H=1/(W[3]*Q+W[7]*Z+W[11]*K+W[15]);return this.x=(W[0]*Q+W[4]*Z+W[8]*K+W[12])*H,this.y=(W[1]*Q+W[5]*Z+W[9]*K+W[13])*H,this.z=(W[2]*Q+W[6]*Z+W[10]*K+W[14])*H,this}applyQuaternion(J){let Q=this.x,Z=this.y,K=this.z,W=J.x,H=J.y,Y=J.z,$=J.w,X=2*(H*K-Y*Z),U=2*(Y*Q-W*K),N=2*(W*Z-H*Q);return this.x=Q+$*X+H*N-Y*U,this.y=Z+$*U+Y*X-W*N,this.z=K+$*N+W*U-H*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*Z+W[8]*K,this.y=W[1]*Q+W[5]*Z+W[9]*K,this.z=W[2]*Q+W[6]*Z+W[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=ZJ(this.x,J.x,Q.x),this.y=ZJ(this.y,J.y,Q.y),this.z=ZJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=ZJ(this.x,J,Q),this.y=ZJ(this.y,J,Q),this.z=ZJ(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(ZJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:K,z:W}=J,H=Q.x,Y=Q.y,$=Q.z;return this.x=K*$-W*Y,this.y=W*H-Z*$,this.z=Z*Y-K*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return fQ.copy(this).projectOnVector(J),this.sub(fQ)}reflect(J){return this.sub(fQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(ZJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,K=this.z-J.z;return Q*Q+Z*Z+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let K=Math.sin(Q)*J;return this.x=K*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=K*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var fQ=new b,JW=new r8;class n0{static{this.prototype.isMatrix3=!0}constructor(J,Q,Z,K,W,H,Y,$,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,W,H,Y,$,X)}set(J,Q,Z,K,W,H,Y,$,X){let U=this.elements;return U[0]=J,U[1]=K,U[2]=Y,U[3]=Q,U[4]=W,U[5]=$,U[6]=Z,U[7]=H,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,W=this.elements,H=Z[0],Y=Z[3],$=Z[6],X=Z[1],U=Z[4],N=Z[7],E=Z[2],G=Z[5],O=Z[8],R=K[0],I=K[3],F=K[6],q=K[1],L=K[4],A=K[7],_=K[2],P=K[5],z=K[8];return W[0]=H*R+Y*q+$*_,W[3]=H*I+Y*L+$*P,W[6]=H*F+Y*A+$*z,W[1]=X*R+U*q+N*_,W[4]=X*I+U*L+N*P,W[7]=X*F+U*A+N*z,W[2]=E*R+G*q+O*_,W[5]=E*I+G*L+O*P,W[8]=E*F+G*A+O*z,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],H=J[4],Y=J[5],$=J[6],X=J[7],U=J[8];return Q*H*U-Q*Y*X-Z*W*U+Z*Y*$+K*W*X-K*H*$}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],H=J[4],Y=J[5],$=J[6],X=J[7],U=J[8],N=U*H-Y*X,E=Y*$-U*W,G=X*W-H*$,O=Q*N+Z*E+K*G;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/O;return J[0]=N*R,J[1]=(K*X-U*Z)*R,J[2]=(Y*Z-K*H)*R,J[3]=E*R,J[4]=(U*Q-K*$)*R,J[5]=(K*W-Y*Q)*R,J[6]=G*R,J[7]=(Z*$-X*Q)*R,J[8]=(H*Q-Z*W)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,K,W,H,Y){let $=Math.cos(W),X=Math.sin(W);return this.set(Z*$,Z*X,-Z*($*H+X*Y)+H+J,-K*X,K*$,-K*(-X*H+$*Y)+Y+Q,0,0,1),this}scale(J,Q){return n7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bQ.makeScale(J,Q)),this}rotate(J){return n7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bQ.makeRotation(-J)),this}translate(J,Q){return n7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<9;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var bQ=new n0,QW=new n0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),ZW=new n0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function F$(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,H,Y){if(this.enabled===!1||H===Y||!H||!Y)return W;if(this.spaces[H].transfer==="srgb")W.r=V9(W.r),W.g=V9(W.g),W.b=V9(W.b);if(this.spaces[H].primaries!==this.spaces[Y].primaries)W.applyMatrix3(this.spaces[H].toXYZ),W.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")W.r=B7(W.r),W.g=B7(W.g),W.b=B7(W.b);return W},workingToColorSpace:function(W,H){return this.convert(W,this.workingColorSpace,H)},colorSpaceToWorking:function(W,H){return this.convert(W,H,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,H=this.workingColorSpace){return W.fromArray(this.spaces[H].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,H,Y){return W.copy(this.spaces[Y].fromXYZ).multiply(this.spaces[H].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:QW,fromXYZ:ZW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:QW,fromXYZ:ZW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var HJ=F$();function V9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function B7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Y7;class WK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(Y7===void 0)Y7=I7("canvas");Y7.width=J.width,Y7.height=J.height;let K=Y7.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);Z=Y7}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=I7("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let K=Z.getImageData(0,0,J.width,J.height),W=K.data;for(let H=0;H<W.length;H++)W[H]=V9(W[H]/255)*255;return Z.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(V9(Q[Z]/255)*255);else Q[Z]=V9(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return m0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var O$=0;class t7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:O$++}),this.uuid=i9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},K=this.data;if(K!==null){let W;if(Array.isArray(K)){W=[];for(let H=0,Y=K.length;H<Y;H++)if(K[H].isDataTexture)W.push(hQ(K[H].image));else W.push(hQ(K[H]))}else W=hQ(K);Z.url=W}if(!Q)J.images[this.uuid]=Z;return Z}}function hQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return WK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return m0("Texture: Unable to serialize Texture."),{}}var D$=0,xQ=new b;class sJ extends I9{constructor(J=sJ.DEFAULT_IMAGE,Q=sJ.DEFAULT_MAPPING,Z=1001,K=1001,W=1006,H=1008,Y=1023,$=1009,X=sJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:D$++}),this.uuid=i9(),this.name="",this.source=new t7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=K,this.magFilter=W,this.minFilter=H,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=$,this.offset=new l0(0,0),this.repeat=new l0(1,1),this.center=new l0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new n0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xQ).x}get height(){return this.source.getSize(xQ).y}get depth(){return this.source.getSize(xQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){m0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){m0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&Z&&(K.isVector2&&Z.isVector2))K.copy(Z);else if(K&&Z&&(K.isVector3&&Z.isVector3))K.copy(Z);else if(K&&Z&&(K.isMatrix3&&Z.isMatrix3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}sJ.DEFAULT_IMAGE=null;sJ.DEFAULT_MAPPING=300;sJ.DEFAULT_ANISOTROPY=1;class BJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,Z=0,K=1){this.x=J,this.y=Q,this.z=Z,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,K){return this.x=J,this.y=Q,this.z=Z,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,W=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*Z+H[8]*K+H[12]*W,this.y=H[1]*Q+H[5]*Z+H[9]*K+H[13]*W,this.z=H[2]*Q+H[6]*Z+H[10]*K+H[14]*W,this.w=H[3]*Q+H[7]*Z+H[11]*K+H[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,K,W,H=0.01,Y=0.1,$=J.elements,X=$[0],U=$[4],N=$[8],E=$[1],G=$[5],O=$[9],R=$[2],I=$[6],F=$[10];if(Math.abs(U-E)<0.01&&Math.abs(N-R)<0.01&&Math.abs(O-I)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(N+R)<0.1&&Math.abs(O+I)<0.1&&Math.abs(X+G+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let L=(X+1)/2,A=(G+1)/2,_=(F+1)/2,P=(U+E)/4,z=(N+R)/4,D=(O+I)/4;if(L>A&&L>_)if(L<0.01)Z=0,K=0.707106781,W=0.707106781;else Z=Math.sqrt(L),K=P/Z,W=z/Z;else if(A>_)if(A<0.01)Z=0.707106781,K=0,W=0.707106781;else K=Math.sqrt(A),Z=P/K,W=D/K;else if(_<0.01)Z=0.707106781,K=0.707106781,W=0;else W=Math.sqrt(_),Z=z/W,K=D/W;return this.set(Z,K,W,Q),this}let q=Math.sqrt((I-O)*(I-O)+(N-R)*(N-R)+(E-U)*(E-U));if(Math.abs(q)<0.001)q=1;return this.x=(I-O)/q,this.y=(N-R)/q,this.z=(E-U)/q,this.w=Math.acos((X+G+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=ZJ(this.x,J.x,Q.x),this.y=ZJ(this.y,J.y,Q.y),this.z=ZJ(this.z,J.z,Q.z),this.w=ZJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=ZJ(this.x,J,Q),this.y=ZJ(this.y,J,Q),this.z=ZJ(this.z,J,Q),this.w=ZJ(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(ZJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class HK extends I9{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new BJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new BJ(0,0,J,Q),this.textures=[];let K=Z.count;for(let W=0;W<K;W++)this.textures[W]=new sJ({width:J,height:Q,depth:Z.depth}),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let K=0,W=this.textures.length;K<W;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=Z,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new t7(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class SJ extends HK{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class ZQ extends sJ{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class YK extends sJ{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class JJ{static{this.prototype.isMatrix4=!0}constructor(J,Q,Z,K,W,H,Y,$,X,U,N,E,G,O,R,I){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,W,H,Y,$,X,U,N,E,G,O,R,I)}set(J,Q,Z,K,W,H,Y,$,X,U,N,E,G,O,R,I){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=Z,F[12]=K,F[1]=W,F[5]=H,F[9]=Y,F[13]=$,F[2]=X,F[6]=U,F[10]=N,F[14]=E,F[3]=G,F[7]=O,F[11]=R,F[15]=I,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new JJ().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),Z.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,Z=J.elements,K=1/$7.setFromMatrixColumn(J,0).length(),W=1/$7.setFromMatrixColumn(J,1).length(),H=1/$7.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*K,Q[1]=Z[1]*K,Q[2]=Z[2]*K,Q[3]=0,Q[4]=Z[4]*W,Q[5]=Z[5]*W,Q[6]=Z[6]*W,Q[7]=0,Q[8]=Z[8]*H,Q[9]=Z[9]*H,Q[10]=Z[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,K=J.y,W=J.z,H=Math.cos(Z),Y=Math.sin(Z),$=Math.cos(K),X=Math.sin(K),U=Math.cos(W),N=Math.sin(W);if(J.order==="XYZ"){let E=H*U,G=H*N,O=Y*U,R=Y*N;Q[0]=$*U,Q[4]=-$*N,Q[8]=X,Q[1]=G+O*X,Q[5]=E-R*X,Q[9]=-Y*$,Q[2]=R-E*X,Q[6]=O+G*X,Q[10]=H*$}else if(J.order==="YXZ"){let E=$*U,G=$*N,O=X*U,R=X*N;Q[0]=E+R*Y,Q[4]=O*Y-G,Q[8]=H*X,Q[1]=H*N,Q[5]=H*U,Q[9]=-Y,Q[2]=G*Y-O,Q[6]=R+E*Y,Q[10]=H*$}else if(J.order==="ZXY"){let E=$*U,G=$*N,O=X*U,R=X*N;Q[0]=E-R*Y,Q[4]=-H*N,Q[8]=O+G*Y,Q[1]=G+O*Y,Q[5]=H*U,Q[9]=R-E*Y,Q[2]=-H*X,Q[6]=Y,Q[10]=H*$}else if(J.order==="ZYX"){let E=H*U,G=H*N,O=Y*U,R=Y*N;Q[0]=$*U,Q[4]=O*X-G,Q[8]=E*X+R,Q[1]=$*N,Q[5]=R*X+E,Q[9]=G*X-O,Q[2]=-X,Q[6]=Y*$,Q[10]=H*$}else if(J.order==="YZX"){let E=H*$,G=H*X,O=Y*$,R=Y*X;Q[0]=$*U,Q[4]=R-E*N,Q[8]=O*N+G,Q[1]=N,Q[5]=H*U,Q[9]=-Y*U,Q[2]=-X*U,Q[6]=G*N+O,Q[10]=E-R*N}else if(J.order==="XZY"){let E=H*$,G=H*X,O=Y*$,R=Y*X;Q[0]=$*U,Q[4]=-N,Q[8]=X*U,Q[1]=E*N+R,Q[5]=H*U,Q[9]=G*N-O,Q[2]=O*N-G,Q[6]=Y*U,Q[10]=R*N+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(R$,J,M$)}lookAt(J,Q,Z){let K=this.elements;if(C8.subVectors(J,Q),C8.lengthSq()===0)C8.z=1;if(C8.normalize(),k9.crossVectors(Z,C8),k9.lengthSq()===0){if(Math.abs(Z.z)===1)C8.x+=0.0001;else C8.z+=0.0001;C8.normalize(),k9.crossVectors(Z,C8)}return k9.normalize(),R6.crossVectors(C8,k9),K[0]=k9.x,K[4]=R6.x,K[8]=C8.x,K[1]=k9.y,K[5]=R6.y,K[9]=C8.y,K[2]=k9.z,K[6]=R6.z,K[10]=C8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,W=this.elements,H=Z[0],Y=Z[4],$=Z[8],X=Z[12],U=Z[1],N=Z[5],E=Z[9],G=Z[13],O=Z[2],R=Z[6],I=Z[10],F=Z[14],q=Z[3],L=Z[7],A=Z[11],_=Z[15],P=K[0],z=K[4],D=K[8],M=K[12],w=K[1],y=K[5],C=K[9],v=K[13],l=K[2],T=K[6],c=K[10],a=K[14],p=K[3],$0=K[7],n=K[11],Q0=K[15];return W[0]=H*P+Y*w+$*l+X*p,W[4]=H*z+Y*y+$*T+X*$0,W[8]=H*D+Y*C+$*c+X*n,W[12]=H*M+Y*v+$*a+X*Q0,W[1]=U*P+N*w+E*l+G*p,W[5]=U*z+N*y+E*T+G*$0,W[9]=U*D+N*C+E*c+G*n,W[13]=U*M+N*v+E*a+G*Q0,W[2]=O*P+R*w+I*l+F*p,W[6]=O*z+R*y+I*T+F*$0,W[10]=O*D+R*C+I*c+F*n,W[14]=O*M+R*v+I*a+F*Q0,W[3]=q*P+L*w+A*l+_*p,W[7]=q*z+L*y+A*T+_*$0,W[11]=q*D+L*C+A*c+_*n,W[15]=q*M+L*v+A*a+_*Q0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],W=J[12],H=J[1],Y=J[5],$=J[9],X=J[13],U=J[2],N=J[6],E=J[10],G=J[14],O=J[3],R=J[7],I=J[11],F=J[15],q=$*G-X*E,L=Y*G-X*N,A=Y*E-$*N,_=H*G-X*U,P=H*E-$*U,z=H*N-Y*U;return Q*(R*q-I*L+F*A)-Z*(O*q-I*_+F*P)+K*(O*L-R*_+F*z)-W*(O*A-R*P+I*z)}determinantAffine(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],W=J[1],H=J[5],Y=J[9],$=J[2],X=J[6],U=J[10];return Q*(H*U-Y*X)-Z*(W*U-Y*$)+K*(W*X-H*$)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],H=J[4],Y=J[5],$=J[6],X=J[7],U=J[8],N=J[9],E=J[10],G=J[11],O=J[12],R=J[13],I=J[14],F=J[15],q=Q*Y-Z*H,L=Q*$-K*H,A=Q*X-W*H,_=Z*$-K*Y,P=Z*X-W*Y,z=K*X-W*$,D=U*R-N*O,M=U*I-E*O,w=U*F-G*O,y=N*I-E*R,C=N*F-G*R,v=E*F-G*I,l=q*v-L*C+A*y+_*w-P*M+z*D;if(l===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/l;return J[0]=(Y*v-$*C+X*y)*T,J[1]=(K*C-Z*v-W*y)*T,J[2]=(R*z-I*P+F*_)*T,J[3]=(E*P-N*z-G*_)*T,J[4]=($*w-H*v-X*M)*T,J[5]=(Q*v-K*w+W*M)*T,J[6]=(I*A-O*z-F*L)*T,J[7]=(U*z-E*A+G*L)*T,J[8]=(H*C-Y*w+X*D)*T,J[9]=(Z*w-Q*C-W*D)*T,J[10]=(O*P-R*A+F*q)*T,J[11]=(N*A-U*P-G*q)*T,J[12]=(Y*M-H*y-$*D)*T,J[13]=(Q*y-Z*M+K*D)*T,J[14]=(R*L-O*_-I*q)*T,J[15]=(U*_-N*L+E*q)*T,this}scale(J){let Q=this.elements,Z=J.x,K=J.y,W=J.z;return Q[0]*=Z,Q[4]*=K,Q[8]*=W,Q[1]*=Z,Q[5]*=K,Q[9]*=W,Q[2]*=Z,Q[6]*=K,Q[10]*=W,Q[3]*=Z,Q[7]*=K,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,K))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),W=1-Z,H=J.x,Y=J.y,$=J.z,X=W*H,U=W*Y;return this.set(X*H+Z,X*Y-K*$,X*$+K*Y,0,X*Y+K*$,U*Y+Z,U*$-K*H,0,X*$-K*Y,U*$+K*H,W*$*$+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,K,W,H){return this.set(1,Z,W,0,J,1,H,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,Z){let K=this.elements,W=Q._x,H=Q._y,Y=Q._z,$=Q._w,X=W+W,U=H+H,N=Y+Y,E=W*X,G=W*U,O=W*N,R=H*U,I=H*N,F=Y*N,q=$*X,L=$*U,A=$*N,_=Z.x,P=Z.y,z=Z.z;return K[0]=(1-(R+F))*_,K[1]=(G+A)*_,K[2]=(O-L)*_,K[3]=0,K[4]=(G-A)*P,K[5]=(1-(E+F))*P,K[6]=(I+q)*P,K[7]=0,K[8]=(O+L)*z,K[9]=(I-q)*z,K[10]=(1-(E+R))*z,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,Z){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let W=this.determinantAffine();if(W===0)return Z.set(1,1,1),Q.identity(),this;let H=$7.set(K[0],K[1],K[2]).length(),Y=$7.set(K[4],K[5],K[6]).length(),$=$7.set(K[8],K[9],K[10]).length();if(W<0)H=-H;n8.copy(this);let X=1/H,U=1/Y,N=1/$;return n8.elements[0]*=X,n8.elements[1]*=X,n8.elements[2]*=X,n8.elements[4]*=U,n8.elements[5]*=U,n8.elements[6]*=U,n8.elements[8]*=N,n8.elements[9]*=N,n8.elements[10]*=N,Q.setFromRotationMatrix(n8),Z.x=H,Z.y=Y,Z.z=$,this}makePerspective(J,Q,Z,K,W,H,Y=2000,$=!1){let X=this.elements,U=2*W/(Q-J),N=2*W/(Z-K),E=(Q+J)/(Q-J),G=(Z+K)/(Z-K),O,R;if($)O=W/(H-W),R=H*W/(H-W);else if(Y===2000)O=-(H+W)/(H-W),R=-2*H*W/(H-W);else if(Y===2001)O=-H/(H-W),R=-H*W/(H-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=N,X[9]=G,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=R,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,Z,K,W,H,Y=2000,$=!1){let X=this.elements,U=2/(Q-J),N=2/(Z-K),E=-(Q+J)/(Q-J),G=-(Z+K)/(Z-K),O,R;if($)O=1/(H-W),R=H/(H-W);else if(Y===2000)O=-2/(H-W),R=-(H+W)/(H-W);else if(Y===2001)O=-1/(H-W),R=-W/(H-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=N,X[9]=0,X[13]=G,X[2]=0,X[6]=0,X[10]=O,X[14]=R,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<16;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var $7=new b,n8=new JJ,R$=new b(0,0,0),M$=new b(1,1,1),k9=new b,R6=new b,C8=new b,KW=new JJ,WW=new r8;class V8{constructor(J=0,Q=0,Z=0,K=V8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,K=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let K=J.elements,W=K[0],H=K[4],Y=K[8],$=K[1],X=K[5],U=K[9],N=K[2],E=K[6],G=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(ZJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-H,W);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-ZJ(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,G),this._z=Math.atan2($,X);else this._y=Math.atan2(-N,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(ZJ(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-H,X);else this._y=0,this._z=Math.atan2($,W);break;case"ZYX":if(this._y=Math.asin(-ZJ(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(E,G),this._z=Math.atan2($,W);else this._x=0,this._z=Math.atan2(-H,X);break;case"YZX":if(this._z=Math.asin(ZJ($,-1,1)),Math.abs($)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-N,W);else this._x=0,this._y=Math.atan2(Y,G);break;case"XZY":if(this._z=Math.asin(-ZJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(Y,W);else this._x=Math.atan2(-U,G),this._y=0;break;default:m0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return KW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(KW,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return WW.setFromEuler(this),this.setFromQuaternion(WW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}V8.DEFAULT_ORDER="XYZ";class e7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var L$=0,HW=new b,X7=new r8,F9=new JJ,M6=new b,p7=new b,V$=new b,B$=new r8,YW=new b(1,0,0),$W=new b(0,1,0),XW=new b(0,0,1),UW={type:"added"},I$={type:"removed"},U7={type:"childadded",child:null},gQ={type:"childremoved",child:null};class L8 extends I9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:L$++}),this.uuid=i9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=L8.DEFAULT_UP.clone();let J=new b,Q=new V8,Z=new r8,K=new b(1,1,1);function W(){Z.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(W),Z._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new JJ},normalMatrix:{value:new n0}}),this.matrix=new JJ,this.matrixWorld=new JJ,this.matrixAutoUpdate=L8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=L8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new e7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return X7.setFromAxisAngle(J,Q),this.quaternion.multiply(X7),this}rotateOnWorldAxis(J,Q){return X7.setFromAxisAngle(J,Q),this.quaternion.premultiply(X7),this}rotateX(J){return this.rotateOnAxis(YW,J)}rotateY(J){return this.rotateOnAxis($W,J)}rotateZ(J){return this.rotateOnAxis(XW,J)}translateOnAxis(J,Q){return HW.copy(J).applyQuaternion(this.quaternion),this.position.add(HW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(YW,J)}translateY(J){return this.translateOnAxis($W,J)}translateZ(J){return this.translateOnAxis(XW,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(F9.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)M6.copy(J);else M6.set(J,Q,Z);let K=this.parent;if(this.updateWorldMatrix(!0,!1),p7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)F9.lookAt(p7,M6,this.up);else F9.lookAt(M6,p7,this.up);if(this.quaternion.setFromRotationMatrix(F9),K)F9.extractRotation(K.matrixWorld),X7.setFromRotationMatrix(F9),this.quaternion.premultiply(X7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return u0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(UW),U7.child=J,this.dispatchEvent(U7),U7.child=null;else u0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(I$),gQ.child=J,this.dispatchEvent(gQ),gQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),F9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),F9.multiply(J.parent.matrixWorld);return J.applyMatrix4(F9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(UW),U7.child=J,this.dispatchEvent(U7),U7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,K=this.children.length;Z<K;Z++){let H=this.children[Z].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let K=this.children;for(let W=0,H=K.length;W<H;W++)K[W].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p7,J,V$),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p7,B$,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:Z,z:K}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*Z-W[8]*K,W[13]+=Z-W[1]*Q-W[5]*Z-W[9]*K,W[14]+=K-W[2]*Q-W[6]*Z-W[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q,Z=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if(Q===!0){let W=this.children;for(let H=0,Y=W.length;H<Y;H++)W[H].updateWorldMatrix(!1,!0,Z)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function W(Y,$){if(Y[$.uuid]===void 0)Y[$.uuid]=$.toJSON(J);return $.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=W(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let $=Y.shapes;if(Array.isArray($))for(let X=0,U=$.length;X<U;X++){let N=$[X];W(J.shapes,N)}else W(J.shapes,$)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let $=0,X=this.material.length;$<X;$++)Y.push(W(J.materials,this.material[$]));K.material=Y}else K.material=W(J.materials,this.material);if(this.children.length>0){K.children=[];for(let Y=0;Y<this.children.length;Y++)K.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let Y=0;Y<this.animations.length;Y++){let $=this.animations[Y];K.animations.push(W(J.animations,$))}}if(Q){let Y=H(J.geometries),$=H(J.materials),X=H(J.textures),U=H(J.images),N=H(J.shapes),E=H(J.skeletons),G=H(J.animations),O=H(J.nodes);if(Y.length>0)Z.geometries=Y;if($.length>0)Z.materials=$;if(X.length>0)Z.textures=X;if(U.length>0)Z.images=U;if(N.length>0)Z.shapes=N;if(E.length>0)Z.skeletons=E;if(G.length>0)Z.animations=G;if(O.length>0)Z.nodes=O}return Z.object=K,Z;function H(Y){let $=[];for(let X in Y){let U=Y[X];delete U.metadata,$.push(U)}return $}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let K=J.children[Z];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}L8.DEFAULT_UP=new b(0,1,0);L8.DEFAULT_MATRIX_AUTO_UPDATE=!0;L8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class W9 extends L8{constructor(){super();this.isGroup=!0,this.type="Group"}}var _$={type:"move"};class J6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new W9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new W9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new b,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new b;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new W9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new b,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new b,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let K=null,W=null,H=null,Y=this._targetRay,$=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){H=!0;for(let R of J.hand.values()){let I=Q.getJointPose(R,Z),F=this._getHandJoint(X,R);if(I!==null)F.matrix.fromArray(I.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=I.radius;F.visible=I!==null}let U=X.joints["index-finger-tip"],N=X.joints["thumb-tip"],E=U.position.distanceTo(N.position),G=0.02,O=0.005;if(X.inputState.pinching&&E>G+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=G-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if($!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,Z),W!==null){if($.matrix.fromArray(W.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.matrixWorldNeedsUpdate=!0,W.linearVelocity)$.hasLinearVelocity=!0,$.linearVelocity.copy(W.linearVelocity);else $.hasLinearVelocity=!1;if(W.angularVelocity)$.hasAngularVelocity=!0,$.angularVelocity.copy(W.angularVelocity);else $.hasAngularVelocity=!1;if($.eventsEnabled)$.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(Y!==null){if(K=Q.getPose(J.targetRaySpace,Z),K===null&&W!==null)K=W;if(K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(_$)}}}if(Y!==null)Y.visible=K!==null;if($!==null)$.visible=W!==null;if(X!==null)X.visible=H!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new W9;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var PH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},C9={h:0,s:0,l:0},L6={h:0,s:0,l:0};function pQ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class XJ{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,HJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,K=HJ.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,HJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,Z,K=HJ.workingColorSpace){if(J=q$(J,1),Q=ZJ(Q,0,1),Z=ZJ(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let W=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,H=2*Z-W;this.r=pQ(H,W,J+0.3333333333333333),this.g=pQ(H,W,J),this.b=pQ(H,W,J-0.3333333333333333)}return HJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function Z(W){if(W===void 0)return;if(parseFloat(W)<1)m0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,H=K[1],Y=K[2];switch(H){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:m0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=K[1],H=W.length;if(H===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt(W,16),Q);else m0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=PH[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else m0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=V9(J.r),this.g=V9(J.g),this.b=V9(J.b),this}copyLinearToSRGB(J){return this.r=B7(J.r),this.g=B7(J.g),this.b=B7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return HJ.workingToColorSpace(N8.copy(this),J),Math.round(ZJ(N8.r*255,0,255))*65536+Math.round(ZJ(N8.g*255,0,255))*256+Math.round(ZJ(N8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=HJ.workingColorSpace){HJ.workingToColorSpace(N8.copy(this),Q);let{r:Z,g:K,b:W}=N8,H=Math.max(Z,K,W),Y=Math.min(Z,K,W),$,X,U=(Y+H)/2;if(Y===H)$=0,X=0;else{let N=H-Y;switch(X=U<=0.5?N/(H+Y):N/(2-H-Y),H){case Z:$=(K-W)/N+(K<W?6:0);break;case K:$=(W-Z)/N+2;break;case W:$=(Z-K)/N+4;break}$/=6}return J.h=$,J.s=X,J.l=U,J}getRGB(J,Q=HJ.workingColorSpace){return HJ.workingToColorSpace(N8.copy(this),Q),J.r=N8.r,J.g=N8.g,J.b=N8.b,J}getStyle(J="srgb"){HJ.workingToColorSpace(N8.copy(this),J);let{r:Q,g:Z,b:K}=N8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(K*255)})`}offsetHSL(J,Q,Z){return this.getHSL(C9),this.setHSL(C9.h+J,C9.s+Q,C9.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(C9),J.getHSL(L6);let Z=yQ(C9.h,L6.h,Q),K=yQ(C9.s,L6.s,Q),W=yQ(C9.l,L6.l,Q);return this.setHSL(Z,K,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,K=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*Z+W[6]*K,this.g=W[1]*Q+W[4]*Z+W[7]*K,this.b=W[2]*Q+W[5]*Z+W[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var N8=new XJ;XJ.NAMES=PH;class y9 extends L8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new V8,this.environmentIntensity=1,this.environmentRotation=new V8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var s8=new b,O9=new b,mQ=new b,D9=new b,G7=new b,N7=new b,GW=new b,lQ=new b,dQ=new b,uQ=new b,cQ=new BJ,nQ=new BJ,sQ=new BJ;class h8{constructor(J=new b,Q=new b,Z=new b){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,K){K.subVectors(Z,Q),s8.subVectors(J,Q),K.cross(s8);let W=K.lengthSq();if(W>0)return K.multiplyScalar(1/Math.sqrt(W));return K.set(0,0,0)}static getBarycoord(J,Q,Z,K,W){s8.subVectors(K,Q),O9.subVectors(Z,Q),mQ.subVectors(J,Q);let H=s8.dot(s8),Y=s8.dot(O9),$=s8.dot(mQ),X=O9.dot(O9),U=O9.dot(mQ),N=H*X-Y*Y;if(N===0)return W.set(0,0,0),null;let E=1/N,G=(X*$-Y*U)*E,O=(H*U-Y*$)*E;return W.set(1-G-O,O,G)}static containsPoint(J,Q,Z,K){if(this.getBarycoord(J,Q,Z,K,D9)===null)return!1;return D9.x>=0&&D9.y>=0&&D9.x+D9.y<=1}static getInterpolation(J,Q,Z,K,W,H,Y,$){if(this.getBarycoord(J,Q,Z,K,D9)===null){if($.x=0,$.y=0,"z"in $)$.z=0;if("w"in $)$.w=0;return null}return $.setScalar(0),$.addScaledVector(W,D9.x),$.addScaledVector(H,D9.y),$.addScaledVector(Y,D9.z),$}static getInterpolatedAttribute(J,Q,Z,K,W,H){return cQ.setScalar(0),nQ.setScalar(0),sQ.setScalar(0),cQ.fromBufferAttribute(J,Q),nQ.fromBufferAttribute(J,Z),sQ.fromBufferAttribute(J,K),H.setScalar(0),H.addScaledVector(cQ,W.x),H.addScaledVector(nQ,W.y),H.addScaledVector(sQ,W.z),H}static isFrontFacing(J,Q,Z,K){return s8.subVectors(Z,Q),O9.subVectors(J,Q),s8.cross(O9).dot(K)<0}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,K){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,Z,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return s8.subVectors(this.c,this.b),O9.subVectors(this.a,this.b),s8.cross(O9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return h8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return h8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,K,W){return h8.getInterpolation(J,this.a,this.b,this.c,Q,Z,K,W)}containsPoint(J){return h8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return h8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,K=this.b,W=this.c,H,Y;G7.subVectors(K,Z),N7.subVectors(W,Z),lQ.subVectors(J,Z);let $=G7.dot(lQ),X=N7.dot(lQ);if($<=0&&X<=0)return Q.copy(Z);dQ.subVectors(J,K);let U=G7.dot(dQ),N=N7.dot(dQ);if(U>=0&&N<=U)return Q.copy(K);let E=$*N-U*X;if(E<=0&&$>=0&&U<=0&&$-U>0)return H=$/($-U),Q.copy(Z).addScaledVector(G7,H);uQ.subVectors(J,W);let G=G7.dot(uQ),O=N7.dot(uQ);if(O>=0&&G<=O)return Q.copy(W);let R=G*X-$*O;if(R<=0&&X>=0&&O<=0)return Y=X/(X-O),Q.copy(Z).addScaledVector(N7,Y);let I=U*O-G*N;if(I<=0&&N-U>=0&&G-O>=0)return GW.subVectors(W,K),Y=(N-U)/(N-U+(G-O)),Q.copy(K).addScaledVector(GW,Y);let F=1/(I+R+E);return H=R*F,Y=E*F,Q.copy(Z).addScaledVector(G7,H).addScaledVector(N7,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class B8{constructor(J=new b(1/0,1/0,1/0),Q=new b(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(i8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(i8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=i8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let W=Z.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let H=0,Y=W.count;H<Y;H++){if(J.isMesh===!0)J.getVertexPosition(H,i8);else i8.fromBufferAttribute(W,H);i8.applyMatrix4(J.matrixWorld),this.expandByPoint(i8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();V6.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();V6.copy(Z.boundingBox)}V6.applyMatrix4(J.matrixWorld),this.union(V6)}}let K=J.children;for(let W=0,H=K.length;W<H;W++)this.expandByObject(K[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,i8),i8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(m7),B6.subVectors(this.max,m7),E7.subVectors(J.a,m7),q7.subVectors(J.b,m7),F7.subVectors(J.c,m7),T9.subVectors(q7,E7),w9.subVectors(F7,q7),p9.subVectors(E7,F7);let Q=[0,-T9.z,T9.y,0,-w9.z,w9.y,0,-p9.z,p9.y,T9.z,0,-T9.x,w9.z,0,-w9.x,p9.z,0,-p9.x,-T9.y,T9.x,0,-w9.y,w9.x,0,-p9.y,p9.x,0];if(!iQ(Q,E7,q7,F7,B6))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!iQ(Q,E7,q7,F7,B6))return!1;return I6.crossVectors(T9,w9),Q=[I6.x,I6.y,I6.z],iQ(Q,E7,q7,F7,B6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,i8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(i8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return R9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),R9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),R9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),R9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),R9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),R9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),R9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),R9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(R9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var R9=[new b,new b,new b,new b,new b,new b,new b,new b],i8=new b,V6=new B8,E7=new b,q7=new b,F7=new b,T9=new b,w9=new b,p9=new b,m7=new b,B6=new b,I6=new b,m9=new b;function iQ(J,Q,Z,K,W){for(let H=0,Y=J.length-3;H<=Y;H+=3){m9.fromArray(J,H);let $=W.x*Math.abs(m9.x)+W.y*Math.abs(m9.y)+W.z*Math.abs(m9.z),X=Q.dot(m9),U=Z.dot(m9),N=K.dot(m9);if(Math.max(-Math.max(X,U,N),Math.min(X,U,N))>$)return!1}return!0}var L9=A$();function A$(){let J=new ArrayBuffer(4),Q=new Float32Array(J),Z=new Uint32Array(J),K=new Uint32Array(512),W=new Uint32Array(512);for(let X=0;X<256;++X){let U=X-127;if(U<-27)K[X]=0,K[X|256]=32768,W[X]=24,W[X|256]=24;else if(U<-14)K[X]=1024>>-U-14,K[X|256]=1024>>-U-14|32768,W[X]=-U-1,W[X|256]=-U-1;else if(U<=15)K[X]=U+15<<10,K[X|256]=U+15<<10|32768,W[X]=13,W[X|256]=13;else if(U<128)K[X]=31744,K[X|256]=64512,W[X]=24,W[X|256]=24;else K[X]=31744,K[X|256]=64512,W[X]=13,W[X|256]=13}let H=new Uint32Array(2048),Y=new Uint32Array(64),$=new Uint32Array(64);for(let X=1;X<1024;++X){let U=X<<13,N=0;while((U&8388608)===0)U<<=1,N-=8388608;U&=-8388609,N+=947912704,H[X]=U|N}for(let X=1024;X<2048;++X)H[X]=939524096+(X-1024<<13);for(let X=1;X<31;++X)Y[X]=X<<23;Y[31]=1199570944,Y[32]=2147483648;for(let X=33;X<63;++X)Y[X]=2147483648+(X-32<<23);Y[63]=3347054592;for(let X=1;X<64;++X)if(X!==32)$[X]=1024;return{floatView:Q,uint32View:Z,baseTable:K,shiftTable:W,mantissaTable:H,exponentTable:Y,offsetTable:$}}function A8(J){if(Math.abs(J)>65504)m0("DataUtils.toHalfFloat(): Value out of range.");J=ZJ(J,-65504,65504),L9.floatView[0]=J;let Q=L9.uint32View[0],Z=Q>>23&511;return L9.baseTable[Z]+((Q&8388607)>>L9.shiftTable[Z])}function c7(J){let Q=J>>10;return L9.uint32View[0]=L9.mantissaTable[L9.offsetTable[Q]+(J&1023)]+L9.exponentTable[Q],L9.floatView[0]}class KQ{static toHalfFloat(J){return A8(J)}static fromHalfFloat(J){return c7(J)}}var nJ=new b,_6=new l0,z$=0;class iJ extends I9{constructor(J,Q,Z=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z$++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?QQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let K=0,W=this.itemSize;K<W;K++)this.array[J+K]=Q.array[Z+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyMatrix3(J),this.setXY(Q,_6.x,_6.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)nJ.fromBufferAttribute(this,Q),nJ.applyMatrix3(J),this.setXYZ(Q,nJ.x,nJ.y,nJ.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)nJ.fromBufferAttribute(this,Q),nJ.applyMatrix4(J),this.setXYZ(Q,nJ.x,nJ.y,nJ.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)nJ.fromBufferAttribute(this,Q),nJ.applyNormalMatrix(J),this.setXYZ(Q,nJ.x,nJ.y,nJ.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)nJ.fromBufferAttribute(this,Q),nJ.transformDirection(J),this.setXYZ(Q,nJ.x,nJ.y,nJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this}setXYZW(J,Q,Z,K,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):V7(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):M8(J,this.array)}}class WQ extends iJ{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class HQ extends iJ{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class YQ extends iJ{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z);this.isFloat16BufferAttribute=!0}getX(J){let Q=c7(this.array[J*this.itemSize]);if(this.normalized)Q=V7(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=M8(Q,this.array);return this.array[J*this.itemSize]=A8(Q),this}getY(J){let Q=c7(this.array[J*this.itemSize+1]);if(this.normalized)Q=V7(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=M8(Q,this.array);return this.array[J*this.itemSize+1]=A8(Q),this}getZ(J){let Q=c7(this.array[J*this.itemSize+2]);if(this.normalized)Q=V7(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=M8(Q,this.array);return this.array[J*this.itemSize+2]=A8(Q),this}getW(J){let Q=c7(this.array[J*this.itemSize+3]);if(this.normalized)Q=V7(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=M8(Q,this.array);return this.array[J*this.itemSize+3]=A8(Q),this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=M8(Q,this.array),Z=M8(Z,this.array);return this.array[J+0]=A8(Q),this.array[J+1]=A8(Z),this}setXYZ(J,Q,Z,K){if(J*=this.itemSize,this.normalized)Q=M8(Q,this.array),Z=M8(Z,this.array),K=M8(K,this.array);return this.array[J+0]=A8(Q),this.array[J+1]=A8(Z),this.array[J+2]=A8(K),this}setXYZW(J,Q,Z,K,W){if(J*=this.itemSize,this.normalized)Q=M8(Q,this.array),Z=M8(Z,this.array),K=M8(K,this.array),W=M8(W,this.array);return this.array[J+0]=A8(Q),this.array[J+1]=A8(Z),this.array[J+2]=A8(K),this.array[J+3]=A8(W),this}}class mJ extends iJ{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var P$=new B8,l7=new b,oQ=new b;class f9{constructor(J=new b,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else P$.setFromPoints(J).getCenter(Z);let K=0;for(let W=0,H=J.length;W<H;W++)K=Math.max(K,Z.distanceToSquared(J[W]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;l7.subVectors(J,this.center);let Q=l7.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),K=(Z-this.radius)*0.5;this.center.addScaledVector(l7,K/Z),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else oQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(l7.copy(J.center).add(oQ)),this.expandByPoint(l7.copy(J.center).sub(oQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var k$=0,f8=new JJ,aQ=new L8,O7=new b,T8=new B8,d7=new B8,Z8=new b;class Y8 extends I9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k$++}),this.uuid=i9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((N$(J))?HQ:WQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let W=new n0().getNormalMatrix(J);Z.applyNormalMatrix(W),Z.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return f8.makeRotationFromQuaternion(J),this.applyMatrix4(f8),this}rotateX(J){return f8.makeRotationX(J),this.applyMatrix4(f8),this}rotateY(J){return f8.makeRotationY(J),this.applyMatrix4(f8),this}rotateZ(J){return f8.makeRotationZ(J),this.applyMatrix4(f8),this}translate(J,Q,Z){return f8.makeTranslation(J,Q,Z),this.applyMatrix4(f8),this}scale(J,Q,Z){return f8.makeScale(J,Q,Z),this.applyMatrix4(f8),this}lookAt(J){return aQ.lookAt(J),aQ.updateMatrix(),this.applyMatrix4(aQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(O7).negate(),this.translate(O7.x,O7.y,O7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let K=0,W=J.length;K<W;K++){let H=J[K];Z.push(H.x,H.y,H.z||0)}this.setAttribute("position",new mJ(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let K=0;K<Z;K++){let W=J[K];Q.setXYZ(K,W.x,W.y,W.z||0)}if(J.length>Q.count)m0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new B8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){u0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new b(-1/0,-1/0,-1/0),new b(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let W=Q[Z];if(T8.setFromBufferAttribute(W),this.morphTargetsRelative)Z8.addVectors(this.boundingBox.min,T8.min),this.boundingBox.expandByPoint(Z8),Z8.addVectors(this.boundingBox.max,T8.max),this.boundingBox.expandByPoint(Z8);else this.boundingBox.expandByPoint(T8.min),this.boundingBox.expandByPoint(T8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))u0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new f9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){u0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new b,1/0);return}if(J){let Z=this.boundingSphere.center;if(T8.setFromBufferAttribute(J),Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W];if(d7.setFromBufferAttribute(Y),this.morphTargetsRelative)Z8.addVectors(T8.min,d7.min),T8.expandByPoint(Z8),Z8.addVectors(T8.max,d7.max),T8.expandByPoint(Z8);else T8.expandByPoint(d7.min),T8.expandByPoint(d7.max)}T8.getCenter(Z);let K=0;for(let W=0,H=J.count;W<H;W++)Z8.fromBufferAttribute(J,W),K=Math.max(K,Z.distanceToSquared(Z8));if(Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W],$=this.morphTargetsRelative;for(let X=0,U=Y.count;X<U;X++){if(Z8.fromBufferAttribute(Y,X),$)O7.fromBufferAttribute(J,X),Z8.add(O7);K=Math.max(K,Z.distanceToSquared(Z8))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))u0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){u0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:K,uv:W}=Q,H=this.getAttribute("tangent");if(H===void 0||H.count!==Z.count)H=new iJ(new Float32Array(4*Z.count),4),this.setAttribute("tangent",H);let Y=[],$=[],X=new Uint8Array(Z.count);for(let M=0;M<Z.count;M++)Y[M]=new b,$[M]=new b;let U=new b,N=new b,E=new b,G=new l0,O=new l0,R=new l0,I=new b,F=new b;function q(M,w,y){X[M]=X[w]=X[y]=1,U.fromBufferAttribute(Z,M),N.fromBufferAttribute(Z,w),E.fromBufferAttribute(Z,y),G.fromBufferAttribute(W,M),O.fromBufferAttribute(W,w),R.fromBufferAttribute(W,y),N.sub(U),E.sub(U),O.sub(G),R.sub(G);let C=1/(O.x*R.y-R.x*O.y);if(!isFinite(C))return;I.copy(N).multiplyScalar(R.y).addScaledVector(E,-O.y).multiplyScalar(C),F.copy(E).multiplyScalar(O.x).addScaledVector(N,-R.x).multiplyScalar(C),Y[M].add(I),Y[w].add(I),Y[y].add(I),$[M].add(F),$[w].add(F),$[y].add(F)}let L=this.groups;if(L.length===0)L=[{start:0,count:J.count}];for(let M=0,w=L.length;M<w;++M){let y=L[M],C=y.start,v=y.count;for(let l=C,T=C+v;l<T;l+=3)q(J.getX(l+0),J.getX(l+1),J.getX(l+2))}let A=new b,_=new b,P=new b,z=new b;function D(M){P.fromBufferAttribute(K,M),z.copy(P);let w=Y[M];A.copy(w),A.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(z,w);let C=_.dot($[M])<0?-1:1;H.setXYZW(M,A.x,A.y,A.z,C)}for(let M=0,w=Z.count;M<w;++M)if(X[M])D(M);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==Q.count)Z=new iJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let E=0,G=Z.count;E<G;E++)Z.setXYZ(E,0,0,0);let K=new b,W=new b,H=new b,Y=new b,$=new b,X=new b,U=new b,N=new b;if(J)for(let E=0,G=J.count;E<G;E+=3){let O=J.getX(E+0),R=J.getX(E+1),I=J.getX(E+2);K.fromBufferAttribute(Q,O),W.fromBufferAttribute(Q,R),H.fromBufferAttribute(Q,I),U.subVectors(H,W),N.subVectors(K,W),U.cross(N),Y.fromBufferAttribute(Z,O),$.fromBufferAttribute(Z,R),X.fromBufferAttribute(Z,I),Y.add(U),$.add(U),X.add(U),Z.setXYZ(O,Y.x,Y.y,Y.z),Z.setXYZ(R,$.x,$.y,$.z),Z.setXYZ(I,X.x,X.y,X.z)}else for(let E=0,G=Q.count;E<G;E+=3)K.fromBufferAttribute(Q,E+0),W.fromBufferAttribute(Q,E+1),H.fromBufferAttribute(Q,E+2),U.subVectors(H,W),N.subVectors(K,W),U.cross(N),Z.setXYZ(E+0,U.x,U.y,U.z),Z.setXYZ(E+1,U.x,U.y,U.z),Z.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)Z8.fromBufferAttribute(J,Q),Z8.normalize(),J.setXYZ(Q,Z8.x,Z8.y,Z8.z)}toNonIndexed(){function J(Y,$){let{array:X,itemSize:U,normalized:N}=Y,E=new X.constructor($.length*U),G=0,O=0;for(let R=0,I=$.length;R<I;R++){if(Y.isInterleavedBufferAttribute)G=$[R]*Y.data.stride+Y.offset;else G=$[R]*U;for(let F=0;F<U;F++)E[O++]=X[G++]}return new iJ(E,U,N)}if(this.index===null)return m0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new Y8,Z=this.index.array,K=this.attributes;for(let Y in K){let $=K[Y],X=J($,Z);Q.setAttribute(Y,X)}let W=this.morphAttributes;for(let Y in W){let $=[],X=W[Y];for(let U=0,N=X.length;U<N;U++){let E=X[U],G=J(E,Z);$.push(G)}Q.morphAttributes[Y]=$}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let Y=0,$=H.length;Y<$;Y++){let X=H[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let $=this.parameters;for(let X in $)if($[X]!==void 0)J[X]=$[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let $ in Z){let X=Z[$];J.data.attributes[$]=X.toJSON(J.data)}let K={},W=!1;for(let $ in this.morphAttributes){let X=this.morphAttributes[$],U=[];for(let N=0,E=X.length;N<E;N++){let G=X[N];U.push(G.toJSON(J.data))}if(U.length>0)K[$]=U,W=!0}if(W)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let K=J.attributes;for(let X in K){let U=K[X];this.setAttribute(X,U.clone(Q))}let W=J.morphAttributes;for(let X in W){let U=[],N=W[X];for(let E=0,G=N.length;E<G;E++)U.push(N[E].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let X=0,U=H.length;X<U;X++){let N=H[X];this.addGroup(N.start,N.count,N.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let $=J.boundingSphere;if($!==null)this.boundingSphere=$.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $Q{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=i9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,Z){J*=this.stride,Z*=Q.stride;for(let K=0,W=this.stride;K<W;K++)this.array[J+K]=Q.array[Z+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=NW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor(Z,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=NW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Z={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return Z.usage=this.usage,Z}}function NW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=i9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var R8=new b;class Q6{constructor(J,Q,Z,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=Z,this.normalized=K,this._normalizationScale=J!==void 0?QQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,Z=this.data.count;Q<Z;Q++)R8.fromBufferAttribute(this,Q),R8.applyMatrix4(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)R8.fromBufferAttribute(this,Q),R8.applyNormalMatrix(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)R8.fromBufferAttribute(this,Q),R8.transformDirection(J),this.setXYZ(Q,R8.x,R8.y,R8.z);return this}getComponent(J,Q){let Z=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.data.array[J*this.data.stride+this.offset+Q]=Z,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this}setXYZ(J,Q,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=K,this}setXYZW(J,Q,Z,K,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=K,this.data.array[J+3]=W,this}clone(J){if(J===void 0){s7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let K=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[K+W])}return new iJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new Q6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){s7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let K=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[K+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):V7(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):M8(J,this.data.array)}}var rQ=new b,C$=new b,T$=new n0;class b8{constructor(J=new b(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,K){return this.normal.set(J,Q,Z),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let K=rQ.subVectors(Z,Q).cross(C$.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,Z=!0){let K=J.delta(rQ),W=this.normal.dot(K);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let H=-(J.start.dot(this.normal)+this.constant)/W;if(Z===!0&&(H<0||H>1))return null;return Q.copy(J.start).addScaledVector(K,H)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||T$.getNormalMatrix(J),K=this.coplanarPoint(rQ).applyMatrix4(J),W=this.normal.applyMatrix3(Z).normalize();return this.constant=-K.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var w$=0;class o9 extends I9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:w$++}),this.uuid=i9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new XJ(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){m0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){m0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set(Z);else if(K&&K.isVector2&&(Z&&Z.isVector2)||K&&K.isEuler&&(Z&&Z.isEuler)||K&&K.isVector3&&(Z&&Z.isVector3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map((W)=>W.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function K(W){let H=[];for(let Y in W){let $=W[Y];delete $.metadata,H.push($)}return H}if(Q){let W=K(J.textures),H=K(J.images);if(W.length>0)Z.textures=W;if(H.length>0)Z.images=H}return Z}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new XJ().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((Z)=>new b8().fromJSON(Z));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let Z=J.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new l0().fromArray(Z)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new l0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let K=Q.length;Z=Array(K);for(let W=0;W!==K;++W)Z[W]=Q[W].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var M9=new b,tQ=new b,A6=new b,z6=new b;class Z6{constructor(J=new b,Q=new b(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,M9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=M9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return M9.copy(this.origin).addScaledVector(this.direction,Q),M9.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,K){tQ.copy(J).add(Q).multiplyScalar(0.5),A6.copy(Q).sub(J).normalize(),z6.copy(this.origin).sub(tQ);let W=J.distanceTo(Q)*0.5,H=-this.direction.dot(A6),Y=z6.dot(this.direction),$=-z6.dot(A6),X=z6.lengthSq(),U=Math.abs(1-H*H),N,E,G,O;if(U>0)if(N=H*$-Y,E=H*Y-$,O=W*U,N>=0)if(E>=-O)if(E<=O){let R=1/U;N*=R,E*=R,G=N*(N+H*E+2*Y)+E*(H*N+E+2*$)+X}else E=W,N=Math.max(0,-(H*E+Y)),G=-N*N+E*(E+2*$)+X;else E=-W,N=Math.max(0,-(H*E+Y)),G=-N*N+E*(E+2*$)+X;else if(E<=-O)N=Math.max(0,-(-H*W+Y)),E=N>0?-W:Math.min(Math.max(-W,-$),W),G=-N*N+E*(E+2*$)+X;else if(E<=O)N=0,E=Math.min(Math.max(-W,-$),W),G=E*(E+2*$)+X;else N=Math.max(0,-(H*W+Y)),E=N>0?W:Math.min(Math.max(-W,-$),W),G=-N*N+E*(E+2*$)+X;else E=H>0?-W:W,N=Math.max(0,-(H*E+Y)),G=-N*N+E*(E+2*$)+X;if(Z)Z.copy(this.origin).addScaledVector(this.direction,N);if(K)K.copy(tQ).addScaledVector(A6,E);return G}intersectSphere(J,Q){if(J.radius<0)return null;M9.subVectors(J.center,this.origin);let Z=M9.dot(this.direction),K=M9.dot(M9)-Z*Z,W=J.radius*J.radius;if(K>W)return null;let H=Math.sqrt(W-K),Y=Z-H,$=Z+H;if($<0)return null;if(Y<0)return this.at($,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,K,W,H,Y,$,X=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,E=this.origin;if(X>=0)Z=(J.min.x-E.x)*X,K=(J.max.x-E.x)*X;else Z=(J.max.x-E.x)*X,K=(J.min.x-E.x)*X;if(U>=0)W=(J.min.y-E.y)*U,H=(J.max.y-E.y)*U;else W=(J.max.y-E.y)*U,H=(J.min.y-E.y)*U;if(Z>H||W>K)return null;if(W>Z||isNaN(Z))Z=W;if(H<K||isNaN(K))K=H;if(N>=0)Y=(J.min.z-E.z)*N,$=(J.max.z-E.z)*N;else Y=(J.max.z-E.z)*N,$=(J.min.z-E.z)*N;if(Z>$||Y>K)return null;if(Y>Z||Z!==Z)Z=Y;if($<K||K!==K)K=$;if(K<0)return null;return this.at(Z>=0?Z:K,Q)}intersectsBox(J){return this.intersectBox(J,M9)!==null}intersectTriangle(J,Q,Z,K,W){let H=this.origin,Y=this.direction,$=Y.x,X=Y.y,U=Y.z,N=J.x-H.x,E=J.y-H.y,G=J.z-H.z,O=Q.x-H.x,R=Q.y-H.y,I=Q.z-H.z,F=Z.x-H.x,q=Z.y-H.y,L=Z.z-H.z,A=Math.abs($),_=Math.abs(X),P=Math.abs(U),z,D,M,w,y,C,v,l,T,c,a,p;if(A>=_&&A>=P)if(M=$,C=N,T=O,p=F,$>=0)z=X,D=U,w=E,y=G,v=R,l=I,c=q,a=L;else z=U,D=X,w=G,y=E,v=I,l=R,c=L,a=q;else if(_>=P)if(M=X,C=E,T=R,p=q,X>=0)z=U,D=$,w=G,y=N,v=I,l=O,c=L,a=F;else z=$,D=U,w=N,y=G,v=O,l=I,c=F,a=L;else if(M=U,C=G,T=I,p=L,U>=0)z=$,D=X,w=N,y=E,v=O,l=R,c=F,a=q;else z=X,D=$,w=E,y=N,v=R,l=O,c=q,a=F;if(M===0)return null;let $0=z/M,n=D/M,Q0=1/M,G0=w-$0*C,A0=y-n*C,h=v-$0*T,o=l-n*T,Z0=c-$0*p,W0=a-n*p,X0=Z0*o-W0*h,i=G0*W0-A0*Z0,Y0=h*A0-o*G0;if(K){if(X0<0||i<0||Y0<0)return null}else if((X0<0||i<0||Y0<0)&&(X0>0||i>0||Y0>0))return null;let V0=X0+i+Y0;if(V0===0)return null;let N0=Q0*(X0*C+i*T+Y0*p);if(V0>0?N0<0:N0>0)return null;return this.at(N0/V0,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class t8 extends o9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new XJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new V8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var EW=new JJ,l9=new Z6,P6=new f9,qW=new b,k6=new b,C6=new b,T6=new b,eQ=new b,w6=new b,FW=new b,S6=new b;class jJ extends L8{constructor(J=new Y8,Q=new t8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,H=K.length;W<H;W++){let Y=K[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}getVertexPosition(J,Q){let Z=this.geometry,K=Z.attributes.position,W=Z.morphAttributes.position,H=Z.morphTargetsRelative;Q.fromBufferAttribute(K,J);let Y=this.morphTargetInfluences;if(W&&Y){w6.set(0,0,0);for(let $=0,X=W.length;$<X;$++){let U=Y[$],N=W[$];if(U===0)continue;if(eQ.fromBufferAttribute(N,J),H)w6.addScaledVector(eQ,U);else w6.addScaledVector(eQ.sub(Q),U)}Q.add(w6)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.material,W=this.matrixWorld;if(K===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(P6.copy(Z.boundingSphere),P6.applyMatrix4(W),l9.copy(J.ray).recast(J.near),P6.containsPoint(l9.origin)===!1){if(l9.intersectSphere(P6,qW)===null)return;if(l9.origin.distanceToSquared(qW)>(J.far-J.near)**2)return}if(EW.copy(W).invert(),l9.copy(J.ray).applyMatrix4(EW),Z.boundingBox!==null){if(l9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,l9)}_computeIntersections(J,Q,Z){let K,W=this.geometry,H=this.material,Y=W.index,$=W.attributes.position,X=W.attributes.uv,U=W.attributes.uv1,N=W.attributes.normal,E=W.groups,G=W.drawRange;if(Y!==null)if(Array.isArray(H))for(let O=0,R=E.length;O<R;O++){let I=E[O],F=H[I.materialIndex],q=Math.max(I.start,G.start),L=Math.min(Y.count,Math.min(I.start+I.count,G.start+G.count));for(let A=q,_=L;A<_;A+=3){let P=Y.getX(A),z=Y.getX(A+1),D=Y.getX(A+2);if(K=j6(this,F,J,Z,X,U,N,P,z,D),K)K.faceIndex=Math.floor(A/3),K.face.materialIndex=I.materialIndex,Q.push(K)}}else{let O=Math.max(0,G.start),R=Math.min(Y.count,G.start+G.count);for(let I=O,F=R;I<F;I+=3){let q=Y.getX(I),L=Y.getX(I+1),A=Y.getX(I+2);if(K=j6(this,H,J,Z,X,U,N,q,L,A),K)K.faceIndex=Math.floor(I/3),Q.push(K)}}else if($!==void 0)if(Array.isArray(H))for(let O=0,R=E.length;O<R;O++){let I=E[O],F=H[I.materialIndex],q=Math.max(I.start,G.start),L=Math.min($.count,Math.min(I.start+I.count,G.start+G.count));for(let A=q,_=L;A<_;A+=3){let P=A,z=A+1,D=A+2;if(K=j6(this,F,J,Z,X,U,N,P,z,D),K)K.faceIndex=Math.floor(A/3),K.face.materialIndex=I.materialIndex,Q.push(K)}}else{let O=Math.max(0,G.start),R=Math.min($.count,G.start+G.count);for(let I=O,F=R;I<F;I+=3){let q=I,L=I+1,A=I+2;if(K=j6(this,H,J,Z,X,U,N,q,L,A),K)K.faceIndex=Math.floor(I/3),Q.push(K)}}}}function S$(J,Q,Z,K,W,H,Y,$){let X;if(Q.side===1)X=K.intersectTriangle(Y,H,W,!0,$);else X=K.intersectTriangle(W,H,Y,Q.side===0,$);if(X===null)return null;S6.copy($),S6.applyMatrix4(J.matrixWorld);let U=Z.ray.origin.distanceTo(S6);if(U<Z.near||U>Z.far)return null;return{distance:U,point:S6.clone(),object:J}}function j6(J,Q,Z,K,W,H,Y,$,X,U){J.getVertexPosition($,k6),J.getVertexPosition(X,C6),J.getVertexPosition(U,T6);let N=S$(J,Q,Z,K,k6,C6,T6,FW);if(N){let E=new b;if(h8.getBarycoord(FW,k6,C6,T6,E),W)N.uv=h8.getInterpolatedAttribute(W,$,X,U,E,new l0);if(H)N.uv1=h8.getInterpolatedAttribute(H,$,X,U,E,new l0);if(Y){if(N.normal=h8.getInterpolatedAttribute(Y,$,X,U,E,new b),N.normal.dot(K.direction)>0)N.normal.multiplyScalar(-1)}let G={a:$,b:X,c:U,normal:new b,materialIndex:0};h8.getNormal(k6,C6,T6,G.normal),N.face=G,N.barycoord=E}return N}class a9 extends sJ{constructor(J=null,Q=1,Z=1,K,W,H,Y,$,X=1003,U=1003,N,E){super(null,H,Y,$,X,U,K,W,N,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var d9=new f9,j$=new l0(0.5,0.5),v6=new b;class x8{constructor(J=new b8,Q=new b8,Z=new b8,K=new b8,W=new b8,H=new b8){this.planes=[J,Q,Z,K,W,H]}set(J,Q,Z,K,W,H){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy(Z),Y[3].copy(K),Y[4].copy(W),Y[5].copy(H),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let K=this.planes,W=J.elements,H=W[0],Y=W[1],$=W[2],X=W[3],U=W[4],N=W[5],E=W[6],G=W[7],O=W[8],R=W[9],I=W[10],F=W[11],q=W[12],L=W[13],A=W[14],_=W[15];if(K[0].setComponents(X-H,G-U,F-O,_-q).normalize(),K[1].setComponents(X+H,G+U,F+O,_+q).normalize(),K[2].setComponents(X+Y,G+N,F+R,_+L).normalize(),K[3].setComponents(X-Y,G-N,F-R,_-L).normalize(),Z)K[4].setComponents($,E,I,A).normalize(),K[5].setComponents(X-$,G-E,F-I,_-A).normalize();else if(K[4].setComponents(X-$,G-E,F-I,_-A).normalize(),Q===2000)K[5].setComponents(X+$,G+E,F+I,_+A).normalize();else if(Q===2001)K[5].setComponents($,E,I,A).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();d9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();d9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(d9)}intersectsSprite(J){d9.center.set(0,0,0);let Q=j$.distanceTo(J.center);return d9.radius=0.7071067811865476+Q,d9.applyMatrix4(J.matrixWorld),this.intersectsSphere(d9)}intersectsSphere(J){let Q=this.planes,Z=J.center,K=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(Z)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let K=Q[Z];if(v6.x=K.normal.x>0?J.max.x:J.min.x,v6.y=K.normal.y>0?J.max.y:J.min.y,v6.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(v6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var OW=new JJ;class XQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,Z=this._frustums;for(let K=0;K<Q.length;K++){let W=Q[K];if(OW.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z[K]===void 0)Z[K]=new x8;Z[K].setFromProjectionMatrix(OW,W.coordinateSystem,W.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,Z=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new x8;Q[K].copy(Z[K])}return this._count=J._count,this}clone(){return new XQ().copy(this)}}class $K extends o9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new XJ(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var m6=new b,l6=new b,DW=new JJ,u7=new Z6,y6=new f9,JZ=new b,RW=new b;class XK extends L8{constructor(J=new Y8,Q=new $K){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[0];for(let K=1,W=Q.count;K<W;K++)m6.fromBufferAttribute(Q,K-1),l6.fromBufferAttribute(Q,K),Z[K]=Z[K-1],Z[K]+=m6.distanceTo(l6);J.setAttribute("lineDistance",new mJ(Z,1))}else m0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.matrixWorld,W=J.params.Line.threshold,H=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(y6.copy(Z.boundingSphere),y6.applyMatrix4(K),y6.radius+=W,J.ray.intersectsSphere(y6)===!1)return;DW.copy(K).invert(),u7.copy(J.ray).applyMatrix4(DW);let Y=W/((this.scale.x+this.scale.y+this.scale.z)/3),$=Y*Y,X=this.isLineSegments?2:1,U=Z.index,E=Z.attributes.position;if(U!==null){let G=Math.max(0,H.start),O=Math.min(U.count,H.start+H.count);for(let R=G,I=O-1;R<I;R+=X){let F=U.getX(R),q=U.getX(R+1),L=f6(this,J,u7,$,F,q,R);if(L)Q.push(L)}if(this.isLineLoop){let R=U.getX(O-1),I=U.getX(G),F=f6(this,J,u7,$,R,I,O-1);if(F)Q.push(F)}}else{let G=Math.max(0,H.start),O=Math.min(E.count,H.start+H.count);for(let R=G,I=O-1;R<I;R+=X){let F=f6(this,J,u7,$,R,R+1,R);if(F)Q.push(F)}if(this.isLineLoop){let R=f6(this,J,u7,$,O-1,G,O-1);if(R)Q.push(R)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,H=K.length;W<H;W++){let Y=K[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}}function f6(J,Q,Z,K,W,H,Y){let $=J.geometry.attributes.position;if(m6.fromBufferAttribute($,W),l6.fromBufferAttribute($,H),Z.distanceSqToSegment(m6,l6,JZ,RW)>K)return;JZ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(JZ);if(U<Q.near||U>Q.far)return;return{distance:U,point:RW.clone().applyMatrix4(J.matrixWorld),index:Y,face:null,faceIndex:null,barycoord:null,object:J}}var MW=new b,LW=new b;class UQ extends XK{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[];for(let K=0,W=Q.count;K<W;K+=2)MW.fromBufferAttribute(Q,K),LW.fromBufferAttribute(Q,K+1),Z[K]=K===0?0:Z[K-1],Z[K+1]=Z[K]+MW.distanceTo(LW);J.setAttribute("lineDistance",new mJ(Z,1))}else m0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class GQ extends sJ{constructor(J=[],Q=301,Z,K,W,H,Y,$,X,U){super(J,Q,Z,K,W,H,Y,$,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class NQ extends sJ{constructor(J,Q,Z,K,W,H,Y,$,X){super(J,Q,Z,K,W,H,Y,$,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class p8 extends sJ{constructor(J,Q,Z=1014,K,W,H,Y=1003,$=1003,X,U=1026,N=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:N};super(E,K,W,H,Y,$,U,Z,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new t7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class EQ extends p8{constructor(J,Q=1014,Z=301,K,W,H=1003,Y=1003,$,X=1026){let U={width:J,height:J,depth:1},N=[U,U,U,U,U,U];super(J,J,Q,Z,K,W,H,Y,$,X);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class qQ extends sJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class j8 extends Y8{constructor(J=1,Q=1,Z=1,K=1,W=1,H=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:K,heightSegments:W,depthSegments:H};let Y=this;K=Math.floor(K),W=Math.floor(W),H=Math.floor(H);let $=[],X=[],U=[],N=[],E=0,G=0;O("z","y","x",-1,-1,Z,Q,J,H,W,0),O("z","y","x",1,-1,Z,Q,-J,H,W,1),O("x","z","y",1,1,J,Z,Q,K,H,2),O("x","z","y",1,-1,J,Z,-Q,K,H,3),O("x","y","z",1,-1,J,Q,Z,K,W,4),O("x","y","z",-1,-1,J,Q,-Z,K,W,5),this.setIndex($),this.setAttribute("position",new mJ(X,3)),this.setAttribute("normal",new mJ(U,3)),this.setAttribute("uv",new mJ(N,2));function O(R,I,F,q,L,A,_,P,z,D,M){let w=A/z,y=_/D,C=A/2,v=_/2,l=P/2,T=z+1,c=D+1,a=0,p=0,$0=new b;for(let n=0;n<c;n++){let Q0=n*y-v;for(let G0=0;G0<T;G0++){let A0=G0*w-C;$0[R]=A0*q,$0[I]=Q0*L,$0[F]=l,X.push($0.x,$0.y,$0.z),$0[R]=0,$0[I]=0,$0[F]=P>0?1:-1,U.push($0.x,$0.y,$0.z),N.push(G0/z),N.push(1-n/D),a+=1}}for(let n=0;n<D;n++)for(let Q0=0;Q0<z;Q0++){let G0=E+Q0+T*n,A0=E+Q0+T*(n+1),h=E+(Q0+1)+T*(n+1),o=E+(Q0+1)+T*n;$.push(G0,A0,o),$.push(A0,h,o),p+=6}Y.addGroup(G,p,M),G+=p,E+=a}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new j8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class K6 extends Y8{constructor(J=1,Q=1,Z=1,K=32,W=1,H=!1,Y=0,$=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:K,heightSegments:W,openEnded:H,thetaStart:Y,thetaLength:$};let X=this;K=Math.floor(K),W=Math.floor(W);let U=[],N=[],E=[],G=[],O=0,R=[],I=Z/2,F=0;if(q(),H===!1){if(J>0)L(!0);if(Q>0)L(!1)}this.setIndex(U),this.setAttribute("position",new mJ(N,3)),this.setAttribute("normal",new mJ(E,3)),this.setAttribute("uv",new mJ(G,2));function q(){let A=new b,_=new b,P=0,z=(Q-J)/Z;for(let D=0;D<=W;D++){let M=[],w=D/W,y=w*(Q-J)+J;for(let C=0;C<=K;C++){let v=C/K,l=v*$+Y,T=Math.sin(l),c=Math.cos(l);_.x=y*T,_.y=-w*Z+I,_.z=y*c,N.push(_.x,_.y,_.z),A.set(T,z,c).normalize(),E.push(A.x,A.y,A.z),G.push(v,1-w),M.push(O++)}R.push(M)}for(let D=0;D<K;D++)for(let M=0;M<W;M++){let w=R[M][D],y=R[M+1][D],C=R[M+1][D+1],v=R[M][D+1];if(J>0||M!==0)U.push(w,y,v),P+=3;if(Q>0||M!==W-1)U.push(y,C,v),P+=3}X.addGroup(F,P,0),F+=P}function L(A){let _=O,P=new l0,z=new b,D=0,M=A===!0?J:Q,w=A===!0?1:-1;for(let C=1;C<=K;C++)N.push(0,I*w,0),E.push(0,w,0),G.push(0.5,0.5),O++;let y=O;for(let C=0;C<=K;C++){let l=C/K*$+Y,T=Math.cos(l),c=Math.sin(l);z.x=M*c,z.y=I*w,z.z=M*T,N.push(z.x,z.y,z.z),E.push(0,w,0),P.x=T*0.5+0.5,P.y=c*0.5*w+0.5,G.push(P.x,P.y),O++}for(let C=0;C<K;C++){let v=_+C,l=y+C;if(A===!0)U.push(l,l+1,v);else U.push(l+1,l,v);D+=3}X.addGroup(F,D,A===!0?1:2),F+=D}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new K6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class W6 extends Y8{constructor(J=[new l0(0,-0.5),new l0(0.5,0),new l0(0,0.5)],Q=12,Z=0,K=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:Z,phiLength:K},Q=Math.floor(Q),K=ZJ(K,0,Math.PI*2);let W=[],H=[],Y=[],$=[],X=[],U=1/Q,N=new b,E=new l0,G=new b,O=new b,R=new b,I=0,F=0;for(let q=0;q<=J.length-1;q++)switch(q){case 0:I=J[q+1].x-J[q].x,F=J[q+1].y-J[q].y,G.x=F*1,G.y=-I,G.z=F*0,R.copy(G),G.normalize(),$.push(G.x,G.y,G.z);break;case J.length-1:R.normalize(),$.push(R.x,R.y,R.z);break;default:I=J[q+1].x-J[q].x,F=J[q+1].y-J[q].y,G.x=F*1,G.y=-I,G.z=F*0,O.copy(G),G.x+=R.x,G.y+=R.y,G.z+=R.z,G.normalize(),$.push(G.x,G.y,G.z),R.copy(O)}for(let q=0;q<=Q;q++){let L=Z+q*U*K,A=Math.sin(L),_=Math.cos(L);for(let P=0;P<=J.length-1;P++){N.x=J[P].x*A,N.y=J[P].y,N.z=J[P].x*_,H.push(N.x,N.y,N.z),E.x=q/Q,E.y=P/(J.length-1),Y.push(E.x,E.y);let z=$[3*P+0]*A,D=$[3*P+1],M=$[3*P+0]*_;X.push(z,D,M)}}for(let q=0;q<Q;q++)for(let L=0;L<J.length-1;L++){let A=L+q*J.length,_=A,P=A+J.length,z=A+J.length+1,D=A+1;W.push(_,P,D),W.push(z,D,P)}this.setIndex(W),this.setAttribute("position",new mJ(H,3)),this.setAttribute("uv",new mJ(Y,2)),this.setAttribute("normal",new mJ(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W6(J.points,J.segments,J.phiStart,J.phiLength)}}class e8 extends Y8{constructor(J=1,Q=1,Z=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:K};let W=J/2,H=Q/2,Y=Math.floor(Z),$=Math.floor(K),X=Y+1,U=$+1,N=J/Y,E=Q/$,G=[],O=[],R=[],I=[];for(let F=0;F<U;F++){let q=F*E-H;for(let L=0;L<X;L++){let A=L*N-W;O.push(A,-q,0),R.push(0,0,1),I.push(L/Y),I.push(1-F/$)}}for(let F=0;F<$;F++)for(let q=0;q<Y;q++){let L=q+X*F,A=q+X*(F+1),_=q+1+X*(F+1),P=q+1+X*F;G.push(L,A,P),G.push(A,_,P)}this.setIndex(G),this.setAttribute("position",new mJ(O,3)),this.setAttribute("normal",new mJ(R,3)),this.setAttribute("uv",new mJ(I,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new e8(J.width,J.height,J.widthSegments,J.heightSegments)}}function r9(J){let Q={};for(let Z in J){Q[Z]={};for(let K in J[Z]){let W=J[Z][K];if(VW(W))if(W.isRenderTargetTexture)m0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][K]=null;else Q[Z][K]=W.clone();else if(Array.isArray(W))if(VW(W[0])){let H=[];for(let Y=0,$=W.length;Y<$;Y++)H[Y]=W[Y].clone();Q[Z][K]=H}else Q[Z][K]=W.slice();else Q[Z][K]=W}}return Q}function O8(J){let Q={};for(let Z=0;Z<J.length;Z++){let K=r9(J[Z]);for(let W in K)Q[W]=K[W]}return Q}function VW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function v$(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function UK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return HJ.workingColorSpace}var kH={clone:r9,merge:O8},y$=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f$=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class lJ extends o9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=y$,this.fragmentShader=f$,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=r9(J.uniforms),this.uniformsGroups=v$(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let H=this.uniforms[K].value;if(H&&H.isTexture)Q.uniforms[K]={type:"t",value:H.toJSON(J).uuid};else if(H&&H.isColor)Q.uniforms[K]={type:"c",value:H.getHex()};else if(H&&H.isVector2)Q.uniforms[K]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)Q.uniforms[K]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)Q.uniforms[K]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)Q.uniforms[K]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)Q.uniforms[K]={type:"m4",value:H.toArray()};else Q.uniforms[K]={value:H}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let K in this.extensions)if(this.extensions[K]===!0)Z[K]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let Z in J.uniforms){let K=J.uniforms[Z];switch(this.uniforms[Z]={},K.type){case"t":this.uniforms[Z].value=Q[K.value]||null;break;case"c":this.uniforms[Z].value=new XJ().setHex(K.value);break;case"v2":this.uniforms[Z].value=new l0().fromArray(K.value);break;case"v3":this.uniforms[Z].value=new b().fromArray(K.value);break;case"v4":this.uniforms[Z].value=new BJ().fromArray(K.value);break;case"m3":this.uniforms[Z].value=new n0().fromArray(K.value);break;case"m4":this.uniforms[Z].value=new JJ().fromArray(K.value);break;default:this.uniforms[Z].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let Z in J.extensions)this.extensions[Z]=J.extensions[Z];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class GK extends lJ{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class NK extends o9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class EK extends o9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function D7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function b6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class t9{constructor(J,Q,Z,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,K=Q[Z],W=Q[Z-1];Z:{J:{let H;Q:{K:if(!(J<K)){for(let Y=Z+2;;){if(K===void 0){if(J<W)break K;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===Y)break;if(W=K,K=Q[++Z],J<K)break J}H=Q.length;break Q}if(!(J>=W)){let Y=Q[1];if(J<Y)Z=2,W=Y;for(let $=Z-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===$)break;if(K=W,W=Q[--Z-1],J>=W)break J}H=Z,Z=0;break Q}break Z}while(Z<H){let Y=Z+H>>>1;if(J<Q[Y])H=Y;else Z=Y+1}if(K=Q[Z],W=Q[Z-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,W,K)}return this.interpolate_(Z,W,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,K=this.valueSize,W=J*K;for(let H=0;H!==K;++H)Q[H]=Z[W+H];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class qK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let K=this.parameterPositions,W=J-2,H=J+1,Y=K[W],$=K[H];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Y=2*Q-Z;break;case 2402:W=K.length-2,Y=Q+K[W]-K[W+1];break;default:W=J,Y=Z}if($===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,$=2*Z-Q;break;case 2402:H=1,$=Z+K[1]-K[0];break;default:H=J-1,$=Q}let X=(Z-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/($-Z),this._offsetPrev=W*U,this._offsetNext=H*U}interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=J*Y,X=$-Y,U=this._offsetPrev,N=this._offsetNext,E=this._weightPrev,G=this._weightNext,O=(Z-Q)/(K-Q),R=O*O,I=R*O,F=-E*I+2*E*R-E*O,q=(1+E)*I+(-1.5-2*E)*R+(-0.5+E)*O+1,L=(-1-G)*I+(1.5+G)*R+0.5*O,A=G*I-G*R;for(let _=0;_!==Y;++_)W[_]=F*H[U+_]+q*H[X+_]+L*H[$+_]+A*H[N+_];return W}}class FK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=J*Y,X=$-Y,U=(Z-Q)/(K-Q),N=1-U;for(let E=0;E!==Y;++E)W[E]=H[X+E]*N+H[$+E]*U;return W}}class OK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class DK extends t9{interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=J*Y,X=$-Y,U=this.inTangents,N=this.outTangents;if(!U||!N){let O=(Z-Q)/(K-Q),R=1-O;for(let I=0;I!==Y;++I)W[I]=H[X+I]*R+H[$+I]*O;return W}let E=Y*2,G=J-1;for(let O=0;O!==Y;++O){let R=H[X+O],I=H[$+O],F=G*E+O*2,q=N[F],L=N[F+1],A=J*E+O*2,_=U[A],P=U[A+1],z=h$(Z,Q,q,_,K);W[O]=CH(z,R,L,P,I)}return W}}function CH(J,Q,Z,K,W){let H=1-J;return H*H*H*Q+3*H*H*J*Z+3*H*J*J*K+J*J*J*W}function b$(J,Q,Z,K,W){let H=1-J;return 3*H*H*(Z-Q)+6*H*J*(K-Z)+3*J*J*(W-K)}function h$(J,Q,Z,K,W){let H=(J-Q)/(W-Q);for(let Y=0;Y<8;Y++){let $=CH(H,Q,Z,K,W)-J;if(Math.abs($)<0.0000000001)break;let X=b$(H,Q,Z,K,W);if(Math.abs(X)<0.0000000001)break;H=Math.max(0,Math.min(1,H-$/X))}return H}class m8{constructor(J,Q,Z,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=D7(Q,this.TimeBufferType),this.values=D7(Z,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:D7(J.times,Array),values:D7(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)Z.interpolation=K;if(b6(J.settings))Z.settings={inTangents:D7(J.settings.inTangents,Array),outTangents:D7(J.settings.outTangents,Array)}}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new OK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new FK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new qK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new DK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return m0("KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]+=J;if(b6(this.settings))BW(this.settings.inTangents,J),BW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]*=J;if(b6(this.settings))IW(this.settings.inTangents,J),IW(this.settings.outTangents,J)}return this}trim(J,Q){let Z=this.times,K=Z.length,W=0,H=K-1;while(W!==K&&Z[W]<J)++W;while(H!==-1&&Z[H]>Q)--H;if(++H,W!==0||H!==K){if(W>=H)H=Math.max(H,1),W=H-1;let Y=this.getValueSize();this.times=Z.slice(W,H),this.values=this.values.slice(W*Y,H*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)u0("KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,K=this.values,W=Z.length;if(W===0)u0("KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let Y=0;Y!==W;Y++){let $=Z[Y];if(typeof $==="number"&&isNaN($)){u0("KeyframeTrack: Time is not a valid number.",this,Y,$),J=!1;break}if(H!==null&&H>$){u0("KeyframeTrack: Out of order keys.",this,Y,$,H),J=!1;break}H=$}if(K!==void 0){if(E$(K))for(let Y=0,$=K.length;Y!==$;++Y){let X=K[Y];if(isNaN(X)){u0("KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),K=this.getInterpolation()===2302,W=J.length-1,H=1;for(let Y=1;Y<W;++Y){let $=!1,X=J[Y],U=J[Y+1];if(X!==U&&(Y!==1||X!==J[0]))if(!K){let N=Y*Z,E=N-Z,G=N+Z;for(let O=0;O!==Z;++O){let R=Q[N+O];if(R!==Q[E+O]||R!==Q[G+O]){$=!0;break}}}else $=!0;if($){if(Y!==H){J[H]=J[Y];let N=Y*Z,E=H*Z;for(let G=0;G!==Z;++G)Q[E+G]=Q[N+G]}++H}}if(W>0){J[H]=J[W];for(let Y=W*Z,$=H*Z,X=0;X!==Z;++X)Q[$+X]=Q[Y+X];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,b6(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function BW(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]+=Q}function IW(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]*=Q}m8.prototype.ValueTypeName="";m8.prototype.TimeBufferType=Float32Array;m8.prototype.ValueBufferType=Float32Array;m8.prototype.DefaultInterpolation=2301;class e9 extends m8{constructor(J,Q,Z){super(J,Q,Z)}}e9.prototype.ValueTypeName="bool";e9.prototype.ValueBufferType=Array;e9.prototype.DefaultInterpolation=2300;e9.prototype.InterpolantFactoryMethodLinear=void 0;e9.prototype.InterpolantFactoryMethodSmooth=void 0;class RK extends m8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}RK.prototype.ValueTypeName="color";class MK extends m8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}MK.prototype.ValueTypeName="number";class LK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=(Z-Q)/(K-Q),X=J*Y;for(let U=X+Y;X!==U;X+=4)r8.slerpFlat(W,0,H,X-Y,H,X,$);return W}}class FQ extends m8{constructor(J,Q,Z,K){super(J,Q,Z,K)}InterpolantFactoryMethodLinear(J){return new LK(this.times,this.values,this.getValueSize(),J)}}FQ.prototype.ValueTypeName="quaternion";FQ.prototype.InterpolantFactoryMethodSmooth=void 0;class J7 extends m8{constructor(J,Q,Z){super(J,Q,Z)}}J7.prototype.ValueTypeName="string";J7.prototype.ValueBufferType=Array;J7.prototype.DefaultInterpolation=2300;J7.prototype.InterpolantFactoryMethodLinear=void 0;J7.prototype.InterpolantFactoryMethodSmooth=void 0;class VK extends m8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}VK.prototype.ValueTypeName="vector";var g6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(_W(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(_W(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function _W(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class BK{constructor(J,Q,Z){let K=this,W=!1,H=0,Y=0,$=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this._abortController=null,this.itemStart=function(U){if(Y++,W===!1){if(K.onStart!==void 0)K.onStart(U,H,Y)}W=!0},this.itemEnd=function(U){if(H++,K.onProgress!==void 0)K.onProgress(U,H,Y);if(H===Y){if(W=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(U){if(K.onError!==void 0)K.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),$)return $(U);return U},this.setURLModifier=function(U){return $=U,this},this.addHandler=function(U,N){return X.push(U,N),this},this.removeHandler=function(U){let N=X.indexOf(U);if(N!==-1)X.splice(N,2);return this},this.getHandler=function(U){for(let N=0,E=X.length;N<E;N+=2){let G=X[N],O=X[N+1];if(G.global)G.lastIndex=0;if(G.test(U))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var TH=new BK;class H6{constructor(J){if(this.manager=J!==void 0?J:TH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(K,W){Z.load(J,K,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}H6.DEFAULT_MATERIAL_NAME="__DEFAULT";var R7=new WeakMap;class IK extends H6{constructor(J){super(J)}load(J,Q,Z,K){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,H=g6.get(`image:${J}`);if(H!==void 0){if(H.complete===!0)W.manager.itemStart(J),setTimeout(function(){if(Q)Q(H);W.manager.itemEnd(J)},0);else{let N=R7.get(H);if(N===void 0)N=[],R7.set(H,N);N.push({onLoad:Q,onError:K})}return H}let Y=I7("img");function $(){if(U(),Q)Q(this);let N=R7.get(this)||[];for(let E=0;E<N.length;E++){let G=N[E];if(G.onLoad)G.onLoad(this)}R7.delete(this),W.manager.itemEnd(J)}function X(N){if(U(),K)K(N);g6.remove(`image:${J}`);let E=R7.get(this)||[];for(let G=0;G<E.length;G++){let O=E[G];if(O.onError)O.onError(N)}R7.delete(this),W.manager.itemError(J),W.manager.itemEnd(J)}function U(){Y.removeEventListener("load",$,!1),Y.removeEventListener("error",X,!1)}if(Y.addEventListener("load",$,!1),Y.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return g6.add(`image:${J}`,Y),W.manager.itemStart(J),Y.fetchPriority=this.priority,Y.src=J,Y}}class OQ extends H6{constructor(J){super(J)}load(J,Q,Z,K){let W=new sJ,H=new IK(this.manager);return H.setPriority(this.priority),H.setCache(this.cache),H.setCrossOrigin(this.crossOrigin),H.setPath(this.path),H.load(J,function(Y){if(W.image=Y,W.needsUpdate=!0,Q!==void 0)Q(W)},Z,K),W}}var h6=new b,x6=new r8,K9=new b;class DQ extends L8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new JJ,this.projectionMatrix=new JJ,this.projectionMatrixInverse=new JJ,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(h6,x6,K9),K9.x===1&&K9.y===1&&K9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(h6,x6,K9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,Z=!1){if(super.updateWorldMatrix(J,Q,Z),this.matrixWorld.decompose(h6,x6,K9),K9.x===1&&K9.y===1&&K9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(h6,x6,K9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var S9=new b,AW=new l0,zW=new l0;class E8 extends DQ{constructor(J=50,Q=1,Z=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=p6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(vQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return p6*2*Math.atan(Math.tan(vQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){S9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(S9.x,S9.y).multiplyScalar(-J/S9.z),S9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(S9.x,S9.y).multiplyScalar(-J/S9.z)}getViewSize(J,Q){return this.getViewBounds(J,AW,zW),Q.subVectors(zW,AW)}setViewOffset(J,Q,Z,K,W,H){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=W,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(vQ*0.5*this.fov)/this.zoom,Z=2*Q,K=this.aspect*Z,W=-0.5*K,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:$,fullHeight:X}=H;W+=H.offsetX*K/$,Q-=H.offsetY*Z/X,K*=H.width/$,Z*=H.height/X}let Y=this.filmOffset;if(Y!==0)W+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+K,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class Y9 extends DQ{constructor(J=-1,Q=1,Z=1,K=-1,W=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=K,this.near=W,this.far=H,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,K,W,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=W,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,K=(this.top+this.bottom)/2,W=Z-J,H=Z+J,Y=K+Q,$=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=X*this.view.offsetX,H=W+X*this.view.width,Y-=U*this.view.offsetY,$=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(W,H,Y,$,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var M7=-90,L7=1;class Q7 extends L8{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new E8(M7,L7,J,Q);K.layers=this.layers,this.add(K);let W=new E8(M7,L7,J,Q);W.layers=this.layers,this.add(W);let H=new E8(M7,L7,J,Q);H.layers=this.layers,this.add(H);let Y=new E8(M7,L7,J,Q);Y.layers=this.layers,this.add(Y);let $=new E8(M7,L7,J,Q);$.layers=this.layers,this.add($);let X=new E8(M7,L7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,K,W,H,Y,$]=Q;for(let X of Q)this.remove(X);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),$.up.set(0,1,0),$.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),$.up.set(0,-1,0),$.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,H,Y,$,X,U]=this.children,N=J.getRenderTarget(),E=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let R=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let I=!1;if(J.isWebGLRenderer===!0)I=J.state.buffers.depth.getReversed();else I=J.reversedDepthBuffer;if(J.setRenderTarget(Z,0,K),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget(Z,1,K),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(Z,2,K),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(Z,3,K),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,$),J.setRenderTarget(Z,4,K),I&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),Z.texture.mipmapsAutoUpdate=R,J.setRenderTarget(Z,5,K),I&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(N,E,G),J.xr.enabled=O,Z.texture.needsPMREMUpdate=!0}}class _K extends E8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var AK="\\[\\]\\.:\\/",x$=new RegExp("["+AK+"]","g"),zK="[^"+AK+"]",g$="[^"+AK.replace("\\.","")+"]",p$=/((?:WC+[\/:])*)/.source.replace("WC",zK),m$=/(WCOD+)?/.source.replace("WCOD",g$),l$=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zK),d$=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zK),u$=new RegExp("^"+p$+m$+l$+d$+"$"),c$=["material","materials","bones","map"];class wH{constructor(J,Q,Z){let K=Z||MJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,K=this._bindings[Z];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let K=this._targetGroup.nCachedObjects_,W=Z.length;K!==W;++K)Z[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class MJ{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||MJ.parseTrackName(Q),this.node=MJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new MJ(J,Q,Z);else return new MJ.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(x$,"")}static parseTrackName(J){let Q=u$.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let W=Z.nodeName.substring(K+1);if(c$.indexOf(W)!==-1)Z.nodeName=Z.nodeName.substring(0,K),Z.objectName=W}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(W){for(let H=0;H<W.length;H++){let Y=W[H];if(Y.name===Q||Y.uuid===Q)return Y;let $=Z(Y.children);if($)return $}return null},K=Z(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)J[Q++]=Z[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,K=Q.propertyName,W=Q.propertyIndex;if(!J)J=MJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){m0("PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let X=Q.objectIndex;switch(Z){case"materials":if(!J.material){u0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){u0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){u0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){u0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){u0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){u0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(X!==void 0){if(J[X]===void 0){u0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let H=J[K];if(H===void 0){let X=Q.nodeName;u0("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let $=this.BindingType.Direct;if(W!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){u0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){u0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}$=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=W}else if(H.fromArray!==void 0&&H.toArray!==void 0)$=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))$=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=K;this.getValue=this.GetterByBindingType[$],this.setValue=this.SetterByBindingTypeAndVersioning[$][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}MJ.Composite=wH;MJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};MJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};MJ.prototype.GetterByBindingType=[MJ.prototype._getValue_direct,MJ.prototype._getValue_array,MJ.prototype._getValue_arrayElement,MJ.prototype._getValue_toArray];MJ.prototype.SetterByBindingTypeAndVersioning=[[MJ.prototype._setValue_direct,MJ.prototype._setValue_direct_setNeedsUpdate,MJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[MJ.prototype._setValue_array,MJ.prototype._setValue_array_setNeedsUpdate,MJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[MJ.prototype._setValue_arrayElement,MJ.prototype._setValue_arrayElement_setNeedsUpdate,MJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[MJ.prototype._setValue_fromArray,MJ.prototype._setValue_fromArray_setNeedsUpdate,MJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aN=new Float32Array(1);var PW=new JJ;class b9{constructor(J,Q,Z=0,K=1/0){this.ray=new Z6(J,Q),this.near=Z,this.far=K,this.camera=null,this.layers=new e7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else u0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return PW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(PW),this}intersectObject(J,Q=!0,Z=[]){return QZ(J,this,Z,Q),Z.sort(kW),Z}intersectObjects(J,Q=!0,Z=[]){for(let K=0,W=J.length;K<W;K++)QZ(J[K],this,Z,Q);return Z.sort(kW),Z}}function kW(J,Q){return J.distance-Q.distance}function QZ(J,Q,Z,K){let W=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,Z)===!1)W=!1}if(W===!0&&K===!0){let H=J.children;for(let Y=0,$=H.length;Y<$;Y++)QZ(H[Y],Q,Z,!0)}}class SH{static{this.prototype.isMatrix2=!0}constructor(J,Q,Z,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,Z,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let Z=0;Z<4;Z++)this.elements[Z]=J[Z+Q];return this}set(J,Q,Z,K){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=Z,W[3]=K,this}}var CW=new l0;class RQ{constructor(J=new l0(1/0,1/0),Q=new l0(-1/0,-1/0)){this.isBox2=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=CW.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(J){return this.isEmpty()?J.set(0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,CW).distanceTo(J)}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}function PK(J,Q,Z,K){let W=n$(K);switch(Z){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function n$(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)m0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function eH(){let J=null,Q=!1,Z=null,K=null;function W(H,Y){K=J.requestAnimationFrame(W),Z(H,Y)}return{start:function(){if(Q===!0)return;if(Z===null)return;if(J===null)return;K=J.requestAnimationFrame(W),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(H){Z=H},setContext:function(H){J=H}}}function s$(J){let Q=new WeakMap;function Z($,X){let{array:U,usage:N}=$,E=U.byteLength,G=J.createBuffer();J.bindBuffer(X,G),J.bufferData(X,U,N),$.onUploadCallback();let O;if(U instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)O=J.HALF_FLOAT;else if(U instanceof Uint16Array)if($.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)O=J.SHORT;else if(U instanceof Uint32Array)O=J.UNSIGNED_INT;else if(U instanceof Int32Array)O=J.INT;else if(U instanceof Int8Array)O=J.BYTE;else if(U instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:G,type:O,bytesPerElement:U.BYTES_PER_ELEMENT,version:$.version,size:E}}function K($,X,U){let{array:N,updateRanges:E}=X;if(J.bindBuffer(U,$),E.length===0)J.bufferSubData(U,0,N);else{E.sort((O,R)=>O.start-R.start);let G=0;for(let O=1;O<E.length;O++){let R=E[G],I=E[O];if(I.start<=R.start+R.count+1)R.count=Math.max(R.count,I.start+I.count-R.start);else++G,E[G]=I}E.length=G+1;for(let O=0,R=E.length;O<R;O++){let I=E[O];J.bufferSubData(U,I.start*N.BYTES_PER_ELEMENT,N,I.start,I.count)}X.clearUpdateRanges()}X.onUploadCallback()}function W($){if($.isInterleavedBufferAttribute)$=$.data;return Q.get($)}function H($){if($.isInterleavedBufferAttribute)$=$.data;let X=Q.get($);if(X)J.deleteBuffer(X.buffer),Q.delete($)}function Y($,X){if($.isInterleavedBufferAttribute)$=$.data;if($.isGLBufferAttribute){let N=Q.get($);if(!N||N.version<$.version)Q.set($,{buffer:$.buffer,type:$.type,bytesPerElement:$.elementSize,version:$.version});return}let U=Q.get($);if(U===void 0)Q.set($,Z($,X));else if(U.version<$.version){if(U.size!==$.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(U.buffer,$,X),U.version=$.version}}return{get:W,remove:H,update:Y}}var i$=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,o$=`#ifdef USE_ALPHAHASH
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
#endif`,a$=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r$=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,t$=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,e$=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JX=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,QX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ZX=`#ifdef USE_BATCHING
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
#endif`,KX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,WX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,HX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$X=`#ifdef USE_IRIDESCENCE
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
#endif`,XX=`#ifdef USE_BUMPMAP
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
#endif`,UX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,GX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,NX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,EX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,FX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,OX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,DX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,RX=`#define PI 3.141592653589793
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
} // validated`,MX=`vec3 transformedNormal = objectNormal;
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
#endif`,LX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,BX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,IX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_X="gl_FragColor = linearToOutputTexel( gl_FragColor );",AX=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zX=`#ifdef USE_ENVMAP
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
#endif`,PX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kX=`#ifdef USE_ENVMAP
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
#endif`,CX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,TX=`#ifdef USE_ENVMAP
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
#endif`,wX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,SX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yX=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,fX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xX=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,gX=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,pX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uX=`PhysicalMaterial material;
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
#endif`,cX=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,nX=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sX=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,iX=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,oX=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,aX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JU=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ZU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,KU=`#if defined( USE_POINTS_UV )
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
#endif`,WU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$U=`#if defined( USE_MORPHCOLORS )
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
#endif`,XU=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UU=`#ifdef USE_MORPHTARGETS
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
#endif`,GU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,EU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DU=`#ifdef USE_NORMALMAP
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
#endif`,RU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,MU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,LU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,IU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_U=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,AU=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,PU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,TU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,wU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,SU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jU=`float getShadowMask() {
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
}`,vU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yU=`#ifdef USE_SKINNING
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
#endif`,fU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bU=`#ifdef USE_SKINNING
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
#endif`,hU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mU=`#ifdef USE_TRANSMISSION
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
#endif`,lU=`#ifdef USE_TRANSMISSION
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
#endif`,dU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,sU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iU=`uniform sampler2D t2D;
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
}`,oU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,aU=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eU=`#include <common>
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
}`,JG=`#if DEPTH_PACKING == 3200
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
}`,QG=`#define DISTANCE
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
}`,ZG=`#define DISTANCE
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
}`,KG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,WG=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HG=`uniform float scale;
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
}`,YG=`uniform vec3 diffuse;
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
}`,$G=`#include <common>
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
}`,XG=`uniform vec3 diffuse;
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
}`,UG=`#define LAMBERT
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
}`,GG=`#define LAMBERT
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
}`,NG=`#define MATCAP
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
}`,EG=`#define MATCAP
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
}`,qG=`#define NORMAL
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
}`,FG=`#define NORMAL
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
}`,OG=`#define PHONG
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
}`,DG=`#define PHONG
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
}`,RG=`#define STANDARD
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
}`,MG=`#define STANDARD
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
}`,LG=`#define TOON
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
}`,VG=`#define TOON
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
}`,BG=`uniform float size;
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
}`,IG=`uniform vec3 diffuse;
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
}`,_G=`#include <common>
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
}`,AG=`uniform vec3 color;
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
}`,zG=`uniform float rotation;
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
}`,PG=`uniform vec3 diffuse;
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
}`,a0={alphahash_fragment:i$,alphahash_pars_fragment:o$,alphamap_fragment:a$,alphamap_pars_fragment:r$,alphatest_fragment:t$,alphatest_pars_fragment:e$,aomap_fragment:JX,aomap_pars_fragment:QX,batching_pars_vertex:ZX,batching_vertex:KX,begin_vertex:WX,beginnormal_vertex:HX,bsdfs:YX,iridescence_fragment:$X,bumpmap_pars_fragment:XX,clipping_planes_fragment:UX,clipping_planes_pars_fragment:GX,clipping_planes_pars_vertex:NX,clipping_planes_vertex:EX,color_fragment:qX,color_pars_fragment:FX,color_pars_vertex:OX,color_vertex:DX,common:RX,defaultnormal_vertex:MX,displacementmap_pars_vertex:LX,displacementmap_vertex:VX,emissivemap_fragment:BX,emissivemap_pars_fragment:IX,colorspace_fragment:_X,colorspace_pars_fragment:AX,envmap_fragment:zX,envmap_common_pars_fragment:PX,envmap_pars_fragment:kX,envmap_pars_vertex:CX,envmap_physical_pars_fragment:gX,envmap_vertex:TX,fog_vertex:wX,fog_pars_vertex:SX,fog_fragment:jX,fog_pars_fragment:vX,gradientmap_pars_fragment:yX,lightmap_pars_fragment:fX,lights_lambert_fragment:bX,lights_lambert_pars_fragment:hX,lights_pars_begin:xX,lights_toon_fragment:pX,lights_toon_pars_fragment:mX,lights_phong_fragment:lX,lights_phong_pars_fragment:dX,lights_physical_fragment:uX,lights_physical_pars_fragment:cX,lights_fragment_begin:nX,lights_fragment_maps:sX,lights_fragment_end:iX,lightprobes_pars_fragment:oX,logdepthbuf_fragment:aX,logdepthbuf_pars_fragment:rX,logdepthbuf_pars_vertex:tX,logdepthbuf_vertex:eX,map_fragment:JU,map_pars_fragment:QU,map_particle_fragment:ZU,map_particle_pars_fragment:KU,metalnessmap_fragment:WU,metalnessmap_pars_fragment:HU,morphinstance_vertex:YU,morphcolor_vertex:$U,morphnormal_vertex:XU,morphtarget_pars_vertex:UU,morphtarget_vertex:GU,normal_fragment_begin:NU,normal_fragment_maps:EU,normal_pars_fragment:qU,normal_pars_vertex:FU,normal_vertex:OU,normalmap_pars_fragment:DU,clearcoat_normal_fragment_begin:RU,clearcoat_normal_fragment_maps:MU,clearcoat_pars_fragment:LU,iridescence_pars_fragment:VU,opaque_fragment:BU,packing:IU,premultiplied_alpha_fragment:_U,project_vertex:AU,dithering_fragment:zU,dithering_pars_fragment:PU,roughnessmap_fragment:kU,roughnessmap_pars_fragment:CU,shadowmap_pars_fragment:TU,shadowmap_pars_vertex:wU,shadowmap_vertex:SU,shadowmask_pars_fragment:jU,skinbase_vertex:vU,skinning_pars_vertex:yU,skinning_vertex:fU,skinnormal_vertex:bU,specularmap_fragment:hU,specularmap_pars_fragment:xU,tonemapping_fragment:gU,tonemapping_pars_fragment:pU,transmission_fragment:mU,transmission_pars_fragment:lU,uv_pars_fragment:dU,uv_pars_vertex:uU,uv_vertex:cU,worldpos_vertex:nU,background_vert:sU,background_frag:iU,backgroundCube_vert:oU,backgroundCube_frag:aU,cube_vert:rU,cube_frag:tU,depth_vert:eU,depth_frag:JG,distance_vert:QG,distance_frag:ZG,equirect_vert:KG,equirect_frag:WG,linedashed_vert:HG,linedashed_frag:YG,meshbasic_vert:$G,meshbasic_frag:XG,meshlambert_vert:UG,meshlambert_frag:GG,meshmatcap_vert:NG,meshmatcap_frag:EG,meshnormal_vert:qG,meshnormal_frag:FG,meshphong_vert:OG,meshphong_frag:DG,meshphysical_vert:RG,meshphysical_frag:MG,meshtoon_vert:LG,meshtoon_frag:VG,points_vert:BG,points_frag:IG,shadow_vert:_G,shadow_frag:AG,sprite_vert:zG,sprite_frag:PG},z0={common:{diffuse:{value:new XJ(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new n0}},envmap:{envMap:{value:null},envMapRotation:{value:new n0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new n0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new n0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new n0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new n0},normalScale:{value:new l0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new n0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new n0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new n0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new n0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new XJ(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new XJ(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0},uvTransform:{value:new n0}},sprite:{diffuse:{value:new XJ(16777215)},opacity:{value:1},center:{value:new l0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new n0},alphaMap:{value:null},alphaMapTransform:{value:new n0},alphaTest:{value:0}}},X9={basic:{uniforms:O8([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.fog]),vertexShader:a0.meshbasic_vert,fragmentShader:a0.meshbasic_frag},lambert:{uniforms:O8([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new XJ(0)},envMapIntensity:{value:1}}]),vertexShader:a0.meshlambert_vert,fragmentShader:a0.meshlambert_frag},phong:{uniforms:O8([z0.common,z0.specularmap,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,z0.lights,{emissive:{value:new XJ(0)},specular:{value:new XJ(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:a0.meshphong_vert,fragmentShader:a0.meshphong_frag},standard:{uniforms:O8([z0.common,z0.envmap,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.roughnessmap,z0.metalnessmap,z0.fog,z0.lights,{emissive:{value:new XJ(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag},toon:{uniforms:O8([z0.common,z0.aomap,z0.lightmap,z0.emissivemap,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.gradientmap,z0.fog,z0.lights,{emissive:{value:new XJ(0)}}]),vertexShader:a0.meshtoon_vert,fragmentShader:a0.meshtoon_frag},matcap:{uniforms:O8([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,z0.fog,{matcap:{value:null}}]),vertexShader:a0.meshmatcap_vert,fragmentShader:a0.meshmatcap_frag},points:{uniforms:O8([z0.points,z0.fog]),vertexShader:a0.points_vert,fragmentShader:a0.points_frag},dashed:{uniforms:O8([z0.common,z0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:a0.linedashed_vert,fragmentShader:a0.linedashed_frag},depth:{uniforms:O8([z0.common,z0.displacementmap]),vertexShader:a0.depth_vert,fragmentShader:a0.depth_frag},normal:{uniforms:O8([z0.common,z0.bumpmap,z0.normalmap,z0.displacementmap,{opacity:{value:1}}]),vertexShader:a0.meshnormal_vert,fragmentShader:a0.meshnormal_frag},sprite:{uniforms:O8([z0.sprite,z0.fog]),vertexShader:a0.sprite_vert,fragmentShader:a0.sprite_frag},background:{uniforms:{uvTransform:{value:new n0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:a0.background_vert,fragmentShader:a0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new n0}},vertexShader:a0.backgroundCube_vert,fragmentShader:a0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:a0.cube_vert,fragmentShader:a0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:a0.equirect_vert,fragmentShader:a0.equirect_frag},distance:{uniforms:O8([z0.common,z0.displacementmap,{referencePosition:{value:new b},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:a0.distance_vert,fragmentShader:a0.distance_frag},shadow:{uniforms:O8([z0.lights,z0.fog,{color:{value:new XJ(0)},opacity:{value:1}}]),vertexShader:a0.shadow_vert,fragmentShader:a0.shadow_frag}};X9.physical={uniforms:O8([X9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new n0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new n0},clearcoatNormalScale:{value:new l0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new n0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new n0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new n0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new n0},sheen:{value:0},sheenColor:{value:new XJ(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new n0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new n0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new n0},transmissionSamplerSize:{value:new l0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new n0},attenuationDistance:{value:0},attenuationColor:{value:new XJ(0)},specularColor:{value:new XJ(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new n0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new n0},anisotropyVector:{value:new l0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new n0}}]),vertexShader:a0.meshphysical_vert,fragmentShader:a0.meshphysical_frag};var MQ={r:0,b:0,g:0},kG=new JJ,JY=new n0;JY.set(-1,0,0,0,1,0,0,0,1);function CG(J,Q,Z,K,W,H){let Y=new XJ(0),$=W===!0?0:1,X,U,N=null,E=0,G=null;function O(L){let A=L.isScene===!0?L.background:null;if(A&&A.isTexture){let _=L.backgroundBlurriness>0;A=Q.get(A,_)}return A}function R(L){let A=!1,_=O(L);if(_===null)F(Y,$);else if(_&&_.isColor)F(_,1),A=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")Z.buffers.color.setClear(0,0,0,1,H);else if(P==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,H);if(J.autoClear||A)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function I(L,A){let _=O(A);if(_&&_.isCubeTexture){if(U===void 0)U=new jJ(new j8(1,1,1),new lJ({name:"BackgroundCubeMaterial",uniforms:r9(X9.backgroundCube.uniforms),vertexShader:X9.backgroundCube.vertexShader,fragmentShader:X9.backgroundCube.fragmentShader,side:q8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(P,z,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(U);if(U.material.uniforms.envMap.value=_,U.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(kG.makeRotationFromEuler(A.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(JY);if(U.material.toneMapped=HJ.getTransfer(_.colorSpace)!==zJ,N!==_||E!==_.version||G!==J.toneMapping)U.material.needsUpdate=!0,N=_,E=_.version,G=J.toneMapping;U.layers.enableAll(),L.unshift(U,U.geometry,U.material,0,0,null)}else if(_&&_.isTexture){if(X===void 0)X=new jJ(new e8(2,2),new lJ({name:"BackgroundMaterial",uniforms:r9(X9.background.uniforms),vertexShader:X9.background.vertexShader,fragmentShader:X9.background.fragmentShader,side:z7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=_,X.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,X.material.toneMapped=HJ.getTransfer(_.colorSpace)!==zJ,_.matrixAutoUpdate===!0)_.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(_.matrix),N!==_||E!==_.version||G!==J.toneMapping)X.material.needsUpdate=!0,N=_,E=_.version,G=J.toneMapping;X.layers.enableAll(),L.unshift(X,X.geometry,X.material,0,0,null)}}function F(L,A){L.getRGB(MQ,UK(J)),Z.buffers.color.setClear(MQ.r,MQ.g,MQ.b,A,H)}function q(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return Y},setClearColor:function(L,A=1){Y.set(L),$=A,F(Y,$)},getClearAlpha:function(){return $},setClearAlpha:function(L){$=L,F(Y,$)},render:R,addToRenderList:I,dispose:q}}function TG(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},W=G(null),H=W,Y=!1;function $(C,v,l,T,c){let a=!1,p=E(C,T,l,v);if(H!==p)H=p,U(H.object);if(a=O(C,T,l,c),a)R(C,T,l,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(a||Y){if(Y=!1,_(C,v,l,T),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(C){return J.bindVertexArray(C)}function N(C){return J.deleteVertexArray(C)}function E(C,v,l,T){let c=T.wireframe===!0,a=K[v.id];if(a===void 0)a={},K[v.id]=a;let p=C.isInstancedMesh===!0?C.id:0,$0=a[p];if($0===void 0)$0={},a[p]=$0;let n=$0[l.id];if(n===void 0)n={},$0[l.id]=n;let Q0=n[c];if(Q0===void 0)Q0=G(X()),n[c]=Q0;return Q0}function G(C){let v=[],l=[],T=[];for(let c=0;c<Z;c++)v[c]=0,l[c]=0,T[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:l,attributeDivisors:T,object:C,attributes:{},index:null}}function O(C,v,l,T){let c=H.attributes,a=v.attributes,p=0,$0=l.getAttributes();for(let n in $0)if($0[n].location>=0){let G0=c[n],A0=a[n];if(A0===void 0){if(n==="instanceMatrix"&&C.instanceMatrix)A0=C.instanceMatrix;if(n==="instanceColor"&&C.instanceColor)A0=C.instanceColor}if(G0===void 0)return!0;if(G0.attribute!==A0)return!0;if(A0&&G0.data!==A0.data)return!0;p++}if(H.attributesNum!==p)return!0;if(H.index!==T)return!0;return!1}function R(C,v,l,T){let c={},a=v.attributes,p=0,$0=l.getAttributes();for(let n in $0)if($0[n].location>=0){let G0=a[n];if(G0===void 0){if(n==="instanceMatrix"&&C.instanceMatrix)G0=C.instanceMatrix;if(n==="instanceColor"&&C.instanceColor)G0=C.instanceColor}let A0={};if(A0.attribute=G0,G0&&G0.data)A0.data=G0.data;c[n]=A0,p++}H.attributes=c,H.attributesNum=p,H.index=T}function I(){let C=H.newAttributes;for(let v=0,l=C.length;v<l;v++)C[v]=0}function F(C){q(C,0)}function q(C,v){let{newAttributes:l,enabledAttributes:T,attributeDivisors:c}=H;if(l[C]=1,T[C]===0)J.enableVertexAttribArray(C),T[C]=1;if(c[C]!==v)J.vertexAttribDivisor(C,v),c[C]=v}function L(){let{newAttributes:C,enabledAttributes:v}=H;for(let l=0,T=v.length;l<T;l++)if(v[l]!==C[l])J.disableVertexAttribArray(l),v[l]=0}function A(C,v,l,T,c,a,p){if(p===!0)J.vertexAttribIPointer(C,v,l,c,a);else J.vertexAttribPointer(C,v,l,T,c,a)}function _(C,v,l,T){I();let c=T.attributes,a=l.getAttributes(),p=v.defaultAttributeValues;for(let $0 in a){let n=a[$0];if(n.location>=0){let Q0=c[$0];if(Q0===void 0){if($0==="instanceMatrix"&&C.instanceMatrix)Q0=C.instanceMatrix;if($0==="instanceColor"&&C.instanceColor)Q0=C.instanceColor}if(Q0!==void 0){let{normalized:G0,itemSize:A0}=Q0,h=Q.get(Q0);if(h===void 0)continue;let{buffer:o,type:Z0,bytesPerElement:W0}=h,X0=Z0===J.INT||Z0===J.UNSIGNED_INT||Q0.gpuType===FZ;if(Q0.isInterleavedBufferAttribute){let i=Q0.data,Y0=i.isInterleavedBuffer===!0?i.stride:i.itemSize,V0=Q0.offset;if(i.isInstancedInterleavedBuffer||i.isInstancedBufferAttribute){for(let N0=0;N0<n.locationSize;N0++)q(n.location+N0,i.meshPerAttribute);if(C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=i.meshPerAttribute*i.count}else for(let N0=0;N0<n.locationSize;N0++)F(n.location+N0);J.bindBuffer(J.ARRAY_BUFFER,o);for(let N0=0;N0<n.locationSize;N0++)A(n.location+N0,A0/n.locationSize,Z0,G0,Y0*W0,(V0+A0/n.locationSize*N0)*W0,X0)}else{if(Q0.isInstancedBufferAttribute){for(let i=0;i<n.locationSize;i++)q(n.location+i,Q0.meshPerAttribute);if(C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=Q0.meshPerAttribute*Q0.count}else for(let i=0;i<n.locationSize;i++)F(n.location+i);J.bindBuffer(J.ARRAY_BUFFER,o);for(let i=0;i<n.locationSize;i++)A(n.location+i,A0/n.locationSize,Z0,G0,A0*W0,A0/n.locationSize*i*W0,X0)}}else if(p!==void 0){let G0=p[$0];if(G0!==void 0)switch(G0.length){case 2:J.vertexAttrib2fv(n.location,G0);break;case 3:J.vertexAttrib3fv(n.location,G0);break;case 4:J.vertexAttrib4fv(n.location,G0);break;default:J.vertexAttrib1fv(n.location,G0)}}}}L()}function P(){w();for(let C in K){let v=K[C];for(let l in v){let T=v[l];for(let c in T){let a=T[c];for(let p in a)N(a[p].object),delete a[p];delete T[c]}}delete K[C]}}function z(C){if(K[C.id]===void 0)return;let v=K[C.id];for(let l in v){let T=v[l];for(let c in T){let a=T[c];for(let p in a)N(a[p].object),delete a[p];delete T[c]}}delete K[C.id]}function D(C){for(let v in K){let l=K[v];for(let T in l){let c=l[T];if(c[C.id]===void 0)continue;let a=c[C.id];for(let p in a)N(a[p].object),delete a[p];delete c[C.id]}}}function M(C){for(let v in K){let l=K[v],T=C.isInstancedMesh===!0?C.id:0,c=l[T];if(c===void 0)continue;for(let a in c){let p=c[a];for(let $0 in p)N(p[$0].object),delete p[$0];delete c[a]}if(delete l[T],Object.keys(l).length===0)delete K[v]}}function w(){if(y(),Y=!0,H===W)return;H=W,U(H.object)}function y(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:$,reset:w,resetDefaultState:y,dispose:P,releaseStatesOfGeometry:z,releaseStatesOfObject:M,releaseStatesOfProgram:D,initAttributes:I,enableAttribute:F,disableUnusedAttributes:L}}function wG(J,Q,Z){let K;function W(X){K=X}function H(X,U){J.drawArrays(K,X,U),Z.update(U,K,1)}function Y(X,U,N){if(N===0)return;J.drawArraysInstanced(K,X,U,N),Z.update(U,K,N)}function $(X,U,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,U,0,N);let G=0;for(let O=0;O<N;O++)G+=U[O];Z.update(G,K,1)}this.setMode=W,this.render=H,this.renderInstances=Y,this.renderMultiDraw=$}function SG(J,Q,Z,K){let W;function H(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let D=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function Y(D){if(D!==a8&&K.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function $(D){let M=D===P8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(D!==w8&&D!==S8&&!M&&K.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(D){if(D==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Z.precision!==void 0?Z.precision:"highp",N=X(U);if(N!==U)m0("WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=Z.logarithmicDepthBuffer===!0&&E===!1;if(Z.reversedDepthBuffer===!0&&E===!1)m0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&E===!0)m0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),I=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),q=J.getParameter(J.MAX_VERTEX_ATTRIBS),L=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),A=J.getParameter(J.MAX_VARYING_VECTORS),_=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),z=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:$,precision:U,logarithmicDepthBuffer:G,reversedDepthBuffer:E,maxTextures:O,maxVertexTextures:R,maxTextureSize:I,maxCubemapSize:F,maxAttributes:q,maxVertexUniforms:L,maxVaryings:A,maxFragmentUniforms:_,maxSamples:P,samples:z}}function jG(J){let Q=this,Z=null,K=0,W=!1,H=!1,Y=new b8,$=new n0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,G){let O=E.length!==0||G||K!==0||W;return W=G,K=E.length,O},this.beginShadows=function(){H=!0,N(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(E,G){Z=N(E,G,0)},this.setState=function(E,G,O){let{clippingPlanes:R,clipIntersection:I,clipShadows:F}=E,q=J.get(E);if(!W||R===null||R.length===0||H&&!F)if(H)N(null);else U();else{let L=H?0:K,A=L*4,_=q.clippingState||null;X.value=_,_=N(R,G,A,O);for(let P=0;P!==A;++P)_[P]=Z[P];q.clippingState=_,this.numIntersection=I?this.numPlanes:0,this.numPlanes+=L}};function U(){if(X.value!==Z)X.value=Z,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function N(E,G,O,R){let I=E!==null?E.length:0,F=null;if(I!==0){if(F=X.value,R!==!0||F===null){let q=O+I*4,L=G.matrixWorldInverse;if($.getNormalMatrix(L),F===null||F.length<q)F=new Float32Array(q);for(let A=0,_=O;A!==I;++A,_+=4)Y.copy(E[A]).applyMatrix4(L,$),Y.normal.toArray(F,_),F[_+3]=Y.constant}X.value=F,X.needsUpdate=!0}return Q.numPlanes=I,Q.numIntersection=0,F}}class S7 extends SJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},K=[Z,Z,Z,Z,Z,Z];this.texture=new GQ(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new j8(5,5,5),W=new lJ({name:"CubemapFromEquirect",uniforms:r9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:q8,blending:u9});W.uniforms.tEquirect.value=Q;let H=new jJ(K,W),Y=Q.minFilter;if(Q.minFilter===z8)Q.minFilter=K8;return new Q7(1,10,this).update(J,H),Q.minFilter=Y,H.geometry.dispose(),H.material.dispose(),this}clear(J,Q=!0,Z=!0,K=!0){let W=J.getRenderTarget();for(let H=0;H<6;H++)J.setRenderTarget(this,H),J.clear(Q,Z,K);J.setRenderTarget(W)}}var jH=256,vG=3,yG=20,QY=256,ZY=16,fG=3,bG=new b,hG=new XJ;class VQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Q7(1,10,null),this._boxMesh=new jJ(new j8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,Z=0.1,K=100,W={}){let{size:H=256,position:Y=bG}=W,$=this._renderer;this._setSize(H);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:E,autoClearDepth:G,autoClearStencil:O}=$,R=J.background;if($.autoClear=!0,$.autoClearColor=!0,$.autoClearDepth=!0,$.autoClearStencil=!0,R===null)J.background=$.getClearColor(hG);let I=new Q7(Z,K,U);if(I.position.copy(Y),I.update($,J),$.autoClear=N,$.autoClearColor=E,$.autoClearDepth=G,$.autoClearStencil=O,J.background=R,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=fH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=yH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(jH,zH(J))}_fromTexture(J,Q){if(J.mapping===o7||J.mapping===k7)this._setSize(J.image.length===0?jH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let Z=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM(Z),Z}_allocateTarget(){let J=this._cubeSize,Q=vH(J,!1,!1),Z=Math.log2(J)-vG;for(let K=0;K<=Z;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==Q||J&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=vH(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,Z){let K=this._boxMesh,W=this._cubeCamera;K.material=Z,W.renderTarget=J,W.activeMipmapLevel=Q;let H=J.width>>Q;J.viewport.set(0,0,H,H),W.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===o7||J.mapping===k7){if(this._cubemapMaterial===null)this._cubemapMaterial=fH();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=yH();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=xG(),this._integrationMaterial=gG();let Q=this._cubeSize,Z=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let W=this._integrationMaterial.uniforms;W.envMap.value=this._sourceTarget.texture,W.sourceLod.value=Math.log2(Q/ZY);for(let H=0;H<=Z;H++){let Y=VQ.lodToRoughness(H,Z);if(H>Z-fG)W.roughness.value=Y,this._renderCube(J,H,this._integrationMaterial);else{let $=Y>0?Math.log2(Q)+0.5*Math.log2(6/(QY*Math.pow(Y,4)))+0.5:0;K.roughness.value=Y,K.lodBias.value=$,this._renderCube(J,H,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=pG();let Z=this._blurMaterial,K=Z.uniforms,W=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=W.texture,this._renderCube(J,0,Z),K.envMap.value=J.texture,this._renderCube(W,0,Z)}}function vH(J,Q,Z){return new S7(J,{minFilter:z8,generateMipmaps:Q,type:P8,colorSpace:rZ,depthBuffer:Z})}function U6(J,Q,Z){return new lJ({name:J,uniforms:Q,vertexShader:a0.cube_vert,fragmentShader:Z,side:q8,blending:u9,depthTest:!1,depthWrite:!1})}function xG(){return U6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${QY}u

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
	`)}function gG(){return U6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ZY}},`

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
	`)}function pG(){return U6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yG}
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
	`)}function yH(){return U6("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function fH(){return U6("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function mG(J){let Q=new WeakMap,Z=new WeakMap,K=null;function W(G,O=!1){if(G===null||G===void 0)return null;if(O)return Y(G);return H(G)}function H(G){if(G&&G.isTexture){let O=G.mapping;if(O===d6||O===u6)if(Q.has(G)){let R=Q.get(G).texture;return $(R,G.mapping)}else{let R=G.image;if(R&&R.height>0){let I=new S7(R.height);return I.fromEquirectangularTexture(J,G),Q.set(G,I),G.addEventListener("dispose",U),$(I.texture,G.mapping)}else return null}}return G}function Y(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let O=G.mapping,R=O===d6||O===u6,I=O===o7||O===k7;if(R||I){let F=Z.get(G),q=F!==void 0?F.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==q){if(K===null)K=new VQ(J);return F=R?K.fromEquirectangular(G,F):K.fromCubemap(G,F),F.texture.pmremVersion=G.pmremVersion,Z.set(G,F),F.texture}else if(F!==void 0)return F.texture;else{let L=G.image;if(R&&L&&L.height>0||I&&L&&X(L)){if(K===null)K=new VQ(J);return F=R?K.fromEquirectangular(G):K.fromCubemap(G),F.texture.pmremVersion=G.pmremVersion,Z.set(G,F),G.addEventListener("dispose",N),F.texture}else return null}}}return G}function $(G,O){if(O===d6)G.mapping=o7;else if(O===u6)G.mapping=k7;return G}function X(G){let O=0,R=6;for(let I=0;I<R;I++)if(G[I]!==void 0)O++;return O===R}function U(G){let O=G.target;O.removeEventListener("dispose",U);let R=Q.get(O);if(R!==void 0)Q.delete(O),R.dispose()}function N(G){let O=G.target;O.removeEventListener("dispose",N);let R=Z.get(O);if(R!==void 0)Z.delete(O),R.dispose()}function E(){if(Q=new WeakMap,Z=new WeakMap,K!==null)K.dispose(),K=null}return{get:W,dispose:E}}function lG(J){let Q={};function Z(K){if(Q[K]!==void 0)return Q[K];let W=J.getExtension(K);return Q[K]=W,W}return{has:function(K){return Z(K)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(K){let W=Z(K);if(W===null)n7("WebGLRenderer: "+K+" extension not supported.");return W}}}function dG(J,Q,Z,K){let W={},H=new WeakMap,Y=new FinalizationRegistry((R)=>delete W[R]);function $(R){X(R.target)}function X(R){if(R.index!==null)Q.remove(R.index);for(let F in R.attributes)Q.remove(R.attributes[F]);R.removeEventListener("dispose",$),delete W[R.id],Y.unregister(R);let I=H.get(R);if(I)Q.remove(I),H.delete(R);if(K.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0)delete R._maxInstanceCount;Z.memory.geometries--}function U(R,I){if(W[I.id]!==void 0)return I;return I.addEventListener("dispose",$),W[I.id]=new WeakRef(I),Y.register(I,I.id,I),Z.memory.geometries++,I}function N(R){let I=R.attributes;for(let F in I)Q.update(I[F],J.ARRAY_BUFFER)}function E(R){let I=R.index,F=R.attributes.position,q=0;if(F===void 0)return;let L=I!==null?I.array.length:F.array.length/3-1,_=new(F.count>=65535?HQ:WQ)(Math.ceil(L/3)*6,1),P=_.array;if(I!==null){let D=I.array;q=I.version;for(let M=0,w=0;M<L;M+=3){let y=D[M+0],C=D[M+1],v=D[M+2];P[w++]=y,P[w++]=C,P[w++]=C,P[w++]=v,P[w++]=v,P[w++]=y}}else{q=F.version;for(let D=0,M=0;D<L;D+=3){let w=D+0,y=D+1,C=D+2;P[M++]=w,P[M++]=y,P[M++]=y,P[M++]=C,P[M++]=C,P[M++]=w}}_.version=q;let z=H.get(R);if(z)Q.remove(z);H.set(R,_)}function G(R){let I=H.get(R);if(I){let F=R.index;if(F!==null){if(I.version<F.version)E(R)}}else E(R);return H.get(R)}function O(){for(let R in W){let I=W[R].deref();if(I!==void 0)X(I)}}return{get:U,update:N,getWireframeAttribute:G,dispose:O}}function uG(J,Q,Z){let K;function W(E){K=E}let H,Y;function $(E){H=E.type,Y=E.bytesPerElement}function X(E,G){J.drawElements(K,G,H,E*Y),Z.update(G,K,1)}function U(E,G,O){if(O===0)return;J.drawElementsInstanced(K,G,H,E*Y,O),Z.update(G,K,O)}function N(E,G,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,G,0,H,E,0,O);let I=0;for(let F=0;F<O;F++)I+=G[F];Z.update(I,K,1)}this.setMode=W,this.setIndex=$,this.render=X,this.renderInstances=U,this.renderMultiDraw=N}function cG(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function K(H,Y,$){switch(Z.calls++,Y){case J.TRIANGLES:Z.triangles+=$*(H/3);break;case J.LINES:Z.lines+=$*(H/2);break;case J.LINE_STRIP:Z.lines+=$*(H-1);break;case J.LINE_LOOP:Z.lines+=$*H;break;case J.POINTS:Z.points+=$*H;break;default:u0("WebGLInfo: Unknown draw mode:",Y);break}}function W(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:W,update:K}}function nG(J,Q,Z){let K=new WeakMap,W=new BJ;function H(Y,$,X){let U=Y.morphTargetInfluences,N=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,E=N!==void 0?N.length:0,G=K.get($);if(G===void 0||G.count!==E){let w=function(){D.dispose(),K.delete($),$.removeEventListener("dispose",w)};if(G!==void 0)G.texture.dispose();let O=$.morphAttributes.position!==void 0,R=$.morphAttributes.normal!==void 0,I=$.morphAttributes.color!==void 0,F=$.morphAttributes.position||[],q=$.morphAttributes.normal||[],L=$.morphAttributes.color||[],A=0;if(O===!0)A=1;if(R===!0)A=2;if(I===!0)A=3;let _=$.attributes.position.count*A,P=1;if(_>Q.maxTextureSize)P=Math.ceil(_/Q.maxTextureSize),_=Q.maxTextureSize;let z=new Float32Array(_*P*4*E),D=new ZQ(z,_,P,E);D.type=S8,D.needsUpdate=!0;let M=A*4;for(let y=0;y<E;y++){let C=F[y],v=q[y],l=L[y],T=_*P*4*y;for(let c=0;c<C.count;c++){let a=c*M;if(O===!0)W.fromBufferAttribute(C,c),z[T+a+0]=W.x,z[T+a+1]=W.y,z[T+a+2]=W.z,z[T+a+3]=0;if(R===!0)W.fromBufferAttribute(v,c),z[T+a+4]=W.x,z[T+a+5]=W.y,z[T+a+6]=W.z,z[T+a+7]=0;if(I===!0)W.fromBufferAttribute(l,c),z[T+a+8]=W.x,z[T+a+9]=W.y,z[T+a+10]=W.z,z[T+a+11]=l.itemSize===4?W.w:1}}G={count:E,texture:D,size:new l0(_,P)},K.set($,G),$.addEventListener("dispose",w)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,Z);else{let O=0;for(let I=0;I<U.length;I++)O+=U[I];let R=$.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",R),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",G.texture,Z),X.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:H}}function sG(J,Q,Z,K,W){let H=new WeakMap;function Y(U){let N=W.render.frame,E=U.geometry,G=Q.get(U,E);if(H.get(G)!==N)Q.update(G),H.set(G,N);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(H.get(U)!==N){if(Z.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)Z.update(U.instanceColor,J.ARRAY_BUFFER);H.set(U,N)}}if(U.isSkinnedMesh){let O=U.skeleton;if(H.get(O)!==N)O.update(),H.set(O,N)}return G}function $(){H=new WeakMap}function X(U){let N=U.target;if(N.removeEventListener("dispose",X),K.releaseStatesOfObject(N),Z.remove(N.instanceMatrix),N.instanceColor!==null)Z.remove(N.instanceColor)}return{update:Y,dispose:$}}var iG={[$Z]:"LINEAR_TONE_MAPPING",[XZ]:"REINHARD_TONE_MAPPING",[UZ]:"CINEON_TONE_MAPPING",[GZ]:"ACES_FILMIC_TONE_MAPPING",[EZ]:"AGX_TONE_MAPPING",[qZ]:"NEUTRAL_TONE_MAPPING",[NZ]:"CUSTOM_TONE_MAPPING"};function oG(J,Q,Z,K,W,H){let Y=new SJ(Q,Z,{type:J,depthBuffer:W,stencilBuffer:H,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),$=null,X=null,U=null,N=new Y8;N.setAttribute("position",new mJ([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new mJ([0,2,0,0,2,0],2));let E=new GK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new jJ(N,E),O=new Y9(-1,1,1,-1,0,1),R=null,I=null,F=!1,q,L=null,A=[],_=!1;this.setSize=function(P,z){if(Y.setSize(P,z),$!==null)$.setSize(P,z);if(X!==null)X.setSize(P,z);for(let D=0;D<A.length;D++){let M=A[D];if(M.setSize)M.setSize(P,z)}},this.setEffects=function(P){A=P,_=A.length>0&&A[0].isRenderPass===!0;let{width:z,height:D}=Y;if(A.length>0&&$===null)$=new SJ(z,D,{type:P8,depthBuffer:!1,stencilBuffer:!1}),X=new SJ(z,D,{type:P8,depthBuffer:!1,stencilBuffer:!1});let M=W===!0&&A.some((w)=>w.needsDepthTexture===!0);if(M!==(Y.depthTexture!==null)){if(M===!0&&U===null){if(U=new p8(z,D),H===!0)U.format=j9,U.type=n9}Y.dispose(),Y.depthTexture=M?U:null,Y.resolveDepthBuffer=M,Y.storeMultisampledDepthBuffer=M}for(let w=0;w<A.length;w++){let y=A[w];if(y.setSize)y.setSize(z,D);if(M&&y.needsDepthTexture===!0&&y.setDepthTexture)y.setDepthTexture(U)}},this.begin=function(P,z){if(F)return!1;if(P.toneMapping===H9&&A.length===0)return!1;if(L=z,z!==null){let{width:D,height:M}=z;if(Y.width!==D||Y.height!==M)this.setSize(D,M)}if(_===!1)P.setRenderTarget(Y);return q=P.toneMapping,P.toneMapping=H9,!0},this.hasRenderPass=function(){return _},this.end=function(P,z){P.toneMapping=q,F=!0;let D=Y,M=$;for(let w=0;w<A.length;w++){let y=A[w];if(y.enabled===!1)continue;if(y.render(P,M,D,z),y.needsSwap!==!1)D=M,M=M===$?X:$}if(R!==P.outputColorSpace||I!==P.toneMapping){if(R=P.outputColorSpace,I=P.toneMapping,E.defines={},HJ.getTransfer(R)===zJ)E.defines.SRGB_TRANSFER="";let w=iG[I];if(w)E.defines[w]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=D.texture,P.setRenderTarget(L),P.render(G,O),L=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(Y.dispose(),$!==null)$.dispose();if(X!==null)X.dispose();N.dispose(),E.dispose()}}var KY=new sJ,WY=new p8(1,1),HY=new EQ(1),YY=new ZQ,$Y=new YK,XY=new GQ,bH=[],hH=[],xH=new Float32Array(16),gH=new Float32Array(9),pH=new Float32Array(4);function j7(J,Q,Z){let K=J[0];if(K<=0||K>0)return J;let W=Q*Z,H=bH[W];if(H===void 0)H=new Float32Array(W),bH[W]=H;if(Q!==0){K.toArray(H,0);for(let Y=1,$=0;Y!==Q;++Y)$+=Z,J[Y].toArray(H,$)}return H}function rJ(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,K=J.length;Z<K;Z++)if(J[Z]!==Q[Z])return!1;return!0}function tJ(J,Q){for(let Z=0,K=Q.length;Z<K;Z++)J[Z]=Q[Z]}function BQ(J,Q){let Z=hH[Q];if(Z===void 0)Z=new Int32Array(Q),hH[Q]=Z;for(let K=0;K!==Q;++K)Z[K]=J.allocateTextureUnit();return Z}function aG(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function rG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(rJ(Z,Q))return;J.uniform2fv(this.addr,Q),tJ(Z,Q)}}function tG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(rJ(Z,Q))return;J.uniform3fv(this.addr,Q),tJ(Z,Q)}}function eG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(rJ(Z,Q))return;J.uniform4fv(this.addr,Q),tJ(Z,Q)}}function J5(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(rJ(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),tJ(Z,Q)}else{if(rJ(Z,K))return;pH.set(K),J.uniformMatrix2fv(this.addr,!1,pH),tJ(Z,K)}}function Q5(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(rJ(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),tJ(Z,Q)}else{if(rJ(Z,K))return;gH.set(K),J.uniformMatrix3fv(this.addr,!1,gH),tJ(Z,K)}}function Z5(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(rJ(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),tJ(Z,Q)}else{if(rJ(Z,K))return;xH.set(K),J.uniformMatrix4fv(this.addr,!1,xH),tJ(Z,K)}}function K5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function W5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(rJ(Z,Q))return;J.uniform2iv(this.addr,Q),tJ(Z,Q)}}function H5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(rJ(Z,Q))return;J.uniform3iv(this.addr,Q),tJ(Z,Q)}}function Y5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(rJ(Z,Q))return;J.uniform4iv(this.addr,Q),tJ(Z,Q)}}function $5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function X5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(rJ(Z,Q))return;J.uniform2uiv(this.addr,Q),tJ(Z,Q)}}function U5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(rJ(Z,Q))return;J.uniform3uiv(this.addr,Q),tJ(Z,Q)}}function G5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(rJ(Z,Q))return;J.uniform4uiv(this.addr,Q),tJ(Z,Q)}}function IQ(J){if(J.version===0)J.compareFunction=QK,J.needsUpdate=!0;return J}function N5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;let H;if(this.type===J.SAMPLER_2D_SHADOW)H=IQ(WY);else H=KY;Z.setTexture2D(Q||H,W)}function E5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;Z.setTexture3D(Q||$Y,W)}function q5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=IQ(HY);else H=XY;Z.setTextureCube(Q||H,W)}function F5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;Z.setTexture2DArray(Q||YY,W)}function O5(J){switch(J){case 5126:return aG;case 35664:return rG;case 35665:return tG;case 35666:return eG;case 35674:return J5;case 35675:return Q5;case 35676:return Z5;case 5124:case 35670:return K5;case 35667:case 35671:return W5;case 35668:case 35672:return H5;case 35669:case 35673:return Y5;case 5125:return $5;case 36294:return X5;case 36295:return U5;case 36296:return G5;case 35678:case 36198:case 36298:case 36306:case 35682:return N5;case 35679:case 36299:case 36307:return E5;case 35680:case 36300:case 36308:case 36293:return q5;case 36289:case 36303:case 36311:case 36292:return F5}}function D5(J,Q){J.uniform1fv(this.addr,Q)}function R5(J,Q){let Z=j7(Q,this.size,2);J.uniform2fv(this.addr,Z)}function M5(J,Q){let Z=j7(Q,this.size,3);J.uniform3fv(this.addr,Z)}function L5(J,Q){let Z=j7(Q,this.size,4);J.uniform4fv(this.addr,Z)}function V5(J,Q){let Z=j7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function B5(J,Q){let Z=j7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function I5(J,Q){let Z=j7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function _5(J,Q){J.uniform1iv(this.addr,Q)}function A5(J,Q){J.uniform2iv(this.addr,Q)}function z5(J,Q){J.uniform3iv(this.addr,Q)}function P5(J,Q){J.uniform4iv(this.addr,Q)}function k5(J,Q){J.uniform1uiv(this.addr,Q)}function C5(J,Q){J.uniform2uiv(this.addr,Q)}function T5(J,Q){J.uniform3uiv(this.addr,Q)}function w5(J,Q){J.uniform4uiv(this.addr,Q)}function S5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!rJ(K,H))J.uniform1iv(this.addr,H),tJ(K,H);let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=IQ(WY);else Y=KY;for(let $=0;$!==W;++$)Z.setTexture2D(Q[$]||Y,H[$])}function j5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!rJ(K,H))J.uniform1iv(this.addr,H),tJ(K,H);for(let Y=0;Y!==W;++Y)Z.setTexture3D(Q[Y]||$Y,H[Y])}function v5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!rJ(K,H))J.uniform1iv(this.addr,H),tJ(K,H);let Y;if(this.type===J.SAMPLER_CUBE_SHADOW)Y=IQ(HY);else Y=XY;for(let $=0;$!==W;++$)Z.setTextureCube(Q[$]||Y,H[$])}function y5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!rJ(K,H))J.uniform1iv(this.addr,H),tJ(K,H);for(let Y=0;Y!==W;++Y)Z.setTexture2DArray(Q[Y]||YY,H[Y])}function f5(J){switch(J){case 5126:return D5;case 35664:return R5;case 35665:return M5;case 35666:return L5;case 35674:return V5;case 35675:return B5;case 35676:return I5;case 5124:case 35670:return _5;case 35667:case 35671:return A5;case 35668:case 35672:return z5;case 35669:case 35673:return P5;case 5125:return k5;case 36294:return C5;case 36295:return T5;case 36296:return w5;case 35678:case 36198:case 36298:case 36306:case 35682:return S5;case 35679:case 36299:case 36307:return j5;case 35680:case 36300:case 36308:case 36293:return v5;case 36289:case 36303:case 36311:case 36292:return y5}}class UY{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=O5(Q.type)}}class GY{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=f5(Q.type)}}class NY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let K=this.seq;for(let W=0,H=K.length;W!==H;++W){let Y=K[W];Y.setValue(J,Q[Y.id],Z)}}}var kK=/(\w+)(\])?(\[|\.)?/g;function mH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function b5(J,Q,Z){let K=J.name,W=K.length;kK.lastIndex=0;while(!0){let H=kK.exec(K),Y=kK.lastIndex,$=H[1],X=H[2]==="]",U=H[3];if(X)$=$|0;if(U===void 0||U==="["&&Y+2===W){mH(Z,U===void 0?new UY($,J,Q):new GY($,J,Q));break}else{let E=Z.map[$];if(E===void 0)E=new NY($),mH(Z,E);Z=E}}}class X6{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let H=0;H<Z;++H){let Y=J.getActiveUniform(Q,H),$=J.getUniformLocation(Q,Y.name);b5(Y,$,this)}let K=[],W=[];for(let H of this.seq)if(H.type===J.SAMPLER_2D_SHADOW||H.type===J.SAMPLER_CUBE_SHADOW||H.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(H);else W.push(H);if(K.length>0)this.seq=K.concat(W)}setValue(J,Q,Z,K){let W=this.map[Q];if(W!==void 0)W.setValue(J,Z,K)}setOptional(J,Q,Z){let K=Q[Z];if(K!==void 0)this.setValue(J,Z,K)}static upload(J,Q,Z,K){for(let W=0,H=Q.length;W!==H;++W){let Y=Q[W],$=Z[Y.id];if($.needsUpdate!==!1)Y.setValue(J,$.value,K)}}static seqWithValue(J,Q){let Z=[];for(let K=0,W=J.length;K!==W;++K){let H=J[K];if(H.id in Q)Z.push(H)}return Z}}function lH(J,Q,Z){let K=J.createShader(Q);return J.shaderSource(K,Z),J.compileShader(K),K}var h5=37297,x5=0;function g5(J,Q){let Z=J.split(`
`),K=[],W=Math.max(Q-6,0),H=Math.min(Q+6,Z.length);for(let Y=W;Y<H;Y++){let $=Y+1;K.push(`${$===Q?">":" "} ${$}: ${Z[Y]}`)}return K.join(`
`)}var dH=new n0;function p5(J){HJ._getMatrix(dH,HJ.workingColorSpace,J);let Q=`mat3( ${dH.elements.map((Z)=>Z.toFixed(4))} )`;switch(HJ.getTransfer(J)){case tZ:return[Q,"LinearTransferOETF"];case zJ:return[Q,"sRGBTransferOETF"];default:return m0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function uH(J,Q,Z){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),H=(J.getShaderInfoLog(Q)||"").trim();if(K&&H==="")return"";let Y=/ERROR: 0:(\d+)/.exec(H);if(Y){let $=parseInt(Y[1]);return Z.toUpperCase()+`

`+H+`

`+g5(J.getShaderSource(Q),$)}else return H}function m5(J,Q){let Z=p5(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l5={[$Z]:"Linear",[XZ]:"Reinhard",[UZ]:"Cineon",[GZ]:"ACESFilmic",[EZ]:"AgX",[qZ]:"Neutral",[NZ]:"Custom"};function d5(J,Q){let Z=l5[Q];if(Z===void 0)return m0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var LQ=new b;function u5(){HJ.getLuminanceCoefficients(LQ);let J=LQ.x.toFixed(4),Q=LQ.y.toFixed(4),Z=LQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function c5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($6).join(`
`)}function n5(J){let Q=[];for(let Z in J){let K=J[Z];if(K===!1)continue;Q.push("#define "+Z+" "+K)}return Q.join(`
`)}function s5(J,Q){let Z={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<K;W++){let H=J.getActiveAttrib(Q,W),Y=H.name,$=1;if(H.type===J.FLOAT_MAT2)$=2;if(H.type===J.FLOAT_MAT3)$=3;if(H.type===J.FLOAT_MAT4)$=4;Z[Y]={type:H.type,location:J.getAttribLocation(Q,Y),locationSize:$}}return Z}function $6(J){return J!==""}function cH(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function nH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var i5=/^[ \t]*#include +<([\w\d./]+)>/gm;function TK(J){return J.replace(i5,o5)}function o5(J,Q){let Z=a0[Q];if(Z===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return TK(Z)}var a5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sH(J){return J.replace(a5,r5)}function r5(J,Q,Z,K){let W="";for(let H=parseInt(Q);H<parseInt(Z);H++)W+=K.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return W}function iH(J){let Q=`precision ${J.precision} float;
	precision ${J.precision} int;
	precision ${J.precision} sampler2D;
	precision ${J.precision} samplerCube;
	precision ${J.precision} sampler3D;
	precision ${J.precision} sampler2DArray;
	precision ${J.precision} sampler2DShadow;
	precision ${J.precision} samplerCubeShadow;
	precision ${J.precision} sampler2DArrayShadow;
	precision ${J.precision} isampler2D;
	precision ${J.precision} isampler3D;
	precision ${J.precision} isamplerCube;
	precision ${J.precision} isampler2DArray;
	precision ${J.precision} usampler2D;
	precision ${J.precision} usampler3D;
	precision ${J.precision} usamplerCube;
	precision ${J.precision} usampler2DArray;
	`;if(J.precision==="highp")Q+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")Q+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")Q+=`
#define LOW_PRECISION`;return Q}var t5={[i7]:"SHADOWMAP_TYPE_PCF",[A7]:"SHADOWMAP_TYPE_VSM"};function e5(J){return t5[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JN={[k7]:"ENVMAP_MODE_REFRACTION"};function QN(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return JN[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ZN={[YH]:"ENVMAP_BLENDING_MULTIPLY",[$H]:"ENVMAP_BLENDING_MIX",[XH]:"ENVMAP_BLENDING_ADD"};function KN(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return ZN[J.combine]||"ENVMAP_BLENDING_NONE"}function WN(J,Q,Z,K){let W=J.getContext(),H=Z.defines,Y=Z.vertexShader,$=Z.fragmentShader,X=e5(Z),U=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=QN(Z),E=KN(Z),G=c5(Z),O=n5(H),R=W.createProgram(),I,F,q=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(I=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O].filter($6).join(`
`),I.length>0)I+=`
`;if(F=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O].filter($6).join(`
`),F.length>0)F+=`
`}else I=[iH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+N:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter($6).join(`
`),F=[iH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+U:"",Z.envMap?"#define "+N:"",Z.envMap?"#define "+E:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==H9?"#define TONE_MAPPING":"",Z.toneMapping!==H9?a0.tonemapping_pars_fragment:"",Z.toneMapping!==H9?d5("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",a0.colorspace_pars_fragment,m5("linearToOutputTexel",Z.outputColorSpace),u5(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter($6).join(`
`);if(Y=TK(Y),Y=cH(Y,Z),Y=nH(Y,Z),$=TK($),$=cH($,Z),$=nH($,Z),Y=sH(Y),$=sH($),Z.isRawShaderMaterial!==!0)q=`#version 300 es
`,I=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+I,F=["#define varying in",Z.glslVersion===ZK?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===ZK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let L=q+I+Y,A=q+F+$,_=lH(W,W.VERTEX_SHADER,L),P=lH(W,W.FRAGMENT_SHADER,A);if(W.attachShader(R,_),W.attachShader(R,P),Z.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function z(y){if(J.debug.checkShaderErrors){let C=W.getProgramInfoLog(R)||"",v=W.getShaderInfoLog(_)||"",l=W.getShaderInfoLog(P)||"",T=C.trim(),c=v.trim(),a=l.trim(),p=!0,$0=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(p=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,_,P);else{let n=uH(W,_,"vertex"),Q0=uH(W,P,"fragment");u0("WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+T+`
`+n+`
`+Q0)}else if(T!=="")m0("WebGLProgram: Program Info Log:",T);else if(c===""||a==="")$0=!1;if($0)y.diagnostics={runnable:p,programLog:T,vertexShader:{log:c,prefix:I},fragmentShader:{log:a,prefix:F}}}W.deleteShader(_),W.deleteShader(P),D=new X6(W,R),M=s5(W,R)}let D;this.getUniforms=function(){if(D===void 0)z(this);return D};let M;this.getAttributes=function(){if(M===void 0)z(this);return M};let w=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=W.getProgramParameter(R,h5);return w},this.destroy=function(){K.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=x5++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=_,this.fragmentShader=P,this}var HN=0;class EY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,Z){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new qY(J),Q.set(J,Z);return Z}}class qY{constructor(J){this.id=HN++,this.code=J,this.usedTimes=0}}function YN(J){return J===s9||J===e6||J===JQ}function $N(J,Q,Z,K,W,H){let Y=new e7,$=new EY,X=new Set,U=[],N=new Map,E=K.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(D){if(X.add(D),D===0)return"uv";return`uv${D}`}function R(D,M,w,y,C,v){let l=y.fog,T=C.geometry,c=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?y.environment:null,a=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,p=Q.get(D.envMap||c,a),$0=G[D.type],n=K.precision;if(D.precision!==null){if(n=K.getMaxPrecision(D.precision),n!==D.precision)m0("WebGLProgram.getParameters:",D.precision,"not supported, using",n,"instead.")}let Q0=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,G0=Q0!==void 0?Q0.length:0,A0=0;if(T.morphAttributes.position!==void 0)A0=1;if(T.morphAttributes.normal!==void 0)A0=2;if(T.morphAttributes.color!==void 0)A0=3;let h,o,Z0,W0;if($0){let _0=X9[$0];h=_0.vertexShader,o=_0.fragmentShader}else{h=D.vertexShader,o=D.fragmentShader;let _0=$.getVertexShaderStage(D),UJ=$.getFragmentShaderStage(D);$.update(D,_0,UJ),Z0=_0.id,W0=UJ.id}let X0=J.getRenderTarget(),i=J.state.buffers.depth.getReversed(),Y0=C.isInstancedMesh===!0,V0=C.isBatchedMesh===!0,N0=!!D.map,T0=!!D.matcap,p0=!!p,i0=p0&&p.isPMREMTexture===!0,qJ=!!D.aoMap,YJ=!!D.lightMap,DJ=!!D.bumpMap&&D.wireframe===!1,VJ=!!D.normalMap,fJ=!!D.displacementMap,dJ=!!D.emissiveMap,pJ=!!D.metalnessMap,uJ=!!D.roughnessMap,x=D.anisotropy>0,W8=D.clearcoat>0,$J=D.diffuseRoughness>0,vJ=D.dispersion>0,R0=D.retroreflectivity>0,QJ=D.iridescence>0,x0=D.sheen>0,d0=D.transmission>0,kJ=x&&!!D.anisotropyMap,k=W8&&!!D.clearcoatMap,B=W8&&!!D.clearcoatNormalMap,g=W8&&!!D.clearcoatRoughnessMap,H0=$J&&!!D.diffuseRoughnessMap,K0=QJ&&!!D.iridescenceMap,F0=QJ&&!!D.iridescenceThicknessMap,D0=x0&&!!D.sheenColorMap,s=x0&&!!D.sheenRoughnessMap,t=!!D.specularMap,O0=!!D.specularColorMap,j=!!D.specularIntensityMap,e=d0&&!!D.transmissionMap,r=d0&&!!D.thicknessMap,E0=!!D.gradientMap,q0=!!D.alphaMap,M0=D.alphaTest>0,w0=!!D.alphaHash,k0=!!D.extensions,I0=H9;if(D.toneMapped){if(X0===null||X0.isXRRenderTarget===!0)I0=J.toneMapping}let j0=i0?p.isCompressedCubeTexture?p.image[0].mipmaps:p.mipmaps:null,c0={shaderID:$0,shaderType:D.type,shaderName:D.name,vertexShader:h,fragmentShader:o,defines:D.defines,customVertexShaderID:Z0,customFragmentShaderID:W0,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:n,batching:V0,batchingColor:V0&&C._colorsTexture!==null,instancing:Y0,instancingColor:Y0&&C.instanceColor!==null,instancingMorph:Y0&&C.morphTexture!==null,outputColorSpace:X0===null?J.outputColorSpace:X0.isXRRenderTarget===!0?X0.texture.colorSpace:HJ.workingColorSpace,alphaToCoverage:!!D.alphaToCoverage,map:N0,matcap:T0,envMap:p0,envMapMode:p0&&p.mapping,envMapPMREM:i0,envMapMaxLod:i0?j0.length-1:null,envMapSize:i0?j0[0].width:null,aoMap:qJ,lightMap:YJ,bumpMap:DJ,normalMap:VJ,displacementMap:fJ,emissiveMap:dJ,normalMapObjectSpace:VJ&&D.normalMapType===OH,normalMapTangentSpace:VJ&&D.normalMapType===aZ,packedNormalMap:VJ&&D.normalMapType===aZ&&YN(D.normalMap.format),metalnessMap:pJ,roughnessMap:uJ,anisotropy:x,anisotropyMap:kJ,clearcoat:W8,clearcoatMap:k,clearcoatNormalMap:B,clearcoatRoughnessMap:g,diffuseRoughness:$J,diffuseRoughnessMap:H0,dispersion:vJ,retroreflection:R0,iridescence:QJ,iridescenceMap:K0,iridescenceThicknessMap:F0,sheen:x0,sheenColorMap:D0,sheenRoughnessMap:s,specularMap:t,specularColorMap:O0,specularIntensityMap:j,transmission:d0,transmissionMap:e,thicknessMap:r,gradientMap:E0,opaque:D.transparent===!1&&D.blending===c9&&D.alphaToCoverage===!1,alphaMap:q0,alphaTest:M0,alphaHash:w0,combine:D.combine,mapUv:N0&&O(D.map.channel),aoMapUv:qJ&&O(D.aoMap.channel),lightMapUv:YJ&&O(D.lightMap.channel),bumpMapUv:DJ&&O(D.bumpMap.channel),normalMapUv:VJ&&O(D.normalMap.channel),displacementMapUv:fJ&&O(D.displacementMap.channel),emissiveMapUv:dJ&&O(D.emissiveMap.channel),metalnessMapUv:pJ&&O(D.metalnessMap.channel),roughnessMapUv:uJ&&O(D.roughnessMap.channel),anisotropyMapUv:kJ&&O(D.anisotropyMap.channel),clearcoatMapUv:k&&O(D.clearcoatMap.channel),clearcoatNormalMapUv:B&&O(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&O(D.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:H0&&O(D.diffuseRoughnessMap.channel),iridescenceMapUv:K0&&O(D.iridescenceMap.channel),iridescenceThicknessMapUv:F0&&O(D.iridescenceThicknessMap.channel),sheenColorMapUv:D0&&O(D.sheenColorMap.channel),sheenRoughnessMapUv:s&&O(D.sheenRoughnessMap.channel),specularMapUv:t&&O(D.specularMap.channel),specularColorMapUv:O0&&O(D.specularColorMap.channel),specularIntensityMapUv:j&&O(D.specularIntensityMap.channel),transmissionMapUv:e&&O(D.transmissionMap.channel),thicknessMapUv:r&&O(D.thicknessMap.channel),alphaMapUv:q0&&O(D.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(VJ||x),vertexNormals:!!T.attributes.normal,vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!T.attributes.uv&&(N0||q0),fog:!!l,useFog:D.fog===!0,fogExp2:!!l&&l.isFogExp2,flatShading:D.wireframe===!1&&(D.flatShading===!0||T.attributes.normal===void 0&&VJ===!1&&(D.isMeshLambertMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isMeshPhysicalMaterial)),sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:i,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:G0,morphTextureStride:A0,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:v.filter((_0)=>_0.texture!==null).length,numClippingPlanes:H.numPlanes,numClipIntersection:H.numIntersection,dithering:D.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:I0,decodeVideoTexture:N0&&D.map.isVideoTexture===!0&&HJ.getTransfer(D.map.colorSpace)===zJ,decodeVideoTextureEmissive:dJ&&D.emissiveMap.isVideoTexture===!0&&HJ.getTransfer(D.emissiveMap.colorSpace)===zJ,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===F8,flipSided:D.side===q8,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:k0&&D.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(k0&&D.extensions.multiDraw===!0||V0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return c0.vertexUv1s=X.has(1),c0.vertexUv2s=X.has(2),c0.vertexUv3s=X.has(3),X.clear(),c0}function I(D){let M=[];if(D.shaderID)M.push(D.shaderID);else M.push(D.customVertexShaderID),M.push(D.customFragmentShaderID);if(D.defines!==void 0)for(let w in D.defines)M.push(w),M.push(D.defines[w]);if(D.isRawShaderMaterial===!1)F(M,D),q(M,D),M.push(J.outputColorSpace);return M.push(D.customProgramCacheKey),M.join()}function F(D,M){D.push(M.precision),D.push(M.outputColorSpace),D.push(M.envMapMode),D.push(M.envMapPMREM),D.push(M.envMapMaxLod),D.push(M.envMapSize),D.push(M.mapUv),D.push(M.alphaMapUv),D.push(M.lightMapUv),D.push(M.aoMapUv),D.push(M.bumpMapUv),D.push(M.normalMapUv),D.push(M.displacementMapUv),D.push(M.emissiveMapUv),D.push(M.metalnessMapUv),D.push(M.roughnessMapUv),D.push(M.anisotropyMapUv),D.push(M.clearcoatMapUv),D.push(M.clearcoatNormalMapUv),D.push(M.clearcoatRoughnessMapUv),D.push(M.diffuseRoughnessMapUv),D.push(M.iridescenceMapUv),D.push(M.iridescenceThicknessMapUv),D.push(M.sheenColorMapUv),D.push(M.sheenRoughnessMapUv),D.push(M.specularMapUv),D.push(M.specularColorMapUv),D.push(M.specularIntensityMapUv),D.push(M.transmissionMapUv),D.push(M.thicknessMapUv),D.push(M.combine),D.push(M.fogExp2),D.push(M.sizeAttenuation),D.push(M.morphTargetsCount),D.push(M.numSunLights),D.push(M.numDirLights),D.push(M.numPointLights),D.push(M.numSpotLights),D.push(M.numSpotLightMaps),D.push(M.numHemiLights),D.push(M.numRectAreaLights),D.push(M.numSunLightShadows),D.push(M.numDirLightShadows),D.push(M.numPointLightShadows),D.push(M.numSpotLightShadows),D.push(M.numSpotLightShadowsWithMaps),D.push(M.numLightProbes),D.push(M.numLightProbeGrids),D.push(M.shadowMapType),D.push(M.toneMapping),D.push(M.numClippingPlanes),D.push(M.numClipIntersection),D.push(M.depthPacking)}function q(D,M){if(Y.disableAll(),M.instancing)Y.enable(0);if(M.instancingColor)Y.enable(1);if(M.instancingMorph)Y.enable(2);if(M.matcap)Y.enable(3);if(M.envMap)Y.enable(4);if(M.normalMapObjectSpace)Y.enable(5);if(M.normalMapTangentSpace)Y.enable(6);if(M.clearcoat)Y.enable(7);if(M.iridescence)Y.enable(8);if(M.alphaTest)Y.enable(9);if(M.vertexColors)Y.enable(10);if(M.vertexAlphas)Y.enable(11);if(M.vertexUv1s)Y.enable(12);if(M.vertexUv2s)Y.enable(13);if(M.vertexUv3s)Y.enable(14);if(M.vertexTangents)Y.enable(15);if(M.anisotropy)Y.enable(16);if(M.alphaHash)Y.enable(17);if(M.batching)Y.enable(18);if(M.dispersion)Y.enable(19);if(M.retroreflection)Y.enable(24);if(M.diffuseRoughness)Y.enable(25);if(M.batchingColor)Y.enable(20);if(M.gradientMap)Y.enable(21);if(M.packedNormalMap)Y.enable(22);if(M.vertexNormals)Y.enable(23);if(D.push(Y.mask),Y.disableAll(),M.fog)Y.enable(0);if(M.useFog)Y.enable(1);if(M.flatShading)Y.enable(2);if(M.logarithmicDepthBuffer)Y.enable(3);if(M.reversedDepthBuffer)Y.enable(4);if(M.skinning)Y.enable(5);if(M.morphTargets)Y.enable(6);if(M.morphNormals)Y.enable(7);if(M.morphColors)Y.enable(8);if(M.premultipliedAlpha)Y.enable(9);if(M.shadowMapEnabled)Y.enable(10);if(M.doubleSided)Y.enable(11);if(M.flipSided)Y.enable(12);if(M.useDepthPacking)Y.enable(13);if(M.dithering)Y.enable(14);if(M.transmission)Y.enable(15);if(M.sheen)Y.enable(16);if(M.opaque)Y.enable(17);if(M.pointsUvs)Y.enable(18);if(M.decodeVideoTexture)Y.enable(19);if(M.decodeVideoTextureEmissive)Y.enable(20);if(M.alphaToCoverage)Y.enable(21);if(M.numLightProbeGrids>0)Y.enable(22);if(M.hasPositionAttribute)Y.enable(23);D.push(Y.mask)}function L(D){let M=G[D.type],w;if(M){let y=X9[M];w=kH.clone(y.uniforms)}else w=D.uniforms;return w}function A(D,M){let w=N.get(M);if(w!==void 0)++w.usedTimes;else w=new WN(J,M,D,W),U.push(w),N.set(M,w);return w}function _(D){if(--D.usedTimes===0){let M=U.indexOf(D);U[M]=U[U.length-1],U.pop(),N.delete(D.cacheKey),D.destroy()}}function P(D){$.remove(D)}function z(){$.dispose()}return{getParameters:R,getProgramCacheKey:I,getUniforms:L,acquireProgram:A,releaseProgram:_,releaseShaderCache:P,programs:U,dispose:z}}function XN(){let J=new WeakMap;function Q(Y){return J.has(Y)}function Z(Y){let $=J.get(Y);if($===void 0)$={},J.set(Y,$);return $}function K(Y){J.delete(Y)}function W(Y,$,X){J.get(Y)[$]=X}function H(){J=new WeakMap}return{has:Q,get:Z,remove:K,update:W,dispose:H}}function UN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function oH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function aH(){let J=[],Q=0,Z=[],K=[],W=[];function H(){Q=0,Z.length=0,K.length=0,W.length=0}function Y(G){let O=0;if(G.isInstancedMesh)O+=2;if(G.isSkinnedMesh)O+=1;return O}function $(G,O,R,I,F,q){let L=J[Q];if(L===void 0)L={id:G.id,object:G,geometry:O,material:R,materialVariant:Y(G),groupOrder:I,renderOrder:G.renderOrder,z:F,group:q},J[Q]=L;else L.id=G.id,L.object=G,L.geometry=O,L.material=R,L.materialVariant=Y(G),L.groupOrder=I,L.renderOrder=G.renderOrder,L.z=F,L.group=q;return Q++,L}function X(G,O,R,I,F,q,L){if(L.reversedDepth===!0)F=-F;let A=$(G,O,R,I,F,q);if(R.transmission>0)K.push(A);else if(R.transparent===!0)W.push(A);else Z.push(A)}function U(G,O,R,I,F,q){let L=$(G,O,R,I,F,q);if(R.transmission>0)K.unshift(L);else if(R.transparent===!0)W.unshift(L);else Z.unshift(L)}function N(G,O){if(Z.length>1)Z.sort(G||UN);if(K.length>1)K.sort(O||oH);if(W.length>1)W.sort(O||oH)}function E(){for(let G=Q,O=J.length;G<O;G++){let R=J[G];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:Z,transmissive:K,transparent:W,init:H,push:X,unshift:U,finish:E,sort:N}}function GN(){let J=new WeakMap;function Q(K,W){let H=J.get(K),Y;if(H===void 0)Y=new aH,J.set(K,[Y]);else if(W>=H.length)Y=new aH,H.push(Y);else Y=H[W];return Y}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function NN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={direction:new b,color:new XJ};break;case"SpotLight":Z={position:new b,direction:new b,color:new XJ,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new b,color:new XJ,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new b,skyColor:new XJ,groundColor:new XJ};break;case"RectAreaLight":Z={color:new XJ,position:new b,halfWidth:new b,halfHeight:new b};break}return J[Q.id]=Z,Z}}}function EN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var qN=0;function FN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function ON(J){let Q=new NN,Z=EN(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)K.probe.push(new b);let W=new b,H=new JJ,Y=new JJ;function $(U){let N=0,E=0,G=0;for(let v=0;v<9;v++)K.probe[v].set(0,0,0);let O=0,R=0,I=0,F=0,q=0,L=0,A=0,_=0,P=0,z=0,D=0,M=0,w=0,y=0;U.sort(FN);for(let v=0,l=U.length;v<l;v++){let T=U[v],c=T.color,a=T.intensity,p=T.distance,$0=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===s9)$0=T.shadow.map.texture;else $0=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)N+=c.r*a,E+=c.g*a,G+=c.b*a;else if(T.isLightProbe){for(let n=0;n<9;n++)K.probe[n].addScaledVector(T.sh.coefficients[n],a);y++}else if(T.isSunLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q0=T.shadow,G0=Z.get(T);G0.shadowIntensity=Q0.intensity,G0.shadowBias=Q0.bias,G0.shadowNormalBias=Q0.normalBias,G0.shadowRadius=Q0.radius,G0.shadowMapSize.copy(Q0.mapSize).multiply(Q0.getFrameExtents()),K.sunShadow[R]=G0,K.sunShadowMap[R]=$0;let A0=Q0.getViewportCount();for(let h=0;h<A0;h++)K.sunShadowMatrix[I+h]=Q0.getMatrix(h),K.sunShadowCascade[I+h]=Q0._cascadeData[h];I+=A0,R++}K.sun[O]=n,O++}else if(T.isDirectionalLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Q0=T.shadow,G0=Z.get(T);G0.shadowIntensity=Q0.intensity,G0.shadowBias=Q0.bias,G0.shadowNormalBias=Q0.normalBias,G0.shadowRadius=Q0.radius,G0.shadowMapSize=Q0.mapSize,K.directionalShadow[F]=G0,K.directionalShadowMap[F]=$0,K.directionalShadowMatrix[F]=T.shadow.matrix,P++}K.directional[F]=n,F++}else if(T.isSpotLight){let n=Q.get(T);n.position.setFromMatrixPosition(T.matrixWorld),n.color.copy(c).multiplyScalar(a),n.distance=p,n.coneCos=Math.cos(T.angle),n.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),n.decay=T.decay,K.spot[L]=n;let Q0=T.shadow;if(T.map){if(K.spotLightMap[M]=T.map,M++,Q0.updateMatrices(T),T.castShadow)w++}if(K.spotLightMatrix[L]=Q0.matrix,T.castShadow){let G0=Z.get(T);G0.shadowIntensity=Q0.intensity,G0.shadowBias=Q0.bias,G0.shadowNormalBias=Q0.normalBias,G0.shadowRadius=Q0.radius,G0.shadowMapSize=Q0.mapSize,K.spotShadow[L]=G0,K.spotShadowMap[L]=$0,D++}L++}else if(T.isRectAreaLight){let n=Q.get(T);n.color.copy(c).multiplyScalar(a),n.halfWidth.set(T.width*0.5,0,0),n.halfHeight.set(0,T.height*0.5,0),K.rectArea[A]=n,A++}else if(T.isPointLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),n.distance=T.distance,n.decay=T.decay,T.castShadow){let Q0=T.shadow,G0=Z.get(T);G0.shadowIntensity=Q0.intensity,G0.shadowBias=Q0.bias,G0.shadowNormalBias=Q0.normalBias,G0.shadowRadius=Q0.radius,G0.shadowMapSize=Q0.mapSize,G0.shadowCameraNear=Q0.camera.near,G0.shadowCameraFar=Q0.camera.far,K.pointShadow[q]=G0,K.pointShadowMap[q]=$0,K.pointShadowMatrix[q]=T.shadow.matrix,z++}K.point[q]=n,q++}else if(T.isHemisphereLight){let n=Q.get(T);n.skyColor.copy(T.color).multiplyScalar(a),n.groundColor.copy(T.groundColor).multiplyScalar(a),K.hemi[_]=n,_++}}if(A>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=z0.LTC_FLOAT_1,K.rectAreaLTC2=z0.LTC_FLOAT_2;else K.rectAreaLTC1=z0.LTC_HALF_1,K.rectAreaLTC2=z0.LTC_HALF_2;K.ambient[0]=N,K.ambient[1]=E,K.ambient[2]=G;let C=K.hash;if(C.sunLength!==O||C.directionalLength!==F||C.pointLength!==q||C.spotLength!==L||C.rectAreaLength!==A||C.hemiLength!==_||C.numSunShadows!==R||C.numDirectionalShadows!==P||C.numPointShadows!==z||C.numSpotShadows!==D||C.numSpotMaps!==M||C.numLightProbes!==y)K.sun.length=O,K.directional.length=F,K.spot.length=L,K.rectArea.length=A,K.point.length=q,K.hemi.length=_,K.sunShadow.length=R,K.sunShadowMap.length=R,K.sunShadowMatrix.length=I,K.sunShadowCascade.length=I,K.directionalShadow.length=P,K.directionalShadowMap.length=P,K.directionalShadowMatrix.length=P,K.pointShadow.length=z,K.pointShadowMap.length=z,K.pointShadowMatrix.length=z,K.spotShadow.length=D,K.spotShadowMap.length=D,K.spotLightMatrix.length=D+M-w,K.spotLightMap.length=M,K.numSpotLightShadowsWithMaps=w,K.numLightProbes=y,C.sunLength=O,C.directionalLength=F,C.pointLength=q,C.spotLength=L,C.rectAreaLength=A,C.hemiLength=_,C.numSunShadows=R,C.numDirectionalShadows=P,C.numPointShadows=z,C.numSpotShadows=D,C.numSpotMaps=M,C.numLightProbes=y,K.version=qN++}function X(U,N){let E=0,G=0,O=0,R=0,I=0,F=0,q=N.matrixWorldInverse;for(let L=0,A=U.length;L<A;L++){let _=U[L];if(_.isSunLight){let P=K.sun[E];P.direction.setFromMatrixPosition(_.matrixWorld),P.direction.transformDirection(q),E++}else if(_.isDirectionalLight){let P=K.directional[G];P.direction.setFromMatrixPosition(_.matrixWorld),W.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(W),P.direction.transformDirection(q),G++}else if(_.isSpotLight){let P=K.spot[R];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(q),P.direction.setFromMatrixPosition(_.matrixWorld),W.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(W),P.direction.transformDirection(q),R++}else if(_.isRectAreaLight){let P=K.rectArea[I];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(q),Y.identity(),H.copy(_.matrixWorld),H.premultiply(q),Y.extractRotation(H),P.halfWidth.set(_.width*0.5,0,0),P.halfHeight.set(0,_.height*0.5,0),P.halfWidth.applyMatrix4(Y),P.halfHeight.applyMatrix4(Y),I++}else if(_.isPointLight){let P=K.point[O];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(q),O++}else if(_.isHemisphereLight){let P=K.hemi[F];P.direction.setFromMatrixPosition(_.matrixWorld),P.direction.transformDirection(q),F++}}}return{setup:$,setupView:X,state:K}}function rH(J){let Q=new ON(J),Z=[],K=[],W=[];function H(E){N.camera=E,Z.length=0,K.length=0,W.length=0}function Y(E){if(E.isLightProbeGrid)W.push(E);else Z.push(E)}function $(E){K.push(E)}function X(){Q.setup(Z),W.sort((E,G)=>E.priority-G.priority||E.id-G.id)}function U(E){Q.setupView(Z,E)}let N={lightsArray:Z,shadowsArray:K,lightProbeGridArray:W,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:H,state:N,setupLights:X,setupLightsView:U,pushLight:Y,pushShadow:$}}function DN(J){let Q=new WeakMap;function Z(W,H=0){let Y=Q.get(W),$;if(Y===void 0)$=new rH(J),Q.set(W,[$]);else if(H>=Y.length)$=new rH(J),Y.push($);else $=Y[H];return $}function K(){Q=new WeakMap}return{get:Z,dispose:K}}var RN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,MN=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,LN=[new b(1,0,0),new b(-1,0,0),new b(0,1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1)],VN=[new b(0,-1,0),new b(0,-1,0),new b(0,0,1),new b(0,0,-1),new b(0,-1,0),new b(0,-1,0)],tH=new JJ,Y6=new b,CK=new b;function BN(J,Q,Z){let K=new x8,W=new l0,H=new l0,Y=new BJ,$=new NK,X=new EK,U={},N=Z.maxTextureSize,E={[z7]:q8,[q8]:z7,[F8]:F8},G=new lJ({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new l0},radius:{value:4}},vertexShader:RN,fragmentShader:MN}),O=G.clone();O.defines.HORIZONTAL_PASS=1;let R=new Y8;R.setAttribute("position",new iJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let I=new jJ(R,G),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i7;let q=this.type;this.render=function(z,D,M){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(z.length===0)return;if(this.type===jW)m0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i7;let w=J.getRenderTarget(),y=J.getActiveCubeFace(),C=J.getActiveMipmapLevel(),v=J.state;if(v.setBlending(u9),v.buffers.depth.getReversed()===!0)v.buffers.color.setClear(0,0,0,0);else v.buffers.color.setClear(1,1,1,1);v.buffers.depth.setTest(!0),v.setScissorTest(!1);let l=q!==this.type;if(l)D.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((c)=>c.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,c=z.length;T<c;T++){let a=z[T],p=a.shadow;if(p===void 0){m0("WebGLShadowMap:",a,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;W.copy(p.mapSize);let $0=p.getFrameExtents();if(W.multiply($0),H.copy(p.mapSize),W.x>N||W.y>N){if(W.x>N)H.x=Math.floor(N/$0.x),W.x=H.x*$0.x,p.mapSize.x=H.x;if(W.y>N)H.y=Math.floor(N/$0.y),W.y=H.y*$0.y,p.mapSize.y=H.y}let n=J.state.buffers.depth.getReversed();if(p.camera._reversedDepth=n,p.map===null||l===!0){if(p.map!==null){if(p.map.depthTexture!==null)p.map.depthTexture.dispose(),p.map.depthTexture=null;p.map.dispose()}if(this.type===A7){if(a.isPointLight){m0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}p.map=new SJ(W.x,W.y,{format:s9,type:P8,minFilter:K8,magFilter:K8,generateMipmaps:!1}),p.map.texture.name=a.name+".shadowMap",p.map.depthTexture=new p8(W.x,W.y,S8),p.map.depthTexture.name=a.name+".shadowMapDepth",p.map.depthTexture.format=w7,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o8,p.map.depthTexture.magFilter=o8}else{if(a.isPointLight)p.map=new S7(W.x),p.map.depthTexture=new EQ(W.x,g8);else p.map=new SJ(W.x,W.y),p.map.depthTexture=new p8(W.x,W.y,g8);if(p.map.depthTexture.name=a.name+".shadowMap",p.map.depthTexture.format=w7,this.type===i7)p.map.depthTexture.compareFunction=n?JK:eZ,p.map.depthTexture.minFilter=K8,p.map.depthTexture.magFilter=K8;else p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=o8,p.map.depthTexture.magFilter=o8}p.camera.updateProjectionMatrix()}if(p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==W.x||p.map.height!==W.y))p.map.setSize(W.x,W.y);let Q0=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();if(a.isPointLight!==!0)p.updateMatrices(a,M);let G0=(p.camera.layers.mask&4294967294)!==0?p.camera.layers:M.layers;for(let A0=0;A0<Q0;A0++){let h=p.getCamera(A0);if(a.isPointLight){let{camera:o,matrix:Z0}=p,W0=a.distance||o.far;if(W0!==o.far)o.far=W0,o.updateProjectionMatrix();Y6.setFromMatrixPosition(a.matrixWorld),o.position.copy(Y6),CK.copy(o.position),CK.add(LN[A0]),o.up.copy(VN[A0]),o.lookAt(CK),o.updateMatrixWorld(),Z0.makeTranslation(-Y6.x,-Y6.y,-Y6.z),tH.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse),p._frustum.setFromProjectionMatrix(tH,o.coordinateSystem,o.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)J.setRenderTarget(p.map,A0),J.clear();else{if(A0===0)J.setRenderTarget(p.map),J.clear();let o=p.getViewport(A0);Y.set(H.x*o.x,H.y*o.y,H.x*o.z,H.y*o.w),v.viewport(Y)}K=p.getFrustum(A0),_(D,M,h,a,G0,this.type)}if(p.isPointLightShadow!==!0&&this.type===A7)L(p,M);p.needsUpdate=!1}q=this.type,F.needsUpdate=!1,J.setRenderTarget(w,y,C)};function L(z,D){let M=Q.update(I);if(G.defines.VSM_SAMPLES!==z.blurSamples)G.defines.VSM_SAMPLES=z.blurSamples,O.defines.VSM_SAMPLES=z.blurSamples,G.needsUpdate=!0,O.needsUpdate=!0;if(z.mapPass===null)z.mapPass=new SJ(W.x,W.y,{format:s9,type:P8});else if(z.mapPass.width!==z.map.width||z.mapPass.height!==z.map.height)z.mapPass.setSize(z.map.width,z.map.height);G.uniforms.shadow_pass.value=z.map.depthTexture,G.uniforms.resolution.value.set(z.map.width,z.map.height),G.uniforms.radius.value=z.radius,J.setRenderTarget(z.mapPass),J.clear(),J.renderBufferDirect(D,null,M,G,I,null),O.uniforms.shadow_pass.value=z.mapPass.texture,O.uniforms.resolution.value.set(z.map.width,z.map.height),O.uniforms.radius.value=z.radius,J.setRenderTarget(z.map),J.clear(),J.renderBufferDirect(D,null,M,O,I,null)}function A(z,D,M,w){let y=null,C=M.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(C!==void 0)y=C;else if(y=M.isPointLight===!0?X:$,J.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let v=y.uuid,l=D.uuid,T=U[v];if(T===void 0)T={},U[v]=T;let c=T[l];if(c===void 0)c=y.clone(),T[l]=c,D.addEventListener("dispose",P);y=c}if(y.visible=D.visible,y.wireframe=D.wireframe,w===A7)y.side=D.shadowSide!==null?D.shadowSide:D.side;else y.side=D.shadowSide!==null?D.shadowSide:E[D.side];if(y.alphaMap=D.alphaMap,y.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,y.map=D.map,y.clipShadows=D.clipShadows,y.clippingPlanes=D.clippingPlanes,y.clipIntersection=D.clipIntersection,y.displacementMap=D.displacementMap,y.displacementScale=D.displacementScale,y.displacementBias=D.displacementBias,y.wireframeLinewidth=D.wireframeLinewidth,y.linewidth=D.linewidth,M.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let v=J.properties.get(y);v.light=M}return y}function _(z,D,M,w,y,C){if(z.visible===!1)return;if(z.layers.test(y)&&(z.isMesh||z.isLine||z.isPoints)){if((z.castShadow||z.receiveShadow&&C===A7)&&(!z.frustumCulled||z.intersectsFrustum(K))){z.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,z.matrixWorld);let T=Q.update(z),c=z.material;if(Array.isArray(c)){let a=T.groups;for(let p=0,$0=a.length;p<$0;p++){let n=a[p],Q0=c[n.materialIndex];if(Q0&&Q0.visible){let G0=A(z,Q0,w,C);z.onBeforeShadow(J,z,D,M,T,G0,n),J.renderBufferDirect(M,null,T,G0,z,n),z.onAfterShadow(J,z,D,M,T,G0,n)}}}else if(c.visible){let a=A(z,c,w,C);z.onBeforeShadow(J,z,D,M,T,a,null),J.renderBufferDirect(M,null,T,a,z,null),z.onAfterShadow(J,z,D,M,T,a,null)}}}let l=z.children;for(let T=0,c=l.length;T<c;T++)_(l[T],D,M,w,y,C)}function P(z){z.target.removeEventListener("dispose",P);for(let M in U){let w=U[M],y=z.target.uuid;if(y in w)w[y].dispose(),delete w[y]}}}function IN(J,Q){function Z(){let j=!1,e=new BJ,r=null,E0=new BJ(0,0,0,0);return{setMask:function(q0){if(r!==q0&&!j)J.colorMask(q0,q0,q0,q0),r=q0},setLocked:function(q0){j=q0},setClear:function(q0,M0,w0,k0,I0){if(I0===!0)q0*=k0,M0*=k0,w0*=k0;if(e.set(q0,M0,w0,k0),E0.equals(e)===!1)J.clearColor(q0,M0,w0,k0),E0.copy(e)},reset:function(){j=!1,r=null,E0.set(-1,0,0,0)}}}function K(){let j=!1,e=!1,r=null,E0=null,q0=null;return{setReversed:function(M0){if(e!==M0){let w0=Q.get("EXT_clip_control");if(M0)w0.clipControlEXT(w0.LOWER_LEFT_EXT,w0.ZERO_TO_ONE_EXT);else w0.clipControlEXT(w0.LOWER_LEFT_EXT,w0.NEGATIVE_ONE_TO_ONE_EXT);e=M0;let k0=q0;q0=null,this.setClear(k0)}},getReversed:function(){return e},setTest:function(M0){if(M0)i(J.DEPTH_TEST);else Y0(J.DEPTH_TEST)},setMask:function(M0){if(r!==M0&&!j)J.depthMask(M0),r=M0},setFunc:function(M0){if(e)M0=AH[M0];if(E0!==M0){switch(M0){case eW:J.depthFunc(J.NEVER);break;case JH:J.depthFunc(J.ALWAYS);break;case QH:J.depthFunc(J.LESS);break;case YZ:J.depthFunc(J.LEQUAL);break;case ZH:J.depthFunc(J.EQUAL);break;case KH:J.depthFunc(J.GEQUAL);break;case WH:J.depthFunc(J.GREATER);break;case HH:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}E0=M0}},setLocked:function(M0){j=M0},setClear:function(M0){if(q0!==M0){if(q0=M0,e)M0=1-M0;J.clearDepth(M0)}},reset:function(){j=!1,r=null,E0=null,q0=null,e=!1}}}function W(){let j=!1,e=null,r=null,E0=null,q0=null,M0=null,w0=null,k0=null,I0=null;return{setTest:function(j0){if(!j)if(j0)i(J.STENCIL_TEST);else Y0(J.STENCIL_TEST)},setMask:function(j0){if(e!==j0&&!j)J.stencilMask(j0),e=j0},setFunc:function(j0,c0,_0){if(r!==j0||E0!==c0||q0!==_0)J.stencilFunc(j0,c0,_0),r=j0,E0=c0,q0=_0},setOp:function(j0,c0,_0){if(M0!==j0||w0!==c0||k0!==_0)J.stencilOp(j0,c0,_0),M0=j0,w0=c0,k0=_0},setLocked:function(j0){j=j0},setClear:function(j0){if(I0!==j0)J.clearStencil(j0),I0=j0},reset:function(){j=!1,e=null,r=null,E0=null,q0=null,M0=null,w0=null,k0=null,I0=null}}}let H=new Z,Y=new K,$=new W,X={},U=new WeakMap,N={},E={},G={},O=new WeakMap,R=[],I=null,F=!1,q=null,L=null,A=null,_=null,P=null,z=null,D=null,M=new XJ(0,0,0),w=0,y=!1,C=null,v=null,l=null,T=null,c=null,a=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),p=!1,$0=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)$0=parseFloat(/^WebGL (\d)/.exec(n)[1]),p=$0>=1;else if(n.indexOf("OpenGL ES")!==-1)$0=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),p=$0>=2;let Q0=null,G0={},A0=J.getParameter(J.SCISSOR_BOX),h=J.getParameter(J.VIEWPORT),o=new BJ().fromArray(A0),Z0=new BJ().fromArray(h);function W0(j,e,r,E0){let q0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(j,M0),J.texParameteri(j,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(j,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let w0=0;w0<r;w0++)if(j===J.TEXTURE_3D||j===J.TEXTURE_2D_ARRAY)J.texImage3D(e,0,J.RGBA,1,1,E0,0,J.RGBA,J.UNSIGNED_BYTE,q0);else J.texImage2D(e+w0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,q0);return M0}let X0={};X0[J.TEXTURE_2D]=W0(J.TEXTURE_2D,J.TEXTURE_2D,1),X0[J.TEXTURE_CUBE_MAP]=W0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),X0[J.TEXTURE_2D_ARRAY]=W0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),X0[J.TEXTURE_3D]=W0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),H.setClear(0,0,0,1),Y.setClear(1),$.setClear(0),i(J.DEPTH_TEST),Y.setFunc(YZ),DJ(!1),VJ(ZZ),i(J.CULL_FACE),qJ(u9);function i(j){if(N[j]!==!0)J.enable(j),N[j]=!0}function Y0(j){if(N[j]!==!1)J.disable(j),N[j]=!1}function V0(j,e){if(G[j]!==e){if(J.bindFramebuffer(j,e),G[j]=e,j===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=e;if(j===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=e;return!0}return!1}function N0(j,e){let r=R,E0=!1;if(j){if(r=O.get(e),r===void 0)r=[],O.set(e,r);let q0=j.textures;if(r.length!==q0.length||r[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,w0=q0.length;M0<w0;M0++)r[M0]=J.COLOR_ATTACHMENT0+M0;r.length=q0.length,E0=!0}}else if(r[0]!==J.BACK)r[0]=J.BACK,E0=!0;if(E0)J.drawBuffers(r)}function T0(j){if(I!==j)return J.useProgram(j),I=j,!0;return!1}let p0={[P7]:J.FUNC_ADD,[yW]:J.FUNC_SUBTRACT,[fW]:J.FUNC_REVERSE_SUBTRACT};p0[bW]=J.MIN,p0[hW]=J.MAX;let i0={[xW]:J.ZERO,[gW]:J.ONE,[pW]:J.SRC_COLOR,[lW]:J.SRC_ALPHA,[iW]:J.SRC_ALPHA_SATURATE,[nW]:J.DST_COLOR,[uW]:J.DST_ALPHA,[mW]:J.ONE_MINUS_SRC_COLOR,[dW]:J.ONE_MINUS_SRC_ALPHA,[sW]:J.ONE_MINUS_DST_COLOR,[cW]:J.ONE_MINUS_DST_ALPHA,[oW]:J.CONSTANT_COLOR,[aW]:J.ONE_MINUS_CONSTANT_COLOR,[rW]:J.CONSTANT_ALPHA,[tW]:J.ONE_MINUS_CONSTANT_ALPHA};function qJ(j,e,r,E0,q0,M0,w0,k0,I0,j0){if(j===u9){if(F===!0)Y0(J.BLEND),F=!1;return}if(F===!1)i(J.BLEND),F=!0;if(j!==vW){if(j!==q||j0!==y){if(L!==P7||P!==P7)J.blendEquation(J.FUNC_ADD),L=P7,P=P7;if(j0)switch(j){case c9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case KZ:J.blendFunc(J.ONE,J.ONE);break;case WZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case HZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:u0("WebGLState: Invalid blending: ",j);break}else switch(j){case c9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case KZ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case WZ:u0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case HZ:u0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:u0("WebGLState: Invalid blending: ",j);break}A=null,_=null,z=null,D=null,M.set(0,0,0),w=0,q=j,y=j0}return}if(q0=q0||e,M0=M0||r,w0=w0||E0,e!==L||q0!==P)J.blendEquationSeparate(p0[e],p0[q0]),L=e,P=q0;if(r!==A||E0!==_||M0!==z||w0!==D)J.blendFuncSeparate(i0[r],i0[E0],i0[M0],i0[w0]),A=r,_=E0,z=M0,D=w0;if(k0.equals(M)===!1||I0!==w)J.blendColor(k0.r,k0.g,k0.b,I0),M.copy(k0),w=I0;q=j,y=!1}function YJ(j,e){j.side===F8?Y0(J.CULL_FACE):i(J.CULL_FACE);let r=j.side===q8;if(e)r=!r;DJ(r),j.blending===c9&&j.transparent===!1?qJ(u9):qJ(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),Y.setFunc(j.depthFunc),Y.setTest(j.depthTest),Y.setMask(j.depthWrite),H.setMask(j.colorWrite);let E0=j.stencilWrite;if($.setTest(E0),E0)$.setMask(j.stencilWriteMask),$.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),$.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass);dJ(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?i(J.SAMPLE_ALPHA_TO_COVERAGE):Y0(J.SAMPLE_ALPHA_TO_COVERAGE)}function DJ(j){if(C!==j){if(j)J.frontFace(J.CW);else J.frontFace(J.CCW);C=j}}function VJ(j){if(j!==wW){if(i(J.CULL_FACE),j!==v)if(j===ZZ)J.cullFace(J.BACK);else if(j===SW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else Y0(J.CULL_FACE);v=j}function fJ(j){if(j!==l){if(p)J.lineWidth(j);l=j}}function dJ(j,e,r){if(j){if(i(J.POLYGON_OFFSET_FILL),T!==e||c!==r){if(T=e,c=r,Y.getReversed())e=-e,r=-r;J.polygonOffset(e,r)}}else Y0(J.POLYGON_OFFSET_FILL)}function pJ(j){if(j)i(J.SCISSOR_TEST);else Y0(J.SCISSOR_TEST)}function uJ(j){if(j===void 0)j=J.TEXTURE0+a-1;if(Q0!==j)J.activeTexture(j),Q0=j}function x(j,e,r){if(r===void 0)if(Q0===null)r=J.TEXTURE0+a-1;else r=Q0;let E0=G0[r];if(E0===void 0)E0={type:void 0,texture:void 0},G0[r]=E0;if(E0.type!==j||E0.texture!==e){if(Q0!==r)J.activeTexture(r),Q0=r;J.bindTexture(j,e||X0[j]),E0.type=j,E0.texture=e}}function W8(){let j=G0[Q0];if(j!==void 0&&j.type!==void 0)J.bindTexture(j.type,null),j.type=void 0,j.texture=void 0}function $J(){try{J.compressedTexImage2D(...arguments)}catch(j){u0("WebGLState:",j)}}function vJ(){try{J.compressedTexImage3D(...arguments)}catch(j){u0("WebGLState:",j)}}function R0(){try{J.texSubImage2D(...arguments)}catch(j){u0("WebGLState:",j)}}function QJ(){try{J.texSubImage3D(...arguments)}catch(j){u0("WebGLState:",j)}}function x0(){try{J.compressedTexSubImage2D(...arguments)}catch(j){u0("WebGLState:",j)}}function d0(){try{J.compressedTexSubImage3D(...arguments)}catch(j){u0("WebGLState:",j)}}function kJ(){try{J.texStorage2D(...arguments)}catch(j){u0("WebGLState:",j)}}function k(){try{J.texStorage3D(...arguments)}catch(j){u0("WebGLState:",j)}}function B(){try{J.texImage2D(...arguments)}catch(j){u0("WebGLState:",j)}}function g(){try{J.texImage3D(...arguments)}catch(j){u0("WebGLState:",j)}}function H0(j){if(E[j]!==void 0)return E[j];else return J.getParameter(j)}function K0(j,e){if(E[j]!==e)J.pixelStorei(j,e),E[j]=e}function F0(j){if(o.equals(j)===!1)J.scissor(j.x,j.y,j.z,j.w),o.copy(j)}function D0(j){if(Z0.equals(j)===!1)J.viewport(j.x,j.y,j.z,j.w),Z0.copy(j)}function s(j,e){let r=U.get(e);if(r===void 0)r=new WeakMap,U.set(e,r);let E0=r.get(j);if(E0===void 0)E0=J.getUniformBlockIndex(e,j.name),J.uniformBlockBinding(e,E0,E0),r.set(j,E0)}function t(j,e,r){let q0=U.get(e).get(j);if(X[q0]!==r)J.bindBufferBase(J.UNIFORM_BUFFER,q0,r),X[q0]=r}function O0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},E={},Q0=null,G0={},G={},X={},O=new WeakMap,R=[],I=null,F=!1,q=null,L=null,A=null,_=null,P=null,z=null,D=null,M=new XJ(0,0,0),w=0,y=!1,C=null,v=null,l=null,T=null,c=null,o.set(0,0,J.canvas.width,J.canvas.height),Z0.set(0,0,J.canvas.width,J.canvas.height),H.reset(),Y.reset(),$.reset()}return{buffers:{color:H,depth:Y,stencil:$},enable:i,disable:Y0,bindFramebuffer:V0,drawBuffers:N0,useProgram:T0,setBlending:qJ,setMaterial:YJ,setFlipSided:DJ,setCullFace:VJ,setLineWidth:fJ,setPolygonOffset:dJ,setScissorTest:pJ,activeTexture:uJ,bindTexture:x,unbindTexture:W8,compressedTexImage2D:$J,compressedTexImage3D:vJ,texImage2D:B,texImage3D:g,pixelStorei:K0,getParameter:H0,updateUBOMapping:s,uniformBlockBinding:t,texStorage2D:kJ,texStorage3D:k,texSubImage2D:R0,texSubImage3D:QJ,compressedTexSubImage2D:x0,compressedTexSubImage3D:d0,scissor:F0,viewport:D0,reset:O0}}function _N(J,Q,Z,K,W,H,Y){let $=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new l0,N=new WeakMap,E=new Set,G,O=new WeakMap,R=new Set,I=new FinalizationRegistry((k)=>R.delete(k)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function q(k,B){return F?new OffscreenCanvas(k,B):I7("canvas")}function L(k,B,g){let H0=1,K0=kJ(k);if(K0.width>g||K0.height>g)H0=g/Math.max(K0.width,K0.height);if(H0<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let F0=Math.floor(H0*K0.width),D0=Math.floor(H0*K0.height);if(G===void 0)G=q(F0,D0);let s=B?q(F0,D0):G;return s.width=F0,s.height=D0,s.getContext("2d").drawImage(k,0,0,F0,D0),m0("WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+F0+"x"+D0+")."),s}else{if("data"in k)m0("WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return k}return k}function A(k){return k.generateMipmaps}function _(k){J.generateMipmap(k)}function P(k){if(k.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(k.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function z(k,B,g,H0,K0,F0=!1){if(k!==null){if(J[k]!==void 0)return J[k];m0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let D0;if(H0){if(D0=Q.get("EXT_texture_norm16"),!D0)m0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let s=B;if(B===J.RED){if(g===J.FLOAT)s=J.R32F;if(g===J.HALF_FLOAT)s=J.R16F;if(g===J.UNSIGNED_BYTE)s=J.R8;if(g===J.UNSIGNED_SHORT&&D0)s=D0.R16_EXT;if(g===J.SHORT&&D0)s=D0.R16_SNORM_EXT}if(B===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.R8UI;if(g===J.UNSIGNED_SHORT)s=J.R16UI;if(g===J.UNSIGNED_INT)s=J.R32UI;if(g===J.BYTE)s=J.R8I;if(g===J.SHORT)s=J.R16I;if(g===J.INT)s=J.R32I}if(B===J.RG){if(g===J.FLOAT)s=J.RG32F;if(g===J.HALF_FLOAT)s=J.RG16F;if(g===J.UNSIGNED_BYTE)s=J.RG8;if(g===J.UNSIGNED_SHORT&&D0)s=D0.RG16_EXT;if(g===J.SHORT&&D0)s=D0.RG16_SNORM_EXT}if(B===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RG8UI;if(g===J.UNSIGNED_SHORT)s=J.RG16UI;if(g===J.UNSIGNED_INT)s=J.RG32UI;if(g===J.BYTE)s=J.RG8I;if(g===J.SHORT)s=J.RG16I;if(g===J.INT)s=J.RG32I}if(B===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGB8UI;if(g===J.UNSIGNED_SHORT)s=J.RGB16UI;if(g===J.UNSIGNED_INT)s=J.RGB32UI;if(g===J.BYTE)s=J.RGB8I;if(g===J.SHORT)s=J.RGB16I;if(g===J.INT)s=J.RGB32I}if(B===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)s=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)s=J.RGBA16UI;if(g===J.UNSIGNED_INT)s=J.RGBA32UI;if(g===J.BYTE)s=J.RGBA8I;if(g===J.SHORT)s=J.RGBA16I;if(g===J.INT)s=J.RGBA32I}if(B===J.RGB){if(g===J.UNSIGNED_SHORT&&D0)s=D0.RGB16_EXT;if(g===J.SHORT&&D0)s=D0.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)s=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)s=J.R11F_G11F_B10F}if(B===J.RGBA){let t=F0?tZ:HJ.getTransfer(K0);if(g===J.FLOAT)s=J.RGBA32F;if(g===J.HALF_FLOAT)s=J.RGBA16F;if(g===J.UNSIGNED_BYTE)s=t===zJ?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&D0)s=D0.RGBA16_EXT;if(g===J.SHORT&&D0)s=D0.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)s=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)s=J.RGB5_A1}if(s===J.R16F||s===J.R32F||s===J.RG16F||s===J.RG32F||s===J.RGBA16F||s===J.RGBA32F)Q.get("EXT_color_buffer_float");return s}function D(k,B){let g;if(k){if(B===null||B===g8||B===n9)g=J.DEPTH24_STENCIL8;else if(B===S8)g=J.DEPTH32F_STENCIL8;else if(B===r7)g=J.DEPTH24_STENCIL8,m0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(B===null||B===g8||B===n9)g=J.DEPTH_COMPONENT24;else if(B===S8)g=J.DEPTH_COMPONENT32F;else if(B===r7)g=J.DEPTH_COMPONENT16;return g}function M(k,B){if(A(k)===!0||k.isFramebufferTexture&&k.minFilter!==o8&&k.minFilter!==K8)return Math.log2(Math.max(B.width,B.height))+1;else if(k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return B.mipmaps.length;else return 1}function w(k){let B=new WeakRef(k);K.get(k).__ref=B,R.add(B),I.register(k,B,B)}function y(k){let B=K.get(k).__ref;if(B===void 0)return;R.delete(B),I.unregister(B)}function C(k){l(k.target)}function v(k){T(k.target)}function l(k){if(k.removeEventListener("dispose",C),y(k),a(k),k.isVideoTexture)N.delete(k);if(k.isHTMLTexture)E.delete(k)}function T(k){k.removeEventListener("dispose",v),y(k),$0(k)}function c(){for(let k of R){let B=k.deref();if(B===void 0)continue;if(B.isRenderTarget===!0)T(B);else l(B)}R.clear(),E.clear()}function a(k){let B=K.get(k);if(B.__webglInit===void 0)return;let g=k.source,H0=O.get(g);if(H0){let K0=H0[B.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)p(k);if(Object.keys(H0).length===0)O.delete(g)}K.remove(k)}function p(k){let B=K.get(k);J.deleteTexture(B.__webglTexture);let g=k.source,H0=O.get(g);delete H0[B.__cacheKey],Y.memory.textures--}function $0(k){let B=K.get(k);if(B.__depthDisposeCallback)B.__depthDisposeCallback();let g=k.depthTexture;if(g&&g.renderTarget===k)l(g);if(k.isWebGLCubeRenderTarget)for(let K0=0;K0<6;K0++){if(Array.isArray(B.__webglFramebuffer[K0]))for(let F0=0;F0<B.__webglFramebuffer[K0].length;F0++)J.deleteFramebuffer(B.__webglFramebuffer[K0][F0]);else J.deleteFramebuffer(B.__webglFramebuffer[K0]);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer[K0])}else{if(Array.isArray(B.__webglFramebuffer))for(let K0=0;K0<B.__webglFramebuffer.length;K0++)J.deleteFramebuffer(B.__webglFramebuffer[K0]);else J.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer)J.deleteRenderbuffer(B.__webglDepthbuffer);if(B.__webglMultisampledFramebuffer)J.deleteFramebuffer(B.__webglMultisampledFramebuffer);if(B.__webglColorRenderbuffer){for(let K0=0;K0<B.__webglColorRenderbuffer.length;K0++)if(B.__webglColorRenderbuffer[K0])J.deleteRenderbuffer(B.__webglColorRenderbuffer[K0])}if(B.__webglDepthRenderbuffer)J.deleteRenderbuffer(B.__webglDepthRenderbuffer)}let H0=k.textures;for(let K0=0,F0=H0.length;K0<F0;K0++){let D0=K.get(H0[K0]);if(D0.__webglTexture)J.deleteTexture(D0.__webglTexture),Y.memory.textures--;K.remove(H0[K0])}K.remove(k)}let n=0;function Q0(){n=0}function G0(){return n}function A0(k){n=k}function h(){let k=n;if(k>=W.maxTextures)m0("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+W.maxTextures);return n+=1,k}function o(k){let B=[];return B.push(k.wrapS),B.push(k.wrapT),B.push(k.wrapR||0),B.push(k.magFilter),B.push(k.minFilter),B.push(k.anisotropy),B.push(k.internalFormat),B.push(k.format),B.push(k.type),B.push(k.generateMipmaps),B.push(k.mipmapsAutoUpdate),B.push(k.premultiplyAlpha),B.push(k.flipY),B.push(k.unpackAlignment),B.push(k.colorSpace),B.join()}function Z0(k,B){let g=K.get(k);if(k.isVideoTexture)x0(k);if(k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&g.__version!==k.version){let H0=k.image;if(H0===null)m0("WebGLRenderer: Texture marked for update but no image data found.");else if(H0.complete===!1)m0("WebGLRenderer: Texture marked for update but image is incomplete");else{YJ(g,k,B);return}}else if(k.isExternalTexture)g.__webglTexture=k.sourceTexture?k.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+B)}function W0(k,B){let g=K.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&g.__version!==k.version){YJ(g,k,B);return}else if(k.isExternalTexture)g.__webglTexture=k.sourceTexture?k.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+B)}function X0(k,B){let g=K.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&g.__version!==k.version){YJ(g,k,B);return}Z.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+B)}function i(k,B){let g=K.get(k);if(k.version>0&&g.__version!==k.version){DJ(g,k,B);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+B)}let Y0={[C7]:J.REPEAT,[T7]:J.CLAMP_TO_EDGE,[UH]:J.MIRRORED_REPEAT},V0={[o8]:J.NEAREST,[GH]:J.NEAREST_MIPMAP_NEAREST,[a7]:J.NEAREST_MIPMAP_LINEAR,[K8]:J.LINEAR,[c6]:J.LINEAR_MIPMAP_NEAREST,[z8]:J.LINEAR_MIPMAP_LINEAR},N0={[DH]:J.NEVER,[QK]:J.ALWAYS,[RH]:J.LESS,[eZ]:J.LEQUAL,[MH]:J.EQUAL,[JK]:J.GEQUAL,[LH]:J.GREATER,[VH]:J.NOTEQUAL};function T0(k,B){if(B.type===S8&&Q.has("OES_texture_float_linear")===!1&&(B.magFilter===K8||B.magFilter===c6||B.magFilter===a7||B.magFilter===z8||B.minFilter===K8||B.minFilter===c6||B.minFilter===a7||B.minFilter===z8))m0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(k,J.TEXTURE_WRAP_S,Y0[B.wrapS]),J.texParameteri(k,J.TEXTURE_WRAP_T,Y0[B.wrapT]),k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texParameteri(k,J.TEXTURE_WRAP_R,Y0[B.wrapR]);if(J.texParameteri(k,J.TEXTURE_MAG_FILTER,V0[B.magFilter]),J.texParameteri(k,J.TEXTURE_MIN_FILTER,V0[B.minFilter]),B.compareFunction)J.texParameteri(k,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(k,J.TEXTURE_COMPARE_FUNC,N0[B.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===o8)return;if(B.minFilter!==a7&&B.minFilter!==z8)return;if(B.type===S8&&Q.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||K.get(B).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(k,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,W.getMaxAnisotropy())),K.get(B).__currentAnisotropy=B.anisotropy}}}function p0(k,B){let g=!1;if(k.__webglInit===void 0)k.__webglInit=!0,B.addEventListener("dispose",C),w(B);let H0=B.source,K0=O.get(H0);if(K0===void 0)K0={},O.set(H0,K0);let F0=o(B);if(F0!==k.__cacheKey){if(K0[F0]===void 0)K0[F0]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;K0[F0].usedTimes++;let D0=K0[k.__cacheKey];if(D0!==void 0){if(K0[k.__cacheKey].usedTimes--,D0.usedTimes===0)p(B)}k.__cacheKey=F0,k.__webglTexture=K0[F0].texture}return g}function i0(k,B,g){return Math.floor(Math.floor(k/g)/B)}function qJ(k,B,g,H0){let F0=k.updateRanges;if(F0.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,B.width,B.height,g,H0,B.data);else{F0.sort((j,e)=>j.start-e.start);let D0=0;for(let j=1;j<F0.length;j++){let e=F0[D0],r=F0[j],E0=e.start+e.count,q0=i0(r.start,B.width,4),M0=i0(e.start,B.width,4);if(r.start<=E0+1&&q0===M0&&i0(r.start+r.count-1,B.width,4)===q0)e.count=Math.max(e.count,r.start+r.count-e.start);else++D0,F0[D0]=r}F0.length=D0+1;let s=Z.getParameter(J.UNPACK_ROW_LENGTH),t=Z.getParameter(J.UNPACK_SKIP_PIXELS),O0=Z.getParameter(J.UNPACK_SKIP_ROWS);Z.pixelStorei(J.UNPACK_ROW_LENGTH,B.width);for(let j=0,e=F0.length;j<e;j++){let r=F0[j],E0=Math.floor(r.start/4),q0=Math.ceil(r.count/4),M0=E0%B.width,w0=Math.floor(E0/B.width),k0=q0,I0=1;Z.pixelStorei(J.UNPACK_SKIP_PIXELS,M0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,w0),Z.texSubImage2D(J.TEXTURE_2D,0,M0,w0,k0,1,g,H0,B.data)}k.clearUpdateRanges(),Z.pixelStorei(J.UNPACK_ROW_LENGTH,s),Z.pixelStorei(J.UNPACK_SKIP_PIXELS,t),Z.pixelStorei(J.UNPACK_SKIP_ROWS,O0)}}function YJ(k,B,g){let H0=J.TEXTURE_2D;if(B.isDataArrayTexture||B.isCompressedArrayTexture)H0=J.TEXTURE_2D_ARRAY;if(B.isData3DTexture)H0=J.TEXTURE_3D;let K0=p0(k,B),F0=B.source;Z.bindTexture(H0,k.__webglTexture,J.TEXTURE0+g);let D0=K.get(F0);if(F0.version!==D0.__version||K0===!0){if(Z.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap<"u"&&B.image instanceof ImageBitmap)===!1){let I0=HJ.getPrimaries(HJ.workingColorSpace),j0=B.colorSpace===B9?null:HJ.getPrimaries(B.colorSpace),c0=B.colorSpace===B9||I0===j0?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,c0)}Z.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment);let t=L(B.image,!1,W.maxTextureSize);t=d0(B,t);let O0=H.convert(B.format,B.colorSpace),j=H.convert(B.type),e=z(B.internalFormat,O0,j,B.normalized,B.colorSpace,B.isVideoTexture);T0(H0,B);let r,E0=B.mipmaps,q0=B.isVideoTexture!==!0,M0=D0.__version===void 0||K0===!0,w0=F0.dataReady,k0=M(B,t);if(B.isDepthTexture){if(e=D(B.format===j9,B.type),M0)if(q0)Z.texStorage2D(J.TEXTURE_2D,1,e,t.width,t.height);else Z.texImage2D(J.TEXTURE_2D,0,e,t.width,t.height,0,O0,j,null)}else if(B.isDataTexture)if(E0.length>0){if(q0&&M0)Z.texStorage2D(J.TEXTURE_2D,k0,e,E0[0].width,E0[0].height);for(let I0=0,j0=E0.length;I0<j0;I0++)if(r=E0[I0],q0){if(w0)Z.texSubImage2D(J.TEXTURE_2D,I0,0,0,r.width,r.height,O0,j,r.data)}else Z.texImage2D(J.TEXTURE_2D,I0,e,r.width,r.height,0,O0,j,r.data);B.generateMipmaps=!1}else if(q0){if(M0)Z.texStorage2D(J.TEXTURE_2D,k0,e,t.width,t.height);if(w0)qJ(B,t,O0,j)}else Z.texImage2D(J.TEXTURE_2D,0,e,t.width,t.height,0,O0,j,t.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){if(q0&&M0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,k0,e,E0[0].width,E0[0].height,t.depth);for(let I0=0,j0=E0.length;I0<j0;I0++)if(r=E0[I0],B.format!==a8)if(O0!==null)if(q0){if(w0)if(B.layerUpdates.size>0){let c0=PK(r.width,r.height,B.format,B.type);for(let _0 of B.layerUpdates){let UJ=r.data.subarray(_0*c0/r.data.BYTES_PER_ELEMENT,(_0+1)*c0/r.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,_0,r.width,r.height,1,O0,UJ)}}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,0,r.width,r.height,t.depth,O0,r.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,I0,e,r.width,r.height,t.depth,0,r.data,0,0);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(w0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,I0,0,0,0,r.width,r.height,t.depth,O0,j,r.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,I0,e,r.width,r.height,t.depth,0,O0,j,r.data);if(B.layerUpdates.size>0)B.clearLayerUpdates()}else{if(q0&&M0)Z.texStorage2D(J.TEXTURE_2D,k0,e,E0[0].width,E0[0].height);for(let I0=0,j0=E0.length;I0<j0;I0++)if(r=E0[I0],B.format!==a8)if(O0!==null)if(q0){if(w0)Z.compressedTexSubImage2D(J.TEXTURE_2D,I0,0,0,r.width,r.height,O0,r.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,I0,e,r.width,r.height,0,r.data);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(w0)Z.texSubImage2D(J.TEXTURE_2D,I0,0,0,r.width,r.height,O0,j,r.data)}else Z.texImage2D(J.TEXTURE_2D,I0,e,r.width,r.height,0,O0,j,r.data)}else if(B.isDataArrayTexture)if(q0){if(M0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,k0,e,t.width,t.height,t.depth);if(w0)if(B.layerUpdates.size>0){let I0=PK(t.width,t.height,B.format,B.type);for(let j0 of B.layerUpdates){let c0=t.data.subarray(j0*I0/t.data.BYTES_PER_ELEMENT,(j0+1)*I0/t.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,j0,t.width,t.height,1,O0,j,c0)}B.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,O0,j,t.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,e,t.width,t.height,t.depth,0,O0,j,t.data);else if(B.isData3DTexture)if(q0){if(M0)Z.texStorage3D(J.TEXTURE_3D,k0,e,t.width,t.height,t.depth);if(w0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,O0,j,t.data)}else Z.texImage3D(J.TEXTURE_3D,0,e,t.width,t.height,t.depth,0,O0,j,t.data);else if(B.isFramebufferTexture){if(M0)if(q0)Z.texStorage2D(J.TEXTURE_2D,k0,e,t.width,t.height);else{let{width:I0,height:j0}=t;for(let c0=0;c0<k0;c0++)Z.texImage2D(J.TEXTURE_2D,c0,e,I0,j0,0,O0,j,null),I0>>=1,j0>>=1}}else if(B.isHTMLTexture){if("texElementImage2D"in J){let I0=J.canvas;if(!I0.hasAttribute("layoutsubtree"))I0.setAttribute("layoutsubtree","true");if(t.parentNode!==I0){I0.appendChild(t),E.add(B),I0.onpaint=(j0)=>{let c0=j0.changedElements;for(let _0 of E)if(c0.includes(_0.image))_0.needsUpdate=!0},I0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,t);else{let{RGBA:c0,RGBA:_0,UNSIGNED_BYTE:UJ}=J;J.texElementImage2D(J.TEXTURE_2D,0,c0,_0,UJ,t)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(E0.length>0){if(q0&&M0){let I0=kJ(E0[0]);Z.texStorage2D(J.TEXTURE_2D,k0,e,I0.width,I0.height)}for(let I0=0,j0=E0.length;I0<j0;I0++)if(r=E0[I0],q0){if(w0)Z.texSubImage2D(J.TEXTURE_2D,I0,0,0,O0,j,r)}else Z.texImage2D(J.TEXTURE_2D,I0,e,O0,j,r);B.generateMipmaps=!1}else if(q0){if(M0){let I0=kJ(t);Z.texStorage2D(J.TEXTURE_2D,k0,e,I0.width,I0.height)}if(w0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,O0,j,t)}else Z.texImage2D(J.TEXTURE_2D,0,e,O0,j,t);if(A(B)&&B.mipmapsAutoUpdate===!0)_(H0);if(D0.__version=F0.version,B.onUpdate)B.onUpdate(B)}k.__version=B.version}function DJ(k,B,g){if(B.image.length!==6)return;let H0=p0(k,B),K0=B.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,k.__webglTexture,J.TEXTURE0+g);let F0=K.get(K0);if(K0.version!==F0.__version||H0===!0){Z.activeTexture(J.TEXTURE0+g);let D0=HJ.getPrimaries(HJ.workingColorSpace),s=B.colorSpace===B9?null:HJ.getPrimaries(B.colorSpace),t=B.colorSpace===B9||D0===s?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,B.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),Z.pixelStorei(J.UNPACK_ALIGNMENT,B.unpackAlignment),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,t);let O0=B.isCompressedTexture||B.image[0].isCompressedTexture,j=B.image[0]&&B.image[0].isDataTexture,e=[];for(let _0=0;_0<6;_0++){if(!O0&&!j)e[_0]=L(B.image[_0],!0,W.maxCubemapSize);else e[_0]=j?B.image[_0].image:B.image[_0];e[_0]=d0(B,e[_0])}let r=e[0],E0=H.convert(B.format,B.colorSpace),q0=H.convert(B.type),M0=z(B.internalFormat,E0,q0,B.normalized,B.colorSpace),w0=B.isVideoTexture!==!0,k0=F0.__version===void 0||H0===!0,I0=K0.dataReady,j0=M(B,r);T0(J.TEXTURE_CUBE_MAP,B);let c0;if(B.isDepthTexture){if(M0=D(B.format===j9,B.type),k0)if(w0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,1,M0,r.width,r.height);else for(let _0=0;_0<6;_0++)Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,M0,r.width,r.height,0,E0,q0,null)}else if(O0){if(w0&&k0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,j0,M0,r.width,r.height);for(let _0=0;_0<6;_0++){c0=e[_0].mipmaps;for(let UJ=0;UJ<c0.length;UJ++){let f=c0[UJ];if(B.format!==a8)if(E0!==null)if(w0){if(I0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ,0,0,f.width,f.height,E0,f.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ,M0,f.width,f.height,0,f.data);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(w0){if(I0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ,0,0,f.width,f.height,E0,q0,f.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ,M0,f.width,f.height,0,E0,q0,f.data)}}}else{if(c0=B.mipmaps,w0&&k0){if(c0.length>0)j0++;let _0=kJ(e[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,j0,M0,_0.width,_0.height)}for(let _0=0;_0<6;_0++)if(j){if(w0){if(I0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,0,0,e[_0].width,e[_0].height,E0,q0,e[_0].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,M0,e[_0].width,e[_0].height,0,E0,q0,e[_0].data);for(let UJ=0;UJ<c0.length;UJ++){let J0=c0[UJ].image[_0].image;if(w0){if(I0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ+1,0,0,J0.width,J0.height,E0,q0,J0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ+1,M0,J0.width,J0.height,0,E0,q0,J0.data)}}else{if(w0){if(I0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,0,0,E0,q0,e[_0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,0,M0,E0,q0,e[_0]);for(let UJ=0;UJ<c0.length;UJ++){let f=c0[UJ];if(w0){if(I0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ+1,0,0,E0,q0,f.image[_0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+_0,UJ+1,M0,E0,q0,f.image[_0])}}}if(A(B)&&B.mipmapsAutoUpdate===!0)_(J.TEXTURE_CUBE_MAP);if(F0.__version=K0.version,B.onUpdate)B.onUpdate(B)}k.__version=B.version}function VJ(k,B,g,H0,K0,F0){let D0=H.convert(g.format,g.colorSpace),s=H.convert(g.type),t=z(g.internalFormat,D0,s,g.normalized,g.colorSpace),O0=K.get(B),j=K.get(g);if(j.__renderTarget=B,!O0.__hasExternalTextures){let e=Math.max(1,B.width>>F0),r=Math.max(1,B.height>>F0);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)Z.texImage3D(K0,F0,t,e,r,B.depth,0,D0,s,null);else Z.texImage2D(K0,F0,t,e,r,0,D0,s,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,k),QJ(B))$.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,H0,K0,j.__webglTexture,0,R0(B));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,H0,K0,j.__webglTexture,F0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function fJ(k,B,g){if(J.bindRenderbuffer(J.RENDERBUFFER,k),B.depthBuffer){let H0=B.depthTexture,K0=H0&&H0.isDepthTexture?H0.type:null,F0=D(B.stencilBuffer,K0),D0=B.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(QJ(B))$.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(B),F0,B.width,B.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(B),F0,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,F0,B.width,B.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,D0,J.RENDERBUFFER,k)}else{let H0=B.textures;for(let K0=0;K0<H0.length;K0++){let F0=H0[K0],D0=H.convert(F0.format,F0.colorSpace),s=H.convert(F0.type),t=z(F0.internalFormat,D0,s,F0.normalized,F0.colorSpace);if(QJ(B))$.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,R0(B),t,B.width,B.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,R0(B),t,B.width,B.height);else J.renderbufferStorage(J.RENDERBUFFER,t,B.width,B.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function dJ(k,B,g){let H0=B.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(J.FRAMEBUFFER,k),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K0=K.get(B.depthTexture);K0.__renderTarget=B;let F0=H0?B.depthTexture.image[0]:B.depthTexture.image;if(!K0.__webglTexture||F0.width!==B.width||F0.height!==B.height)F0.width=B.width,F0.height=B.height,B.depthTexture.needsUpdate=!0;if(H0)i(B.depthTexture,0);else Z0(B.depthTexture,0);let D0=K0.__webglTexture,s=R0(B),t=H0?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,O0=B.depthTexture.format===j9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(B.depthTexture.format===w7)if(QJ(B))$.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,O0,t,D0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,O0,t,D0,0);else if(B.depthTexture.format===j9)if(QJ(B))$.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,O0,t,D0,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,O0,t,D0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pJ(k){let B=K.get(k),g=k.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==k.depthTexture){let H0=k.depthTexture;if(B.__depthDisposeCallback)B.__depthDisposeCallback();if(H0){let K0=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,H0.removeEventListener("dispose",K0)};H0.addEventListener("dispose",K0),B.__depthDisposeCallback=K0}B.__boundDepthTexture=H0}if(k.depthTexture&&!B.__autoAllocateDepthBuffer)if(g)for(let H0=0;H0<6;H0++)dJ(B.__webglFramebuffer[H0],k,H0);else if(k.texture.mipmaps.length>0)dJ(B.__webglFramebuffer[0],k,0);else dJ(B.__webglFramebuffer,k,0);else if(g){B.__webglDepthbuffer=[];for(let H0=0;H0<6;H0++)if(Z.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[H0]),B.__webglDepthbuffer[H0]===void 0)B.__webglDepthbuffer[H0]=J.createRenderbuffer(),fJ(B.__webglDepthbuffer[H0],k,!1);else{let K0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=B.__webglDepthbuffer[H0];J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,F0)}}else{if(k.texture.mipmaps.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,B.__webglFramebuffer);if(B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=J.createRenderbuffer(),fJ(B.__webglDepthbuffer,k,!1);else{let K0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=B.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,F0)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function uJ(k,B,g){let H0=K.get(k);if(B!==void 0)VJ(H0.__webglFramebuffer,k,k.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)pJ(k)}function x(k){let B=k.texture,g=K.get(k),H0=K.get(B);k.addEventListener("dispose",v),w(k);let K0=k.textures,F0=k.isWebGLCubeRenderTarget===!0,D0=K0.length>1;if(!D0){if(H0.__webglTexture===void 0)H0.__webglTexture=J.createTexture();H0.__version=B.version,Y.memory.textures++}if(F0){g.__webglFramebuffer=[];for(let s=0;s<6;s++)if(B.mipmaps.length>0){g.__webglFramebuffer[s]=[];for(let t=0;t<B.mipmaps.length;t++)g.__webglFramebuffer[s][t]=J.createFramebuffer()}else g.__webglFramebuffer[s]=J.createFramebuffer()}else{if(B.mipmaps.length>0){g.__webglFramebuffer=[];for(let s=0;s<B.mipmaps.length;s++)g.__webglFramebuffer[s]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(D0)for(let s=0,t=K0.length;s<t;s++){let O0=K.get(K0[s]);if(O0.__webglTexture===void 0)O0.__webglTexture=J.createTexture(),Y.memory.textures++}if(k.samples>0&&QJ(k)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let s=0;s<K0.length;s++){let t=K0[s];g.__webglColorRenderbuffer[s]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[s]);let O0=H.convert(t.format,t.colorSpace),j=H.convert(t.type),e=z(t.internalFormat,O0,j,t.normalized,t.colorSpace,k.isXRRenderTarget===!0),r=R0(k);J.renderbufferStorageMultisample(J.RENDERBUFFER,r,e,k.width,k.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+s,J.RENDERBUFFER,g.__webglColorRenderbuffer[s])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),k.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),fJ(g.__webglDepthRenderbuffer,k,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(F0){Z.bindTexture(J.TEXTURE_CUBE_MAP,H0.__webglTexture),T0(J.TEXTURE_CUBE_MAP,B);for(let s=0;s<6;s++)if(B.mipmaps.length>0)for(let t=0;t<B.mipmaps.length;t++)VJ(g.__webglFramebuffer[s][t],k,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,t);else VJ(g.__webglFramebuffer[s],k,B,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+s,0);if(A(B))_(J.TEXTURE_CUBE_MAP);else if(B.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,B.mipmaps.length-1);Z.unbindTexture()}else if(D0){for(let s=0,t=K0.length;s<t;s++){let O0=K0[s],j=K.get(O0),e=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)e=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(e,j.__webglTexture),T0(e,O0),VJ(g.__webglFramebuffer,k,O0,J.COLOR_ATTACHMENT0+s,e,0),A(O0))_(e)}Z.unbindTexture()}else{let s=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)s=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(s,H0.__webglTexture),T0(s,B),B.mipmaps.length>0)for(let t=0;t<B.mipmaps.length;t++)VJ(g.__webglFramebuffer[t],k,B,J.COLOR_ATTACHMENT0,s,t);else VJ(g.__webglFramebuffer,k,B,J.COLOR_ATTACHMENT0,s,0);if(A(B))_(s);else if(B.mipmaps.length>0)J.texParameteri(s,J.TEXTURE_MAX_LEVEL,B.mipmaps.length-1);Z.unbindTexture()}if(k.depthBuffer)pJ(k)}function W8(k){let B=k.textures;for(let g=0,H0=B.length;g<H0;g++){let K0=B[g];if(A(K0)&&K0.mipmapsAutoUpdate===!0){let F0=P(k),D0=K.get(K0).__webglTexture;Z.bindTexture(F0,D0),_(F0),Z.unbindTexture()}}}let $J=[];function vJ(k){if(k.samples>0){if(QJ(k)===!1){let{textures:B,width:g,height:H0}=k,K0=J.COLOR_BUFFER_BIT,F0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,D0=K.get(k),s=B.length>1;if(s)for(let O0=0;O0<B.length;O0++)Z.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,null,0);if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,D0.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglFramebuffer);for(let O0=0;O0<B.length;O0++){if(k.resolveDepthBuffer){if(k.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(s){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[O0]);let j=K.get(B[O0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,j,0)}if(J.blitFramebuffer(0,0,g,H0,0,0,g,H0,K0,J.NEAREST),X===!0){if($J.length=0,$J.push(J.COLOR_ATTACHMENT0+O0),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1)$J.push(F0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,$J)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),s)for(let O0=0;O0<B.length;O0++){Z.bindFramebuffer(J.FRAMEBUFFER,D0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,D0.__webglColorRenderbuffer[O0]);let j=K.get(B[O0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,D0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,j,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,D0.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&X){let B=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[B])}}}function R0(k){return Math.min(W.maxSamples,k.samples)}function QJ(k){let B=K.get(k);return k.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function x0(k){let B=Y.render.frame;if(N.get(k)!==B)N.set(k,B),k.update()}function d0(k,B){let{colorSpace:g,format:H0,type:K0}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return B;if(g!==rZ&&g!==B9)if(HJ.getTransfer(g)===zJ){if(H0!==a8||K0!==w8)m0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else u0("WebGLTextures: Unsupported texture color space:",g);return B}function kJ(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)U.width=k.naturalWidth||k.width,U.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)U.width=k.displayWidth,U.height=k.displayHeight;else U.width=k.width,U.height=k.height;return U}this.allocateTextureUnit=h,this.resetTextureUnits=Q0,this.getTextureUnits=G0,this.setTextureUnits=A0,this.setTexture2D=Z0,this.setTexture2DArray=W0,this.setTexture3D=X0,this.setTextureCube=i,this.rebindTextures=uJ,this.setupRenderTarget=x,this.updateRenderTargetMipmap=W8,this.updateMultisampleRenderTarget=vJ,this.setupDepthRenderbuffer=pJ,this.setupFrameBufferTexture=VJ,this.useMultisampledRTT=QJ,this.dispose=c}function AN(J,Q){function Z(K,W=B9){let H,Y=HJ.getTransfer(W);if(K===w8)return J.UNSIGNED_BYTE;if(K===OZ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===DZ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===n6)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===qH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===NH)return J.BYTE;if(K===EH)return J.SHORT;if(K===r7)return J.UNSIGNED_SHORT;if(K===FZ)return J.INT;if(K===g8)return J.UNSIGNED_INT;if(K===S8)return J.FLOAT;if(K===P8)return J.HALF_FLOAT;if(K===FH)return J.ALPHA;if(K===s6)return J.RGB;if(K===a8)return J.RGBA;if(K===w7)return J.DEPTH_COMPONENT;if(K===j9)return J.DEPTH_STENCIL;if(K===i6)return J.RED;if(K===RZ)return J.RED_INTEGER;if(K===s9)return J.RG;if(K===MZ)return J.RG_INTEGER;if(K===LZ)return J.RGBA_INTEGER;if(K===o6||K===a6||K===r6||K===t6)if(Y===zJ)if(H=Q.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(K===o6)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===a6)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===r6)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===t6)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=Q.get("WEBGL_compressed_texture_s3tc"),H!==null){if(K===o6)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===a6)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===r6)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===t6)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===VZ||K===BZ||K===IZ||K===_Z)if(H=Q.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(K===VZ)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===BZ)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===IZ)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===_Z)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===AZ||K===zZ||K===PZ||K===kZ||K===CZ||K===e6||K===TZ)if(H=Q.get("WEBGL_compressed_texture_etc"),H!==null){if(K===AZ||K===zZ)return Y===zJ?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(K===PZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC;if(K===kZ)return H.COMPRESSED_R11_EAC;if(K===CZ)return H.COMPRESSED_SIGNED_R11_EAC;if(K===e6)return H.COMPRESSED_RG11_EAC;if(K===TZ)return H.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===wZ||K===SZ||K===jZ||K===vZ||K===yZ||K===fZ||K===bZ||K===hZ||K===xZ||K===gZ||K===pZ||K===mZ||K===lZ||K===dZ)if(H=Q.get("WEBGL_compressed_texture_astc"),H!==null){if(K===wZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===SZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===jZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===vZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===yZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===fZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===bZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===hZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===xZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===gZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===pZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===mZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===lZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===dZ)return Y===zJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===uZ||K===cZ||K===nZ)if(H=Q.get("EXT_texture_compression_bptc"),H!==null){if(K===uZ)return Y===zJ?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===cZ)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===nZ)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===sZ||K===iZ||K===JQ||K===oZ)if(H=Q.get("EXT_texture_compression_rgtc"),H!==null){if(K===sZ)return H.COMPRESSED_RED_RGTC1_EXT;if(K===iZ)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===JQ)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===oZ)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===n9)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:Z}}var zN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,PN=`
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

}`;class FY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new qQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new lJ({vertexShader:zN,fragmentShader:PN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new jJ(new e8(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class OY extends I9{constructor(J,Q){super();let Z=this,K=null,W=1,H=null,Y="local-floor",$=1,X=null,U=null,N=null,E=null,G=null,O=null,R=typeof XRWebGLBinding<"u",I=new FY,F={},q=Q.getContextAttributes(),L=null,A=null,_=[],P=[],z=new l0,D=null,M=null,w=new E8;w.viewport=new BJ;let y=new E8;y.viewport=new BJ;let C=[w,y],v=new _K,l=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(h){let o=_[h];if(o===void 0)o=new J6,_[h]=o;return o.getTargetRaySpace()},this.getControllerGrip=function(h){let o=_[h];if(o===void 0)o=new J6,_[h]=o;return o.getGripSpace()},this.getHand=function(h){let o=_[h];if(o===void 0)o=new J6,_[h]=o;return o.getHandSpace()};function c(h){let o=P.indexOf(h.inputSource);if(o===-1)return;let Z0=_[o];if(Z0!==void 0)Z0.update(h.inputSource,h.frame,X||H),Z0.dispatchEvent({type:h.type,data:h.inputSource})}function a(){K.removeEventListener("select",c),K.removeEventListener("selectstart",c),K.removeEventListener("selectend",c),K.removeEventListener("squeeze",c),K.removeEventListener("squeezestart",c),K.removeEventListener("squeezeend",c),K.removeEventListener("end",a),K.removeEventListener("inputsourceschange",p);for(let h=0;h<_.length;h++){let o=P[h];if(o===null)continue;P[h]=null,_[h].disconnect(o)}l=null,T=null,I.reset();for(let h in F)delete F[h];if(J.setRenderTarget(L),G=null,E=null,N=null,K=null,A=null,A0.stop(),Z.isPresenting=!1,J.setPixelRatio(D),J.setSize(z.width,z.height,!1),M!==null){let h=M.camera;h.fov=M.fov,h.zoom=M.zoom,h.updateProjectionMatrix(),M=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(h){if(W=h,Z.isPresenting===!0)m0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(h){if(Y=h,Z.isPresenting===!0)m0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||H},this.setReferenceSpace=function(h){X=h},this.getBaseLayer=function(){return E!==null?E:G},this.getBinding=function(){if(N===null&&R)N=new XRWebGLBinding(K,Q);return N},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(h){if(K=h,K!==null){if(L=J.getRenderTarget(),K.addEventListener("select",c),K.addEventListener("selectstart",c),K.addEventListener("selectend",c),K.addEventListener("squeeze",c),K.addEventListener("squeezestart",c),K.addEventListener("squeezeend",c),K.addEventListener("end",a),K.addEventListener("inputsourceschange",p),q.xrCompatible!==!0)await Q.makeXRCompatible();if(D=J.getPixelRatio(),J.getSize(z),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Z0={antialias:q.antialias,alpha:!0,depth:q.depth,stencil:q.stencil,framebufferScaleFactor:W};G=new XRWebGLLayer(K,Q,Z0),K.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),A=new SJ(G.framebufferWidth,G.framebufferHeight,{format:a8,type:w8,colorSpace:J.outputColorSpace,stencilBuffer:q.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let Z0=null,W0=null,X0=null;if(q.depth)X0=q.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,Z0=q.stencil?j9:w7,W0=q.stencil?n9:g8;let i={colorFormat:Q.RGBA8,depthFormat:X0,scaleFactor:W};N=this.getBinding(),E=N.createProjectionLayer(i),K.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),A=new SJ(E.textureWidth,E.textureHeight,{format:a8,type:w8,depthTexture:new p8(E.textureWidth,E.textureHeight,W0,void 0,void 0,void 0,void 0,void 0,void 0,Z0),stencilBuffer:q.stencil,colorSpace:J.outputColorSpace,samples:q.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation($),X=null,H=await K.requestReferenceSpace(Y),A0.setContext(K),A0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return I.getDepthTexture()};function p(h){for(let o=0;o<h.removed.length;o++){let Z0=h.removed[o],W0=P.indexOf(Z0);if(W0>=0)P[W0]=null,_[W0].disconnect(Z0)}for(let o=0;o<h.added.length;o++){let Z0=h.added[o],W0=P.indexOf(Z0);if(W0===-1){for(let i=0;i<_.length;i++)if(i>=P.length){P.push(Z0),W0=i;break}else if(P[i]===null){P[i]=Z0,W0=i;break}if(W0===-1)break}let X0=_[W0];if(X0)X0.connect(Z0)}}function $0(h,o){if(o===null)h.matrixWorld.copy(h.matrix);else h.matrixWorld.multiplyMatrices(o.matrixWorld,h.matrix);h.matrixWorldInverse.copy(h.matrixWorld).invert()}this.updateCamera=function(h){if(K===null)return;let{near:o,far:Z0}=h;if(I.texture!==null){if(I.depthNear>0)o=I.depthNear;if(I.depthFar>0)Z0=I.depthFar}if(v.near=y.near=w.near=o,v.far=y.far=w.far=Z0,l!==v.near||T!==v.far)K.updateRenderState({depthNear:v.near,depthFar:v.far}),l=v.near,T=v.far;v.layers.mask=h.layers.mask|6,w.layers.mask=v.layers.mask&-5,y.layers.mask=v.layers.mask&-3;let W0=h.parent,X0=v.cameras;$0(v,W0);for(let i=0;i<X0.length;i++)$0(X0[i],W0);if(v.projectionMatrix.copy(w.projectionMatrix),v.projectionMatrixInverse.copy(w.projectionMatrixInverse),M===null&&h.isPerspectiveCamera)M={camera:h,fov:h.fov,zoom:h.zoom};n(h,v,W0)};function n(h,o,Z0){if(Z0===null)h.matrix.copy(o.matrixWorld);else h.matrix.copy(Z0.matrixWorld),h.matrix.invert(),h.matrix.multiply(o.matrixWorld);if(h.matrix.decompose(h.position,h.quaternion,h.scale),h.updateMatrixWorld(!0),h.projectionMatrix.copy(o.projectionMatrix),h.projectionMatrixInverse.copy(o.projectionMatrixInverse),h.isPerspectiveCamera)h.fov=p6*2*Math.atan(1/h.projectionMatrix.elements[5]),h.zoom=1}this.getCamera=function(){return v},this.getFoveation=function(){if(E===null&&G===null)return;return $},this.setFoveation=function(h){if($=h,E!==null)E.fixedFoveation=h;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=h},this.hasDepthSensing=function(){return I.texture!==null},this.getDepthSensingMesh=function(){return I.getMesh(v)},this.getCameraTexture=function(h){return F[h]};let Q0=null;function G0(h,o){if(U=o.getViewerPose(X||H),O=o,U!==null){let Z0=U.views;if(G!==null)J.setRenderTargetFramebuffer(A,G.framebuffer),J.setRenderTarget(A);let W0=!1;if(Z0.length!==v.cameras.length)v.cameras.length=0,W0=!0;for(let V0=0;V0<Z0.length;V0++){let N0=Z0[V0],T0=null;if(G!==null)T0=G.getViewport(N0);else{let i0=N.getViewSubImage(E,N0);if(T0=i0.viewport,V0===0)J.setRenderTargetTextures(A,i0.colorTexture,i0.depthStencilTexture),J.setRenderTarget(A)}let p0=C[V0];if(p0===void 0)p0=new E8,p0.layers.enable(V0),p0.viewport=new BJ,C[V0]=p0;if(p0.matrix.fromArray(N0.transform.matrix),p0.matrix.decompose(p0.position,p0.quaternion,p0.scale),p0.projectionMatrix.fromArray(N0.projectionMatrix),p0.projectionMatrixInverse.copy(p0.projectionMatrix).invert(),p0.viewport.set(T0.x,T0.y,T0.width,T0.height),V0===0)v.matrix.copy(p0.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale);if(W0===!0)v.cameras.push(p0)}let X0=K.enabledFeatures;if(X0&&X0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&R){N=Z.getBinding();let V0=N.getDepthInformation(Z0[0]);if(V0&&V0.isValid&&V0.texture)I.init(V0,K.renderState)}if(X0&&X0.includes("camera-access")&&R){J.state.unbindTexture(),N=Z.getBinding();for(let V0=0;V0<Z0.length;V0++){let N0=Z0[V0].camera;if(N0){let T0=F[N0];if(!T0)T0=new qQ,F[N0]=T0;let p0=N.getCameraImage(N0);T0.sourceTexture=p0}}}}for(let Z0=0;Z0<_.length;Z0++){let W0=P[Z0],X0=_[Z0];if(W0!==null&&X0!==void 0)X0.update(W0,o,X||H)}if(Q0)Q0(h,o);if(o.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:o});O=null}let A0=new eH;A0.setAnimationLoop(G0),this.setAnimationLoop=function(h){Q0=h},this.dispose=function(){}}}var kN=new JJ,DY=new n0;DY.set(-1,0,0,0,1,0,0,0,1);function CN(J,Q){function Z(F,q){if(F.matrixAutoUpdate===!0)F.updateMatrix();q.value.copy(F.matrix)}function K(F,q){if(q.color.getRGB(F.fogColor.value,UK(J)),q.isFog)F.fogNear.value=q.near,F.fogFar.value=q.far;else if(q.isFogExp2)F.fogDensity.value=q.density}function W(F,q,L,A,_){if(q.isNodeMaterial)q.uniformsNeedUpdate=!1;else if(q.isMeshBasicMaterial)H(F,q);else if(q.isMeshLambertMaterial){if(H(F,q),q.envMap)F.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshToonMaterial)H(F,q),E(F,q);else if(q.isMeshPhongMaterial){if(H(F,q),N(F,q),q.envMap)F.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshStandardMaterial){if(H(F,q),G(F,q),q.isMeshPhysicalMaterial)O(F,q,_)}else if(q.isMeshMatcapMaterial)H(F,q),R(F,q);else if(q.isMeshDepthMaterial)H(F,q);else if(q.isMeshDistanceMaterial)H(F,q),I(F,q);else if(q.isMeshNormalMaterial)H(F,q);else if(q.isLineBasicMaterial){if(Y(F,q),q.isLineDashedMaterial)$(F,q)}else if(q.isPointsMaterial)X(F,q,L,A);else if(q.isSpriteMaterial)U(F,q);else if(q.isShadowMaterial)F.color.value.copy(q.color),F.opacity.value=q.opacity;else if(q.isShaderMaterial)q.uniformsNeedUpdate=!1}function H(F,q){if(F.opacity.value=q.opacity,q.color)F.diffuse.value.copy(q.color);if(q.emissive)F.emissive.value.copy(q.emissive).multiplyScalar(q.emissiveIntensity);if(q.map)F.map.value=q.map,Z(q.map,F.mapTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,Z(q.alphaMap,F.alphaMapTransform);if(q.bumpMap){if(F.bumpMap.value=q.bumpMap,Z(q.bumpMap,F.bumpMapTransform),F.bumpScale.value=q.bumpScale,q.side===q8)F.bumpScale.value*=-1}if(q.normalMap){if(F.normalMap.value=q.normalMap,Z(q.normalMap,F.normalMapTransform),F.normalScale.value.copy(q.normalScale),q.side===q8)F.normalScale.value.negate()}if(q.displacementMap)F.displacementMap.value=q.displacementMap,Z(q.displacementMap,F.displacementMapTransform),F.displacementScale.value=q.displacementScale,F.displacementBias.value=q.displacementBias;if(q.emissiveMap)F.emissiveMap.value=q.emissiveMap,Z(q.emissiveMap,F.emissiveMapTransform);if(q.specularMap)F.specularMap.value=q.specularMap,Z(q.specularMap,F.specularMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest;let L=Q.get(q),A=L.envMap,_=L.envMapRotation;if(A){if(F.envMap.value=A,F.envMapRotation.value.setFromMatrix4(kN.makeRotationFromEuler(_)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(DY);F.reflectivity.value=q.reflectivity,F.ior.value=q.ior,F.refractionRatio.value=q.refractionRatio}if(q.lightMap)F.lightMap.value=q.lightMap,F.lightMapIntensity.value=q.lightMapIntensity,Z(q.lightMap,F.lightMapTransform);if(q.aoMap)F.aoMap.value=q.aoMap,F.aoMapIntensity.value=q.aoMapIntensity,Z(q.aoMap,F.aoMapTransform)}function Y(F,q){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,q.map)F.map.value=q.map,Z(q.map,F.mapTransform)}function $(F,q){F.dashSize.value=q.dashSize,F.totalSize.value=q.dashSize+q.gapSize,F.scale.value=q.scale}function X(F,q,L,A){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,F.size.value=q.size*L,F.scale.value=A*0.5,q.map)F.map.value=q.map,Z(q.map,F.uvTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,Z(q.alphaMap,F.alphaMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest}function U(F,q){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,F.rotation.value=q.rotation,q.map)F.map.value=q.map,Z(q.map,F.mapTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,Z(q.alphaMap,F.alphaMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest}function N(F,q){F.specular.value.copy(q.specular),F.shininess.value=Math.max(q.shininess,0.0001)}function E(F,q){if(q.gradientMap)F.gradientMap.value=q.gradientMap}function G(F,q){if(F.metalness.value=q.metalness,q.metalnessMap)F.metalnessMap.value=q.metalnessMap,Z(q.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=q.roughness,q.roughnessMap)F.roughnessMap.value=q.roughnessMap,Z(q.roughnessMap,F.roughnessMapTransform);if(q.envMap)F.envMapIntensity.value=q.envMapIntensity}function O(F,q,L){if(F.ior.value=q.ior,q.diffuseRoughness>0){if(F.diffuseRoughness.value=q.diffuseRoughness,q.diffuseRoughnessMap)F.diffuseRoughnessMap.value=q.diffuseRoughnessMap,Z(q.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(q.sheen>0){if(F.sheenColor.value.copy(q.sheenColor).multiplyScalar(q.sheen),F.sheenRoughness.value=q.sheenRoughness,q.sheenColorMap)F.sheenColorMap.value=q.sheenColorMap,Z(q.sheenColorMap,F.sheenColorMapTransform);if(q.sheenRoughnessMap)F.sheenRoughnessMap.value=q.sheenRoughnessMap,Z(q.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(q.clearcoat>0){if(F.clearcoat.value=q.clearcoat,F.clearcoatRoughness.value=q.clearcoatRoughness,q.clearcoatMap)F.clearcoatMap.value=q.clearcoatMap,Z(q.clearcoatMap,F.clearcoatMapTransform);if(q.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=q.clearcoatRoughnessMap,Z(q.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(q.clearcoatNormalMap){if(F.clearcoatNormalMap.value=q.clearcoatNormalMap,Z(q.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(q.clearcoatNormalScale),q.side===q8)F.clearcoatNormalScale.value.negate()}}if(q.dispersion>0)F.dispersion.value=q.dispersion;if(q.retroreflectivity>0)F.retroreflectivity.value=q.retroreflectivity;if(q.iridescence>0){if(F.iridescence.value=q.iridescence,F.iridescenceIOR.value=q.iridescenceIOR,F.iridescenceThicknessMinimum.value=q.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=q.iridescenceThicknessMaximum,q.iridescenceMap)F.iridescenceMap.value=q.iridescenceMap,Z(q.iridescenceMap,F.iridescenceMapTransform);if(q.iridescenceThicknessMap)F.iridescenceThicknessMap.value=q.iridescenceThicknessMap,Z(q.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(q.transmission>0){if(F.transmission.value=q.transmission,F.transmissionSamplerMap.value=L.texture,F.transmissionSamplerSize.value.set(L.width,L.height),q.transmissionMap)F.transmissionMap.value=q.transmissionMap,Z(q.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=q.thickness,q.thicknessMap)F.thicknessMap.value=q.thicknessMap,Z(q.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=q.attenuationDistance,F.attenuationColor.value.copy(q.attenuationColor)}if(q.anisotropy>0){if(F.anisotropyVector.value.set(q.anisotropy*Math.cos(q.anisotropyRotation),q.anisotropy*Math.sin(q.anisotropyRotation)),q.anisotropyMap)F.anisotropyMap.value=q.anisotropyMap,Z(q.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=q.specularIntensity,F.specularColor.value.copy(q.specularColor),q.specularColorMap)F.specularColorMap.value=q.specularColorMap,Z(q.specularColorMap,F.specularColorMapTransform);if(q.specularIntensityMap)F.specularIntensityMap.value=q.specularIntensityMap,Z(q.specularIntensityMap,F.specularIntensityMapTransform)}function R(F,q){if(q.matcap)F.matcap.value=q.matcap}function I(F,q){let L=Q.get(q).light;F.referencePosition.value.setFromMatrixPosition(L.matrixWorld),F.nearDistance.value=L.shadow.camera.near,F.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:W}}function TN(J,Q,Z,K){let W={},H={};function Y(L,A){let _=A.program;K.uniformBlockBinding(L,_,W[L.id])}function $(L,A){let _=W[L.id];if(_===void 0)R(L),_=X(L),W[L.id]=_,L.addEventListener("dispose",F);let P=A.program;K.updateUBOMapping(L,P);let z=Q.render.frame;if(H[L.id]!==z)U(L),H[L.id]=z}function X(L){let A=J.createBuffer(),_=L.__size,P=L.usage;return J.bindBuffer(J.UNIFORM_BUFFER,A),J.bufferData(J.UNIFORM_BUFFER,_,P),J.bindBuffer(J.UNIFORM_BUFFER,null),A}function U(L){let A=W[L.id],_=L.uniforms,P=L.__cache;J.bindBuffer(J.UNIFORM_BUFFER,A);for(let z=0,D=_.length;z<D;z++){let M=_[z];if(Array.isArray(M))for(let w=0,y=M.length;w<y;w++)N(M[w],z,w,P);else N(M,z,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(L,A,_,P){if(G(L,A,_,P)===!0){let{__offset:z,value:D}=L;if(Array.isArray(D)){let M=0;for(let w=0;w<D.length;w++){let y=D[w],C=I(y,!0);E(y,L.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else E(D,L.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,z,L.__data)}}function E(L,A,_){if(typeof L==="number"||typeof L==="boolean")A[_]=L;else if(L.isMatrix3)A[_]=L.elements[0],A[_+1]=L.elements[1],A[_+2]=L.elements[2],A[_+3]=0,A[_+4]=L.elements[3],A[_+5]=L.elements[4],A[_+6]=L.elements[5],A[_+7]=0,A[_+8]=L.elements[6],A[_+9]=L.elements[7],A[_+10]=L.elements[8],A[_+11]=0;else if(ArrayBuffer.isView(L))A.set(L.subarray(0,A.length-_),_);else L.toArray(A,_)}function G(L,A,_,P){let z=L.value,D=A+"_"+_;if(Array.isArray(z)){if(P[D]===void 0)P[D]=[];let M=P[D],w=!1;for(let y=0;y<z.length;y++)if(O(z[y],M,y)===!0)w=!0;return w}return O(z,P,D)}function O(L,A,_){if(A[_]===void 0){if(typeof L==="number"||typeof L==="boolean")A[_]=L;else if(ArrayBuffer.isView(L))A[_]=L.slice();else A[_]=L.clone();return!0}else{let P=A[_];if(typeof L==="number"||typeof L==="boolean"){if(P!==L)return A[_]=L,!0}else if(ArrayBuffer.isView(L))return!0;else if(P.equals(L)===!1)return P.copy(L),!0}return!1}function R(L){let A=L.uniforms,_=0,P=16;for(let D=0,M=A.length;D<M;D++){let w=Array.isArray(A[D])?A[D]:[A[D]];for(let y=0,C=w.length;y<C;y++){let v=w[y],l=Array.isArray(v.value)?v.value:[v.value],T=Array.isArray(A[D])||Array.isArray(v.value),c=_;for(let p=0,$0=l.length;p<$0;p++){let n=l[p],Q0=I(n,T),G0=_%P,A0=G0%Q0.boundary,h=G0+A0;if(_+=A0,h!==0&&P-h<Q0.storage)_+=P-h;if(p===0)c=_;_+=Q0.storage}let a=v.type==="int"?Int32Array:v.type==="uint"?Uint32Array:Float32Array;v.__data=new a((_-c)/Float32Array.BYTES_PER_ELEMENT),v.__offset=c}}let z=_%P;if(z>0)_+=P-z;return L.__size=_,L.__cache={},this}function I(L,A){let _={boundary:0,storage:0};if(typeof L==="number"||typeof L==="boolean")_.boundary=4,_.storage=4;else if(L.isVector2)_.boundary=8,_.storage=8;else if(L.isVector3||L.isColor)_.boundary=16,_.storage=12;else if(L.isVector4)_.boundary=16,_.storage=16;else if(L.isMatrix3)_.boundary=16,_.storage=48;else if(L.isMatrix4)_.boundary=16,_.storage=64;else if(L.isTexture)m0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(L))_.boundary=16,_.storage=L.byteLength;else m0("WebGLRenderer: Unsupported uniform value type.",L);if(A===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function F(L){let A=L.target;A.removeEventListener("dispose",F),J.deleteBuffer(W[A.id]),delete W[A.id],delete H[A.id]}function q(){for(let L in W)J.deleteBuffer(W[L]);W={},H={}}return{bind:Y,update:$,dispose:q}}var wN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$9=null;function SN(){if($9===null)$9=new a9(wN,16,16,s9,P8),$9.name="DFG_LUT",$9.minFilter=K8,$9.magFilter=K8,$9.wrapS=T7,$9.wrapT=T7,$9.generateMipmaps=!1,$9.needsUpdate=!0;return $9}class wK{constructor(J={}){let{canvas:Q=BH(),context:Z=null,depth:K=!0,stencil:W=!1,alpha:H=!1,antialias:Y=!1,premultipliedAlpha:$=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:E=!1,outputBufferType:G=w8}=J;this.isWebGLRenderer=!0;let O;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=Z.getContextAttributes().alpha}else O=H;let R=G,I=new Set([LZ,MZ,RZ]),F=new Set([w8,g8,r7,n9,OZ,DZ]),q=new Uint32Array(4),L=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},_=null,P=null,z=[],D=[],M=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=H9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,y=!1,C=null,v=null,l=null,T=null;this._outputColorSpace=v9;let c=0,a=0,p=null,$0=-1,n=null,Q0=new BJ,G0=new BJ,A0=null,h=new XJ(0),o=0,Z0=Q.width,W0=Q.height,X0=1,i=null,Y0=null,V0=new BJ(0,0,Z0,W0),N0=new BJ(0,0,Z0,W0),T0=!1,p0=new x8,i0=new XQ,qJ=!1,YJ=!1,DJ=new JJ,VJ=new b,fJ=new BJ,dJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pJ=!1;function uJ(){return p===null?X0:1}let x=Z;function W8(V,S){return Q.getContext(V,S)}let $J,vJ,R0,QJ,x0,d0,kJ,k,B,g,H0,K0,F0,D0,s,t,O0,j,e,r,E0,q0,M0;try{let V={alpha:!0,depth:K,stencil:W,antialias:Y,premultipliedAlpha:$,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${TW}`);if(Q.addEventListener("webglcontextlost",I0,!1),Q.addEventListener("webglcontextrestored",j0,!1),Q.addEventListener("webglcontextcreationerror",c0,!1),x===null){if(x=W8("webgl2",V),x===null)if(W8("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}w0()}catch(V){throw Q.removeEventListener("webglcontextlost",I0,!1),Q.removeEventListener("webglcontextrestored",j0,!1),Q.removeEventListener("webglcontextcreationerror",c0,!1),u0("WebGLRenderer: "+V.message),V}function w0(){if($J=new lG(x),$J.init(),E0=new AN(x,$J),vJ=new SG(x,$J,J,E0),R0=new IN(x,$J),vJ.reversedDepthBuffer&&E)R0.buffers.depth.setReversed(!0);v=x.createFramebuffer(),l=x.createFramebuffer(),T=x.createFramebuffer(),QJ=new cG(x),x0=new XN,d0=new _N(x,$J,R0,x0,vJ,E0,QJ),kJ=new mG(w),k=new s$(x),q0=new TG(x,k),B=new dG(x,k,QJ,q0),g=new sG(x,B,k,q0,QJ),j=new nG(x,vJ,d0),s=new jG(x0),H0=new $N(w,kJ,$J,vJ,q0,s),K0=new CN(w,x0),F0=new GN,D0=new DN($J),O0=new CG(w,kJ,R0,g,O,$),t=new BN(w,g,vJ),M0=new TN(x,QJ,vJ,R0),e=new wG(x,$J,QJ),r=new uG(x,$J,QJ),QJ.programs=H0.programs,w.capabilities=vJ,w.extensions=$J,w.properties=x0,w.renderLists=F0,w.shadowMap=t,w.state=R0,w.info=QJ}if(R!==w8)M=new oG(R,Q.width,Q.height,Y,K,W);let k0=new OY(w,x);this.xr=k0,this.getContext=function(){return x},this.getContextAttributes=function(){return x.getContextAttributes()},this.forceContextLoss=function(){let V=$J.get("WEBGL_lose_context");if(V)V.loseContext()},this.forceContextRestore=function(){let V=$J.get("WEBGL_lose_context");if(V)V.restoreContext()},this.getPixelRatio=function(){return X0},this.setPixelRatio=function(V){if(V===void 0)return;X0=V,this.setSize(Z0,W0,!1)},this.getSize=function(V){return V.set(Z0,W0)},this.setSize=function(V,S,d=!0){if(k0.isPresenting){m0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Z0=V,W0=S,Q.width=Math.floor(V*X0),Q.height=Math.floor(S*X0),d===!0)Q.style.width=V+"px",Q.style.height=S+"px";if(M!==null)M.setSize(Q.width,Q.height);this.setViewport(0,0,V,S)},this.getDrawingBufferSize=function(V){return V.set(Z0*X0,W0*X0).floor()},this.setDrawingBufferSize=function(V,S,d){Z0=V,W0=S,X0=d,Q.width=Math.floor(V*d),Q.height=Math.floor(S*d),this.setViewport(0,0,V,S)},this.setEffects=function(V){if(R===w8){u0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(V){for(let S=0;S<V.length;S++)if(V[S].isOutputPass===!0){m0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(V||[])},this.getCurrentViewport=function(V){return V.copy(Q0)},this.getViewport=function(V){return V.copy(V0)},this.setViewport=function(V,S,d,m){if(V.isVector4)V0.set(V.x,V.y,V.z,V.w);else V0.set(V,S,d,m);R0.viewport(Q0.copy(V0).multiplyScalar(uJ()).round())},this.getScissor=function(V){return V.copy(N0)},this.setScissor=function(V,S,d,m){if(V.isVector4)N0.set(V.x,V.y,V.z,V.w);else N0.set(V,S,d,m);R0.scissor(G0.copy(N0).multiplyScalar(uJ()).round())},this.getScissorTest=function(){return T0},this.setScissorTest=function(V){R0.setScissorTest(T0=V)},this.setOpaqueSort=function(V){i=V},this.setTransparentSort=function(V){Y0=V},this.getClearColor=function(V){return V.copy(O0.getClearColor())},this.setClearColor=function(){O0.setClearColor(...arguments)},this.getClearAlpha=function(){return O0.getClearAlpha()},this.setClearAlpha=function(){O0.setClearAlpha(...arguments)},this.clear=function(V=!0,S=!0,d=!0){let m=0;if(V){let u=!1;if(p!==null){let L0=p.texture.format;u=I.has(L0)}if(u){let L0=p.texture.type,S0=F.has(L0),B0=O0.getClearColor(),P0=O0.getClearAlpha(),f0=B0.r,s0=B0.g,KJ=B0.b;if(S0)q[0]=f0,q[1]=s0,q[2]=KJ,q[3]=P0,x.clearBufferuiv(x.COLOR,0,q);else L[0]=f0,L[1]=s0,L[2]=KJ,L[3]=P0,x.clearBufferiv(x.COLOR,0,L)}else m|=x.COLOR_BUFFER_BIT}if(S)m|=x.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(d)m|=x.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)x.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(V){V.setRenderer(this),C=V},this.dispose=function(){Q.removeEventListener("webglcontextlost",I0,!1),Q.removeEventListener("webglcontextrestored",j0,!1),Q.removeEventListener("webglcontextcreationerror",c0,!1),O0.dispose(),F0.dispose(),D0.dispose(),d0.dispose(),x0.dispose(),kJ.dispose(),g.dispose(),B.dispose(),q0.dispose(),M0.dispose(),H0.dispose(),k0.dispose(),k0.removeEventListener("sessionstart",FJ),k0.removeEventListener("sessionend",IJ),bJ.stop()};function I0(V){V.preventDefault(),s7("WebGLRenderer: Context Lost."),y=!0}function j0(){s7("WebGLRenderer: Context Restored."),y=!1;let V=QJ.autoReset,S=t.enabled,d=t.autoUpdate,m=t.needsUpdate,u=t.type;w0(),QJ.autoReset=V,t.enabled=S,t.autoUpdate=d,t.needsUpdate=m,t.type=u}function c0(V){u0("WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function _0(V){let S=V.target;S.removeEventListener("dispose",_0),UJ(S)}function UJ(V){f(V),x0.remove(V)}function f(V){let S=x0.get(V).programs;if(S!==void 0){if(S.forEach(function(d){H0.releaseProgram(d)}),V.isShaderMaterial)H0.releaseShaderCache(V)}}this.renderBufferDirect=function(V,S,d,m,u,L0){if(S===null)S=dJ;let S0=u.isMesh&&u.matrixWorld.determinantAffine()<0,B0=e0(V,S,d,m,u);R0.setMaterial(m,S0);let P0=d.index,f0=1;if(m.wireframe===!0){if(P0=B.getWireframeAttribute(d),P0===void 0)return;f0=2}let s0=d.drawRange,KJ=d.attributes.position,v0=s0.start*f0,WJ=(s0.start+s0.count)*f0;if(L0!==null)v0=Math.max(v0,L0.start*f0),WJ=Math.min(WJ,(L0.start+L0.count)*f0);if(P0!==null)v0=Math.max(v0,0),WJ=Math.min(WJ,P0.count);else if(KJ!==void 0&&KJ!==null)v0=Math.max(v0,0),WJ=Math.min(WJ,KJ.count);let cJ=WJ-v0;if(cJ<0||cJ===1/0)return;q0.setup(u,m,B0,d,P0);let PJ,AJ=e;if(P0!==null)PJ=k.get(P0),AJ=r,AJ.setIndex(PJ);if(u.isMesh)if(m.wireframe===!0)R0.setLineWidth(m.wireframeLinewidth*uJ()),AJ.setMode(x.LINES);else AJ.setMode(x.TRIANGLES);else if(u.isLine){let X8=m.linewidth;if(X8===void 0)X8=1;if(R0.setLineWidth(X8*uJ()),u.isLineSegments)AJ.setMode(x.LINES);else if(u.isLineLoop)AJ.setMode(x.LINE_LOOP);else AJ.setMode(x.LINE_STRIP)}else if(u.isPoints)AJ.setMode(x.POINTS);else if(u.isSprite)AJ.setMode(x.TRIANGLES);if(u.isBatchedMesh)if(!$J.get("WEBGL_multi_draw")){let{_multiDrawStarts:X8,_multiDrawCounts:y0,_multiDrawCount:D8}=u,OJ=P0?k.get(P0).bytesPerElement:1,x9=x0.get(m).currentProgram.getUniforms();for(let U8=0;U8<D8;U8++)x9.setValue(x,"_gl_DrawID",U8),AJ.render(X8[U8]/OJ,y0[U8])}else AJ.renderMultiDraw(u._multiDrawStarts,u._multiDrawCounts,u._multiDrawCount);else if(u.isInstancedMesh)AJ.renderInstances(v0,cJ,u.count);else if(d.isInstancedBufferGeometry){let X8=d._maxInstanceCount!==void 0?d._maxInstanceCount:1/0,y0=Math.min(d.instanceCount,X8);AJ.renderInstances(v0,cJ,y0)}else AJ.render(v0,cJ)};function J0(V,S,d,m){if(C!==null&&V.isNodeMaterial)C.setObject(m,V);if(qJ===!0)s.setState(V,d,!1);if(V.transparent===!0&&V.side===F8&&V.forceSinglePass===!1)V.side=q8,V.needsUpdate=!0,h0(V,S,m),V.side=z7,V.needsUpdate=!0,h0(V,S,m),V.side=F8;else h0(V,S,m)}this.compile=function(V,S,d=null){if(d===null)d=V;if(C!==null)C.renderStart(V,S,d);if(P=D0.get(d),P.init(S),D.push(P),d.traverseVisible(function(u){if(u.isLight&&u.layers.test(S.layers)){if(P.pushLight(u),u.castShadow)P.pushShadow(u)}}),V!==d)V.traverseVisible(function(u){if(u.isLight&&u.layers.test(S.layers)){if(P.pushLight(u),u.castShadow)P.pushShadow(u)}});if(P.setupLights(),C!==null)C.updateLights(P.state.lightsArray);if(YJ=this.localClippingEnabled,qJ=s.init(this.clippingPlanes,YJ),qJ===!0)s.setGlobalState(this.clippingPlanes,S);if(C!==null)t.render(P.state.shadowsArray,d,S);let m=new Set;if(V.traverse(function(u){if(!(u.isMesh||u.isPoints||u.isLine||u.isSprite))return;let L0=u.material;if(L0)if(Array.isArray(L0))for(let S0=0;S0<L0.length;S0++){let B0=L0[S0];J0(B0,d,S,u),m.add(B0)}else J0(L0,d,S,u),m.add(L0)}),P=D.pop(),C!==null)C.renderEnd();return m},this.compileAsync=function(V,S,d=null){let m=this.compile(V,S,d);return new Promise((u)=>{function L0(){if(m.forEach(function(S0){let P0=x0.get(S0).currentProgram;if(P0===void 0||P0.isReady())m.delete(S0)}),m.size===0){u(V);return}setTimeout(L0,10)}if($J.get("KHR_parallel_shader_compile")!==null)L0();else setTimeout(L0,10)})};let g0=null;function NJ(V){if(g0)g0(V)}function FJ(){bJ.stop()}function IJ(){bJ.start()}let bJ=new eH;if(bJ.setAnimationLoop(NJ),typeof self<"u")bJ.setContext(self);this.setAnimationLoop=function(V){g0=V,k0.setAnimationLoop(V),V===null?bJ.stop():bJ.start()},k0.addEventListener("sessionstart",FJ),k0.addEventListener("sessionend",IJ),this.render=function(V,S){if(S!==void 0&&S.isCamera!==!0){u0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(C!==null)C.renderStart(V,S);let d=k0.enabled===!0&&k0.isPresenting===!0,m=M!==null&&(p===null||d)&&M.begin(w,p);if(V.matrixWorldAutoUpdate===!0)V.updateMatrixWorld();if(S.parent===null&&S.matrixWorldAutoUpdate===!0)S.updateMatrixWorld();if(k0.enabled===!0&&k0.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(k0.cameraAutoUpdate===!0)k0.updateCamera(S);S=k0.getCamera()}if(V.isScene===!0)V.onBeforeRender(w,V,S,p);if(P=D0.get(V,D.length),P.init(S),P.state.textureUnits=d0.getTextureUnits(),D.push(P),DJ.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),S.isArrayCamera)i0.setFromArrayCamera(S);else p0.setFromProjectionMatrix(DJ,KK,S.reversedDepth);if(YJ=this.localClippingEnabled,qJ=s.init(this.clippingPlanes,YJ),_=F0.get(V,z.length),_.init(),z.push(_),this.info.render.frame++,k0.enabled===!0&&k0.isPresenting===!0){let S0=w.xr.getDepthSensingMesh();if(S0!==null)_J(S0,S,-1/0,w.sortObjects)}if(_J(V,S,0,w.sortObjects),_.finish(),C!==null)C.updateLights(P.state.lightsArray);if(w.sortObjects===!0)_.sort(i,Y0);if(pJ=k0.enabled===!1||k0.isPresenting===!1||k0.hasDepthSensing()===!1,pJ)O0.addToRenderList(_,V);if(this.info.autoReset===!0)this.info.reset();if(qJ===!0)s.beginShadows();let u=P.state.shadowsArray;if(t.render(u,V,S),qJ===!0)s.endShadows();if((m&&M.hasRenderPass())===!1){let{opaque:S0,transmissive:B0}=_;if(P.setupLights(),S.isArrayCamera){let P0=S.cameras;if(B0.length>0)for(let f0=0,s0=P0.length;f0<s0;f0++){let KJ=P0[f0];Z9(S0,B0,V,KJ)}if(pJ)O0.render(V);for(let f0=0,s0=P0.length;f0<s0;f0++){let KJ=P0[f0];TJ(_,V,KJ,KJ.viewport)}}else{if(B0.length>0)Z9(S0,B0,V,S);if(pJ)O0.render(V);TJ(_,V,S)}}if(p!==null&&a===0)d0.updateMultisampleRenderTarget(p),d0.updateRenderTargetMipmap(p);if(m)M.end(w);if(V.isScene===!0)V.onAfterRender(w,V,S);if(q0.resetDefaultState(),$0=-1,n=null,D.pop(),D.length>0){if(P=D[D.length-1],d0.setTextureUnits(P.state.textureUnits),qJ===!0)s.setGlobalState(w.clippingPlanes,P.state.camera)}else P=null;if(z.pop(),z.length>0)_=z[z.length-1];else _=null;if(C!==null)C.renderEnd()};function _J(V,S,d,m){if(V.visible===!1)return;if(V.layers.test(S.layers)){if(V.isGroup)d=V.renderOrder;else if(V.isLOD){if(V.autoUpdate===!0)V.update(S)}else if(V.isLight){if(P.pushLight(V),V.castShadow)P.pushShadow(V)}else if(V.isSprite){let S0=S.isArrayCamera?i0:p0;if(!V.frustumCulled||V.intersectsFrustum(S0)){if(m)fJ.setFromMatrixPosition(V.matrixWorld).applyMatrix4(DJ);let B0=g.update(V),P0=V.material;if(P0.visible)_.push(V,B0,P0,d,fJ.z,null,S)}}else if(V.isMesh||V.isLine||V.isPoints){let S0=S.isArrayCamera?i0:p0;if(!V.frustumCulled||V.intersectsFrustum(S0)){let B0=g.update(V),P0=V.material;if(m){if(V.boundingSphere!==void 0){if(V.boundingSphere===null)V.computeBoundingSphere();fJ.copy(V.boundingSphere.center)}else{if(B0.boundingSphere===null)B0.computeBoundingSphere();fJ.copy(B0.boundingSphere.center)}fJ.applyMatrix4(V.matrixWorld).applyMatrix4(DJ)}if(Array.isArray(P0)){let f0=B0.groups;for(let s0=0,KJ=f0.length;s0<KJ;s0++){let v0=f0[s0],WJ=P0[v0.materialIndex];if(WJ&&WJ.visible)_.push(V,B0,WJ,d,fJ.z,v0,S)}}else if(P0.visible)_.push(V,B0,P0,d,fJ.z,null,S)}}}let L0=V.children;for(let S0=0,B0=L0.length;S0<B0;S0++)_J(L0[S0],S,d,m)}function TJ(V,S,d,m){let{opaque:u,transmissive:L0,transparent:S0}=V;if(P.setupLightsView(d),qJ===!0)s.setGlobalState(w.clippingPlanes,d);if(m)R0.viewport(Q0.copy(m));if(u.length>0)E9(u,S,d);if(L0.length>0)E9(L0,S,d);if(S0.length>0)E9(S0,S,d);R0.buffers.depth.setTest(!0),R0.buffers.depth.setMask(!0),R0.buffers.color.setMask(!0),R0.setPolygonOffset(!1)}function Z9(V,S,d,m){if((d.isScene===!0?d.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[m.id]===void 0){let v0=$J.has("EXT_color_buffer_half_float")||$J.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[m.id]=new SJ(1,1,{generateMipmaps:!0,type:v0?P8:w8,minFilter:z8,samples:Math.max(4,vJ.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:HJ.workingColorSpace})}let L0=P.state.transmissionRenderTarget[m.id],S0=m.viewport||Q0;L0.setSize(S0.z*w.transmissionResolutionScale,S0.w*w.transmissionResolutionScale);let B0=w.getRenderTarget(),P0=w.getActiveCubeFace(),f0=w.getActiveMipmapLevel();if(w.setRenderTarget(L0),w.getClearColor(h),o=w.getClearAlpha(),o<1)w.setClearColor(16777215,0.5);if(w.clear(),pJ)O0.render(d);let s0=w.toneMapping;w.toneMapping=H9;let KJ=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(P.setupLightsView(m),qJ===!0)s.setGlobalState(w.clippingPlanes,m);if(E9(V,d,m),d0.updateMultisampleRenderTarget(L0),d0.updateRenderTargetMipmap(L0),$J.has("WEBGL_multisampled_render_to_texture")===!1){let v0=!1;for(let WJ=0,cJ=S.length;WJ<cJ;WJ++){let PJ=S[WJ],{object:AJ,geometry:X8,material:y0,group:D8}=PJ;if(y0.side===F8&&AJ.layers.test(m.layers)){let OJ=y0.side;y0.side=q8,y0.needsUpdate=!0,U0(AJ,d,m,X8,y0,D8),y0.side=OJ,y0.needsUpdate=!0,v0=!0}}if(v0===!0)d0.updateMultisampleRenderTarget(L0),d0.updateRenderTargetMipmap(L0)}if(w.setRenderTarget(B0,P0,f0),w.setClearColor(h,o),KJ!==void 0)m.viewport=KJ;w.toneMapping=s0}function E9(V,S,d){let m=S.isScene===!0?S.overrideMaterial:null;for(let u=0,L0=V.length;u<L0;u++){let S0=V[u],{object:B0,geometry:P0,group:f0}=S0,s0=S0.material;if(s0.allowOverride===!0&&m!==null)s0=m;if(B0.layers.test(d.layers))U0(B0,S,d,P0,s0,f0)}}function U0(V,S,d,m,u,L0){if(C!==null&&u.isNodeMaterial)C.setObject(V,u);if(V.onBeforeRender(w,S,d,m,u,L0),V.modelViewMatrix.multiplyMatrices(d.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),u.onBeforeRender(w,S,d,m,V,L0),u.transparent===!0&&u.side===F8&&u.forceSinglePass===!1)u.side=q8,u.needsUpdate=!0,w.renderBufferDirect(d,S,m,u,V,L0),u.side=z7,u.needsUpdate=!0,w.renderBufferDirect(d,S,m,u,V,L0),u.side=F8;else w.renderBufferDirect(d,S,m,u,V,L0);V.onAfterRender(w,S,d,m,u,L0)}function C0(V){let S=0;for(let d of V)if(d.texture!==null)S++;return S}function h0(V,S,d){if(S.isScene!==!0)S=dJ;let m=x0.get(V),u=P.state.lights,L0=P.state.shadowsArray,S0=u.state.version,B0=H0.getParameters(V,u.state,L0,S,d,P.state.lightProbeGridArray),P0=H0.getProgramCacheKey(B0),f0=m.programs;m.environment=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?S.environment:null,m.fog=S.fog;let s0=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap;if(m.envMap=kJ.get(V.envMap||m.environment,s0),m.envMapRotation=m.environment!==null&&V.envMap===null?S.environmentRotation:V.envMapRotation,f0===void 0)V.addEventListener("dispose",_0),f0=new Map,m.programs=f0,m.programVariants=new Map;let KJ=f0.get(P0);if(KJ!==void 0){if(m.currentProgram===KJ&&m.lightsStateVersion===S0)return CJ(V,B0),KJ}else{if(B0.uniforms=H0.getUniforms(V),C!==null&&V.isNodeMaterial)C.build(V,d,B0);V.onBeforeCompile(B0,w),KJ=H0.acquireProgram(B0,P0),f0.set(P0,KJ),m.uniforms=B0.uniforms}let v0=m.uniforms;if(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)v0.clippingPlanes=s.uniform;if(CJ(V,B0),m.needsLights=wJ(V),m.lightsStateVersion=S0,m.needsLights)v0.ambientLightColor.value=u.state.ambient,v0.lightProbe.value=u.state.probe,v0.sunLights.value=u.state.sun,v0.sunLightShadows.value=u.state.sunShadow,v0.directionalLights.value=u.state.directional,v0.directionalLightShadows.value=u.state.directionalShadow,v0.spotLights.value=u.state.spot,v0.spotLightShadows.value=u.state.spotShadow,v0.rectAreaLights.value=u.state.rectArea,v0.ltc_1.value=u.state.rectAreaLTC1,v0.ltc_2.value=u.state.rectAreaLTC2,v0.pointLights.value=u.state.point,v0.pointLightShadows.value=u.state.pointShadow,v0.hemisphereLights.value=u.state.hemi,v0.sunShadowMatrix.value=u.state.sunShadowMatrix,v0.sunShadowCascade.value=u.state.sunShadowCascade,v0.directionalShadowMatrix.value=u.state.directionalShadowMatrix,v0.spotLightMatrix.value=u.state.spotLightMatrix,v0.spotLightMap.value=u.state.spotLightMap,v0.pointShadowMatrix.value=u.state.pointShadowMatrix;return m.numLightProbeGrids=C0(P.state.lightProbeGridArray),m.currentProgram=KJ,m.uniformsList=null,KJ}function GJ(V,S,d,m,u){let L0=x0.get(V),S0=L0.currentProgram.id+","+m+","+u,B0=L0.programVariants.get(S0);if(B0===void 0)B0=h0(V,S,d),L0.programVariants.set(S0,B0);else L0.currentProgram=B0,L0.uniformsList=null,L0.outputColorSpace=m,L0.toneMapping=u;return B0}function t0(V){if(V.uniformsList===null){let S=V.currentProgram.getUniforms();V.uniformsList=X6.seqWithValue(S.seq,V.uniforms)}return V.uniformsList}function CJ(V,S){let d=x0.get(V);d.outputColorSpace=S.outputColorSpace,d.batching=S.batching,d.batchingColor=S.batchingColor,d.instancing=S.instancing,d.instancingColor=S.instancingColor,d.instancingMorph=S.instancingMorph,d.skinning=S.skinning,d.morphTargets=S.morphTargets,d.morphNormals=S.morphNormals,d.morphColors=S.morphColors,d.morphTargetsCount=S.morphTargetsCount,d.numClippingPlanes=S.numClippingPlanes,d.numIntersection=S.numClipIntersection,d.vertexAlphas=S.vertexAlphas,d.vertexTangents=S.vertexTangents,d.toneMapping=S.toneMapping}function e0(V,S,d,m,u){if(S.isScene!==!0)S=dJ;d0.resetTextureUnits();let L0=S.fog,S0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?S.environment:null,B0=p===null?w.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:HJ.workingColorSpace,P0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,f0=kJ.get(m.envMap||S0,P0),s0=m.vertexColors===!0&&!!d.attributes.color&&d.attributes.color.itemSize===4,KJ=!!d.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),v0=!!d.morphAttributes.position,WJ=!!d.morphAttributes.normal,cJ=!!d.morphAttributes.color,PJ=H9;if(m.toneMapped){if(p===null||p.isXRRenderTarget===!0)PJ=w.toneMapping}let AJ=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,X8=AJ!==void 0?AJ.length:0,y0=x0.get(m),D8=P.state.lights;if(qJ===!0){if(YJ===!0||V!==n){let yJ=V===n&&m.id===$0;s.setState(m,V,yJ)}}let OJ=!1,x9=!1;if(m.version===y0.__version){if(y0.needsLights&&y0.lightsStateVersion!==D8.state.version)OJ=!0;else if(u.isBatchedMesh&&y0.batching===!1)OJ=!0;else if(!u.isBatchedMesh&&y0.batching===!0)OJ=!0;else if(u.isBatchedMesh&&y0.batchingColor===!0&&u._colorsTexture===null)OJ=!0;else if(u.isBatchedMesh&&y0.batchingColor===!1&&u._colorsTexture!==null)OJ=!0;else if(u.isInstancedMesh&&y0.instancing===!1)OJ=!0;else if(!u.isInstancedMesh&&y0.instancing===!0)OJ=!0;else if(u.isSkinnedMesh&&y0.skinning===!1)OJ=!0;else if(!u.isSkinnedMesh&&y0.skinning===!0)OJ=!0;else if(u.isInstancedMesh&&y0.instancingColor===!0&&u.instanceColor===null)OJ=!0;else if(u.isInstancedMesh&&y0.instancingColor===!1&&u.instanceColor!==null)OJ=!0;else if(u.isInstancedMesh&&y0.instancingMorph===!0&&u.morphTexture===null)OJ=!0;else if(u.isInstancedMesh&&y0.instancingMorph===!1&&u.morphTexture!==null)OJ=!0;else if(y0.envMap!==f0)OJ=!0;else if(m.fog===!0&&y0.fog!==L0)OJ=!0;else if(y0.numClippingPlanes!==void 0&&(y0.numClippingPlanes!==s.numPlanes||y0.numIntersection!==s.numIntersection))OJ=!0;else if(y0.vertexAlphas!==s0)OJ=!0;else if(y0.vertexTangents!==KJ)OJ=!0;else if(y0.morphTargets!==v0)OJ=!0;else if(y0.morphNormals!==WJ)OJ=!0;else if(y0.morphColors!==cJ)OJ=!0;else if(y0.morphTargetsCount!==X8)OJ=!0;else if(y0.numLightProbeGrids!==C0(P.state.lightProbeGridArray))OJ=!0;else if(y0.outputColorSpace!==B0||y0.toneMapping!==PJ)x9=!0}else OJ=!0,y0.__version=m.version;let U8=y0.currentProgram;if(OJ===!0||x9===!0){if(U8=x9===!0?GJ(m,S,u,B0,PJ):h0(m,S,u),C&&m.isNodeMaterial)C.onUpdateProgram(m,U8,y0)}let D6=!1,P9=!1,g9=!1,EJ=U8.getUniforms(),H8=y0.uniforms;if(R0.useProgram(U8.program))D6=!0,P9=!0,g9=!0;if(m.id!==$0)$0=m.id,P9=!0;if(D6||n!==V){if(R0.buffers.depth.getReversed()&&V.reversedDepth!==!0)V._reversedDepth=!0,V.updateProjectionMatrix();EJ.setValue(x,"projectionMatrix",V.projectionMatrix),EJ.setValue(x,"viewMatrix",V.matrixWorldInverse);let Q8=EJ.map.cameraPosition;if(Q8!==void 0)Q8.setValue(x,VJ.setFromMatrixPosition(V.matrixWorld));if(vJ.logarithmicDepthBuffer)EJ.setValue(x,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)EJ.setValue(x,"isOrthographic",V.isOrthographicCamera===!0);if(n!==V)n=V,P9=!0,g9=!0}if(y0.needsLights){if(D8.state.sunShadowMap.length>0)EJ.setValue(x,"sunShadowMap",D8.state.sunShadowMap,d0);if(D8.state.directionalShadowMap.length>0)EJ.setValue(x,"directionalShadowMap",D8.state.directionalShadowMap,d0);if(D8.state.spotShadowMap.length>0)EJ.setValue(x,"spotShadowMap",D8.state.spotShadowMap,d0);if(D8.state.pointShadowMap.length>0)EJ.setValue(x,"pointShadowMap",D8.state.pointShadowMap,d0)}if(u.isSkinnedMesh){EJ.setOptional(x,u,"bindMatrix"),EJ.setOptional(x,u,"bindMatrixInverse");let yJ=u.skeleton;if(yJ){if(yJ.boneTexture===null)yJ.computeBoneTexture();EJ.setValue(x,"boneTexture",yJ.boneTexture,d0)}}if(u.isBatchedMesh){if(EJ.setOptional(x,u,"batchingTexture"),EJ.setValue(x,"batchingTexture",u._matricesTexture,d0),EJ.setOptional(x,u,"batchingIdTexture"),EJ.setValue(x,"batchingIdTexture",u._indirectTexture,d0),EJ.setOptional(x,u,"batchingColorTexture"),u._colorsTexture!==null)EJ.setValue(x,"batchingColorTexture",u._colorsTexture,d0)}let c8=d.morphAttributes;if(c8.position!==void 0||c8.normal!==void 0||c8.color!==void 0)j.update(u,d,U8);if(P9||y0.receiveShadow!==u.receiveShadow)y0.receiveShadow=u.receiveShadow,EJ.setValue(x,"receiveShadow",u.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&S.environment!==null)H8.envMapIntensity.value=S.environmentIntensity;if(H8.dfgLUT!==void 0)H8.dfgLUT.value=SN();if(P9){if(EJ.setValue(x,"toneMappingExposure",w.toneMappingExposure),y0.needsLights)hJ(H8,g9);if(L0&&m.fog===!0)K0.refreshFogUniforms(H8,L0);if(K0.refreshMaterialUniforms(H8,m,X0,W0,P.state.transmissionRenderTarget[V.id]),y0.needsLights&&y0.numLightProbeGrids>0){let yJ=A,Q8=0;for(let q9 of P.state.lightProbeGridArray){if(q9.texture===null)continue;yJ.textures[Q8]=q9.texture,yJ.min[Q8]=q9.boundingBox.min,yJ.max[Q8]=q9.boundingBox.max,yJ.resolution[Q8]=q9.resolution,Q8++}for(let q9 in yJ)yJ[q9].length=Q8;H8.probesSH.value=yJ.textures,H8.probesMin.value=yJ.min,H8.probesMax.value=yJ.max,H8.probesResolution.value=yJ.resolution}X6.upload(x,t0(y0),H8,d0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)X6.upload(x,t0(y0),H8,d0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)EJ.setValue(x,"center",u.center);if(EJ.setValue(x,"modelViewMatrix",u.modelViewMatrix),EJ.setValue(x,"normalMatrix",u.normalMatrix),EJ.setValue(x,"modelMatrix",u.matrixWorld),m.uniformsGroups!==void 0){let yJ=m.uniformsGroups;for(let Q8=0,q9=yJ.length;Q8<q9;Q8++){let tK=yJ[Q8];M0.update(tK,U8),M0.bind(tK,U8)}}return U8}function hJ(V,S){V.ambientLightColor.needsUpdate=S,V.lightProbe.needsUpdate=S,V.sunLights.needsUpdate=S,V.sunLightShadows.needsUpdate=S,V.directionalLights.needsUpdate=S,V.directionalLightShadows.needsUpdate=S,V.pointLights.needsUpdate=S,V.pointLightShadows.needsUpdate=S,V.spotLights.needsUpdate=S,V.spotLightShadows.needsUpdate=S,V.rectAreaLights.needsUpdate=S,V.hemisphereLights.needsUpdate=S}function wJ(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return a},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(V,S,d){let m=x0.get(V);if(m.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;x0.get(V.texture).__webglTexture=S,x0.get(V.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:d,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,S){let d=x0.get(V);d.__webglFramebuffer=S,d.__useDefaultFramebuffer=S===void 0},this.setRenderTarget=function(V,S=0,d=0){p=V,c=S,a=d;let m=null,u=!1,L0=!1;if(V){let B0=x0.get(V);if(B0.__useDefaultFramebuffer!==void 0){R0.bindFramebuffer(x.FRAMEBUFFER,B0.__webglFramebuffer),Q0.copy(V.viewport),G0.copy(V.scissor),A0=V.scissorTest,R0.viewport(Q0),R0.scissor(G0),R0.setScissorTest(A0),$0=-1;return}else if(B0.__webglFramebuffer===void 0)d0.setupRenderTarget(V);else if(B0.__hasExternalTextures)d0.rebindTextures(V,x0.get(V.texture).__webglTexture,x0.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let s0=V.depthTexture;if(B0.__boundDepthTexture!==s0){if(s0!==null&&x0.has(s0)&&(V.width!==s0.image.width||V.height!==s0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");d0.setupDepthRenderbuffer(V)}}let P0=V.texture;if(P0.isData3DTexture||P0.isDataArrayTexture||P0.isCompressedArrayTexture)L0=!0;let f0=x0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget){if(Array.isArray(f0[S]))m=f0[S][d];else m=f0[S];u=!0}else if(V.samples>0&&d0.useMultisampledRTT(V)===!1)m=x0.get(V).__webglMultisampledFramebuffer;else if(Array.isArray(f0))m=f0[d];else m=f0;Q0.copy(V.viewport),G0.copy(V.scissor),A0=V.scissorTest}else Q0.copy(V0).multiplyScalar(X0).floor(),G0.copy(N0).multiplyScalar(X0).floor(),A0=T0;if(d!==0)m=v;if(R0.bindFramebuffer(x.FRAMEBUFFER,m))R0.drawBuffers(V,m);if(R0.viewport(Q0),R0.scissor(G0),R0.setScissorTest(A0),u){let B0=x0.get(V.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_CUBE_MAP_POSITIVE_X+S,B0.__webglTexture,d)}else if(L0){let B0=S;for(let P0=0;P0<V.textures.length;P0++){let f0=x0.get(V.textures[P0]);x.framebufferTextureLayer(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0+P0,f0.__webglTexture,d,B0)}}else if(V!==null&&d!==0){let B0=x0.get(V.texture);x.framebufferTexture2D(x.FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,B0.__webglTexture,d)}$0=-1};function RJ(V){let S=x0.get(V);if(S.__readFormat!==V.format||S.__readType!==V.type)S.__readFormat=V.format,S.__readType=V.type,S.__formatReadable=vJ.textureFormatReadable(V.format),S.__typeReadable=vJ.textureTypeReadable(V.type);return S}if(this.readRenderTargetPixels=function(V,S,d,m,u,L0,S0,B0=0){if(!(V&&V.isWebGLRenderTarget)){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let P0=x0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&S0!==void 0){if(P0=P0[S0],Array.isArray(P0))P0=P0[0]}if(P0){R0.bindFramebuffer(x.FRAMEBUFFER,P0);try{let f0=V.textures[B0],s0=f0.format,KJ=f0.type;if(V.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+B0);let v0=RJ(f0);if(v0.__formatReadable===!1){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(v0.__typeReadable===!1){u0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(S>=0&&S<=V.width-m&&(d>=0&&d<=V.height-u))x.readPixels(S,d,m,u,E0.convert(s0),E0.convert(KJ),L0)}finally{let f0=p!==null?x0.get(p).__webglFramebuffer:null;R0.bindFramebuffer(x.FRAMEBUFFER,f0)}}},this.readRenderTargetPixelsAsync=async function(V,S,d,m,u,L0,S0,B0=0){if(!(V&&V.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let P0=x0.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&S0!==void 0){if(P0=P0[S0],Array.isArray(P0))P0=P0[0]}if(P0)if(S>=0&&S<=V.width-m&&(d>=0&&d<=V.height-u)){R0.bindFramebuffer(x.FRAMEBUFFER,P0);let f0=V.textures[B0],s0=f0.format,KJ=f0.type;if(V.textures.length>1)x.readBuffer(x.COLOR_ATTACHMENT0+B0);let v0=RJ(f0);if(v0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(v0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let WJ=x.createBuffer();x.bindBuffer(x.PIXEL_PACK_BUFFER,WJ),x.bufferData(x.PIXEL_PACK_BUFFER,L0.byteLength,x.STREAM_READ),x.readPixels(S,d,m,u,E0.convert(s0),E0.convert(KJ),0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null);let cJ=p!==null?x0.get(p).__webglFramebuffer:null;R0.bindFramebuffer(x.FRAMEBUFFER,cJ);let PJ=x.fenceSync(x.SYNC_GPU_COMMANDS_COMPLETE,0);return x.flush(),await _H(x,PJ,4),x.bindBuffer(x.PIXEL_PACK_BUFFER,WJ),x.getBufferSubData(x.PIXEL_PACK_BUFFER,0,L0),x.bindBuffer(x.PIXEL_PACK_BUFFER,null),x.deleteBuffer(WJ),x.deleteSync(PJ),L0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,S=null,d=0){let m=Math.pow(2,-d),u=Math.floor(V.image.width*m),L0=Math.floor(V.image.height*m),S0=S!==null?S.x:0,B0=S!==null?S.y:0;d0.setTexture2D(V,0),x.copyTexSubImage2D(x.TEXTURE_2D,d,0,0,S0,B0,u,L0),R0.unbindTexture()},this.copyTextureToTexture=function(V,S,d=null,m=null,u=0,L0=0){let S0,B0,P0,f0,s0,KJ,v0,WJ,cJ,PJ=V.isCompressedTexture?V.mipmaps[L0]:V.image;if(d!==null)S0=d.max.x-d.min.x,B0=d.max.y-d.min.y,P0=d.isBox3?d.max.z-d.min.z:1,f0=d.min.x,s0=d.min.y,KJ=d.isBox3?d.min.z:0;else{let EJ=Math.pow(2,-u);if(S0=Math.floor(PJ.width*EJ),B0=Math.floor(PJ.height*EJ),V.isDataArrayTexture)P0=PJ.depth;else if(V.isData3DTexture)P0=Math.floor(PJ.depth*EJ);else P0=1;f0=0,s0=0,KJ=0}if(m!==null)v0=m.x,WJ=m.y,cJ=m.z;else v0=0,WJ=0,cJ=0;let AJ=E0.convert(S.format),X8=E0.convert(S.type),y0;if(S.isData3DTexture)d0.setTexture3D(S,0),y0=x.TEXTURE_3D;else if(S.isDataArrayTexture||S.isCompressedArrayTexture)d0.setTexture2DArray(S,0),y0=x.TEXTURE_2D_ARRAY;else d0.setTexture2D(S,0),y0=x.TEXTURE_2D;R0.activeTexture(x.TEXTURE0),R0.pixelStorei(x.UNPACK_FLIP_Y_WEBGL,S.flipY),R0.pixelStorei(x.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),R0.pixelStorei(x.UNPACK_ALIGNMENT,S.unpackAlignment);let D8=R0.getParameter(x.UNPACK_ROW_LENGTH),OJ=R0.getParameter(x.UNPACK_IMAGE_HEIGHT),x9=R0.getParameter(x.UNPACK_SKIP_PIXELS),U8=R0.getParameter(x.UNPACK_SKIP_ROWS),D6=R0.getParameter(x.UNPACK_SKIP_IMAGES);R0.pixelStorei(x.UNPACK_ROW_LENGTH,PJ.width),R0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,PJ.height),R0.pixelStorei(x.UNPACK_SKIP_PIXELS,f0),R0.pixelStorei(x.UNPACK_SKIP_ROWS,s0),R0.pixelStorei(x.UNPACK_SKIP_IMAGES,KJ);let P9=V.isDataArrayTexture||V.isData3DTexture,g9=S.isDataArrayTexture||S.isData3DTexture;if(V.isDepthTexture){let EJ=x0.get(V),H8=x0.get(S),c8=x0.get(EJ.__renderTarget),yJ=x0.get(H8.__renderTarget);R0.bindFramebuffer(x.READ_FRAMEBUFFER,c8.__webglFramebuffer),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,yJ.__webglFramebuffer);for(let Q8=0;Q8<P0;Q8++){if(P9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x0.get(V).__webglTexture,u,KJ+Q8),x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x0.get(S).__webglTexture,L0,cJ+Q8);x.blitFramebuffer(f0,s0,f0+S0,s0+B0,v0,WJ,v0+S0,WJ+B0,x.DEPTH_BUFFER_BIT,x.NEAREST)}R0.bindFramebuffer(x.READ_FRAMEBUFFER,null),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(u!==0||V.isRenderTargetTexture||x0.has(V)){let EJ=x0.get(V),H8=x0.get(S);R0.bindFramebuffer(x.READ_FRAMEBUFFER,l),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,T);for(let c8=0;c8<P0;c8++){if(P9)x.framebufferTextureLayer(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,EJ.__webglTexture,u,KJ+c8);else x.framebufferTexture2D(x.READ_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,EJ.__webglTexture,u);if(g9)x.framebufferTextureLayer(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,H8.__webglTexture,L0,cJ+c8);else x.framebufferTexture2D(x.DRAW_FRAMEBUFFER,x.COLOR_ATTACHMENT0,x.TEXTURE_2D,H8.__webglTexture,L0);if(u!==0)x.blitFramebuffer(f0,s0,f0+S0,s0+B0,v0,WJ,v0+S0,WJ+B0,x.COLOR_BUFFER_BIT,x.NEAREST);else if(g9)x.copyTexSubImage3D(y0,L0,v0,WJ,cJ+c8,f0,s0,S0,B0);else x.copyTexSubImage2D(y0,L0,v0,WJ,f0,s0,S0,B0)}R0.bindFramebuffer(x.READ_FRAMEBUFFER,null),R0.bindFramebuffer(x.DRAW_FRAMEBUFFER,null)}else if(g9)if(V.isDataTexture||V.isData3DTexture)x.texSubImage3D(y0,L0,v0,WJ,cJ,S0,B0,P0,AJ,X8,PJ.data);else if(S.isCompressedArrayTexture)x.compressedTexSubImage3D(y0,L0,v0,WJ,cJ,S0,B0,P0,AJ,PJ.data);else x.texSubImage3D(y0,L0,v0,WJ,cJ,S0,B0,P0,AJ,X8,PJ);else if(V.isDataTexture)x.texSubImage2D(x.TEXTURE_2D,L0,v0,WJ,S0,B0,AJ,X8,PJ.data);else if(V.isCompressedTexture)x.compressedTexSubImage2D(x.TEXTURE_2D,L0,v0,WJ,PJ.width,PJ.height,AJ,PJ.data);else x.texSubImage2D(x.TEXTURE_2D,L0,v0,WJ,S0,B0,AJ,X8,PJ);if(R0.pixelStorei(x.UNPACK_ROW_LENGTH,D8),R0.pixelStorei(x.UNPACK_IMAGE_HEIGHT,OJ),R0.pixelStorei(x.UNPACK_SKIP_PIXELS,x9),R0.pixelStorei(x.UNPACK_SKIP_ROWS,U8),R0.pixelStorei(x.UNPACK_SKIP_IMAGES,D6),L0===0&&S.generateMipmaps===!0&&S.mipmapsAutoUpdate===!0)x.generateMipmap(y0);R0.unbindTexture()},this.initRenderTarget=function(V){if(x0.get(V).__webglFramebuffer===void 0)d0.setupRenderTarget(V)},this.initTexture=function(V){if(V.isCubeTexture)d0.setTextureCube(V,0);else if(V.isData3DTexture)d0.setTexture3D(V,0);else if(V.isDataArrayTexture||V.isCompressedArrayTexture)d0.setTexture2DArray(V,0);else d0.setTexture2D(V,0);R0.unbindTexture()},this.resetState=function(){c=0,a=0,p=null,R0.reset(),q0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return KK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=HJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=HJ._getUnpackColorSpace()}}var I8=3.62,N6=2.52,U9=5.46,RY=2.52,v7=[1.47,4.2].map((J)=>({z:J,width:1.14,bottom:0.69,top:2.06})),SK=Math.hypot(0.83,0.345,0.455),jK={dir:[0.83/SK,0.345/SK,0.455/SK],color:[1.38,1.2,0.96]},xJ={x:2.885,z:4.21,angle:-2.677};var v8={room:[0.14,0,0.02],origin:[2.856,0,0.452],yaw:-0.616,drums:{snare:[-0.183,0.704,0.312,0.151,0.293,-0.19],high:[-0.12,0.897,0.031,0.114,0.671,-0.24],mid:[0.146,0.852,0.035,0.112,0.598,-0.09],low:[0.291,0.664,0.331,0.123,0.332,-0.39]},cymbals:{hat:[-0.369,0.927,0.177,0.119,0.197,-0.095],crash:[-0.234,1.141,0.016,0.151,0.314,0.03],ride:[0.409,1.06,0.226,0.186,0.41,0.168]}},MY=0.3;function vK(J,Q){let Z=Math.min(1,J/(Q*0.3)),K=Math.max(0,(J/Q-0.965)/0.035);return 0.0165*(1-Z*Z*(3-2*Z))-0.0105*(J/Q)**1.6-0.0035*K*K}var y8=384,h9=128,y7=y8+2*h9,_9=[0.27,0.73].flatMap((J)=>[0.17,0.5,0.84].map((Q)=>[+(I8*J).toFixed(3),1.22,+(U9*Q).toFixed(3)])),$8=[0.03,0.09,0.2,0.38,0.62];function yK(J,Q=1){let Z=new a9(J,y8*_9.length/Q,y7/Q,s6,n6);return Z.internalFormat="RGB9_E5",Z.minFilter=Z.magFilter=K8,Z.generateMipmaps=!1,Z.needsUpdate=!0,Z}var jN=(J,Q)=>{let Z=new Uint32Array(Q);for(let K=0;K<Q;K++){let W=Math.max(0,J[K*4]),H=Math.max(0,J[K*4+1]),Y=Math.max(0,J[K*4+2]),$=Math.max(W,H,Y,0.000001),X=Math.max(-16,Math.floor(Math.log2($)))+16,U=2**(X-24);if(Math.round($/U)>511)X++,U*=2;Z[K]=(X<<27|Math.round(Y/U)<<18|Math.round(H/U)<<9|Math.round(W/U))>>>0}return Z};async function LY(J,Q,Z,K){let W=new SJ(y8*_9.length,y7,{type:S8,depthBuffer:!1}),H=new jJ(new e8(2,2),new lJ({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new l0},tile:{value:1},size:{value:Z}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));H.frustumCulled=!1;let Y=new Y9(-1,1,1,-1,0,2),$=H.material.uniforms,X=W.width*y7,U=new S7(Z,{type:P8,generateMipmaps:!0,minFilter:z8}),N;K(null);for(let E=0;E<2;E++){for(let[O,R]of _9.entries()){console.info("Pass",E+1,"probe",O+1);let I=new Q7(0.05,32,U);I.position.set(...R),I.update(J,Q),$.src.value=U.texture;for(let[F,q]of $8.entries()){let L=F?h9:y8,A=O*y8+(F?(F-1)%2*h9:0),_=F?y8+Math.floor((F-1)/2)*h9:0;$.alpha.value=q,$.tile.value=L,$.origin.value.set(A,_),W.viewport.set(A,_,L,L),W.scissor.set(A,_,L,L),W.scissorTest=!0;let P=J.autoClear;J.autoClear=!1,J.setRenderTarget(W),J.render(H,Y),J.setRenderTarget(null),J.autoClear=P}}let G=new Float32Array(X*4);J.readRenderTargetPixels(W,0,0,W.width,y7,G),N=jN(G,X),K(yK(N))}return N}async function fK(J){let Q=await fetch(J);if(!Q.ok)throw Error("Could not load "+J+" ("+Q.status+")");return Q}function VY(){let J=navigator.connection,Q=performance.getEntriesByType("resource").filter((H)=>H.transferSize>0&&H.encodedBodySize>30000&&H.responseEnd>H.responseStart&&/\/(app\.js|poster[^/]*|doorway-[^/]*|entry\.dat)($|\?)/.test(H.name)),Z=Q.reduce((H,Y)=>H+Y.encodedBodySize,0),K=Q.reduce((H,Y)=>H+Y.responseEnd-Y.responseStart,0),W=K?Z*0.008/K:J?.downlink;return{mbps:W,saveData:!!J?.saveData,slow:!!J?.saveData||W<8||!K&&/2g|3g/.test(J?.effectiveType)}}async function bK(J,Q){let Z=J==="./entry.dat"&&window.starterRoom;window.starterRoom=null;let K=Z&&await Z.catch(()=>null)||await fK(J);if(!K.ok)throw Error("Could not load "+J+" ("+K.status+")");let W=Number(K.headers.get("content-length"));if(!W||!Q){let N=await K.arrayBuffer();return Q?.(1),N}let H=K.body.getReader(),Y=[],$=0;for(;;){let{done:N,value:E}=await H.read();if(N)break;Y.push(E),$+=E.byteLength,Q(Math.min(1,$/W))}let X=new Uint8Array($),U=0;for(let N of Y)X.set(N,U),U+=N.byteLength;return X.buffer}function BY(){let J=new URL("./decode-worker.js",import.meta.url);return J.search=new URL(import.meta.url).search,new Worker(J,{type:"module"})}var _Q=BY(),IY=!1;_Q.onerror=()=>{IY=!0};function hK(J,Q,Z){return new Promise((K,W)=>{let H=_Q&&!IY?_Q:BY();_Q=null,H.onmessage=({data:Y})=>{H.terminate(),Y.error?W(Error(Y.error)):K(Y.result)},H.onerror=(Y)=>{H.terminate(),W(Error(Y.message||"Could not decode the room"))},H.postMessage({kind:J,bytes:Q,options:Z},[Q])})}async function xK(J,Q,Z=!1){let K=J?2:1,W=await bK(Z?"./entry.dat":J?"./mobile/room.dat":"./room.dat",Q),{info:H,images:Y,atlas:$,models:X}=await hK("room",W,{phone:J,atlasWidth:y8*_9.length/K});return{images:Object.fromEntries(Object.entries(Y).map(([U,N])=>[U,new Blob([N],{type:"image/webp"})])),atlas:$&&yK($,K),models:X.map(({position:U,normal:N,uv:E,index:G,light:O,ranges:R,proxy:I,parts:F},q)=>{let L=H.models[q],A=new Y8;A.setAttribute("position",new iJ(U,3)),A.setAttribute("normal",new iJ(N,4,!0)),A.setAttribute("uv",J?new YQ(E,2):new iJ(E,2)),A.setIndex(new iJ(G,1));let _=new $Q(O,12);return["skyDirect","skyBounce","sunBounce"].forEach((P,z)=>A.setAttribute(P,new Q6(_,4,4*z,!0))),{g:A,m:{...L,color:new XJ(...L.color)},ranges:R,proxy:I,parts:F}})}}var _Y={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},vN;function AY(){return vN??=(async()=>{try{let J=document.createElement("canvas");J.width=1,J.height=2;let Q=J.getContext("2d",{willReadFrequently:!0});Q.fillStyle="#fff",Q.fillRect(0,0,1,1);let Z=await new Promise((W)=>J.toBlob(W)),K=await createImageBitmap(Z,_Y);return Q.clearRect(0,0,1,2),Q.drawImage(K,0,0),Q.getImageData(0,1,1,1).data[0]>128}catch{return!1}})()}AY();async function E6(J,Q){if(await AY()){let K=typeof J==="string"?await(await fK(J)).blob():J,W=new sJ(await createImageBitmap(K,_Y));return W.flipY=!1,W.needsUpdate=!0,W.name=Q,W}let Z=typeof J==="string"?J:URL.createObjectURL(J);try{let K=await new OQ().loadAsync(Z);return K.name=Q,K}finally{if(Z!==J)URL.revokeObjectURL(Z)}}async function gK(J,Q,Z,K){let W=K?Object.keys(K):await(await fK("./textures.json")).json(),H={},Y=0,$=Math.min(Q?2:8,J.capabilities.getMaxAnisotropy());return await Promise.all(W.map(async(X)=>{let U=(Q?"./mobile/":"./t/")+X+".webp",N=H[X]=await E6(K?K[X]:U,U),E=X.startsWith("hills")||X==="ground";if(N.colorSpace=E?B9:v9,N.wrapS=N.wrapT=E?T7:C7,E)N.generateMipmaps=!1,N.minFilter=K8;N.anisotropy=$,Z?.(++Y/W.length)})),H}async function zY(J,Q,Z){let K=await bK((Q?"./mobile/":"./")+J+".dat");return hK("sky",K,{models:Z.map(({g:W,m:H})=>({v:H.v,steps:H.steps,turns:H.turns,index:W.index.array}))})}async function PY(J,Q,Z){let K=(await hK("raw",await bK(J?"./entry-lamp.dat":Q?"./mobile/lamp.dat":"./lamp.dat"))).buffer;if(K.byteLength!==Z.reduce((H,{m:Y})=>H+4*Y.v,0))throw Error("Lamp version mismatch");let W=0;for(let{m:H,g:Y}of Z)Y.setAttribute("lampLight",new iJ(new Uint8Array(K,W,4*H.v),4,!0)),W+=4*H.v}function yN(J){return J.wrapS=J.wrapT=C7,J.magFilter=K8,J.minFilter=z8,J.generateMipmaps=!0,J.needsUpdate=!0,J}function kY(J){let Q=J?512:1024,Z=Q/640,K=new Uint8Array(Q*Q*4),W=973,H=()=>(W=Math.imul(W,1664525)+1013904223>>>0)/4294967296,Y=Math.PI*2;for(let $=0;$<16;$++){let X=H()*Y,U=H()*Y,N=H()*Y,E=H()*124-62;for(let G=0;G<Q;G++){let O=Y*G/Q,R=128+E+34*Math.sin(3*O+X)+17*Math.sin(8*O+U)+8*Math.sin(19*O+N)+4*Math.sin(37*O+U),I=(G*Q+$*Q/16)*4;for(let F=I;F<I+Q/4;F+=4)K[F]=K[F+1]=128,K[F+3]=R}}for(let $=0;$<1550;$++){let X=H()*Q,U=H()*Q,N=(0.55+2.45*H()**4)*Z,E=N*(0.88+H()*0.4);for(let G=Math.floor(U-E);G<=U+E+1;G++)for(let O=Math.floor(X-N);O<=X+N+1;O++){let R=(O-X)/N,I=(G-U)/E,F=Math.min(1,0.5+(1-Math.sqrt(R*R+I*I))*N),q=4*((G&Q-1)*Q+(O&Q-1));if(F*255<=K[q+2])continue;K[q]=128+R*F*126,K[q+1]=128+I*F*126,K[q+2]=F*255}}return yN(new a9(K,Q,Q))}var CY=`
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
}`,TY=`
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
}`;var oJ=(J)=>J.toFixed(4),wY=`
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
}`,SY=`
centroid varying vec3 world,N,indirect,skylight,mean;
centroid varying vec2 tex;
uniform vec3 albedo, lighting;
uniform sampler2D surface,paper,next;
uniform float turn,tvSpread;
uniform vec3 tvAt,tvFacing,tvGlow;
uniform vec4 params;
uniform vec2 stage;
uniform float wipe;
float mode;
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
const int PROBES=${_9.length};
const vec3 spot[PROBES]=vec3[PROBES](${_9.map((J)=>"vec3("+J.map(oJ)+")")});
vec2 octa(vec3 d){
 d/=abs(d.x)+abs(d.y)+abs(d.z);
 return d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);
}
vec3 level(int probe,vec2 e,int l){
 float s=l==0?${oJ(y8)}:${oJ(h9)};
 vec2 at=vec2(float(probe)*${oJ(y8)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${oJ(h9)},${oJ(y8)}+float((l-1)/2)*${oJ(h9)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${oJ(y8*_9.length)},${oJ(y7)}),0.).rgb;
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
 float k=alpha<${oJ($8[1])}?(alpha-${oJ($8[0])})/${oJ($8[1]-$8[0])}:alpha<${oJ($8[2])}?1.+(alpha-${oJ($8[1])})/${oJ($8[2]-$8[1])}:alpha<${oJ($8[3])}?2.+(alpha-${oJ($8[2])})/${oJ($8[3]-$8[2])}:3.+(alpha-${oJ($8[3])})/${oJ($8[4]-$8[3])};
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
 // Every ray in the widest possible penumbra is blocked, so skip the second set.
 if(total>float(SEARCH)-.5)return 0.;
 float gap=max(0.,(z-blockers/total)*shadowInfo.z);
 float radius=clamp(gap*.0062,.0014,.034)/shadowInfo.y,lit=0.;
 for(int i=0;i<TAPS;i++){
  float t=float(i)+.5,k=t*2.39996+1.;
  lit+=step(z,texture2D(shadowMap,q.xy+turn*vec2(cos(k),sin(k))*sqrt(t/float(TAPS))*radius).x);
 }
 return lit/float(TAPS);
}
void main(){
 mode=gl_FragCoord.x<wipe?stage.x:stage.y;
 // The mesh view keeps depth so hidden edges stay hidden behind solid parts.
 if(mode==4.){gl_FragColor=vec4(.0035,.0062,.005,finishType==17.?0.:1.);return;}
 vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;
 vec3 eye=normalize(cameraPosition-world);
 vec2 st=tex;
 vec3 tint=hasTexture>.5?texture2D(surface,st).rgb:vec3(1.);
 // A new channel crosses the set from left to right behind a bright seam.
 float seam=0.;
 if(finishType==5.&&turn>0.){
  float x=tex.x-mix(-.05,1.05,turn);
  tint=mix(texture2D(next,st).rgb,tint,smoothstep(-.003,.003,x));
  seam=1.-smoothstep(.0015,.005,abs(x));
 }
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
  // The television is a broad panel, so its light falls off gently up close.
  vec3 toTv=tvAt-world;
  float t2=max(.0001,dot(toTv,toTv));
  ambient+=tvGlow*max(0.,dot(n,toTv))*max(0.,-dot(tvFacing,toTv))/(t2*(t2+tvSpread));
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
   vec3 image=tint*(.075+.17*tint*tint)+seam*.3;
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
 if(mode==3.)c=.64*beam*max(0.,dot(n0,sunDir))+vec3(.0012,.0016,.0022);
 gl_FragColor=vec4(clamp(c,vec3(0.),vec3(14.)),alpha);
}
`,jY=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,vY=`
uniform sampler2D hills,hillsDepth,ground;
uniform vec3 lighting,bounds,sunDir;
uniform vec4 sashes[2];
uniform float outdoorGain,weather,night,wipe;
uniform vec2 stage;
varying vec3 ray;
const float PI=3.14159265;
vec2 lookup(vec3 d){return vec2(clamp(atan(d.x,max(1e-5,-d.z))/PI+.5,.0005,.9995),clamp((degrees(asin(clamp(d.y,-1.,1.)))+42.)/90.,.001,.999));}
void main(){
 if((gl_FragCoord.x<wipe?stage.x:stage.y)>2.5){gl_FragColor=vec4(.0035,.0062,.005,1.);return;}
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
}`,yY=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fY=`
void main(){gl_FragColor=vec4(1.);}`,pK=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,bY=`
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
}`,hY=`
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
}`,xY=`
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
}`,gY=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z-=.00022*gl_Position.w;}`,pY=`
uniform vec2 stage;
uniform float wipe;
void main(){
 if((gl_FragCoord.x<wipe?stage.x:stage.y)!=4.)discard;
 gl_FragColor=vec4(.115,.092,.052,.24);
}`;function mY(J,Q,Z,K,W,H){let Y=Math.min(H?1024:4096,J.capabilities.maxTextureSize),$=new Y9,X=new b(I8/2,N6/2,U9/2);$.position.copy(X).addScaledVector(W,14),$.lookAt(X),$.updateMatrixWorld();let U=new B8(new b(-0.2,-0.2,-0.2),new b(I8+0.35,N6+0.2,U9+0.2)).applyMatrix4($.matrixWorldInverse),{min:N,max:E}=U;Object.assign($,{left:N.x,right:E.x,bottom:N.y,top:E.y,near:-E.z-0.1,far:-N.z+0.1}),$.updateProjectionMatrix();let G=new JJ().makeTranslation(0.5,0.5,0.5).multiply(new JJ().makeScale(0.5,0.5,0.5)).multiply($.projectionMatrix).multiply($.matrixWorldInverse),O=new BJ(1/Y,Math.max(E.x-N.x,E.y-N.y),$.far-$.near,0.006),R=(v,l)=>new SJ(v,l,{depthTexture:new p8(v,l,H?g8:S8),minFilter:o8,magFilter:o8,format:i6}),I=R(Y,Y),F=new lJ({vertexShader:yY,fragmentShader:fY,side:F8,colorWrite:!1}),q=new y9;q.overrideMaterial=F;let L=new B8,A=new b;for(let v of K){if(v.parent!==Q)continue;let l=new jJ(v.geometry,F);l.matrix=v.matrix,l.matrixAutoUpdate=!1,q.add(l);let T=v.geometry.attributes.position;for(let c=0;c<T.count;c++){A.fromBufferAttribute(T,c);let a=Math.hypot(A.x-xJ.x,A.z-xJ.z);L.expandByPoint(A.set(xJ.x-a,A.y,xJ.z-a)),L.expandByPoint(A.set(xJ.x+a,A.y,xJ.z+a))}}let _=[Z,...Q.children.filter((v)=>v.name==="Eyeglass lens"||K.includes(v))];L.applyMatrix4(G);let P=(v)=>Math.min(Y,Math.max(0,Math.round(v*Y))),z=new RQ(new l0(P(L.min.x),P(L.min.y)),new l0(P(L.max.x),P(L.max.y))),D=z.getSize(new l0),M=R(D.x,D.y),w;function y(v){_.forEach((l)=>l.visible=!1),Q.overrideMaterial=F,J.setRenderTarget(I),J.render(Q,$),J.setRenderTarget(null),Q.overrideMaterial=null,_.forEach((l)=>l.visible=!0),J.initRenderTarget(M),J.copyTextureToTexture(I.depthTexture,M.depthTexture,z),w=void 0,C(v)}function C(v){if(w===v)return;if(w!==void 0)J.copyTextureToTexture(M.depthTexture,I.depthTexture,null,z.min);w=v,q.updateMatrixWorld(!0);let l=J.autoClear;J.autoClear=!1,J.setRenderTarget(I),J.render(q,$),J.setRenderTarget(null),J.autoClear=l}return y(0),{dispose(){I.dispose(),M.dispose(),F.dispose()},map:I.depthTexture,matrix:G,info:O,update:C,restore:y}}function Z7(J){let{position:Q,uv:Z}=J.attributes,K=[[0,1],[1,1],[1,0],[0,0]].map(([N,E])=>{for(let G=0;G<Q.count;G++)if(Z.getX(G)===N&&Z.getY(G)===E)return new b().fromBufferAttribute(Q,G);throw Error("Missing corner on display")}),W=K[1].clone().sub(K[0]),H=K[0].clone().sub(K[3]),Y=W.length(),$=H.length();W.normalize(),H.normalize();let X=W.clone().cross(H),U=K[2].clone().lerp(K[0],0.5);return{width:Y,height:$,right:W,up:H,normal:X,center:U,corners:K}}function lY(J,Q,Z){let{width:K,height:W,center:H,normal:Y,right:$,up:X,corners:U}=Z7(J.geometry),N=new E8,E=new SJ(Q?192:512,Q?108:288,{type:Z,generateMipmaps:!0,minFilter:z8,depthBuffer:!0}),G=new x8,O=new JJ,R=new b,I=N.position,F=new b,q=new b,L=J.material.uniforms,A=-1,_=!1,P=0;function z(){L.reflected.value=null,L.mirror.value=0,A=-1}function D(M,w,y,C,v){if(A===C&&q.equals(y.position)&&(_||!v))return!1;R.subVectors(y.position,H);let l=R.dot(Y);if(l<0.035)return!1;if(y.updateMatrixWorld(),G.setFromProjectionMatrix(O.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)),G.planes.some((p)=>U.every(($0)=>p.distanceToPoint($0)<0)))return!1;let T=R.dot($),c=R.dot(X);I.copy(y.position).addScaledVector(Y,-2*l),N.up.copy(X),N.lookAt(F.copy(I).add(Y)),N.projectionMatrix.makePerspective(T-K/2,T+K/2,W/2-c,-W/2-c,l,l+10),N.projectionMatrixInverse.copy(N.projectionMatrix).invert();let a=M.getRenderTarget();J.visible=!1;try{M.setRenderTarget(E),M.render(w,N)}finally{J.visible=!0,M.setRenderTarget(a)}return q.copy(y.position),A=C,_=v,P++,L.reflected.value=E.texture,L.mirror.value=1,!0}return{dispose(){z(),E.dispose()},clear:z,capture:D,get captures(){return P}}}function fN(J){if(J.texture==="print")return 20;if(J.name.startsWith("Oak plank"))return 9;if(J.name==="Woven back")return 7;if(J.name==="Eyeglass lens")return 17;if(J.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(J.texture)&&J.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[J.name]||0}var b0=(J)=>({value:J});function bN(J){return J.intersectsBox(this.geometry.boundingBox)}async function dY(J,{mobile:Q=!1,onProgress:Z,entry:K=!1}={}){let W=new wK({canvas:J,powerPreference:Q?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),H=new E8(68,1,0.021,32),Y=new y9,$=new y9,X=[],U=[],N=W.extensions.has("EXT_color_buffer_float")||W.extensions.has("EXT_color_buffer_half_float"),E={type:N?P8:w8,format:a8,depthBuffer:!1},G=0,O=0,R=()=>Z?.(Math.round(42*G+38*O));async function I(U0){return Promise.all([xK(Q,U0?(C0)=>{G=C0,R()}:void 0),gK(W,Q,U0?(C0)=>{O=C0,R()}:void 0)])}async function F(){let U0=await xK(!0,(C0)=>Z?.(Math.round(72*C0)),!0);return[U0,await gK(W,!0,null,U0.images)]}let[{models:q,atlas:L},A]=K?await F():await I(!0);Z?.(85);let _=b0(new l0),P=b0(0),z=[],D=1,M=b0(new b(1,1,1)),w=b0(0),y=b0(K?0:1),C=b0(L),v=b0(0),l=b0(new b(...jK.dir)),T=b0(new b(...jK.color)),c=b0(null),a=b0(new JJ),p=b0(new BJ),$0=b0(0.36),n=b0(new b(I8,N6,U9)),Q0=b0(v7.map((U0)=>new BJ(U0.z,U0.width/2,(U0.top+U0.bottom)/2,(U0.top-U0.bottom)/2))),G0=Q?{MOBILE:1}:{},A0={next:b0(null),turn:b0(0),at:b0(new b),facing:b0(new b),glow:b0(new b),spread:b0(1)},h={},o=b0(1),Z0=b0(0),W0=b0(0),X0=b0(0),i=0,Y0=0;W.setOpaqueSort((U0,C0)=>U0.renderOrder-C0.renderOrder||U0.z-C0.z||U0.material.id-C0.material.id);function V0(U0,C0,h0,{first:GJ,count:t0,lo:CJ,hi:e0},hJ,wJ,RJ){let V=new Y8;V.attributes=C0.attributes,V.setIndex(h0),V.setDrawRange(GJ,t0),V.boundingBox=new B8(new b(...CJ),new b(...e0)),V.boundingSphere=V.boundingBox.getBoundingSphere(new f9);let S=new jJ(V,hJ);if(S.matrixAutoUpdate=!1,S.name=wJ.name,S.renderOrder=RJ,wJ.moving)U.push(S);else S.intersectsFrustum=bN;return U0.add(S),S}let N0=b0(0),T0;function p0(){let U0=q;return T0??=PY(K,Q,U0).then(()=>{if(U0!==q)return;N0.value=1,i++}).catch((C0)=>{if(U0===q)T0=null;throw C0})}let i0=[];function qJ(){for(let[U0,{g:C0,m:h0,ranges:GJ,proxy:t0,parts:CJ}]of q.entries()){let e0=fN(h0),hJ=e0===7||e0===10||e0===17,wJ=i0[U0]??=new lJ({defines:G0,vertexShader:wY,fragmentShader:SY,side:F8,transparent:hJ,depthWrite:!hJ,uniforms:{next:A0.next,turn:A0.turn,tvAt:A0.at,tvFacing:A0.facing,tvGlow:A0.glow,tvSpread:A0.spread,lampReady:N0,night:Z0,weather:W0,stormLight:X0,finishType:b0(e0),reflected:b0(null),mirror:b0(0),power:o,lighting:M,stage:_,wipe:P,probe:y,reflections:C,sunDir:l,sunColor:T,shadowMap:c,shadowMatrix:a,shadowInfo:p,jitter:v,bounds:n,sashes:Q0,albedo:b0(h0.color),paper:b0(A.emulsion),surface:b0(e0===6?A.hills:A[h0.texture]||A.emulsion),hasTexture:b0(h0.texture?1:0),params:b0(new BJ(h0.rough,h0.metal,h0.bump,h0.emit||0))}});wJ.uniforms.paper.value=A.emulsion,wJ.uniforms.surface.value=e0===6?A.hills:A[h0.texture]||A.emulsion,wJ.defaultAttributeValues.lampLight=[0,0,0,0];let RJ=h0.name==="Crease"?3:e0===11||h0.name==="Ceiling"?2:e0===9?1:0;for(let V of GJ){let S=V0(Y,C0,C0.index,V,wJ,h0,RJ);if(e0===5||e0===6)X.push(lY(S,Q,E.type));if(e0===5)h.tv=S;if(e0===6)h.monitor=S;if(e0===15)h.laptop=S}if(t0.length&&e0!==5&&e0!==6){let V=new iJ(t0,1);for(let S of CJ)V0($,C0,V,S,wJ,h0,RJ)}}}qJ();let YJ=new jJ(new j8(1,1,1),new lJ({vertexShader:jY,fragmentShader:vY,side:q8,depthWrite:!1,uniforms:{stage:_,wipe:P,night:Z0,weather:W0,stormLight:X0,lighting:M,bounds:n,sashes:Q0,sunDir:l,outdoorGain:$0,hills:b0(A.hills),hillsDepth:b0(A.hillsdepth),ground:b0(A.ground)}}));YJ.frustumCulled=!1,YJ.renderOrder=100,Y.add(YJ),$.add(YJ.clone());let DJ;function VJ(){DJ?.dispose(),DJ=mY(W,Y,YJ,U,l.value,Q||K),c.value=DJ.map,a.value=DJ.matrix,p.value=DJ.info}VJ();let fJ=new lJ({vertexShader:gY,fragmentShader:pY,uniforms:{stage:_,wipe:P},transparent:!0,depthWrite:!1});function dJ(){if(z.length)return;for(let U0 of Y.children){let C0=U0.geometry;if(!U0.isMesh||U0===YJ)continue;let{start:h0,count:GJ}=C0.drawRange,t0=C0.index.array,CJ=C0.attributes.position.count,e0=[],hJ=new Set;for(let V=h0;V<h0+GJ;V+=3)for(let S=0;S<3;S++){let d=t0[V+S],m=t0[V+(S+1)%3],u=d<m?d*CJ+m:m*CJ+d;if(!hJ.has(u))hJ.add(u),e0.push(d,m)}let wJ=new Y8;wJ.setAttribute("position",C0.attributes.position),wJ.setIndex(new iJ(new Uint32Array(e0),1)),wJ.boundingSphere=C0.boundingSphere;let RJ=new UQ(wJ,fJ);RJ.matrixAutoUpdate=!1,RJ.renderOrder=200,RJ.visible=!1,U0.add(RJ),z.push(RJ)}}function pJ(U0,C0){_.value.set(U0,C0),w.value=U0&&C0?U0:0;let h0=U0===4||C0===4;if(h0)dJ();for(let GJ of z)GJ.visible=h0}function uJ(U0){D=U0,P.value=U0*k.width}let x=new W9;Y.add(x);async function W8(U0,C0){let h0=new SJ(1,1),GJ=new Y9,t0=new y9,CJ=new t8({colorWrite:!1,depthWrite:!1}),e0=()=>new Promise((d)=>setTimeout(d)),hJ=performance.now(),wJ=[...C0.filter(Boolean).map((d)=>()=>W.initTexture(d)),...U0.map(({g:d})=>()=>{let m=new Y8;m.attributes=d.attributes,m.setIndex(d.index),m.setDrawRange(0,3);let u=new jJ(m,CJ);u.frustumCulled=!1,t0.add(u);let L0=W.getRenderTarget();W.setRenderTarget(h0),W.render(t0,GJ),W.setRenderTarget(L0),t0.remove(u)})];for(let d of wJ)if(d(),performance.now()-hJ>7)await e0(),hJ=performance.now();let RJ=W.getContext(),V=RJ.fenceSync(RJ.SYNC_GPU_COMMANDS_COMPLETE,0);RJ.flush();let S=performance.now()+20000;while(V&&performance.now()<S&&!RJ.isContextLost()&&RJ.clientWaitSync(V,0,0)===RJ.TIMEOUT_EXPIRED)await new Promise((d)=>setTimeout(d,8));RJ.deleteSync(V),CJ.dispose(),h0.dispose()}let $J;async function vJ(){if(!K)return;let[U0,C0]=await I(!1);if(q.length!==U0.models.length||q.some(({m:t0},CJ)=>t0.name!==U0.models[CJ].m.name))throw Error("Room tiers do not match");await W8(U0.models,[...Object.values(C0),U0.atlas]);let h0=A;A=C0,Object.assign(YJ.material.uniforms,{hills:b0(A.hills),hillsDepth:b0(A.hillsdepth),ground:b0(A.ground)}),Y.remove(x);for(let t0 of z)t0.geometry.dispose();z.length=0;for(let t0 of[Y,$])for(let CJ of[...t0.children]){if(CJ.geometry===YJ.geometry)continue;t0.remove(CJ),CJ.geometry.dispose()}for(let t0 of X)t0.dispose();X.length=U.length=0,N0.value=0,T0=null,q=U0.models,C.value=U0.atlas,y.value=1,K=!1,qJ();let GJ=Y0;Y0=NaN,UJ(GJ),VJ(),Y.add(x),$J?.(h0);for(let t0 of Object.values(h0))t0.dispose();pJ(_.value.x,_.value.y)}let R0,QJ=new Map;async function x0(U0){if(K)throw Error("Waiting for the detailed room");if(R0??=q.map(({g:C0})=>C0.attributes.skyDirect.data.array.slice()),U0==="clear")return R0;if(!QJ.has(U0)){let C0=await zY(U0,Q,q);QJ.clear(),QJ.set(U0,C0)}return QJ.get(U0)}function d0(U0){for(let[C0,{g:h0}]of q.entries()){let GJ=h0.attributes.skyDirect.data;GJ.array.set(U0[C0]),GJ.needsUpdate=!0}i++}let kJ=new p8(1,1,g8),k=new SJ(1,1,{...E,depthBuffer:!0,depthTexture:kJ,samples:Q?0:2}),B=new Y9(-1,1,1,-1,0,2),g=new jJ(new e8(2,2));g.frustumCulled=!1;let H0=Array.from({length:5},()=>new SJ(1,1,E)),K0=b0(10.4),F0=b0(0.088),D0=b0(new b),s=new lJ({vertexShader:pK,fragmentShader:bY,uniforms:{src:b0(null),size:b0(new l0)},depthTest:!1}),t=new lJ({defines:G0,vertexShader:hY,fragmentShader:xY,uniforms:{depth:b0(kJ),pixels:b0(new l0),tangent:b0(new l0),src:b0(k.texture),exposure:K0,glow:F0,sunScreen:D0,...Object.fromEntries(H0.map((U0,C0)=>["b"+(C0+1),b0(U0.texture)]))},depthTest:!1}),O0=new SJ(1,1,{depthBuffer:!1}),j=b0(0),e=b0(null),r=new lJ({defines:G0,vertexShader:CY,fragmentShader:TY,depthTest:!1,uniforms:{night:Z0,weather:W0,stormLight:X0,elapsed:j,glassMap:e,sashes:Q0,wall:b0(I8),eye:b0(H.matrixWorld),picture:b0(O0.texture),tangent:t.uniforms.tangent,pixels:t.uniforms.pixels,depth:b0(kJ)}}),E0=v7.map(({width:U0,z:C0,bottom:h0,top:GJ})=>new B8(new b(I8,h0,C0-U0/2),new b(I8,GJ,C0+U0/2))),q0=new x8,M0=new JJ,w0=!1,k0=!1;function I0(){k0=X0.value>0,e.value??=kY(Q),g.material=r,W.setRenderTarget(null),W.render(g,B)}let j0=new SJ(1,1,E),c0=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],_0=new lJ({vertexShader:pK,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:b0(k.texture),weight:b0(1)},depthTest:!1,transparent:!0,blending:c9});function UJ(U0){if(U0===Y0)return;Y0=U0,i++;let C0=Math.cos(U0),h0=Math.sin(U0);for(let GJ of U)GJ.matrix.makeRotationY(U0),GJ.matrix.setPosition(xJ.x*(1-C0)-xJ.z*h0,0,xJ.z*(1-C0)+xJ.x*h0),GJ.matrixWorldNeedsUpdate=!0}let f=new b,J0=0;function g0(){for(let U0 of X)U0.clear()}function NJ(U0=!0){if(DJ.update(Y0),w.value!==0||_.value.x||_.value.y)return!1;if(!M.value.equals(f))f.copy(M.value),i++;v.value=0;let C0=U0&&!Q,h0=!1,{x:GJ,y:t0}=_.value;_.value.set(0,0);let CJ=J0;for(let e0=0;e0<X.length;e0++){let hJ=(CJ+e0)%X.length;if(!X[hJ].capture(W,C0?Y:$,H,i,C0))continue;if(h0=!0,!U0){J0=hJ+1;break}}return _.value.set(GJ,t0),h0}let FJ=(U0)=>LY(W,Y,U0,(C0)=>{C.value=C0,y.value=C0?1:0;for(let h0 of X)h0.clear()}),IJ=1;function bJ(U0){if(U0===IJ)return!1;return IJ=U0,_J(),!0}function _J(){let U0=Math.max(1,Math.round(W.domElement.width*IJ)),C0=Math.max(1,Math.round(W.domElement.height*IJ));k.setSize(U0,C0),j0.setSize(U0,C0),uJ(D),H0.forEach((h0,GJ)=>h0.setSize(Math.max(1,U0>>GJ+1),Math.max(1,C0>>GJ+1))),t.uniforms.pixels.value.set(1/U0,1/C0)}function TJ(U0=1){let C0=innerWidth*innerHeight,h0=Q?Math.min(devicePixelRatio,Math.sqrt(820000/C0))*U0:Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/C0))*U0,GJ=Math.max(1,Math.round(innerWidth*h0)),t0=Math.max(1,Math.round(innerHeight*h0));W.setSize(GJ,t0,!1),_J(),H.aspect=innerWidth/innerHeight,H.updateProjectionMatrix()}function Z9(U0){_0.uniforms.weight.value=1/(U0+1),g.material=_0,W.setRenderTarget(j0),W.autoClear=!1,W.render(g,B),W.autoClear=!0}function E9(U0=0,C0=!1,h0=!1,GJ=!1){if(DJ.update(Y0),U0>0){let[RJ,V]=c0[U0],S=innerWidth,d=innerHeight;H.setViewOffset(S,d,RJ*S/k.width,V*d/k.height,S,d)}if(v.value=U0,!h0)W.setRenderTarget(k),W.render(Y,H);let t0=h0?j0:k;if(U0>0)H.clearViewOffset();if(C0)Z9(U0),t0=j0;if(GJ)return;t.uniforms.src.value=t0.texture,g.material=s;for(let RJ of H0)s.uniforms.src.value=t0.texture,s.uniforms.size.value.set(1.42/t0.width,1.42/t0.height),W.setRenderTarget(RJ),W.render(g,B),t0=RJ;let CJ=Math.tan(H.fov*Math.PI/360);t.uniforms.tangent.value.set(CJ*H.aspect,CJ),H.updateMatrixWorld();let e0=l.value.clone().multiplyScalar(30).add(H.position).applyMatrix4(H.matrixWorldInverse),hJ=-e0.z;if(e0.applyMatrix4(H.projectionMatrix),D0.value.set(e0.x*0.5+0.5,e0.y*0.5+0.5,hJ>0&&Math.max(Math.abs(e0.x),Math.abs(e0.y))<1&&w.value===0?M.value.y:0),g.material=t,W0.value)q0.setFromProjectionMatrix(M0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse)),w0=E0.some((RJ)=>q0.intersectsBox(RJ));let wJ=W0.value&&(w0||W0.value===2);if(wJ)O0.setSize(k.width,k.height);if(W.setRenderTarget(wJ?O0:null),W.render(g,B),wJ)I0()}return TJ(),W.setRenderTarget(k),await W.compileAsync(Y,H),W.setRenderTarget(null),Z?.(94),{tv:A0,setDetail:bJ,get detail(){return IJ},get maps(){return A},set onSwap(U0){$J=U0},setStage:pJ,setWipe:uJ,get triangles(){return q.reduce((U0,{g:C0})=>U0+C0.index.count/3,0)},loadLamp:p0,lampReady:N0,dynamic:x,mobile:Q,night:Z0,weather:W0,stormLight:X0,elapsed:j,presentRain:I0,get glassVisible(){return w0},get flashing(){return k0||X0.value>0},refine:vJ,getLight:x0,applyLight:d0,get detailed(){return!K},floating:N,panels:X,screens:h,setChair:UJ,get chairAngle(){return Y0},outdoorGain:$0,camera:H,target:k,history:j0,renderer:W,render:E9,resize:TJ,bake:FJ,reflect:NJ,resetReflections:g0,lighting:M.value,probe:y,mode:w,exposure:K0,glow:F0,scene:Y,refreshReflections(){i++},restore(){g0(),DJ.restore(Y0)},seedHistory(){Z9(0),W.setRenderTarget(null)}}}function mK({target:J,renderer:Q,history:Z,exposure:K},W){if(W)J=Z;let{width:H,height:Y}=J,$=new Uint16Array(H*Y*4);Q.readRenderTargetPixels(J,0,0,H,Y,$);let X=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+Y+" +X "+H+`
`,U=4+4*(H+Math.ceil(H/128)),N=new Uint8Array(U*Y),E=new Uint8Array(4*H),G=0,O=(R)=>KQ.fromHalfFloat(R)*K.value;for(let R=Y-1;R>=0;R--){for(let I=0;I<H;I++){let F=(R*H+I)*4,q=O($[F]),L=O($[F+1]),A=O($[F+2]),_=Math.max(q,L,A),P=_<0.0000000000000000000000001?-128:Math.floor(Math.log2(_))+1,z=_<0.0000000000000000000000001?0:256*2**-P;E[I]=q*z,E[I+H]=L*z,E[I+2*H]=A*z,E[I+3*H]=P+128}N[G++]=2,N[G++]=2,N[G++]=H>>8,N[G++]=H&255;for(let I=0;I<4;I++)for(let F=0;F<H;F+=128){let q=Math.min(128,H-F);N[G++]=q,N.set(E.subarray(I*H+F,I*H+F+q),G),G+=q}}return new Blob([X,N],{type:"image/vnd.radiance"})}var A9=[["Doorway",0.54,1.5,4.72,-0.545,0,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],hN=A9.length-1;function AQ(J,Q){let[,,,,Z,,K,W]=A9[J];if(J===hN)return[Z,Math.max(K,2*Math.atan(0.51/Q)*180/Math.PI)];let H=Math.min(1,Math.max(0,(1-Q)/0.5)),[Y,$]=W||[Z,K+12];return[Z+(Y-Z)*H,K+($-K)*H]}function uY(J){return J<1?[0.54,1.5,4.72,-0.8,-0.36,86]:[0.54,1.5,4.72,-0.42,-0.16,68]}var zQ="williamjhanlon@icloud.com";var J9=(J)=>document.getElementById(J);function lK(J,Q){let Z=document.createElement("iframe");return Z.title="Will’s portfolio",Z.src="./laptop/index.html"+(Q?"?project="+Q:""),Z.onload=()=>{if(Z.isConnected&&!J.inert&&J.getClientRects().length&&!J9("postcard").open)Z.focus({preventScroll:!0})},J.append(Z),Z}function cY({sound:J,release:Q,restore:Z,update:K,preference:W}){let H=J9("phone"),Y=J9("postcard"),$=0,X,U=J9("email"),N=J9("copy"),E=J9("copyStatus");U.textContent=zQ,J9("write").href="mailto:"+zQ+"?subject="+encodeURIComponent("Junior opportunity for Will");function G(){clearTimeout(X),N.querySelector("span").textContent="Copy",N.querySelector("use").setAttribute("href","#icon-copy"),E.className="",E.textContent=""}function O(){let L=window.getSelection(),A=document.createRange();A.selectNodeContents(U),L.removeAllRanges(),L.addRange(A)}N.onclick=async()=>{G();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(zQ);else{if(O(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}J.cue("copy"),N.querySelector("span").textContent="Copied",N.querySelector("use").setAttribute("href","#icon-check"),E.className="sr",E.textContent="Email copied",X=setTimeout(G,2400)}catch{O(),E.textContent="Address selected. Use Copy on your device."}};function R(){if(Y.open)return;Q(),G(),Y.showModal(),Y.scrollTop=0,J.cue("paper")}function I(){if(Y.close(),!H.open)Z()}for(let L of document.querySelectorAll("[data-contact]"))L.onclick=(A)=>{A.preventDefault(),R()};J9("putDown").onclick=I,Y.onpointerdown=(L)=>{if(L.target!==Y)return;let A=Y.getBoundingClientRect();if(L.clientX<A.left||L.clientX>A.right||L.clientY<A.top||L.clientY>A.bottom)I()},Y.onclose=()=>{J.cue("paper"),G(),K()};function F(){if(H.open)return;Q(),H.showModal(),lK(H,$),J.cue("phone")}function q(){if(!H.open||H.classList.contains("departing"))return;let L=()=>{H.classList.remove("departing"),H.close(),Z()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return L();H.classList.add("departing");let A=H.getAnimations().find((_)=>_.animationName==="lower");if(A)A.finished.then(L,L);else L()}return J9("putAway").onclick=q,H.oncancel=(L)=>{L.preventDefault(),q()},H.onclose=()=>{H.querySelector("iframe")?.remove(),J.cue("key"),K()},window.addEventListener("message",(L)=>{if(L.origin!==location.origin)return;let A=H.open?H:J9("computer");if(A.hidden||L.source!==A.querySelector("iframe")?.contentWindow)return;if(Y.open)return;if(L.data==="leave-laptop")if(H.open)q();else J9("stand").click();else if(L.data==="sound")W();else if(L.data==="contact")R();else if(L.data==="making")window.dispatchEvent(new Event("show-making"));else if(L.data==="key")J.cue("key");else if(Number.isInteger(L.data?.project)&&L.data.project>=0&&L.data.project<=5)$=L.data.project,K($)}),{contact:R,read:F,get open(){return Y.open||H.open},get reading(){return H.open},get current(){return $}}}var nY=(J,Q,Z)=>J+(Q-J)*Z,xN=(J)=>Math.atan2(Math.sin(J),Math.cos(J)),sY=(J)=>J*J*(3-2*J),gN=(J)=>J*J*J*(10+J*(6*J-15)),PQ=(J)=>document.getElementById(J);function iY(J,{invalidate:Q,unlock:Z,resetInput:K,portfolio:W,sound:H,portable:Y}){let{camera:$,screens:X}=J,U=Z7(X.laptop.geometry),N=U.normal,E=U.center.clone().addScaledVector(N,0.375),G=Math.atan2(U.center.x-xJ.x,U.center.z-xJ.z)-xJ.angle,O=new b,R=new b,I=matchMedia("(prefers-reduced-motion: reduce)"),F=document.body,q=PQ("computer"),L=PQ("deskActions"),A=new b9,_=new b,P=new B8(new b(xJ.x-0.31,0.34,xJ.z-0.34),new b(xJ.x+0.31,1.3,xJ.z+0.34)),z="walk",D,M,w,y=X.laptop.material.uniforms.surface,C=y.value,v=0,l=0;J.onSwap=()=>{let i=J.maps.portfolio;if(v===0)y.value=i;else if(T)y.value=T;C=i};let T=null;async function c(i){if(!Number.isInteger(i)||i<0||i===l)return;l=i;let Y0=C;if(i){try{let V0="./laptop/previews/"+i+".webp";Y0=await E6(V0,V0)}catch{if(l===i)l=v;return}if(i!==l){Y0.dispose();return}Y0.colorSpace=C.colorSpace,Y0.anisotropy=C.anisotropy,Y0.wrapS=C.wrapS,Y0.wrapT=C.wrapT}if(y.value!==C)y.value.dispose();if(v=i,y.value=Y0,T=Y0===C?null:Y0,J.refreshReflections(),z!=="laptop")Q()}let a=()=>({p:$.position.clone(),yaw:$.rotation.y,pitch:$.rotation.x,fov:$.fov,chair:J.chairAngle});function p(){if(Y())return 0.88;return Math.min(0.79,0.93*$.aspect*U.height/U.width,Math.max(0.48,1-118/innerHeight))}function $0(){let i=p()*innerHeight;q.style.width=i*U.width/U.height+"px",q.style.height=i+"px"}function n(i){if(z=i,F.dataset.place=z,L.hidden=z!=="laptop",q.inert=z!=="laptop",q.hidden=z==="walk",z==="laptop")w.focus({preventScroll:!0});else if(z==="walk")w?.remove(),w=null,Q0(!1)}function Q0(i){let Y0=PQ("expand");Y0.setAttribute("aria-pressed",String(i)),Y0.textContent=i?"Shrink":"Expand",q.classList.toggle("expanded",i)}PQ("expand").onclick=()=>{let i=w?.contentDocument,Y0=i?.querySelector("a[data-page][aria-current]"),V0=Y0&&i.getElementById(Y0.hash.slice(1));Q0(!q.classList.contains("expanded")),V0?.scrollIntoView({behavior:"instant"}),w?.focus()};function G0(i){if(i===0)$.position.copy(M.p),$.rotation.set(M.pitch,M.yaw,0,"YXZ"),$.fov=M.fov,J.setChair(M.chair);else{let Y0=gN(i),V0=1-Y0;O.set(xJ.x-0.08,Math.max(M.p.y,1.46),xJ.z-0.14),$.position.copy(M.p).multiplyScalar(V0*V0).addScaledVector(O,2*Y0*V0).addScaledVector(E,Y0*Y0);let N0=1-sY(Math.min(1,i/0.7));R.subVectors(M.p,U.center);let T0=xN(M.yaw-Math.atan2(R.x,R.z)),p0=M.pitch+Math.atan2(R.y,Math.hypot(R.x,R.z));R.subVectors($.position,U.center),$.rotation.set(-Math.atan2(R.y,Math.hypot(R.x,R.z))+p0*N0,Math.atan2(R.x,R.z)+T0*N0,0,"YXZ");let i0=Math.atan(U.height/(0.75*p()))*360/Math.PI;$.fov=nY(M.fov,i0,sY(Y0)),J.setChair(nY(M.chair,G,Y0))}$.updateProjectionMatrix()}function A0(i){K(),n("moving"),H.cue("chair");let Y0=i?1160:920,V0;D=(N0)=>{V0??=N0;let T0=I.matches?1:Math.min(1,Math.max(0,(N0-V0)/Y0));if(G0(i?T0:1-T0),T0===1)D=null,n(i?"laptop":"walk")},Q()}function h(){if(z!=="walk")return;M=a(),Z(),A0(!0),$0(),w=lK(q,W.current)}function o(){if(z!=="laptop")return;J.renderer.domElement.focus({preventScroll:!0}),A0(!1)}function Z0(){D=null,M=null,J.setChair(0),n("walk")}function W0(i,Y0){if(D||z==="laptop")return null;$.updateMatrixWorld(),A.setFromCamera({x:2*i/innerWidth-1,y:1-2*Y0/innerHeight},$);let V0=N.dot(A.ray.direction);if(V0<-0.001){let N0=_.copy(U.center).sub($.position).dot(N)/V0;if(N0>0&&N0<3){if(A.ray.at(N0,_).sub(U.center),Math.abs(_.dot(U.right))<U.width*0.59&&Math.abs(_.dot(U.up))<U.height*0.67)return"laptop"}}if(!A.ray.intersectBox(P,_))return null;return _.distanceTo($.position)<3?"chair":null}function X0(i,Y0){let V0=(N0)=>Math.min(112,Math.max(26,N0+i));if(z==="walk"){$.fov=V0($.fov),$.rotation.y+=Y0,$.updateProjectionMatrix();return}if(M)M.fov=V0(M.fov),M.yaw+=Y0;if(z==="laptop")G0(1);if(Y()||!matchMedia("(max-width:900px),(max-height:620px)").matches)Q0(!1);$0()}return n("walk"),{get state(){return z},get busy(){return!!D},tick:(i)=>D?.(i),preview:c,sit:h,stand:o,cancel:Z0,hit:W0,resize:X0}}var _8=(J,Q)=>J+Math.random()*(Q-J),pN=0.56,mN={kick:["kick",1],snare:["snare",0.95],"snare rim":["snare rim",0.95],high:["high",0.72],mid:["high",0.76,0.8],low:["low",0.85],hat:["hat",1.15,1,0.02],"hat edge":["hat edge",0.52,1,0.02],"hat pedal":["hat pedal",0.4,1,0.02],crash:["crash",0.75,1,0.3],ride:["ride",1.2,1,0.3],"ride bell":["ride bell",0.95,1,0.3]},oY=[v8.room[0]+v8.origin[0],v8.room[2]+v8.origin[2]];function aY(){let J=window.AudioContext||window.webkitAudioContext,Q=!!J,Z=!1,K,W,H,Y,$,X,U,N,E=0,G=0,O,R,I=!1,F={},q={},L=!1,A=0.29,_=1,P=-1,z=v7.map(()=>({pan:0,distance:3})),D=()=>K&&Q&&!document.hidden;function M(h,o){if(!K.createStereoPanner)return h;let Z0=K.createStereoPanner();return Z0.pan.value=o,Z0.connect(h),Z0}function w(h,o,Z0,W0,X0,i,Y0,V0=W){let N0=K.createGain(),T0=K.currentTime+X0;if(N0.gain.setValueAtTime(0,T0),N0.gain.linearRampToValueAtTime(Z0,T0+i),N0.gain.exponentialRampToValueAtTime(0.00001,T0+W0),o.connect(N0).connect(M(V0,Y0)),h.buffer)h.start(T0,_8(0,X.duration-W0));else h.start(T0);h.stop(T0+W0+0.01)}function y(h,o,Z0,W0,X0=0,i=0,Y0=0.004,V0){let N0=K.createOscillator(),T0=K.currentTime+X0;N0.frequency.setValueAtTime(h,T0),N0.frequency.exponentialRampToValueAtTime(o,T0+W0*0.43),w(N0,N0,Z0,W0,X0,Y0,i,V0)}function C(h,o,Z0,W0,X0=0,i=0,Y0=0.004){let V0=K.createBufferSource(),N0=K.createBiquadFilter();V0.buffer=X,N0.type="bandpass",N0.frequency.value=h,N0.Q.value=o,V0.connect(N0),w(V0,N0,Z0,W0,X0,Y0,i)}function v(h,o,Z0,W0,X0=$){let i=K.createBufferSource(),Y0=K.createBiquadFilter(),V0=K.createGain(),N0=K.createOscillator(),T0=K.createGain();i.buffer=X,i.loop=!0,Y0.type="bandpass",Y0.Q.value=0.82,Y0.frequency.value=h,N0.frequency.value=1/Z0,T0.gain.value=o,N0.connect(T0).connect(Y0.frequency),N0.start(),V0.gain.value=W0,i.connect(Y0).connect(V0).connect(X0),i.start(0,_8(0,X.duration))}function l(){if(clearTimeout(U),E||G||!D())return;U=setTimeout(()=>{if(!D())return;let{pan:h,distance:o}=z[Math.random()<0.5?0:1],Z0=_8(1600,2450),W0=_8(0.011,0.019)/(o+1.3);if(y(Z0,Z0*_8(1.17,1.34),W0,0.24,0,h,0.042,H),y(Z0*1.28,Z0*0.94,W0*0.82,0.26,_8(0.13,0.22),h,0.035,H),Math.random()<0.55)y(Z0*1.13,Z0*1.43,W0*0.7,0.19,0.34,h,0.025,H);l()},_8(1e4,26000))}function T(){K=new J({latencyHint:"interactive"}),W=K.createGain(),W.gain.value=0;let h=K.createDynamicsCompressor();h.threshold.value=-10,h.knee.value=8,h.ratio.value=6,W.connect(h).connect(K.destination);for(let[Z0,W0,X0]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let i=K.createDelay(0.04),Y0=K.createGain();i.delayTime.value=Z0,Y0.gain.value=W0,W.connect(i).connect(Y0).connect(M(h,X0))}H=K.createGain(),H.connect(W),Y=M(H,0),$=K.createGain(),$.gain.value=E?1:0.45,$.connect(Y),X=K.createBuffer(1,K.sampleRate*4,K.sampleRate);let o=X.getChannelData(0);for(let Z0=0;Z0<o.length;Z0++)o[Z0]=_8(-1,1);v(245,82,9.1,0.055),v(960,405,15.4,0.012),v(3410,380,7.2,0.0024),O=K.createGain(),O.connect(Y),O.gain.value=E*0.65,v(350,130,6.4,0.082,O),v(1550,360,11.1,0.05,O),v(4300,540,4.6,0.016,O)}function c(){if(clearTimeout(N),!Z||!Q||document.hidden)return;try{if(!K)T();if(K.state!=="running")K.resume().catch(()=>{});W.gain.setTargetAtTime(pN,K.currentTime,0.018),l()}catch{Q=!1}}function a(){if(clearTimeout(U),clearTimeout(N),K&&K.state!=="closed")if(W.gain.setTargetAtTime(0,K.currentTime,0.009),document.hidden)K.suspend().catch(()=>{});else N=setTimeout(()=>K.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?a():c());function p(h){let{x:o,z:Z0}=h.position,W0=h.rotation.y;for(let[V0,N0]of z.entries()){let T0=I8-o,p0=v7[V0].z-Z0;N0.distance=Math.hypot(T0,p0),N0.pan=(T0*Math.cos(W0)-p0*Math.sin(W0))/Math.max(0.3,N0.distance)*0.72}if(!D())return;if(Math.hypot(o-oY[0],Z0-oY[1])<2.6)n();let[X0,i]=z,Y0=Math.min(X0.distance,i.distance);if(Y.pan)Y.pan.setTargetAtTime((X0.pan*i.distance+i.pan*X0.distance)/(X0.distance+i.distance),K.currentTime,0.12);H.gain.setTargetAtTime((L?0.27:1)*(0.56+1.6/(1+Y0)),K.currentTime,0.25)}function $0(h,o,Z0){if(!D()||h<=0)return;if(A+=h,A<(o?0.7:0.54)||K.currentTime-P<0.17)return;A=0,P=K.currentTime,_*=-1;let W0=_*0.18,X0=_8(0.59,0.81)*(o?1.16:1)*(Z0?0.56:1),i=_8(0.96,1.04),Y0=Z0?0.17:1,V0=_8(0.066,0.095)*(o?0.72:1);y(103*i,81,X0*0.19,0.26,0,W0,0.005),y(184*i,173*i,X0*0.084,0.157,0.002,W0,0.003),y(326*i,320*i,X0*0.04*Y0,0.102,0.001,W0,0.002),C(1210,1.3,0.14*X0*Y0,0.042,0,W0,0.001),y(131*i,99,X0*0.084,0.164,V0,W0,0.006),C(640,1.1,0.085*X0*Y0,0.052,V0,W0,0.002)}function n(){if(R||I)return;I=!0,fetch("./drums.dat").then(async(h)=>{if(!h.ok)throw Error("Drums: "+h.status);let o=await h.arrayBuffer(),Z0=new DataView(o).getUint32(0,!0),W0=JSON.parse(new TextDecoder().decode(new Uint8Array(o,4,Z0))),X0=4+Z0,i=await Promise.all(W0.map(async([Y0,V0])=>{let N0=o.slice(X0,X0+=V0),T0=await new Promise((qJ,YJ)=>{K.decodeAudioData(N0,qJ,YJ)?.catch?.(YJ)}),p0=T0.getChannelData(0),i0=0;while(i0<p0.length&&Math.abs(p0[i0])<0.012)i0++;return{name:Y0,buffer:T0,start:i0<p0.length?Math.max(0,i0/T0.sampleRate-0.001):0}}));R={};for(let Y0 of i)(R[Y0.name]||=[]).push(Y0)}).catch((h)=>{console.warn("Using synthesized drums",h),setTimeout(()=>{I=!1},1e4)})}function Q0(h,o=0){if(!D())return;n();let[Z0,W0,X0=1,i=0.12]=mN[h];if(!R)return G0(h.split(" ")[0],o);let Y0=R[Z0],V0=F[Z0]=((F[Z0]??-1)+1+Math.floor(Math.random()*(Y0.length-1)))%Y0.length,{buffer:N0,start:T0}=Y0[V0],p0=K.currentTime,i0=K.createBufferSource(),qJ=K.createGain();i0.buffer=N0,i0.playbackRate.value=X0*_8(0.992,1.008),qJ.gain.value=W0*_8(0.84,1),i0.connect(qJ).connect(M(W,o*0.7)),i0.start(p0,T0);let YJ=h.split(" ")[0],DJ=q[YJ];if(DJ)DJ.env.gain.setTargetAtTime(0,p0,i),DJ.source.stop(p0+i*7);let VJ=q[YJ]={source:i0,env:qJ};i0.onended=()=>{if(qJ.disconnect(),q[YJ]===VJ)delete q[YJ]}}function G0(h,o){let Z0=_8(0.89,1.04);if(C(2300,0.64,0.18*Z0,0.048,0,o,0.001),h==="hat"||h==="crash"||h==="ride"){let W0=h==="hat"?0.19:h==="ride"?1.45:2.1;for(let X0 of[5960,8450,11400])C(X0,1.5,Z0*0.135,W0,0,o,0.001);for(let X0 of[1422,2517,3360,4704,5863])y(X0,X0*0.998,Z0*0.021,W0*0.8,0,o,0.001)}else{let W0={snare:186,high:142,mid:117,low:91,kick:55}[h];if(y(W0*1.5,W0,Z0*0.25,0.49,0,o,0.001),y(W0*2.2,W0*1.61,Z0*0.14,0.34,0.002,o,0.001),h==="snare")C(3700,0.52,Z0*0.33,0.34,0.009,o,0.002)}}function A0(h){if(!D())return;switch(h){case"entry":{let o=E?1:0.55;C(980,1.6,0.21*o,0.1),y(271,152,0.14*o,0.12,0.035);for(let[Z0,W0]of[392,587.33,783.99].entries())y(W0,W0,(0.115-Z0*0.019)*o,1.28,0.09+Z0*0.105,0.17,0.014),y(W0*2.001,W0*2,0.021*o,0.55,0.093+Z0*0.105,0.17,0.008);break}case"chair":C(389,0.83,0.25,0.54,0,-0.14,0.09),C(670,0.65,0.12,0.51,0.17,0.06,0.13),y(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":C(1670,0.55,0.105,0.29,0,0.12,0.07),C(3360,0.72,0.073,0.195,0.086,-0.11,0.02),C(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":C(460,0.6,0.27,0.32,0.02,0,0.076),y(433,660,0.064,0.21,0.075),y(880,880,0.039,0.29,0.14);break;case"copy":y(659,659,0.064,0.24),y(988,988,0.051,0.32,0.067);break;case"key":C(1770,1.3,0.14,0.075),y(481,310,0.067,0.062),y(265,178,0.062,0.08,0.053);break}}return{get enabled(){return Q},available:!!J,start(){if(!Z)Z=!0,c(),A0("entry")},toggle(){if(Q=!Q,Q)c(),A0("key");else a()},setReading(h){L=h},setWeather(h,o){if(G=o,E=h,!K)return;$.gain.setTargetAtTime(h?1:0.45,K.currentTime,0.32),O.gain.setTargetAtTime(h*0.65,K.currentTime,0.32),l()},thunder(){if(E!==2||!D())return;let h=_8(-0.45,0.45);C(99,1.7,0.56,3.5,0,h,0.12),C(171,1.15,0.27,2.1,0.14,h,0.09),C(68,1.2,0.72,3.4,0.61,-h,0.25)},listen:p,walk:$0,drum:Q0,cue:A0}}var q6=new b;function l8(J,Q,Z,K,W,H){let Y=2*Math.PI*W/4,$=Math.max(H-2*W,0),X=Math.PI/4;q6.copy(Q),q6[K]=0,q6.normalize();let U=0.5*Y/(Y+$),N=1-q6.angleTo(J)/X;if(Math.sign(q6[Z])===1)return N*U;else return $/(Y+$)+U+U*(1-N)}class kQ extends j8{constructor(J=1,Q=1,Z=1,K=2,W=0.1){let H=K*2+1;W=Math.min(J/2,Q/2,Z/2,W);super(1,1,1,H,H,H);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:Z,segments:K,radius:W},H===1)return;let Y=this.toNonIndexed();this.index=null,this.attributes.position=Y.attributes.position,this.attributes.normal=Y.attributes.normal,this.attributes.uv=Y.attributes.uv;let $=new b,X=new b,U=new b(J,Q,Z).divideScalar(2).subScalar(W),N=this.attributes.position.array,E=this.attributes.normal.array,G=this.attributes.uv.array,O=N.length/6,R=new b,I=0.5/H;for(let F=0,q=0;F<N.length;F+=3,q+=2)switch($.fromArray(N,F),X.copy($),X.x-=Math.sign(X.x)*I,X.y-=Math.sign(X.y)*I,X.z-=Math.sign(X.z)*I,X.normalize(),N[F+0]=U.x*Math.sign($.x)+X.x*W,N[F+1]=U.y*Math.sign($.y)+X.y*W,N[F+2]=U.z*Math.sign($.z)+X.z*W,E[F+0]=X.x,E[F+1]=X.y,E[F+2]=X.z,Math.floor(F/O)){case 0:R.set(1,0,0),G[q+0]=l8(R,X,"z","y",W,Z),G[q+1]=1-l8(R,X,"y","z",W,Q);break;case 1:R.set(-1,0,0),G[q+0]=1-l8(R,X,"z","y",W,Z),G[q+1]=1-l8(R,X,"y","z",W,Q);break;case 2:R.set(0,1,0),G[q+0]=1-l8(R,X,"x","z",W,J),G[q+1]=l8(R,X,"z","x",W,Z);break;case 3:R.set(0,-1,0),G[q+0]=1-l8(R,X,"x","z",W,J),G[q+1]=1-l8(R,X,"z","x",W,Z);break;case 4:R.set(0,0,1),G[q+0]=1-l8(R,X,"x","y",W,J),G[q+1]=1-l8(R,X,"y","x",W,Q);break;case 5:R.set(0,0,-1),G[q+0]=l8(R,X,"x","y",W,J),G[q+1]=1-l8(R,X,"y","x",W,Q);break}}static fromJSON(J){return new kQ(J.width,J.height,J.depth,J.segments,J.radius)}}var f7=(J)=>document.getElementById(J),CQ=0.00074,F6=new b(0.34299999999999997,0.569+11*CQ,RY+1.093-0.143),rY=new r8().setFromEuler(new V8(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),lN=matchMedia("(prefers-reduced-motion: reduce)");function K7(J,Q,Z,K,W,H,Y,$){let X=new kQ(Q,Z,K,4,W),U=X.attributes.normal,N=[];for(let G=0;G<U.count;G++){let O=0.57+0.43*U.getZ(G)+0.24*U.getY(G)-0.22*U.getX(G);N.push(O*0.34,O*0.34,O*0.34)}X.setAttribute("color",new mJ(N,3));let E=new jJ(X,new t8({vertexColors:!0,color:H}));return E.position.set(0,Y,$),J.add(E),E}function tY(J,Q,Z,K,W,H){let Y=document.createElement("canvas");Y.width=512,Y.height=Math.round(512*Z/Q);let $=Y.getContext("2d");$.scale(512/Q,512/Q),$.translate(Q/2,Z/2),H($);let X=new NQ(Y);X.colorSpace=v9;let U=new jJ(new e8(Q,Z),new t8({map:X,transparent:!0}));U.position.set(0,K,W),J.add(U)}function eY(J,Q,Z,K){let{camera:W}=J,H=new W9;J.dynamic.add(H);let Y=f7("weatherTag"),$=f7("handset"),X=new b9,U=new b,N=K7(H,72,166,20,10,8814448,0,-1);K7(H,72,166,4,2,3157801,0,1),K7(H,72,166,11,5.5,15590865,0,7),K7(H,56,23,3,1.5,1649192,57,13),tY(H,52,18,57,14.6,(z)=>{z.fillStyle="#afdfb9",z.font="bold 5px monospace",z.fillText("W E A T H E R",-23,2,33);for(let D=0;D<3;D++)z.fillRect(15+3*D,3-2*(D+1),2,2*(D+1))});for(let z=-2;z<=2;z++)K7(H,2,6,1,0.5,6446676,-70,12.6).position.x=z*4;let E=Array.from(document.querySelectorAll("#weather button"),(z,D)=>{let M=28-D*26;K7(H,58,24,4,2,4670524,M,13);let w=K7(H,55,21,6,3,16777215,M,16);w.material.userData.key=!0,tY(w,50,21,0,3.1,(C)=>{if(C.fillStyle=C.strokeStyle="#102720",C.font="bold 7px sans-serif",C.fillText(z.textContent,-3,2.5),C.translate(-22,-8),C.scale(0.6666666666666666,0.6666666666666666),C.lineWidth=2,C.lineCap=C.lineJoin="round",C.stroke(new Path2D(z.querySelector("path").getAttribute("d"))),!D)C.beginPath(),C.arc(12,12,4,0,2*Math.PI),C.stroke()});let y=document.createElement("button");return y.setAttribute("aria-label",z.textContent),y.onclick=()=>K(z.dataset.sky||z.id),$.insertBefore(y,f7("returnRemote")),{key:w,button:y,y:M,source:z}}),G=f7("skyStatus");new MutationObserver(()=>f7("remoteStatus").textContent=G.textContent).observe(G,{childList:!0});let O=[];H.traverse((z)=>{if(z.material)O.push([z.material,z.material.color.clone()])});let R=!1,I=0,F=0;Y.onclick=f7("returnRemote").onclick=Z,$.oncancel=(z)=>{z.preventDefault(),Z()},$.onclick=(z)=>{if(z.target===$)Z()};function q(z){if(R===z)return;if(R=z,F=performance.now(),z)$.showModal();else $.close();Q()}function L(z){let D=lN.matches?1:Math.max(0,z-F)/440;F=z,I=R?Math.min(1,I+D):Math.max(0,I-D);let M=I*I*(3-2*I),w=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,y=0.14,C=2*y*Math.tan(W.fov*Math.PI/360)*w/innerHeight;U.set(0,0,-y).applyQuaternion(W.quaternion).add(W.position),H.position.lerpVectors(F6,U,M),H.position.y+=0.12*Math.sin(M*Math.PI),H.quaternion.slerpQuaternions(rY,W.quaternion,M),H.scale.setScalar(CQ+(C-CQ)*M),H.updateMatrixWorld();for(let{key:l,button:T,y:c,source:a}of E){let p=a.getAttribute("aria-pressed")==="true";if(l.material.color.set(p?16034883:14145995),l.position.z=p?15:16,T.setAttribute("aria-pressed",String(p)),T.disabled=M!==1,M===1){let $0=w*y/(y-C*(l.position.z+3));Object.assign(T.style,{width:56*$0+"px",height:24*$0+"px",top:"calc(50% - "+c*$0+"px)"})}}let v=J.night.value*(1-M);for(let[l,T]of O){let c=l.color;if(!l.userData.key)c.copy(T);c.r*=1-0.58*v,c.g*=1-0.77*v,c.b*=1-0.91*v}return I!==Number(R)}function A(z){U.set(0,83,19).multiplyScalar(CQ).applyQuaternion(rY).add(F6).project(W);let D=(U.x+1)*innerWidth/2,M=(1-U.y)*innerHeight/2-14;if(Y.hidden=R||I>0||W.position.y<0.86||W.position.x<F6.x||W.position.distanceTo(F6)>2.35||Math.abs(U.z)>1||D<12||D>innerWidth-12||M<120||M>innerHeight-74,Y.hidden)return;Y.style.left=Math.max(85,Math.min(innerWidth-85,D))+"px",Y.style.top=M+"px",Y.classList.toggle("targeted",z&&_(innerWidth/2,innerHeight/2))}function _(z,D){if(Y.hidden||!Y.getClientRects().length)return!1;let M=Y.getBoundingClientRect();return z>=M.left&&z<=M.right&&D>=M.top&&D<=M.bottom}function P(z,D){if(I||W.position.y<F6.y)return!1;return X.setFromCamera({x:2*z/innerWidth-1,y:1-2*D/innerHeight},W),X.intersectObject(N,!1).length>0}return L(0),{set:q,update:L,positionTag:A,hit:P,hitLabel:_}}function dN(){let J=new JJ().makeTranslation(...v8.room).multiply(new JJ().makeRotationY(v8.yaw).setPosition(...v8.origin)),Q=[];function Z($,X,[U,N,E],G,O=()=>$){let R=new jJ(X,new t8({side:F8}));R.matrixWorld.makeRotationFromEuler(G).setPosition(U,N,E).premultiply(J),R.userData={zone:O,local:R.matrixWorld.clone().invert()},Q.push(R)}let K=($)=>new W6($.map((X)=>new l0(...X)),64);for(let[$,[X,U,N,E,G,O]]of Object.entries(v8.drums)){let R=$==="snare",I=E*(R?0.865:0.8),F=R?[[E+0.004,-0.047],[E+0.006,-0.021]]:[];Z($,K([[0,-0.068],[E*0.71,-0.068],[E*0.86,-0.057],[E*0.92,-0.057],...F,[E+0.003,-0.007],[E+0.003,0.011],[E*0.955,0.018],[I,0.018],[I,0.0125],[0,0.0125]]),[X,U,N],new V8(G,O,0,"YXZ"),(q)=>R&&q>I?"snare rim":$)}for(let[$,[X,U,N,E,G,O]]of Object.entries(v8.cymbals)){let R=[[0,0.044],[0.0135,0.044],[0.0135,vK(0.0135,E)]];for(let I=1;I<=20;I++){let F=0.0135+(E-0.0135)*I/20;R.push([F,vK(F,E)])}R.push([E,-0.0145],[0,-0.0145]),Z($,K(R),[X,U,N],new V8(G,0,O),(I)=>$==="ride"&&I<E*MY?"ride bell":$==="hat"&&I>E*0.8?"hat edge":$)}let W=new V8(dK/2,0,0);Z("kick",K([[0,-0.048],[0.122,-0.048],[0.124,0.048],[0.107,0.053],[0.107,0.0625],[0,0.0625]]),[0.018,0.227,0.056],W);let H=new V8;Z("hat pedal",new j8(0.078,0.08,0.305),[-0.309,0.0645,0.385],H),Z("kick",new j8(0.078,0.08,0.305),[0.018,0.0645,0.299],H);let Y=new jJ(new K6(0.16,0.155,0.092,32),new t8);return Y.matrixWorld.makeTranslation(2.48+v8.room[0],0.471,0.965+v8.room[2]),Y.userData={zone:()=>null,local:new JJ},Q.push(Y),Q}var dK=Math.PI,uN=matchMedia("(pointer:coarse)"),cN=Array.from({length:8},(J,Q)=>[12*Math.cos(Q*dK/4),12*Math.sin(Q*dK/4)]);function J$({camera:J,screens:Q,scene:Z}){let K=Z7(Q.tv.geometry),W=new b8().setFromNormalAndCoplanarPoint(K.normal,K.center),H=document.getElementById("tvMail"),Y=0,$=0;new ResizeObserver(([L])=>{Y=L.target.offsetWidth,$=L.target.offsetHeight}).observe(H);let X=dN(),U=new b9,N=new b,E=[],G=U.ray;function O(L,A){U.setFromCamera({x:2*L/innerWidth-1,y:1-2*A/innerHeight},J)}function R(){U.far=1/0;let L=U.intersectObjects(X,!1)[0];if(!L)return null;let{zone:A,local:_}=L.object.userData;return N.copy(L.point).applyMatrix4(_),{name:A(Math.hypot(N.x,N.z)),distance:L.distance}}function I(L,A){if(J.updateMatrixWorld(),O(L,A),!E[0]?.parent)E=Z.children.filter((P)=>P.name==="Black glass");if(U.far=2.6,U.intersectObjects(E,!1).length)return"phone";let _=R();if(W.distanceToPoint(J.position)>0&&G.intersectPlane(W,N)){let P=!_||G.origin.distanceTo(N)<_.distance;if(N.sub(K.center),P&&Math.abs(N.dot(K.right))<K.width*0.5&&Math.abs(N.dot(K.up))<K.height*0.5)return"tv"}if(_)return _.name;if(uN.matches)for(let[P,z]of cN){O(L+P,A+z);let D=R();if(D?.name)return D.name}return null}function F(L){let _=W.distanceToPoint(J.position)/K.center.distanceTo(J.position);N.copy(K.center).addScaledVector(K.up,K.height/2).project(J);let P=(N.x+1)*innerWidth*0.5,z=(1-N.y)*innerHeight*0.5-12;if(H.hidden=_<0.38||N.z>1||N.z<-1||P<96||P>innerWidth-96||z<115||z>innerHeight-90,H.classList.toggle("targeted",!H.hidden&&L&&Math.abs(P-innerWidth/2)<=Y/2&&z>=innerHeight/2&&z-$<=innerHeight/2),H.hidden)return;H.style.left=P+"px",H.style.top=z+"px"}function q(L,A){let _=document.createElement("span");_.className="strike",_.style.left=L+"px",_.style.top=A+"px",document.getElementById("stage").append(_),setTimeout(()=>_.remove(),350)}return{hit:I,positionTag:F,strike:q}}var uK=[[0.1634,0.1422,0.1167],[0.0125,0.0102,0.0073],[0.1738,0.1583,0.1372],[0.1737,0.1529,0.1285]];var sN=7600,iN=850;function Q$(J,{invalidate:Q,watching:Z,mobile:K}){let{camera:W,screens:H,tv:Y}=J,{surface:$,power:X}=H.tv.material.uniforms,U=Z7(H.tv.geometry),N=U.width*U.height;Y.at.value.copy(U.center),Y.facing.value.copy(U.normal),Y.spread.value=N/Math.PI;let E=[null],G=new x8,O=new JJ,R=new b,I=0,F=0,q=0,L=0;function A(){let M=uK[I],w=uK[F],y=Y.turn.value,C=X.value*N/Math.PI;Y.glow.value.set(...M.map((v,l)=>(v+(w[l]-v)*y)*C))}function _(){if(R.copy(W.position).sub(U.center).dot(U.normal)<0.1)return!1;return W.updateMatrixWorld(),G.setFromProjectionMatrix(O.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse)),[[0,0],[-0.4,0.4],[0.4,0.4],[-0.4,-0.4],[0.4,-0.4]].some(([M,w])=>G.containsPoint(R.copy(U.center).addScaledVector(U.right,M*U.width).addScaledVector(U.up,w*U.height)))}function P(){I=F,$.value=E[I],Y.next.value=null,Y.turn.value=0,q=0}function z(M,w=!1){if(!E[M]||M===I&&!q)return;if(q)P();if(F=M,Y.next.value=E[M],w)q=performance.now();else P();Q()}function D(){clearTimeout(L),L=setTimeout(()=>{if(!q&&Z()&&_())z((I+1)%E.length,!0);D()},sN)}return{show:z,light:A,get channel(){return q?F:I},tick(M){if(q){let w=Math.min(1,Math.max(0,(M-q)/iN));if(w===1)P();else Y.turn.value=w*w*(3-2*w)}return A(),!!q},async load(M){E[0]=$.value;let w=K?"-small":"",y=await Promise.all([1,2,3].map((C)=>{let v="./tv/"+C+w+".webp";return E6(v,v)}));for(let C of y)C.colorSpace=v9,C.wrapS=E[0].wrapS,C.wrapT=E[0].wrapT,C.anisotropy=E[0].anisotropy,J.renderer.initTexture(C),E.push(C);if(M)D()}}}var b7=[[4,"The mesh",(J)=>"The room starts as "+J+" triangles. Code builds the walls, furniture and drums. A cloth simulation draped the fabric."],[3,"Sunlight","Only the light that comes straight from the sun. It’s worked out live, so shadows soften with distance and follow the chair."],[2,"Bounced light","Light that has already hit something else. It was traced in advance, with 73,728 paths for every point in the mesh."],[1,"All the light","Sun, sky and bounced light together on plain grey clay. If this looks wrong, no texture will save it."],[0,"The finished room","Wood grain, fabric, reflections and glare go on last. Drag the line to compare."]],d8=(J)=>document.getElementById(J);function Z$(J,{invalidate:Q,reduced:Z,small:K,onChange:W}){let H=d8("making"),Y=d8("join"),$=d8("joinRange"),X=-1,U=null,N=0,E=0,G=b7.map(([,L],A)=>{let _=document.createElement("button");return _.innerHTML="<i>"+(A+1)+"</i><span>"+L+"</span>",_.onclick=()=>R(A),d8("makingSteps").append(_),_});function O(L){J.setWipe(L),Y.style.left=L*100+"%",Y.style.setProperty("--at",L),$.value=Math.round(L*100),Q()}function R(L){if(L<0||L>=b7.length)return;let A=X<0?0:b7[X][0];if(L===X)return;X=L;let[_,P,z]=b7[L];J.setStage(_,A),d8("makingTitle").textContent=P,d8("makingNote").textContent=typeof z==="function"?z(J.triangles.toLocaleString("en-GB")):z,G.forEach((D,M)=>D.setAttribute("aria-current",M===L?"step":"false")),d8("makingBack").disabled=L===0,d8("makingNext").textContent=L===b7.length-1?K.matches?"Done":"Back to the room":"Next",U=Z.matches?null:performance.now(),N=0,O(Z.matches?1:0)}function I(){if(X>=0)return;H.hidden=Y.hidden=!1,document.body.classList.add("making"),W(!0),R(0),d8("makingNext").focus({preventScroll:!0})}function F(){if(X<0)return;X=-1,U=null,H.hidden=Y.hidden=!0,document.body.classList.remove("making"),J.setStage(0,0),W(!1),Q()}function q(L){if(U===null)return!1;let A=Math.min(1,Math.max(0,(L-U)/1150));if(O(N+(1-N)*(A<0.5?4*A*A*A:1-(2-2*A)**3/2)),A===1)U=null;return U!==null}return $.oninput=()=>{U=null,O($.value/100)},Y.onpointerdown=(L)=>{L.preventDefault(),U=null,E=L.clientX-$.value/100*innerWidth,Y.setPointerCapture(L.pointerId)},Y.onpointermove=(L)=>{if(Y.hasPointerCapture(L.pointerId))O(Math.min(1,Math.max(0,(L.clientX-E)/innerWidth)))},d8("makingBack").onclick=()=>R(X-1),d8("makingNext").onclick=()=>X===b7.length-1?F():R(X+1),d8("makingClose").onclick=F,{open:I,close:F,tick:q,get active(){return X>=0}}}var o0=(J)=>document.getElementById(J),J8=o0("room"),aJ=document.body,k8=new URLSearchParams(location.search),W7=(J,Q,Z)=>Math.min(Math.max(J,Q),Z),K$=(J)=>String(J).padStart(2,"0"),G9=k8.has("fast"),TQ=k8.has("clean"),oN=!k8.has("view")&&!G9&&!TQ,h7=matchMedia("(prefers-reduced-motion: reduce)"),O6=matchMedia("(pointer:coarse)"),N9=k8.has("mobile")||!k8.has("quality")&&(O6.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),wQ=matchMedia("(max-width:760px), (max-height:550px)"),SQ=()=>N9||O6.matches||wQ.matches,eJ=()=>document.pointerLockElement===J8,W$=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),oK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),gJ=aY(),u8=o0("stage"),cK=o0("enter"),H$=o0("loadStatus"),Y$=!1,z9=!1,Q9=!1,r0,nK=!1,$$,H7,iK,X$,LJ=cY({sound:gJ,preference:aK,release(){if(!LJ.open)nK=eJ();x7(),$$?.(),H7?.(!0)},restore(){if(nK)rK();nK=!1},update(J){if(J!==void 0)r0?.preview(J);else if(!LJ.open)X$?.();H7?.()}});function U$(){aJ.classList.toggle("portable",SQ()),o0("projects").querySelector("use").setAttribute("href",SQ()?"#icon-phone":"#icon-pc")}U$();for(let J of[wQ,O6])J.addEventListener("change",U$);function jQ(){for(let J of document.querySelectorAll("[data-sound]")){J.hidden=!gJ.available,J.setAttribute("aria-pressed",String(gJ.enabled)),J.title=gJ.enabled?"Mute sound (M)":"Turn on sound (M)",J.querySelector("use").setAttribute("href",gJ.enabled?"#icon-audio":"#icon-quiet");let Q=J.querySelector("span");if(Q)Q.textContent=gJ.enabled?"Sound on":"Sound off"}if(Q9)H$.textContent=oK?"Opens in fullscreen"+(gJ.enabled?" with sound":""):gJ.enabled?"Opens with sound":"Explore with sound off"}function aK(){gJ.toggle(),H7?.(),jQ()}for(let J of document.querySelectorAll("[data-sound]"))J.onclick=aK;jQ();function x7(){if(eJ())document.exitPointerLock()}function G$(){if(W$()||!oK)return;let J=document.documentElement;try{if(J.requestFullscreen)J.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else J.webkitRequestFullscreen?.()}catch{}}function rK(){if(O6.matches||eJ()||N9)return;if(!J8.requestPointerLock){aJ.classList.add("drag");return}try{J8.requestPointerLock()?.catch(()=>aJ.classList.add("drag"))}catch{aJ.classList.add("drag")}}function g7(J=!0){if(LJ.open)return;let Q=!z9;if(z9=!0,aJ.classList.add("entered"),Q9)u8.inert=!1,o0("loading").inert=!0,J8.focus({preventScroll:!0});if(Q)gJ.start();if(J&&Q9)rK();if(Q)G$(),jQ(),iK?.()}o0("projects").onclick=(J)=>{if(J.metaKey||J.ctrlKey||J.shiftKey||J.altKey)return;if(J.preventDefault(),g7(!1),!Q9||SQ())LJ.read();else r0.sit()};o0("tour").onclick=()=>{Y$=!0,g7(!1),window.dispatchEvent(new Event("show-making"))};o0("pocket").onclick=()=>LJ.read();function sK(J){Q9=J,u8.inert=!z9||!Q9,o0("loading").inert=z9&&Q9,aJ.classList.remove("failed"),aJ.classList.toggle("loaded",Q9),cK.disabled=!Q9,cK.onclick=()=>g7(),cK.querySelector("span").textContent=!Q9?"Restoring room":k8.has("made")&&!z9?"Take it apart":"Enter room",jQ()}async function iO(J){let Q=VY(),Z=k8.has("entry")||!G9&&!TQ&&!k8.has("quality"),K=await dY(J8,{mobile:N9,onProgress:J,entry:Z});K.network=Q;let{camera:W,renderer:H,lighting:Y}=K;window.engine=K,K.toRadiance=(f)=>mK(K,f);let $=H.getContext(),X=$.getExtension("WEBGL_debug_renderer_info"),U=!k8.has("quality")&&X&&/swiftshader|llvmpipe/i.test($.getParameter(X.UNMASKED_RENDERER_WEBGL)),N=G9||U?0:N9?navigator.deviceMemory<=2?3:5:8,E=0,G=0,O=G9,R=!0,I=0,F=!0,q=null,L,A=[0,0],_=0,P=0,z=0,D=0,M=0,w=0,y=!1,C=new Set,v=new Map,l=o0("stick");function T(){if(clearTimeout(z),!P&&!document.hidden&&!y&&!LJ.reading)P=requestAnimationFrame(_0)}function c(){R=!0,window.converged=!1,T()}X$=T;function a(){C.clear(),A=[0,0],v.clear(),L=null,_=0,l.firstElementChild.style.transform=""}r0=iY(K,{invalidate:c,unlock:x7,resetInput:a,portfolio:LJ,sound:gJ,portable:SQ});let p=J$(K),$0=eY(K,c,()=>N0("remote"),(f)=>{if(gJ.cue("key"),f==="night")D0();else t(f)}),n=null,Q0=()=>{let[f,J0,g0,NJ,FJ]=n.pose;return W.position.distanceTo({x:f,y:J0,z:g0})<0.001&&Math.abs(W.rotation.y-NJ)+Math.abs(W.rotation.x-FJ)<0.001};function G0(){n.pose=uY(W.aspect);let[f,J0,g0,NJ,FJ,IJ]=n.pose;W.position.set(f,J0,g0),W.rotation.set(FJ,NJ,0,"YXZ"),W.fov=IJ,W.updateProjectionMatrix(),c()}function A0(){let{position:f,rotation:J0,fov:g0,aspect:NJ,wasFramed:FJ}=n,IJ=Q0();if(n=null,W.fov=g0,IJ)W.position.copy(f),W.rotation.copy(J0),F=FJ;if(W.updateProjectionMatrix(),IJ&&FJ&&NJ!==W.aspect)T0(I)}let h=Z$(K,{invalidate:c,reduced:h7,small:wQ,onChange(f){if(f&&wQ.matches)n={position:W.position.clone(),rotation:W.rotation.clone(),fov:W.fov,aspect:W.aspect,wasFramed:F},G0(),F=!1;else if(!f&&n)A0();if(f)N0(null),x7(),a(),gJ.cue("key");else J8.focus({preventScroll:!0});uJ()}}),o=k8.has("made")||Y$;function Z0(){if(LJ.reading)o0("putAway").click();if(r0.state==="laptop")r0.stand();o=!0,c()}o0("takeApart").onclick=Z0,window.addEventListener("show-making",Z0),$$=()=>{a(),N0(null)},H7=(f=LJ.open||r0.state==="laptop")=>{gJ.setReading(f),gJ.listen(W)};let W0=K.screens.tv.material.uniforms.power,X0=!1,i,Y0=K.television=Q$(K,{invalidate:c,mobile:N9,watching:()=>z9&&!document.hidden&&!u8.inert&&!LJ.open&&!h.active&&!q&&r0.state==="walk"});if(oN&&!h7.matches)W0.value=0;iK=()=>{if(X0=W0.value===0,!N9&&!O6.matches&&!LJ.open)qJ();a(),H7(),c()};let V0=[["settings","lights"],["help","guide"],["viewName","list"]];function N0(f){q=q===f?null:f,$0.set(q==="remote");for(let[J0,g0]of V0)o0(J0).setAttribute("aria-expanded",String(J0===q)),o0(g0).hidden=J0!==q;if(aJ.classList.toggle("open",!!q),q)x7(),a(),aJ.classList.remove("hide")}V0.forEach(([f])=>o0(f).onclick=()=>N0(f)),o0("hud").addEventListener("click",(f)=>{if(f.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))gJ.cue("key")});function T0(f){if(a(),r0.cancel(),G=0,I=(f+A9.length)%A9.length,I!==0)X0=!1,W0.value=1;let[J0,g0,NJ,FJ,,IJ]=A9[I],[bJ,_J]=AQ(I,W.aspect);F=!0,W.position.set(g0,NJ,FJ),W.rotation.set(IJ,bJ,0,"YXZ"),W.fov=_J,W.updateProjectionMatrix(),o0("viewName").innerHTML="<i>"+K$(I+1)+"</i><span>"+J0+"</span>",Array.from(o0("list").children).forEach((TJ,Z9)=>TJ.classList.toggle("chosen",Z9===I)),N0(null),c()}for(let[f,[J0]]of A9.entries()){let g0=document.createElement("button");g0.innerHTML="<i>"+K$(f+1)+"</i>"+J0,g0.onclick=()=>T0(f),o0("list").append(g0)}o0("prev").onclick=()=>T0(I-1),o0("next").onclick=()=>T0(I+1),window.view=(f,J0=!0)=>{if(T0(f),J0){if(!G9)K.reflect();K.render(),uJ(),H7()}R=!1,O=G9||J0,E=performance.now(),window.converged=!1};function p0(f,J0){if(u8.inert||LJ.open||q||r0.busy||r0.state==="laptop"||!(f||J0))return;F=!1,W.rotation.y-=f*0.00214*W.fov/60,W.rotation.x=W7(W.rotation.x-J0*0.00214*W.fov/60,-1.536,1.536),c()}function i0(f){if(u8.inert||LJ.open||r0.busy||r0.state==="laptop")return;W.fov=W7(W.fov+f,26,112),W.updateProjectionMatrix(),c()}function qJ(){o0("hint").classList.add("show"),setTimeout(()=>o0("hint").classList.remove("show"),8000)}let YJ=!1;function DJ(){if(r0.state!=="walk"||u8.inert||LJ.open)return;h.close(),YJ=eJ(),N0(null),r0.sit()}function VJ(){if(r0.state!=="laptop"||LJ.open)return;if(r0.stand(),YJ)rK();YJ=!1}o0("sit").onclick=o0("nearChair").onclick=DJ,o0("stand").onclick=VJ;let fJ=o0("tvMail");function dJ(f,J0){if(u8.inert||LJ.open||q||h.active||r0.busy||r0.state==="laptop")return null;if(eJ()){if(fJ.classList.contains("targeted")&&!aJ.matches(".hide,.clean"))return"postcard";f=innerWidth/2,J0=innerHeight/2}if($0.hit(f,J0)||eJ()&&$0.hitLabel(f,J0))return"remote";return r0.hit(f,J0)||p.hit(f,J0)}function pJ(f,J0){let g0=dJ(f,J0);if(g0==="remote")N0("remote");else if(g0==="chair"||g0==="laptop")DJ();else if(g0==="phone")LJ.read();else if(g0==="tv"&&Y0.channel===1)Z0();else if(g0==="tv"||g0==="postcard")LJ.contact();else if(g0){if(eJ())f=innerWidth/2,J0=innerHeight/2;p.strike(f,J0),gJ.drum(g0,f/innerWidth-0.5)}else if(!eJ())g7()}function uJ(){p.positionTag(eJ()),$0.positionTag(eJ());let f=dJ(innerWidth/2,innerHeight/2);aJ.classList.toggle("chair-near",f==="chair"),aJ.classList.toggle("aimed",!!f)}J8.onpointerdown=fJ.onpointerdown=(f)=>{if(u8.inert||LJ.open||f.button!==0)return;if(q){N0(null);return}if(r0.busy||r0.state==="laptop")return;if(eJ())return pJ(f.clientX,f.clientY);if(v.set(f.pointerId,{x:f.clientX,y:f.clientY,startX:f.clientX,startY:f.clientY,moved:!1,mail:f.currentTarget===fJ}),v.size>1)for(let J0 of v.values())J0.moved=!0;J8.setPointerCapture(f.pointerId),L=f.pointerId},J8.onpointermove=(f)=>{if(eJ())return;let J0=v.get(f.pointerId);if(!J0){if(f.pointerType==="mouse")J8.classList.toggle("hit",!!dJ(f.clientX,f.clientY));return}let g0=f.clientX-J0.x,NJ=f.clientY-J0.y;if(J0.x=f.clientX,J0.y=f.clientY,Math.hypot(J0.x-J0.startX,J0.y-J0.startY)>5)J0.moved=!0;if(v.size===2){let[FJ,IJ]=v.values(),bJ=Math.hypot(FJ.x-IJ.x,FJ.y-IJ.y);if(_)i0((_-bJ)*0.13);_=bJ;return}if(L===f.pointerId&&J0.moved)p0(g0,NJ)};function x(f){let J0=v.get(f.pointerId);if(v.delete(f.pointerId),_=0,L=v.keys().next().value,!J0||J0.moved||f.type!=="pointerup"||eJ())return;if(J0.mail)LJ.contact();else pJ(f.clientX,f.clientY)}J8.onlostpointercapture=J8.onpointerup=J8.onpointercancel=x;let W8=!0,$J=0;document.addEventListener("mousemove",(f)=>{if(eJ()&&!W8&&performance.now()>=$J)p0(f.movementX,f.movementY)}),document.addEventListener("pointerlockchange",()=>{if(aJ.classList.toggle("locked",eJ()),v.clear(),C.clear(),eJ()){if(W8)$J=performance.now()+200;W8=!1,aJ.classList.remove("drag")}else $J=0;uJ()}),document.addEventListener("pointerlockerror",()=>{aJ.classList.add("drag")}),J8.onwheel=(f)=>{f.preventDefault(),i0(f.deltaY*0.024)},l.onpointerdown=(f)=>{if(u8.inert||LJ.open||r0.state!=="walk")return;l.setPointerCapture(f.pointerId),l.onpointermove(f)},l.onpointermove=(f)=>{if(!l.hasPointerCapture(f.pointerId))return;let J0=l.getBoundingClientRect(),g0=f.clientX-J0.x-J0.width*0.5,NJ=f.clientY-J0.y-J0.height*0.5,FJ=Math.max(31,Math.hypot(g0,NJ));A=[g0/FJ,NJ/FJ],l.firstElementChild.style.transform="translate("+31*g0/FJ+"px,"+31*NJ/FJ+"px)",T()},l.onlostpointercapture=()=>{A=[0,0],l.firstElementChild.style.transform=""};function vJ(){if(!W$())G$();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}o0("full").onclick=vJ,o0("full").hidden=!oK,o0("hdr").hidden=!K.floating;let R0=[...document.querySelectorAll("#lights input")];function QJ(){R0[1].disabled=!!(K.night.value||K.weather.value),R0.forEach((f,J0)=>{let g0=f.disabled?0:f.value;if(f.previousElementSibling.textContent=g0+(J0===3?" EV":"%"),J0<3)Y.setComponent(J0,g0/100);else K.exposure.value=6*2**Number(f.value)}),c()}R0.forEach((f)=>f.oninput=QJ);function x0(f){K.setStage(f,f),document.querySelectorAll("[data-mode]").forEach((J0)=>J0.classList.toggle("chosen",+J0.dataset.mode===f)),QJ()}document.querySelectorAll("[data-mode]").forEach((f)=>f.onclick=()=>x0(+f.dataset.mode));let d0,kJ=0,k=1/0,B=!1,g=o0("skyStatus"),H0=o0("details");function K0(){if(K.detailed)return Promise.resolve();if(!d0)H0.hidden=!0,d0=K.refine().then(()=>{if(K.night.value)F0();c()}).catch((f)=>{throw d0=null,H0.hidden=!1,f});return d0}H0.onclick=async()=>{g.textContent="Loading full detail…";try{await K0(),g.textContent=""}catch{g.textContent="Still using the smaller room. Try again."}};function F0(){K.loadLamp().then(()=>{if(K.night.value)c()}).catch((f)=>console.warn("Using approximate lamp lighting",f))}function D0(){if(K.night.value=1-K.night.value,o0("night").setAttribute("aria-pressed",String(!!K.night.value)),K.night.value)F0();K.resetReflections(),gJ.setWeather(K.weather.value,K.night.value),QJ()}o0("night").onclick=D0;let s=["clear","rain","storm"];async function t(f){let J0=s.indexOf(f);if(J0<0)return;let g0=++kJ;if(g.textContent="",K.weather.value===J0)return;try{if(g.textContent=K.detailed?"Loading light…":"Loading the full room and lighting…",await K0(),g0!==kJ)return;let NJ=await K.getLight(f);if(g0!==kJ)return;K.applyLight(NJ),K.weather.value=J0,K.elapsed.value=K.stormLight.value=0,k=J0===2?performance.now()+8200:1/0,B=!1,gJ.setWeather(J0,K.night.value);for(let FJ of document.querySelectorAll("[data-sky]"))FJ.setAttribute("aria-pressed",String(FJ.dataset.sky===f));R0[0].value=[30,55,61][J0],R0[1].value=J0?0:100,R0[3].value=[-0.1,0.2,0.3][J0],g.textContent="",QJ()}catch(NJ){if(g0===kJ)g.textContent="Couldn’t load this weather. Tap to retry.";console.warn(NJ)}}document.querySelectorAll("[data-sky]").forEach((f)=>f.onclick=()=>t(f.dataset.sky)),o0("reset").onclick=()=>{if(K.night.value)D0();R0.forEach((f,J0)=>{if(!K.weather.value||J0===2)f.value=f.defaultValue}),x0(0),t("clear")},h7.addEventListener("change",()=>{K.stormLight.value=0,c()});function O0(f,J0){let g0=URL.createObjectURL(f),NJ=document.createElement("a");NJ.href=g0,NJ.download="Room-"+A9[I][0]+"."+J0,NJ.click(),setTimeout(()=>URL.revokeObjectURL(g0),9000)}o0("save").onclick=()=>{K.render(0,!1,G>0),J8.toBlob((f)=>O0(f,"png"))},o0("hdr").onclick=()=>{if(G===0)K.render();O0(mK(K,G),"hdr")},window.onkeydown=(f)=>{if(f.ctrlKey||f.altKey||f.metaKey)return;let J0=f.key.toLowerCase();if(J0==="m"&&!f.repeat&&gJ.available)return aK();if(LJ.open||q==="remote")return;if(u8.inert){if(Q9&&!f.repeat&&J0==="enter"&&(f.target===aJ||f.target===J8))f.preventDefault(),g7();return}if(f.target instanceof HTMLInputElement&&J0.startsWith("arrow"))return;if((f.target instanceof HTMLButtonElement||f.target instanceof HTMLAnchorElement)&&(J0===" "||J0==="enter"))return;if(J0.startsWith("arrow")||J0===" ")f.preventDefault();if(f.repeat)return;if(J0==="escape"){if(h.active)return h.close();if(r0.state==="walk")N0(null),x7();return}if(J0==="c"&&!r0.busy)return LJ.contact();if((J0==="b"||J0===" ")&&r0.state==="laptop")return VJ();if(r0.busy||r0.state==="laptop")return;if(J0==="f")return vJ();if(J0===" ")return DJ();if(J0==="enter"){if(eJ())pJ(0,0);else g7();return}if(J0==="0")return T0(9);if(/^[1-9]$/.test(J0))return T0(Number(J0)-1);if(r0.state==="walk"){if(J0==="tab"&&!f.shiftKey&&(eJ()||f.target===J8||f.target===aJ)&&(!q||q==="help")){if(f.preventDefault(),N0("help"),!q)o0("help").focus();return}if(J0==="x")return h.active?h.close():Z0();if(J0==="l")return N0("settings");if(J0==="?")return N0("help");if(J0==="h"){N0(null),aJ.classList.toggle("hide");return}}if(!q&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(J0))C.add(J0),T()},window.onkeyup=(f)=>C.delete(f.key.toLowerCase()),window.onblur=a;let j=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,I8,2.17,3.51],[1.55,3.5,4.54,U9],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function e(f){let J0=(hJ)=>Number(C.has(hJ)),g0=J0("arrowright")-J0("arrowleft"),NJ=J0("arrowdown")-J0("arrowup"),FJ=C.has("shift");if(FJ&&(g0||NJ))p0(f*g0*732,f*NJ*620);let IJ=J0("d")-J0("a")+A[0]+(FJ?0:g0),bJ=J0("s")-J0("w")+A[1]+(FJ?0:NJ),_J=J0("e")-J0("q");if(r0.state!=="walk"||!(IJ||_J||bJ))return;if(IJ||bJ)o0("hint").classList.remove("show");F=!1;let TJ=W.position,Z9=W.rotation.y,E9=Math.cos(Z9),U0=Math.sin(Z9),C0=(C.has("shift")?2.22:1.16)*f/Math.max(1,Math.hypot(IJ,bJ)),h0=W7(TJ.x+(IJ*E9+bJ*U0)*C0,0.204,I8-0.221),GJ=W7(TJ.z+(bJ*E9-IJ*U0)*C0,0.19,U9-0.195),t0=TJ.x,CJ=TJ.z,e0=(hJ,wJ)=>j.some(([RJ,V,S,d])=>hJ>RJ&&hJ<V&&wJ>S&&wJ<d);if(!e0(h0,TJ.z))TJ.x=h0;if(!e0(TJ.x,GJ))TJ.z=GJ;TJ.y=W7(TJ.y+_J*0.84*f,0.73,1.93),gJ.walk(Math.hypot(TJ.x-t0,TJ.z-CJ),C.has("shift"),TJ.z<1.33&&TJ.x>1.94),R=!0}function r(){let f=W.aspect,[J0,g0]=AQ(I,f),NJ=n&&Q0();if(K.resize(),NJ)return G0();let[FJ,IJ]=AQ(I,W.aspect);r0.resize(IJ-g0,F?FJ-J0:0,f),c()}window.onresize=r;function E0(){a(),cancelAnimationFrame(P),P=D=0,clearTimeout(z)}document.addEventListener("visibilitychange",()=>document.hidden?E0():c()),J8.addEventListener("webglcontextlost",(f)=>{f.preventDefault(),y=!0,x7(),E0(),sK(!1),o0("progressValue").textContent="",H$.textContent="Restoring the display…"}),J8.addEventListener("webglcontextrestored",()=>{y=!1,K.restore(),r(),sK(!0)});let q0=N9?25:21.5,M0=N9?0.5:0.6,w0={position:W.position.clone(),quaternion:W.quaternion.clone()},k0=N9?0.72:1,I0=70,j0=0;function c0(f){if(X0||h.active||f>400||f<=0||r0.state==="laptop")return;if(M=f>q0?M+1:Math.max(0,M-1),w=f<q0*0.82?w+1:Math.max(0,w-3),M>=8&&k0>M0)k0=Math.max(M0,k0*0.86),I0=Math.min(900,I0*1.6),w=M=0;else if(w>=I0&&k0<1)k0=Math.min(1,k0*1.12),w=M=0}function _0(f){if(P=0,LJ.reading){D=0;return}let J0=z9&&K.weather.value>0&&!h7.matches;if(J0){K.elapsed.value=f*0.001;let _J=f-k;if(K.stormLight.value=_J>=0&&_J<1300?Math.sin(Math.PI*Math.sqrt(_J/1300))**2:0,_J>=1650&&!B)gJ.thunder(),B=!0;if(_J>4100)k=f+14000+Math.random()*18000,B=!1}let g0=D?f-D:16,NJ=Math.min(0.066,g0*0.001);if(X0){i??=f;let _J=h7.matches||r0.busy?1:W7((f-i-440)/870,0,1);if(W0.value!==_J)W0.value=_J,R=!0;X0=_J<1}if(r0.busy)r0.tick(f),R=!0;else if(!u8.inert&&!LJ.open&&!q)e(NJ);if(o&&!u8.inert&&!LJ.open&&r0.state==="walk")o=!1,h.open();let FJ=h.active&&h.tick(f);if(Y0.tick(f))R=!0;if(Y0.channel!==j0)j0=Y0.channel,R=!0;let bJ=R&&$0.update(f);if(R){if(z9)H7();if((!W.position.equals(w0.position)||!W.quaternion.equals(w0.quaternion))&&E&&f-E<150)c0(f-E),K.setDetail(k0);if(w0.position.copy(W.position),w0.quaternion.copy(W.quaternion),!G9)K.reflect(!1);K.render(),uJ(),E=f,G=0,window.converged=!1,O=G9,R=!1}else if(!O&&f-E>=185){let _J=K.setDetail(1),TJ=K.reflect();if(O=!0,TJ||_J)K.render()}else if(O&&G<N&&f-E>=205){if(!G)K.seedHistory();else K.render(G,!0);G++}else if(J0&&r0.state==="walk"&&!LJ.open&&window.converged){if(K.glassVisible||K.flashing)K.presentRain()}if(bJ||FJ)R=!0;if(window.converged=!R&&!X0&&O&&G===N,X0||r0.busy||C.size||A[0]||A[1]||R)D=f,T();else if(D=0,!window.converged){let _J=(O?205:185)-(performance.now()-E);if(_J>1)z=setTimeout(T,_J);else T()}else if(J0&&r0.state==="walk"&&!LJ.open&&(K.glassVisible||K.weather.value===2))z=setTimeout(T,U?120:N9?45:25)}if(k8.has("night"))D0();if(T0(W7(parseInt(k8.get("view"))||0,0,A9.length-1)),QJ(),!G9)K.setDetail(k0),K.reflect(!1);if(K.render(),uJ(),R=!1,E=performance.now(),sK(!0),z9)iK();if(r0.preview(LJ.current),aJ.classList.toggle("locked",eJ()),TQ)aJ.classList.add("clean");window.ready=window.completeFrame=!0;let UJ=()=>Y0.load(!h7.matches&&!U&&!TQ&&!G9).then(()=>{Y0.ready=!0}).catch((f)=>console.warn("Keeping the first TV channel",f));if(K.detailed)UJ();else if(H0.hidden=!Q.saveData,!Q.saveData)setTimeout(()=>K0().then(UJ).catch(()=>{}),200);if(k8.has("weather"))t(k8.get("weather"))}export{iO as start};
