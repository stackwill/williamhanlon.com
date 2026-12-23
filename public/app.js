var CW="187";var TW=0,QZ=1,wW=2;var i7=1,SW=2,z7=3,A7=0,U8=1,G8=2,u9=0,c9=1,ZZ=2,KZ=3,WZ=4,jW=5;var P7=100,vW=101,yW=102,fW=103,bW=104,hW=200,xW=201,gW=202,pW=203,mW=204,lW=205,dW=206,uW=207,cW=208,nW=209,sW=210,iW=211,oW=212,aW=213,rW=214,tW=0,eW=1,JH=2,HZ=3,QH=4,ZH=5,KH=6,WH=7,HH=0,YH=1,$H=2,Z9=0,YZ=1,$Z=2,XZ=3,UZ=4,GZ=5,NZ=6,EZ=7;var o7=301,k7=302,d6=303,u6=304,C7=1000,T7=1001,XH=1002,s8=1003,UH=1004;var a7=1005;var eJ=1006,c6=1007;var B8=1008;var P8=1009,GH=1010,NH=1011,r7=1012,qZ=1013,h8=1014,k8=1015,I8=1016,FZ=1017,OZ=1018,n9=1020,n6=35902,EH=35899,qH=1021,s6=1022,i8=1023,w7=1026,S9=1027,i6=1028,DZ=1029,s9=1030,RZ=1031;var MZ=1033,o6=33776,a6=33777,r6=33778,t6=33779,LZ=35840,VZ=35841,BZ=35842,IZ=35843,_Z=36196,zZ=37492,AZ=37496,PZ=37488,kZ=37489,e6=37490,CZ=37491,TZ=37808,wZ=37809,SZ=37810,jZ=37811,vZ=37812,yZ=37813,fZ=37814,bZ=37815,hZ=37816,xZ=37817,gZ=37818,pZ=37819,mZ=37820,lZ=37821,dZ=36492,uZ=36494,cZ=36495,nZ=36283,sZ=36284,JQ=36285,iZ=36286;var oZ=0,FH=1,L9="",j9="srgb",aZ="srgb-linear",rZ="linear",LJ="srgb";var OH=512,DH=513,RH=514,tZ=515,MH=516,LH=517,eZ=518,JK=519;var QK="300 es",ZK=2000;function G$(J){for(let Q=J.length-1;Q>=0;--Q)if(J[Q]>=65535)return!0;return!1}function N$(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function I7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function VH(){let J=I7("canvas");return J.style.display="block",J}var tK={},_7=null;function s7(...J){let Q="THREE."+J.shift();if(_7)_7("log",Q,...J);else console.log(Q,...J)}function BH(J){let Q=J[0];if(typeof Q==="string"&&Q.startsWith("TSL:")){let Z=J[1];if(Z&&Z.isStackTrace)J[0]+=" "+Z.getLocation();else J[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return J}function m0(...J){J=BH(J);let Q="THREE."+J.shift();if(_7)_7("warn",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.warn(Z.getError(Q));else console.warn(Q,...J)}}function d0(...J){J=BH(J);let Q="THREE."+J.shift();if(_7)_7("error",Q,...J);else{let Z=J[0];if(Z&&Z.isStackTrace)console.error(Z.getError(Q));else console.error(Q,...J)}}function n7(...J){let Q=J.join(" ");if(Q in tK)return;tK[Q]=!0,m0(...J)}function IH(J,Q,Z){return new Promise(function(K,W){function H(){switch(J.clientWaitSync(Q,J.SYNC_FLUSH_COMMANDS_BIT,0)){case J.WAIT_FAILED:W();break;case J.TIMEOUT_EXPIRED:setTimeout(H,Z);break;default:K()}}setTimeout(H,Z)})}var _H={[0]:0,[2]:6,[4]:4,[3]:5,[1]:1,[6]:2,[7]:7,[5]:3};class V9{addEventListener(J,Q){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf(Q)===-1)Z[J].push(Q)}hasEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return!1;return Z[J]!==void 0&&Z[J].indexOf(Q)!==-1}removeEventListener(J,Q){let Z=this._listeners;if(Z===void 0)return;let K=Z[J];if(K!==void 0){let W=K.indexOf(Q);if(W!==-1)K.splice(W,1)}}dispatchEvent(J){let Q=this._listeners;if(Q===void 0)return;let Z=Q[J.type];if(Z!==void 0){J.target=this;let K=Z.slice(0);for(let W=0,H=K.length;W<H;W++)K[W].call(this,J);J.target=null}}}var Y8=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jQ=Math.PI/180,p6=180/Math.PI;function i9(){let J=Math.random()*4294967295|0,Q=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,K=Math.random()*4294967295|0;return(Y8[J&255]+Y8[J>>8&255]+Y8[J>>16&255]+Y8[J>>24&255]+"-"+Y8[Q&255]+Y8[Q>>8&255]+"-"+Y8[Q>>16&15|64]+Y8[Q>>24&255]+"-"+Y8[Z&63|128]+Y8[Z>>8&255]+"-"+Y8[Z>>16&255]+Y8[Z>>24&255]+Y8[K&255]+Y8[K>>8&255]+Y8[K>>16&255]+Y8[K>>24&255]).toLowerCase()}function JJ(J,Q,Z){return Math.max(Q,Math.min(Z,J))}function E$(J,Q){return(J%Q+Q)%Q}function vQ(J,Q,Z){return(1-Z)*J+Z*Q}function zH(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function QQ(J){switch(J.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function V7(J,Q){if(Q.constructor===Float32Array)return J;let Z=QQ(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.max(J/Z,-1)}function F8(J,Q){if(Q.constructor===Float32Array)return J;let Z=QQ(Q);if(Z===void 0)throw Error("THREE.MathUtils: Invalid component type.");return Math.round(J*Z)}class l0{static{this.prototype.isVector2=!0}constructor(J=0,Q=0){this.x=J,this.y=Q}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,Q){return this.x=J,this.y=Q,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;default:throw Error("THREE.Vector2: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("THREE.Vector2: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let Q=this.x,Z=this.y,K=J.elements;return this.x=K[0]*Q+K[3]*Z+K[6],this.y=K[1]*Q+K[4]*Z+K[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(JJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(JJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y;return Q*Q+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this}rotateAround(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),W=this.x-J.x,H=this.y-J.y;return this.x=W*Z-H*K+J.x,this.y=W*K+H*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class o8{constructor(J=0,Q=0,Z=0,K=1){this.isQuaternion=!0,this._x=J,this._y=Q,this._z=Z,this._w=K}static slerpFlat(J,Q,Z,K,W,H,Y){let $=Z[K+0],X=Z[K+1],U=Z[K+2],N=Z[K+3],E=W[H+0],G=W[H+1],O=W[H+2],R=W[H+3];if(N!==R||$!==E||X!==G||U!==O){let B=$*E+X*G+U*O+N*R;if(B<0)E=-E,G=-G,O=-O,R=-R,B=-B;let F=1-Y;if(B<0.9995){let q=Math.acos(B),I=Math.sin(q);F=Math.sin(F*q)/I,Y=Math.sin(Y*q)/I,$=$*F+E*Y,X=X*F+G*Y,U=U*F+O*Y,N=N*F+R*Y}else{$=$*F+E*Y,X=X*F+G*Y,U=U*F+O*Y,N=N*F+R*Y;let q=1/Math.sqrt($*$+X*X+U*U+N*N);$*=q,X*=q,U*=q,N*=q}}J[Q]=$,J[Q+1]=X,J[Q+2]=U,J[Q+3]=N}static multiplyQuaternionsFlat(J,Q,Z,K,W,H){let Y=Z[K],$=Z[K+1],X=Z[K+2],U=Z[K+3],N=W[H],E=W[H+1],G=W[H+2],O=W[H+3];return J[Q]=Y*O+U*N+$*G-X*E,J[Q+1]=$*O+U*E+X*N-Y*G,J[Q+2]=X*O+U*G+Y*E-$*N,J[Q+3]=U*O-Y*N-$*E-X*G,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,Q,Z,K){return this._x=J,this._y=Q,this._z=Z,this._w=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,Q=!0){let{_x:Z,_y:K,_z:W,_order:H}=J,Y=Math.cos,$=Math.sin,X=Y(Z/2),U=Y(K/2),N=Y(W/2),E=$(Z/2),G=$(K/2),O=$(W/2);switch(H){case"XYZ":this._x=E*U*N+X*G*O,this._y=X*G*N-E*U*O,this._z=X*U*O+E*G*N,this._w=X*U*N-E*G*O;break;case"YXZ":this._x=E*U*N+X*G*O,this._y=X*G*N-E*U*O,this._z=X*U*O-E*G*N,this._w=X*U*N+E*G*O;break;case"ZXY":this._x=E*U*N-X*G*O,this._y=X*G*N+E*U*O,this._z=X*U*O+E*G*N,this._w=X*U*N-E*G*O;break;case"ZYX":this._x=E*U*N-X*G*O,this._y=X*G*N+E*U*O,this._z=X*U*O-E*G*N,this._w=X*U*N+E*G*O;break;case"YZX":this._x=E*U*N+X*G*O,this._y=X*G*N+E*U*O,this._z=X*U*O-E*G*N,this._w=X*U*N-E*G*O;break;case"XZY":this._x=E*U*N-X*G*O,this._y=X*G*N-E*U*O,this._z=X*U*O+E*G*N,this._w=X*U*N+E*G*O;break;default:m0("Quaternion: .setFromEuler() encountered an unknown order: "+H)}if(Q===!0)this._onChangeCallback();return this}setFromAxisAngle(J,Q){let Z=Q/2,K=Math.sin(Z);return this._x=J.x*K,this._y=J.y*K,this._z=J.z*K,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let Q=J.elements,Z=Q[0],K=Q[4],W=Q[8],H=Q[1],Y=Q[5],$=Q[9],X=Q[2],U=Q[6],N=Q[10],E=Z+Y+N;if(E>0){let G=0.5/Math.sqrt(E+1);this._w=0.25/G,this._x=(U-$)*G,this._y=(W-X)*G,this._z=(H-K)*G}else if(Z>Y&&Z>N){let G=2*Math.sqrt(1+Z-Y-N);this._w=(U-$)/G,this._x=0.25*G,this._y=(K+H)/G,this._z=(W+X)/G}else if(Y>N){let G=2*Math.sqrt(1+Y-Z-N);this._w=(W-X)/G,this._x=(K+H)/G,this._y=0.25*G,this._z=($+U)/G}else{let G=2*Math.sqrt(1+N-Z-Y);this._w=(H-K)/G,this._x=(W+X)/G,this._y=($+U)/G,this._z=0.25*G}return this._onChangeCallback(),this}setFromUnitVectors(J,Q){let Z=J.dot(Q)+1;if(Z<0.00000001)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*Q.z-J.z*Q.y,this._y=J.z*Q.x-J.x*Q.z,this._z=J.x*Q.y-J.y*Q.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(JJ(this.dot(J),-1,1)))}rotateTowards(J,Q){let Z=this.angleTo(J);if(Z===0)return this;let K=Math.min(1,Q/Z);return this.slerp(J,K),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,Q){let{_x:Z,_y:K,_z:W,_w:H}=J,Y=Q._x,$=Q._y,X=Q._z,U=Q._w;return this._x=Z*U+H*Y+K*X-W*$,this._y=K*U+H*$+W*Y-Z*X,this._z=W*U+H*X+Z*$-K*Y,this._w=H*U-Z*Y-K*$-W*X,this._onChangeCallback(),this}slerp(J,Q){let{_x:Z,_y:K,_z:W,_w:H}=J,Y=this.dot(J);if(Y<0)Z=-Z,K=-K,W=-W,H=-H,Y=-Y;let $=1-Q;if(Y<0.9995){let X=Math.acos(Y),U=Math.sin(X);$=Math.sin($*X)/U,Q=Math.sin(Q*X)/U,this._x=this._x*$+Z*Q,this._y=this._y*$+K*Q,this._z=this._z*$+W*Q,this._w=this._w*$+H*Q,this._onChangeCallback()}else this._x=this._x*$+Z*Q,this._y=this._y*$+K*Q,this._z=this._z*$+W*Q,this._w=this._w*$+H*Q,this.normalize();return this}slerpQuaternions(J,Q,Z){return this.copy(J).slerp(Q,Z)}random(){let J=2*Math.PI*Math.random(),Q=2*Math.PI*Math.random(),Z=Math.random(),K=Math.sqrt(1-Z),W=Math.sqrt(Z);return this.set(K*Math.sin(J),K*Math.cos(J),W*Math.sin(Q),W*Math.cos(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,Q=0){return this._x=J[Q],this._y=J[Q+1],this._z=J[Q+2],this._w=J[Q+3],this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._w,J}fromBufferAttribute(J,Q){return this._x=J.getX(Q),this._y=J.getY(Q),this._z=J.getZ(Q),this._w=J.getW(Q),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class h{static{this.prototype.isVector3=!0}constructor(J=0,Q=0,Z=0){this.x=J,this.y=Q,this.z=Z}set(J,Q,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=Q,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;default:throw Error("THREE.Vector3: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("THREE.Vector3: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,Q){return this.x=J.x*Q.x,this.y=J.y*Q.y,this.z=J.z*Q.z,this}applyEuler(J){return this.applyQuaternion(eK.setFromEuler(J))}applyAxisAngle(J,Q){return this.applyQuaternion(eK.setFromAxisAngle(J,Q))}applyMatrix3(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements;return this.x=W[0]*Q+W[3]*Z+W[6]*K,this.y=W[1]*Q+W[4]*Z+W[7]*K,this.z=W[2]*Q+W[5]*Z+W[8]*K,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements,H=1/(W[3]*Q+W[7]*Z+W[11]*K+W[15]);return this.x=(W[0]*Q+W[4]*Z+W[8]*K+W[12])*H,this.y=(W[1]*Q+W[5]*Z+W[9]*K+W[13])*H,this.z=(W[2]*Q+W[6]*Z+W[10]*K+W[14])*H,this}applyQuaternion(J){let Q=this.x,Z=this.y,K=this.z,W=J.x,H=J.y,Y=J.z,$=J.w,X=2*(H*K-Y*Z),U=2*(Y*Q-W*K),N=2*(W*Z-H*Q);return this.x=Q+$*X+H*N-Y*U,this.y=Z+$*U+Y*X-W*N,this.z=K+$*N+W*U-H*X,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let Q=this.x,Z=this.y,K=this.z,W=J.elements;return this.x=W[0]*Q+W[4]*Z+W[8]*K,this.y=W[1]*Q+W[5]*Z+W[9]*K,this.z=W[2]*Q+W[6]*Z+W[10]*K,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(JJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,Q){let{x:Z,y:K,z:W}=J,H=Q.x,Y=Q.y,$=Q.z;return this.x=K*$-W*Y,this.y=W*H-Z*$,this.z=Z*Y-K*H,this}projectOnVector(J){let Q=J.lengthSq();if(Q===0)return this.set(0,0,0);let Z=J.dot(this)/Q;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return yQ.copy(this).projectOnVector(J),this.sub(yQ)}reflect(J){return this.sub(yQ.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let Q=Math.sqrt(this.lengthSq()*J.lengthSq());if(Q===0)return Math.PI/2;let Z=this.dot(J)/Q;return Math.acos(JJ(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let Q=this.x-J.x,Z=this.y-J.y,K=this.z-J.z;return Q*Q+Z*Z+K*K}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,Q,Z){let K=Math.sin(Q)*J;return this.x=K*Math.sin(Z),this.y=Math.cos(Q)*J,this.z=K*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,Q,Z){return this.x=J*Math.sin(Q),this.y=Z,this.z=J*Math.cos(Q),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this}setFromMatrixScale(J){let Q=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),K=this.setFromMatrixColumn(J,2).length();return this.x=Q,this.y=Z,this.z=K,this}setFromMatrixColumn(J,Q){return this.fromArray(J.elements,Q*4)}setFromMatrix3Column(J,Q){return this.fromArray(J.elements,Q*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=Math.random()*Math.PI*2,Q=Math.random()*2-1,Z=Math.sqrt(1-Q*Q);return this.x=Z*Math.cos(J),this.y=Q,this.z=Z*Math.sin(J),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var yQ=new h,eK=new o8;class u0{static{this.prototype.isMatrix3=!0}constructor(J,Q,Z,K,W,H,Y,$,X){if(this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,W,H,Y,$,X)}set(J,Q,Z,K,W,H,Y,$,X){let U=this.elements;return U[0]=J,U[1]=K,U[2]=Y,U[3]=Q,U[4]=W,U[5]=$,U[6]=Z,U[7]=H,U[8]=X,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],this}extractBasis(J,Q,Z){return J.setFromMatrix3Column(this,0),Q.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let Q=J.elements;return this.set(Q[0],Q[4],Q[8],Q[1],Q[5],Q[9],Q[2],Q[6],Q[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,W=this.elements,H=Z[0],Y=Z[3],$=Z[6],X=Z[1],U=Z[4],N=Z[7],E=Z[2],G=Z[5],O=Z[8],R=K[0],B=K[3],F=K[6],q=K[1],I=K[4],z=K[7],_=K[2],P=K[5],A=K[8];return W[0]=H*R+Y*q+$*_,W[3]=H*B+Y*I+$*P,W[6]=H*F+Y*z+$*A,W[1]=X*R+U*q+N*_,W[4]=X*B+U*I+N*P,W[7]=X*F+U*z+N*A,W[2]=E*R+G*q+O*_,W[5]=E*B+G*I+O*P,W[8]=E*F+G*z+O*A,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[3]*=J,Q[6]*=J,Q[1]*=J,Q[4]*=J,Q[7]*=J,Q[2]*=J,Q[5]*=J,Q[8]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],H=J[4],Y=J[5],$=J[6],X=J[7],U=J[8];return Q*H*U-Q*Y*X-Z*W*U+Z*Y*$+K*W*X-K*H*$}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],H=J[4],Y=J[5],$=J[6],X=J[7],U=J[8],N=U*H-Y*X,E=Y*$-U*W,G=X*W-H*$,O=Q*N+Z*E+K*G;if(O===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/O;return J[0]=N*R,J[1]=(K*X-U*Z)*R,J[2]=(Y*Z-K*H)*R,J[3]=E*R,J[4]=(U*Q-K*$)*R,J[5]=(K*W-Y*Q)*R,J[6]=G*R,J[7]=(Z*$-X*Q)*R,J[8]=(H*Q-Z*W)*R,this}transpose(){let J,Q=this.elements;return J=Q[1],Q[1]=Q[3],Q[3]=J,J=Q[2],Q[2]=Q[6],Q[6]=J,J=Q[5],Q[5]=Q[7],Q[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let Q=this.elements;return J[0]=Q[0],J[1]=Q[3],J[2]=Q[6],J[3]=Q[1],J[4]=Q[4],J[5]=Q[7],J[6]=Q[2],J[7]=Q[5],J[8]=Q[8],this}setUvTransform(J,Q,Z,K,W,H,Y){let $=Math.cos(W),X=Math.sin(W);return this.set(Z*$,Z*X,-Z*($*H+X*Y)+H+J,-K*X,K*$,-K*(-X*H+$*Y)+Y+Q,0,0,1),this}scale(J,Q){return n7("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fQ.makeScale(J,Q)),this}rotate(J){return n7("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fQ.makeRotation(-J)),this}translate(J,Q){return n7("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fQ.makeTranslation(J,Q)),this}makeTranslation(J,Q){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,Q,0,0,1);return this}makeRotation(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,Z,Q,0,0,0,1),this}makeScale(J,Q){return this.set(J,0,0,0,Q,0,0,0,1),this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<9;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var fQ=new u0,JW=new u0().set(0.4123908,0.3575843,0.1804808,0.212639,0.7151687,0.0721923,0.0193308,0.1191948,0.9505322),QW=new u0().set(3.2409699,-1.5373832,-0.4986108,-0.9692436,1.8759675,0.0415551,0.0556301,-0.203977,1.0569715);function q$(){let J={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(W,H,Y){if(this.enabled===!1||H===Y||!H||!Y)return W;if(this.spaces[H].transfer==="srgb")W.r=M9(W.r),W.g=M9(W.g),W.b=M9(W.b);if(this.spaces[H].primaries!==this.spaces[Y].primaries)W.applyMatrix3(this.spaces[H].toXYZ),W.applyMatrix3(this.spaces[Y].fromXYZ);if(this.spaces[Y].transfer==="srgb")W.r=B7(W.r),W.g=B7(W.g),W.b=B7(W.b);return W},workingToColorSpace:function(W,H){return this.convert(W,this.workingColorSpace,H)},colorSpaceToWorking:function(W,H){return this.convert(W,H,this.workingColorSpace)},getPrimaries:function(W){return this.spaces[W].primaries},getTransfer:function(W){if(W==="")return"linear";return this.spaces[W].transfer},getToneMappingMode:function(W){return this.spaces[W].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(W,H=this.workingColorSpace){return W.fromArray(this.spaces[H].luminanceCoefficients)},define:function(W){Object.assign(this.spaces,W)},_getMatrix:function(W,H,Y){return W.copy(this.spaces[Y].fromXYZ).multiply(this.spaces[H].toXYZ)},_getDrawingBufferColorSpace:function(W){return this.spaces[W].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(W=this.workingColorSpace){return this.spaces[W].workingColorSpaceConfig.unpackColorSpace}},Q=[0.64,0.33,0.3,0.6,0.15,0.06],Z=[0.2126,0.7152,0.0722],K=[0.3127,0.329];return J.define({["srgb-linear"]:{primaries:Q,whitePoint:K,transfer:"linear",toXYZ:JW,fromXYZ:QW,luminanceCoefficients:Z,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},["srgb"]:{primaries:Q,whitePoint:K,transfer:"srgb",toXYZ:JW,fromXYZ:QW,luminanceCoefficients:Z,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),J}var WJ=q$();function M9(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function B7(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var Y7;class KK{static getDataURL(J,Q="image/png"){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let Z;if(J instanceof HTMLCanvasElement)Z=J;else{if(Y7===void 0)Y7=I7("canvas");Y7.width=J.width,Y7.height=J.height;let K=Y7.getContext("2d");if(J instanceof ImageData)K.putImageData(J,0,0);else K.drawImage(J,0,0,J.width,J.height);Z=Y7}return Z.toDataURL(Q)}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let Q=I7("canvas");Q.width=J.width,Q.height=J.height;let Z=Q.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let K=Z.getImageData(0,0,J.width,J.height),W=K.data;for(let H=0;H<W.length;H++)W[H]=M9(W[H]/255)*255;return Z.putImageData(K,0,0),Q}else if(J.data){let Q=J.data.slice(0);for(let Z=0;Z<Q.length;Z++)if(Q instanceof Uint8Array||Q instanceof Uint8ClampedArray)Q[Z]=Math.floor(M9(Q[Z]/255)*255);else Q[Z]=M9(Q[Z]);return{data:Q,width:J.width,height:J.height}}else return m0("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var F$=0;class t7{constructor(J=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:F$++}),this.uuid=i9(),this.data=J,this.dataReady=!0,this.version=0}getSize(J){let Q=this.data;if(typeof HTMLVideoElement<"u"&&Q instanceof HTMLVideoElement)J.set(Q.videoWidth,Q.videoHeight,0);else if(typeof VideoFrame<"u"&&Q instanceof VideoFrame)J.set(Q.displayWidth,Q.displayHeight,0);else if(Q!==null)J.set(Q.width||0,Q.height||0,Q.depth||0);else J.set(0,0,0);return J}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},K=this.data;if(K!==null){let W;if(Array.isArray(K)){W=[];for(let H=0,Y=K.length;H<Y;H++)if(K[H].isDataTexture)W.push(bQ(K[H].image));else W.push(bQ(K[H]))}else W=bQ(K);Z.url=W}if(!Q)J.images[this.uuid]=Z;return Z}}function bQ(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return KK.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return m0("Texture: Unable to serialize Texture."),{}}var O$=0,hQ=new h;class pJ extends V9{constructor(J=pJ.DEFAULT_IMAGE,Q=pJ.DEFAULT_MAPPING,Z=1001,K=1001,W=1006,H=1008,Y=1023,$=1009,X=pJ.DEFAULT_ANISOTROPY,U=""){super();this.isTexture=!0,Object.defineProperty(this,"id",{value:O$++}),this.uuid=i9(),this.name="",this.source=new t7(J),this.mipmaps=[],this.mapping=Q,this.channel=0,this.wrapS=Z,this.wrapT=K,this.magFilter=W,this.minFilter=H,this.anisotropy=X,this.format=Y,this.internalFormat=null,this.type=$,this.offset=new l0(0,0),this.repeat=new l0(1,1),this.center=new l0(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new u0,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=U,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=J&&J.depth&&J.depth>1?!0:!1,this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hQ).x}get height(){return this.source.getSize(hQ).y}get depth(){return this.source.getSize(hQ).z}get image(){return this.source.data}set image(J){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.normalized=J.normalized,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.mipmapsAutoUpdate=J.mipmapsAutoUpdate,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.renderTarget=J.renderTarget,this.isRenderTargetTexture=J.isRenderTargetTexture,this.isPMREMTexture=J.isPMREMTexture,this.isArrayTexture=J.isArrayTexture,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}setValues(J){for(let Q in J){let Z=J[Q];if(Z===void 0){m0(`Texture.setValues(): parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){m0(`Texture.setValues(): property '${Q}' does not exist.`);continue}if(K&&Z&&(K.isVector2&&Z.isVector2))K.copy(Z);else if(K&&Z&&(K.isVector3&&Z.isVector3))K.copy(Z);else if(K&&Z&&(K.isMatrix3&&Z.isMatrix3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(!Q&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!Q)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}set needsPMREMUpdate(J){if(J===!0)this.pmremVersion++}}pJ.DEFAULT_IMAGE=null;pJ.DEFAULT_MAPPING=300;pJ.DEFAULT_ANISOTROPY=1;class RJ{static{this.prototype.isVector4=!0}constructor(J=0,Q=0,Z=0,K=1){this.x=J,this.y=Q,this.z=Z,this.w=K}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,Q,Z,K){return this.x=J,this.y=Q,this.z=Z,this.w=K,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,Q){switch(J){case 0:this.x=Q;break;case 1:this.y=Q;break;case 2:this.z=Q;break;case 3:this.w=Q;break;default:throw Error("THREE.Vector4: index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("THREE.Vector4: index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,Q){return this.x=J.x+Q.x,this.y=J.y+Q.y,this.z=J.z+Q.z,this.w=J.w+Q.w,this}addScaledVector(J,Q){return this.x+=J.x*Q,this.y+=J.y*Q,this.z+=J.z*Q,this.w+=J.w*Q,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,Q){return this.x=J.x-Q.x,this.y=J.y-Q.y,this.z=J.z-Q.z,this.w=J.w-Q.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let Q=this.x,Z=this.y,K=this.z,W=this.w,H=J.elements;return this.x=H[0]*Q+H[4]*Z+H[8]*K+H[12]*W,this.y=H[1]*Q+H[5]*Z+H[9]*K+H[13]*W,this.z=H[2]*Q+H[6]*Z+H[10]*K+H[14]*W,this.w=H[3]*Q+H[7]*Z+H[11]*K+H[15]*W,this}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this.w/=J.w,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let Q=Math.sqrt(1-J.w*J.w);if(Q<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/Q,this.y=J.y/Q,this.z=J.z/Q;return this}setAxisAngleFromRotationMatrix(J){let Q,Z,K,W,H=0.01,Y=0.1,$=J.elements,X=$[0],U=$[4],N=$[8],E=$[1],G=$[5],O=$[9],R=$[2],B=$[6],F=$[10];if(Math.abs(U-E)<0.01&&Math.abs(N-R)<0.01&&Math.abs(O-B)<0.01){if(Math.abs(U+E)<0.1&&Math.abs(N+R)<0.1&&Math.abs(O+B)<0.1&&Math.abs(X+G+F-3)<0.1)return this.set(1,0,0,0),this;Q=Math.PI;let I=(X+1)/2,z=(G+1)/2,_=(F+1)/2,P=(U+E)/4,A=(N+R)/4,D=(O+B)/4;if(I>z&&I>_)if(I<0.01)Z=0,K=0.707106781,W=0.707106781;else Z=Math.sqrt(I),K=P/Z,W=A/Z;else if(z>_)if(z<0.01)Z=0.707106781,K=0,W=0.707106781;else K=Math.sqrt(z),Z=P/K,W=D/K;else if(_<0.01)Z=0.707106781,K=0.707106781,W=0;else W=Math.sqrt(_),Z=A/W,K=D/W;return this.set(Z,K,W,Q),this}let q=Math.sqrt((B-O)*(B-O)+(N-R)*(N-R)+(E-U)*(E-U));if(Math.abs(q)<0.001)q=1;return this.x=(B-O)/q,this.y=(N-R)/q,this.z=(E-U)/q,this.w=Math.acos((X+G+F-1)/2),this}setFromMatrixPosition(J){let Q=J.elements;return this.x=Q[12],this.y=Q[13],this.z=Q[14],this.w=Q[15],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,Q){return this.x=JJ(this.x,J.x,Q.x),this.y=JJ(this.y,J.y,Q.y),this.z=JJ(this.z,J.z,Q.z),this.w=JJ(this.w,J.w,Q.w),this}clampScalar(J,Q){return this.x=JJ(this.x,J,Q),this.y=JJ(this.y,J,Q),this.z=JJ(this.z,J,Q),this.w=JJ(this.w,J,Q),this}clampLength(J,Q){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(JJ(Z,J,Q))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,Q){return this.x+=(J.x-this.x)*Q,this.y+=(J.y-this.y)*Q,this.z+=(J.z-this.z)*Q,this.w+=(J.w-this.w)*Q,this}lerpVectors(J,Q,Z){return this.x=J.x+(Q.x-J.x)*Z,this.y=J.y+(Q.y-J.y)*Z,this.z=J.z+(Q.z-J.z)*Z,this.w=J.w+(Q.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,Q=0){return this.x=J[Q],this.y=J[Q+1],this.z=J[Q+2],this.w=J[Q+3],this}toArray(J=[],Q=0){return J[Q]=this.x,J[Q+1]=this.y,J[Q+2]=this.z,J[Q+3]=this.w,J}fromBufferAttribute(J,Q){return this.x=J.getX(Q),this.y=J.getY(Q),this.z=J.getZ(Q),this.w=J.getW(Q),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class WK extends V9{constructor(J=1,Q=1,Z={}){super();Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},Z),this.isRenderTarget=!0,this.width=J,this.height=Q,this.depth=Z.depth,this.scissor=new RJ(0,0,J,Q),this.scissorTest=!1,this.viewport=new RJ(0,0,J,Q),this.textures=[];let K=Z.count;for(let W=0;W<K;W++)this.textures[W]=new pJ({width:J,height:Q,depth:Z.depth}),this.textures[W].isRenderTargetTexture=!0,this.textures[W].renderTarget=this;this._setTextureOptions(Z),this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.resolveColorBuffer=Z.resolveColorBuffer,this.resolveDepthBuffer=Z.resolveDepthBuffer,this.resolveStencilBuffer=Z.resolveStencilBuffer,this.storeMultisampledColorBuffer=Z.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=Z.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=Z.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=Z.depthTexture,this.samples=Z.samples,this.multiview=Z.multiview,this.useArrayDepthTexture=Z.useArrayDepthTexture}_setTextureOptions(J={}){let Q={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};if(J.mapping!==void 0)Q.mapping=J.mapping;if(J.wrapS!==void 0)Q.wrapS=J.wrapS;if(J.wrapT!==void 0)Q.wrapT=J.wrapT;if(J.wrapR!==void 0)Q.wrapR=J.wrapR;if(J.magFilter!==void 0)Q.magFilter=J.magFilter;if(J.minFilter!==void 0)Q.minFilter=J.minFilter;if(J.format!==void 0)Q.format=J.format;if(J.type!==void 0)Q.type=J.type;if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.colorSpace!==void 0)Q.colorSpace=J.colorSpace;if(J.flipY!==void 0)Q.flipY=J.flipY;if(J.generateMipmaps!==void 0)Q.generateMipmaps=J.generateMipmaps;if(J.mipmapsAutoUpdate!==void 0)Q.mipmapsAutoUpdate=J.mipmapsAutoUpdate;if(J.internalFormat!==void 0)Q.internalFormat=J.internalFormat;for(let Z=0;Z<this.textures.length;Z++)this.textures[Z].setValues(Q)}get texture(){return this.textures[0]}set texture(J){this.textures[0]=J}set depthTexture(J){if(this._depthTexture!==null&&this._depthTexture.renderTarget===this)this._depthTexture.renderTarget=null;if(J!==null&&J.renderTarget===null)J.renderTarget=this;this._depthTexture=J}get depthTexture(){return this._depthTexture}setSize(J,Q,Z=1){if(this.width!==J||this.height!==Q||this.depth!==Z){this.width=J,this.height=Q,this.depth=Z;for(let K=0,W=this.textures.length;K<W;K++)if(this.textures[K].image.width=J,this.textures[K].image.height=Q,this.textures[K].image.depth=Z,this.textures[K].isData3DTexture!==!0)this.textures[K].isArrayTexture=this.textures[K].image.depth>1;this.dispose()}this.viewport.set(0,0,J,Q),this.scissor.set(0,0,J,Q)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.textures.length=0;for(let Q=0,Z=J.textures.length;Q<Z;Q++){this.textures[Q]=J.textures[Q].clone(),this.textures[Q].isRenderTargetTexture=!0,this.textures[Q].renderTarget=this;let K=Object.assign({},J.textures[Q].image);this.textures[Q].source=new t7(K)}if(this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,this.resolveColorBuffer=J.resolveColorBuffer,this.resolveDepthBuffer=J.resolveDepthBuffer,this.resolveStencilBuffer=J.resolveStencilBuffer,this.storeMultisampledColorBuffer=J.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=J.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=J.storeMultisampledStencilBuffer,J.depthTexture!==null)if(J.depthTexture.renderTarget===J){let Q=J.depthTexture.clone();Q.renderTarget=null,this.depthTexture=Q}else this.depthTexture=J.depthTexture;else this.depthTexture=null;return this.samples=J.samples,this.multiview=J.multiview,this.useArrayDepthTexture=J.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class PJ extends WK{constructor(J=1,Q=1,Z={}){super(J,Q,Z);this.isWebGLRenderTarget=!0}}class ZQ extends pJ{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}addLayerUpdate(J){this.layerUpdates.add(J)}clearLayerUpdates(){this.layerUpdates.clear()}}class HK extends pJ{constructor(J=null,Q=1,Z=1,K=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:Q,height:Z,depth:K},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(J){return super.copy(J),this.wrapR=J.wrapR,this}}class t0{static{this.prototype.isMatrix4=!0}constructor(J,Q,Z,K,W,H,Y,$,X,U,N,E,G,O,R,B){if(this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,Q,Z,K,W,H,Y,$,X,U,N,E,G,O,R,B)}set(J,Q,Z,K,W,H,Y,$,X,U,N,E,G,O,R,B){let F=this.elements;return F[0]=J,F[4]=Q,F[8]=Z,F[12]=K,F[1]=W,F[5]=H,F[9]=Y,F[13]=$,F[2]=X,F[6]=U,F[10]=N,F[14]=E,F[3]=G,F[7]=O,F[11]=R,F[15]=B,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new t0().fromArray(this.elements)}copy(J){let Q=this.elements,Z=J.elements;return Q[0]=Z[0],Q[1]=Z[1],Q[2]=Z[2],Q[3]=Z[3],Q[4]=Z[4],Q[5]=Z[5],Q[6]=Z[6],Q[7]=Z[7],Q[8]=Z[8],Q[9]=Z[9],Q[10]=Z[10],Q[11]=Z[11],Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],Q[15]=Z[15],this}copyPosition(J){let Q=this.elements,Z=J.elements;return Q[12]=Z[12],Q[13]=Z[13],Q[14]=Z[14],this}setFromMatrix3(J){let Q=J.elements;return this.set(Q[0],Q[3],Q[6],0,Q[1],Q[4],Q[7],0,Q[2],Q[5],Q[8],0,0,0,0,1),this}extractBasis(J,Q,Z){if(this.determinantAffine()===0)return J.set(1,0,0),Q.set(0,1,0),Z.set(0,0,1),this;return J.setFromMatrixColumn(this,0),Q.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,Q,Z){return this.set(J.x,Q.x,Z.x,0,J.y,Q.y,Z.y,0,J.z,Q.z,Z.z,0,0,0,0,1),this}extractRotation(J){if(J.determinantAffine()===0)return this.identity();let Q=this.elements,Z=J.elements,K=1/$7.setFromMatrixColumn(J,0).length(),W=1/$7.setFromMatrixColumn(J,1).length(),H=1/$7.setFromMatrixColumn(J,2).length();return Q[0]=Z[0]*K,Q[1]=Z[1]*K,Q[2]=Z[2]*K,Q[3]=0,Q[4]=Z[4]*W,Q[5]=Z[5]*W,Q[6]=Z[6]*W,Q[7]=0,Q[8]=Z[8]*H,Q[9]=Z[9]*H,Q[10]=Z[10]*H,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromEuler(J){let Q=this.elements,Z=J.x,K=J.y,W=J.z,H=Math.cos(Z),Y=Math.sin(Z),$=Math.cos(K),X=Math.sin(K),U=Math.cos(W),N=Math.sin(W);if(J.order==="XYZ"){let E=H*U,G=H*N,O=Y*U,R=Y*N;Q[0]=$*U,Q[4]=-$*N,Q[8]=X,Q[1]=G+O*X,Q[5]=E-R*X,Q[9]=-Y*$,Q[2]=R-E*X,Q[6]=O+G*X,Q[10]=H*$}else if(J.order==="YXZ"){let E=$*U,G=$*N,O=X*U,R=X*N;Q[0]=E+R*Y,Q[4]=O*Y-G,Q[8]=H*X,Q[1]=H*N,Q[5]=H*U,Q[9]=-Y,Q[2]=G*Y-O,Q[6]=R+E*Y,Q[10]=H*$}else if(J.order==="ZXY"){let E=$*U,G=$*N,O=X*U,R=X*N;Q[0]=E-R*Y,Q[4]=-H*N,Q[8]=O+G*Y,Q[1]=G+O*Y,Q[5]=H*U,Q[9]=R-E*Y,Q[2]=-H*X,Q[6]=Y,Q[10]=H*$}else if(J.order==="ZYX"){let E=H*U,G=H*N,O=Y*U,R=Y*N;Q[0]=$*U,Q[4]=O*X-G,Q[8]=E*X+R,Q[1]=$*N,Q[5]=R*X+E,Q[9]=G*X-O,Q[2]=-X,Q[6]=Y*$,Q[10]=H*$}else if(J.order==="YZX"){let E=H*$,G=H*X,O=Y*$,R=Y*X;Q[0]=$*U,Q[4]=R-E*N,Q[8]=O*N+G,Q[1]=N,Q[5]=H*U,Q[9]=-Y*U,Q[2]=-X*U,Q[6]=G*N+O,Q[10]=E-R*N}else if(J.order==="XZY"){let E=H*$,G=H*X,O=Y*$,R=Y*X;Q[0]=$*U,Q[4]=-N,Q[8]=X*U,Q[1]=E*N+R,Q[5]=H*U,Q[9]=G*N-O,Q[2]=O*N-G,Q[6]=Y*U,Q[10]=R*N+E}return Q[3]=0,Q[7]=0,Q[11]=0,Q[12]=0,Q[13]=0,Q[14]=0,Q[15]=1,this}makeRotationFromQuaternion(J){return this.compose(D$,J,R$)}lookAt(J,Q,Z){let K=this.elements;if(z8.subVectors(J,Q),z8.lengthSq()===0)z8.z=1;if(z8.normalize(),P9.crossVectors(Z,z8),P9.lengthSq()===0){if(Math.abs(Z.z)===1)z8.x+=0.0001;else z8.z+=0.0001;z8.normalize(),P9.crossVectors(Z,z8)}return P9.normalize(),R6.crossVectors(z8,P9),K[0]=P9.x,K[4]=R6.x,K[8]=z8.x,K[1]=P9.y,K[5]=R6.y,K[9]=z8.y,K[2]=P9.z,K[6]=R6.z,K[10]=z8.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,Q){let Z=J.elements,K=Q.elements,W=this.elements,H=Z[0],Y=Z[4],$=Z[8],X=Z[12],U=Z[1],N=Z[5],E=Z[9],G=Z[13],O=Z[2],R=Z[6],B=Z[10],F=Z[14],q=Z[3],I=Z[7],z=Z[11],_=Z[15],P=K[0],A=K[4],D=K[8],M=K[12],w=K[1],f=K[5],C=K[9],y=K[13],l=K[2],T=K[6],c=K[10],r=K[14],p=K[3],X0=K[7],n=K[11],Z0=K[15];return W[0]=H*P+Y*w+$*l+X*p,W[4]=H*A+Y*f+$*T+X*X0,W[8]=H*D+Y*C+$*c+X*n,W[12]=H*M+Y*y+$*r+X*Z0,W[1]=U*P+N*w+E*l+G*p,W[5]=U*A+N*f+E*T+G*X0,W[9]=U*D+N*C+E*c+G*n,W[13]=U*M+N*y+E*r+G*Z0,W[2]=O*P+R*w+B*l+F*p,W[6]=O*A+R*f+B*T+F*X0,W[10]=O*D+R*C+B*c+F*n,W[14]=O*M+R*y+B*r+F*Z0,W[3]=q*P+I*w+z*l+_*p,W[7]=q*A+I*f+z*T+_*X0,W[11]=q*D+I*C+z*c+_*n,W[15]=q*M+I*y+z*r+_*Z0,this}multiplyScalar(J){let Q=this.elements;return Q[0]*=J,Q[4]*=J,Q[8]*=J,Q[12]*=J,Q[1]*=J,Q[5]*=J,Q[9]*=J,Q[13]*=J,Q[2]*=J,Q[6]*=J,Q[10]*=J,Q[14]*=J,Q[3]*=J,Q[7]*=J,Q[11]*=J,Q[15]*=J,this}determinant(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],W=J[12],H=J[1],Y=J[5],$=J[9],X=J[13],U=J[2],N=J[6],E=J[10],G=J[14],O=J[3],R=J[7],B=J[11],F=J[15],q=$*G-X*E,I=Y*G-X*N,z=Y*E-$*N,_=H*G-X*U,P=H*E-$*U,A=H*N-Y*U;return Q*(R*q-B*I+F*z)-Z*(O*q-B*_+F*P)+K*(O*I-R*_+F*A)-W*(O*z-R*P+B*A)}determinantAffine(){let J=this.elements,Q=J[0],Z=J[4],K=J[8],W=J[1],H=J[5],Y=J[9],$=J[2],X=J[6],U=J[10];return Q*(H*U-Y*X)-Z*(W*U-Y*$)+K*(W*X-H*$)}transpose(){let J=this.elements,Q;return Q=J[1],J[1]=J[4],J[4]=Q,Q=J[2],J[2]=J[8],J[8]=Q,Q=J[6],J[6]=J[9],J[9]=Q,Q=J[3],J[3]=J[12],J[12]=Q,Q=J[7],J[7]=J[13],J[13]=Q,Q=J[11],J[11]=J[14],J[14]=Q,this}setPosition(J,Q,Z){let K=this.elements;if(J.isVector3)K[12]=J.x,K[13]=J.y,K[14]=J.z;else K[12]=J,K[13]=Q,K[14]=Z;return this}invert(){let J=this.elements,Q=J[0],Z=J[1],K=J[2],W=J[3],H=J[4],Y=J[5],$=J[6],X=J[7],U=J[8],N=J[9],E=J[10],G=J[11],O=J[12],R=J[13],B=J[14],F=J[15],q=Q*Y-Z*H,I=Q*$-K*H,z=Q*X-W*H,_=Z*$-K*Y,P=Z*X-W*Y,A=K*X-W*$,D=U*R-N*O,M=U*B-E*O,w=U*F-G*O,f=N*B-E*R,C=N*F-G*R,y=E*F-G*B,l=q*y-I*C+z*f+_*w-P*M+A*D;if(l===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/l;return J[0]=(Y*y-$*C+X*f)*T,J[1]=(K*C-Z*y-W*f)*T,J[2]=(R*A-B*P+F*_)*T,J[3]=(E*P-N*A-G*_)*T,J[4]=($*w-H*y-X*M)*T,J[5]=(Q*y-K*w+W*M)*T,J[6]=(B*z-O*A-F*I)*T,J[7]=(U*A-E*z+G*I)*T,J[8]=(H*C-Y*w+X*D)*T,J[9]=(Z*w-Q*C-W*D)*T,J[10]=(O*P-R*z+F*q)*T,J[11]=(N*z-U*P-G*q)*T,J[12]=(Y*M-H*f-$*D)*T,J[13]=(Q*f-Z*M+K*D)*T,J[14]=(R*I-O*_-B*q)*T,J[15]=(U*_-N*I+E*q)*T,this}scale(J){let Q=this.elements,Z=J.x,K=J.y,W=J.z;return Q[0]*=Z,Q[4]*=K,Q[8]*=W,Q[1]*=Z,Q[5]*=K,Q[9]*=W,Q[2]*=Z,Q[6]*=K,Q[10]*=W,Q[3]*=Z,Q[7]*=K,Q[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,Q=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],K=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max(Q,Z,K))}makeTranslation(J,Q,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,Q,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,Q,-Z,0,0,Z,Q,0,0,0,0,1),this}makeRotationY(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,0,Z,0,0,1,0,0,-Z,0,Q,0,0,0,0,1),this}makeRotationZ(J){let Q=Math.cos(J),Z=Math.sin(J);return this.set(Q,-Z,0,0,Z,Q,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,Q){let Z=Math.cos(Q),K=Math.sin(Q),W=1-Z,H=J.x,Y=J.y,$=J.z,X=W*H,U=W*Y;return this.set(X*H+Z,X*Y-K*$,X*$+K*Y,0,X*Y+K*$,U*Y+Z,U*$-K*H,0,X*$-K*Y,U*$+K*H,W*$*$+Z,0,0,0,0,1),this}makeScale(J,Q,Z){return this.set(J,0,0,0,0,Q,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,Q,Z,K,W,H){return this.set(1,Z,W,0,J,1,H,0,Q,K,1,0,0,0,0,1),this}compose(J,Q,Z){let K=this.elements,W=Q._x,H=Q._y,Y=Q._z,$=Q._w,X=W+W,U=H+H,N=Y+Y,E=W*X,G=W*U,O=W*N,R=H*U,B=H*N,F=Y*N,q=$*X,I=$*U,z=$*N,_=Z.x,P=Z.y,A=Z.z;return K[0]=(1-(R+F))*_,K[1]=(G+z)*_,K[2]=(O-I)*_,K[3]=0,K[4]=(G-z)*P,K[5]=(1-(E+F))*P,K[6]=(B+q)*P,K[7]=0,K[8]=(O+I)*A,K[9]=(B-q)*A,K[10]=(1-(E+R))*A,K[11]=0,K[12]=J.x,K[13]=J.y,K[14]=J.z,K[15]=1,this}decompose(J,Q,Z){let K=this.elements;J.x=K[12],J.y=K[13],J.z=K[14];let W=this.determinantAffine();if(W===0)return Z.set(1,1,1),Q.identity(),this;let H=$7.set(K[0],K[1],K[2]).length(),Y=$7.set(K[4],K[5],K[6]).length(),$=$7.set(K[8],K[9],K[10]).length();if(W<0)H=-H;u8.copy(this);let X=1/H,U=1/Y,N=1/$;return u8.elements[0]*=X,u8.elements[1]*=X,u8.elements[2]*=X,u8.elements[4]*=U,u8.elements[5]*=U,u8.elements[6]*=U,u8.elements[8]*=N,u8.elements[9]*=N,u8.elements[10]*=N,Q.setFromRotationMatrix(u8),Z.x=H,Z.y=Y,Z.z=$,this}makePerspective(J,Q,Z,K,W,H,Y=2000,$=!1){let X=this.elements,U=2*W/(Q-J),N=2*W/(Z-K),E=(Q+J)/(Q-J),G=(Z+K)/(Z-K),O,R;if($)O=W/(H-W),R=H*W/(H-W);else if(Y===2000)O=-(H+W)/(H-W),R=-2*H*W/(H-W);else if(Y===2001)O=-H/(H-W),R=-H*W/(H-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=E,X[12]=0,X[1]=0,X[5]=N,X[9]=G,X[13]=0,X[2]=0,X[6]=0,X[10]=O,X[14]=R,X[3]=0,X[7]=0,X[11]=-1,X[15]=0,this}makeOrthographic(J,Q,Z,K,W,H,Y=2000,$=!1){let X=this.elements,U=2/(Q-J),N=2/(Z-K),E=-(Q+J)/(Q-J),G=-(Z+K)/(Z-K),O,R;if($)O=1/(H-W),R=H/(H-W);else if(Y===2000)O=-2/(H-W),R=-(H+W)/(H-W);else if(Y===2001)O=-1/(H-W),R=-W/(H-W);else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return X[0]=U,X[4]=0,X[8]=0,X[12]=E,X[1]=0,X[5]=N,X[9]=0,X[13]=G,X[2]=0,X[6]=0,X[10]=O,X[14]=R,X[3]=0,X[7]=0,X[11]=0,X[15]=1,this}equals(J){let Q=this.elements,Z=J.elements;for(let K=0;K<16;K++)if(Q[K]!==Z[K])return!1;return!0}fromArray(J,Q=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+Q];return this}toArray(J=[],Q=0){let Z=this.elements;return J[Q]=Z[0],J[Q+1]=Z[1],J[Q+2]=Z[2],J[Q+3]=Z[3],J[Q+4]=Z[4],J[Q+5]=Z[5],J[Q+6]=Z[6],J[Q+7]=Z[7],J[Q+8]=Z[8],J[Q+9]=Z[9],J[Q+10]=Z[10],J[Q+11]=Z[11],J[Q+12]=Z[12],J[Q+13]=Z[13],J[Q+14]=Z[14],J[Q+15]=Z[15],J}}var $7=new h,u8=new t0,D$=new h(0,0,0),R$=new h(1,1,1),P9=new h,R6=new h,z8=new h,ZW=new t0,KW=new o8;class D8{constructor(J=0,Q=0,Z=0,K=D8.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=Q,this._z=Z,this._order=K}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,Q,Z,K=this._order){return this._x=J,this._y=Q,this._z=Z,this._order=K,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,Q=this._order,Z=!0){let K=J.elements,W=K[0],H=K[4],Y=K[8],$=K[1],X=K[5],U=K[9],N=K[2],E=K[6],G=K[10];switch(Q){case"XYZ":if(this._y=Math.asin(JJ(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-U,G),this._z=Math.atan2(-H,W);else this._x=Math.atan2(E,X),this._z=0;break;case"YXZ":if(this._x=Math.asin(-JJ(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(Y,G),this._z=Math.atan2($,X);else this._y=Math.atan2(-N,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(JJ(E,-1,1)),Math.abs(E)<0.9999999)this._y=Math.atan2(-N,G),this._z=Math.atan2(-H,X);else this._y=0,this._z=Math.atan2($,W);break;case"ZYX":if(this._y=Math.asin(-JJ(N,-1,1)),Math.abs(N)<0.9999999)this._x=Math.atan2(E,G),this._z=Math.atan2($,W);else this._x=0,this._z=Math.atan2(-H,X);break;case"YZX":if(this._z=Math.asin(JJ($,-1,1)),Math.abs($)<0.9999999)this._x=Math.atan2(-U,X),this._y=Math.atan2(-N,W);else this._x=0,this._y=Math.atan2(Y,G);break;case"XZY":if(this._z=Math.asin(-JJ(H,-1,1)),Math.abs(H)<0.9999999)this._x=Math.atan2(E,X),this._y=Math.atan2(Y,W);else this._x=Math.atan2(-U,G),this._y=0;break;default:m0("Euler: .setFromRotationMatrix() encountered an unknown order: "+Q)}if(this._order=Q,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,Q,Z){return ZW.makeRotationFromQuaternion(J),this.setFromRotationMatrix(ZW,Q,Z)}setFromVector3(J,Q=this._order){return this.set(J.x,J.y,J.z,Q)}reorder(J){return KW.setFromEuler(this),this.setFromQuaternion(KW,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],Q=0){return J[Q]=this._x,J[Q+1]=this._y,J[Q+2]=this._z,J[Q+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}D8.DEFAULT_ORDER="XYZ";class e7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var M$=0,WW=new h,X7=new o8,E9=new t0,M6=new h,p7=new h,L$=new h,V$=new o8,HW=new h(1,0,0),YW=new h(0,1,0),$W=new h(0,0,1),XW={type:"added"},B$={type:"removed"},U7={type:"childadded",child:null},xQ={type:"childremoved",child:null};class O8 extends V9{constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:M$++}),this.uuid=i9(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=O8.DEFAULT_UP.clone();let J=new h,Q=new D8,Z=new o8,K=new h(1,1,1);function W(){Z.setFromEuler(Q,!1)}function H(){Q.setFromQuaternion(Z,void 0,!1)}Q._onChange(W),Z._onChange(H),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:Q},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:K},modelViewMatrix:{value:new t0},normalMatrix:{value:new u0}}),this.matrix=new t0,this.matrixWorld=new t0,this.matrixAutoUpdate=O8.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=O8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new e7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null)this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,Q){this.quaternion.setFromAxisAngle(J,Q)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,Q){return X7.setFromAxisAngle(J,Q),this.quaternion.multiply(X7),this}rotateOnWorldAxis(J,Q){return X7.setFromAxisAngle(J,Q),this.quaternion.premultiply(X7),this}rotateX(J){return this.rotateOnAxis(HW,J)}rotateY(J){return this.rotateOnAxis(YW,J)}rotateZ(J){return this.rotateOnAxis($W,J)}translateOnAxis(J,Q){return WW.copy(J).applyQuaternion(this.quaternion),this.position.add(WW.multiplyScalar(Q)),this}translateX(J){return this.translateOnAxis(HW,J)}translateY(J){return this.translateOnAxis(YW,J)}translateZ(J){return this.translateOnAxis($W,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(E9.copy(this.matrixWorld).invert())}lookAt(J,Q,Z){if(J.isVector3)M6.copy(J);else M6.set(J,Q,Z);let K=this.parent;if(this.updateWorldMatrix(!0,!1),p7.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)E9.lookAt(p7,M6,this.up);else E9.lookAt(M6,p7,this.up);if(this.quaternion.setFromRotationMatrix(E9),K)E9.extractRotation(K.matrixWorld),X7.setFromRotationMatrix(E9),this.quaternion.premultiply(X7.invert())}add(J){if(arguments.length>1){for(let Q=0;Q<arguments.length;Q++)this.add(arguments[Q]);return this}if(J===this)return d0("Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D)J.removeFromParent(),J.parent=this,this.children.push(J),J.dispatchEvent(XW),U7.child=J,this.dispatchEvent(U7),U7.child=null;else d0("Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let Q=this.children.indexOf(J);if(Q!==-1)J.parent=null,this.children.splice(Q,1),J.dispatchEvent(B$),xQ.child=J,this.dispatchEvent(xQ),xQ.child=null;return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),E9.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),E9.multiply(J.parent.matrixWorld);return J.applyMatrix4(E9),J.removeFromParent(),J.parent=this,this.children.push(J),J.updateWorldMatrix(!1,!0),J.dispatchEvent(XW),U7.child=J,this.dispatchEvent(U7),U7.child=null,this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,Q){if(this[J]===Q)return this;for(let Z=0,K=this.children.length;Z<K;Z++){let H=this.children[Z].getObjectByProperty(J,Q);if(H!==void 0)return H}return}getObjectsByProperty(J,Q,Z=[]){if(this[J]===Q)Z.push(this);let K=this.children;for(let W=0,H=K.length;W<H;W++)K[W].getObjectsByProperty(J,Q,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p7,J,L$),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(p7,V$,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let Q=this.matrixWorld.elements;return J.set(Q[8],Q[9],Q[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(J){J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].traverseVisible(J)}traverseAncestors(J){let Q=this.parent;if(Q!==null)J(Q),Q.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let J=this.pivot;if(J!==null){let{x:Q,y:Z,z:K}=J,W=this.matrix.elements;W[12]+=Q-W[0]*Q-W[4]*Z-W[8]*K,W[13]+=Z-W[1]*Q-W[5]*Z-W[9]*K,W[14]+=K-W[2]*Q-W[6]*Z-W[10]*K}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let Q=this.children;for(let Z=0,K=Q.length;Z<K;Z++)Q[Z].updateMatrixWorld(J)}updateWorldMatrix(J,Q,Z=!1){let K=this.parent;if(J===!0&&K!==null)K.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||Z){if(this.matrixWorldAutoUpdate===!0)if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,Z=!0}if(Q===!0){let W=this.children;for(let H=0,Y=W.length;H<Y;H++)W[H].updateWorldMatrix(!1,!0,Z)}}toJSON(J){let Q=J===void 0||typeof J==="string",Z={};if(Q)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"};let K={};if(K.uuid=this.uuid,K.type=this.type,K.name=this.name,K.castShadow=this.castShadow,K.receiveShadow=this.receiveShadow,K.visible=this.visible,K.frustumCulled=this.frustumCulled,K.renderOrder=this.renderOrder,K.static=this.static,K.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0)K.userData=this.userData;if(K.layers=this.layers.mask,K.matrix=this.matrix.toArray(),K.up=this.up.toArray(),this.pivot!==null)K.pivot=this.pivot.toArray();if(this.morphTargetDictionary!==void 0)K.morphTargetDictionary=Object.assign({},this.morphTargetDictionary);if(this.morphTargetInfluences!==void 0)K.morphTargetInfluences=this.morphTargetInfluences.slice();if(this.isInstancedMesh){if(K.type="InstancedMesh",K.count=this.count,K.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)K.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(K.type="BatchedMesh",K.perObjectFrustumCulled=this.perObjectFrustumCulled,K.sortObjects=this.sortObjects,K.drawRanges=this._drawRanges,K.reservedRanges=this._reservedRanges,K.geometryInfo=this._geometryInfo.map((Y)=>({...Y,boundingBox:Y.boundingBox?Y.boundingBox.toJSON():void 0,boundingSphere:Y.boundingSphere?Y.boundingSphere.toJSON():void 0})),K.instanceInfo=this._instanceInfo.map((Y)=>({...Y})),K.availableInstanceIds=this._availableInstanceIds.slice(),K.availableGeometryIds=this._availableGeometryIds.slice(),K.nextIndexStart=this._nextIndexStart,K.nextVertexStart=this._nextVertexStart,K.geometryCount=this._geometryCount,K.maxInstanceCount=this._maxInstanceCount,K.maxVertexCount=this._maxVertexCount,K.maxIndexCount=this._maxIndexCount,K.geometryInitialized=this._geometryInitialized,K.matricesTexture=this._matricesTexture.toJSON(J),K.indirectTexture=this._indirectTexture.toJSON(J),this._colorsTexture!==null)K.colorsTexture=this._colorsTexture.toJSON(J);if(this.boundingSphere!==null)K.boundingSphere=this.boundingSphere.toJSON();if(this.boundingBox!==null)K.boundingBox=this.boundingBox.toJSON()}function W(Y,$){if(Y[$.uuid]===void 0)Y[$.uuid]=$.toJSON(J);return $.uuid}if(this.isScene){if(this.background){if(this.background.isColor)K.background=this.background.toJSON();else if(this.background.isTexture)K.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)K.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){K.geometry=W(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let $=Y.shapes;if(Array.isArray($))for(let X=0,U=$.length;X<U;X++){let N=$[X];W(J.shapes,N)}else W(J.shapes,$)}}if(this.isSkinnedMesh){if(K.bindMode=this.bindMode,K.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),K.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let $=0,X=this.material.length;$<X;$++)Y.push(W(J.materials,this.material[$]));K.material=Y}else K.material=W(J.materials,this.material);if(this.children.length>0){K.children=[];for(let Y=0;Y<this.children.length;Y++)K.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){K.animations=[];for(let Y=0;Y<this.animations.length;Y++){let $=this.animations[Y];K.animations.push(W(J.animations,$))}}if(Q){let Y=H(J.geometries),$=H(J.materials),X=H(J.textures),U=H(J.images),N=H(J.shapes),E=H(J.skeletons),G=H(J.animations),O=H(J.nodes);if(Y.length>0)Z.geometries=Y;if($.length>0)Z.materials=$;if(X.length>0)Z.textures=X;if(U.length>0)Z.images=U;if(N.length>0)Z.shapes=N;if(E.length>0)Z.skeletons=E;if(G.length>0)Z.animations=G;if(O.length>0)Z.nodes=O}return Z.object=K,Z;function H(Y){let $=[];for(let X in Y){let U=Y[X];delete U.metadata,$.push(U)}return $}}clone(J){return new this.constructor().copy(this,J)}copy(J,Q=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.pivot=J.pivot!==null?J.pivot.clone():null,this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.static=J.static,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),Q===!0)for(let Z=0;Z<J.children.length;Z++){let K=J.children[Z];this.add(K.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}O8.DEFAULT_UP=new h(0,1,0);O8.DEFAULT_MATRIX_AUTO_UPDATE=!0;O8.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Q9 extends O8{constructor(){super();this.isGroup=!0,this.type="Group"}}var I$={type:"move"};class J6{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new Q9,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new Q9,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new h,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new h;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new Q9,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new h,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new h,this._grip.eventsEnabled=!1;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let Q=this._hand;if(Q)for(let Z of J.hand.values())this._getHandJoint(Q,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,Q,Z){let K=null,W=null,H=null,Y=this._targetRay,$=this._grip,X=this._hand;if(J&&Q.session.visibilityState!=="visible-blurred"){if(X&&J.hand){H=!0;for(let R of J.hand.values()){let B=Q.getJointPose(R,Z),F=this._getHandJoint(X,R);if(B!==null)F.matrix.fromArray(B.transform.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale),F.matrixWorldNeedsUpdate=!0,F.jointRadius=B.radius;F.visible=B!==null}let U=X.joints["index-finger-tip"],N=X.joints["thumb-tip"],E=U.position.distanceTo(N.position),G=0.02,O=0.005;if(X.inputState.pinching&&E>G+O)X.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!X.inputState.pinching&&E<=G-O)X.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if($!==null&&J.gripSpace){if(W=Q.getPose(J.gripSpace,Z),W!==null){if($.matrix.fromArray(W.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.matrixWorldNeedsUpdate=!0,W.linearVelocity)$.hasLinearVelocity=!0,$.linearVelocity.copy(W.linearVelocity);else $.hasLinearVelocity=!1;if(W.angularVelocity)$.hasAngularVelocity=!0,$.angularVelocity.copy(W.angularVelocity);else $.hasAngularVelocity=!1;if($.eventsEnabled)$.dispatchEvent({type:"gripUpdated",data:J,target:this})}}if(Y!==null){if(K=Q.getPose(J.targetRaySpace,Z),K===null&&W!==null)K=W;if(K!==null){if(Y.matrix.fromArray(K.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldNeedsUpdate=!0,K.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(K.linearVelocity);else Y.hasLinearVelocity=!1;if(K.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(K.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(I$)}}}if(Y!==null)Y.visible=K!==null;if($!==null)$.visible=W!==null;if(X!==null)X.visible=H!==null;return this}_getHandJoint(J,Q){if(J.joints[Q.jointName]===void 0){let Z=new Q9;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[Q.jointName]=Z,J.add(Z)}return J.joints[Q.jointName]}}var AH={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},k9={h:0,s:0,l:0},L6={h:0,s:0,l:0};function gQ(J,Q,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+(Q-J)*6*Z;if(Z<0.5)return Q;if(Z<0.6666666666666666)return J+(Q-J)*6*(0.6666666666666666-Z);return J}class $J{constructor(J,Q,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,Q,Z)}set(J,Q,Z){if(Q===void 0&&Z===void 0){let K=J;if(K&&K.isColor)this.copy(K);else if(typeof K==="number")this.setHex(K);else if(typeof K==="string")this.setStyle(K)}else this.setRGB(J,Q,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,Q="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,WJ.colorSpaceToWorking(this,Q),this}setRGB(J,Q,Z,K=WJ.workingColorSpace){return this.r=J,this.g=Q,this.b=Z,WJ.colorSpaceToWorking(this,K),this}setHSL(J,Q,Z,K=WJ.workingColorSpace){if(J=E$(J,1),Q=JJ(Q,0,1),Z=JJ(Z,0,1),Q===0)this.r=this.g=this.b=Z;else{let W=Z<=0.5?Z*(1+Q):Z+Q-Z*Q,H=2*Z-W;this.r=gQ(H,W,J+0.3333333333333333),this.g=gQ(H,W,J),this.b=gQ(H,W,J-0.3333333333333333)}return WJ.colorSpaceToWorking(this,K),this}setStyle(J,Q="srgb"){function Z(W){if(W===void 0)return;if(parseFloat(W)<1)m0("Color: Alpha component of "+J+" will be ignored.")}let K;if(K=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,H=K[1],Y=K[2];switch(H){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,Q);if(W=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(100,parseFloat(W[1]))/100,Math.min(100,parseFloat(W[2]))/100,Math.min(100,parseFloat(W[3]))/100,Q);break;case"hsl":case"hsla":if(W=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,Q);break;default:m0("Color: Unknown color model "+J)}}else if(K=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=K[1],H=W.length;if(H===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,Q);else if(H===6)return this.setHex(parseInt(W,16),Q);else m0("Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,Q);return this}setColorName(J,Q="srgb"){let Z=AH[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,Q);else m0("Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=M9(J.r),this.g=M9(J.g),this.b=M9(J.b),this}copyLinearToSRGB(J){return this.r=B7(J.r),this.g=B7(J.g),this.b=B7(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return WJ.workingToColorSpace($8.copy(this),J),Math.round(JJ($8.r*255,0,255))*65536+Math.round(JJ($8.g*255,0,255))*256+Math.round(JJ($8.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,Q=WJ.workingColorSpace){WJ.workingToColorSpace($8.copy(this),Q);let{r:Z,g:K,b:W}=$8,H=Math.max(Z,K,W),Y=Math.min(Z,K,W),$,X,U=(Y+H)/2;if(Y===H)$=0,X=0;else{let N=H-Y;switch(X=U<=0.5?N/(H+Y):N/(2-H-Y),H){case Z:$=(K-W)/N+(K<W?6:0);break;case K:$=(W-Z)/N+2;break;case W:$=(Z-K)/N+4;break}$/=6}return J.h=$,J.s=X,J.l=U,J}getRGB(J,Q=WJ.workingColorSpace){return WJ.workingToColorSpace($8.copy(this),Q),J.r=$8.r,J.g=$8.g,J.b=$8.b,J}getStyle(J="srgb"){WJ.workingToColorSpace($8.copy(this),J);let{r:Q,g:Z,b:K}=$8;if(J!=="srgb")return`color(${J} ${Q.toFixed(3)} ${Z.toFixed(3)} ${K.toFixed(3)})`;return`rgb(${Math.round(Q*255)},${Math.round(Z*255)},${Math.round(K*255)})`}offsetHSL(J,Q,Z){return this.getHSL(k9),this.setHSL(k9.h+J,k9.s+Q,k9.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,Q){return this.r=J.r+Q.r,this.g=J.g+Q.g,this.b=J.b+Q.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,Q){return this.r+=(J.r-this.r)*Q,this.g+=(J.g-this.g)*Q,this.b+=(J.b-this.b)*Q,this}lerpColors(J,Q,Z){return this.r=J.r+(Q.r-J.r)*Z,this.g=J.g+(Q.g-J.g)*Z,this.b=J.b+(Q.b-J.b)*Z,this}lerpHSL(J,Q){this.getHSL(k9),J.getHSL(L6);let Z=vQ(k9.h,L6.h,Q),K=vQ(k9.s,L6.s,Q),W=vQ(k9.l,L6.l,Q);return this.setHSL(Z,K,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let Q=this.r,Z=this.g,K=this.b,W=J.elements;return this.r=W[0]*Q+W[3]*Z+W[6]*K,this.g=W[1]*Q+W[4]*Z+W[7]*K,this.b=W[2]*Q+W[5]*Z+W[8]*K,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,Q=0){return this.r=J[Q],this.g=J[Q+1],this.b=J[Q+2],this}toArray(J=[],Q=0){return J[Q]=this.r,J[Q+1]=this.g,J[Q+2]=this.b,J}fromBufferAttribute(J,Q){return this.r=J.getX(Q),this.g=J.getY(Q),this.b=J.getZ(Q),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var $8=new $J;$J.NAMES=AH;class v9 extends O8{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new D8,this.environmentIntensity=1,this.environmentRotation=new D8,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,Q){return super.copy(J,Q),this.background=J.background!==null?J.background.clone():null,this.environment=J.environment!==null?J.environment.clone():null,this.fog=J.fog!==null?J.fog.clone():null,this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,this.backgroundRotation.copy(J.backgroundRotation),this.environmentIntensity=J.environmentIntensity,this.environmentRotation.copy(J.environmentRotation),this.overrideMaterial=J.overrideMaterial!==null?J.overrideMaterial.clone():null,this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let Q=super.toJSON(J);if(this.fog!==null)Q.object.fog=this.fog.toJSON();return Q.object.backgroundBlurriness=this.backgroundBlurriness,Q.object.backgroundIntensity=this.backgroundIntensity,Q.object.backgroundRotation=this.backgroundRotation.toArray(),Q.object.environmentIntensity=this.environmentIntensity,Q.object.environmentRotation=this.environmentRotation.toArray(),Q}}var c8=new h,q9=new h,pQ=new h,F9=new h,G7=new h,N7=new h,UW=new h,mQ=new h,lQ=new h,dQ=new h,uQ=new RJ,cQ=new RJ,nQ=new RJ;class f8{constructor(J=new h,Q=new h,Z=new h){this.a=J,this.b=Q,this.c=Z}static getNormal(J,Q,Z,K){K.subVectors(Z,Q),c8.subVectors(J,Q),K.cross(c8);let W=K.lengthSq();if(W>0)return K.multiplyScalar(1/Math.sqrt(W));return K.set(0,0,0)}static getBarycoord(J,Q,Z,K,W){c8.subVectors(K,Q),q9.subVectors(Z,Q),pQ.subVectors(J,Q);let H=c8.dot(c8),Y=c8.dot(q9),$=c8.dot(pQ),X=q9.dot(q9),U=q9.dot(pQ),N=H*X-Y*Y;if(N===0)return W.set(0,0,0),null;let E=1/N,G=(X*$-Y*U)*E,O=(H*U-Y*$)*E;return W.set(1-G-O,O,G)}static containsPoint(J,Q,Z,K){if(this.getBarycoord(J,Q,Z,K,F9)===null)return!1;return F9.x>=0&&F9.y>=0&&F9.x+F9.y<=1}static getInterpolation(J,Q,Z,K,W,H,Y,$){if(this.getBarycoord(J,Q,Z,K,F9)===null){if($.x=0,$.y=0,"z"in $)$.z=0;if("w"in $)$.w=0;return null}return $.setScalar(0),$.addScaledVector(W,F9.x),$.addScaledVector(H,F9.y),$.addScaledVector(Y,F9.z),$}static getInterpolatedAttribute(J,Q,Z,K,W,H){return uQ.setScalar(0),cQ.setScalar(0),nQ.setScalar(0),uQ.fromBufferAttribute(J,Q),cQ.fromBufferAttribute(J,Z),nQ.fromBufferAttribute(J,K),H.setScalar(0),H.addScaledVector(uQ,W.x),H.addScaledVector(cQ,W.y),H.addScaledVector(nQ,W.z),H}static isFrontFacing(J,Q,Z,K){return c8.subVectors(Z,Q),q9.subVectors(J,Q),c8.cross(q9).dot(K)<0}set(J,Q,Z){return this.a.copy(J),this.b.copy(Q),this.c.copy(Z),this}setFromPointsAndIndices(J,Q,Z,K){return this.a.copy(J[Q]),this.b.copy(J[Z]),this.c.copy(J[K]),this}setFromAttributeAndIndices(J,Q,Z,K){return this.a.fromBufferAttribute(J,Q),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,K),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return c8.subVectors(this.c,this.b),q9.subVectors(this.a,this.b),c8.cross(q9).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return f8.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,Q){return f8.getBarycoord(J,this.a,this.b,this.c,Q)}getInterpolation(J,Q,Z,K,W){return f8.getInterpolation(J,this.a,this.b,this.c,Q,Z,K,W)}containsPoint(J){return f8.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return f8.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,Q){let Z=this.a,K=this.b,W=this.c,H,Y;G7.subVectors(K,Z),N7.subVectors(W,Z),mQ.subVectors(J,Z);let $=G7.dot(mQ),X=N7.dot(mQ);if($<=0&&X<=0)return Q.copy(Z);lQ.subVectors(J,K);let U=G7.dot(lQ),N=N7.dot(lQ);if(U>=0&&N<=U)return Q.copy(K);let E=$*N-U*X;if(E<=0&&$>=0&&U<=0&&$-U>0)return H=$/($-U),Q.copy(Z).addScaledVector(G7,H);dQ.subVectors(J,W);let G=G7.dot(dQ),O=N7.dot(dQ);if(O>=0&&G<=O)return Q.copy(W);let R=G*X-$*O;if(R<=0&&X>=0&&O<=0)return Y=X/(X-O),Q.copy(Z).addScaledVector(N7,Y);let B=U*O-G*N;if(B<=0&&N-U>=0&&G-O>=0)return UW.subVectors(W,K),Y=(N-U)/(N-U+(G-O)),Q.copy(K).addScaledVector(UW,Y);let F=1/(B+R+E);return H=R*F,Y=E*F,Q.copy(Z).addScaledVector(G7,H).addScaledVector(N7,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}class R8{constructor(J=new h(1/0,1/0,1/0),Q=new h(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromArray(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q+=3)this.expandByPoint(n8.fromArray(J,Q));return this}setFromBufferAttribute(J){this.makeEmpty();for(let Q=0,Z=J.count;Q<Z;Q++)this.expandByPoint(n8.fromBufferAttribute(J,Q));return this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=n8.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,Q=!1){return this.makeEmpty(),this.expandByObject(J,Q)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,Q=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let W=Z.getAttribute("position");if(Q===!0&&W!==void 0&&J.isInstancedMesh!==!0&&J.isBatchedMesh!==!0)for(let H=0,Y=W.count;H<Y;H++){if(J.isMesh===!0)J.getVertexPosition(H,n8);else n8.fromBufferAttribute(W,H);n8.applyMatrix4(J.matrixWorld),this.expandByPoint(n8)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();V6.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();V6.copy(Z.boundingBox)}V6.applyMatrix4(J.matrixWorld),this.union(V6)}}let K=J.children;for(let W=0,H=K.length;W<H;W++)this.expandByObject(K[W],Q);return this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y&&J.z>=this.min.z&&J.z<=this.max.z}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y&&J.max.z>=this.min.z&&J.min.z<=this.max.z}intersectsSphere(J){return this.clampPoint(J.center,n8),n8.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let Q,Z;if(J.normal.x>0)Q=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else Q=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)Q+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else Q+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)Q+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else Q+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return Q<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(m7),B6.subVectors(this.max,m7),E7.subVectors(J.a,m7),q7.subVectors(J.b,m7),F7.subVectors(J.c,m7),C9.subVectors(q7,E7),T9.subVectors(F7,q7),p9.subVectors(E7,F7);let Q=[0,-C9.z,C9.y,0,-T9.z,T9.y,0,-p9.z,p9.y,C9.z,0,-C9.x,T9.z,0,-T9.x,p9.z,0,-p9.x,-C9.y,C9.x,0,-T9.y,T9.x,0,-p9.y,p9.x,0];if(!sQ(Q,E7,q7,F7,B6))return!1;if(Q=[1,0,0,0,1,0,0,0,1],!sQ(Q,E7,q7,F7,B6))return!1;return I6.crossVectors(C9,T9),Q=[I6.x,I6.y,I6.z],sQ(Q,E7,q7,F7,B6)}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,n8).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(n8).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return O9[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),O9[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),O9[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),O9[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),O9[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),O9[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),O9[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),O9[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(O9),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(J){return this.min.fromArray(J.min),this.max.fromArray(J.max),this}}var O9=[new h,new h,new h,new h,new h,new h,new h,new h],n8=new h,V6=new R8,E7=new h,q7=new h,F7=new h,C9=new h,T9=new h,p9=new h,m7=new h,B6=new h,I6=new h,m9=new h;function sQ(J,Q,Z,K,W){for(let H=0,Y=J.length-3;H<=Y;H+=3){m9.fromArray(J,H);let $=W.x*Math.abs(m9.x)+W.y*Math.abs(m9.y)+W.z*Math.abs(m9.z),X=Q.dot(m9),U=Z.dot(m9),N=K.dot(m9);if(Math.max(-Math.max(X,U,N),Math.min(X,U,N))>$)return!1}return!0}var R9=_$();function _$(){let J=new ArrayBuffer(4),Q=new Float32Array(J),Z=new Uint32Array(J),K=new Uint32Array(512),W=new Uint32Array(512);for(let X=0;X<256;++X){let U=X-127;if(U<-27)K[X]=0,K[X|256]=32768,W[X]=24,W[X|256]=24;else if(U<-14)K[X]=1024>>-U-14,K[X|256]=1024>>-U-14|32768,W[X]=-U-1,W[X|256]=-U-1;else if(U<=15)K[X]=U+15<<10,K[X|256]=U+15<<10|32768,W[X]=13,W[X|256]=13;else if(U<128)K[X]=31744,K[X|256]=64512,W[X]=24,W[X|256]=24;else K[X]=31744,K[X|256]=64512,W[X]=13,W[X|256]=13}let H=new Uint32Array(2048),Y=new Uint32Array(64),$=new Uint32Array(64);for(let X=1;X<1024;++X){let U=X<<13,N=0;while((U&8388608)===0)U<<=1,N-=8388608;U&=-8388609,N+=947912704,H[X]=U|N}for(let X=1024;X<2048;++X)H[X]=939524096+(X-1024<<13);for(let X=1;X<31;++X)Y[X]=X<<23;Y[31]=1199570944,Y[32]=2147483648;for(let X=33;X<63;++X)Y[X]=2147483648+(X-32<<23);Y[63]=3347054592;for(let X=1;X<64;++X)if(X!==32)$[X]=1024;return{floatView:Q,uint32View:Z,baseTable:K,shiftTable:W,mantissaTable:H,exponentTable:Y,offsetTable:$}}function V8(J){if(Math.abs(J)>65504)m0("DataUtils.toHalfFloat(): Value out of range.");J=JJ(J,-65504,65504),R9.floatView[0]=J;let Q=R9.uint32View[0],Z=Q>>23&511;return R9.baseTable[Z]+((Q&8388607)>>R9.shiftTable[Z])}function c7(J){let Q=J>>10;return R9.uint32View[0]=R9.mantissaTable[R9.offsetTable[Q]+(J&1023)]+R9.exponentTable[Q],R9.floatView[0]}class KQ{static toHalfFloat(J){return V8(J)}static fromHalfFloat(J){return c7(J)}}var gJ=new h,_6=new l0,z$=0;class mJ extends V9{constructor(J,Q,Z=!1){super();if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z$++}),this.name="",this.array=J,this.itemSize=Q,this.count=J!==void 0?J.length/Q:0,this.normalized=Z,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=J!==void 0?QQ(J):void 0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this._normalizationScale=J._normalizationScale,this}copyAt(J,Q,Z){J*=this.itemSize,Z*=Q.itemSize;for(let K=0,W=this.itemSize;K<W;K++)this.array[J+K]=Q.array[Z+K];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let Q=0,Z=this.count;Q<Z;Q++)_6.fromBufferAttribute(this,Q),_6.applyMatrix3(J),this.setXY(Q,_6.x,_6.y);else if(this.itemSize===3)for(let Q=0,Z=this.count;Q<Z;Q++)gJ.fromBufferAttribute(this,Q),gJ.applyMatrix3(J),this.setXYZ(Q,gJ.x,gJ.y,gJ.z);return this}applyMatrix4(J){for(let Q=0,Z=this.count;Q<Z;Q++)gJ.fromBufferAttribute(this,Q),gJ.applyMatrix4(J),this.setXYZ(Q,gJ.x,gJ.y,gJ.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)gJ.fromBufferAttribute(this,Q),gJ.applyNormalMatrix(J),this.setXYZ(Q,gJ.x,gJ.y,gJ.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)gJ.fromBufferAttribute(this,Q),gJ.transformDirection(J),this.setXYZ(Q,gJ.x,gJ.y,gJ.z);return this}set(J,Q=0){return this.array.set(J,Q),this}getComponent(J,Q){let Z=this.array[J*this.itemSize+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.array[J*this.itemSize+Q]=Z,this}getX(J){let Q=this.array[J*this.itemSize];if(this.normalized)Q=this._denormalize(Q);return Q}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize]=Q,this}getY(J){let Q=this.array[J*this.itemSize+1];if(this.normalized)Q=this._denormalize(Q);return Q}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+1]=Q,this}getZ(J){let Q=this.array[J*this.itemSize+2];if(this.normalized)Q=this._denormalize(Q);return Q}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+2]=Q,this}getW(J){let Q=this.array[J*this.itemSize+3];if(this.normalized)Q=this._denormalize(Q);return Q}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.array[J*this.itemSize+3]=Q,this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.array[J+0]=Q,this.array[J+1]=Z,this}setXYZ(J,Q,Z,K){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this}setXYZW(J,Q,Z,K,W){if(J*=this.itemSize,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K),W=this._normalize(W);return this.array[J+0]=Q,this.array[J+1]=Z,this.array[J+2]=K,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return J.name=this.name,J.usage=this.usage,J.gpuType=this.gpuType,J}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):V7(J,this.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):F8(J,this.array)}}class WQ extends mJ{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z)}}class HQ extends mJ{constructor(J,Q,Z){super(new Uint32Array(J),Q,Z)}}class YQ extends mJ{constructor(J,Q,Z){super(new Uint16Array(J),Q,Z);this.isFloat16BufferAttribute=!0}getX(J){let Q=c7(this.array[J*this.itemSize]);if(this.normalized)Q=V7(Q,this.array);return Q}setX(J,Q){if(this.normalized)Q=F8(Q,this.array);return this.array[J*this.itemSize]=V8(Q),this}getY(J){let Q=c7(this.array[J*this.itemSize+1]);if(this.normalized)Q=V7(Q,this.array);return Q}setY(J,Q){if(this.normalized)Q=F8(Q,this.array);return this.array[J*this.itemSize+1]=V8(Q),this}getZ(J){let Q=c7(this.array[J*this.itemSize+2]);if(this.normalized)Q=V7(Q,this.array);return Q}setZ(J,Q){if(this.normalized)Q=F8(Q,this.array);return this.array[J*this.itemSize+2]=V8(Q),this}getW(J){let Q=c7(this.array[J*this.itemSize+3]);if(this.normalized)Q=V7(Q,this.array);return Q}setW(J,Q){if(this.normalized)Q=F8(Q,this.array);return this.array[J*this.itemSize+3]=V8(Q),this}setXY(J,Q,Z){if(J*=this.itemSize,this.normalized)Q=F8(Q,this.array),Z=F8(Z,this.array);return this.array[J+0]=V8(Q),this.array[J+1]=V8(Z),this}setXYZ(J,Q,Z,K){if(J*=this.itemSize,this.normalized)Q=F8(Q,this.array),Z=F8(Z,this.array),K=F8(K,this.array);return this.array[J+0]=V8(Q),this.array[J+1]=V8(Z),this.array[J+2]=V8(K),this}setXYZW(J,Q,Z,K,W){if(J*=this.itemSize,this.normalized)Q=F8(Q,this.array),Z=F8(Z,this.array),K=F8(K,this.array),W=F8(W,this.array);return this.array[J+0]=V8(Q),this.array[J+1]=V8(Z),this.array[J+2]=V8(K),this.array[J+3]=V8(W),this}}class yJ extends mJ{constructor(J,Q,Z){super(new Float32Array(J),Q,Z)}}var A$=new R8,l7=new h,iQ=new h;class y9{constructor(J=new h,Q=-1){this.isSphere=!0,this.center=J,this.radius=Q}set(J,Q){return this.center.copy(J),this.radius=Q,this}setFromPoints(J,Q){let Z=this.center;if(Q!==void 0)Z.copy(Q);else A$.setFromPoints(J).getCenter(Z);let K=0;for(let W=0,H=J.length;W<H;W++)K=Math.max(K,Z.distanceToSquared(J[W]));return this.radius=Math.sqrt(K),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let Q=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=Q*Q}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,Q){let Z=this.center.distanceToSquared(J);if(Q.copy(J),Z>this.radius*this.radius)Q.sub(this.center).normalize(),Q.multiplyScalar(this.radius).add(this.center);return Q}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;l7.subVectors(J,this.center);let Q=l7.lengthSq();if(Q>this.radius*this.radius){let Z=Math.sqrt(Q),K=(Z-this.radius)*0.5;this.center.addScaledVector(l7,K/Z),this.radius+=K}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else iQ.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(l7.copy(J.center).add(iQ)),this.expandByPoint(l7.copy(J.center).sub(iQ));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(J){return this.radius=J.radius,this.center.fromArray(J.center),this}}var P$=0,v8=new t0,oQ=new O8,O7=new h,A8=new R8,d7=new R8,tJ=new h;class Z8 extends V9{constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:P$++}),this.uuid=i9(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((G$(J))?HQ:WQ)(J,1);else this.index=J;return this}setIndirect(J,Q=0){return this.indirect=J,this.indirectOffset=Q,this}getIndirect(){return this.indirect}getAttribute(J){return this.attributes[J]}setAttribute(J,Q){return this.attributes[J]=Q,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,Q,Z=0){this.groups.push({start:J,count:Q,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,Q){this.drawRange.start=J,this.drawRange.count=Q}applyMatrix4(J){let Q=this.attributes.position;if(Q!==void 0)Q.applyMatrix4(J),Q.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let W=new u0().getNormalMatrix(J);Z.applyNormalMatrix(W),Z.needsUpdate=!0}let K=this.attributes.tangent;if(K!==void 0)K.transformDirection(J),K.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this._transformed=!0,this}applyQuaternion(J){return v8.makeRotationFromQuaternion(J),this.applyMatrix4(v8),this}rotateX(J){return v8.makeRotationX(J),this.applyMatrix4(v8),this}rotateY(J){return v8.makeRotationY(J),this.applyMatrix4(v8),this}rotateZ(J){return v8.makeRotationZ(J),this.applyMatrix4(v8),this}translate(J,Q,Z){return v8.makeTranslation(J,Q,Z),this.applyMatrix4(v8),this}scale(J,Q,Z){return v8.makeScale(J,Q,Z),this.applyMatrix4(v8),this}lookAt(J){return oQ.lookAt(J),oQ.updateMatrix(),this.applyMatrix4(oQ.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(O7).negate(),this.translate(O7.x,O7.y,O7.z),this}setFromPoints(J){let Q=this.getAttribute("position");if(Q===void 0){let Z=[];for(let K=0,W=J.length;K<W;K++){let H=J[K];Z.push(H.x,H.y,H.z||0)}this.setAttribute("position",new yJ(Z,3))}else{let Z=Math.min(J.length,Q.count);for(let K=0;K<Z;K++){let W=J[K];Q.setXYZ(K,W.x,W.y,W.z||0)}if(J.length>Q.count)m0("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.");Q.needsUpdate=!0}return this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new R8;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){d0("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new h(-1/0,-1/0,-1/0),new h(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),Q)for(let Z=0,K=Q.length;Z<K;Z++){let W=Q[Z];if(A8.setFromBufferAttribute(W),this.morphTargetsRelative)tJ.addVectors(this.boundingBox.min,A8.min),this.boundingBox.expandByPoint(tJ),tJ.addVectors(this.boundingBox.max,A8.max),this.boundingBox.expandByPoint(tJ);else this.boundingBox.expandByPoint(A8.min),this.boundingBox.expandByPoint(A8.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))d0('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new y9;let J=this.attributes.position,Q=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){d0("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new h,1/0);return}if(J){let Z=this.boundingSphere.center;if(A8.setFromBufferAttribute(J),Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W];if(d7.setFromBufferAttribute(Y),this.morphTargetsRelative)tJ.addVectors(A8.min,d7.min),A8.expandByPoint(tJ),tJ.addVectors(A8.max,d7.max),A8.expandByPoint(tJ);else A8.expandByPoint(d7.min),A8.expandByPoint(d7.max)}A8.getCenter(Z);let K=0;for(let W=0,H=J.count;W<H;W++)tJ.fromBufferAttribute(J,W),K=Math.max(K,Z.distanceToSquared(tJ));if(Q)for(let W=0,H=Q.length;W<H;W++){let Y=Q[W],$=this.morphTargetsRelative;for(let X=0,U=Y.count;X<U;X++){if(tJ.fromBufferAttribute(Y,X),$)O7.fromBufferAttribute(J,X),tJ.add(O7);K=Math.max(K,Z.distanceToSquared(tJ))}}if(this.boundingSphere.radius=Math.sqrt(K),isNaN(this.boundingSphere.radius))d0('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,Q=this.attributes;if(J===null||Q.position===void 0||Q.normal===void 0||Q.uv===void 0){d0("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let{position:Z,normal:K,uv:W}=Q,H=this.getAttribute("tangent");if(H===void 0||H.count!==Z.count)H=new mJ(new Float32Array(4*Z.count),4),this.setAttribute("tangent",H);let Y=[],$=[],X=new Uint8Array(Z.count);for(let M=0;M<Z.count;M++)Y[M]=new h,$[M]=new h;let U=new h,N=new h,E=new h,G=new l0,O=new l0,R=new l0,B=new h,F=new h;function q(M,w,f){X[M]=X[w]=X[f]=1,U.fromBufferAttribute(Z,M),N.fromBufferAttribute(Z,w),E.fromBufferAttribute(Z,f),G.fromBufferAttribute(W,M),O.fromBufferAttribute(W,w),R.fromBufferAttribute(W,f),N.sub(U),E.sub(U),O.sub(G),R.sub(G);let C=1/(O.x*R.y-R.x*O.y);if(!isFinite(C))return;B.copy(N).multiplyScalar(R.y).addScaledVector(E,-O.y).multiplyScalar(C),F.copy(E).multiplyScalar(O.x).addScaledVector(N,-R.x).multiplyScalar(C),Y[M].add(B),Y[w].add(B),Y[f].add(B),$[M].add(F),$[w].add(F),$[f].add(F)}let I=this.groups;if(I.length===0)I=[{start:0,count:J.count}];for(let M=0,w=I.length;M<w;++M){let f=I[M],C=f.start,y=f.count;for(let l=C,T=C+y;l<T;l+=3)q(J.getX(l+0),J.getX(l+1),J.getX(l+2))}let z=new h,_=new h,P=new h,A=new h;function D(M){P.fromBufferAttribute(K,M),A.copy(P);let w=Y[M];z.copy(w),z.sub(P.multiplyScalar(P.dot(w))).normalize(),_.crossVectors(A,w);let C=_.dot($[M])<0?-1:1;H.setXYZW(M,z.x,z.y,z.z,C)}for(let M=0,w=Z.count;M<w;++M)if(X[M])D(M);this._transformed=!0}computeVertexNormals(){let J=this.index,Q=this.getAttribute("position");if(Q!==void 0){let Z=this.getAttribute("normal");if(Z===void 0||Z.count!==Q.count)Z=new mJ(new Float32Array(Q.count*3),3),this.setAttribute("normal",Z);else for(let E=0,G=Z.count;E<G;E++)Z.setXYZ(E,0,0,0);let K=new h,W=new h,H=new h,Y=new h,$=new h,X=new h,U=new h,N=new h;if(J)for(let E=0,G=J.count;E<G;E+=3){let O=J.getX(E+0),R=J.getX(E+1),B=J.getX(E+2);K.fromBufferAttribute(Q,O),W.fromBufferAttribute(Q,R),H.fromBufferAttribute(Q,B),U.subVectors(H,W),N.subVectors(K,W),U.cross(N),Y.fromBufferAttribute(Z,O),$.fromBufferAttribute(Z,R),X.fromBufferAttribute(Z,B),Y.add(U),$.add(U),X.add(U),Z.setXYZ(O,Y.x,Y.y,Y.z),Z.setXYZ(R,$.x,$.y,$.z),Z.setXYZ(B,X.x,X.y,X.z)}else for(let E=0,G=Q.count;E<G;E+=3)K.fromBufferAttribute(Q,E+0),W.fromBufferAttribute(Q,E+1),H.fromBufferAttribute(Q,E+2),U.subVectors(H,W),N.subVectors(K,W),U.cross(N),Z.setXYZ(E+0,U.x,U.y,U.z),Z.setXYZ(E+1,U.x,U.y,U.z),Z.setXYZ(E+2,U.x,U.y,U.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let Q=0,Z=J.count;Q<Z;Q++)tJ.fromBufferAttribute(J,Q),tJ.normalize(),J.setXYZ(Q,tJ.x,tJ.y,tJ.z)}toNonIndexed(){function J(Y,$){let{array:X,itemSize:U,normalized:N}=Y,E=new X.constructor($.length*U),G=0,O=0;for(let R=0,B=$.length;R<B;R++){if(Y.isInterleavedBufferAttribute)G=$[R]*Y.data.stride+Y.offset;else G=$[R]*U;for(let F=0;F<U;F++)E[O++]=X[G++]}return new mJ(E,U,N)}if(this.index===null)return m0("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let Q=new Z8,Z=this.index.array,K=this.attributes;for(let Y in K){let $=K[Y],X=J($,Z);Q.setAttribute(Y,X)}let W=this.morphAttributes;for(let Y in W){let $=[],X=W[Y];for(let U=0,N=X.length;U<N;U++){let E=X[U],G=J(E,Z);$.push(G)}Q.morphAttributes[Y]=$}Q.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;for(let Y=0,$=H.length;Y<$;Y++){let X=H[Y];Q.addGroup(X.start,X.count,X.materialIndex)}return Q}toJSON(){let J={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,J.name=this.name,Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0&&this._transformed!==!0){let $=this.parameters;for(let X in $)if($[X]!==void 0)J[X]=$[X];return J}J.data={attributes:{}};let Q=this.index;if(Q!==null)J.data.index={type:Q.array.constructor.name,array:Array.prototype.slice.call(Q.array)};let Z=this.attributes;for(let $ in Z){let X=Z[$];J.data.attributes[$]=X.toJSON(J.data)}let K={},W=!1;for(let $ in this.morphAttributes){let X=this.morphAttributes[$],U=[];for(let N=0,E=X.length;N<E;N++){let G=X[N];U.push(G.toJSON(J.data))}if(U.length>0)K[$]=U,W=!0}if(W)J.data.morphAttributes=K,J.data.morphTargetsRelative=this.morphTargetsRelative;let H=this.groups;if(H.length>0)J.data.groups=JSON.parse(JSON.stringify(H));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere=Y.toJSON();return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let Q={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone());let K=J.attributes;for(let X in K){let U=K[X];this.setAttribute(X,U.clone(Q))}let W=J.morphAttributes;for(let X in W){let U=[],N=W[X];for(let E=0,G=N.length;E<G;E++)U.push(N[E].clone(Q));this.morphAttributes[X]=U}this.morphTargetsRelative=J.morphTargetsRelative;let H=J.groups;for(let X=0,U=H.length;X<U;X++){let N=H[X];this.addGroup(N.start,N.count,N.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let $=J.boundingSphere;if($!==null)this.boundingSphere=$.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this._transformed=J._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $Q{constructor(J,Q){this.isInterleavedBuffer=!0,this.array=J,this.stride=Q,this.count=J!==void 0?J.length/Q:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=i9()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}setUsage(J){return this.usage=J,this}addUpdateRange(J,Q){this.updateRanges.push({start:J,count:Q})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,Q,Z){J*=this.stride,Z*=Q.stride;for(let K=0,W=this.stride;K<W;K++)this.array[J+K]=Q.array[Z+K];return this}set(J,Q=0){return this.array.set(J,Q),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=GW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=this.array.slice(0).buffer;let Z=new this.array.constructor(J.arrayBuffers[Q]),K=new this.constructor(Z,this.stride);return K.setUsage(this.usage),K}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};let Q=GW(this.array);if(J.arrayBuffers[Q]===void 0)J.arrayBuffers[Q]=Array.from(new Uint32Array(this.array.slice(0).buffer));let Z={uuid:this.uuid,buffer:Q,type:this.array.constructor.name,stride:this.stride};return Z.usage=this.usage,Z}}function GW(J){if(J.buffer._uuid===void 0)J.buffer._uuid=i9();if(J.byteOffset===0&&J.byteLength===J.buffer.byteLength)return J.buffer._uuid;return J.buffer._uuid+":"+J.byteOffset+":"+J.byteLength}var q8=new h;class Q6{constructor(J,Q,Z,K=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=Q,this.offset=Z,this.normalized=K,this._normalizationScale=J!==void 0?QQ(J.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let Q=0,Z=this.data.count;Q<Z;Q++)q8.fromBufferAttribute(this,Q),q8.applyMatrix4(J),this.setXYZ(Q,q8.x,q8.y,q8.z);return this}applyNormalMatrix(J){for(let Q=0,Z=this.count;Q<Z;Q++)q8.fromBufferAttribute(this,Q),q8.applyNormalMatrix(J),this.setXYZ(Q,q8.x,q8.y,q8.z);return this}transformDirection(J){for(let Q=0,Z=this.count;Q<Z;Q++)q8.fromBufferAttribute(this,Q),q8.transformDirection(J),this.setXYZ(Q,q8.x,q8.y,q8.z);return this}getComponent(J,Q){let Z=this.array[J*this.data.stride+this.offset+Q];if(this.normalized)Z=this._denormalize(Z);return Z}setComponent(J,Q,Z){if(this.normalized)Z=this._normalize(Z);return this.data.array[J*this.data.stride+this.offset+Q]=Z,this}setX(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset]=Q,this}setY(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+1]=Q,this}setZ(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+2]=Q,this}setW(J,Q){if(this.normalized)Q=this._normalize(Q);return this.data.array[J*this.data.stride+this.offset+3]=Q,this}getX(J){let Q=this.data.array[J*this.data.stride+this.offset];if(this.normalized)Q=this._denormalize(Q);return Q}getY(J){let Q=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)Q=this._denormalize(Q);return Q}getZ(J){let Q=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)Q=this._denormalize(Q);return Q}getW(J){let Q=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)Q=this._denormalize(Q);return Q}setXY(J,Q,Z){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this}setXYZ(J,Q,Z,K){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=K,this}setXYZW(J,Q,Z,K,W){if(J=J*this.data.stride+this.offset,this.normalized)Q=this._normalize(Q),Z=this._normalize(Z),K=this._normalize(K),W=this._normalize(W);return this.data.array[J+0]=Q,this.data.array[J+1]=Z,this.data.array[J+2]=K,this.data.array[J+3]=W,this}clone(J){if(J===void 0){s7("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let K=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[K+W])}return new mJ(new this.array.constructor(Q),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new Q6(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){s7("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let Q=[];for(let Z=0;Z<this.count;Z++){let K=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)Q.push(this.data.array[K+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:Q,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}_denormalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.max(J/Q,-1):V7(J,this.data.array)}_normalize(J){let Q=this._normalizationScale;return Q!==void 0?Math.round(J*Q):F8(J,this.data.array)}}var aQ=new h,k$=new h,C$=new u0;class y8{constructor(J=new h(1,0,0),Q=0){this.isPlane=!0,this.normal=J,this.constant=Q}set(J,Q){return this.normal.copy(J),this.constant=Q,this}setComponents(J,Q,Z,K){return this.normal.set(J,Q,Z),this.constant=K,this}setFromNormalAndCoplanarPoint(J,Q){return this.normal.copy(J),this.constant=-Q.dot(this.normal),this}setFromCoplanarPoints(J,Q,Z){let K=aQ.subVectors(Z,Q).cross(k$.subVectors(J,Q)).normalize();return this.setFromNormalAndCoplanarPoint(K,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,Q){return Q.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,Q,Z=!0){let K=J.delta(aQ),W=this.normal.dot(K);if(W===0){if(this.distanceToPoint(J.start)===0)return Q.copy(J.start);return null}let H=-(J.start.dot(this.normal)+this.constant)/W;if(Z===!0&&(H<0||H>1))return null;return Q.copy(J.start).addScaledVector(K,H)}intersectsLine(J){let Q=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return Q<0&&Z>0||Z<0&&Q>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,Q){let Z=Q||C$.getNormalMatrix(J),K=this.coplanarPoint(aQ).applyMatrix4(J),W=this.normal.applyMatrix3(Z).normalize();return this.constant=-K.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(J){return this.normal.fromArray(J.normal),this.constant=J.constant,this}}var T$=0;class o9 extends V9{constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:T$++}),this.uuid=i9(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let Q in J){let Z=J[Q];if(Z===void 0){m0(`Material: parameter '${Q}' has value of undefined.`);continue}let K=this[Q];if(K===void 0){m0(`Material: '${Q}' is not a property of THREE.${this.type}.`);continue}if(K&&K.isColor)K.set(Z);else if(K&&K.isVector2&&(Z&&Z.isVector2)||K&&K.isEuler&&(Z&&Z.isEuler)||K&&K.isVector3&&(Z&&Z.isVector3))K.copy(Z);else this[Q]=Z}}toJSON(J){let Q=J===void 0||typeof J==="string";if(Q)J={textures:{},images:{}};let Z={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,Z.blending=this.blending,Z.side=this.side,Z.shadowSide=this.shadowSide,Z.vertexColors=this.vertexColors,Z.opacity=this.opacity,Z.transparent=this.transparent,Z.blendSrc=this.blendSrc,Z.blendDst=this.blendDst,Z.blendEquation=this.blendEquation,Z.blendSrcAlpha=this.blendSrcAlpha,Z.blendDstAlpha=this.blendDstAlpha,Z.blendEquationAlpha=this.blendEquationAlpha,Z.blendColor=this.blendColor.getHex(),Z.blendAlpha=this.blendAlpha,Z.depthFunc=this.depthFunc,Z.depthTest=this.depthTest,Z.depthWrite=this.depthWrite,Z.colorWrite=this.colorWrite,Z.clipIntersection=this.clipIntersection,Z.clipShadows=this.clipShadows,Z.stencilWriteMask=this.stencilWriteMask,Z.stencilFunc=this.stencilFunc,Z.stencilRef=this.stencilRef,Z.stencilFuncMask=this.stencilFuncMask,Z.stencilFail=this.stencilFail,Z.stencilZFail=this.stencilZFail,Z.stencilZPass=this.stencilZPass,Z.stencilWrite=this.stencilWrite,Z.polygonOffset=this.polygonOffset,Z.polygonOffsetFactor=this.polygonOffsetFactor,Z.polygonOffsetUnits=this.polygonOffsetUnits,Z.dithering=this.dithering,Z.alphaTest=this.alphaTest,Z.alphaHash=this.alphaHash,Z.alphaToCoverage=this.alphaToCoverage,Z.premultipliedAlpha=this.premultipliedAlpha,Z.forceSinglePass=this.forceSinglePass,Z.allowOverride=this.allowOverride,Z.visible=this.visible,Z.toneMapped=this.toneMapped,Z.name=this.name,this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity!==void 0)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.diffuseRoughness!==void 0)Z.diffuseRoughness=this.diffuseRoughness;if(this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture)Z.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(J).uuid;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.sheenColorMap&&this.sheenColorMap.isTexture)Z.sheenColorMap=this.sheenColorMap.toJSON(J).uuid;if(this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture)Z.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(J).uuid;if(this.dispersion!==void 0)Z.dispersion=this.dispersion;if(this.retroreflectivity!==void 0)Z.retroreflectivity=this.retroreflectivity;if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessMinimum!==void 0)Z.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum;if(this.iridescenceThicknessMaximum!==void 0)Z.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapRotation!==void 0)Z.envMapRotation=this.envMapRotation.toArray();if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0)Z.clippingPlanes=this.clippingPlanes.map((W)=>W.toJSON());if(this.rotation!==void 0)Z.rotation=this.rotation;if(this.depthPacking!==void 0)Z.depthPacking=this.depthPacking;if(this.linewidth!==void 0)Z.linewidth=this.linewidth;if(this.linecap!==void 0)Z.linecap=this.linecap;if(this.linejoin!==void 0)Z.linejoin=this.linejoin;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.wireframe!==void 0)Z.wireframe=this.wireframe;if(this.wireframeLinewidth!==void 0)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!==void 0)Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!==void 0)Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading!==void 0)Z.flatShading=this.flatShading;if(this.fog!==void 0)Z.fog=this.fog;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function K(W){let H=[];for(let Y in W){let $=W[Y];delete $.metadata,H.push($)}return H}if(Q){let W=K(J.textures),H=K(J.images);if(W.length>0)Z.textures=W;if(H.length>0)Z.images=H}return Z}fromJSON(J,Q){if(J.uuid!==void 0)this.uuid=J.uuid;if(J.name!==void 0)this.name=J.name;if(J.color!==void 0&&this.color!==void 0)this.color.setHex(J.color);if(J.roughness!==void 0)this.roughness=J.roughness;if(J.metalness!==void 0)this.metalness=J.metalness;if(J.sheen!==void 0)this.sheen=J.sheen;if(J.sheenColor!==void 0)this.sheenColor=new $J().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)this.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&this.emissive!==void 0)this.emissive.setHex(J.emissive);if(J.specular!==void 0&&this.specular!==void 0)this.specular.setHex(J.specular);if(J.specularIntensity!==void 0)this.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&this.specularColor!==void 0)this.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)this.shininess=J.shininess;if(J.clearcoat!==void 0)this.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)this.clearcoatRoughness=J.clearcoatRoughness;if(J.diffuseRoughness!==void 0)this.diffuseRoughness=J.diffuseRoughness;if(J.dispersion!==void 0)this.dispersion=J.dispersion;if(J.retroreflectivity!==void 0)this.retroreflectivity=J.retroreflectivity;if(J.iridescence!==void 0)this.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)this.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessMinimum!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessMinimum;if(J.iridescenceThicknessMaximum!==void 0)this.iridescenceThicknessMaximum=J.iridescenceThicknessMaximum;if(J.iridescenceThicknessRange!==void 0)this.iridescenceThicknessMinimum=J.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=J.iridescenceThicknessRange[1];if(J.transmission!==void 0)this.transmission=J.transmission;if(J.thickness!==void 0)this.thickness=J.thickness;if(J.attenuationDistance!==void 0)this.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&this.attenuationColor!==void 0)this.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)this.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)this.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)this.fog=J.fog;if(J.flatShading!==void 0)this.flatShading=J.flatShading;if(J.blending!==void 0)this.blending=J.blending;if(J.combine!==void 0)this.combine=J.combine;if(J.side!==void 0)this.side=J.side;if(J.shadowSide!==void 0)this.shadowSide=J.shadowSide;if(J.opacity!==void 0)this.opacity=J.opacity;if(J.transparent!==void 0)this.transparent=J.transparent;if(J.alphaTest!==void 0)this.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)this.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)this.depthFunc=J.depthFunc;if(J.depthTest!==void 0)this.depthTest=J.depthTest;if(J.depthWrite!==void 0)this.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)this.colorWrite=J.colorWrite;if(J.clippingPlanes!==void 0)this.clippingPlanes=J.clippingPlanes.map((Z)=>new y8().fromJSON(Z));if(J.clipIntersection!==void 0)this.clipIntersection=J.clipIntersection;if(J.clipShadows!==void 0)this.clipShadows=J.clipShadows;if(J.depthPacking!==void 0)this.depthPacking=J.depthPacking;if(J.blendSrc!==void 0)this.blendSrc=J.blendSrc;if(J.blendDst!==void 0)this.blendDst=J.blendDst;if(J.blendEquation!==void 0)this.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)this.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)this.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)this.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&this.blendColor!==void 0)this.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)this.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)this.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)this.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)this.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)this.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)this.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)this.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)this.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)this.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)this.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)this.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)this.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)this.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)this.rotation=J.rotation;if(J.linewidth!==void 0)this.linewidth=J.linewidth;if(J.linecap!==void 0)this.linecap=J.linecap;if(J.linejoin!==void 0)this.linejoin=J.linejoin;if(J.dashSize!==void 0)this.dashSize=J.dashSize;if(J.gapSize!==void 0)this.gapSize=J.gapSize;if(J.scale!==void 0)this.scale=J.scale;if(J.polygonOffset!==void 0)this.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)this.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)this.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)this.dithering=J.dithering;if(J.alphaToCoverage!==void 0)this.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)this.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)this.forceSinglePass=J.forceSinglePass;if(J.allowOverride!==void 0)this.allowOverride=J.allowOverride;if(J.visible!==void 0)this.visible=J.visible;if(J.toneMapped!==void 0)this.toneMapped=J.toneMapped;if(J.userData!==void 0)this.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")this.vertexColors=J.vertexColors>0;else this.vertexColors=J.vertexColors;if(J.size!==void 0)this.size=J.size;if(J.sizeAttenuation!==void 0)this.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)this.map=Q[J.map]||null;if(J.matcap!==void 0)this.matcap=Q[J.matcap]||null;if(J.alphaMap!==void 0)this.alphaMap=Q[J.alphaMap]||null;if(J.bumpMap!==void 0)this.bumpMap=Q[J.bumpMap]||null;if(J.bumpScale!==void 0)this.bumpScale=J.bumpScale;if(J.normalMap!==void 0)this.normalMap=Q[J.normalMap]||null;if(J.normalMapType!==void 0)this.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let Z=J.normalScale;if(Array.isArray(Z)===!1)Z=[Z,Z];this.normalScale=new l0().fromArray(Z)}if(J.displacementMap!==void 0)this.displacementMap=Q[J.displacementMap]||null;if(J.displacementScale!==void 0)this.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)this.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)this.roughnessMap=Q[J.roughnessMap]||null;if(J.metalnessMap!==void 0)this.metalnessMap=Q[J.metalnessMap]||null;if(J.emissiveMap!==void 0)this.emissiveMap=Q[J.emissiveMap]||null;if(J.emissiveIntensity!==void 0)this.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)this.specularMap=Q[J.specularMap]||null;if(J.specularIntensityMap!==void 0)this.specularIntensityMap=Q[J.specularIntensityMap]||null;if(J.specularColorMap!==void 0)this.specularColorMap=Q[J.specularColorMap]||null;if(J.envMap!==void 0)this.envMap=Q[J.envMap]||null;if(J.envMapRotation!==void 0)this.envMapRotation.fromArray(J.envMapRotation);if(J.envMapIntensity!==void 0)this.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)this.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)this.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)this.lightMap=Q[J.lightMap]||null;if(J.lightMapIntensity!==void 0)this.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)this.aoMap=Q[J.aoMap]||null;if(J.aoMapIntensity!==void 0)this.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)this.gradientMap=Q[J.gradientMap]||null;if(J.clearcoatMap!==void 0)this.clearcoatMap=Q[J.clearcoatMap]||null;if(J.clearcoatRoughnessMap!==void 0)this.clearcoatRoughnessMap=Q[J.clearcoatRoughnessMap]||null;if(J.clearcoatNormalMap!==void 0)this.clearcoatNormalMap=Q[J.clearcoatNormalMap]||null;if(J.clearcoatNormalScale!==void 0)this.clearcoatNormalScale=new l0().fromArray(J.clearcoatNormalScale);if(J.diffuseRoughnessMap!==void 0)this.diffuseRoughnessMap=Q[J.diffuseRoughnessMap]||null;if(J.iridescenceMap!==void 0)this.iridescenceMap=Q[J.iridescenceMap]||null;if(J.iridescenceThicknessMap!==void 0)this.iridescenceThicknessMap=Q[J.iridescenceThicknessMap]||null;if(J.transmissionMap!==void 0)this.transmissionMap=Q[J.transmissionMap]||null;if(J.thicknessMap!==void 0)this.thicknessMap=Q[J.thicknessMap]||null;if(J.anisotropyMap!==void 0)this.anisotropyMap=Q[J.anisotropyMap]||null;if(J.sheenColorMap!==void 0)this.sheenColorMap=Q[J.sheenColorMap]||null;if(J.sheenRoughnessMap!==void 0)this.sheenRoughnessMap=Q[J.sheenRoughnessMap]||null;return this}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let Q=J.clippingPlanes,Z=null;if(Q!==null){let K=Q.length;Z=Array(K);for(let W=0;W!==K;++W)Z[W]=Q[W].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.allowOverride=J.allowOverride,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}var D9=new h,rQ=new h,z6=new h,A6=new h;class Z6{constructor(J=new h,Q=new h(0,0,-1)){this.origin=J,this.direction=Q}set(J,Q){return this.origin.copy(J),this.direction.copy(Q),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,Q){return Q.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,D9)),this}closestPointToPoint(J,Q){Q.subVectors(J,this.origin);let Z=Q.dot(this.direction);if(Z<0)return Q.copy(this.origin);return Q.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let Q=D9.subVectors(J,this.origin).dot(this.direction);if(Q<0)return this.origin.distanceToSquared(J);return D9.copy(this.origin).addScaledVector(this.direction,Q),D9.distanceToSquared(J)}distanceSqToSegment(J,Q,Z,K){rQ.copy(J).add(Q).multiplyScalar(0.5),z6.copy(Q).sub(J).normalize(),A6.copy(this.origin).sub(rQ);let W=J.distanceTo(Q)*0.5,H=-this.direction.dot(z6),Y=A6.dot(this.direction),$=-A6.dot(z6),X=A6.lengthSq(),U=Math.abs(1-H*H),N,E,G,O;if(U>0)if(N=H*$-Y,E=H*Y-$,O=W*U,N>=0)if(E>=-O)if(E<=O){let R=1/U;N*=R,E*=R,G=N*(N+H*E+2*Y)+E*(H*N+E+2*$)+X}else E=W,N=Math.max(0,-(H*E+Y)),G=-N*N+E*(E+2*$)+X;else E=-W,N=Math.max(0,-(H*E+Y)),G=-N*N+E*(E+2*$)+X;else if(E<=-O)N=Math.max(0,-(-H*W+Y)),E=N>0?-W:Math.min(Math.max(-W,-$),W),G=-N*N+E*(E+2*$)+X;else if(E<=O)N=0,E=Math.min(Math.max(-W,-$),W),G=E*(E+2*$)+X;else N=Math.max(0,-(H*W+Y)),E=N>0?W:Math.min(Math.max(-W,-$),W),G=-N*N+E*(E+2*$)+X;else E=H>0?-W:W,N=Math.max(0,-(H*E+Y)),G=-N*N+E*(E+2*$)+X;if(Z)Z.copy(this.origin).addScaledVector(this.direction,N);if(K)K.copy(rQ).addScaledVector(z6,E);return G}intersectSphere(J,Q){if(J.radius<0)return null;D9.subVectors(J.center,this.origin);let Z=D9.dot(this.direction),K=D9.dot(D9)-Z*Z,W=J.radius*J.radius;if(K>W)return null;let H=Math.sqrt(W-K),Y=Z-H,$=Z+H;if($<0)return null;if(Y<0)return this.at($,Q);return this.at(Y,Q)}intersectsSphere(J){if(J.radius<0)return!1;return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let Q=J.normal.dot(this.direction);if(Q===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/Q;return Z>=0?Z:null}intersectPlane(J,Q){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,Q)}intersectsPlane(J){let Q=J.distanceToPoint(this.origin);if(Q===0)return!0;if(J.normal.dot(this.direction)*Q<0)return!0;return!1}intersectBox(J,Q){let Z,K,W,H,Y,$,X=1/this.direction.x,U=1/this.direction.y,N=1/this.direction.z,E=this.origin;if(X>=0)Z=(J.min.x-E.x)*X,K=(J.max.x-E.x)*X;else Z=(J.max.x-E.x)*X,K=(J.min.x-E.x)*X;if(U>=0)W=(J.min.y-E.y)*U,H=(J.max.y-E.y)*U;else W=(J.max.y-E.y)*U,H=(J.min.y-E.y)*U;if(Z>H||W>K)return null;if(W>Z||isNaN(Z))Z=W;if(H<K||isNaN(K))K=H;if(N>=0)Y=(J.min.z-E.z)*N,$=(J.max.z-E.z)*N;else Y=(J.max.z-E.z)*N,$=(J.min.z-E.z)*N;if(Z>$||Y>K)return null;if(Y>Z||Z!==Z)Z=Y;if($<K||K!==K)K=$;if(K<0)return null;return this.at(Z>=0?Z:K,Q)}intersectsBox(J){return this.intersectBox(J,D9)!==null}intersectTriangle(J,Q,Z,K,W){let H=this.origin,Y=this.direction,$=Y.x,X=Y.y,U=Y.z,N=J.x-H.x,E=J.y-H.y,G=J.z-H.z,O=Q.x-H.x,R=Q.y-H.y,B=Q.z-H.z,F=Z.x-H.x,q=Z.y-H.y,I=Z.z-H.z,z=Math.abs($),_=Math.abs(X),P=Math.abs(U),A,D,M,w,f,C,y,l,T,c,r,p;if(z>=_&&z>=P)if(M=$,C=N,T=O,p=F,$>=0)A=X,D=U,w=E,f=G,y=R,l=B,c=q,r=I;else A=U,D=X,w=G,f=E,y=B,l=R,c=I,r=q;else if(_>=P)if(M=X,C=E,T=R,p=q,X>=0)A=U,D=$,w=G,f=N,y=B,l=O,c=I,r=F;else A=$,D=U,w=N,f=G,y=O,l=B,c=F,r=I;else if(M=U,C=G,T=B,p=I,U>=0)A=$,D=X,w=N,f=E,y=O,l=R,c=F,r=q;else A=X,D=$,w=E,f=N,y=R,l=O,c=q,r=F;if(M===0)return null;let X0=A/M,n=D/M,Z0=1/M,U0=w-X0*C,_0=f-n*C,x=y-X0*T,t=l-n*T,Q0=c-X0*p,H0=r-n*p,Y0=Q0*t-H0*x,i=U0*H0-_0*Q0,G0=x*_0-t*U0;if(K){if(Y0<0||i<0||G0<0)return null}else if((Y0<0||i<0||G0<0)&&(Y0>0||i>0||G0>0))return null;let B0=Y0+i+G0;if(B0===0)return null;let D0=Z0*(Y0*C+i*T+G0*p);if(B0>0?D0<0:D0>0)return null;return this.at(D0/B0,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class a8 extends o9{constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new D8,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapRotation.copy(J.envMapRotation),this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var NW=new t0,l9=new Z6,P6=new y9,EW=new h,k6=new h,C6=new h,T6=new h,tQ=new h,w6=new h,qW=new h,S6=new h;class kJ extends O8{constructor(J=new Z8,Q=new a8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,H=K.length;W<H;W++){let Y=K[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}getVertexPosition(J,Q){let Z=this.geometry,K=Z.attributes.position,W=Z.morphAttributes.position,H=Z.morphTargetsRelative;Q.fromBufferAttribute(K,J);let Y=this.morphTargetInfluences;if(W&&Y){w6.set(0,0,0);for(let $=0,X=W.length;$<X;$++){let U=Y[$],N=W[$];if(U===0)continue;if(tQ.fromBufferAttribute(N,J),H)w6.addScaledVector(tQ,U);else w6.addScaledVector(tQ.sub(Q),U)}Q.add(w6)}return Q}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.material,W=this.matrixWorld;if(K===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(P6.copy(Z.boundingSphere),P6.applyMatrix4(W),l9.copy(J.ray).recast(J.near),P6.containsPoint(l9.origin)===!1){if(l9.intersectSphere(P6,EW)===null)return;if(l9.origin.distanceToSquared(EW)>(J.far-J.near)**2)return}if(NW.copy(W).invert(),l9.copy(J.ray).applyMatrix4(NW),Z.boundingBox!==null){if(l9.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,Q,l9)}_computeIntersections(J,Q,Z){let K,W=this.geometry,H=this.material,Y=W.index,$=W.attributes.position,X=W.attributes.uv,U=W.attributes.uv1,N=W.attributes.normal,E=W.groups,G=W.drawRange;if(Y!==null)if(Array.isArray(H))for(let O=0,R=E.length;O<R;O++){let B=E[O],F=H[B.materialIndex],q=Math.max(B.start,G.start),I=Math.min(Y.count,Math.min(B.start+B.count,G.start+G.count));for(let z=q,_=I;z<_;z+=3){let P=Y.getX(z),A=Y.getX(z+1),D=Y.getX(z+2);if(K=j6(this,F,J,Z,X,U,N,P,A,D),K)K.faceIndex=Math.floor(z/3),K.face.materialIndex=B.materialIndex,Q.push(K)}}else{let O=Math.max(0,G.start),R=Math.min(Y.count,G.start+G.count);for(let B=O,F=R;B<F;B+=3){let q=Y.getX(B),I=Y.getX(B+1),z=Y.getX(B+2);if(K=j6(this,H,J,Z,X,U,N,q,I,z),K)K.faceIndex=Math.floor(B/3),Q.push(K)}}else if($!==void 0)if(Array.isArray(H))for(let O=0,R=E.length;O<R;O++){let B=E[O],F=H[B.materialIndex],q=Math.max(B.start,G.start),I=Math.min($.count,Math.min(B.start+B.count,G.start+G.count));for(let z=q,_=I;z<_;z+=3){let P=z,A=z+1,D=z+2;if(K=j6(this,F,J,Z,X,U,N,P,A,D),K)K.faceIndex=Math.floor(z/3),K.face.materialIndex=B.materialIndex,Q.push(K)}}else{let O=Math.max(0,G.start),R=Math.min($.count,G.start+G.count);for(let B=O,F=R;B<F;B+=3){let q=B,I=B+1,z=B+2;if(K=j6(this,H,J,Z,X,U,N,q,I,z),K)K.faceIndex=Math.floor(B/3),Q.push(K)}}}}function w$(J,Q,Z,K,W,H,Y,$){let X;if(Q.side===1)X=K.intersectTriangle(Y,H,W,!0,$);else X=K.intersectTriangle(W,H,Y,Q.side===0,$);if(X===null)return null;S6.copy($),S6.applyMatrix4(J.matrixWorld);let U=Z.ray.origin.distanceTo(S6);if(U<Z.near||U>Z.far)return null;return{distance:U,point:S6.clone(),object:J}}function j6(J,Q,Z,K,W,H,Y,$,X,U){J.getVertexPosition($,k6),J.getVertexPosition(X,C6),J.getVertexPosition(U,T6);let N=w$(J,Q,Z,K,k6,C6,T6,qW);if(N){let E=new h;if(f8.getBarycoord(qW,k6,C6,T6,E),W)N.uv=f8.getInterpolatedAttribute(W,$,X,U,E,new l0);if(H)N.uv1=f8.getInterpolatedAttribute(H,$,X,U,E,new l0);if(Y){if(N.normal=f8.getInterpolatedAttribute(Y,$,X,U,E,new h),N.normal.dot(K.direction)>0)N.normal.multiplyScalar(-1)}let G={a:$,b:X,c:U,normal:new h,materialIndex:0};f8.getNormal(k6,C6,T6,G.normal),N.face=G,N.barycoord=E}return N}class a9 extends pJ{constructor(J=null,Q=1,Z=1,K,W,H,Y,$,X=1003,U=1003,N,E){super(null,H,Y,$,X,U,K,W,N,E);this.isDataTexture=!0,this.image={data:J,width:Q,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var d9=new y9,S$=new l0(0.5,0.5),v6=new h;class b8{constructor(J=new y8,Q=new y8,Z=new y8,K=new y8,W=new y8,H=new y8){this.planes=[J,Q,Z,K,W,H]}set(J,Q,Z,K,W,H){let Y=this.planes;return Y[0].copy(J),Y[1].copy(Q),Y[2].copy(Z),Y[3].copy(K),Y[4].copy(W),Y[5].copy(H),this}copy(J){let Q=this.planes;for(let Z=0;Z<6;Z++)Q[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,Q=2000,Z=!1){let K=this.planes,W=J.elements,H=W[0],Y=W[1],$=W[2],X=W[3],U=W[4],N=W[5],E=W[6],G=W[7],O=W[8],R=W[9],B=W[10],F=W[11],q=W[12],I=W[13],z=W[14],_=W[15];if(K[0].setComponents(X-H,G-U,F-O,_-q).normalize(),K[1].setComponents(X+H,G+U,F+O,_+q).normalize(),K[2].setComponents(X+Y,G+N,F+R,_+I).normalize(),K[3].setComponents(X-Y,G-N,F-R,_-I).normalize(),Z)K[4].setComponents($,E,B,z).normalize(),K[5].setComponents(X-$,G-E,F-B,_-z).normalize();else if(K[4].setComponents(X-$,G-E,F-B,_-z).normalize(),Q===2000)K[5].setComponents(X+$,G+E,F+B,_+z).normalize();else if(Q===2001)K[5].setComponents($,E,B,z).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+Q);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();d9.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let Q=J.geometry;if(Q.boundingSphere===null)Q.computeBoundingSphere();d9.copy(Q.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(d9)}intersectsSprite(J){d9.center.set(0,0,0);let Q=S$.distanceTo(J.center);return d9.radius=0.7071067811865476+Q,d9.applyMatrix4(J.matrixWorld),this.intersectsSphere(d9)}intersectsSphere(J){let Q=this.planes,Z=J.center,K=-J.radius;for(let W=0;W<6;W++)if(Q[W].distanceToPoint(Z)<K)return!1;return!0}intersectsBox(J){let Q=this.planes;for(let Z=0;Z<6;Z++){let K=Q[Z];if(v6.x=K.normal.x>0?J.max.x:J.min.x,v6.y=K.normal.y>0?J.max.y:J.min.y,v6.z=K.normal.z>0?J.max.z:J.min.z,K.distanceToPoint(v6)<0)return!1}return!0}containsPoint(J){let Q=this.planes;for(let Z=0;Z<6;Z++)if(Q[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}var FW=new t0;class XQ{constructor(){this.coordinateSystem=2000,this._frustums=[],this._count=0}setFromArrayCamera(J){let Q=J.cameras,Z=this._frustums;for(let K=0;K<Q.length;K++){let W=Q[K];if(FW.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),Z[K]===void 0)Z[K]=new b8;Z[K].setFromProjectionMatrix(FW,W.coordinateSystem,W.reversedDepth)}return this._count=Q.length,this}getFrustum(J){return this._frustums[J]}intersectsObject(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsObject(J))return!0;return!1}intersectsSprite(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSprite(J))return!0;return!1}intersectsSphere(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsSphere(J))return!0;return!1}intersectsBox(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].intersectsBox(J))return!0;return!1}containsPoint(J){let Q=this._frustums;for(let Z=0;Z<this._count;Z++)if(Q[Z].containsPoint(J))return!0;return!1}copy(J){this.coordinateSystem=J.coordinateSystem;let Q=this._frustums,Z=J._frustums;for(let K=0;K<J._count;K++){if(Q[K]===void 0)Q[K]=new b8;Q[K].copy(Z[K])}return this._count=J._count,this}clone(){return new XQ().copy(this)}}class YK extends o9{constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $J(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var m6=new h,l6=new h,OW=new t0,u7=new Z6,y6=new y9,eQ=new h,DW=new h;class $K extends O8{constructor(J=new Z8,Q=new YK){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=Q,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(J,Q){if(super.copy(J,Q),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();else this.morphTargetInfluences=void 0;if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);else this.morphTargetDictionary=void 0;return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[0];for(let K=1,W=Q.count;K<W;K++)m6.fromBufferAttribute(Q,K-1),l6.fromBufferAttribute(Q,K),Z[K]=Z[K-1],Z[K]+=m6.distanceTo(l6);J.setAttribute("lineDistance",new yJ(Z,1))}else m0("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(J){return J.intersectsObject(this)}raycast(J,Q){let Z=this.geometry,K=this.matrixWorld,W=J.params.Line.threshold,H=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(y6.copy(Z.boundingSphere),y6.applyMatrix4(K),y6.radius+=W,J.ray.intersectsSphere(y6)===!1)return;OW.copy(K).invert(),u7.copy(J.ray).applyMatrix4(OW);let Y=W/((this.scale.x+this.scale.y+this.scale.z)/3),$=Y*Y,X=this.isLineSegments?2:1,U=Z.index,E=Z.attributes.position;if(U!==null){let G=Math.max(0,H.start),O=Math.min(U.count,H.start+H.count);for(let R=G,B=O-1;R<B;R+=X){let F=U.getX(R),q=U.getX(R+1),I=f6(this,J,u7,$,F,q,R);if(I)Q.push(I)}if(this.isLineLoop){let R=U.getX(O-1),B=U.getX(G),F=f6(this,J,u7,$,R,B,O-1);if(F)Q.push(F)}}else{let G=Math.max(0,H.start),O=Math.min(E.count,H.start+H.count);for(let R=G,B=O-1;R<B;R+=X){let F=f6(this,J,u7,$,R,R+1,R);if(F)Q.push(F)}if(this.isLineLoop){let R=f6(this,J,u7,$,O-1,G,O-1);if(R)Q.push(R)}}}updateMorphTargets(){let Q=this.geometry.morphAttributes,Z=Object.keys(Q);if(Z.length>0){let K=Q[Z[0]];if(K!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,H=K.length;W<H;W++){let Y=K[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}}function f6(J,Q,Z,K,W,H,Y){let $=J.geometry.attributes.position;if(m6.fromBufferAttribute($,W),l6.fromBufferAttribute($,H),Z.distanceSqToSegment(m6,l6,eQ,DW)>K)return;eQ.applyMatrix4(J.matrixWorld);let U=Q.ray.origin.distanceTo(eQ);if(U<Q.near||U>Q.far)return;return{distance:U,point:DW.clone().applyMatrix4(J.matrixWorld),index:Y,face:null,faceIndex:null,barycoord:null,object:J}}var RW=new h,MW=new h;class UQ extends $K{constructor(J,Q){super(J,Q);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let Q=J.attributes.position,Z=[];for(let K=0,W=Q.count;K<W;K+=2)RW.fromBufferAttribute(Q,K),MW.fromBufferAttribute(Q,K+1),Z[K]=K===0?0:Z[K-1],Z[K+1]=Z[K]+RW.distanceTo(MW);J.setAttribute("lineDistance",new yJ(Z,1))}else m0("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class GQ extends pJ{constructor(J=[],Q=301,Z,K,W,H,Y,$,X,U){super(J,Q,Z,K,W,H,Y,$,X,U);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class NQ extends pJ{constructor(J,Q,Z,K,W,H,Y,$,X){super(J,Q,Z,K,W,H,Y,$,X);this.isCanvasTexture=!0,this.needsUpdate=!0}}class x8 extends pJ{constructor(J,Q,Z=1014,K,W,H,Y=1003,$=1003,X,U=1026,N=1){if(U!==1026&&U!==1027)throw Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let E={width:J,height:Q,depth:N};super(E,K,W,H,Y,$,U,Z,X);this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.source=new t7(Object.assign({},J.image)),this.compareFunction=J.compareFunction,this}toJSON(J){let Q=super.toJSON(J);return Q.compareFunction=this.compareFunction,Q}}class EQ extends x8{constructor(J,Q=1014,Z=301,K,W,H=1003,Y=1003,$,X=1026){let U={width:J,height:J,depth:1},N=[U,U,U,U,U,U];super(J,J,Q,Z,K,W,H,Y,$,X);this.image=N,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(J){this.image=J}}class qQ extends pJ{constructor(J=null){super();this.sourceTexture=J,this.isExternalTexture=!0}copy(J){return super.copy(J),this.sourceTexture=J.sourceTexture,this}}class C8 extends Z8{constructor(J=1,Q=1,Z=1,K=1,W=1,H=1){super();this.type="BoxGeometry",this.parameters={width:J,height:Q,depth:Z,widthSegments:K,heightSegments:W,depthSegments:H};let Y=this;K=Math.floor(K),W=Math.floor(W),H=Math.floor(H);let $=[],X=[],U=[],N=[],E=0,G=0;O("z","y","x",-1,-1,Z,Q,J,H,W,0),O("z","y","x",1,-1,Z,Q,-J,H,W,1),O("x","z","y",1,1,J,Z,Q,K,H,2),O("x","z","y",1,-1,J,Z,-Q,K,H,3),O("x","y","z",1,-1,J,Q,Z,K,W,4),O("x","y","z",-1,-1,J,Q,-Z,K,W,5),this.setIndex($),this.setAttribute("position",new yJ(X,3)),this.setAttribute("normal",new yJ(U,3)),this.setAttribute("uv",new yJ(N,2));function O(R,B,F,q,I,z,_,P,A,D,M){let w=z/A,f=_/D,C=z/2,y=_/2,l=P/2,T=A+1,c=D+1,r=0,p=0,X0=new h;for(let n=0;n<c;n++){let Z0=n*f-y;for(let U0=0;U0<T;U0++){let _0=U0*w-C;X0[R]=_0*q,X0[B]=Z0*I,X0[F]=l,X.push(X0.x,X0.y,X0.z),X0[R]=0,X0[B]=0,X0[F]=P>0?1:-1,U.push(X0.x,X0.y,X0.z),N.push(U0/A),N.push(1-n/D),r+=1}}for(let n=0;n<D;n++)for(let Z0=0;Z0<A;Z0++){let U0=E+Z0+T*n,_0=E+Z0+T*(n+1),x=E+(Z0+1)+T*(n+1),t=E+(Z0+1)+T*n;$.push(U0,_0,t),$.push(_0,x,t),p+=6}Y.addGroup(G,p,M),G+=p,E+=r}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new C8(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}class K6 extends Z8{constructor(J=1,Q=1,Z=1,K=32,W=1,H=!1,Y=0,$=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:Q,height:Z,radialSegments:K,heightSegments:W,openEnded:H,thetaStart:Y,thetaLength:$};let X=this;K=Math.floor(K),W=Math.floor(W);let U=[],N=[],E=[],G=[],O=0,R=[],B=Z/2,F=0;if(q(),H===!1){if(J>0)I(!0);if(Q>0)I(!1)}this.setIndex(U),this.setAttribute("position",new yJ(N,3)),this.setAttribute("normal",new yJ(E,3)),this.setAttribute("uv",new yJ(G,2));function q(){let z=new h,_=new h,P=0,A=(Q-J)/Z;for(let D=0;D<=W;D++){let M=[],w=D/W,f=w*(Q-J)+J;for(let C=0;C<=K;C++){let y=C/K,l=y*$+Y,T=Math.sin(l),c=Math.cos(l);_.x=f*T,_.y=-w*Z+B,_.z=f*c,N.push(_.x,_.y,_.z),z.set(T,A,c).normalize(),E.push(z.x,z.y,z.z),G.push(y,1-w),M.push(O++)}R.push(M)}for(let D=0;D<K;D++)for(let M=0;M<W;M++){let w=R[M][D],f=R[M+1][D],C=R[M+1][D+1],y=R[M][D+1];if(J>0||M!==0)U.push(w,f,y),P+=3;if(Q>0||M!==W-1)U.push(f,C,y),P+=3}X.addGroup(F,P,0),F+=P}function I(z){let _=O,P=new l0,A=new h,D=0,M=z===!0?J:Q,w=z===!0?1:-1;for(let C=1;C<=K;C++)N.push(0,B*w,0),E.push(0,w,0),G.push(0.5,0.5),O++;let f=O;for(let C=0;C<=K;C++){let l=C/K*$+Y,T=Math.cos(l),c=Math.sin(l);A.x=M*c,A.y=B*w,A.z=M*T,N.push(A.x,A.y,A.z),E.push(0,w,0),P.x=T*0.5+0.5,P.y=c*0.5*w+0.5,G.push(P.x,P.y),O++}for(let C=0;C<K;C++){let y=_+C,l=f+C;if(z===!0)U.push(l,l+1,y);else U.push(l+1,l,y);D+=3}X.addGroup(F,D,z===!0?1:2),F+=D}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new K6(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class W6 extends Z8{constructor(J=[new l0(0,-0.5),new l0(0.5,0),new l0(0,0.5)],Q=12,Z=0,K=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:Q,phiStart:Z,phiLength:K},Q=Math.floor(Q),K=JJ(K,0,Math.PI*2);let W=[],H=[],Y=[],$=[],X=[],U=1/Q,N=new h,E=new l0,G=new h,O=new h,R=new h,B=0,F=0;for(let q=0;q<=J.length-1;q++)switch(q){case 0:B=J[q+1].x-J[q].x,F=J[q+1].y-J[q].y,G.x=F*1,G.y=-B,G.z=F*0,R.copy(G),G.normalize(),$.push(G.x,G.y,G.z);break;case J.length-1:R.normalize(),$.push(R.x,R.y,R.z);break;default:B=J[q+1].x-J[q].x,F=J[q+1].y-J[q].y,G.x=F*1,G.y=-B,G.z=F*0,O.copy(G),G.x+=R.x,G.y+=R.y,G.z+=R.z,G.normalize(),$.push(G.x,G.y,G.z),R.copy(O)}for(let q=0;q<=Q;q++){let I=Z+q*U*K,z=Math.sin(I),_=Math.cos(I);for(let P=0;P<=J.length-1;P++){N.x=J[P].x*z,N.y=J[P].y,N.z=J[P].x*_,H.push(N.x,N.y,N.z),E.x=q/Q,E.y=P/(J.length-1),Y.push(E.x,E.y);let A=$[3*P+0]*z,D=$[3*P+1],M=$[3*P+0]*_;X.push(A,D,M)}}for(let q=0;q<Q;q++)for(let I=0;I<J.length-1;I++){let z=I+q*J.length,_=z,P=z+J.length,A=z+J.length+1,D=z+1;W.push(_,P,D),W.push(A,D,P)}this.setIndex(W),this.setAttribute("position",new yJ(H,3)),this.setAttribute("uv",new yJ(Y,2)),this.setAttribute("normal",new yJ(X,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new W6(J.points,J.segments,J.phiStart,J.phiLength)}}class r8 extends Z8{constructor(J=1,Q=1,Z=1,K=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:Q,widthSegments:Z,heightSegments:K};let W=J/2,H=Q/2,Y=Math.floor(Z),$=Math.floor(K),X=Y+1,U=$+1,N=J/Y,E=Q/$,G=[],O=[],R=[],B=[];for(let F=0;F<U;F++){let q=F*E-H;for(let I=0;I<X;I++){let z=I*N-W;O.push(z,-q,0),R.push(0,0,1),B.push(I/Y),B.push(1-F/$)}}for(let F=0;F<$;F++)for(let q=0;q<Y;q++){let I=q+X*F,z=q+X*(F+1),_=q+1+X*(F+1),P=q+1+X*F;G.push(I,z,P),G.push(z,_,P)}this.setIndex(G),this.setAttribute("position",new yJ(O,3)),this.setAttribute("normal",new yJ(R,3)),this.setAttribute("uv",new yJ(B,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r8(J.width,J.height,J.widthSegments,J.heightSegments)}}function r9(J){let Q={};for(let Z in J){Q[Z]={};for(let K in J[Z]){let W=J[Z][K];if(LW(W))if(W.isRenderTargetTexture)m0("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),Q[Z][K]=null;else Q[Z][K]=W.clone();else if(Array.isArray(W))if(LW(W[0])){let H=[];for(let Y=0,$=W.length;Y<$;Y++)H[Y]=W[Y].clone();Q[Z][K]=H}else Q[Z][K]=W.slice();else Q[Z][K]=W}}return Q}function N8(J){let Q={};for(let Z=0;Z<J.length;Z++){let K=r9(J[Z]);for(let W in K)Q[W]=K[W]}return Q}function LW(J){return J&&(J.isColor||J.isMatrix3||J.isMatrix4||J.isVector2||J.isVector3||J.isVector4||J.isTexture||J.isQuaternion)}function j$(J){let Q=[];for(let Z=0;Z<J.length;Z++)Q.push(J[Z].clone());return Q}function XK(J){let Q=J.getRenderTarget();if(Q===null)return J.outputColorSpace;if(Q.isXRRenderTarget===!0)return Q.texture.colorSpace;return WJ.workingColorSpace}var PH={clone:r9,merge:N8},v$=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y$=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class fJ extends o9{constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v$,this.fragmentShader=y$,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=r9(J.uniforms),this.uniformsGroups=j$(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this.defaultAttributeValues=Object.assign({},J.defaultAttributeValues),this.index0AttributeName=J.index0AttributeName,this.uniformsNeedUpdate=J.uniformsNeedUpdate,this}toJSON(J){let Q=super.toJSON(J);Q.glslVersion=this.glslVersion,Q.uniforms={};for(let K in this.uniforms){let H=this.uniforms[K].value;if(H&&H.isTexture)Q.uniforms[K]={type:"t",value:H.toJSON(J).uuid};else if(H&&H.isColor)Q.uniforms[K]={type:"c",value:H.getHex()};else if(H&&H.isVector2)Q.uniforms[K]={type:"v2",value:H.toArray()};else if(H&&H.isVector3)Q.uniforms[K]={type:"v3",value:H.toArray()};else if(H&&H.isVector4)Q.uniforms[K]={type:"v4",value:H.toArray()};else if(H&&H.isMatrix3)Q.uniforms[K]={type:"m3",value:H.toArray()};else if(H&&H.isMatrix4)Q.uniforms[K]={type:"m4",value:H.toArray()};else Q.uniforms[K]={value:H}}if(Object.keys(this.defines).length>0)Q.defines=this.defines;Q.vertexShader=this.vertexShader,Q.fragmentShader=this.fragmentShader,Q.lights=this.lights,Q.clipping=this.clipping;let Z={};for(let K in this.extensions)if(this.extensions[K]===!0)Z[K]=!0;if(Object.keys(Z).length>0)Q.extensions=Z;return Q}fromJSON(J,Q){if(super.fromJSON(J,Q),J.uniforms!==void 0)for(let Z in J.uniforms){let K=J.uniforms[Z];switch(this.uniforms[Z]={},K.type){case"t":this.uniforms[Z].value=Q[K.value]||null;break;case"c":this.uniforms[Z].value=new $J().setHex(K.value);break;case"v2":this.uniforms[Z].value=new l0().fromArray(K.value);break;case"v3":this.uniforms[Z].value=new h().fromArray(K.value);break;case"v4":this.uniforms[Z].value=new RJ().fromArray(K.value);break;case"m3":this.uniforms[Z].value=new u0().fromArray(K.value);break;case"m4":this.uniforms[Z].value=new t0().fromArray(K.value);break;default:this.uniforms[Z].value=K.value}}if(J.defines!==void 0)this.defines=J.defines;if(J.vertexShader!==void 0)this.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)this.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)this.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let Z in J.extensions)this.extensions[Z]=J.extensions[Z];if(J.lights!==void 0)this.lights=J.lights;if(J.clipping!==void 0)this.clipping=J.clipping;return this}}class UK extends fJ{constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class GK extends o9{constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class NK extends o9{constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}function D7(J,Q){if(!J||J.constructor===Q)return J;if(typeof Q.BYTES_PER_ELEMENT==="number")return new Q(J);return Array.prototype.slice.call(J)}function b6(J){return J!==void 0&&J.inTangents!==void 0&&J.outTangents!==void 0}class t9{constructor(J,Q,Z,K){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=K!==void 0?K:new Q.constructor(Z),this.sampleValues=Q,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let Q=this.parameterPositions,Z=this._cachedIndex,K=Q[Z],W=Q[Z-1];Z:{J:{let H;Q:{K:if(!(J<K)){for(let Y=Z+2;;){if(K===void 0){if(J<W)break K;return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===Y)break;if(W=K,K=Q[++Z],J<K)break J}H=Q.length;break Q}if(!(J>=W)){let Y=Q[1];if(J<Y)Z=2,W=Y;for(let $=Z-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===$)break;if(K=W,W=Q[--Z-1],J>=W)break J}H=Z,Z=0;break Q}break Z}while(Z<H){let Y=Z+H>>>1;if(J<Q[Y])H=Y;else Z=Y+1}if(K=Q[Z],W=Q[Z-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(K===void 0)return Z=Q.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,W,K)}return this.interpolate_(Z,W,J,K)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let Q=this.resultBuffer,Z=this.sampleValues,K=this.valueSize,W=J*K;for(let H=0;H!==K;++H)Q[H]=Z[W+H];return Q}interpolate_(){throw Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class EK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,Q,Z){let K=this.parameterPositions,W=J-2,H=J+1,Y=K[W],$=K[H];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Y=2*Q-Z;break;case 2402:W=K.length-2,Y=Q+K[W]-K[W+1];break;default:W=J,Y=Z}if($===void 0)switch(this.getSettings_().endingEnd){case 2401:H=J,$=2*Z-Q;break;case 2402:H=1,$=Z+K[1]-K[0];break;default:H=J-1,$=Q}let X=(Z-Q)*0.5,U=this.valueSize;this._weightPrev=X/(Q-Y),this._weightNext=X/($-Z),this._offsetPrev=W*U,this._offsetNext=H*U}interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=J*Y,X=$-Y,U=this._offsetPrev,N=this._offsetNext,E=this._weightPrev,G=this._weightNext,O=(Z-Q)/(K-Q),R=O*O,B=R*O,F=-E*B+2*E*R-E*O,q=(1+E)*B+(-1.5-2*E)*R+(-0.5+E)*O+1,I=(-1-G)*B+(1.5+G)*R+0.5*O,z=G*B-G*R;for(let _=0;_!==Y;++_)W[_]=F*H[U+_]+q*H[X+_]+I*H[$+_]+z*H[N+_];return W}}class qK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=J*Y,X=$-Y,U=(Z-Q)/(K-Q),N=1-U;for(let E=0;E!==Y;++E)W[E]=H[X+E]*N+H[$+E]*U;return W}}class FK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J){return this.copySampleValue_(J-1)}}class OK extends t9{interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=J*Y,X=$-Y,U=this.inTangents,N=this.outTangents;if(!U||!N){let O=(Z-Q)/(K-Q),R=1-O;for(let B=0;B!==Y;++B)W[B]=H[X+B]*R+H[$+B]*O;return W}let E=Y*2,G=J-1;for(let O=0;O!==Y;++O){let R=H[X+O],B=H[$+O],F=G*E+O*2,q=N[F],I=N[F+1],z=J*E+O*2,_=U[z],P=U[z+1],A=b$(Z,Q,q,_,K);W[O]=kH(A,R,I,P,B)}return W}}function kH(J,Q,Z,K,W){let H=1-J;return H*H*H*Q+3*H*H*J*Z+3*H*J*J*K+J*J*J*W}function f$(J,Q,Z,K,W){let H=1-J;return 3*H*H*(Z-Q)+6*H*J*(K-Z)+3*J*J*(W-K)}function b$(J,Q,Z,K,W){let H=(J-Q)/(W-Q);for(let Y=0;Y<8;Y++){let $=kH(H,Q,Z,K,W)-J;if(Math.abs($)<0.0000000001)break;let X=f$(H,Q,Z,K,W);if(Math.abs(X)<0.0000000001)break;H=Math.max(0,Math.min(1,H-$/X))}return H}class g8{constructor(J,Q,Z,K){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if(Q===void 0||Q.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=D7(Q,this.TimeBufferType),this.values=D7(Z,this.ValueBufferType),this.setInterpolation(K||this.DefaultInterpolation)}static toJSON(J){let Q=J.constructor,Z;if(Q.toJSON!==this.toJSON)Z=Q.toJSON(J);else{Z={name:J.name,times:D7(J.times,Array),values:D7(J.values,Array)};let K=J.getInterpolation();if(K!==J.DefaultInterpolation)Z.interpolation=K;if(b6(J.settings))Z.settings={inTangents:D7(J.settings.inTangents,Array),outTangents:D7(J.settings.outTangents,Array)}}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new FK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new qK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new EK(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodBezier(J){let Q=new OK(this.times,this.values,this.getValueSize(),J);if(this.settings)Q.inTangents=this.settings.inTangents,Q.outTangents=this.settings.outTangents;return Q}setInterpolation(J){let Q;switch(J){case 2300:Q=this.InterpolantFactoryMethodDiscrete;break;case 2301:Q=this.InterpolantFactoryMethodLinear;break;case 2302:Q=this.InterpolantFactoryMethodSmooth;break;case 2303:Q=this.InterpolantFactoryMethodBezier;break}if(Q===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return m0("KeyframeTrack:",Z),this}return this.createInterpolant=Q,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]+=J;if(b6(this.settings))VW(this.settings.inTangents,J),VW(this.settings.outTangents,J)}return this}scale(J){if(J!==1){let Q=this.times;for(let Z=0,K=Q.length;Z!==K;++Z)Q[Z]*=J;if(b6(this.settings))BW(this.settings.inTangents,J),BW(this.settings.outTangents,J)}return this}trim(J,Q){let Z=this.times,K=Z.length,W=0,H=K-1;while(W!==K&&Z[W]<J)++W;while(H!==-1&&Z[H]>Q)--H;if(++H,W!==0||H!==K){if(W>=H)H=Math.max(H,1),W=H-1;let Y=this.getValueSize();this.times=Z.slice(W,H),this.values=this.values.slice(W*Y,H*Y)}return this}validate(){let J=!0,Q=this.getValueSize();if(Q-Math.floor(Q)!==0)d0("KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,K=this.values,W=Z.length;if(W===0)d0("KeyframeTrack: Track is empty.",this),J=!1;let H=null;for(let Y=0;Y!==W;Y++){let $=Z[Y];if(typeof $==="number"&&isNaN($)){d0("KeyframeTrack: Time is not a valid number.",this,Y,$),J=!1;break}if(H!==null&&H>$){d0("KeyframeTrack: Out of order keys.",this,Y,$,H),J=!1;break}H=$}if(K!==void 0){if(N$(K))for(let Y=0,$=K.length;Y!==$;++Y){let X=K[Y];if(isNaN(X)){d0("KeyframeTrack: Value is not a valid number.",this,Y,X),J=!1;break}}}return J}optimize(){let J=this.times.slice(),Q=this.values.slice(),Z=this.getValueSize(),K=this.getInterpolation()===2302,W=J.length-1,H=1;for(let Y=1;Y<W;++Y){let $=!1,X=J[Y],U=J[Y+1];if(X!==U&&(Y!==1||X!==J[0]))if(!K){let N=Y*Z,E=N-Z,G=N+Z;for(let O=0;O!==Z;++O){let R=Q[N+O];if(R!==Q[E+O]||R!==Q[G+O]){$=!0;break}}}else $=!0;if($){if(Y!==H){J[H]=J[Y];let N=Y*Z,E=H*Z;for(let G=0;G!==Z;++G)Q[E+G]=Q[N+G]}++H}}if(W>0){J[H]=J[W];for(let Y=W*Z,$=H*Z,X=0;X!==Z;++X)Q[$+X]=Q[Y+X];++H}if(H!==J.length)this.times=J.slice(0,H),this.values=Q.slice(0,H*Z);else this.times=J,this.values=Q;return this}clone(){let J=this.times.slice(),Q=this.values.slice(),K=new this.constructor(this.name,J,Q);if(K.createInterpolant=this.createInterpolant,b6(this.settings))K.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()};return K}}function VW(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]+=Q}function BW(J,Q){for(let Z=0,K=J.length;Z!==K;Z+=2)J[Z]*=Q}g8.prototype.ValueTypeName="";g8.prototype.TimeBufferType=Float32Array;g8.prototype.ValueBufferType=Float32Array;g8.prototype.DefaultInterpolation=2301;class e9 extends g8{constructor(J,Q,Z){super(J,Q,Z)}}e9.prototype.ValueTypeName="bool";e9.prototype.ValueBufferType=Array;e9.prototype.DefaultInterpolation=2300;e9.prototype.InterpolantFactoryMethodLinear=void 0;e9.prototype.InterpolantFactoryMethodSmooth=void 0;class DK extends g8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}DK.prototype.ValueTypeName="color";class RK extends g8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}RK.prototype.ValueTypeName="number";class MK extends t9{constructor(J,Q,Z,K){super(J,Q,Z,K)}interpolate_(J,Q,Z,K){let W=this.resultBuffer,H=this.sampleValues,Y=this.valueSize,$=(Z-Q)/(K-Q),X=J*Y;for(let U=X+Y;X!==U;X+=4)o8.slerpFlat(W,0,H,X-Y,H,X,$);return W}}class FQ extends g8{constructor(J,Q,Z,K){super(J,Q,Z,K)}InterpolantFactoryMethodLinear(J){return new MK(this.times,this.values,this.getValueSize(),J)}}FQ.prototype.ValueTypeName="quaternion";FQ.prototype.InterpolantFactoryMethodSmooth=void 0;class J7 extends g8{constructor(J,Q,Z){super(J,Q,Z)}}J7.prototype.ValueTypeName="string";J7.prototype.ValueBufferType=Array;J7.prototype.DefaultInterpolation=2300;J7.prototype.InterpolantFactoryMethodLinear=void 0;J7.prototype.InterpolantFactoryMethodSmooth=void 0;class LK extends g8{constructor(J,Q,Z,K){super(J,Q,Z,K)}}LK.prototype.ValueTypeName="vector";var g6={enabled:!1,files:{},add:function(J,Q){if(this.enabled===!1)return;if(IW(J))return;this.files[J]=Q},get:function(J){if(this.enabled===!1)return;if(IW(J))return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};function IW(J){try{let Q=J.slice(J.indexOf(":")+1);return new URL(Q).protocol==="blob:"}catch(Q){return!1}}class VK{constructor(J,Q,Z){let K=this,W=!1,H=0,Y=0,$=void 0,X=[];this.onStart=void 0,this.onLoad=J,this.onProgress=Q,this.onError=Z,this._abortController=null,this.itemStart=function(U){if(Y++,W===!1){if(K.onStart!==void 0)K.onStart(U,H,Y)}W=!0},this.itemEnd=function(U){if(H++,K.onProgress!==void 0)K.onProgress(U,H,Y);if(H===Y){if(W=!1,K.onLoad!==void 0)K.onLoad()}},this.itemError=function(U){if(K.onError!==void 0)K.onError(U)},this.resolveURL=function(U){if(U=U.normalize("NFC"),$)return $(U);return U},this.setURLModifier=function(U){return $=U,this},this.addHandler=function(U,N){return X.push(U,N),this},this.removeHandler=function(U){let N=X.indexOf(U);if(N!==-1)X.splice(N,2);return this},this.getHandler=function(U){for(let N=0,E=X.length;N<E;N+=2){let G=X[N],O=X[N+1];if(G.global)G.lastIndex=0;if(G.test(U))return O}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){if(!this._abortController)this._abortController=new AbortController;return this._abortController}}var CH=new VK;class H6{constructor(J){if(this.manager=J!==void 0?J:CH,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(J,Q){let Z=this;return new Promise(function(K,W){Z.load(J,K,Q,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}setPriority(J){return this.priority=J,this}setCache(J){return this.cache=J,this}abort(){return this}}H6.DEFAULT_MATERIAL_NAME="__DEFAULT";var R7=new WeakMap;class BK extends H6{constructor(J){super(J)}load(J,Q,Z,K){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,H=g6.get(`image:${J}`);if(H!==void 0){if(H.complete===!0)W.manager.itemStart(J),setTimeout(function(){if(Q)Q(H);W.manager.itemEnd(J)},0);else{let N=R7.get(H);if(N===void 0)N=[],R7.set(H,N);N.push({onLoad:Q,onError:K})}return H}let Y=I7("img");function $(){if(U(),Q)Q(this);let N=R7.get(this)||[];for(let E=0;E<N.length;E++){let G=N[E];if(G.onLoad)G.onLoad(this)}R7.delete(this),W.manager.itemEnd(J)}function X(N){if(U(),K)K(N);g6.remove(`image:${J}`);let E=R7.get(this)||[];for(let G=0;G<E.length;G++){let O=E[G];if(O.onError)O.onError(N)}R7.delete(this),W.manager.itemError(J),W.manager.itemEnd(J)}function U(){Y.removeEventListener("load",$,!1),Y.removeEventListener("error",X,!1)}if(Y.addEventListener("load",$,!1),Y.addEventListener("error",X,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return g6.add(`image:${J}`,Y),W.manager.itemStart(J),Y.fetchPriority=this.priority,Y.src=J,Y}}class OQ extends H6{constructor(J){super(J)}load(J,Q,Z,K){let W=new pJ,H=new BK(this.manager);return H.setPriority(this.priority),H.setCache(this.cache),H.setCrossOrigin(this.crossOrigin),H.setPath(this.path),H.load(J,function(Y){if(W.image=Y,W.needsUpdate=!0,Q!==void 0)Q(W)},Z,K),W}}var h6=new h,x6=new o8,J9=new h;class DQ extends O8{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new t0,this.projectionMatrix=new t0,this.projectionMatrixInverse=new t0,this.coordinateSystem=2000,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(J,Q){return super.copy(J,Q),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.matrixWorld.decompose(h6,x6,J9),J9.x===1&&J9.y===1&&J9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(h6,x6,J9.set(1,1,1)).invert()}updateWorldMatrix(J,Q,Z=!1){if(super.updateWorldMatrix(J,Q,Z),this.matrixWorld.decompose(h6,x6,J9),J9.x===1&&J9.y===1&&J9.z===1)this.matrixWorldInverse.copy(this.matrixWorld).invert();else this.matrixWorldInverse.compose(h6,x6,J9.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}var w9=new h,_W=new l0,zW=new l0;class X8 extends DQ{constructor(J=50,Q=1,Z=0.1,K=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=K,this.focus=10,this.aspect=Q,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let Q=0.5*this.getFilmHeight()/J;this.fov=p6*2*Math.atan(Q),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(jQ*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return p6*2*Math.atan(Math.tan(jQ*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(J,Q,Z){w9.set(-1,-1,0.5).applyMatrix4(this.projectionMatrixInverse),Q.set(w9.x,w9.y).multiplyScalar(-J/w9.z),w9.set(1,1,0.5).applyMatrix4(this.projectionMatrixInverse),Z.set(w9.x,w9.y).multiplyScalar(-J/w9.z)}getViewSize(J,Q){return this.getViewBounds(J,_W,zW),Q.subVectors(zW,_W)}setViewOffset(J,Q,Z,K,W,H){if(this.aspect=J/Q,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=W,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,Q=J*Math.tan(jQ*0.5*this.fov)/this.zoom,Z=2*Q,K=this.aspect*Z,W=-0.5*K,H=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:$,fullHeight:X}=H;W+=H.offsetX*K/$,Q-=H.offsetY*Z/X,K*=H.width/$,Z*=H.height/X}let Y=this.filmOffset;if(Y!==0)W+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+K,Q,Q-Z,J,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.fov=this.fov,Q.object.zoom=this.zoom,Q.object.near=this.near,Q.object.far=this.far,Q.object.focus=this.focus,Q.object.aspect=this.aspect,this.view!==null)Q.object.view=Object.assign({},this.view);return Q.object.filmGauge=this.filmGauge,Q.object.filmOffset=this.filmOffset,Q}}class K9 extends DQ{constructor(J=-1,Q=1,Z=1,K=-1,W=0.1,H=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=Q,this.top=Z,this.bottom=K,this.near=W,this.far=H,this.updateProjectionMatrix()}copy(J,Q){return super.copy(J,Q),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,Q,Z,K,W,H){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=Q,this.view.offsetX=Z,this.view.offsetY=K,this.view.width=W,this.view.height=H,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),Q=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,K=(this.top+this.bottom)/2,W=Z-J,H=Z+J,Y=K+Q,$=K-Q;if(this.view!==null&&this.view.enabled){let X=(this.right-this.left)/this.view.fullWidth/this.zoom,U=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=X*this.view.offsetX,H=W+X*this.view.width,Y-=U*this.view.offsetY,$=Y-U*this.view.height}this.projectionMatrix.makeOrthographic(W,H,Y,$,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let Q=super.toJSON(J);if(Q.object.zoom=this.zoom,Q.object.left=this.left,Q.object.right=this.right,Q.object.top=this.top,Q.object.bottom=this.bottom,Q.object.near=this.near,Q.object.far=this.far,this.view!==null)Q.object.view=Object.assign({},this.view);return Q}}var M7=-90,L7=1;class Q7 extends O8{constructor(J,Q,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let K=new X8(M7,L7,J,Q);K.layers=this.layers,this.add(K);let W=new X8(M7,L7,J,Q);W.layers=this.layers,this.add(W);let H=new X8(M7,L7,J,Q);H.layers=this.layers,this.add(H);let Y=new X8(M7,L7,J,Q);Y.layers=this.layers,this.add(Y);let $=new X8(M7,L7,J,Q);$.layers=this.layers,this.add($);let X=new X8(M7,L7,J,Q);X.layers=this.layers,this.add(X)}updateCoordinateSystem(){let J=this.coordinateSystem,Q=this.children.concat(),[Z,K,W,H,Y,$]=Q;for(let X of Q)this.remove(X);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),K.up.set(0,1,0),K.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),H.up.set(0,0,1),H.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),$.up.set(0,1,0),$.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),K.up.set(0,-1,0),K.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),H.up.set(0,0,-1),H.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),$.up.set(0,-1,0),$.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let X of Q)this.add(X),X.updateMatrixWorld()}update(J,Q){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:K}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,H,Y,$,X,U]=this.children,N=J.getRenderTarget(),E=J.getActiveCubeFace(),G=J.getActiveMipmapLevel(),O=J.xr.enabled;J.xr.enabled=!1;let R=Z.texture.mipmapsAutoUpdate;Z.texture.mipmapsAutoUpdate=!1;let B=!1;if(J.isWebGLRenderer===!0)B=J.state.buffers.depth.getReversed();else B=J.reversedDepthBuffer;if(J.setRenderTarget(Z,0,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,W),J.setRenderTarget(Z,1,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,H),J.setRenderTarget(Z,2,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,Y),J.setRenderTarget(Z,3,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,$),J.setRenderTarget(Z,4,K),B&&J.autoClear===!1)J.clearDepth();if(J.render(Q,X),Z.texture.mipmapsAutoUpdate=R,J.setRenderTarget(Z,5,K),B&&J.autoClear===!1)J.clearDepth();J.render(Q,U),J.setRenderTarget(N,E,G),J.xr.enabled=O,Z.texture.needsPMREMUpdate=!0}}class IK extends X8{constructor(J=[]){super();this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=J,this.perCameraFrustumCulled=!1}}var _K="\\[\\]\\.:\\/",h$=new RegExp("["+_K+"]","g"),zK="[^"+_K+"]",x$="[^"+_K.replace("\\.","")+"]",g$=/((?:WC+[\/:])*)/.source.replace("WC",zK),p$=/(WCOD+)?/.source.replace("WCOD",x$),m$=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zK),l$=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zK),d$=new RegExp("^"+g$+p$+m$+l$+"$"),u$=["material","materials","bones","map"];class TH{constructor(J,Q,Z){let K=Z||FJ.parseTrackName(Q);this._targetGroup=J,this._bindings=J.subscribe_(Q,K)}getValue(J,Q){this.bind();let Z=this._targetGroup.nCachedObjects_,K=this._bindings[Z];if(K!==void 0)K.getValue(J,Q)}setValue(J,Q){let Z=this._bindings;for(let K=this._targetGroup.nCachedObjects_,W=Z.length;K!==W;++K)Z[K].setValue(J,Q)}bind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].bind()}unbind(){let J=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,Z=J.length;Q!==Z;++Q)J[Q].unbind()}}class FJ{constructor(J,Q,Z){this.path=Q,this.parsedPath=Z||FJ.parseTrackName(Q),this.node=FJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,Q,Z){if(!(J&&J.isAnimationObjectGroup))return new FJ(J,Q,Z);else return new FJ.Composite(J,Q,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(h$,"")}static parseTrackName(J){let Q=d$.exec(J);if(Q===null)throw Error("THREE.PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:Q[2],objectName:Q[3],objectIndex:Q[4],propertyName:Q[5],propertyIndex:Q[6]},K=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(K!==void 0&&K!==-1){let W=Z.nodeName.substring(K+1);if(u$.indexOf(W)!==-1)Z.nodeName=Z.nodeName.substring(0,K),Z.objectName=W}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,Q){if(Q===void 0||Q===""||Q==="."||Q===-1||Q===J.name||Q===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName(Q);if(Z!==void 0)return Z}if(J.children){let Z=function(W){for(let H=0;H<W.length;H++){let Y=W[H];if(Y.name===Q||Y.uuid===Q)return Y;let $=Z(Y.children);if($)return $}return null},K=Z(J.children);if(K)return K}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,Q){J[Q]=this.targetObject[this.propertyName]}_getValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)J[Q++]=Z[K]}_getValue_arrayElement(J,Q){J[Q]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,Q){this.resolvedProperty.toArray(J,Q)}_setValue_direct(J,Q){this.targetObject[this.propertyName]=J[Q]}_setValue_direct_setNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,Q){this.targetObject[this.propertyName]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++]}_setValue_array_setNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,Q){let Z=this.resolvedProperty;for(let K=0,W=Z.length;K!==W;++K)Z[K]=J[Q++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q]}_setValue_arrayElement_setNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty[this.propertyIndex]=J[Q],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,Q){this.resolvedProperty.fromArray(J,Q)}_setValue_fromArray_setNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,Q){this.resolvedProperty.fromArray(J,Q),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,Q){this.bind(),this.getValue(J,Q)}_setValue_unbound(J,Q){this.bind(),this.setValue(J,Q)}bind(){let J=this.node,Q=this.parsedPath,Z=Q.objectName,K=Q.propertyName,W=Q.propertyIndex;if(!J)J=FJ.findNode(this.rootNode,Q.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){m0("PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let X=Q.objectIndex;switch(Z){case"materials":if(!J.material){d0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){d0("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){d0("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let U=0;U<J.length;U++)if(J[U].name===X){X=U;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){d0("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){d0("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){d0("PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(X!==void 0){if(J[X]===void 0){d0("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[X]}}let H=J[K];if(H===void 0){let X=Q.nodeName;d0("PropertyBinding: Trying to update property for track: "+X+"."+K+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.isMaterial===!0)Y=this.Versioning.NeedsUpdate;else if(J.isObject3D===!0)Y=this.Versioning.MatrixWorldNeedsUpdate;let $=this.BindingType.Direct;if(W!==void 0){if(K==="morphTargetInfluences"){if(!J.geometry){d0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){d0("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}$=this.BindingType.ArrayElement,this.resolvedProperty=H,this.propertyIndex=W}else if(H.fromArray!==void 0&&H.toArray!==void 0)$=this.BindingType.HasFromToArray,this.resolvedProperty=H;else if(Array.isArray(H))$=this.BindingType.EntireArray,this.resolvedProperty=H;else this.propertyName=K;this.getValue=this.GetterByBindingType[$],this.setValue=this.SetterByBindingTypeAndVersioning[$][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}FJ.Composite=TH;FJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};FJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};FJ.prototype.GetterByBindingType=[FJ.prototype._getValue_direct,FJ.prototype._getValue_array,FJ.prototype._getValue_arrayElement,FJ.prototype._getValue_toArray];FJ.prototype.SetterByBindingTypeAndVersioning=[[FJ.prototype._setValue_direct,FJ.prototype._setValue_direct_setNeedsUpdate,FJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[FJ.prototype._setValue_array,FJ.prototype._setValue_array_setNeedsUpdate,FJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[FJ.prototype._setValue_arrayElement,FJ.prototype._setValue_arrayElement_setNeedsUpdate,FJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[FJ.prototype._setValue_fromArray,FJ.prototype._setValue_fromArray_setNeedsUpdate,FJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var oN=new Float32Array(1);var AW=new t0;class f9{constructor(J,Q,Z=0,K=1/0){this.ray=new Z6(J,Q),this.near=Z,this.far=K,this.camera=null,this.layers=new e7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,Q){this.ray.set(J,Q)}setFromCamera(J,Q){if(Q.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition(Q.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject(Q).sub(this.ray.origin).normalize(),this.camera=Q;else if(Q.isOrthographicCamera)this.ray.origin.set(J.x,J.y,Q.projectionMatrix.elements[14]).unproject(Q),this.ray.direction.set(0,0,-1).transformDirection(Q.matrixWorld),this.camera=Q;else d0("Raycaster: Unsupported camera type: "+Q.type)}setFromXRController(J){return AW.identity().extractRotation(J.matrixWorld),this.ray.origin.setFromMatrixPosition(J.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(AW),this}intersectObject(J,Q=!0,Z=[]){return JZ(J,this,Z,Q),Z.sort(PW),Z}intersectObjects(J,Q=!0,Z=[]){for(let K=0,W=J.length;K<W;K++)JZ(J[K],this,Z,Q);return Z.sort(PW),Z}}function PW(J,Q){return J.distance-Q.distance}function JZ(J,Q,Z,K){let W=!0;if(J.layers.test(Q.layers)){if(J.raycast(Q,Z)===!1)W=!1}if(W===!0&&K===!0){let H=J.children;for(let Y=0,$=H.length;Y<$;Y++)JZ(H[Y],Q,Z,!0)}}class wH{static{this.prototype.isMatrix2=!0}constructor(J,Q,Z,K){if(this.elements=[1,0,0,1],J!==void 0)this.set(J,Q,Z,K)}identity(){return this.set(1,0,0,1),this}fromArray(J,Q=0){for(let Z=0;Z<4;Z++)this.elements[Z]=J[Z+Q];return this}set(J,Q,Z,K){let W=this.elements;return W[0]=J,W[2]=Q,W[1]=Z,W[3]=K,this}}var kW=new l0;class RQ{constructor(J=new l0(1/0,1/0),Q=new l0(-1/0,-1/0)){this.isBox2=!0,this.min=J,this.max=Q}set(J,Q){return this.min.copy(J),this.max.copy(Q),this}setFromPoints(J){this.makeEmpty();for(let Q=0,Z=J.length;Q<Z;Q++)this.expandByPoint(J[Q]);return this}setFromCenterAndSize(J,Q){let Z=kW.copy(Q).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(J){return this.isEmpty()?J.set(0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}containsPoint(J){return J.x>=this.min.x&&J.x<=this.max.x&&J.y>=this.min.y&&J.y<=this.max.y}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y}getParameter(J,Q){return Q.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(J){return J.max.x>=this.min.x&&J.min.x<=this.max.x&&J.max.y>=this.min.y&&J.min.y<=this.max.y}clampPoint(J,Q){return Q.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,kW).distanceTo(J)}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}function AK(J,Q,Z,K){let W=c$(K);switch(Z){case 1021:return J*Q;case 1028:return J*Q/W.components*W.byteLength;case 1029:return J*Q/W.components*W.byteLength;case 1030:return J*Q*2/W.components*W.byteLength;case 1031:return J*Q*2/W.components*W.byteLength;case 1022:return J*Q*3/W.components*W.byteLength;case 1023:return J*Q*4/W.components*W.byteLength;case 1033:return J*Q*4/W.components*W.byteLength;case 33776:case 33777:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 33778:case 33779:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 35841:case 35843:return Math.max(J,16)*Math.max(Q,8)/4;case 35840:case 35842:return Math.max(J,8)*Math.max(Q,8)/2;case 36196:case 37492:case 37488:case 37489:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*8;case 37496:case 37490:case 37491:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37808:return Math.floor((J+3)/4)*Math.floor((Q+3)/4)*16;case 37809:return Math.floor((J+4)/5)*Math.floor((Q+3)/4)*16;case 37810:return Math.floor((J+4)/5)*Math.floor((Q+4)/5)*16;case 37811:return Math.floor((J+5)/6)*Math.floor((Q+4)/5)*16;case 37812:return Math.floor((J+5)/6)*Math.floor((Q+5)/6)*16;case 37813:return Math.floor((J+7)/8)*Math.floor((Q+4)/5)*16;case 37814:return Math.floor((J+7)/8)*Math.floor((Q+5)/6)*16;case 37815:return Math.floor((J+7)/8)*Math.floor((Q+7)/8)*16;case 37816:return Math.floor((J+9)/10)*Math.floor((Q+4)/5)*16;case 37817:return Math.floor((J+9)/10)*Math.floor((Q+5)/6)*16;case 37818:return Math.floor((J+9)/10)*Math.floor((Q+7)/8)*16;case 37819:return Math.floor((J+9)/10)*Math.floor((Q+9)/10)*16;case 37820:return Math.floor((J+11)/12)*Math.floor((Q+9)/10)*16;case 37821:return Math.floor((J+11)/12)*Math.floor((Q+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(J/4)*Math.ceil(Q/4)*16;case 36283:case 36284:return Math.ceil(J/4)*Math.ceil(Q/4)*8;case 36285:case 36286:return Math.ceil(J/4)*Math.ceil(Q/4)*16}throw Error(`Unable to determine texture byte length for ${Z} format.`)}function c$(J){switch(J){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${J}.`)}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));if(typeof window<"u")if(window.__THREE__)m0("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="187";function tH(){let J=null,Q=!1,Z=null,K=null;function W(H,Y){K=J.requestAnimationFrame(W),Z(H,Y)}return{start:function(){if(Q===!0)return;if(Z===null)return;if(J===null)return;K=J.requestAnimationFrame(W),Q=!0},stop:function(){if(J!==null)J.cancelAnimationFrame(K);Q=!1},setAnimationLoop:function(H){Z=H},setContext:function(H){J=H}}}function n$(J){let Q=new WeakMap;function Z($,X){let{array:U,usage:N}=$,E=U.byteLength,G=J.createBuffer();J.bindBuffer(X,G),J.bufferData(X,U,N),$.onUploadCallback();let O;if(U instanceof Float32Array)O=J.FLOAT;else if(typeof Float16Array<"u"&&U instanceof Float16Array)O=J.HALF_FLOAT;else if(U instanceof Uint16Array)if($.isFloat16BufferAttribute)O=J.HALF_FLOAT;else O=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)O=J.SHORT;else if(U instanceof Uint32Array)O=J.UNSIGNED_INT;else if(U instanceof Int32Array)O=J.INT;else if(U instanceof Int8Array)O=J.BYTE;else if(U instanceof Uint8Array)O=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)O=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:G,type:O,bytesPerElement:U.BYTES_PER_ELEMENT,version:$.version,size:E}}function K($,X,U){let{array:N,updateRanges:E}=X;if(J.bindBuffer(U,$),E.length===0)J.bufferSubData(U,0,N);else{E.sort((O,R)=>O.start-R.start);let G=0;for(let O=1;O<E.length;O++){let R=E[G],B=E[O];if(B.start<=R.start+R.count+1)R.count=Math.max(R.count,B.start+B.count-R.start);else++G,E[G]=B}E.length=G+1;for(let O=0,R=E.length;O<R;O++){let B=E[O];J.bufferSubData(U,B.start*N.BYTES_PER_ELEMENT,N,B.start,B.count)}X.clearUpdateRanges()}X.onUploadCallback()}function W($){if($.isInterleavedBufferAttribute)$=$.data;return Q.get($)}function H($){if($.isInterleavedBufferAttribute)$=$.data;let X=Q.get($);if(X)J.deleteBuffer(X.buffer),Q.delete($)}function Y($,X){if($.isInterleavedBufferAttribute)$=$.data;if($.isGLBufferAttribute){let N=Q.get($);if(!N||N.version<$.version)Q.set($,{buffer:$.buffer,type:$.type,bytesPerElement:$.elementSize,version:$.version});return}let U=Q.get($);if(U===void 0)Q.set($,Z($,X));else if(U.version<$.version){if(U.size!==$.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");K(U.buffer,$,X),U.version=$.version}}return{get:W,remove:H,update:Y}}var s$=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i$=`#ifdef USE_ALPHAHASH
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
#endif`,o$=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,a$=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r$=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t$=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e$=`#ifdef USE_AOMAP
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
#endif`,JX=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,QX=`#ifdef USE_BATCHING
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
#endif`,ZX=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KX=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,WX=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,HX=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,YX=`#ifdef USE_IRIDESCENCE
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
#endif`,$X=`#ifdef USE_BUMPMAP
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
#endif`,XX=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,UX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,GX=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,NX=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,EX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,FX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,OX=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,DX=`#define PI 3.141592653589793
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
} // validated`,RX=`vec3 transformedNormal = objectNormal;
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
#endif`,MX=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,LX=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VX=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,BX=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,IX="gl_FragColor = linearToOutputTexel( gl_FragColor );",_X=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,AX=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,PX=`#ifdef USE_ENVMAP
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
#endif`,kX=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,CX=`#ifdef USE_ENVMAP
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
#endif`,TX=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wX=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SX=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jX=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vX=`#ifdef USE_GRADIENTMAP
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
}`,yX=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fX=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hX=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xX=`#ifdef USE_ENVMAP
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
#endif`,gX=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mX=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lX=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dX=`PhysicalMaterial material;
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
#endif`,uX=`uniform sampler2D dfgLUT;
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
}`,cX=`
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
#endif`,nX=`#if defined( RE_IndirectDiffuse )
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
#endif`,sX=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iX=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aX=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tX=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eX=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,JU=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,QU=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZU=`#if defined( USE_POINTS_UV )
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
#endif`,KU=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WU=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,HU=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YU=`#if defined( USE_MORPHCOLORS )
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
#endif`,$U=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XU=`#ifdef USE_MORPHTARGETS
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
#endif`,UU=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GU=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,NU=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,EU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qU=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FU=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,OU=`#ifdef USE_NORMALMAP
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
#endif`,DU=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RU=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,MU=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,LU=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VU=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,BU=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,IU=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_U=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zU=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AU=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,PU=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kU=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,CU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TU=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wU=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,SU=`float getShadowMask() {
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
}`,jU=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vU=`#ifdef USE_SKINNING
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
#endif`,yU=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fU=`#ifdef USE_SKINNING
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
#endif`,bU=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hU=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xU=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gU=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pU=`#ifdef USE_TRANSMISSION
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
#endif`,mU=`#ifdef USE_TRANSMISSION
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
#endif`,lU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uU=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cU=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,nU=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sU=`uniform sampler2D t2D;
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
}`,iU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oU=`uniform float backgroundBlurriness;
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
}`,aU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tU=`#include <common>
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
}`,eU=`#if DEPTH_PACKING == 3200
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
}`,JG=`#define DISTANCE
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
}`,QG=`#define DISTANCE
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
}`,ZG=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KG=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WG=`uniform float scale;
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
}`,HG=`uniform vec3 diffuse;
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
}`,YG=`#include <common>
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
}`,$G=`uniform vec3 diffuse;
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
}`,XG=`#define LAMBERT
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
}`,UG=`#define LAMBERT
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
}`,GG=`#define MATCAP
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
}`,NG=`#define MATCAP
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
}`,EG=`#define NORMAL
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
}`,qG=`#define NORMAL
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
}`,FG=`#define PHONG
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
}`,OG=`#define PHONG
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
}`,DG=`#define STANDARD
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
}`,RG=`#define STANDARD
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
}`,MG=`#define TOON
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
}`,LG=`#define TOON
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
}`,VG=`uniform float size;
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
}`,BG=`uniform vec3 diffuse;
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
}`,IG=`#include <common>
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
}`,_G=`uniform vec3 color;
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
}`,AG=`uniform vec3 diffuse;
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
}`,o0={alphahash_fragment:s$,alphahash_pars_fragment:i$,alphamap_fragment:o$,alphamap_pars_fragment:a$,alphatest_fragment:r$,alphatest_pars_fragment:t$,aomap_fragment:e$,aomap_pars_fragment:JX,batching_pars_vertex:QX,batching_vertex:ZX,begin_vertex:KX,beginnormal_vertex:WX,bsdfs:HX,iridescence_fragment:YX,bumpmap_pars_fragment:$X,clipping_planes_fragment:XX,clipping_planes_pars_fragment:UX,clipping_planes_pars_vertex:GX,clipping_planes_vertex:NX,color_fragment:EX,color_pars_fragment:qX,color_pars_vertex:FX,color_vertex:OX,common:DX,defaultnormal_vertex:RX,displacementmap_pars_vertex:MX,displacementmap_vertex:LX,emissivemap_fragment:VX,emissivemap_pars_fragment:BX,colorspace_fragment:IX,colorspace_pars_fragment:_X,envmap_fragment:zX,envmap_common_pars_fragment:AX,envmap_pars_fragment:PX,envmap_pars_vertex:kX,envmap_physical_pars_fragment:xX,envmap_vertex:CX,fog_vertex:TX,fog_pars_vertex:wX,fog_fragment:SX,fog_pars_fragment:jX,gradientmap_pars_fragment:vX,lightmap_pars_fragment:yX,lights_lambert_fragment:fX,lights_lambert_pars_fragment:bX,lights_pars_begin:hX,lights_toon_fragment:gX,lights_toon_pars_fragment:pX,lights_phong_fragment:mX,lights_phong_pars_fragment:lX,lights_physical_fragment:dX,lights_physical_pars_fragment:uX,lights_fragment_begin:cX,lights_fragment_maps:nX,lights_fragment_end:sX,lightprobes_pars_fragment:iX,logdepthbuf_fragment:oX,logdepthbuf_pars_fragment:aX,logdepthbuf_pars_vertex:rX,logdepthbuf_vertex:tX,map_fragment:eX,map_pars_fragment:JU,map_particle_fragment:QU,map_particle_pars_fragment:ZU,metalnessmap_fragment:KU,metalnessmap_pars_fragment:WU,morphinstance_vertex:HU,morphcolor_vertex:YU,morphnormal_vertex:$U,morphtarget_pars_vertex:XU,morphtarget_vertex:UU,normal_fragment_begin:GU,normal_fragment_maps:NU,normal_pars_fragment:EU,normal_pars_vertex:qU,normal_vertex:FU,normalmap_pars_fragment:OU,clearcoat_normal_fragment_begin:DU,clearcoat_normal_fragment_maps:RU,clearcoat_pars_fragment:MU,iridescence_pars_fragment:LU,opaque_fragment:VU,packing:BU,premultiplied_alpha_fragment:IU,project_vertex:_U,dithering_fragment:zU,dithering_pars_fragment:AU,roughnessmap_fragment:PU,roughnessmap_pars_fragment:kU,shadowmap_pars_fragment:CU,shadowmap_pars_vertex:TU,shadowmap_vertex:wU,shadowmask_pars_fragment:SU,skinbase_vertex:jU,skinning_pars_vertex:vU,skinning_vertex:yU,skinnormal_vertex:fU,specularmap_fragment:bU,specularmap_pars_fragment:hU,tonemapping_fragment:xU,tonemapping_pars_fragment:gU,transmission_fragment:pU,transmission_pars_fragment:mU,uv_pars_fragment:lU,uv_pars_vertex:dU,uv_vertex:uU,worldpos_vertex:cU,background_vert:nU,background_frag:sU,backgroundCube_vert:iU,backgroundCube_frag:oU,cube_vert:aU,cube_frag:rU,depth_vert:tU,depth_frag:eU,distance_vert:JG,distance_frag:QG,equirect_vert:ZG,equirect_frag:KG,linedashed_vert:WG,linedashed_frag:HG,meshbasic_vert:YG,meshbasic_frag:$G,meshlambert_vert:XG,meshlambert_frag:UG,meshmatcap_vert:GG,meshmatcap_frag:NG,meshnormal_vert:EG,meshnormal_frag:qG,meshphong_vert:FG,meshphong_frag:OG,meshphysical_vert:DG,meshphysical_frag:RG,meshtoon_vert:MG,meshtoon_frag:LG,points_vert:VG,points_frag:BG,shadow_vert:IG,shadow_frag:_G,sprite_vert:zG,sprite_frag:AG},A0={common:{diffuse:{value:new $J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new u0}},envmap:{envMap:{value:null},envMapRotation:{value:new u0},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new u0}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new u0}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new u0},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new u0},normalScale:{value:new l0(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new u0},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new u0}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new u0}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new u0}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new $J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new $J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0},uvTransform:{value:new u0}},sprite:{diffuse:{value:new $J(16777215)},opacity:{value:1},center:{value:new l0(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new u0},alphaMap:{value:null},alphaMapTransform:{value:new u0},alphaTest:{value:0}}},H9={basic:{uniforms:N8([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.fog]),vertexShader:o0.meshbasic_vert,fragmentShader:o0.meshbasic_frag},lambert:{uniforms:N8([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,A0.lights,{emissive:{value:new $J(0)},envMapIntensity:{value:1}}]),vertexShader:o0.meshlambert_vert,fragmentShader:o0.meshlambert_frag},phong:{uniforms:N8([A0.common,A0.specularmap,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,A0.lights,{emissive:{value:new $J(0)},specular:{value:new $J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:o0.meshphong_vert,fragmentShader:o0.meshphong_frag},standard:{uniforms:N8([A0.common,A0.envmap,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.roughnessmap,A0.metalnessmap,A0.fog,A0.lights,{emissive:{value:new $J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:o0.meshphysical_vert,fragmentShader:o0.meshphysical_frag},toon:{uniforms:N8([A0.common,A0.aomap,A0.lightmap,A0.emissivemap,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.gradientmap,A0.fog,A0.lights,{emissive:{value:new $J(0)}}]),vertexShader:o0.meshtoon_vert,fragmentShader:o0.meshtoon_frag},matcap:{uniforms:N8([A0.common,A0.bumpmap,A0.normalmap,A0.displacementmap,A0.fog,{matcap:{value:null}}]),vertexShader:o0.meshmatcap_vert,fragmentShader:o0.meshmatcap_frag},points:{uniforms:N8([A0.points,A0.fog]),vertexShader:o0.points_vert,fragmentShader:o0.points_frag},dashed:{uniforms:N8([A0.common,A0.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:o0.linedashed_vert,fragmentShader:o0.linedashed_frag},depth:{uniforms:N8([A0.common,A0.displacementmap]),vertexShader:o0.depth_vert,fragmentShader:o0.depth_frag},normal:{uniforms:N8([A0.common,A0.bumpmap,A0.normalmap,A0.displacementmap,{opacity:{value:1}}]),vertexShader:o0.meshnormal_vert,fragmentShader:o0.meshnormal_frag},sprite:{uniforms:N8([A0.sprite,A0.fog]),vertexShader:o0.sprite_vert,fragmentShader:o0.sprite_frag},background:{uniforms:{uvTransform:{value:new u0},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:o0.background_vert,fragmentShader:o0.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new u0}},vertexShader:o0.backgroundCube_vert,fragmentShader:o0.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:o0.cube_vert,fragmentShader:o0.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:o0.equirect_vert,fragmentShader:o0.equirect_frag},distance:{uniforms:N8([A0.common,A0.displacementmap,{referencePosition:{value:new h},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:o0.distance_vert,fragmentShader:o0.distance_frag},shadow:{uniforms:N8([A0.lights,A0.fog,{color:{value:new $J(0)},opacity:{value:1}}]),vertexShader:o0.shadow_vert,fragmentShader:o0.shadow_frag}};H9.physical={uniforms:N8([H9.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new u0},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new u0},clearcoatNormalScale:{value:new l0(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new u0},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new u0},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new u0},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new u0},sheen:{value:0},sheenColor:{value:new $J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new u0},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new u0},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new u0},transmissionSamplerSize:{value:new l0},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new u0},attenuationDistance:{value:0},attenuationColor:{value:new $J(0)},specularColor:{value:new $J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new u0},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new u0},anisotropyVector:{value:new l0},anisotropyMap:{value:null},anisotropyMapTransform:{value:new u0}}]),vertexShader:o0.meshphysical_vert,fragmentShader:o0.meshphysical_frag};var MQ={r:0,b:0,g:0},PG=new t0,eH=new u0;eH.set(-1,0,0,0,1,0,0,0,1);function kG(J,Q,Z,K,W,H){let Y=new $J(0),$=W===!0?0:1,X,U,N=null,E=0,G=null;function O(I){let z=I.isScene===!0?I.background:null;if(z&&z.isTexture){let _=I.backgroundBlurriness>0;z=Q.get(z,_)}return z}function R(I){let z=!1,_=O(I);if(_===null)F(Y,$);else if(_&&_.isColor)F(_,1),z=!0;let P=J.xr.getEnvironmentBlendMode();if(P==="additive")Z.buffers.color.setClear(0,0,0,1,H);else if(P==="alpha-blend")Z.buffers.color.setClear(0,0,0,0,H);if(J.autoClear||z)Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil)}function B(I,z){let _=O(z);if(_&&_.isCubeTexture){if(U===void 0)U=new kJ(new C8(1,1,1),new fJ({name:"BackgroundCubeMaterial",uniforms:r9(H9.backgroundCube.uniforms),vertexShader:H9.backgroundCube.vertexShader,fragmentShader:H9.backgroundCube.fragmentShader,side:U8,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),U.geometry.deleteAttribute("normal"),U.geometry.deleteAttribute("uv"),U.onBeforeRender=function(P,A,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(U.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),K.update(U);if(U.material.uniforms.envMap.value=_,U.material.uniforms.backgroundBlurriness.value=z.backgroundBlurriness,U.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,U.material.uniforms.backgroundRotation.value.setFromMatrix4(PG.makeRotationFromEuler(z.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1)U.material.uniforms.backgroundRotation.value.premultiply(eH);if(U.material.toneMapped=WJ.getTransfer(_.colorSpace)!==LJ,N!==_||E!==_.version||G!==J.toneMapping)U.material.needsUpdate=!0,N=_,E=_.version,G=J.toneMapping;U.layers.enableAll(),I.unshift(U,U.geometry,U.material,0,0,null)}else if(_&&_.isTexture){if(X===void 0)X=new kJ(new r8(2,2),new fJ({name:"BackgroundMaterial",uniforms:r9(H9.background.uniforms),vertexShader:H9.background.vertexShader,fragmentShader:H9.background.fragmentShader,side:A7,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),X.geometry.deleteAttribute("normal"),Object.defineProperty(X.material,"map",{get:function(){return this.uniforms.t2D.value}}),K.update(X);if(X.material.uniforms.t2D.value=_,X.material.uniforms.backgroundIntensity.value=z.backgroundIntensity,X.material.toneMapped=WJ.getTransfer(_.colorSpace)!==LJ,_.matrixAutoUpdate===!0)_.updateMatrix();if(X.material.uniforms.uvTransform.value.copy(_.matrix),N!==_||E!==_.version||G!==J.toneMapping)X.material.needsUpdate=!0,N=_,E=_.version,G=J.toneMapping;X.layers.enableAll(),I.unshift(X,X.geometry,X.material,0,0,null)}}function F(I,z){I.getRGB(MQ,XK(J)),Z.buffers.color.setClear(MQ.r,MQ.g,MQ.b,z,H)}function q(){if(U!==void 0)U.geometry.dispose(),U.material.dispose(),U=void 0;if(X!==void 0)X.geometry.dispose(),X.material.dispose(),X=void 0}return{getClearColor:function(){return Y},setClearColor:function(I,z=1){Y.set(I),$=z,F(Y,$)},getClearAlpha:function(){return $},setClearAlpha:function(I){$=I,F(Y,$)},render:R,addToRenderList:B,dispose:q}}function CG(J,Q){let Z=J.getParameter(J.MAX_VERTEX_ATTRIBS),K={},W=G(null),H=W,Y=!1;function $(C,y,l,T,c){let r=!1,p=E(C,T,l,y);if(H!==p)H=p,U(H.object);if(r=O(C,T,l,c),r)R(C,T,l,c);if(c!==null)Q.update(c,J.ELEMENT_ARRAY_BUFFER);if(r||Y){if(Y=!1,_(C,y,l,T),c!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Q.get(c).buffer)}}function X(){return J.createVertexArray()}function U(C){return J.bindVertexArray(C)}function N(C){return J.deleteVertexArray(C)}function E(C,y,l,T){let c=T.wireframe===!0,r=K[y.id];if(r===void 0)r={},K[y.id]=r;let p=C.isInstancedMesh===!0?C.id:0,X0=r[p];if(X0===void 0)X0={},r[p]=X0;let n=X0[l.id];if(n===void 0)n={},X0[l.id]=n;let Z0=n[c];if(Z0===void 0)Z0=G(X()),n[c]=Z0;return Z0}function G(C){let y=[],l=[],T=[];for(let c=0;c<Z;c++)y[c]=0,l[c]=0,T[c]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:l,attributeDivisors:T,object:C,attributes:{},index:null}}function O(C,y,l,T){let c=H.attributes,r=y.attributes,p=0,X0=l.getAttributes();for(let n in X0)if(X0[n].location>=0){let U0=c[n],_0=r[n];if(_0===void 0){if(n==="instanceMatrix"&&C.instanceMatrix)_0=C.instanceMatrix;if(n==="instanceColor"&&C.instanceColor)_0=C.instanceColor}if(U0===void 0)return!0;if(U0.attribute!==_0)return!0;if(_0&&U0.data!==_0.data)return!0;p++}if(H.attributesNum!==p)return!0;if(H.index!==T)return!0;return!1}function R(C,y,l,T){let c={},r=y.attributes,p=0,X0=l.getAttributes();for(let n in X0)if(X0[n].location>=0){let U0=r[n];if(U0===void 0){if(n==="instanceMatrix"&&C.instanceMatrix)U0=C.instanceMatrix;if(n==="instanceColor"&&C.instanceColor)U0=C.instanceColor}let _0={};if(_0.attribute=U0,U0&&U0.data)_0.data=U0.data;c[n]=_0,p++}H.attributes=c,H.attributesNum=p,H.index=T}function B(){let C=H.newAttributes;for(let y=0,l=C.length;y<l;y++)C[y]=0}function F(C){q(C,0)}function q(C,y){let{newAttributes:l,enabledAttributes:T,attributeDivisors:c}=H;if(l[C]=1,T[C]===0)J.enableVertexAttribArray(C),T[C]=1;if(c[C]!==y)J.vertexAttribDivisor(C,y),c[C]=y}function I(){let{newAttributes:C,enabledAttributes:y}=H;for(let l=0,T=y.length;l<T;l++)if(y[l]!==C[l])J.disableVertexAttribArray(l),y[l]=0}function z(C,y,l,T,c,r,p){if(p===!0)J.vertexAttribIPointer(C,y,l,c,r);else J.vertexAttribPointer(C,y,l,T,c,r)}function _(C,y,l,T){B();let c=T.attributes,r=l.getAttributes(),p=y.defaultAttributeValues;for(let X0 in r){let n=r[X0];if(n.location>=0){let Z0=c[X0];if(Z0===void 0){if(X0==="instanceMatrix"&&C.instanceMatrix)Z0=C.instanceMatrix;if(X0==="instanceColor"&&C.instanceColor)Z0=C.instanceColor}if(Z0!==void 0){let{normalized:U0,itemSize:_0}=Z0,x=Q.get(Z0);if(x===void 0)continue;let{buffer:t,type:Q0,bytesPerElement:H0}=x,Y0=Q0===J.INT||Q0===J.UNSIGNED_INT||Z0.gpuType===qZ;if(Z0.isInterleavedBufferAttribute){let i=Z0.data,G0=i.isInterleavedBuffer===!0?i.stride:i.itemSize,B0=Z0.offset;if(i.isInstancedInterleavedBuffer||i.isInstancedBufferAttribute){for(let D0=0;D0<n.locationSize;D0++)q(n.location+D0,i.meshPerAttribute);if(C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=i.meshPerAttribute*i.count}else for(let D0=0;D0<n.locationSize;D0++)F(n.location+D0);J.bindBuffer(J.ARRAY_BUFFER,t);for(let D0=0;D0<n.locationSize;D0++)z(n.location+D0,_0/n.locationSize,Q0,U0,G0*H0,(B0+_0/n.locationSize*D0)*H0,Y0)}else{if(Z0.isInstancedBufferAttribute){for(let i=0;i<n.locationSize;i++)q(n.location+i,Z0.meshPerAttribute);if(C.isInstancedMesh!==!0&&T._maxInstanceCount===void 0)T._maxInstanceCount=Z0.meshPerAttribute*Z0.count}else for(let i=0;i<n.locationSize;i++)F(n.location+i);J.bindBuffer(J.ARRAY_BUFFER,t);for(let i=0;i<n.locationSize;i++)z(n.location+i,_0/n.locationSize,Q0,U0,_0*H0,_0/n.locationSize*i*H0,Y0)}}else if(p!==void 0){let U0=p[X0];if(U0!==void 0)switch(U0.length){case 2:J.vertexAttrib2fv(n.location,U0);break;case 3:J.vertexAttrib3fv(n.location,U0);break;case 4:J.vertexAttrib4fv(n.location,U0);break;default:J.vertexAttrib1fv(n.location,U0)}}}}I()}function P(){w();for(let C in K){let y=K[C];for(let l in y){let T=y[l];for(let c in T){let r=T[c];for(let p in r)N(r[p].object),delete r[p];delete T[c]}}delete K[C]}}function A(C){if(K[C.id]===void 0)return;let y=K[C.id];for(let l in y){let T=y[l];for(let c in T){let r=T[c];for(let p in r)N(r[p].object),delete r[p];delete T[c]}}delete K[C.id]}function D(C){for(let y in K){let l=K[y];for(let T in l){let c=l[T];if(c[C.id]===void 0)continue;let r=c[C.id];for(let p in r)N(r[p].object),delete r[p];delete c[C.id]}}}function M(C){for(let y in K){let l=K[y],T=C.isInstancedMesh===!0?C.id:0,c=l[T];if(c===void 0)continue;for(let r in c){let p=c[r];for(let X0 in p)N(p[X0].object),delete p[X0];delete c[r]}if(delete l[T],Object.keys(l).length===0)delete K[y]}}function w(){if(f(),Y=!0,H===W)return;H=W,U(H.object)}function f(){W.geometry=null,W.program=null,W.wireframe=!1}return{setup:$,reset:w,resetDefaultState:f,dispose:P,releaseStatesOfGeometry:A,releaseStatesOfObject:M,releaseStatesOfProgram:D,initAttributes:B,enableAttribute:F,disableUnusedAttributes:I}}function TG(J,Q,Z){let K;function W(X){K=X}function H(X,U){J.drawArrays(K,X,U),Z.update(U,K,1)}function Y(X,U,N){if(N===0)return;J.drawArraysInstanced(K,X,U,N),Z.update(U,K,N)}function $(X,U,N){if(N===0)return;Q.get("WEBGL_multi_draw").multiDrawArraysWEBGL(K,X,0,U,0,N);let G=0;for(let O=0;O<N;O++)G+=U[O];Z.update(G,K,1)}this.setMode=W,this.render=H,this.renderInstances=Y,this.renderMultiDraw=$}function wG(J,Q,Z,K){let W;function H(){if(W!==void 0)return W;if(Q.has("EXT_texture_filter_anisotropic")===!0){let D=Q.get("EXT_texture_filter_anisotropic");W=J.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else W=0;return W}function Y(D){if(D!==i8&&K.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_FORMAT))return!1;return!0}function $(D){let M=D===I8&&(Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float"));if(D!==P8&&D!==k8&&!M&&K.convert(D)!==J.getParameter(J.IMPLEMENTATION_COLOR_READ_TYPE))return!1;return!0}function X(D){if(D==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";D="mediump"}if(D==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let U=Z.precision!==void 0?Z.precision:"highp",N=X(U);if(N!==U)m0("WebGLRenderer:",U,"not supported, using",N,"instead."),U=N;let E=Z.reversedDepthBuffer===!0&&Q.has("EXT_clip_control"),G=Z.logarithmicDepthBuffer===!0&&E===!1;if(Z.reversedDepthBuffer===!0&&E===!1)m0("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");if(Z.logarithmicDepthBuffer===!0&&E===!0)m0("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let O=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),R=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),B=J.getParameter(J.MAX_TEXTURE_SIZE),F=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),q=J.getParameter(J.MAX_VERTEX_ATTRIBS),I=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),z=J.getParameter(J.MAX_VARYING_VECTORS),_=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),P=J.getParameter(J.MAX_SAMPLES),A=J.getParameter(J.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:H,getMaxPrecision:X,textureFormatReadable:Y,textureTypeReadable:$,precision:U,logarithmicDepthBuffer:G,reversedDepthBuffer:E,maxTextures:O,maxVertexTextures:R,maxTextureSize:B,maxCubemapSize:F,maxAttributes:q,maxVertexUniforms:I,maxVaryings:z,maxFragmentUniforms:_,maxSamples:P,samples:A}}function SG(J){let Q=this,Z=null,K=0,W=!1,H=!1,Y=new y8,$=new u0,X={value:null,needsUpdate:!1};this.uniform=X,this.numPlanes=0,this.numIntersection=0,this.init=function(E,G){let O=E.length!==0||G||K!==0||W;return W=G,K=E.length,O},this.beginShadows=function(){H=!0,N(null)},this.endShadows=function(){H=!1},this.setGlobalState=function(E,G){Z=N(E,G,0)},this.setState=function(E,G,O){let{clippingPlanes:R,clipIntersection:B,clipShadows:F}=E,q=J.get(E);if(!W||R===null||R.length===0||H&&!F)if(H)N(null);else U();else{let I=H?0:K,z=I*4,_=q.clippingState||null;X.value=_,_=N(R,G,z,O);for(let P=0;P!==z;++P)_[P]=Z[P];q.clippingState=_,this.numIntersection=B?this.numPlanes:0,this.numPlanes+=I}};function U(){if(X.value!==Z)X.value=Z,X.needsUpdate=K>0;Q.numPlanes=K,Q.numIntersection=0}function N(E,G,O,R){let B=E!==null?E.length:0,F=null;if(B!==0){if(F=X.value,R!==!0||F===null){let q=O+B*4,I=G.matrixWorldInverse;if($.getNormalMatrix(I),F===null||F.length<q)F=new Float32Array(q);for(let z=0,_=O;z!==B;++z,_+=4)Y.copy(E[z]).applyMatrix4(I,$),Y.normal.toArray(F,_),F[_+3]=Y.constant}X.value=F,X.needsUpdate=!0}return Q.numPlanes=B,Q.numIntersection=0,F}}class S7 extends PJ{constructor(J=1,Q={}){super(J,J,Q);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},K=[Z,Z,Z,Z,Z,Z];this.texture=new GQ(K),this._setTextureOptions(Q),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(J,Q){this.texture.type=Q.type,this.texture.colorSpace=Q.colorSpace,this.texture.generateMipmaps=Q.generateMipmaps,this.texture.minFilter=Q.minFilter,this.texture.magFilter=Q.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},K=new C8(5,5,5),W=new fJ({name:"CubemapFromEquirect",uniforms:r9(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:U8,blending:u9});W.uniforms.tEquirect.value=Q;let H=new kJ(K,W),Y=Q.minFilter;if(Q.minFilter===B8)Q.minFilter=eJ;return new Q7(1,10,this).update(J,H),Q.minFilter=Y,H.geometry.dispose(),H.material.dispose(),this}clear(J,Q=!0,Z=!0,K=!0){let W=J.getRenderTarget();for(let H=0;H<6;H++)J.setRenderTarget(this,H),J.clear(Q,Z,K);J.setRenderTarget(W)}}var SH=256,jG=3,vG=20,JY=256,QY=16,yG=3,fG=new h,bG=new $J;class VQ{constructor(J){this._renderer=J,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Q7(1,10,null),this._boxMesh=new kJ(new C8(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(J,Q=0,Z=0.1,K=100,W={}){let{size:H=256,position:Y=fG}=W,$=this._renderer;this._setSize(H);let X=this._allocateTarget(),U=this._getSourceTarget(!0);if(Q>0)U.texture.mipmapsAutoUpdate=!1;let{autoClear:N,autoClearColor:E,autoClearDepth:G,autoClearStencil:O}=$,R=J.background;if($.autoClear=!0,$.autoClearColor=!0,$.autoClearDepth=!0,$.autoClearStencil=!0,R===null)J.background=$.getClearColor(bG);let B=new Q7(Z,K,U);if(B.position.copy(Y),B.update($,J),$.autoClear=N,$.autoClearColor=E,$.autoClearDepth=G,$.autoClearStencil=O,J.background=R,Q>0)U.texture.mipmapsAutoUpdate=!0,this._blur(X,Q);return this._applyPMREM(X),X}fromEquirectangular(J,Q=null){return this._fromTexture(J,Q)}fromCubemap(J,Q=null){return this._fromTexture(J,Q)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=yH(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=vH(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._sourceTarget!==null)this._sourceTarget.dispose();if(this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose();if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._ggxMaterial!==null)this._ggxMaterial.dispose();if(this._integrationMaterial!==null)this._integrationMaterial.dispose();this._boxMesh.geometry.dispose()}static lodToRoughness(J,Q){return Q>0?1-Math.sqrt(1-J/Q):0}_setSize(J){this._cubeSize=Math.max(SH,zH(J))}_fromTexture(J,Q){if(J.mapping===o7||J.mapping===k7)this._setSize(J.image.length===0?SH:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);let Z=Q||this._allocateTarget();return this._textureToCubemap(J),this._applyPMREM(Z),Z}_allocateTarget(){let J=this._cubeSize,Q=jH(J,!1,!1),Z=Math.log2(J)-jG;for(let K=0;K<=Z;K++)Q.texture.mipmaps.push({width:J>>K,height:J>>K});return Q.texture.name="PMREM",Q.texture.isPMREMTexture=!0,Q}_getSourceTarget(J=!1){let Q=this._cubeSize,Z=this._sourceTarget;if(Z===null||Z.width!==Q||J&&Z.depthBuffer===!1){if(Z!==null)Z.dispose();this._sourceTarget=jH(Q,!0,J)}return this._sourceTarget}_compileMaterial(J){this._boxMesh.material=J,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(J,Q,Z){let K=this._boxMesh,W=this._cubeCamera;K.material=Z,W.renderTarget=J,W.activeMipmapLevel=Q;let H=J.width>>Q;J.viewport.set(0,0,H,H),W.update(this._renderer,K),J.viewport.set(0,0,J.width,J.height)}_textureToCubemap(J){let Q;if(J.mapping===o7||J.mapping===k7){if(this._cubemapMaterial===null)this._cubemapMaterial=yH();Q=this._cubemapMaterial,Q.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else{if(this._equirectMaterial===null)this._equirectMaterial=vH();Q=this._equirectMaterial}Q.uniforms.envMap.value=J,this._renderCube(this._getSourceTarget(),0,Q)}_applyPMREM(J){if(this._ggxMaterial===null)this._ggxMaterial=hG(),this._integrationMaterial=xG();let Q=this._cubeSize,Z=J.texture.mipmaps.length-1,K=this._ggxMaterial.uniforms;K.envMap.value=this._sourceTarget.texture;let W=this._integrationMaterial.uniforms;W.envMap.value=this._sourceTarget.texture,W.sourceLod.value=Math.log2(Q/QY);for(let H=0;H<=Z;H++){let Y=VQ.lodToRoughness(H,Z);if(H>Z-yG)W.roughness.value=Y,this._renderCube(J,H,this._integrationMaterial);else{let $=Y>0?Math.log2(Q)+0.5*Math.log2(6/(JY*Math.pow(Y,4)))+0.5:0;K.roughness.value=Y,K.lodBias.value=$,this._renderCube(J,H,this._ggxMaterial)}}}_blur(J,Q){if(this._blurMaterial===null)this._blurMaterial=gG();let Z=this._blurMaterial,K=Z.uniforms,W=this._sourceTarget;K.sigma.value=Math.min(Q,Math.PI)/Math.SQRT2,K.envMap.value=W.texture,this._renderCube(J,0,Z),K.envMap.value=J.texture,this._renderCube(W,0,Z)}}function jH(J,Q,Z){return new S7(J,{minFilter:B8,generateMipmaps:Q,type:I8,colorSpace:aZ,depthBuffer:Z})}function U6(J,Q,Z){return new fJ({name:J,uniforms:Q,vertexShader:o0.cube_vert,fragmentShader:Z,side:U8,blending:u9,depthTest:!1,depthWrite:!1})}function hG(){return U6("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${JY}u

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
	`)}function xG(){return U6("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:QY}},`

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
	`)}function gG(){return U6("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vG}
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
	`)}function vH(){return U6("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yH(){return U6("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pG(J){let Q=new WeakMap,Z=new WeakMap,K=null;function W(G,O=!1){if(G===null||G===void 0)return null;if(O)return Y(G);return H(G)}function H(G){if(G&&G.isTexture){let O=G.mapping;if(O===d6||O===u6)if(Q.has(G)){let R=Q.get(G).texture;return $(R,G.mapping)}else{let R=G.image;if(R&&R.height>0){let B=new S7(R.height);return B.fromEquirectangularTexture(J,G),Q.set(G,B),G.addEventListener("dispose",U),$(B.texture,G.mapping)}else return null}}return G}function Y(G){if(G&&G.isTexture&&G.isPMREMTexture!==!0){let O=G.mapping,R=O===d6||O===u6,B=O===o7||O===k7;if(R||B){let F=Z.get(G),q=F!==void 0?F.texture.pmremVersion:0;if(G.isRenderTargetTexture&&G.pmremVersion!==q){if(K===null)K=new VQ(J);return F=R?K.fromEquirectangular(G,F):K.fromCubemap(G,F),F.texture.pmremVersion=G.pmremVersion,Z.set(G,F),F.texture}else if(F!==void 0)return F.texture;else{let I=G.image;if(R&&I&&I.height>0||B&&I&&X(I)){if(K===null)K=new VQ(J);return F=R?K.fromEquirectangular(G):K.fromCubemap(G),F.texture.pmremVersion=G.pmremVersion,Z.set(G,F),G.addEventListener("dispose",N),F.texture}else return null}}}return G}function $(G,O){if(O===d6)G.mapping=o7;else if(O===u6)G.mapping=k7;return G}function X(G){let O=0,R=6;for(let B=0;B<R;B++)if(G[B]!==void 0)O++;return O===R}function U(G){let O=G.target;O.removeEventListener("dispose",U);let R=Q.get(O);if(R!==void 0)Q.delete(O),R.dispose()}function N(G){let O=G.target;O.removeEventListener("dispose",N);let R=Z.get(O);if(R!==void 0)Z.delete(O),R.dispose()}function E(){if(Q=new WeakMap,Z=new WeakMap,K!==null)K.dispose(),K=null}return{get:W,dispose:E}}function mG(J){let Q={};function Z(K){if(Q[K]!==void 0)return Q[K];let W=J.getExtension(K);return Q[K]=W,W}return{has:function(K){return Z(K)!==null},init:function(){Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance"),Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture"),Z("WEBGL_render_shared_exponent")},get:function(K){let W=Z(K);if(W===null)n7("WebGLRenderer: "+K+" extension not supported.");return W}}}function lG(J,Q,Z,K){let W={},H=new WeakMap,Y=new FinalizationRegistry((R)=>delete W[R]);function $(R){X(R.target)}function X(R){if(R.index!==null)Q.remove(R.index);for(let F in R.attributes)Q.remove(R.attributes[F]);R.removeEventListener("dispose",$),delete W[R.id],Y.unregister(R);let B=H.get(R);if(B)Q.remove(B),H.delete(R);if(K.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0)delete R._maxInstanceCount;Z.memory.geometries--}function U(R,B){if(W[B.id]!==void 0)return B;return B.addEventListener("dispose",$),W[B.id]=new WeakRef(B),Y.register(B,B.id,B),Z.memory.geometries++,B}function N(R){let B=R.attributes;for(let F in B)Q.update(B[F],J.ARRAY_BUFFER)}function E(R){let B=R.index,F=R.attributes.position,q=0;if(F===void 0)return;let I=B!==null?B.array.length:F.array.length/3-1,_=new(F.count>=65535?HQ:WQ)(Math.ceil(I/3)*6,1),P=_.array;if(B!==null){let D=B.array;q=B.version;for(let M=0,w=0;M<I;M+=3){let f=D[M+0],C=D[M+1],y=D[M+2];P[w++]=f,P[w++]=C,P[w++]=C,P[w++]=y,P[w++]=y,P[w++]=f}}else{q=F.version;for(let D=0,M=0;D<I;D+=3){let w=D+0,f=D+1,C=D+2;P[M++]=w,P[M++]=f,P[M++]=f,P[M++]=C,P[M++]=C,P[M++]=w}}_.version=q;let A=H.get(R);if(A)Q.remove(A);H.set(R,_)}function G(R){let B=H.get(R);if(B){let F=R.index;if(F!==null){if(B.version<F.version)E(R)}}else E(R);return H.get(R)}function O(){for(let R in W){let B=W[R].deref();if(B!==void 0)X(B)}}return{get:U,update:N,getWireframeAttribute:G,dispose:O}}function dG(J,Q,Z){let K;function W(E){K=E}let H,Y;function $(E){H=E.type,Y=E.bytesPerElement}function X(E,G){J.drawElements(K,G,H,E*Y),Z.update(G,K,1)}function U(E,G,O){if(O===0)return;J.drawElementsInstanced(K,G,H,E*Y,O),Z.update(G,K,O)}function N(E,G,O){if(O===0)return;Q.get("WEBGL_multi_draw").multiDrawElementsWEBGL(K,G,0,H,E,0,O);let B=0;for(let F=0;F<O;F++)B+=G[F];Z.update(B,K,1)}this.setMode=W,this.setIndex=$,this.render=X,this.renderInstances=U,this.renderMultiDraw=N}function uG(J){let Q={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function K(H,Y,$){switch(Z.calls++,Y){case J.TRIANGLES:Z.triangles+=$*(H/3);break;case J.LINES:Z.lines+=$*(H/2);break;case J.LINE_STRIP:Z.lines+=$*(H-1);break;case J.LINE_LOOP:Z.lines+=$*H;break;case J.POINTS:Z.points+=$*H;break;default:d0("WebGLInfo: Unknown draw mode:",Y);break}}function W(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:Q,render:Z,programs:null,autoReset:!0,reset:W,update:K}}function cG(J,Q,Z){let K=new WeakMap,W=new RJ;function H(Y,$,X){let U=Y.morphTargetInfluences,N=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,E=N!==void 0?N.length:0,G=K.get($);if(G===void 0||G.count!==E){let w=function(){D.dispose(),K.delete($),$.removeEventListener("dispose",w)};if(G!==void 0)G.texture.dispose();let O=$.morphAttributes.position!==void 0,R=$.morphAttributes.normal!==void 0,B=$.morphAttributes.color!==void 0,F=$.morphAttributes.position||[],q=$.morphAttributes.normal||[],I=$.morphAttributes.color||[],z=0;if(O===!0)z=1;if(R===!0)z=2;if(B===!0)z=3;let _=$.attributes.position.count*z,P=1;if(_>Q.maxTextureSize)P=Math.ceil(_/Q.maxTextureSize),_=Q.maxTextureSize;let A=new Float32Array(_*P*4*E),D=new ZQ(A,_,P,E);D.type=k8,D.needsUpdate=!0;let M=z*4;for(let f=0;f<E;f++){let C=F[f],y=q[f],l=I[f],T=_*P*4*f;for(let c=0;c<C.count;c++){let r=c*M;if(O===!0)W.fromBufferAttribute(C,c),A[T+r+0]=W.x,A[T+r+1]=W.y,A[T+r+2]=W.z,A[T+r+3]=0;if(R===!0)W.fromBufferAttribute(y,c),A[T+r+4]=W.x,A[T+r+5]=W.y,A[T+r+6]=W.z,A[T+r+7]=0;if(B===!0)W.fromBufferAttribute(l,c),A[T+r+8]=W.x,A[T+r+9]=W.y,A[T+r+10]=W.z,A[T+r+11]=l.itemSize===4?W.w:1}}G={count:E,texture:D,size:new l0(_,P)},K.set($,G),$.addEventListener("dispose",w)}if(Y.isInstancedMesh===!0&&Y.morphTexture!==null)X.getUniforms().setValue(J,"morphTexture",Y.morphTexture,Z);else{let O=0;for(let B=0;B<U.length;B++)O+=U[B];let R=$.morphTargetsRelative?1:1-O;X.getUniforms().setValue(J,"morphTargetBaseInfluence",R),X.getUniforms().setValue(J,"morphTargetInfluences",U)}X.getUniforms().setValue(J,"morphTargetsTexture",G.texture,Z),X.getUniforms().setValue(J,"morphTargetsTextureSize",G.size)}return{update:H}}function nG(J,Q,Z,K,W){let H=new WeakMap;function Y(U){let N=W.render.frame,E=U.geometry,G=Q.get(U,E);if(H.get(G)!==N)Q.update(G),H.set(G,N);if(U.isInstancedMesh){if(U.hasEventListener("dispose",X)===!1)U.addEventListener("dispose",X);if(H.get(U)!==N){if(Z.update(U.instanceMatrix,J.ARRAY_BUFFER),U.instanceColor!==null)Z.update(U.instanceColor,J.ARRAY_BUFFER);H.set(U,N)}}if(U.isSkinnedMesh){let O=U.skeleton;if(H.get(O)!==N)O.update(),H.set(O,N)}return G}function $(){H=new WeakMap}function X(U){let N=U.target;if(N.removeEventListener("dispose",X),K.releaseStatesOfObject(N),Z.remove(N.instanceMatrix),N.instanceColor!==null)Z.remove(N.instanceColor)}return{update:Y,dispose:$}}var sG={[YZ]:"LINEAR_TONE_MAPPING",[$Z]:"REINHARD_TONE_MAPPING",[XZ]:"CINEON_TONE_MAPPING",[UZ]:"ACES_FILMIC_TONE_MAPPING",[NZ]:"AGX_TONE_MAPPING",[EZ]:"NEUTRAL_TONE_MAPPING",[GZ]:"CUSTOM_TONE_MAPPING"};function iG(J,Q,Z,K,W,H){let Y=new PJ(Q,Z,{type:J,depthBuffer:W,stencilBuffer:H,samples:K?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),$=null,X=null,U=null,N=new Z8;N.setAttribute("position",new yJ([-1,3,0,-1,-1,0,3,-1,0],3)),N.setAttribute("uv",new yJ([0,2,0,0,2,0],2));let E=new UK({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),G=new kJ(N,E),O=new K9(-1,1,1,-1,0,1),R=null,B=null,F=!1,q,I=null,z=[],_=!1;this.setSize=function(P,A){if(Y.setSize(P,A),$!==null)$.setSize(P,A);if(X!==null)X.setSize(P,A);for(let D=0;D<z.length;D++){let M=z[D];if(M.setSize)M.setSize(P,A)}},this.setEffects=function(P){z=P,_=z.length>0&&z[0].isRenderPass===!0;let{width:A,height:D}=Y;if(z.length>0&&$===null)$=new PJ(A,D,{type:I8,depthBuffer:!1,stencilBuffer:!1}),X=new PJ(A,D,{type:I8,depthBuffer:!1,stencilBuffer:!1});let M=W===!0&&z.some((w)=>w.needsDepthTexture===!0);if(M!==(Y.depthTexture!==null)){if(M===!0&&U===null){if(U=new x8(A,D),H===!0)U.format=S9,U.type=n9}Y.dispose(),Y.depthTexture=M?U:null,Y.resolveDepthBuffer=M,Y.storeMultisampledDepthBuffer=M}for(let w=0;w<z.length;w++){let f=z[w];if(f.setSize)f.setSize(A,D);if(M&&f.needsDepthTexture===!0&&f.setDepthTexture)f.setDepthTexture(U)}},this.begin=function(P,A){if(F)return!1;if(P.toneMapping===Z9&&z.length===0)return!1;if(I=A,A!==null){let{width:D,height:M}=A;if(Y.width!==D||Y.height!==M)this.setSize(D,M)}if(_===!1)P.setRenderTarget(Y);return q=P.toneMapping,P.toneMapping=Z9,!0},this.hasRenderPass=function(){return _},this.end=function(P,A){P.toneMapping=q,F=!0;let D=Y,M=$;for(let w=0;w<z.length;w++){let f=z[w];if(f.enabled===!1)continue;if(f.render(P,M,D,A),f.needsSwap!==!1)D=M,M=M===$?X:$}if(R!==P.outputColorSpace||B!==P.toneMapping){if(R=P.outputColorSpace,B=P.toneMapping,E.defines={},WJ.getTransfer(R)===LJ)E.defines.SRGB_TRANSFER="";let w=sG[B];if(w)E.defines[w]="";E.needsUpdate=!0}E.uniforms.tDiffuse.value=D.texture,P.setRenderTarget(I),P.render(G,O),I=null,F=!1},this.isCompositing=function(){return F},this.dispose=function(){if(Y.dispose(),$!==null)$.dispose();if(X!==null)X.dispose();N.dispose(),E.dispose()}}var ZY=new pJ,KY=new x8(1,1),WY=new EQ(1),HY=new ZQ,YY=new HK,$Y=new GQ,fH=[],bH=[],hH=new Float32Array(16),xH=new Float32Array(9),gH=new Float32Array(4);function j7(J,Q,Z){let K=J[0];if(K<=0||K>0)return J;let W=Q*Z,H=fH[W];if(H===void 0)H=new Float32Array(W),fH[W]=H;if(Q!==0){K.toArray(H,0);for(let Y=1,$=0;Y!==Q;++Y)$+=Z,J[Y].toArray(H,$)}return H}function sJ(J,Q){if(J.length!==Q.length)return!1;for(let Z=0,K=J.length;Z<K;Z++)if(J[Z]!==Q[Z])return!1;return!0}function iJ(J,Q){for(let Z=0,K=Q.length;Z<K;Z++)J[Z]=Q[Z]}function BQ(J,Q){let Z=bH[Q];if(Z===void 0)Z=new Int32Array(Q),bH[Q]=Z;for(let K=0;K!==Q;++K)Z[K]=J.allocateTextureUnit();return Z}function oG(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1f(this.addr,Q),Z[0]=Q}function aG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2f(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(sJ(Z,Q))return;J.uniform2fv(this.addr,Q),iJ(Z,Q)}}function rG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3f(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else if(Q.r!==void 0){if(Z[0]!==Q.r||Z[1]!==Q.g||Z[2]!==Q.b)J.uniform3f(this.addr,Q.r,Q.g,Q.b),Z[0]=Q.r,Z[1]=Q.g,Z[2]=Q.b}else{if(sJ(Z,Q))return;J.uniform3fv(this.addr,Q),iJ(Z,Q)}}function tG(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4f(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(sJ(Z,Q))return;J.uniform4fv(this.addr,Q),iJ(Z,Q)}}function eG(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(sJ(Z,Q))return;J.uniformMatrix2fv(this.addr,!1,Q),iJ(Z,Q)}else{if(sJ(Z,K))return;gH.set(K),J.uniformMatrix2fv(this.addr,!1,gH),iJ(Z,K)}}function J5(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(sJ(Z,Q))return;J.uniformMatrix3fv(this.addr,!1,Q),iJ(Z,Q)}else{if(sJ(Z,K))return;xH.set(K),J.uniformMatrix3fv(this.addr,!1,xH),iJ(Z,K)}}function Q5(J,Q){let Z=this.cache,K=Q.elements;if(K===void 0){if(sJ(Z,Q))return;J.uniformMatrix4fv(this.addr,!1,Q),iJ(Z,Q)}else{if(sJ(Z,K))return;hH.set(K),J.uniformMatrix4fv(this.addr,!1,hH),iJ(Z,K)}}function Z5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1i(this.addr,Q),Z[0]=Q}function K5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2i(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(sJ(Z,Q))return;J.uniform2iv(this.addr,Q),iJ(Z,Q)}}function W5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3i(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(sJ(Z,Q))return;J.uniform3iv(this.addr,Q),iJ(Z,Q)}}function H5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4i(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(sJ(Z,Q))return;J.uniform4iv(this.addr,Q),iJ(Z,Q)}}function Y5(J,Q){let Z=this.cache;if(Z[0]===Q)return;J.uniform1ui(this.addr,Q),Z[0]=Q}function $5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y)J.uniform2ui(this.addr,Q.x,Q.y),Z[0]=Q.x,Z[1]=Q.y}else{if(sJ(Z,Q))return;J.uniform2uiv(this.addr,Q),iJ(Z,Q)}}function X5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z)J.uniform3ui(this.addr,Q.x,Q.y,Q.z),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z}else{if(sJ(Z,Q))return;J.uniform3uiv(this.addr,Q),iJ(Z,Q)}}function U5(J,Q){let Z=this.cache;if(Q.x!==void 0){if(Z[0]!==Q.x||Z[1]!==Q.y||Z[2]!==Q.z||Z[3]!==Q.w)J.uniform4ui(this.addr,Q.x,Q.y,Q.z,Q.w),Z[0]=Q.x,Z[1]=Q.y,Z[2]=Q.z,Z[3]=Q.w}else{if(sJ(Z,Q))return;J.uniform4uiv(this.addr,Q),iJ(Z,Q)}}function IQ(J){if(J.version===0)J.compareFunction=JK,J.needsUpdate=!0;return J}function G5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;let H;if(this.type===J.SAMPLER_2D_SHADOW)H=IQ(KY);else H=ZY;Z.setTexture2D(Q||H,W)}function N5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;Z.setTexture3D(Q||YY,W)}function E5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;let H;if(this.type===J.SAMPLER_CUBE_SHADOW)H=IQ(WY);else H=$Y;Z.setTextureCube(Q||H,W)}function q5(J,Q,Z){let K=this.cache,W=Z.allocateTextureUnit();if(K[0]!==W)J.uniform1i(this.addr,W),K[0]=W;Z.setTexture2DArray(Q||HY,W)}function F5(J){switch(J){case 5126:return oG;case 35664:return aG;case 35665:return rG;case 35666:return tG;case 35674:return eG;case 35675:return J5;case 35676:return Q5;case 5124:case 35670:return Z5;case 35667:case 35671:return K5;case 35668:case 35672:return W5;case 35669:case 35673:return H5;case 5125:return Y5;case 36294:return $5;case 36295:return X5;case 36296:return U5;case 35678:case 36198:case 36298:case 36306:case 35682:return G5;case 35679:case 36299:case 36307:return N5;case 35680:case 36300:case 36308:case 36293:return E5;case 36289:case 36303:case 36311:case 36292:return q5}}function O5(J,Q){J.uniform1fv(this.addr,Q)}function D5(J,Q){let Z=j7(Q,this.size,2);J.uniform2fv(this.addr,Z)}function R5(J,Q){let Z=j7(Q,this.size,3);J.uniform3fv(this.addr,Z)}function M5(J,Q){let Z=j7(Q,this.size,4);J.uniform4fv(this.addr,Z)}function L5(J,Q){let Z=j7(Q,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function V5(J,Q){let Z=j7(Q,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function B5(J,Q){let Z=j7(Q,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function I5(J,Q){J.uniform1iv(this.addr,Q)}function _5(J,Q){J.uniform2iv(this.addr,Q)}function z5(J,Q){J.uniform3iv(this.addr,Q)}function A5(J,Q){J.uniform4iv(this.addr,Q)}function P5(J,Q){J.uniform1uiv(this.addr,Q)}function k5(J,Q){J.uniform2uiv(this.addr,Q)}function C5(J,Q){J.uniform3uiv(this.addr,Q)}function T5(J,Q){J.uniform4uiv(this.addr,Q)}function w5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!sJ(K,H))J.uniform1iv(this.addr,H),iJ(K,H);let Y;if(this.type===J.SAMPLER_2D_SHADOW)Y=IQ(KY);else Y=ZY;for(let $=0;$!==W;++$)Z.setTexture2D(Q[$]||Y,H[$])}function S5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!sJ(K,H))J.uniform1iv(this.addr,H),iJ(K,H);for(let Y=0;Y!==W;++Y)Z.setTexture3D(Q[Y]||YY,H[Y])}function j5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!sJ(K,H))J.uniform1iv(this.addr,H),iJ(K,H);let Y;if(this.type===J.SAMPLER_CUBE_SHADOW)Y=IQ(WY);else Y=$Y;for(let $=0;$!==W;++$)Z.setTextureCube(Q[$]||Y,H[$])}function v5(J,Q,Z){let K=this.cache,W=Q.length,H=BQ(Z,W);if(!sJ(K,H))J.uniform1iv(this.addr,H),iJ(K,H);for(let Y=0;Y!==W;++Y)Z.setTexture2DArray(Q[Y]||HY,H[Y])}function y5(J){switch(J){case 5126:return O5;case 35664:return D5;case 35665:return R5;case 35666:return M5;case 35674:return L5;case 35675:return V5;case 35676:return B5;case 5124:case 35670:return I5;case 35667:case 35671:return _5;case 35668:case 35672:return z5;case 35669:case 35673:return A5;case 5125:return P5;case 36294:return k5;case 36295:return C5;case 36296:return T5;case 35678:case 36198:case 36298:case 36306:case 35682:return w5;case 35679:case 36299:case 36307:return S5;case 35680:case 36300:case 36308:case 36293:return j5;case 36289:case 36303:case 36311:case 36292:return v5}}class XY{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.setValue=F5(Q.type)}}class UY{constructor(J,Q,Z){this.id=J,this.addr=Z,this.cache=[],this.type=Q.type,this.size=Q.size,this.setValue=y5(Q.type)}}class GY{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,Q,Z){let K=this.seq;for(let W=0,H=K.length;W!==H;++W){let Y=K[W];Y.setValue(J,Q[Y.id],Z)}}}var PK=/(\w+)(\])?(\[|\.)?/g;function pH(J,Q){J.seq.push(Q),J.map[Q.id]=Q}function f5(J,Q,Z){let K=J.name,W=K.length;PK.lastIndex=0;while(!0){let H=PK.exec(K),Y=PK.lastIndex,$=H[1],X=H[2]==="]",U=H[3];if(X)$=$|0;if(U===void 0||U==="["&&Y+2===W){pH(Z,U===void 0?new XY($,J,Q):new UY($,J,Q));break}else{let E=Z.map[$];if(E===void 0)E=new GY($),pH(Z,E);Z=E}}}class X6{constructor(J,Q){this.seq=[],this.map={};let Z=J.getProgramParameter(Q,J.ACTIVE_UNIFORMS);for(let H=0;H<Z;++H){let Y=J.getActiveUniform(Q,H),$=J.getUniformLocation(Q,Y.name);f5(Y,$,this)}let K=[],W=[];for(let H of this.seq)if(H.type===J.SAMPLER_2D_SHADOW||H.type===J.SAMPLER_CUBE_SHADOW||H.type===J.SAMPLER_2D_ARRAY_SHADOW)K.push(H);else W.push(H);if(K.length>0)this.seq=K.concat(W)}setValue(J,Q,Z,K){let W=this.map[Q];if(W!==void 0)W.setValue(J,Z,K)}setOptional(J,Q,Z){let K=Q[Z];if(K!==void 0)this.setValue(J,Z,K)}static upload(J,Q,Z,K){for(let W=0,H=Q.length;W!==H;++W){let Y=Q[W],$=Z[Y.id];if($.needsUpdate!==!1)Y.setValue(J,$.value,K)}}static seqWithValue(J,Q){let Z=[];for(let K=0,W=J.length;K!==W;++K){let H=J[K];if(H.id in Q)Z.push(H)}return Z}}function mH(J,Q,Z){let K=J.createShader(Q);return J.shaderSource(K,Z),J.compileShader(K),K}var b5=37297,h5=0;function x5(J,Q){let Z=J.split(`
`),K=[],W=Math.max(Q-6,0),H=Math.min(Q+6,Z.length);for(let Y=W;Y<H;Y++){let $=Y+1;K.push(`${$===Q?">":" "} ${$}: ${Z[Y]}`)}return K.join(`
`)}var lH=new u0;function g5(J){WJ._getMatrix(lH,WJ.workingColorSpace,J);let Q=`mat3( ${lH.elements.map((Z)=>Z.toFixed(4))} )`;switch(WJ.getTransfer(J)){case rZ:return[Q,"LinearTransferOETF"];case LJ:return[Q,"sRGBTransferOETF"];default:return m0("WebGLProgram: Unsupported color space: ",J),[Q,"LinearTransferOETF"]}}function dH(J,Q,Z){let K=J.getShaderParameter(Q,J.COMPILE_STATUS),H=(J.getShaderInfoLog(Q)||"").trim();if(K&&H==="")return"";let Y=/ERROR: 0:(\d+)/.exec(H);if(Y){let $=parseInt(Y[1]);return Z.toUpperCase()+`

`+H+`

`+x5(J.getShaderSource(Q),$)}else return H}function p5(J,Q){let Z=g5(Q);return[`vec4 ${J}( vec4 value ) {`,`	return ${Z[1]}( vec4( ${Z[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m5={[YZ]:"Linear",[$Z]:"Reinhard",[XZ]:"Cineon",[UZ]:"ACESFilmic",[NZ]:"AgX",[EZ]:"Neutral",[GZ]:"Custom"};function l5(J,Q){let Z=m5[Q];if(Z===void 0)return m0("WebGLProgram: Unsupported toneMapping:",Q),"vec3 "+J+"( vec3 color ) { return LinearToneMapping( color ); }";return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}var LQ=new h;function d5(){WJ.getLuminanceCoefficients(LQ);let J=LQ.x.toFixed(4),Q=LQ.y.toFixed(4),Z=LQ.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${J}, ${Q}, ${Z} );`,"\treturn dot( weights, rgb );","}"].join(`
`)}function u5(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",J.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($6).join(`
`)}function c5(J){let Q=[];for(let Z in J){let K=J[Z];if(K===!1)continue;Q.push("#define "+Z+" "+K)}return Q.join(`
`)}function n5(J,Q){let Z={},K=J.getProgramParameter(Q,J.ACTIVE_ATTRIBUTES);for(let W=0;W<K;W++){let H=J.getActiveAttrib(Q,W),Y=H.name,$=1;if(H.type===J.FLOAT_MAT2)$=2;if(H.type===J.FLOAT_MAT3)$=3;if(H.type===J.FLOAT_MAT4)$=4;Z[Y]={type:H.type,location:J.getAttribLocation(Q,Y),locationSize:$}}return Z}function $6(J){return J!==""}function uH(J,Q){let Z=Q.numSpotLightShadows+Q.numSpotLightMaps-Q.numSpotLightShadowsWithMaps;return J.replace(/NUM_SUN_LIGHTS/g,Q.numSunLights).replace(/NUM_DIR_LIGHTS/g,Q.numDirLights).replace(/NUM_SPOT_LIGHTS/g,Q.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,Q.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,Q.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,Q.numPointLights).replace(/NUM_HEMI_LIGHTS/g,Q.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,Q.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,Q.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,Q.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,Q.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,Q.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,Q.numLightProbeGrids)}function cH(J,Q){return J.replace(/NUM_CLIPPING_PLANES/g,Q.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,Q.numClippingPlanes-Q.numClipIntersection)}var s5=/^[ \t]*#include +<([\w\d./]+)>/gm;function CK(J){return J.replace(s5,i5)}function i5(J,Q){let Z=o0[Q];if(Z===void 0)throw Error("THREE.WebGLProgram: Can not resolve #include <"+Q+">");return CK(Z)}var o5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function nH(J){return J.replace(o5,a5)}function a5(J,Q,Z,K){let W="";for(let H=parseInt(Q);H<parseInt(Z);H++)W+=K.replace(/\[\s*i\s*\]/g,"[ "+H+" ]").replace(/UNROLLED_LOOP_INDEX/g,H);return W}function sH(J){let Q=`precision ${J.precision} float;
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
#define LOW_PRECISION`;return Q}var r5={[i7]:"SHADOWMAP_TYPE_PCF",[z7]:"SHADOWMAP_TYPE_VSM"};function t5(J){return r5[J.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var e5={[k7]:"ENVMAP_MODE_REFRACTION"};function JN(J){if(J.envMap===!1)return"ENVMAP_MODE_REFLECTION";return e5[J.envMapMode]||"ENVMAP_MODE_REFLECTION"}var QN={[HH]:"ENVMAP_BLENDING_MULTIPLY",[YH]:"ENVMAP_BLENDING_MIX",[$H]:"ENVMAP_BLENDING_ADD"};function ZN(J){if(J.envMap===!1)return"ENVMAP_BLENDING_NONE";return QN[J.combine]||"ENVMAP_BLENDING_NONE"}function KN(J,Q,Z,K){let W=J.getContext(),H=Z.defines,Y=Z.vertexShader,$=Z.fragmentShader,X=t5(Z),U=Z.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",N=JN(Z),E=ZN(Z),G=u5(Z),O=c5(H),R=W.createProgram(),B,F,q=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(B=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O].filter($6).join(`
`),B.length>0)B+=`
`;if(F=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O].filter($6).join(`
`),F.length>0)F+=`
`}else B=[sH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.batchingColor?"#define USE_BATCHING_COLOR":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.instancingMorph?"#define USE_INSTANCING_MORPH":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+N:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+Z.diffuseRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexNormals?"#define HAS_NORMAL":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","\tuniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter($6).join(`
`),F=[sH(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,O,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+U:"",Z.envMap?"#define "+N:"",Z.envMap?"#define "+E:"",Z.envMapPMREM?"#define ENVMAP_MAX_LOD "+Z.envMapMaxLod+".0":"",Z.envMapPMREM?"#define ENVMAP_SIZE "+Z.envMapSize+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",Z.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",Z.dispersion?"#define USE_DISPERSION":"",Z.retroreflection?"#define USE_RETROREFLECTION":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas||Z.batchingColor?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+X:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",Z.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",Z.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==Z9?"#define TONE_MAPPING":"",Z.toneMapping!==Z9?o0.tonemapping_pars_fragment:"",Z.toneMapping!==Z9?l5("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",o0.colorspace_pars_fragment,p5("linearToOutputTexel",Z.outputColorSpace),d5(),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter($6).join(`
`);if(Y=CK(Y),Y=uH(Y,Z),Y=cH(Y,Z),$=CK($),$=uH($,Z),$=cH($,Z),Y=nH(Y),$=nH($),Z.isRawShaderMaterial!==!0)q=`#version 300 es
`,B=[G,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+B,F=["#define varying in",Z.glslVersion===QK?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion===QK?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F;let I=q+B+Y,z=q+F+$,_=mH(W,W.VERTEX_SHADER,I),P=mH(W,W.FRAGMENT_SHADER,z);if(W.attachShader(R,_),W.attachShader(R,P),Z.index0AttributeName!==void 0)W.bindAttribLocation(R,0,Z.index0AttributeName);else if(Z.hasPositionAttribute===!0)W.bindAttribLocation(R,0,"position");W.linkProgram(R);function A(f){if(J.debug.checkShaderErrors){let C=W.getProgramInfoLog(R)||"",y=W.getShaderInfoLog(_)||"",l=W.getShaderInfoLog(P)||"",T=C.trim(),c=y.trim(),r=l.trim(),p=!0,X0=!0;if(W.getProgramParameter(R,W.LINK_STATUS)===!1)if(p=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,R,_,P);else{let n=dH(W,_,"vertex"),Z0=dH(W,P,"fragment");d0("WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(R,W.VALIDATE_STATUS)+`

Material Name: `+f.name+`
Material Type: `+f.type+`

Program Info Log: `+T+`
`+n+`
`+Z0)}else if(T!=="")m0("WebGLProgram: Program Info Log:",T);else if(c===""||r==="")X0=!1;if(X0)f.diagnostics={runnable:p,programLog:T,vertexShader:{log:c,prefix:B},fragmentShader:{log:r,prefix:F}}}W.deleteShader(_),W.deleteShader(P),D=new X6(W,R),M=n5(W,R)}let D;this.getUniforms=function(){if(D===void 0)A(this);return D};let M;this.getAttributes=function(){if(M===void 0)A(this);return M};let w=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(w===!1)w=W.getProgramParameter(R,b5);return w},this.destroy=function(){K.releaseStatesOfProgram(this),W.deleteProgram(R),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=h5++,this.cacheKey=Q,this.usedTimes=1,this.program=R,this.vertexShader=_,this.fragmentShader=P,this}var WN=0;class NY{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J,Q,Z){let K=this._getShaderCacheForMaterial(J);if(K.has(Q)===!1)K.add(Q),Q.usedTimes++;if(K.has(Z)===!1)K.add(Z),Z.usedTimes++;return this}remove(J){let Q=this.materialCache.get(J);for(let Z of Q)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderStage(J){return this._getShaderStage(J.vertexShader)}getFragmentShaderStage(J){return this._getShaderStage(J.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let Q=this.materialCache,Z=Q.get(J);if(Z===void 0)Z=new Set,Q.set(J,Z);return Z}_getShaderStage(J){let Q=this.shaderCache,Z=Q.get(J);if(Z===void 0)Z=new EY(J),Q.set(J,Z);return Z}}class EY{constructor(J){this.id=WN++,this.code=J,this.usedTimes=0}}function HN(J){return J===s9||J===e6||J===JQ}function YN(J,Q,Z,K,W,H){let Y=new e7,$=new NY,X=new Set,U=[],N=new Map,E=K.logarithmicDepthBuffer,G={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function O(D){if(X.add(D),D===0)return"uv";return`uv${D}`}function R(D,M,w,f,C,y){let l=f.fog,T=C.geometry,c=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?f.environment:null,r=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap,p=Q.get(D.envMap||c,r),X0=G[D.type],n=K.precision;if(D.precision!==null){if(n=K.getMaxPrecision(D.precision),n!==D.precision)m0("WebGLProgram.getParameters:",D.precision,"not supported, using",n,"instead.")}let Z0=T.morphAttributes.position||T.morphAttributes.normal||T.morphAttributes.color,U0=Z0!==void 0?Z0.length:0,_0=0;if(T.morphAttributes.position!==void 0)_0=1;if(T.morphAttributes.normal!==void 0)_0=2;if(T.morphAttributes.color!==void 0)_0=3;let x,t,Q0,H0;if(X0){let W0=H9[X0];x=W0.vertexShader,t=W0.fragmentShader}else{x=D.vertexShader,t=D.fragmentShader;let W0=$.getVertexShaderStage(D),x0=$.getFragmentShaderStage(D);$.update(D,W0,x0),Q0=W0.id,H0=x0.id}let Y0=J.getRenderTarget(),i=J.state.buffers.depth.getReversed(),G0=C.isInstancedMesh===!0,B0=C.isBatchedMesh===!0,D0=!!D.map,j0=!!D.matcap,p0=!!p,s0=p0&&p.isPMREMTexture===!0,XJ=!!D.aoMap,HJ=!!D.lightMap,qJ=!!D.bumpMap&&D.wireframe===!1,NJ=!!D.normalMap,bJ=!!D.displacementMap,hJ=!!D.emissiveMap,vJ=!!D.metalnessMap,J8=!!D.roughnessMap,b=D.anisotropy>0,uJ=D.clearcoat>0,UJ=D.diffuseRoughness>0,BJ=D.dispersion>0,L0=D.retroreflectivity>0,YJ=D.iridescence>0,b0=D.sheen>0,g0=D.transmission>0,IJ=b&&!!D.anisotropyMap,k=uJ&&!!D.clearcoatMap,V=uJ&&!!D.clearcoatNormalMap,g=uJ&&!!D.clearcoatRoughnessMap,$0=UJ&&!!D.diffuseRoughnessMap,K0=YJ&&!!D.iridescenceMap,F0=YJ&&!!D.iridescenceThicknessMap,R0=b0&&!!D.sheenColorMap,o=b0&&!!D.sheenRoughnessMap,e=!!D.specularMap,O0=!!D.specularColorMap,v=!!D.specularIntensityMap,J0=g0&&!!D.transmissionMap,a=g0&&!!D.thicknessMap,N0=!!D.gradientMap,q0=!!D.alphaMap,M0=D.alphaTest>0,v0=!!D.alphaHash,T0=!!D.extensions,z0=Z9;if(D.toneMapped){if(Y0===null||Y0.isXRRenderTarget===!0)z0=J.toneMapping}let S=s0?p.isCompressedCubeTexture?p.image[0].mipmaps:p.mipmaps:null,s={shaderID:X0,shaderType:D.type,shaderName:D.name,vertexShader:x,fragmentShader:t,defines:D.defines,customVertexShaderID:Q0,customFragmentShaderID:H0,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:n,batching:B0,batchingColor:B0&&C._colorsTexture!==null,instancing:G0,instancingColor:G0&&C.instanceColor!==null,instancingMorph:G0&&C.morphTexture!==null,outputColorSpace:Y0===null?J.outputColorSpace:Y0.isXRRenderTarget===!0?Y0.texture.colorSpace:WJ.workingColorSpace,alphaToCoverage:!!D.alphaToCoverage,map:D0,matcap:j0,envMap:p0,envMapMode:p0&&p.mapping,envMapPMREM:s0,envMapMaxLod:s0?S.length-1:null,envMapSize:s0?S[0].width:null,aoMap:XJ,lightMap:HJ,bumpMap:qJ,normalMap:NJ,displacementMap:bJ,emissiveMap:hJ,normalMapObjectSpace:NJ&&D.normalMapType===FH,normalMapTangentSpace:NJ&&D.normalMapType===oZ,packedNormalMap:NJ&&D.normalMapType===oZ&&HN(D.normalMap.format),metalnessMap:vJ,roughnessMap:J8,anisotropy:b,anisotropyMap:IJ,clearcoat:uJ,clearcoatMap:k,clearcoatNormalMap:V,clearcoatRoughnessMap:g,diffuseRoughness:UJ,diffuseRoughnessMap:$0,dispersion:BJ,retroreflection:L0,iridescence:YJ,iridescenceMap:K0,iridescenceThicknessMap:F0,sheen:b0,sheenColorMap:R0,sheenRoughnessMap:o,specularMap:e,specularColorMap:O0,specularIntensityMap:v,transmission:g0,transmissionMap:J0,thicknessMap:a,gradientMap:N0,opaque:D.transparent===!1&&D.blending===c9&&D.alphaToCoverage===!1,alphaMap:q0,alphaTest:M0,alphaHash:v0,combine:D.combine,mapUv:D0&&O(D.map.channel),aoMapUv:XJ&&O(D.aoMap.channel),lightMapUv:HJ&&O(D.lightMap.channel),bumpMapUv:qJ&&O(D.bumpMap.channel),normalMapUv:NJ&&O(D.normalMap.channel),displacementMapUv:bJ&&O(D.displacementMap.channel),emissiveMapUv:hJ&&O(D.emissiveMap.channel),metalnessMapUv:vJ&&O(D.metalnessMap.channel),roughnessMapUv:J8&&O(D.roughnessMap.channel),anisotropyMapUv:IJ&&O(D.anisotropyMap.channel),clearcoatMapUv:k&&O(D.clearcoatMap.channel),clearcoatNormalMapUv:V&&O(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:g&&O(D.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$0&&O(D.diffuseRoughnessMap.channel),iridescenceMapUv:K0&&O(D.iridescenceMap.channel),iridescenceThicknessMapUv:F0&&O(D.iridescenceThicknessMap.channel),sheenColorMapUv:R0&&O(D.sheenColorMap.channel),sheenRoughnessMapUv:o&&O(D.sheenRoughnessMap.channel),specularMapUv:e&&O(D.specularMap.channel),specularColorMapUv:O0&&O(D.specularColorMap.channel),specularIntensityMapUv:v&&O(D.specularIntensityMap.channel),transmissionMapUv:J0&&O(D.transmissionMap.channel),thicknessMapUv:a&&O(D.thicknessMap.channel),alphaMapUv:q0&&O(D.alphaMap.channel),vertexTangents:!!T.attributes.tangent&&(NJ||b),vertexNormals:!!T.attributes.normal,vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!T.attributes.color&&T.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!T.attributes.uv&&(D0||q0),fog:!!l,useFog:D.fog===!0,fogExp2:!!l&&l.isFogExp2,flatShading:D.wireframe===!1&&(D.flatShading===!0||T.attributes.normal===void 0&&NJ===!1&&(D.isMeshLambertMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isMeshPhysicalMaterial)),sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:E,reversedDepthBuffer:i,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:T.attributes.position!==void 0,morphTargets:T.morphAttributes.position!==void 0,morphNormals:T.morphAttributes.normal!==void 0,morphColors:T.morphAttributes.color!==void 0,morphTargetsCount:U0,morphTextureStride:_0,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:y.filter((W0)=>W0.texture!==null).length,numClippingPlanes:H.numPlanes,numClipIntersection:H.numIntersection,dithering:D.dithering,shadowMapEnabled:J.shadowMap.enabled&&w.length>0,shadowMapType:J.shadowMap.type,toneMapping:z0,decodeVideoTexture:D0&&D.map.isVideoTexture===!0&&WJ.getTransfer(D.map.colorSpace)===LJ,decodeVideoTextureEmissive:hJ&&D.emissiveMap.isVideoTexture===!0&&WJ.getTransfer(D.emissiveMap.colorSpace)===LJ,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===G8,flipSided:D.side===U8,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:T0&&D.extensions.clipCullDistance===!0&&Z.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(T0&&D.extensions.multiDraw===!0||B0)&&Z.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:Z.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return s.vertexUv1s=X.has(1),s.vertexUv2s=X.has(2),s.vertexUv3s=X.has(3),X.clear(),s}function B(D){let M=[];if(D.shaderID)M.push(D.shaderID);else M.push(D.customVertexShaderID),M.push(D.customFragmentShaderID);if(D.defines!==void 0)for(let w in D.defines)M.push(w),M.push(D.defines[w]);if(D.isRawShaderMaterial===!1)F(M,D),q(M,D),M.push(J.outputColorSpace);return M.push(D.customProgramCacheKey),M.join()}function F(D,M){D.push(M.precision),D.push(M.outputColorSpace),D.push(M.envMapMode),D.push(M.envMapPMREM),D.push(M.envMapMaxLod),D.push(M.envMapSize),D.push(M.mapUv),D.push(M.alphaMapUv),D.push(M.lightMapUv),D.push(M.aoMapUv),D.push(M.bumpMapUv),D.push(M.normalMapUv),D.push(M.displacementMapUv),D.push(M.emissiveMapUv),D.push(M.metalnessMapUv),D.push(M.roughnessMapUv),D.push(M.anisotropyMapUv),D.push(M.clearcoatMapUv),D.push(M.clearcoatNormalMapUv),D.push(M.clearcoatRoughnessMapUv),D.push(M.diffuseRoughnessMapUv),D.push(M.iridescenceMapUv),D.push(M.iridescenceThicknessMapUv),D.push(M.sheenColorMapUv),D.push(M.sheenRoughnessMapUv),D.push(M.specularMapUv),D.push(M.specularColorMapUv),D.push(M.specularIntensityMapUv),D.push(M.transmissionMapUv),D.push(M.thicknessMapUv),D.push(M.combine),D.push(M.fogExp2),D.push(M.sizeAttenuation),D.push(M.morphTargetsCount),D.push(M.numSunLights),D.push(M.numDirLights),D.push(M.numPointLights),D.push(M.numSpotLights),D.push(M.numSpotLightMaps),D.push(M.numHemiLights),D.push(M.numRectAreaLights),D.push(M.numSunLightShadows),D.push(M.numDirLightShadows),D.push(M.numPointLightShadows),D.push(M.numSpotLightShadows),D.push(M.numSpotLightShadowsWithMaps),D.push(M.numLightProbes),D.push(M.numLightProbeGrids),D.push(M.shadowMapType),D.push(M.toneMapping),D.push(M.numClippingPlanes),D.push(M.numClipIntersection),D.push(M.depthPacking)}function q(D,M){if(Y.disableAll(),M.instancing)Y.enable(0);if(M.instancingColor)Y.enable(1);if(M.instancingMorph)Y.enable(2);if(M.matcap)Y.enable(3);if(M.envMap)Y.enable(4);if(M.normalMapObjectSpace)Y.enable(5);if(M.normalMapTangentSpace)Y.enable(6);if(M.clearcoat)Y.enable(7);if(M.iridescence)Y.enable(8);if(M.alphaTest)Y.enable(9);if(M.vertexColors)Y.enable(10);if(M.vertexAlphas)Y.enable(11);if(M.vertexUv1s)Y.enable(12);if(M.vertexUv2s)Y.enable(13);if(M.vertexUv3s)Y.enable(14);if(M.vertexTangents)Y.enable(15);if(M.anisotropy)Y.enable(16);if(M.alphaHash)Y.enable(17);if(M.batching)Y.enable(18);if(M.dispersion)Y.enable(19);if(M.retroreflection)Y.enable(24);if(M.diffuseRoughness)Y.enable(25);if(M.batchingColor)Y.enable(20);if(M.gradientMap)Y.enable(21);if(M.packedNormalMap)Y.enable(22);if(M.vertexNormals)Y.enable(23);if(D.push(Y.mask),Y.disableAll(),M.fog)Y.enable(0);if(M.useFog)Y.enable(1);if(M.flatShading)Y.enable(2);if(M.logarithmicDepthBuffer)Y.enable(3);if(M.reversedDepthBuffer)Y.enable(4);if(M.skinning)Y.enable(5);if(M.morphTargets)Y.enable(6);if(M.morphNormals)Y.enable(7);if(M.morphColors)Y.enable(8);if(M.premultipliedAlpha)Y.enable(9);if(M.shadowMapEnabled)Y.enable(10);if(M.doubleSided)Y.enable(11);if(M.flipSided)Y.enable(12);if(M.useDepthPacking)Y.enable(13);if(M.dithering)Y.enable(14);if(M.transmission)Y.enable(15);if(M.sheen)Y.enable(16);if(M.opaque)Y.enable(17);if(M.pointsUvs)Y.enable(18);if(M.decodeVideoTexture)Y.enable(19);if(M.decodeVideoTextureEmissive)Y.enable(20);if(M.alphaToCoverage)Y.enable(21);if(M.numLightProbeGrids>0)Y.enable(22);if(M.hasPositionAttribute)Y.enable(23);D.push(Y.mask)}function I(D){let M=G[D.type],w;if(M){let f=H9[M];w=PH.clone(f.uniforms)}else w=D.uniforms;return w}function z(D,M){let w=N.get(M);if(w!==void 0)++w.usedTimes;else w=new KN(J,M,D,W),U.push(w),N.set(M,w);return w}function _(D){if(--D.usedTimes===0){let M=U.indexOf(D);U[M]=U[U.length-1],U.pop(),N.delete(D.cacheKey),D.destroy()}}function P(D){$.remove(D)}function A(){$.dispose()}return{getParameters:R,getProgramCacheKey:B,getUniforms:I,acquireProgram:z,releaseProgram:_,releaseShaderCache:P,programs:U,dispose:A}}function $N(){let J=new WeakMap;function Q(Y){return J.has(Y)}function Z(Y){let $=J.get(Y);if($===void 0)$={},J.set(Y,$);return $}function K(Y){J.delete(Y)}function W(Y,$,X){J.get(Y)[$]=X}function H(){J=new WeakMap}return{has:Q,get:Z,remove:K,update:W,dispose:H}}function XN(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.material.id!==Q.material.id)return J.material.id-Q.material.id;else if(J.materialVariant!==Q.materialVariant)return J.materialVariant-Q.materialVariant;else if(J.z!==Q.z)return J.z-Q.z;else return J.id-Q.id}function iH(J,Q){if(J.groupOrder!==Q.groupOrder)return J.groupOrder-Q.groupOrder;else if(J.renderOrder!==Q.renderOrder)return J.renderOrder-Q.renderOrder;else if(J.z!==Q.z)return Q.z-J.z;else return J.id-Q.id}function oH(){let J=[],Q=0,Z=[],K=[],W=[];function H(){Q=0,Z.length=0,K.length=0,W.length=0}function Y(G){let O=0;if(G.isInstancedMesh)O+=2;if(G.isSkinnedMesh)O+=1;return O}function $(G,O,R,B,F,q){let I=J[Q];if(I===void 0)I={id:G.id,object:G,geometry:O,material:R,materialVariant:Y(G),groupOrder:B,renderOrder:G.renderOrder,z:F,group:q},J[Q]=I;else I.id=G.id,I.object=G,I.geometry=O,I.material=R,I.materialVariant=Y(G),I.groupOrder=B,I.renderOrder=G.renderOrder,I.z=F,I.group=q;return Q++,I}function X(G,O,R,B,F,q,I){if(I.reversedDepth===!0)F=-F;let z=$(G,O,R,B,F,q);if(R.transmission>0)K.push(z);else if(R.transparent===!0)W.push(z);else Z.push(z)}function U(G,O,R,B,F,q){let I=$(G,O,R,B,F,q);if(R.transmission>0)K.unshift(I);else if(R.transparent===!0)W.unshift(I);else Z.unshift(I)}function N(G,O){if(Z.length>1)Z.sort(G||XN);if(K.length>1)K.sort(O||iH);if(W.length>1)W.sort(O||iH)}function E(){for(let G=Q,O=J.length;G<O;G++){let R=J[G];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:Z,transmissive:K,transparent:W,init:H,push:X,unshift:U,finish:E,sort:N}}function UN(){let J=new WeakMap;function Q(K,W){let H=J.get(K),Y;if(H===void 0)Y=new oH,J.set(K,[Y]);else if(W>=H.length)Y=new oH,H.push(Y);else Y=H[W];return Y}function Z(){J=new WeakMap}return{get:Q,dispose:Z}}function GN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={direction:new h,color:new $J};break;case"SpotLight":Z={position:new h,direction:new h,color:new $J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new h,color:new $J,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new h,skyColor:new $J,groundColor:new $J};break;case"RectAreaLight":Z={color:new $J,position:new h,halfWidth:new h,halfHeight:new h};break}return J[Q.id]=Z,Z}}}function NN(){let J={};return{get:function(Q){if(J[Q.id]!==void 0)return J[Q.id];let Z;switch(Q.type){case"SunLight":case"DirectionalLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"SpotLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0};break;case"PointLight":Z={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l0,shadowCameraNear:1,shadowCameraFar:1000};break}return J[Q.id]=Z,Z}}}var EN=0;function qN(J,Q){return(Q.castShadow?2:0)-(J.castShadow?2:0)+(Q.map?1:0)-(J.map?1:0)}function FN(J){let Q=new GN,Z=NN(),K={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let U=0;U<9;U++)K.probe.push(new h);let W=new h,H=new t0,Y=new t0;function $(U){let N=0,E=0,G=0;for(let y=0;y<9;y++)K.probe[y].set(0,0,0);let O=0,R=0,B=0,F=0,q=0,I=0,z=0,_=0,P=0,A=0,D=0,M=0,w=0,f=0;U.sort(qN);for(let y=0,l=U.length;y<l;y++){let T=U[y],c=T.color,r=T.intensity,p=T.distance,X0=null;if(T.shadow&&T.shadow.map)if(T.shadow.map.texture.format===s9)X0=T.shadow.map.texture;else X0=T.shadow.map.depthTexture||T.shadow.map.texture;if(T.isAmbientLight)N+=c.r*r,E+=c.g*r,G+=c.b*r;else if(T.isLightProbe){for(let n=0;n<9;n++)K.probe[n].addScaledVector(T.sh.coefficients[n],r);f++}else if(T.isSunLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z0=T.shadow,U0=Z.get(T);U0.shadowIntensity=Z0.intensity,U0.shadowBias=Z0.bias,U0.shadowNormalBias=Z0.normalBias,U0.shadowRadius=Z0.radius,U0.shadowMapSize.copy(Z0.mapSize).multiply(Z0.getFrameExtents()),K.sunShadow[R]=U0,K.sunShadowMap[R]=X0;let _0=Z0.getViewportCount();for(let x=0;x<_0;x++)K.sunShadowMatrix[B+x]=Z0.getMatrix(x),K.sunShadowCascade[B+x]=Z0._cascadeData[x];B+=_0,R++}K.sun[O]=n,O++}else if(T.isDirectionalLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let Z0=T.shadow,U0=Z.get(T);U0.shadowIntensity=Z0.intensity,U0.shadowBias=Z0.bias,U0.shadowNormalBias=Z0.normalBias,U0.shadowRadius=Z0.radius,U0.shadowMapSize=Z0.mapSize,K.directionalShadow[F]=U0,K.directionalShadowMap[F]=X0,K.directionalShadowMatrix[F]=T.shadow.matrix,P++}K.directional[F]=n,F++}else if(T.isSpotLight){let n=Q.get(T);n.position.setFromMatrixPosition(T.matrixWorld),n.color.copy(c).multiplyScalar(r),n.distance=p,n.coneCos=Math.cos(T.angle),n.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),n.decay=T.decay,K.spot[I]=n;let Z0=T.shadow;if(T.map){if(K.spotLightMap[M]=T.map,M++,Z0.updateMatrices(T),T.castShadow)w++}if(K.spotLightMatrix[I]=Z0.matrix,T.castShadow){let U0=Z.get(T);U0.shadowIntensity=Z0.intensity,U0.shadowBias=Z0.bias,U0.shadowNormalBias=Z0.normalBias,U0.shadowRadius=Z0.radius,U0.shadowMapSize=Z0.mapSize,K.spotShadow[I]=U0,K.spotShadowMap[I]=X0,D++}I++}else if(T.isRectAreaLight){let n=Q.get(T);n.color.copy(c).multiplyScalar(r),n.halfWidth.set(T.width*0.5,0,0),n.halfHeight.set(0,T.height*0.5,0),K.rectArea[z]=n,z++}else if(T.isPointLight){let n=Q.get(T);if(n.color.copy(T.color).multiplyScalar(T.intensity),n.distance=T.distance,n.decay=T.decay,T.castShadow){let Z0=T.shadow,U0=Z.get(T);U0.shadowIntensity=Z0.intensity,U0.shadowBias=Z0.bias,U0.shadowNormalBias=Z0.normalBias,U0.shadowRadius=Z0.radius,U0.shadowMapSize=Z0.mapSize,U0.shadowCameraNear=Z0.camera.near,U0.shadowCameraFar=Z0.camera.far,K.pointShadow[q]=U0,K.pointShadowMap[q]=X0,K.pointShadowMatrix[q]=T.shadow.matrix,A++}K.point[q]=n,q++}else if(T.isHemisphereLight){let n=Q.get(T);n.skyColor.copy(T.color).multiplyScalar(r),n.groundColor.copy(T.groundColor).multiplyScalar(r),K.hemi[_]=n,_++}}if(z>0)if(J.has("OES_texture_float_linear")===!0)K.rectAreaLTC1=A0.LTC_FLOAT_1,K.rectAreaLTC2=A0.LTC_FLOAT_2;else K.rectAreaLTC1=A0.LTC_HALF_1,K.rectAreaLTC2=A0.LTC_HALF_2;K.ambient[0]=N,K.ambient[1]=E,K.ambient[2]=G;let C=K.hash;if(C.sunLength!==O||C.directionalLength!==F||C.pointLength!==q||C.spotLength!==I||C.rectAreaLength!==z||C.hemiLength!==_||C.numSunShadows!==R||C.numDirectionalShadows!==P||C.numPointShadows!==A||C.numSpotShadows!==D||C.numSpotMaps!==M||C.numLightProbes!==f)K.sun.length=O,K.directional.length=F,K.spot.length=I,K.rectArea.length=z,K.point.length=q,K.hemi.length=_,K.sunShadow.length=R,K.sunShadowMap.length=R,K.sunShadowMatrix.length=B,K.sunShadowCascade.length=B,K.directionalShadow.length=P,K.directionalShadowMap.length=P,K.directionalShadowMatrix.length=P,K.pointShadow.length=A,K.pointShadowMap.length=A,K.pointShadowMatrix.length=A,K.spotShadow.length=D,K.spotShadowMap.length=D,K.spotLightMatrix.length=D+M-w,K.spotLightMap.length=M,K.numSpotLightShadowsWithMaps=w,K.numLightProbes=f,C.sunLength=O,C.directionalLength=F,C.pointLength=q,C.spotLength=I,C.rectAreaLength=z,C.hemiLength=_,C.numSunShadows=R,C.numDirectionalShadows=P,C.numPointShadows=A,C.numSpotShadows=D,C.numSpotMaps=M,C.numLightProbes=f,K.version=EN++}function X(U,N){let E=0,G=0,O=0,R=0,B=0,F=0,q=N.matrixWorldInverse;for(let I=0,z=U.length;I<z;I++){let _=U[I];if(_.isSunLight){let P=K.sun[E];P.direction.setFromMatrixPosition(_.matrixWorld),P.direction.transformDirection(q),E++}else if(_.isDirectionalLight){let P=K.directional[G];P.direction.setFromMatrixPosition(_.matrixWorld),W.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(W),P.direction.transformDirection(q),G++}else if(_.isSpotLight){let P=K.spot[R];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(q),P.direction.setFromMatrixPosition(_.matrixWorld),W.setFromMatrixPosition(_.target.matrixWorld),P.direction.sub(W),P.direction.transformDirection(q),R++}else if(_.isRectAreaLight){let P=K.rectArea[B];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(q),Y.identity(),H.copy(_.matrixWorld),H.premultiply(q),Y.extractRotation(H),P.halfWidth.set(_.width*0.5,0,0),P.halfHeight.set(0,_.height*0.5,0),P.halfWidth.applyMatrix4(Y),P.halfHeight.applyMatrix4(Y),B++}else if(_.isPointLight){let P=K.point[O];P.position.setFromMatrixPosition(_.matrixWorld),P.position.applyMatrix4(q),O++}else if(_.isHemisphereLight){let P=K.hemi[F];P.direction.setFromMatrixPosition(_.matrixWorld),P.direction.transformDirection(q),F++}}}return{setup:$,setupView:X,state:K}}function aH(J){let Q=new FN(J),Z=[],K=[],W=[];function H(E){N.camera=E,Z.length=0,K.length=0,W.length=0}function Y(E){if(E.isLightProbeGrid)W.push(E);else Z.push(E)}function $(E){K.push(E)}function X(){Q.setup(Z),W.sort((E,G)=>E.priority-G.priority||E.id-G.id)}function U(E){Q.setupView(Z,E)}let N={lightsArray:Z,shadowsArray:K,lightProbeGridArray:W,camera:null,lights:Q,transmissionRenderTarget:{},textureUnits:0};return{init:H,state:N,setupLights:X,setupLightsView:U,pushLight:Y,pushShadow:$}}function ON(J){let Q=new WeakMap;function Z(W,H=0){let Y=Q.get(W),$;if(Y===void 0)$=new aH(J),Q.set(W,[$]);else if(H>=Y.length)$=new aH(J),Y.push($);else $=Y[H];return $}function K(){Q=new WeakMap}return{get:Z,dispose:K}}var DN=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RN=`uniform sampler2D shadow_pass;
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
}`,MN=[new h(1,0,0),new h(-1,0,0),new h(0,1,0),new h(0,-1,0),new h(0,0,1),new h(0,0,-1)],LN=[new h(0,-1,0),new h(0,-1,0),new h(0,0,1),new h(0,0,-1),new h(0,-1,0),new h(0,-1,0)],rH=new t0,Y6=new h,kK=new h;function VN(J,Q,Z){let K=new b8,W=new l0,H=new l0,Y=new RJ,$=new GK,X=new NK,U={},N=Z.maxTextureSize,E={[A7]:U8,[U8]:A7,[G8]:G8},G=new fJ({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new l0},radius:{value:4}},vertexShader:DN,fragmentShader:RN}),O=G.clone();O.defines.HORIZONTAL_PASS=1;let R=new Z8;R.setAttribute("position",new mJ(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let B=new kJ(R,G),F=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=i7;let q=this.type;this.render=function(A,D,M){if(F.enabled===!1)return;if(F.autoUpdate===!1&&F.needsUpdate===!1)return;if(A.length===0)return;if(this.type===SW)m0("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=i7;let w=J.getRenderTarget(),f=J.getActiveCubeFace(),C=J.getActiveMipmapLevel(),y=J.state;if(y.setBlending(u9),y.buffers.depth.getReversed()===!0)y.buffers.color.setClear(0,0,0,0);else y.buffers.color.setClear(1,1,1,1);y.buffers.depth.setTest(!0),y.setScissorTest(!1);let l=q!==this.type;if(l)D.traverse(function(T){if(T.material)if(Array.isArray(T.material))T.material.forEach((c)=>c.needsUpdate=!0);else T.material.needsUpdate=!0});for(let T=0,c=A.length;T<c;T++){let r=A[T],p=r.shadow;if(p===void 0){m0("WebGLShadowMap:",r,"has no shadow.");continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;W.copy(p.mapSize);let X0=p.getFrameExtents();if(W.multiply(X0),H.copy(p.mapSize),W.x>N||W.y>N){if(W.x>N)H.x=Math.floor(N/X0.x),W.x=H.x*X0.x,p.mapSize.x=H.x;if(W.y>N)H.y=Math.floor(N/X0.y),W.y=H.y*X0.y,p.mapSize.y=H.y}let n=J.state.buffers.depth.getReversed();if(p.camera._reversedDepth=n,p.map===null||l===!0){if(p.map!==null){if(p.map.depthTexture!==null)p.map.depthTexture.dispose(),p.map.depthTexture=null;p.map.dispose()}if(this.type===z7){if(r.isPointLight){m0("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}p.map=new PJ(W.x,W.y,{format:s9,type:I8,minFilter:eJ,magFilter:eJ,generateMipmaps:!1}),p.map.texture.name=r.name+".shadowMap",p.map.depthTexture=new x8(W.x,W.y,k8),p.map.depthTexture.name=r.name+".shadowMapDepth",p.map.depthTexture.format=w7,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s8,p.map.depthTexture.magFilter=s8}else{if(r.isPointLight)p.map=new S7(W.x),p.map.depthTexture=new EQ(W.x,h8);else p.map=new PJ(W.x,W.y),p.map.depthTexture=new x8(W.x,W.y,h8);if(p.map.depthTexture.name=r.name+".shadowMap",p.map.depthTexture.format=w7,this.type===i7)p.map.depthTexture.compareFunction=n?eZ:tZ,p.map.depthTexture.minFilter=eJ,p.map.depthTexture.magFilter=eJ;else p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=s8,p.map.depthTexture.magFilter=s8}p.camera.updateProjectionMatrix()}if(p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==W.x||p.map.height!==W.y))p.map.setSize(W.x,W.y);let Z0=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();if(r.isPointLight!==!0)p.updateMatrices(r,M);let U0=(p.camera.layers.mask&4294967294)!==0?p.camera.layers:M.layers;for(let _0=0;_0<Z0;_0++){let x=p.getCamera(_0);if(r.isPointLight){let{camera:t,matrix:Q0}=p,H0=r.distance||t.far;if(H0!==t.far)t.far=H0,t.updateProjectionMatrix();Y6.setFromMatrixPosition(r.matrixWorld),t.position.copy(Y6),kK.copy(t.position),kK.add(MN[_0]),t.up.copy(LN[_0]),t.lookAt(kK),t.updateMatrixWorld(),Q0.makeTranslation(-Y6.x,-Y6.y,-Y6.z),rH.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),p._frustum.setFromProjectionMatrix(rH,t.coordinateSystem,t.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)J.setRenderTarget(p.map,_0),J.clear();else{if(_0===0)J.setRenderTarget(p.map),J.clear();let t=p.getViewport(_0);Y.set(H.x*t.x,H.y*t.y,H.x*t.z,H.y*t.w),y.viewport(Y)}K=p.getFrustum(_0),_(D,M,x,r,U0,this.type)}if(p.isPointLightShadow!==!0&&this.type===z7)I(p,M);p.needsUpdate=!1}q=this.type,F.needsUpdate=!1,J.setRenderTarget(w,f,C)};function I(A,D){let M=Q.update(B);if(G.defines.VSM_SAMPLES!==A.blurSamples)G.defines.VSM_SAMPLES=A.blurSamples,O.defines.VSM_SAMPLES=A.blurSamples,G.needsUpdate=!0,O.needsUpdate=!0;if(A.mapPass===null)A.mapPass=new PJ(W.x,W.y,{format:s9,type:I8});else if(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)A.mapPass.setSize(A.map.width,A.map.height);G.uniforms.shadow_pass.value=A.map.depthTexture,G.uniforms.resolution.value.set(A.map.width,A.map.height),G.uniforms.radius.value=A.radius,J.setRenderTarget(A.mapPass),J.clear(),J.renderBufferDirect(D,null,M,G,B,null),O.uniforms.shadow_pass.value=A.mapPass.texture,O.uniforms.resolution.value.set(A.map.width,A.map.height),O.uniforms.radius.value=A.radius,J.setRenderTarget(A.map),J.clear(),J.renderBufferDirect(D,null,M,O,B,null)}function z(A,D,M,w){let f=null,C=M.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)f=C;else if(f=M.isPointLight===!0?X:$,J.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0||D.alphaToCoverage===!0){let y=f.uuid,l=D.uuid,T=U[y];if(T===void 0)T={},U[y]=T;let c=T[l];if(c===void 0)c=f.clone(),T[l]=c,D.addEventListener("dispose",P);f=c}if(f.visible=D.visible,f.wireframe=D.wireframe,w===z7)f.side=D.shadowSide!==null?D.shadowSide:D.side;else f.side=D.shadowSide!==null?D.shadowSide:E[D.side];if(f.alphaMap=D.alphaMap,f.alphaTest=D.alphaToCoverage===!0?0.5:D.alphaTest,f.map=D.map,f.clipShadows=D.clipShadows,f.clippingPlanes=D.clippingPlanes,f.clipIntersection=D.clipIntersection,f.displacementMap=D.displacementMap,f.displacementScale=D.displacementScale,f.displacementBias=D.displacementBias,f.wireframeLinewidth=D.wireframeLinewidth,f.linewidth=D.linewidth,M.isPointLight===!0&&f.isMeshDistanceMaterial===!0){let y=J.properties.get(f);y.light=M}return f}function _(A,D,M,w,f,C){if(A.visible===!1)return;if(A.layers.test(f)&&(A.isMesh||A.isLine||A.isPoints)){if((A.castShadow||A.receiveShadow&&C===z7)&&(!A.frustumCulled||A.intersectsFrustum(K))){A.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,A.matrixWorld);let T=Q.update(A),c=A.material;if(Array.isArray(c)){let r=T.groups;for(let p=0,X0=r.length;p<X0;p++){let n=r[p],Z0=c[n.materialIndex];if(Z0&&Z0.visible){let U0=z(A,Z0,w,C);A.onBeforeShadow(J,A,D,M,T,U0,n),J.renderBufferDirect(M,null,T,U0,A,n),A.onAfterShadow(J,A,D,M,T,U0,n)}}}else if(c.visible){let r=z(A,c,w,C);A.onBeforeShadow(J,A,D,M,T,r,null),J.renderBufferDirect(M,null,T,r,A,null),A.onAfterShadow(J,A,D,M,T,r,null)}}}let l=A.children;for(let T=0,c=l.length;T<c;T++)_(l[T],D,M,w,f,C)}function P(A){A.target.removeEventListener("dispose",P);for(let M in U){let w=U[M],f=A.target.uuid;if(f in w)w[f].dispose(),delete w[f]}}}function BN(J,Q){function Z(){let v=!1,J0=new RJ,a=null,N0=new RJ(0,0,0,0);return{setMask:function(q0){if(a!==q0&&!v)J.colorMask(q0,q0,q0,q0),a=q0},setLocked:function(q0){v=q0},setClear:function(q0,M0,v0,T0,z0){if(z0===!0)q0*=T0,M0*=T0,v0*=T0;if(J0.set(q0,M0,v0,T0),N0.equals(J0)===!1)J.clearColor(q0,M0,v0,T0),N0.copy(J0)},reset:function(){v=!1,a=null,N0.set(-1,0,0,0)}}}function K(){let v=!1,J0=!1,a=null,N0=null,q0=null;return{setReversed:function(M0){if(J0!==M0){let v0=Q.get("EXT_clip_control");if(M0)v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.ZERO_TO_ONE_EXT);else v0.clipControlEXT(v0.LOWER_LEFT_EXT,v0.NEGATIVE_ONE_TO_ONE_EXT);J0=M0;let T0=q0;q0=null,this.setClear(T0)}},getReversed:function(){return J0},setTest:function(M0){if(M0)i(J.DEPTH_TEST);else G0(J.DEPTH_TEST)},setMask:function(M0){if(a!==M0&&!v)J.depthMask(M0),a=M0},setFunc:function(M0){if(J0)M0=_H[M0];if(N0!==M0){switch(M0){case tW:J.depthFunc(J.NEVER);break;case eW:J.depthFunc(J.ALWAYS);break;case JH:J.depthFunc(J.LESS);break;case HZ:J.depthFunc(J.LEQUAL);break;case QH:J.depthFunc(J.EQUAL);break;case ZH:J.depthFunc(J.GEQUAL);break;case KH:J.depthFunc(J.GREATER);break;case WH:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}N0=M0}},setLocked:function(M0){v=M0},setClear:function(M0){if(q0!==M0){if(q0=M0,J0)M0=1-M0;J.clearDepth(M0)}},reset:function(){v=!1,a=null,N0=null,q0=null,J0=!1}}}function W(){let v=!1,J0=null,a=null,N0=null,q0=null,M0=null,v0=null,T0=null,z0=null;return{setTest:function(S){if(!v)if(S)i(J.STENCIL_TEST);else G0(J.STENCIL_TEST)},setMask:function(S){if(J0!==S&&!v)J.stencilMask(S),J0=S},setFunc:function(S,s,W0){if(a!==S||N0!==s||q0!==W0)J.stencilFunc(S,s,W0),a=S,N0=s,q0=W0},setOp:function(S,s,W0){if(M0!==S||v0!==s||T0!==W0)J.stencilOp(S,s,W0),M0=S,v0=s,T0=W0},setLocked:function(S){v=S},setClear:function(S){if(z0!==S)J.clearStencil(S),z0=S},reset:function(){v=!1,J0=null,a=null,N0=null,q0=null,M0=null,v0=null,T0=null,z0=null}}}let H=new Z,Y=new K,$=new W,X={},U=new WeakMap,N={},E={},G={},O=new WeakMap,R=[],B=null,F=!1,q=null,I=null,z=null,_=null,P=null,A=null,D=null,M=new $J(0,0,0),w=0,f=!1,C=null,y=null,l=null,T=null,c=null,r=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),p=!1,X0=0,n=J.getParameter(J.VERSION);if(n.indexOf("WebGL")!==-1)X0=parseFloat(/^WebGL (\d)/.exec(n)[1]),p=X0>=1;else if(n.indexOf("OpenGL ES")!==-1)X0=parseFloat(/^OpenGL ES (\d)/.exec(n)[1]),p=X0>=2;let Z0=null,U0={},_0=J.getParameter(J.SCISSOR_BOX),x=J.getParameter(J.VIEWPORT),t=new RJ().fromArray(_0),Q0=new RJ().fromArray(x);function H0(v,J0,a,N0){let q0=new Uint8Array(4),M0=J.createTexture();J.bindTexture(v,M0),J.texParameteri(v,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(v,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let v0=0;v0<a;v0++)if(v===J.TEXTURE_3D||v===J.TEXTURE_2D_ARRAY)J.texImage3D(J0,0,J.RGBA,1,1,N0,0,J.RGBA,J.UNSIGNED_BYTE,q0);else J.texImage2D(J0+v0,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,q0);return M0}let Y0={};Y0[J.TEXTURE_2D]=H0(J.TEXTURE_2D,J.TEXTURE_2D,1),Y0[J.TEXTURE_CUBE_MAP]=H0(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y0[J.TEXTURE_2D_ARRAY]=H0(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),Y0[J.TEXTURE_3D]=H0(J.TEXTURE_3D,J.TEXTURE_3D,1,1),H.setClear(0,0,0,1),Y.setClear(1),$.setClear(0),i(J.DEPTH_TEST),Y.setFunc(HZ),qJ(!1),NJ(QZ),i(J.CULL_FACE),XJ(u9);function i(v){if(N[v]!==!0)J.enable(v),N[v]=!0}function G0(v){if(N[v]!==!1)J.disable(v),N[v]=!1}function B0(v,J0){if(G[v]!==J0){if(J.bindFramebuffer(v,J0),G[v]=J0,v===J.DRAW_FRAMEBUFFER)G[J.FRAMEBUFFER]=J0;if(v===J.FRAMEBUFFER)G[J.DRAW_FRAMEBUFFER]=J0;return!0}return!1}function D0(v,J0){let a=R,N0=!1;if(v){if(a=O.get(J0),a===void 0)a=[],O.set(J0,a);let q0=v.textures;if(a.length!==q0.length||a[0]!==J.COLOR_ATTACHMENT0){for(let M0=0,v0=q0.length;M0<v0;M0++)a[M0]=J.COLOR_ATTACHMENT0+M0;a.length=q0.length,N0=!0}}else if(a[0]!==J.BACK)a[0]=J.BACK,N0=!0;if(N0)J.drawBuffers(a)}function j0(v){if(B!==v)return J.useProgram(v),B=v,!0;return!1}let p0={[P7]:J.FUNC_ADD,[vW]:J.FUNC_SUBTRACT,[yW]:J.FUNC_REVERSE_SUBTRACT};p0[fW]=J.MIN,p0[bW]=J.MAX;let s0={[hW]:J.ZERO,[xW]:J.ONE,[gW]:J.SRC_COLOR,[mW]:J.SRC_ALPHA,[sW]:J.SRC_ALPHA_SATURATE,[cW]:J.DST_COLOR,[dW]:J.DST_ALPHA,[pW]:J.ONE_MINUS_SRC_COLOR,[lW]:J.ONE_MINUS_SRC_ALPHA,[nW]:J.ONE_MINUS_DST_COLOR,[uW]:J.ONE_MINUS_DST_ALPHA,[iW]:J.CONSTANT_COLOR,[oW]:J.ONE_MINUS_CONSTANT_COLOR,[aW]:J.CONSTANT_ALPHA,[rW]:J.ONE_MINUS_CONSTANT_ALPHA};function XJ(v,J0,a,N0,q0,M0,v0,T0,z0,S){if(v===u9){if(F===!0)G0(J.BLEND),F=!1;return}if(F===!1)i(J.BLEND),F=!0;if(v!==jW){if(v!==q||S!==f){if(I!==P7||P!==P7)J.blendEquation(J.FUNC_ADD),I=P7,P=P7;if(S)switch(v){case c9:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case ZZ:J.blendFunc(J.ONE,J.ONE);break;case KZ:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case WZ:J.blendFuncSeparate(J.DST_COLOR,J.ONE_MINUS_SRC_ALPHA,J.ZERO,J.ONE);break;default:d0("WebGLState: Invalid blending: ",v);break}else switch(v){case c9:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case ZZ:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE,J.ONE,J.ONE);break;case KZ:d0("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case WZ:d0("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:d0("WebGLState: Invalid blending: ",v);break}z=null,_=null,A=null,D=null,M.set(0,0,0),w=0,q=v,f=S}return}if(q0=q0||J0,M0=M0||a,v0=v0||N0,J0!==I||q0!==P)J.blendEquationSeparate(p0[J0],p0[q0]),I=J0,P=q0;if(a!==z||N0!==_||M0!==A||v0!==D)J.blendFuncSeparate(s0[a],s0[N0],s0[M0],s0[v0]),z=a,_=N0,A=M0,D=v0;if(T0.equals(M)===!1||z0!==w)J.blendColor(T0.r,T0.g,T0.b,z0),M.copy(T0),w=z0;q=v,f=!1}function HJ(v,J0){v.side===G8?G0(J.CULL_FACE):i(J.CULL_FACE);let a=v.side===U8;if(J0)a=!a;qJ(a),v.blending===c9&&v.transparent===!1?XJ(u9):XJ(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),Y.setFunc(v.depthFunc),Y.setTest(v.depthTest),Y.setMask(v.depthWrite),H.setMask(v.colorWrite);let N0=v.stencilWrite;if($.setTest(N0),N0)$.setMask(v.stencilWriteMask),$.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),$.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass);hJ(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?i(J.SAMPLE_ALPHA_TO_COVERAGE):G0(J.SAMPLE_ALPHA_TO_COVERAGE)}function qJ(v){if(C!==v){if(v)J.frontFace(J.CW);else J.frontFace(J.CCW);C=v}}function NJ(v){if(v!==TW){if(i(J.CULL_FACE),v!==y)if(v===QZ)J.cullFace(J.BACK);else if(v===wW)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else G0(J.CULL_FACE);y=v}function bJ(v){if(v!==l){if(p)J.lineWidth(v);l=v}}function hJ(v,J0,a){if(v){if(i(J.POLYGON_OFFSET_FILL),T!==J0||c!==a){if(T=J0,c=a,Y.getReversed())J0=-J0,a=-a;J.polygonOffset(J0,a)}}else G0(J.POLYGON_OFFSET_FILL)}function vJ(v){if(v)i(J.SCISSOR_TEST);else G0(J.SCISSOR_TEST)}function J8(v){if(v===void 0)v=J.TEXTURE0+r-1;if(Z0!==v)J.activeTexture(v),Z0=v}function b(v,J0,a){if(a===void 0)if(Z0===null)a=J.TEXTURE0+r-1;else a=Z0;let N0=U0[a];if(N0===void 0)N0={type:void 0,texture:void 0},U0[a]=N0;if(N0.type!==v||N0.texture!==J0){if(Z0!==a)J.activeTexture(a),Z0=a;J.bindTexture(v,J0||Y0[v]),N0.type=v,N0.texture=J0}}function uJ(){let v=U0[Z0];if(v!==void 0&&v.type!==void 0)J.bindTexture(v.type,null),v.type=void 0,v.texture=void 0}function UJ(){try{J.compressedTexImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function BJ(){try{J.compressedTexImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function L0(){try{J.texSubImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function YJ(){try{J.texSubImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function b0(){try{J.compressedTexSubImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function g0(){try{J.compressedTexSubImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function IJ(){try{J.texStorage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function k(){try{J.texStorage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function V(){try{J.texImage2D(...arguments)}catch(v){d0("WebGLState:",v)}}function g(){try{J.texImage3D(...arguments)}catch(v){d0("WebGLState:",v)}}function $0(v){if(E[v]!==void 0)return E[v];else return J.getParameter(v)}function K0(v,J0){if(E[v]!==J0)J.pixelStorei(v,J0),E[v]=J0}function F0(v){if(t.equals(v)===!1)J.scissor(v.x,v.y,v.z,v.w),t.copy(v)}function R0(v){if(Q0.equals(v)===!1)J.viewport(v.x,v.y,v.z,v.w),Q0.copy(v)}function o(v,J0){let a=U.get(J0);if(a===void 0)a=new WeakMap,U.set(J0,a);let N0=a.get(v);if(N0===void 0)N0=J.getUniformBlockIndex(J0,v.name),J.uniformBlockBinding(J0,N0,N0),a.set(v,N0)}function e(v,J0,a){let q0=U.get(J0).get(v);if(X[q0]!==a)J.bindBufferBase(J.UNIFORM_BUFFER,q0,a),X[q0]=a}function O0(){J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),Y.setReversed(!1),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null),J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),J.pixelStorei(J.PACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_ALIGNMENT,4),J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,!1),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,J.BROWSER_DEFAULT_WEBGL),J.pixelStorei(J.PACK_ROW_LENGTH,0),J.pixelStorei(J.PACK_SKIP_PIXELS,0),J.pixelStorei(J.PACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_ROW_LENGTH,0),J.pixelStorei(J.UNPACK_IMAGE_HEIGHT,0),J.pixelStorei(J.UNPACK_SKIP_PIXELS,0),J.pixelStorei(J.UNPACK_SKIP_ROWS,0),J.pixelStorei(J.UNPACK_SKIP_IMAGES,0),N={},E={},Z0=null,U0={},G={},X={},O=new WeakMap,R=[],B=null,F=!1,q=null,I=null,z=null,_=null,P=null,A=null,D=null,M=new $J(0,0,0),w=0,f=!1,C=null,y=null,l=null,T=null,c=null,t.set(0,0,J.canvas.width,J.canvas.height),Q0.set(0,0,J.canvas.width,J.canvas.height),H.reset(),Y.reset(),$.reset()}return{buffers:{color:H,depth:Y,stencil:$},enable:i,disable:G0,bindFramebuffer:B0,drawBuffers:D0,useProgram:j0,setBlending:XJ,setMaterial:HJ,setFlipSided:qJ,setCullFace:NJ,setLineWidth:bJ,setPolygonOffset:hJ,setScissorTest:vJ,activeTexture:J8,bindTexture:b,unbindTexture:uJ,compressedTexImage2D:UJ,compressedTexImage3D:BJ,texImage2D:V,texImage3D:g,pixelStorei:K0,getParameter:$0,updateUBOMapping:o,uniformBlockBinding:e,texStorage2D:IJ,texStorage3D:k,texSubImage2D:L0,texSubImage3D:YJ,compressedTexSubImage2D:b0,compressedTexSubImage3D:g0,scissor:F0,viewport:R0,reset:O0}}function IN(J,Q,Z,K,W,H,Y){let $=Q.has("WEBGL_multisampled_render_to_texture")?Q.get("WEBGL_multisampled_render_to_texture"):null,X=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),U=new l0,N=new WeakMap,E=new Set,G,O=new WeakMap,R=new Set,B=new FinalizationRegistry((k)=>R.delete(k)),F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(k){}function q(k,V){return F?new OffscreenCanvas(k,V):I7("canvas")}function I(k,V,g){let $0=1,K0=IJ(k);if(K0.width>g||K0.height>g)$0=g/Math.max(K0.width,K0.height);if($0<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let F0=Math.floor($0*K0.width),R0=Math.floor($0*K0.height);if(G===void 0)G=q(F0,R0);let o=V?q(F0,R0):G;return o.width=F0,o.height=R0,o.getContext("2d").drawImage(k,0,0,F0,R0),m0("WebGLRenderer: Texture has been resized from ("+K0.width+"x"+K0.height+") to ("+F0+"x"+R0+")."),o}else{if("data"in k)m0("WebGLRenderer: Image in DataTexture is too big ("+K0.width+"x"+K0.height+").");return k}return k}function z(k){return k.generateMipmaps}function _(k){J.generateMipmap(k)}function P(k){if(k.isWebGLCubeRenderTarget)return J.TEXTURE_CUBE_MAP;if(k.isWebGL3DRenderTarget)return J.TEXTURE_3D;if(k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture)return J.TEXTURE_2D_ARRAY;return J.TEXTURE_2D}function A(k,V,g,$0,K0,F0=!1){if(k!==null){if(J[k]!==void 0)return J[k];m0("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let R0;if($0){if(R0=Q.get("EXT_texture_norm16"),!R0)m0("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension")}let o=V;if(V===J.RED){if(g===J.FLOAT)o=J.R32F;if(g===J.HALF_FLOAT)o=J.R16F;if(g===J.UNSIGNED_BYTE)o=J.R8;if(g===J.UNSIGNED_SHORT&&R0)o=R0.R16_EXT;if(g===J.SHORT&&R0)o=R0.R16_SNORM_EXT}if(V===J.RED_INTEGER){if(g===J.UNSIGNED_BYTE)o=J.R8UI;if(g===J.UNSIGNED_SHORT)o=J.R16UI;if(g===J.UNSIGNED_INT)o=J.R32UI;if(g===J.BYTE)o=J.R8I;if(g===J.SHORT)o=J.R16I;if(g===J.INT)o=J.R32I}if(V===J.RG){if(g===J.FLOAT)o=J.RG32F;if(g===J.HALF_FLOAT)o=J.RG16F;if(g===J.UNSIGNED_BYTE)o=J.RG8;if(g===J.UNSIGNED_SHORT&&R0)o=R0.RG16_EXT;if(g===J.SHORT&&R0)o=R0.RG16_SNORM_EXT}if(V===J.RG_INTEGER){if(g===J.UNSIGNED_BYTE)o=J.RG8UI;if(g===J.UNSIGNED_SHORT)o=J.RG16UI;if(g===J.UNSIGNED_INT)o=J.RG32UI;if(g===J.BYTE)o=J.RG8I;if(g===J.SHORT)o=J.RG16I;if(g===J.INT)o=J.RG32I}if(V===J.RGB_INTEGER){if(g===J.UNSIGNED_BYTE)o=J.RGB8UI;if(g===J.UNSIGNED_SHORT)o=J.RGB16UI;if(g===J.UNSIGNED_INT)o=J.RGB32UI;if(g===J.BYTE)o=J.RGB8I;if(g===J.SHORT)o=J.RGB16I;if(g===J.INT)o=J.RGB32I}if(V===J.RGBA_INTEGER){if(g===J.UNSIGNED_BYTE)o=J.RGBA8UI;if(g===J.UNSIGNED_SHORT)o=J.RGBA16UI;if(g===J.UNSIGNED_INT)o=J.RGBA32UI;if(g===J.BYTE)o=J.RGBA8I;if(g===J.SHORT)o=J.RGBA16I;if(g===J.INT)o=J.RGBA32I}if(V===J.RGB){if(g===J.UNSIGNED_SHORT&&R0)o=R0.RGB16_EXT;if(g===J.SHORT&&R0)o=R0.RGB16_SNORM_EXT;if(g===J.UNSIGNED_INT_5_9_9_9_REV)o=J.RGB9_E5;if(g===J.UNSIGNED_INT_10F_11F_11F_REV)o=J.R11F_G11F_B10F}if(V===J.RGBA){let e=F0?rZ:WJ.getTransfer(K0);if(g===J.FLOAT)o=J.RGBA32F;if(g===J.HALF_FLOAT)o=J.RGBA16F;if(g===J.UNSIGNED_BYTE)o=e===LJ?J.SRGB8_ALPHA8:J.RGBA8;if(g===J.UNSIGNED_SHORT&&R0)o=R0.RGBA16_EXT;if(g===J.SHORT&&R0)o=R0.RGBA16_SNORM_EXT;if(g===J.UNSIGNED_SHORT_4_4_4_4)o=J.RGBA4;if(g===J.UNSIGNED_SHORT_5_5_5_1)o=J.RGB5_A1}if(o===J.R16F||o===J.R32F||o===J.RG16F||o===J.RG32F||o===J.RGBA16F||o===J.RGBA32F)Q.get("EXT_color_buffer_float");return o}function D(k,V){let g;if(k){if(V===null||V===h8||V===n9)g=J.DEPTH24_STENCIL8;else if(V===k8)g=J.DEPTH32F_STENCIL8;else if(V===r7)g=J.DEPTH24_STENCIL8,m0("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")}else if(V===null||V===h8||V===n9)g=J.DEPTH_COMPONENT24;else if(V===k8)g=J.DEPTH_COMPONENT32F;else if(V===r7)g=J.DEPTH_COMPONENT16;return g}function M(k,V){if(z(k)===!0||k.isFramebufferTexture&&k.minFilter!==s8&&k.minFilter!==eJ)return Math.log2(Math.max(V.width,V.height))+1;else if(k.mipmaps.length>0)return k.mipmaps.length;else if(k.isCompressedTexture&&Array.isArray(k.image))return V.mipmaps.length;else return 1}function w(k){let V=new WeakRef(k);K.get(k).__ref=V,R.add(V),B.register(k,V,V)}function f(k){let V=K.get(k).__ref;if(V===void 0)return;R.delete(V),B.unregister(V)}function C(k){l(k.target)}function y(k){T(k.target)}function l(k){if(k.removeEventListener("dispose",C),f(k),r(k),k.isVideoTexture)N.delete(k);if(k.isHTMLTexture)E.delete(k)}function T(k){k.removeEventListener("dispose",y),f(k),X0(k)}function c(){for(let k of R){let V=k.deref();if(V===void 0)continue;if(V.isRenderTarget===!0)T(V);else l(V)}R.clear(),E.clear()}function r(k){let V=K.get(k);if(V.__webglInit===void 0)return;let g=k.source,$0=O.get(g);if($0){let K0=$0[V.__cacheKey];if(K0.usedTimes--,K0.usedTimes===0)p(k);if(Object.keys($0).length===0)O.delete(g)}K.remove(k)}function p(k){let V=K.get(k);J.deleteTexture(V.__webglTexture);let g=k.source,$0=O.get(g);delete $0[V.__cacheKey],Y.memory.textures--}function X0(k){let V=K.get(k);if(V.__depthDisposeCallback)V.__depthDisposeCallback();let g=k.depthTexture;if(g&&g.renderTarget===k)l(g);if(k.isWebGLCubeRenderTarget)for(let K0=0;K0<6;K0++){if(Array.isArray(V.__webglFramebuffer[K0]))for(let F0=0;F0<V.__webglFramebuffer[K0].length;F0++)J.deleteFramebuffer(V.__webglFramebuffer[K0][F0]);else J.deleteFramebuffer(V.__webglFramebuffer[K0]);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer[K0])}else{if(Array.isArray(V.__webglFramebuffer))for(let K0=0;K0<V.__webglFramebuffer.length;K0++)J.deleteFramebuffer(V.__webglFramebuffer[K0]);else J.deleteFramebuffer(V.__webglFramebuffer);if(V.__webglDepthbuffer)J.deleteRenderbuffer(V.__webglDepthbuffer);if(V.__webglMultisampledFramebuffer)J.deleteFramebuffer(V.__webglMultisampledFramebuffer);if(V.__webglColorRenderbuffer){for(let K0=0;K0<V.__webglColorRenderbuffer.length;K0++)if(V.__webglColorRenderbuffer[K0])J.deleteRenderbuffer(V.__webglColorRenderbuffer[K0])}if(V.__webglDepthRenderbuffer)J.deleteRenderbuffer(V.__webglDepthRenderbuffer)}let $0=k.textures;for(let K0=0,F0=$0.length;K0<F0;K0++){let R0=K.get($0[K0]);if(R0.__webglTexture)J.deleteTexture(R0.__webglTexture),Y.memory.textures--;K.remove($0[K0])}K.remove(k)}let n=0;function Z0(){n=0}function U0(){return n}function _0(k){n=k}function x(){let k=n;if(k>=W.maxTextures)m0("WebGLTextures: Trying to use "+(k+1)+" texture units while this GPU supports only "+W.maxTextures);return n+=1,k}function t(k){let V=[];return V.push(k.wrapS),V.push(k.wrapT),V.push(k.wrapR||0),V.push(k.magFilter),V.push(k.minFilter),V.push(k.anisotropy),V.push(k.internalFormat),V.push(k.format),V.push(k.type),V.push(k.generateMipmaps),V.push(k.mipmapsAutoUpdate),V.push(k.premultiplyAlpha),V.push(k.flipY),V.push(k.unpackAlignment),V.push(k.colorSpace),V.join()}function Q0(k,V){let g=K.get(k);if(k.isVideoTexture)b0(k);if(k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&g.__version!==k.version){let $0=k.image;if($0===null)m0("WebGLRenderer: Texture marked for update but no image data found.");else if($0.complete===!1)m0("WebGLRenderer: Texture marked for update but image is incomplete");else{HJ(g,k,V);return}}else if(k.isExternalTexture)g.__webglTexture=k.sourceTexture?k.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D,g.__webglTexture,J.TEXTURE0+V)}function H0(k,V){let g=K.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&g.__version!==k.version){HJ(g,k,V);return}else if(k.isExternalTexture)g.__webglTexture=k.sourceTexture?k.sourceTexture:null;Z.bindTexture(J.TEXTURE_2D_ARRAY,g.__webglTexture,J.TEXTURE0+V)}function Y0(k,V){let g=K.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&g.__version!==k.version){HJ(g,k,V);return}Z.bindTexture(J.TEXTURE_3D,g.__webglTexture,J.TEXTURE0+V)}function i(k,V){let g=K.get(k);if(k.version>0&&g.__version!==k.version){qJ(g,k,V);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,g.__webglTexture,J.TEXTURE0+V)}let G0={[C7]:J.REPEAT,[T7]:J.CLAMP_TO_EDGE,[XH]:J.MIRRORED_REPEAT},B0={[s8]:J.NEAREST,[UH]:J.NEAREST_MIPMAP_NEAREST,[a7]:J.NEAREST_MIPMAP_LINEAR,[eJ]:J.LINEAR,[c6]:J.LINEAR_MIPMAP_NEAREST,[B8]:J.LINEAR_MIPMAP_LINEAR},D0={[OH]:J.NEVER,[JK]:J.ALWAYS,[DH]:J.LESS,[tZ]:J.LEQUAL,[RH]:J.EQUAL,[eZ]:J.GEQUAL,[MH]:J.GREATER,[LH]:J.NOTEQUAL};function j0(k,V){if(V.type===k8&&Q.has("OES_texture_float_linear")===!1&&(V.magFilter===eJ||V.magFilter===c6||V.magFilter===a7||V.magFilter===B8||V.minFilter===eJ||V.minFilter===c6||V.minFilter===a7||V.minFilter===B8))m0("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.");if(J.texParameteri(k,J.TEXTURE_WRAP_S,G0[V.wrapS]),J.texParameteri(k,J.TEXTURE_WRAP_T,G0[V.wrapT]),k===J.TEXTURE_3D||k===J.TEXTURE_2D_ARRAY)J.texParameteri(k,J.TEXTURE_WRAP_R,G0[V.wrapR]);if(J.texParameteri(k,J.TEXTURE_MAG_FILTER,B0[V.magFilter]),J.texParameteri(k,J.TEXTURE_MIN_FILTER,B0[V.minFilter]),V.compareFunction)J.texParameteri(k,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(k,J.TEXTURE_COMPARE_FUNC,D0[V.compareFunction]);if(Q.has("EXT_texture_filter_anisotropic")===!0){if(V.magFilter===s8)return;if(V.minFilter!==a7&&V.minFilter!==B8)return;if(V.type===k8&&Q.has("OES_texture_float_linear")===!1)return;if(V.anisotropy>1||K.get(V).__currentAnisotropy){let g=Q.get("EXT_texture_filter_anisotropic");J.texParameterf(k,g.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(V.anisotropy,W.getMaxAnisotropy())),K.get(V).__currentAnisotropy=V.anisotropy}}}function p0(k,V){let g=!1;if(k.__webglInit===void 0)k.__webglInit=!0,V.addEventListener("dispose",C),w(V);let $0=V.source,K0=O.get($0);if(K0===void 0)K0={},O.set($0,K0);let F0=t(V);if(F0!==k.__cacheKey){if(K0[F0]===void 0)K0[F0]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,g=!0;K0[F0].usedTimes++;let R0=K0[k.__cacheKey];if(R0!==void 0){if(K0[k.__cacheKey].usedTimes--,R0.usedTimes===0)p(V)}k.__cacheKey=F0,k.__webglTexture=K0[F0].texture}return g}function s0(k,V,g){return Math.floor(Math.floor(k/g)/V)}function XJ(k,V,g,$0){let F0=k.updateRanges;if(F0.length===0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,V.width,V.height,g,$0,V.data);else{F0.sort((v,J0)=>v.start-J0.start);let R0=0;for(let v=1;v<F0.length;v++){let J0=F0[R0],a=F0[v],N0=J0.start+J0.count,q0=s0(a.start,V.width,4),M0=s0(J0.start,V.width,4);if(a.start<=N0+1&&q0===M0&&s0(a.start+a.count-1,V.width,4)===q0)J0.count=Math.max(J0.count,a.start+a.count-J0.start);else++R0,F0[R0]=a}F0.length=R0+1;let o=Z.getParameter(J.UNPACK_ROW_LENGTH),e=Z.getParameter(J.UNPACK_SKIP_PIXELS),O0=Z.getParameter(J.UNPACK_SKIP_ROWS);Z.pixelStorei(J.UNPACK_ROW_LENGTH,V.width);for(let v=0,J0=F0.length;v<J0;v++){let a=F0[v],N0=Math.floor(a.start/4),q0=Math.ceil(a.count/4),M0=N0%V.width,v0=Math.floor(N0/V.width),T0=q0,z0=1;Z.pixelStorei(J.UNPACK_SKIP_PIXELS,M0),Z.pixelStorei(J.UNPACK_SKIP_ROWS,v0),Z.texSubImage2D(J.TEXTURE_2D,0,M0,v0,T0,1,g,$0,V.data)}k.clearUpdateRanges(),Z.pixelStorei(J.UNPACK_ROW_LENGTH,o),Z.pixelStorei(J.UNPACK_SKIP_PIXELS,e),Z.pixelStorei(J.UNPACK_SKIP_ROWS,O0)}}function HJ(k,V,g){let $0=J.TEXTURE_2D;if(V.isDataArrayTexture||V.isCompressedArrayTexture)$0=J.TEXTURE_2D_ARRAY;if(V.isData3DTexture)$0=J.TEXTURE_3D;let K0=p0(k,V),F0=V.source;Z.bindTexture($0,k.__webglTexture,J.TEXTURE0+g);let R0=K.get(F0);if(F0.version!==R0.__version||K0===!0){if(Z.activeTexture(J.TEXTURE0+g),(typeof ImageBitmap<"u"&&V.image instanceof ImageBitmap)===!1){let z0=WJ.getPrimaries(WJ.workingColorSpace),S=V.colorSpace===L9?null:WJ.getPrimaries(V.colorSpace),s=V.colorSpace===L9||z0===S?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,s)}Z.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment);let e=I(V.image,!1,W.maxTextureSize);e=g0(V,e);let O0=H.convert(V.format,V.colorSpace),v=H.convert(V.type),J0=A(V.internalFormat,O0,v,V.normalized,V.colorSpace,V.isVideoTexture);j0($0,V);let a,N0=V.mipmaps,q0=V.isVideoTexture!==!0,M0=R0.__version===void 0||K0===!0,v0=F0.dataReady,T0=M(V,e);if(V.isDepthTexture){if(J0=D(V.format===S9,V.type),M0)if(q0)Z.texStorage2D(J.TEXTURE_2D,1,J0,e.width,e.height);else Z.texImage2D(J.TEXTURE_2D,0,J0,e.width,e.height,0,O0,v,null)}else if(V.isDataTexture)if(N0.length>0){if(q0&&M0)Z.texStorage2D(J.TEXTURE_2D,T0,J0,N0[0].width,N0[0].height);for(let z0=0,S=N0.length;z0<S;z0++)if(a=N0[z0],q0){if(v0)Z.texSubImage2D(J.TEXTURE_2D,z0,0,0,a.width,a.height,O0,v,a.data)}else Z.texImage2D(J.TEXTURE_2D,z0,J0,a.width,a.height,0,O0,v,a.data);V.generateMipmaps=!1}else if(q0){if(M0)Z.texStorage2D(J.TEXTURE_2D,T0,J0,e.width,e.height);if(v0)XJ(V,e,O0,v)}else Z.texImage2D(J.TEXTURE_2D,0,J0,e.width,e.height,0,O0,v,e.data);else if(V.isCompressedTexture)if(V.isCompressedArrayTexture){if(q0&&M0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,T0,J0,N0[0].width,N0[0].height,e.depth);for(let z0=0,S=N0.length;z0<S;z0++)if(a=N0[z0],V.format!==i8)if(O0!==null)if(q0){if(v0)if(V.layerUpdates.size>0){let s=AK(a.width,a.height,V.format,V.type);for(let W0 of V.layerUpdates){let x0=a.data.subarray(W0*s/a.data.BYTES_PER_ELEMENT,(W0+1)*s/a.data.BYTES_PER_ELEMENT);Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,z0,0,0,W0,a.width,a.height,1,O0,x0)}}else Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,z0,0,0,0,a.width,a.height,e.depth,O0,a.data)}else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,z0,J0,a.width,a.height,e.depth,0,a.data,0,0);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(v0)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,z0,0,0,0,a.width,a.height,e.depth,O0,v,a.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,z0,J0,a.width,a.height,e.depth,0,O0,v,a.data);if(V.layerUpdates.size>0)V.clearLayerUpdates()}else{if(q0&&M0)Z.texStorage2D(J.TEXTURE_2D,T0,J0,N0[0].width,N0[0].height);for(let z0=0,S=N0.length;z0<S;z0++)if(a=N0[z0],V.format!==i8)if(O0!==null)if(q0){if(v0)Z.compressedTexSubImage2D(J.TEXTURE_2D,z0,0,0,a.width,a.height,O0,a.data)}else Z.compressedTexImage2D(J.TEXTURE_2D,z0,J0,a.width,a.height,0,a.data);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(q0){if(v0)Z.texSubImage2D(J.TEXTURE_2D,z0,0,0,a.width,a.height,O0,v,a.data)}else Z.texImage2D(J.TEXTURE_2D,z0,J0,a.width,a.height,0,O0,v,a.data)}else if(V.isDataArrayTexture)if(q0){if(M0)Z.texStorage3D(J.TEXTURE_2D_ARRAY,T0,J0,e.width,e.height,e.depth);if(v0)if(V.layerUpdates.size>0){let z0=AK(e.width,e.height,V.format,V.type);for(let S of V.layerUpdates){let s=e.data.subarray(S*z0/e.data.BYTES_PER_ELEMENT,(S+1)*z0/e.data.BYTES_PER_ELEMENT);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,S,e.width,e.height,1,O0,v,s)}V.clearLayerUpdates()}else Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,O0,v,e.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,J0,e.width,e.height,e.depth,0,O0,v,e.data);else if(V.isData3DTexture)if(q0){if(M0)Z.texStorage3D(J.TEXTURE_3D,T0,J0,e.width,e.height,e.depth);if(v0)Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,O0,v,e.data)}else Z.texImage3D(J.TEXTURE_3D,0,J0,e.width,e.height,e.depth,0,O0,v,e.data);else if(V.isFramebufferTexture){if(M0)if(q0)Z.texStorage2D(J.TEXTURE_2D,T0,J0,e.width,e.height);else{let{width:z0,height:S}=e;for(let s=0;s<T0;s++)Z.texImage2D(J.TEXTURE_2D,s,J0,z0,S,0,O0,v,null),z0>>=1,S>>=1}}else if(V.isHTMLTexture){if("texElementImage2D"in J){let z0=J.canvas;if(!z0.hasAttribute("layoutsubtree"))z0.setAttribute("layoutsubtree","true");if(e.parentNode!==z0){z0.appendChild(e),E.add(V),z0.onpaint=(S)=>{let s=S.changedElements;for(let W0 of E)if(s.includes(W0.image))W0.needsUpdate=!0},z0.requestPaint();return}if(J.texElementImage2D.length===3)J.texElementImage2D(J.TEXTURE_2D,J.RGBA8,e);else{let{RGBA:s,RGBA:W0,UNSIGNED_BYTE:x0}=J;J.texElementImage2D(J.TEXTURE_2D,0,s,W0,x0,e)}J.texParameteri(J.TEXTURE_2D,J.TEXTURE_MIN_FILTER,J.LINEAR),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(J.TEXTURE_2D,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE)}}else if(N0.length>0){if(q0&&M0){let z0=IJ(N0[0]);Z.texStorage2D(J.TEXTURE_2D,T0,J0,z0.width,z0.height)}for(let z0=0,S=N0.length;z0<S;z0++)if(a=N0[z0],q0){if(v0)Z.texSubImage2D(J.TEXTURE_2D,z0,0,0,O0,v,a)}else Z.texImage2D(J.TEXTURE_2D,z0,J0,O0,v,a);V.generateMipmaps=!1}else if(q0){if(M0){let z0=IJ(e);Z.texStorage2D(J.TEXTURE_2D,T0,J0,z0.width,z0.height)}if(v0)Z.texSubImage2D(J.TEXTURE_2D,0,0,0,O0,v,e)}else Z.texImage2D(J.TEXTURE_2D,0,J0,O0,v,e);if(z(V)&&V.mipmapsAutoUpdate===!0)_($0);if(R0.__version=F0.version,V.onUpdate)V.onUpdate(V)}k.__version=V.version}function qJ(k,V,g){if(V.image.length!==6)return;let $0=p0(k,V),K0=V.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,k.__webglTexture,J.TEXTURE0+g);let F0=K.get(K0);if(K0.version!==F0.__version||$0===!0){Z.activeTexture(J.TEXTURE0+g);let R0=WJ.getPrimaries(WJ.workingColorSpace),o=V.colorSpace===L9?null:WJ.getPrimaries(V.colorSpace),e=V.colorSpace===L9||R0===o?J.NONE:J.BROWSER_DEFAULT_WEBGL;Z.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,V.flipY),Z.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Z.pixelStorei(J.UNPACK_ALIGNMENT,V.unpackAlignment),Z.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,e);let O0=V.isCompressedTexture||V.image[0].isCompressedTexture,v=V.image[0]&&V.image[0].isDataTexture,J0=[];for(let W0=0;W0<6;W0++){if(!O0&&!v)J0[W0]=I(V.image[W0],!0,W.maxCubemapSize);else J0[W0]=v?V.image[W0].image:V.image[W0];J0[W0]=g0(V,J0[W0])}let a=J0[0],N0=H.convert(V.format,V.colorSpace),q0=H.convert(V.type),M0=A(V.internalFormat,N0,q0,V.normalized,V.colorSpace),v0=V.isVideoTexture!==!0,T0=F0.__version===void 0||$0===!0,z0=K0.dataReady,S=M(V,a);j0(J.TEXTURE_CUBE_MAP,V);let s;if(V.isDepthTexture){if(M0=D(V.format===S9,V.type),T0)if(v0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,1,M0,a.width,a.height);else for(let W0=0;W0<6;W0++)Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,0,M0,a.width,a.height,0,N0,q0,null)}else if(O0){if(v0&&T0)Z.texStorage2D(J.TEXTURE_CUBE_MAP,S,M0,a.width,a.height);for(let W0=0;W0<6;W0++){s=J0[W0].mipmaps;for(let x0=0;x0<s.length;x0++){let n0=s[x0];if(V.format!==i8)if(N0!==null)if(v0){if(z0)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0,0,0,n0.width,n0.height,N0,n0.data)}else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0,M0,n0.width,n0.height,0,n0.data);else m0("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(v0){if(z0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0,0,0,n0.width,n0.height,N0,q0,n0.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0,M0,n0.width,n0.height,0,N0,q0,n0.data)}}}else{if(s=V.mipmaps,v0&&T0){if(s.length>0)S++;let W0=IJ(J0[0]);Z.texStorage2D(J.TEXTURE_CUBE_MAP,S,M0,W0.width,W0.height)}for(let W0=0;W0<6;W0++)if(v){if(v0){if(z0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,0,0,0,J0[W0].width,J0[W0].height,N0,q0,J0[W0].data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,0,M0,J0[W0].width,J0[W0].height,0,N0,q0,J0[W0].data);for(let x0=0;x0<s.length;x0++){let zJ=s[x0].image[W0].image;if(v0){if(z0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0+1,0,0,zJ.width,zJ.height,N0,q0,zJ.data)}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0+1,M0,zJ.width,zJ.height,0,N0,q0,zJ.data)}}else{if(v0){if(z0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,0,0,0,N0,q0,J0[W0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,0,M0,N0,q0,J0[W0]);for(let x0=0;x0<s.length;x0++){let n0=s[x0];if(v0){if(z0)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0+1,0,0,N0,q0,n0.image[W0])}else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+W0,x0+1,M0,N0,q0,n0.image[W0])}}}if(z(V)&&V.mipmapsAutoUpdate===!0)_(J.TEXTURE_CUBE_MAP);if(F0.__version=K0.version,V.onUpdate)V.onUpdate(V)}k.__version=V.version}function NJ(k,V,g,$0,K0,F0){let R0=H.convert(g.format,g.colorSpace),o=H.convert(g.type),e=A(g.internalFormat,R0,o,g.normalized,g.colorSpace),O0=K.get(V),v=K.get(g);if(v.__renderTarget=V,!O0.__hasExternalTextures){let J0=Math.max(1,V.width>>F0),a=Math.max(1,V.height>>F0);if(K0===J.TEXTURE_3D||K0===J.TEXTURE_2D_ARRAY)Z.texImage3D(K0,F0,e,J0,a,V.depth,0,R0,o,null);else Z.texImage2D(K0,F0,e,J0,a,0,R0,o,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,k),YJ(V))$.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,$0,K0,v.__webglTexture,0,L0(V));else if(K0===J.TEXTURE_2D||K0>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&K0<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,$0,K0,v.__webglTexture,F0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function bJ(k,V,g){if(J.bindRenderbuffer(J.RENDERBUFFER,k),V.depthBuffer){let $0=V.depthTexture,K0=$0&&$0.isDepthTexture?$0.type:null,F0=D(V.stencilBuffer,K0),R0=V.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(YJ(V))$.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,L0(V),F0,V.width,V.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,L0(V),F0,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,F0,V.width,V.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,R0,J.RENDERBUFFER,k)}else{let $0=V.textures;for(let K0=0;K0<$0.length;K0++){let F0=$0[K0],R0=H.convert(F0.format,F0.colorSpace),o=H.convert(F0.type),e=A(F0.internalFormat,R0,o,F0.normalized,F0.colorSpace);if(YJ(V))$.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,L0(V),e,V.width,V.height);else if(g)J.renderbufferStorageMultisample(J.RENDERBUFFER,L0(V),e,V.width,V.height);else J.renderbufferStorage(J.RENDERBUFFER,e,V.width,V.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function hJ(k,V,g){let $0=V.isWebGLCubeRenderTarget===!0;if(Z.bindFramebuffer(J.FRAMEBUFFER,k),!(V.depthTexture&&V.depthTexture.isDepthTexture))throw Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K0=K.get(V.depthTexture);K0.__renderTarget=V;let F0=$0?V.depthTexture.image[0]:V.depthTexture.image;if(!K0.__webglTexture||F0.width!==V.width||F0.height!==V.height)F0.width=V.width,F0.height=V.height,V.depthTexture.needsUpdate=!0;if($0)i(V.depthTexture,0);else Q0(V.depthTexture,0);let R0=K0.__webglTexture,o=L0(V),e=$0?J.TEXTURE_CUBE_MAP_POSITIVE_X+g:J.TEXTURE_2D,O0=V.depthTexture.format===S9?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;if(V.depthTexture.format===w7)if(YJ(V))$.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,O0,e,R0,0,o);else J.framebufferTexture2D(J.FRAMEBUFFER,O0,e,R0,0);else if(V.depthTexture.format===S9)if(YJ(V))$.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,O0,e,R0,0,o);else J.framebufferTexture2D(J.FRAMEBUFFER,O0,e,R0,0);else throw Error("THREE.WebGLTextures: Unknown depthTexture format.")}function vJ(k){let V=K.get(k),g=k.isWebGLCubeRenderTarget===!0;if(V.__boundDepthTexture!==k.depthTexture){let $0=k.depthTexture;if(V.__depthDisposeCallback)V.__depthDisposeCallback();if($0){let K0=()=>{delete V.__boundDepthTexture,delete V.__depthDisposeCallback,$0.removeEventListener("dispose",K0)};$0.addEventListener("dispose",K0),V.__depthDisposeCallback=K0}V.__boundDepthTexture=$0}if(k.depthTexture&&!V.__autoAllocateDepthBuffer)if(g)for(let $0=0;$0<6;$0++)hJ(V.__webglFramebuffer[$0],k,$0);else if(k.texture.mipmaps.length>0)hJ(V.__webglFramebuffer[0],k,0);else hJ(V.__webglFramebuffer,k,0);else if(g){V.__webglDepthbuffer=[];for(let $0=0;$0<6;$0++)if(Z.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer[$0]),V.__webglDepthbuffer[$0]===void 0)V.__webglDepthbuffer[$0]=J.createRenderbuffer(),bJ(V.__webglDepthbuffer[$0],k,!1);else{let K0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=V.__webglDepthbuffer[$0];J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,F0)}}else{if(k.texture.mipmaps.length>0)Z.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer[0]);else Z.bindFramebuffer(J.FRAMEBUFFER,V.__webglFramebuffer);if(V.__webglDepthbuffer===void 0)V.__webglDepthbuffer=J.createRenderbuffer(),bJ(V.__webglDepthbuffer,k,!1);else{let K0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,F0=V.__webglDepthbuffer;J.bindRenderbuffer(J.RENDERBUFFER,F0),J.framebufferRenderbuffer(J.FRAMEBUFFER,K0,J.RENDERBUFFER,F0)}}Z.bindFramebuffer(J.FRAMEBUFFER,null)}function J8(k,V,g){let $0=K.get(k);if(V!==void 0)NJ($0.__webglFramebuffer,k,k.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(g!==void 0)vJ(k)}function b(k){let V=k.texture,g=K.get(k),$0=K.get(V);k.addEventListener("dispose",y),w(k);let K0=k.textures,F0=k.isWebGLCubeRenderTarget===!0,R0=K0.length>1;if(!R0){if($0.__webglTexture===void 0)$0.__webglTexture=J.createTexture();$0.__version=V.version,Y.memory.textures++}if(F0){g.__webglFramebuffer=[];for(let o=0;o<6;o++)if(V.mipmaps.length>0){g.__webglFramebuffer[o]=[];for(let e=0;e<V.mipmaps.length;e++)g.__webglFramebuffer[o][e]=J.createFramebuffer()}else g.__webglFramebuffer[o]=J.createFramebuffer()}else{if(V.mipmaps.length>0){g.__webglFramebuffer=[];for(let o=0;o<V.mipmaps.length;o++)g.__webglFramebuffer[o]=J.createFramebuffer()}else g.__webglFramebuffer=J.createFramebuffer();if(R0)for(let o=0,e=K0.length;o<e;o++){let O0=K.get(K0[o]);if(O0.__webglTexture===void 0)O0.__webglTexture=J.createTexture(),Y.memory.textures++}if(k.samples>0&&YJ(k)===!1){g.__webglMultisampledFramebuffer=J.createFramebuffer(),g.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,g.__webglMultisampledFramebuffer);for(let o=0;o<K0.length;o++){let e=K0[o];g.__webglColorRenderbuffer[o]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,g.__webglColorRenderbuffer[o]);let O0=H.convert(e.format,e.colorSpace),v=H.convert(e.type),J0=A(e.internalFormat,O0,v,e.normalized,e.colorSpace,k.isXRRenderTarget===!0),a=L0(k);J.renderbufferStorageMultisample(J.RENDERBUFFER,a,J0,k.width,k.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+o,J.RENDERBUFFER,g.__webglColorRenderbuffer[o])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),k.depthBuffer)g.__webglDepthRenderbuffer=J.createRenderbuffer(),bJ(g.__webglDepthRenderbuffer,k,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(F0){Z.bindTexture(J.TEXTURE_CUBE_MAP,$0.__webglTexture),j0(J.TEXTURE_CUBE_MAP,V);for(let o=0;o<6;o++)if(V.mipmaps.length>0)for(let e=0;e<V.mipmaps.length;e++)NJ(g.__webglFramebuffer[o][e],k,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+o,e);else NJ(g.__webglFramebuffer[o],k,V,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+o,0);if(z(V))_(J.TEXTURE_CUBE_MAP);else if(V.mipmaps.length>0)J.texParameteri(J.TEXTURE_CUBE_MAP,J.TEXTURE_MAX_LEVEL,V.mipmaps.length-1);Z.unbindTexture()}else if(R0){for(let o=0,e=K0.length;o<e;o++){let O0=K0[o],v=K.get(O0),J0=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)J0=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(J0,v.__webglTexture),j0(J0,O0),NJ(g.__webglFramebuffer,k,O0,J.COLOR_ATTACHMENT0+o,J0,0),z(O0))_(J0)}Z.unbindTexture()}else{let o=J.TEXTURE_2D;if(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)o=k.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;if(Z.bindTexture(o,$0.__webglTexture),j0(o,V),V.mipmaps.length>0)for(let e=0;e<V.mipmaps.length;e++)NJ(g.__webglFramebuffer[e],k,V,J.COLOR_ATTACHMENT0,o,e);else NJ(g.__webglFramebuffer,k,V,J.COLOR_ATTACHMENT0,o,0);if(z(V))_(o);else if(V.mipmaps.length>0)J.texParameteri(o,J.TEXTURE_MAX_LEVEL,V.mipmaps.length-1);Z.unbindTexture()}if(k.depthBuffer)vJ(k)}function uJ(k){let V=k.textures;for(let g=0,$0=V.length;g<$0;g++){let K0=V[g];if(z(K0)&&K0.mipmapsAutoUpdate===!0){let F0=P(k),R0=K.get(K0).__webglTexture;Z.bindTexture(F0,R0),_(F0),Z.unbindTexture()}}}let UJ=[];function BJ(k){if(k.samples>0){if(YJ(k)===!1){let{textures:V,width:g,height:$0}=k,K0=J.COLOR_BUFFER_BIT,F0=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,R0=K.get(k),o=V.length>1;if(o)for(let O0=0;O0<V.length;O0++)Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,null,0);if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,R0.__webglMultisampledFramebuffer),k.texture.mipmaps.length>0)Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglFramebuffer[0]);else Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglFramebuffer);for(let O0=0;O0<V.length;O0++){if(k.resolveDepthBuffer){if(k.depthBuffer)K0|=J.DEPTH_BUFFER_BIT;if(k.stencilBuffer&&k.resolveStencilBuffer)K0|=J.STENCIL_BUFFER_BIT}if(o){J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,R0.__webglColorRenderbuffer[O0]);let v=K.get(V[O0]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,v,0)}if(J.blitFramebuffer(0,0,g,$0,0,0,g,$0,K0,J.NEAREST),X===!0){if(UJ.length=0,UJ.push(J.COLOR_ATTACHMENT0+O0),k.depthBuffer&&k.storeMultisampledDepthBuffer===!1)UJ.push(F0);J.invalidateFramebuffer(J.READ_FRAMEBUFFER,UJ)}}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),o)for(let O0=0;O0<V.length;O0++){Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.RENDERBUFFER,R0.__webglColorRenderbuffer[O0]);let v=K.get(V[O0]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,R0.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+O0,J.TEXTURE_2D,v,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,R0.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.storeMultisampledDepthBuffer===!1&&X){let V=k.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT;J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[V])}}}function L0(k){return Math.min(W.maxSamples,k.samples)}function YJ(k){let V=K.get(k);return k.samples>0&&Q.has("WEBGL_multisampled_render_to_texture")===!0&&V.__useRenderToTexture!==!1}function b0(k){let V=Y.render.frame;if(N.get(k)!==V)N.set(k,V),k.update()}function g0(k,V){let{colorSpace:g,format:$0,type:K0}=k;if(k.isCompressedTexture===!0||k.isVideoTexture===!0)return V;if(g!==aZ&&g!==L9)if(WJ.getTransfer(g)===LJ){if($0!==i8||K0!==P8)m0("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else d0("WebGLTextures: Unsupported texture color space:",g);return V}function IJ(k){if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement)U.width=k.naturalWidth||k.width,U.height=k.naturalHeight||k.height;else if(typeof VideoFrame<"u"&&k instanceof VideoFrame)U.width=k.displayWidth,U.height=k.displayHeight;else U.width=k.width,U.height=k.height;return U}this.allocateTextureUnit=x,this.resetTextureUnits=Z0,this.getTextureUnits=U0,this.setTextureUnits=_0,this.setTexture2D=Q0,this.setTexture2DArray=H0,this.setTexture3D=Y0,this.setTextureCube=i,this.rebindTextures=J8,this.setupRenderTarget=b,this.updateRenderTargetMipmap=uJ,this.updateMultisampleRenderTarget=BJ,this.setupDepthRenderbuffer=vJ,this.setupFrameBufferTexture=NJ,this.useMultisampledRTT=YJ,this.dispose=c}function _N(J,Q){function Z(K,W=L9){let H,Y=WJ.getTransfer(W);if(K===P8)return J.UNSIGNED_BYTE;if(K===FZ)return J.UNSIGNED_SHORT_4_4_4_4;if(K===OZ)return J.UNSIGNED_SHORT_5_5_5_1;if(K===n6)return J.UNSIGNED_INT_5_9_9_9_REV;if(K===EH)return J.UNSIGNED_INT_10F_11F_11F_REV;if(K===GH)return J.BYTE;if(K===NH)return J.SHORT;if(K===r7)return J.UNSIGNED_SHORT;if(K===qZ)return J.INT;if(K===h8)return J.UNSIGNED_INT;if(K===k8)return J.FLOAT;if(K===I8)return J.HALF_FLOAT;if(K===qH)return J.ALPHA;if(K===s6)return J.RGB;if(K===i8)return J.RGBA;if(K===w7)return J.DEPTH_COMPONENT;if(K===S9)return J.DEPTH_STENCIL;if(K===i6)return J.RED;if(K===DZ)return J.RED_INTEGER;if(K===s9)return J.RG;if(K===RZ)return J.RG_INTEGER;if(K===MZ)return J.RGBA_INTEGER;if(K===o6||K===a6||K===r6||K===t6)if(Y===LJ)if(H=Q.get("WEBGL_compressed_texture_s3tc_srgb"),H!==null){if(K===o6)return H.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(K===a6)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(K===r6)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(K===t6)return H.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(H=Q.get("WEBGL_compressed_texture_s3tc"),H!==null){if(K===o6)return H.COMPRESSED_RGB_S3TC_DXT1_EXT;if(K===a6)return H.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(K===r6)return H.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(K===t6)return H.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(K===LZ||K===VZ||K===BZ||K===IZ)if(H=Q.get("WEBGL_compressed_texture_pvrtc"),H!==null){if(K===LZ)return H.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(K===VZ)return H.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(K===BZ)return H.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(K===IZ)return H.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(K===_Z||K===zZ||K===AZ||K===PZ||K===kZ||K===e6||K===CZ)if(H=Q.get("WEBGL_compressed_texture_etc"),H!==null){if(K===_Z||K===zZ)return Y===LJ?H.COMPRESSED_SRGB8_ETC2:H.COMPRESSED_RGB8_ETC2;if(K===AZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:H.COMPRESSED_RGBA8_ETC2_EAC;if(K===PZ)return H.COMPRESSED_R11_EAC;if(K===kZ)return H.COMPRESSED_SIGNED_R11_EAC;if(K===e6)return H.COMPRESSED_RG11_EAC;if(K===CZ)return H.COMPRESSED_SIGNED_RG11_EAC}else return null;if(K===TZ||K===wZ||K===SZ||K===jZ||K===vZ||K===yZ||K===fZ||K===bZ||K===hZ||K===xZ||K===gZ||K===pZ||K===mZ||K===lZ)if(H=Q.get("WEBGL_compressed_texture_astc"),H!==null){if(K===TZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:H.COMPRESSED_RGBA_ASTC_4x4_KHR;if(K===wZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:H.COMPRESSED_RGBA_ASTC_5x4_KHR;if(K===SZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:H.COMPRESSED_RGBA_ASTC_5x5_KHR;if(K===jZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:H.COMPRESSED_RGBA_ASTC_6x5_KHR;if(K===vZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:H.COMPRESSED_RGBA_ASTC_6x6_KHR;if(K===yZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:H.COMPRESSED_RGBA_ASTC_8x5_KHR;if(K===fZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:H.COMPRESSED_RGBA_ASTC_8x6_KHR;if(K===bZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:H.COMPRESSED_RGBA_ASTC_8x8_KHR;if(K===hZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:H.COMPRESSED_RGBA_ASTC_10x5_KHR;if(K===xZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:H.COMPRESSED_RGBA_ASTC_10x6_KHR;if(K===gZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:H.COMPRESSED_RGBA_ASTC_10x8_KHR;if(K===pZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:H.COMPRESSED_RGBA_ASTC_10x10_KHR;if(K===mZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:H.COMPRESSED_RGBA_ASTC_12x10_KHR;if(K===lZ)return Y===LJ?H.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:H.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(K===dZ||K===uZ||K===cZ)if(H=Q.get("EXT_texture_compression_bptc"),H!==null){if(K===dZ)return Y===LJ?H.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:H.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(K===uZ)return H.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(K===cZ)return H.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(K===nZ||K===sZ||K===JQ||K===iZ)if(H=Q.get("EXT_texture_compression_rgtc"),H!==null){if(K===nZ)return H.COMPRESSED_RED_RGTC1_EXT;if(K===sZ)return H.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(K===JQ)return H.COMPRESSED_RED_GREEN_RGTC2_EXT;if(K===iZ)return H.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(K===n9)return J.UNSIGNED_INT_24_8;return J[K]!==void 0?J[K]:null}return{convert:Z}}var zN=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AN=`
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

}`;class qY{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(J,Q){if(this.texture===null){let Z=new qQ(J.texture);if(J.depthNear!==Q.depthNear||J.depthFar!==Q.depthFar)this.depthNear=J.depthNear,this.depthFar=J.depthFar;this.texture=Z}}getMesh(J){if(this.texture!==null){if(this.mesh===null){let Q=J.cameras[0].viewport,Z=new fJ({vertexShader:zN,fragmentShader:AN,uniforms:{depthColor:{value:this.texture},depthWidth:{value:Q.z},depthHeight:{value:Q.w}}});this.mesh=new kJ(new r8(20,20),Z)}}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class FY extends V9{constructor(J,Q){super();let Z=this,K=null,W=1,H=null,Y="local-floor",$=1,X=null,U=null,N=null,E=null,G=null,O=null,R=typeof XRWebGLBinding<"u",B=new qY,F={},q=Q.getContextAttributes(),I=null,z=null,_=[],P=[],A=new l0,D=null,M=null,w=new X8;w.viewport=new RJ;let f=new X8;f.viewport=new RJ;let C=[w,f],y=new IK,l=null,T=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(x){let t=_[x];if(t===void 0)t=new J6,_[x]=t;return t.getTargetRaySpace()},this.getControllerGrip=function(x){let t=_[x];if(t===void 0)t=new J6,_[x]=t;return t.getGripSpace()},this.getHand=function(x){let t=_[x];if(t===void 0)t=new J6,_[x]=t;return t.getHandSpace()};function c(x){let t=P.indexOf(x.inputSource);if(t===-1)return;let Q0=_[t];if(Q0!==void 0)Q0.update(x.inputSource,x.frame,X||H),Q0.dispatchEvent({type:x.type,data:x.inputSource})}function r(){K.removeEventListener("select",c),K.removeEventListener("selectstart",c),K.removeEventListener("selectend",c),K.removeEventListener("squeeze",c),K.removeEventListener("squeezestart",c),K.removeEventListener("squeezeend",c),K.removeEventListener("end",r),K.removeEventListener("inputsourceschange",p);for(let x=0;x<_.length;x++){let t=P[x];if(t===null)continue;P[x]=null,_[x].disconnect(t)}l=null,T=null,B.reset();for(let x in F)delete F[x];if(J.setRenderTarget(I),G=null,E=null,N=null,K=null,z=null,_0.stop(),Z.isPresenting=!1,J.setPixelRatio(D),J.setSize(A.width,A.height,!1),M!==null){let x=M.camera;x.fov=M.fov,x.zoom=M.zoom,x.updateProjectionMatrix(),M=null}Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(x){if(W=x,Z.isPresenting===!0)m0("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(x){if(Y=x,Z.isPresenting===!0)m0("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return X||H},this.setReferenceSpace=function(x){X=x},this.getBaseLayer=function(){return E!==null?E:G},this.getBinding=function(){if(N===null&&R)N=new XRWebGLBinding(K,Q);return N},this.getFrame=function(){return O},this.getSession=function(){return K},this.setSession=async function(x){if(K=x,K!==null){if(I=J.getRenderTarget(),K.addEventListener("select",c),K.addEventListener("selectstart",c),K.addEventListener("selectend",c),K.addEventListener("squeeze",c),K.addEventListener("squeezestart",c),K.addEventListener("squeezeend",c),K.addEventListener("end",r),K.addEventListener("inputsourceschange",p),q.xrCompatible!==!0)await Q.makeXRCompatible();if(D=J.getPixelRatio(),J.getSize(A),!(R&&("createProjectionLayer"in XRWebGLBinding.prototype))){let Q0={antialias:q.antialias,alpha:!0,depth:q.depth,stencil:q.stencil,framebufferScaleFactor:W};G=new XRWebGLLayer(K,Q,Q0),K.updateRenderState({baseLayer:G}),J.setPixelRatio(1),J.setSize(G.framebufferWidth,G.framebufferHeight,!1),z=new PJ(G.framebufferWidth,G.framebufferHeight,{format:i8,type:P8,colorSpace:J.outputColorSpace,stencilBuffer:q.stencil,resolveDepthBuffer:G.ignoreDepthValues===!1,resolveStencilBuffer:G.ignoreDepthValues===!1,storeMultisampledDepthBuffer:G.ignoreDepthValues===!1,storeMultisampledStencilBuffer:G.ignoreDepthValues===!1})}else{let Q0=null,H0=null,Y0=null;if(q.depth)Y0=q.stencil?Q.DEPTH24_STENCIL8:Q.DEPTH_COMPONENT24,Q0=q.stencil?S9:w7,H0=q.stencil?n9:h8;let i={colorFormat:Q.RGBA8,depthFormat:Y0,scaleFactor:W};N=this.getBinding(),E=N.createProjectionLayer(i),K.updateRenderState({layers:[E]}),J.setPixelRatio(1),J.setSize(E.textureWidth,E.textureHeight,!1),z=new PJ(E.textureWidth,E.textureHeight,{format:i8,type:P8,depthTexture:new x8(E.textureWidth,E.textureHeight,H0,void 0,void 0,void 0,void 0,void 0,void 0,Q0),stencilBuffer:q.stencil,colorSpace:J.outputColorSpace,samples:q.antialias?4:0,resolveDepthBuffer:E.ignoreDepthValues===!1,resolveStencilBuffer:E.ignoreDepthValues===!1,storeMultisampledDepthBuffer:E.ignoreDepthValues===!1,storeMultisampledStencilBuffer:E.ignoreDepthValues===!1})}z.isXRRenderTarget=!0,this.setFoveation($),X=null,H=await K.requestReferenceSpace(Y),_0.setContext(K),_0.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(K!==null)return K.environmentBlendMode},this.getDepthTexture=function(){return B.getDepthTexture()};function p(x){for(let t=0;t<x.removed.length;t++){let Q0=x.removed[t],H0=P.indexOf(Q0);if(H0>=0)P[H0]=null,_[H0].disconnect(Q0)}for(let t=0;t<x.added.length;t++){let Q0=x.added[t],H0=P.indexOf(Q0);if(H0===-1){for(let i=0;i<_.length;i++)if(i>=P.length){P.push(Q0),H0=i;break}else if(P[i]===null){P[i]=Q0,H0=i;break}if(H0===-1)break}let Y0=_[H0];if(Y0)Y0.connect(Q0)}}function X0(x,t){if(t===null)x.matrixWorld.copy(x.matrix);else x.matrixWorld.multiplyMatrices(t.matrixWorld,x.matrix);x.matrixWorldInverse.copy(x.matrixWorld).invert()}this.updateCamera=function(x){if(K===null)return;let{near:t,far:Q0}=x;if(B.texture!==null){if(B.depthNear>0)t=B.depthNear;if(B.depthFar>0)Q0=B.depthFar}if(y.near=f.near=w.near=t,y.far=f.far=w.far=Q0,l!==y.near||T!==y.far)K.updateRenderState({depthNear:y.near,depthFar:y.far}),l=y.near,T=y.far;y.layers.mask=x.layers.mask|6,w.layers.mask=y.layers.mask&-5,f.layers.mask=y.layers.mask&-3;let H0=x.parent,Y0=y.cameras;X0(y,H0);for(let i=0;i<Y0.length;i++)X0(Y0[i],H0);if(y.projectionMatrix.copy(w.projectionMatrix),y.projectionMatrixInverse.copy(w.projectionMatrixInverse),M===null&&x.isPerspectiveCamera)M={camera:x,fov:x.fov,zoom:x.zoom};n(x,y,H0)};function n(x,t,Q0){if(Q0===null)x.matrix.copy(t.matrixWorld);else x.matrix.copy(Q0.matrixWorld),x.matrix.invert(),x.matrix.multiply(t.matrixWorld);if(x.matrix.decompose(x.position,x.quaternion,x.scale),x.updateMatrixWorld(!0),x.projectionMatrix.copy(t.projectionMatrix),x.projectionMatrixInverse.copy(t.projectionMatrixInverse),x.isPerspectiveCamera)x.fov=p6*2*Math.atan(1/x.projectionMatrix.elements[5]),x.zoom=1}this.getCamera=function(){return y},this.getFoveation=function(){if(E===null&&G===null)return;return $},this.setFoveation=function(x){if($=x,E!==null)E.fixedFoveation=x;if(G!==null&&G.fixedFoveation!==void 0)G.fixedFoveation=x},this.hasDepthSensing=function(){return B.texture!==null},this.getDepthSensingMesh=function(){return B.getMesh(y)},this.getCameraTexture=function(x){return F[x]};let Z0=null;function U0(x,t){if(U=t.getViewerPose(X||H),O=t,U!==null){let Q0=U.views;if(G!==null)J.setRenderTargetFramebuffer(z,G.framebuffer),J.setRenderTarget(z);let H0=!1;if(Q0.length!==y.cameras.length)y.cameras.length=0,H0=!0;for(let B0=0;B0<Q0.length;B0++){let D0=Q0[B0],j0=null;if(G!==null)j0=G.getViewport(D0);else{let s0=N.getViewSubImage(E,D0);if(j0=s0.viewport,B0===0)J.setRenderTargetTextures(z,s0.colorTexture,s0.depthStencilTexture),J.setRenderTarget(z)}let p0=C[B0];if(p0===void 0)p0=new X8,p0.layers.enable(B0),p0.viewport=new RJ,C[B0]=p0;if(p0.matrix.fromArray(D0.transform.matrix),p0.matrix.decompose(p0.position,p0.quaternion,p0.scale),p0.projectionMatrix.fromArray(D0.projectionMatrix),p0.projectionMatrixInverse.copy(p0.projectionMatrix).invert(),p0.viewport.set(j0.x,j0.y,j0.width,j0.height),B0===0)y.matrix.copy(p0.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale);if(H0===!0)y.cameras.push(p0)}let Y0=K.enabledFeatures;if(Y0&&Y0.includes("depth-sensing")&&K.depthUsage=="gpu-optimized"&&R){N=Z.getBinding();let B0=N.getDepthInformation(Q0[0]);if(B0&&B0.isValid&&B0.texture)B.init(B0,K.renderState)}if(Y0&&Y0.includes("camera-access")&&R){J.state.unbindTexture(),N=Z.getBinding();for(let B0=0;B0<Q0.length;B0++){let D0=Q0[B0].camera;if(D0){let j0=F[D0];if(!j0)j0=new qQ,F[D0]=j0;let p0=N.getCameraImage(D0);j0.sourceTexture=p0}}}}for(let Q0=0;Q0<_.length;Q0++){let H0=P[Q0],Y0=_[Q0];if(H0!==null&&Y0!==void 0)Y0.update(H0,t,X||H)}if(Z0)Z0(x,t);if(t.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:t});O=null}let _0=new tH;_0.setAnimationLoop(U0),this.setAnimationLoop=function(x){Z0=x},this.dispose=function(){}}}var PN=new t0,OY=new u0;OY.set(-1,0,0,0,1,0,0,0,1);function kN(J,Q){function Z(F,q){if(F.matrixAutoUpdate===!0)F.updateMatrix();q.value.copy(F.matrix)}function K(F,q){if(q.color.getRGB(F.fogColor.value,XK(J)),q.isFog)F.fogNear.value=q.near,F.fogFar.value=q.far;else if(q.isFogExp2)F.fogDensity.value=q.density}function W(F,q,I,z,_){if(q.isNodeMaterial)q.uniformsNeedUpdate=!1;else if(q.isMeshBasicMaterial)H(F,q);else if(q.isMeshLambertMaterial){if(H(F,q),q.envMap)F.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshToonMaterial)H(F,q),E(F,q);else if(q.isMeshPhongMaterial){if(H(F,q),N(F,q),q.envMap)F.envMapIntensity.value=q.envMapIntensity}else if(q.isMeshStandardMaterial){if(H(F,q),G(F,q),q.isMeshPhysicalMaterial)O(F,q,_)}else if(q.isMeshMatcapMaterial)H(F,q),R(F,q);else if(q.isMeshDepthMaterial)H(F,q);else if(q.isMeshDistanceMaterial)H(F,q),B(F,q);else if(q.isMeshNormalMaterial)H(F,q);else if(q.isLineBasicMaterial){if(Y(F,q),q.isLineDashedMaterial)$(F,q)}else if(q.isPointsMaterial)X(F,q,I,z);else if(q.isSpriteMaterial)U(F,q);else if(q.isShadowMaterial)F.color.value.copy(q.color),F.opacity.value=q.opacity;else if(q.isShaderMaterial)q.uniformsNeedUpdate=!1}function H(F,q){if(F.opacity.value=q.opacity,q.color)F.diffuse.value.copy(q.color);if(q.emissive)F.emissive.value.copy(q.emissive).multiplyScalar(q.emissiveIntensity);if(q.map)F.map.value=q.map,Z(q.map,F.mapTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,Z(q.alphaMap,F.alphaMapTransform);if(q.bumpMap){if(F.bumpMap.value=q.bumpMap,Z(q.bumpMap,F.bumpMapTransform),F.bumpScale.value=q.bumpScale,q.side===U8)F.bumpScale.value*=-1}if(q.normalMap){if(F.normalMap.value=q.normalMap,Z(q.normalMap,F.normalMapTransform),F.normalScale.value.copy(q.normalScale),q.side===U8)F.normalScale.value.negate()}if(q.displacementMap)F.displacementMap.value=q.displacementMap,Z(q.displacementMap,F.displacementMapTransform),F.displacementScale.value=q.displacementScale,F.displacementBias.value=q.displacementBias;if(q.emissiveMap)F.emissiveMap.value=q.emissiveMap,Z(q.emissiveMap,F.emissiveMapTransform);if(q.specularMap)F.specularMap.value=q.specularMap,Z(q.specularMap,F.specularMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest;let I=Q.get(q),z=I.envMap,_=I.envMapRotation;if(z){if(F.envMap.value=z,F.envMapRotation.value.setFromMatrix4(PN.makeRotationFromEuler(_)).transpose(),z.isCubeTexture&&z.isRenderTargetTexture===!1)F.envMapRotation.value.premultiply(OY);F.reflectivity.value=q.reflectivity,F.ior.value=q.ior,F.refractionRatio.value=q.refractionRatio}if(q.lightMap)F.lightMap.value=q.lightMap,F.lightMapIntensity.value=q.lightMapIntensity,Z(q.lightMap,F.lightMapTransform);if(q.aoMap)F.aoMap.value=q.aoMap,F.aoMapIntensity.value=q.aoMapIntensity,Z(q.aoMap,F.aoMapTransform)}function Y(F,q){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,q.map)F.map.value=q.map,Z(q.map,F.mapTransform)}function $(F,q){F.dashSize.value=q.dashSize,F.totalSize.value=q.dashSize+q.gapSize,F.scale.value=q.scale}function X(F,q,I,z){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,F.size.value=q.size*I,F.scale.value=z*0.5,q.map)F.map.value=q.map,Z(q.map,F.uvTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,Z(q.alphaMap,F.alphaMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest}function U(F,q){if(F.diffuse.value.copy(q.color),F.opacity.value=q.opacity,F.rotation.value=q.rotation,q.map)F.map.value=q.map,Z(q.map,F.mapTransform);if(q.alphaMap)F.alphaMap.value=q.alphaMap,Z(q.alphaMap,F.alphaMapTransform);if(q.alphaTest>0)F.alphaTest.value=q.alphaTest}function N(F,q){F.specular.value.copy(q.specular),F.shininess.value=Math.max(q.shininess,0.0001)}function E(F,q){if(q.gradientMap)F.gradientMap.value=q.gradientMap}function G(F,q){if(F.metalness.value=q.metalness,q.metalnessMap)F.metalnessMap.value=q.metalnessMap,Z(q.metalnessMap,F.metalnessMapTransform);if(F.roughness.value=q.roughness,q.roughnessMap)F.roughnessMap.value=q.roughnessMap,Z(q.roughnessMap,F.roughnessMapTransform);if(q.envMap)F.envMapIntensity.value=q.envMapIntensity}function O(F,q,I){if(F.ior.value=q.ior,q.diffuseRoughness>0){if(F.diffuseRoughness.value=q.diffuseRoughness,q.diffuseRoughnessMap)F.diffuseRoughnessMap.value=q.diffuseRoughnessMap,Z(q.diffuseRoughnessMap,F.diffuseRoughnessMapTransform)}if(q.sheen>0){if(F.sheenColor.value.copy(q.sheenColor).multiplyScalar(q.sheen),F.sheenRoughness.value=q.sheenRoughness,q.sheenColorMap)F.sheenColorMap.value=q.sheenColorMap,Z(q.sheenColorMap,F.sheenColorMapTransform);if(q.sheenRoughnessMap)F.sheenRoughnessMap.value=q.sheenRoughnessMap,Z(q.sheenRoughnessMap,F.sheenRoughnessMapTransform)}if(q.clearcoat>0){if(F.clearcoat.value=q.clearcoat,F.clearcoatRoughness.value=q.clearcoatRoughness,q.clearcoatMap)F.clearcoatMap.value=q.clearcoatMap,Z(q.clearcoatMap,F.clearcoatMapTransform);if(q.clearcoatRoughnessMap)F.clearcoatRoughnessMap.value=q.clearcoatRoughnessMap,Z(q.clearcoatRoughnessMap,F.clearcoatRoughnessMapTransform);if(q.clearcoatNormalMap){if(F.clearcoatNormalMap.value=q.clearcoatNormalMap,Z(q.clearcoatNormalMap,F.clearcoatNormalMapTransform),F.clearcoatNormalScale.value.copy(q.clearcoatNormalScale),q.side===U8)F.clearcoatNormalScale.value.negate()}}if(q.dispersion>0)F.dispersion.value=q.dispersion;if(q.retroreflectivity>0)F.retroreflectivity.value=q.retroreflectivity;if(q.iridescence>0){if(F.iridescence.value=q.iridescence,F.iridescenceIOR.value=q.iridescenceIOR,F.iridescenceThicknessMinimum.value=q.iridescenceThicknessMinimum,F.iridescenceThicknessMaximum.value=q.iridescenceThicknessMaximum,q.iridescenceMap)F.iridescenceMap.value=q.iridescenceMap,Z(q.iridescenceMap,F.iridescenceMapTransform);if(q.iridescenceThicknessMap)F.iridescenceThicknessMap.value=q.iridescenceThicknessMap,Z(q.iridescenceThicknessMap,F.iridescenceThicknessMapTransform)}if(q.transmission>0){if(F.transmission.value=q.transmission,F.transmissionSamplerMap.value=I.texture,F.transmissionSamplerSize.value.set(I.width,I.height),q.transmissionMap)F.transmissionMap.value=q.transmissionMap,Z(q.transmissionMap,F.transmissionMapTransform);if(F.thickness.value=q.thickness,q.thicknessMap)F.thicknessMap.value=q.thicknessMap,Z(q.thicknessMap,F.thicknessMapTransform);F.attenuationDistance.value=q.attenuationDistance,F.attenuationColor.value.copy(q.attenuationColor)}if(q.anisotropy>0){if(F.anisotropyVector.value.set(q.anisotropy*Math.cos(q.anisotropyRotation),q.anisotropy*Math.sin(q.anisotropyRotation)),q.anisotropyMap)F.anisotropyMap.value=q.anisotropyMap,Z(q.anisotropyMap,F.anisotropyMapTransform)}if(F.specularIntensity.value=q.specularIntensity,F.specularColor.value.copy(q.specularColor),q.specularColorMap)F.specularColorMap.value=q.specularColorMap,Z(q.specularColorMap,F.specularColorMapTransform);if(q.specularIntensityMap)F.specularIntensityMap.value=q.specularIntensityMap,Z(q.specularIntensityMap,F.specularIntensityMapTransform)}function R(F,q){if(q.matcap)F.matcap.value=q.matcap}function B(F,q){let I=Q.get(q).light;F.referencePosition.value.setFromMatrixPosition(I.matrixWorld),F.nearDistance.value=I.shadow.camera.near,F.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:K,refreshMaterialUniforms:W}}function CN(J,Q,Z,K){let W={},H={};function Y(I,z){let _=z.program;K.uniformBlockBinding(I,_,W[I.id])}function $(I,z){let _=W[I.id];if(_===void 0)R(I),_=X(I),W[I.id]=_,I.addEventListener("dispose",F);let P=z.program;K.updateUBOMapping(I,P);let A=Q.render.frame;if(H[I.id]!==A)U(I),H[I.id]=A}function X(I){let z=J.createBuffer(),_=I.__size,P=I.usage;return J.bindBuffer(J.UNIFORM_BUFFER,z),J.bufferData(J.UNIFORM_BUFFER,_,P),J.bindBuffer(J.UNIFORM_BUFFER,null),z}function U(I){let z=W[I.id],_=I.uniforms,P=I.__cache;J.bindBuffer(J.UNIFORM_BUFFER,z);for(let A=0,D=_.length;A<D;A++){let M=_[A];if(Array.isArray(M))for(let w=0,f=M.length;w<f;w++)N(M[w],A,w,P);else N(M,A,0,P)}J.bindBuffer(J.UNIFORM_BUFFER,null)}function N(I,z,_,P){if(G(I,z,_,P)===!0){let{__offset:A,value:D}=I;if(Array.isArray(D)){let M=0;for(let w=0;w<D.length;w++){let f=D[w],C=B(f,!0);E(f,I.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else E(D,I.__data,0);J.bufferSubData(J.UNIFORM_BUFFER,A,I.__data)}}function E(I,z,_){if(typeof I==="number"||typeof I==="boolean")z[_]=I;else if(I.isMatrix3)z[_]=I.elements[0],z[_+1]=I.elements[1],z[_+2]=I.elements[2],z[_+3]=0,z[_+4]=I.elements[3],z[_+5]=I.elements[4],z[_+6]=I.elements[5],z[_+7]=0,z[_+8]=I.elements[6],z[_+9]=I.elements[7],z[_+10]=I.elements[8],z[_+11]=0;else if(ArrayBuffer.isView(I))z.set(I.subarray(0,z.length-_),_);else I.toArray(z,_)}function G(I,z,_,P){let A=I.value,D=z+"_"+_;if(Array.isArray(A)){if(P[D]===void 0)P[D]=[];let M=P[D],w=!1;for(let f=0;f<A.length;f++)if(O(A[f],M,f)===!0)w=!0;return w}return O(A,P,D)}function O(I,z,_){if(z[_]===void 0){if(typeof I==="number"||typeof I==="boolean")z[_]=I;else if(ArrayBuffer.isView(I))z[_]=I.slice();else z[_]=I.clone();return!0}else{let P=z[_];if(typeof I==="number"||typeof I==="boolean"){if(P!==I)return z[_]=I,!0}else if(ArrayBuffer.isView(I))return!0;else if(P.equals(I)===!1)return P.copy(I),!0}return!1}function R(I){let z=I.uniforms,_=0,P=16;for(let D=0,M=z.length;D<M;D++){let w=Array.isArray(z[D])?z[D]:[z[D]];for(let f=0,C=w.length;f<C;f++){let y=w[f],l=Array.isArray(y.value)?y.value:[y.value],T=Array.isArray(z[D])||Array.isArray(y.value),c=_;for(let p=0,X0=l.length;p<X0;p++){let n=l[p],Z0=B(n,T),U0=_%P,_0=U0%Z0.boundary,x=U0+_0;if(_+=_0,x!==0&&P-x<Z0.storage)_+=P-x;if(p===0)c=_;_+=Z0.storage}let r=y.type==="int"?Int32Array:y.type==="uint"?Uint32Array:Float32Array;y.__data=new r((_-c)/Float32Array.BYTES_PER_ELEMENT),y.__offset=c}}let A=_%P;if(A>0)_+=P-A;return I.__size=_,I.__cache={},this}function B(I,z){let _={boundary:0,storage:0};if(typeof I==="number"||typeof I==="boolean")_.boundary=4,_.storage=4;else if(I.isVector2)_.boundary=8,_.storage=8;else if(I.isVector3||I.isColor)_.boundary=16,_.storage=12;else if(I.isVector4)_.boundary=16,_.storage=16;else if(I.isMatrix3)_.boundary=16,_.storage=48;else if(I.isMatrix4)_.boundary=16,_.storage=64;else if(I.isTexture)m0("WebGLRenderer: Texture samplers can not be part of an uniforms group.");else if(ArrayBuffer.isView(I))_.boundary=16,_.storage=I.byteLength;else m0("WebGLRenderer: Unsupported uniform value type.",I);if(z===!0)_.boundary=16,_.storage=Math.ceil(_.storage/16)*16;return _}function F(I){let z=I.target;z.removeEventListener("dispose",F),J.deleteBuffer(W[z.id]),delete W[z.id],delete H[z.id]}function q(){for(let I in W)J.deleteBuffer(W[I]);W={},H={}}return{bind:Y,update:$,dispose:q}}var TN=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),W9=null;function wN(){if(W9===null)W9=new a9(TN,16,16,s9,I8),W9.name="DFG_LUT",W9.minFilter=eJ,W9.magFilter=eJ,W9.wrapS=T7,W9.wrapT=T7,W9.generateMipmaps=!1,W9.needsUpdate=!0;return W9}class TK{constructor(J={}){let{canvas:Q=VH(),context:Z=null,depth:K=!0,stencil:W=!1,alpha:H=!1,antialias:Y=!1,premultipliedAlpha:$=!0,preserveDrawingBuffer:X=!1,powerPreference:U="default",failIfMajorPerformanceCaveat:N=!1,reversedDepthBuffer:E=!1,outputBufferType:G=P8}=J;this.isWebGLRenderer=!0;let O;if(Z!==null){if(typeof WebGLRenderingContext<"u"&&Z instanceof WebGLRenderingContext)throw Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");O=Z.getContextAttributes().alpha}else O=H;let R=G,B=new Set([MZ,RZ,DZ]),F=new Set([P8,h8,r7,n9,FZ,OZ]),q=new Uint32Array(4),I=new Int32Array(4),z={textures:[],min:[],max:[],resolution:[]},_=null,P=null,A=[],D=[],M=null;this.domElement=Q,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Z9,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,f=!1,C=null,y=null,l=null,T=null;this._outputColorSpace=j9;let c=0,r=0,p=null,X0=-1,n=null,Z0=new RJ,U0=new RJ,_0=null,x=new $J(0),t=0,Q0=Q.width,H0=Q.height,Y0=1,i=null,G0=null,B0=new RJ(0,0,Q0,H0),D0=new RJ(0,0,Q0,H0),j0=!1,p0=new b8,s0=new XQ,XJ=!1,HJ=!1,qJ=new t0,NJ=new h,bJ=new RJ,hJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vJ=!1;function J8(){return p===null?Y0:1}let b=Z;function uJ(L,j){return Q.getContext(L,j)}let UJ,BJ,L0,YJ,b0,g0,IJ,k,V,g,$0,K0,F0,R0,o,e,O0,v,J0,a,N0,q0,M0;try{let L={alpha:!0,depth:K,stencil:W,antialias:Y,premultipliedAlpha:$,preserveDrawingBuffer:X,powerPreference:U,failIfMajorPerformanceCaveat:N};if("setAttribute"in Q)Q.setAttribute("data-engine",`three.js r${CW}`);if(Q.addEventListener("webglcontextlost",z0,!1),Q.addEventListener("webglcontextrestored",S,!1),Q.addEventListener("webglcontextcreationerror",s,!1),b===null){if(b=uJ("webgl2",L),b===null)if(uJ("webgl2"))throw Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.");else throw Error("THREE.WebGLRenderer: Error creating WebGL context.")}v0()}catch(L){throw Q.removeEventListener("webglcontextlost",z0,!1),Q.removeEventListener("webglcontextrestored",S,!1),Q.removeEventListener("webglcontextcreationerror",s,!1),d0("WebGLRenderer: "+L.message),L}function v0(){if(UJ=new mG(b),UJ.init(),N0=new _N(b,UJ),BJ=new wG(b,UJ,J,N0),L0=new BN(b,UJ),BJ.reversedDepthBuffer&&E)L0.buffers.depth.setReversed(!0);y=b.createFramebuffer(),l=b.createFramebuffer(),T=b.createFramebuffer(),YJ=new uG(b),b0=new $N,g0=new IN(b,UJ,L0,b0,BJ,N0,YJ),IJ=new pG(w),k=new n$(b),q0=new CG(b,k),V=new lG(b,k,YJ,q0),g=new nG(b,V,k,q0,YJ),v=new cG(b,BJ,g0),o=new SG(b0),$0=new YN(w,IJ,UJ,BJ,q0,o),K0=new kN(w,b0),F0=new UN,R0=new ON(UJ),O0=new kG(w,IJ,L0,g,O,$),e=new VN(w,g,BJ),M0=new CN(b,YJ,BJ,L0),J0=new TG(b,UJ,YJ),a=new dG(b,UJ,YJ),YJ.programs=$0.programs,w.capabilities=BJ,w.extensions=UJ,w.properties=b0,w.renderLists=F0,w.shadowMap=e,w.state=L0,w.info=YJ}if(R!==P8)M=new iG(R,Q.width,Q.height,Y,K,W);let T0=new FY(w,b);this.xr=T0,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let L=UJ.get("WEBGL_lose_context");if(L)L.loseContext()},this.forceContextRestore=function(){let L=UJ.get("WEBGL_lose_context");if(L)L.restoreContext()},this.getPixelRatio=function(){return Y0},this.setPixelRatio=function(L){if(L===void 0)return;Y0=L,this.setSize(Q0,H0,!1)},this.getSize=function(L){return L.set(Q0,H0)},this.setSize=function(L,j,u=!0){if(T0.isPresenting){m0("WebGLRenderer: Can't change size while VR device is presenting.");return}if(Q0=L,H0=j,Q.width=Math.floor(L*Y0),Q.height=Math.floor(j*Y0),u===!0)Q.style.width=L+"px",Q.style.height=j+"px";if(M!==null)M.setSize(Q.width,Q.height);this.setViewport(0,0,L,j)},this.getDrawingBufferSize=function(L){return L.set(Q0*Y0,H0*Y0).floor()},this.setDrawingBufferSize=function(L,j,u){Q0=L,H0=j,Y0=u,Q.width=Math.floor(L*u),Q.height=Math.floor(j*u),this.setViewport(0,0,L,j)},this.setEffects=function(L){if(R===P8){d0("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let j=0;j<L.length;j++)if(L[j].isOutputPass===!0){m0("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}M.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Z0)},this.getViewport=function(L){return L.copy(B0)},this.setViewport=function(L,j,u,m){if(L.isVector4)B0.set(L.x,L.y,L.z,L.w);else B0.set(L,j,u,m);L0.viewport(Z0.copy(B0).multiplyScalar(J8()).round())},this.getScissor=function(L){return L.copy(D0)},this.setScissor=function(L,j,u,m){if(L.isVector4)D0.set(L.x,L.y,L.z,L.w);else D0.set(L,j,u,m);L0.scissor(U0.copy(D0).multiplyScalar(J8()).round())},this.getScissorTest=function(){return j0},this.setScissorTest=function(L){L0.setScissorTest(j0=L)},this.setOpaqueSort=function(L){i=L},this.setTransparentSort=function(L){G0=L},this.getClearColor=function(L){return L.copy(O0.getClearColor())},this.setClearColor=function(){O0.setClearColor(...arguments)},this.getClearAlpha=function(){return O0.getClearAlpha()},this.setClearAlpha=function(){O0.setClearAlpha(...arguments)},this.clear=function(L=!0,j=!0,u=!0){let m=0;if(L){let d=!1;if(p!==null){let V0=p.texture.format;d=B.has(V0)}if(d){let V0=p.texture.type,C0=F.has(V0),I0=O0.getClearColor(),P0=O0.getClearAlpha(),y0=I0.r,c0=I0.g,ZJ=I0.b;if(C0)q[0]=y0,q[1]=c0,q[2]=ZJ,q[3]=P0,b.clearBufferuiv(b.COLOR,0,q);else I[0]=y0,I[1]=c0,I[2]=ZJ,I[3]=P0,b.clearBufferiv(b.COLOR,0,I)}else m|=b.COLOR_BUFFER_BIT}if(j)m|=b.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0);if(u)m|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);if(m!==0)b.clear(m)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),C=L},this.dispose=function(){Q.removeEventListener("webglcontextlost",z0,!1),Q.removeEventListener("webglcontextrestored",S,!1),Q.removeEventListener("webglcontextcreationerror",s,!1),O0.dispose(),F0.dispose(),R0.dispose(),g0.dispose(),b0.dispose(),IJ.dispose(),g.dispose(),V.dispose(),q0.dispose(),M0.dispose(),$0.dispose(),T0.dispose(),T0.removeEventListener("sessionstart",CJ),T0.removeEventListener("sessionend",_8),j8.stop()};function z0(L){L.preventDefault(),s7("WebGLRenderer: Context Lost."),f=!0}function S(){s7("WebGLRenderer: Context Restored."),f=!1;let L=YJ.autoReset,j=e.enabled,u=e.autoUpdate,m=e.needsUpdate,d=e.type;v0(),YJ.autoReset=L,e.enabled=j,e.autoUpdate=u,e.needsUpdate=m,e.type=d}function s(L){d0("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function W0(L){let j=L.target;j.removeEventListener("dispose",W0),x0(j)}function x0(L){n0(L),b0.remove(L)}function n0(L){let j=b0.get(L).programs;if(j!==void 0){if(j.forEach(function(u){$0.releaseProgram(u)}),L.isShaderMaterial)$0.releaseShaderCache(L)}}this.renderBufferDirect=function(L,j,u,m,d,V0){if(j===null)j=hJ;let C0=d.isMesh&&d.matrixWorld.determinantAffine()<0,I0=e0(L,j,u,m,d);L0.setMaterial(m,C0);let P0=u.index,y0=1;if(m.wireframe===!0){if(P0=V.getWireframeAttribute(u),P0===void 0)return;y0=2}let c0=u.drawRange,ZJ=u.attributes.position,w0=c0.start*y0,KJ=(c0.start+c0.count)*y0;if(V0!==null)w0=Math.max(w0,V0.start*y0),KJ=Math.min(KJ,(V0.start+V0.count)*y0);if(P0!==null)w0=Math.max(w0,0),KJ=Math.min(KJ,P0.count);else if(ZJ!==void 0&&ZJ!==null)w0=Math.max(w0,0),KJ=Math.min(KJ,ZJ.count);let xJ=KJ-w0;if(xJ<0||xJ===1/0)return;q0.setup(d,m,I0,u,P0);let VJ,MJ=J0;if(P0!==null)VJ=k.get(P0),MJ=a,MJ.setIndex(VJ);if(d.isMesh)if(m.wireframe===!0)L0.setLineWidth(m.wireframeLinewidth*J8()),MJ.setMode(b.LINES);else MJ.setMode(b.TRIANGLES);else if(d.isLine){let W8=m.linewidth;if(W8===void 0)W8=1;if(L0.setLineWidth(W8*J8()),d.isLineSegments)MJ.setMode(b.LINES);else if(d.isLineLoop)MJ.setMode(b.LINE_LOOP);else MJ.setMode(b.LINE_STRIP)}else if(d.isPoints)MJ.setMode(b.POINTS);else if(d.isSprite)MJ.setMode(b.TRIANGLES);if(d.isBatchedMesh)if(!UJ.get("WEBGL_multi_draw")){let{_multiDrawStarts:W8,_multiDrawCounts:S0,_multiDrawCount:E8}=d,EJ=P0?k.get(P0).bytesPerElement:1,x9=b0.get(m).currentProgram.getUniforms();for(let H8=0;H8<E8;H8++)x9.setValue(b,"_gl_DrawID",H8),MJ.render(W8[H8]/EJ,S0[H8])}else MJ.renderMultiDraw(d._multiDrawStarts,d._multiDrawCounts,d._multiDrawCount);else if(d.isInstancedMesh)MJ.renderInstances(w0,xJ,d.count);else if(u.isInstancedBufferGeometry){let W8=u._maxInstanceCount!==void 0?u._maxInstanceCount:1/0,S0=Math.min(u.instanceCount,W8);MJ.renderInstances(w0,xJ,S0)}else MJ.render(w0,xJ)};function zJ(L,j,u,m){if(C!==null&&L.isNodeMaterial)C.setObject(m,L);if(XJ===!0)o.setState(L,u,!1);if(L.transparent===!0&&L.side===G8&&L.forceSinglePass===!1)L.side=U8,L.needsUpdate=!0,h0(L,j,m),L.side=A7,L.needsUpdate=!0,h0(L,j,m),L.side=G8;else h0(L,j,m)}this.compile=function(L,j,u=null){if(u===null)u=L;if(C!==null)C.renderStart(L,j,u);if(P=R0.get(u),P.init(j),D.push(P),u.traverseVisible(function(d){if(d.isLight&&d.layers.test(j.layers)){if(P.pushLight(d),d.castShadow)P.pushShadow(d)}}),L!==u)L.traverseVisible(function(d){if(d.isLight&&d.layers.test(j.layers)){if(P.pushLight(d),d.castShadow)P.pushShadow(d)}});if(P.setupLights(),C!==null)C.updateLights(P.state.lightsArray);if(HJ=this.localClippingEnabled,XJ=o.init(this.clippingPlanes,HJ),XJ===!0)o.setGlobalState(this.clippingPlanes,j);if(C!==null)e.render(P.state.shadowsArray,u,j);let m=new Set;if(L.traverse(function(d){if(!(d.isMesh||d.isPoints||d.isLine||d.isSprite))return;let V0=d.material;if(V0)if(Array.isArray(V0))for(let C0=0;C0<V0.length;C0++){let I0=V0[C0];zJ(I0,u,j,d),m.add(I0)}else zJ(V0,u,j,d),m.add(V0)}),P=D.pop(),C!==null)C.renderEnd();return m},this.compileAsync=function(L,j,u=null){let m=this.compile(L,j,u);return new Promise((d)=>{function V0(){if(m.forEach(function(C0){let P0=b0.get(C0).currentProgram;if(P0===void 0||P0.isReady())m.delete(C0)}),m.size===0){d(L);return}setTimeout(V0,10)}if(UJ.get("KHR_parallel_shader_compile")!==null)V0();else setTimeout(V0,10)})};let cJ=null;function AJ(L){if(cJ)cJ(L)}function CJ(){j8.stop()}function _8(){j8.start()}let j8=new tH;if(j8.setAnimationLoop(AJ),typeof self<"u")j8.setContext(self);this.setAnimationLoop=function(L){cJ=L,T0.setAnimationLoop(L),L===null?j8.stop():j8.start()},T0.addEventListener("sessionstart",CJ),T0.addEventListener("sessionend",_8),this.render=function(L,j){if(j!==void 0&&j.isCamera!==!0){d0("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(f===!0)return;if(C!==null)C.renderStart(L,j);let u=T0.enabled===!0&&T0.isPresenting===!0,m=M!==null&&(p===null||u)&&M.begin(w,p);if(L.matrixWorldAutoUpdate===!0)L.updateMatrixWorld();if(j.parent===null&&j.matrixWorldAutoUpdate===!0)j.updateMatrixWorld();if(T0.enabled===!0&&T0.isPresenting===!0&&(M===null||M.isCompositing()===!1)){if(T0.cameraAutoUpdate===!0)T0.updateCamera(j);j=T0.getCamera()}if(L.isScene===!0)L.onBeforeRender(w,L,j,p);if(P=R0.get(L,D.length),P.init(j),P.state.textureUnits=g0.getTextureUnits(),D.push(P),qJ.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera)s0.setFromArrayCamera(j);else p0.setFromProjectionMatrix(qJ,ZK,j.reversedDepth);if(HJ=this.localClippingEnabled,XJ=o.init(this.clippingPlanes,HJ),_=F0.get(L,A.length),_.init(),A.push(_),this.info.render.frame++,T0.enabled===!0&&T0.isPresenting===!0){let C0=w.xr.getDepthSensingMesh();if(C0!==null)U9(C0,j,-1/0,w.sortObjects)}if(U9(L,j,0,w.sortObjects),_.finish(),C!==null)C.updateLights(P.state.lightsArray);if(w.sortObjects===!0)_.sort(i,G0);if(vJ=T0.enabled===!1||T0.isPresenting===!1||T0.hasDepthSensing()===!1,vJ)O0.addToRenderList(_,L);if(this.info.autoReset===!0)this.info.reset();if(XJ===!0)o.beginShadows();let d=P.state.shadowsArray;if(e.render(d,L,j),XJ===!0)o.endShadows();if((m&&M.hasRenderPass())===!1){let{opaque:C0,transmissive:I0}=_;if(P.setupLights(),j.isArrayCamera){let P0=j.cameras;if(I0.length>0)for(let y0=0,c0=P0.length;y0<c0;y0++){let ZJ=P0[y0];z9(C0,I0,L,ZJ)}if(vJ)O0.render(L);for(let y0=0,c0=P0.length;y0<c0;y0++){let ZJ=P0[y0];_9(_,L,ZJ,ZJ.viewport)}}else{if(I0.length>0)z9(C0,I0,L,j);if(vJ)O0.render(L);_9(_,L,j)}}if(p!==null&&r===0)g0.updateMultisampleRenderTarget(p),g0.updateRenderTargetMipmap(p);if(m)M.end(w);if(L.isScene===!0)L.onAfterRender(w,L,j);if(q0.resetDefaultState(),X0=-1,n=null,D.pop(),D.length>0){if(P=D[D.length-1],g0.setTextureUnits(P.state.textureUnits),XJ===!0)o.setGlobalState(w.clippingPlanes,P.state.camera)}else P=null;if(A.pop(),A.length>0)_=A[A.length-1];else _=null;if(C!==null)C.renderEnd()};function U9(L,j,u,m){if(L.visible===!1)return;if(L.layers.test(j.layers)){if(L.isGroup)u=L.renderOrder;else if(L.isLOD){if(L.autoUpdate===!0)L.update(j)}else if(L.isLight){if(P.pushLight(L),L.castShadow)P.pushShadow(L)}else if(L.isSprite){let C0=j.isArrayCamera?s0:p0;if(!L.frustumCulled||L.intersectsFrustum(C0)){if(m)bJ.setFromMatrixPosition(L.matrixWorld).applyMatrix4(qJ);let I0=g.update(L),P0=L.material;if(P0.visible)_.push(L,I0,P0,u,bJ.z,null,j)}}else if(L.isMesh||L.isLine||L.isPoints){let C0=j.isArrayCamera?s0:p0;if(!L.frustumCulled||L.intersectsFrustum(C0)){let I0=g.update(L),P0=L.material;if(m){if(L.boundingSphere!==void 0){if(L.boundingSphere===null)L.computeBoundingSphere();bJ.copy(L.boundingSphere.center)}else{if(I0.boundingSphere===null)I0.computeBoundingSphere();bJ.copy(I0.boundingSphere.center)}bJ.applyMatrix4(L.matrixWorld).applyMatrix4(qJ)}if(Array.isArray(P0)){let y0=I0.groups;for(let c0=0,ZJ=y0.length;c0<ZJ;c0++){let w0=y0[c0],KJ=P0[w0.materialIndex];if(KJ&&KJ.visible)_.push(L,I0,KJ,u,bJ.z,w0,j)}}else if(P0.visible)_.push(L,I0,P0,u,bJ.z,null,j)}}}let V0=L.children;for(let C0=0,I0=V0.length;C0<I0;C0++)U9(V0[C0],j,u,m)}function _9(L,j,u,m){let{opaque:d,transmissive:V0,transparent:C0}=L;if(P.setupLightsView(u),XJ===!0)o.setGlobalState(w.clippingPlanes,u);if(m)L0.viewport(Z0.copy(m));if(d.length>0)G9(d,j,u);if(V0.length>0)G9(V0,j,u);if(C0.length>0)G9(C0,j,u);L0.buffers.depth.setTest(!0),L0.buffers.depth.setMask(!0),L0.buffers.color.setMask(!0),L0.setPolygonOffset(!1)}function z9(L,j,u,m){if((u.isScene===!0?u.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[m.id]===void 0){let w0=UJ.has("EXT_color_buffer_half_float")||UJ.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[m.id]=new PJ(1,1,{generateMipmaps:!0,type:w0?I8:P8,minFilter:B8,samples:Math.max(4,BJ.samples),stencilBuffer:W,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:WJ.workingColorSpace})}let V0=P.state.transmissionRenderTarget[m.id],C0=m.viewport||Z0;V0.setSize(C0.z*w.transmissionResolutionScale,C0.w*w.transmissionResolutionScale);let I0=w.getRenderTarget(),P0=w.getActiveCubeFace(),y0=w.getActiveMipmapLevel();if(w.setRenderTarget(V0),w.getClearColor(x),t=w.getClearAlpha(),t<1)w.setClearColor(16777215,0.5);if(w.clear(),vJ)O0.render(u);let c0=w.toneMapping;w.toneMapping=Z9;let ZJ=m.viewport;if(m.viewport!==void 0)m.viewport=void 0;if(P.setupLightsView(m),XJ===!0)o.setGlobalState(w.clippingPlanes,m);if(G9(L,u,m),g0.updateMultisampleRenderTarget(V0),g0.updateRenderTargetMipmap(V0),UJ.has("WEBGL_multisampled_render_to_texture")===!1){let w0=!1;for(let KJ=0,xJ=j.length;KJ<xJ;KJ++){let VJ=j[KJ],{object:MJ,geometry:W8,material:S0,group:E8}=VJ;if(S0.side===G8&&MJ.layers.test(m.layers)){let EJ=S0.side;S0.side=U8,S0.needsUpdate=!0,E0(MJ,u,m,W8,S0,E8),S0.side=EJ,S0.needsUpdate=!0,w0=!0}}if(w0===!0)g0.updateMultisampleRenderTarget(V0),g0.updateRenderTargetMipmap(V0)}if(w.setRenderTarget(I0,P0,y0),w.setClearColor(x,t),ZJ!==void 0)m.viewport=ZJ;w.toneMapping=c0}function G9(L,j,u){let m=j.isScene===!0?j.overrideMaterial:null;for(let d=0,V0=L.length;d<V0;d++){let C0=L[d],{object:I0,geometry:P0,group:y0}=C0,c0=C0.material;if(c0.allowOverride===!0&&m!==null)c0=m;if(I0.layers.test(u.layers))E0(I0,j,u,P0,c0,y0)}}function E0(L,j,u,m,d,V0){if(C!==null&&d.isNodeMaterial)C.setObject(L,d);if(L.onBeforeRender(w,j,u,m,d,V0),L.modelViewMatrix.multiplyMatrices(u.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),d.onBeforeRender(w,j,u,m,L,V0),d.transparent===!0&&d.side===G8&&d.forceSinglePass===!1)d.side=U8,d.needsUpdate=!0,w.renderBufferDirect(u,j,m,d,L,V0),d.side=A7,d.needsUpdate=!0,w.renderBufferDirect(u,j,m,d,L,V0),d.side=G8;else w.renderBufferDirect(u,j,m,d,L,V0);L.onAfterRender(w,j,u,m,d,V0)}function k0(L){let j=0;for(let u of L)if(u.texture!==null)j++;return j}function h0(L,j,u){if(j.isScene!==!0)j=hJ;let m=b0.get(L),d=P.state.lights,V0=P.state.shadowsArray,C0=d.state.version,I0=$0.getParameters(L,d.state,V0,j,u,P.state.lightProbeGridArray),P0=$0.getProgramCacheKey(I0),y0=m.programs;m.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?j.environment:null,m.fog=j.fog;let c0=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;if(m.envMap=IJ.get(L.envMap||m.environment,c0),m.envMapRotation=m.environment!==null&&L.envMap===null?j.environmentRotation:L.envMapRotation,y0===void 0)L.addEventListener("dispose",W0),y0=new Map,m.programs=y0,m.programVariants=new Map;let ZJ=y0.get(P0);if(ZJ!==void 0){if(m.currentProgram===ZJ&&m.lightsStateVersion===C0)return _J(L,I0),ZJ}else{if(I0.uniforms=$0.getUniforms(L),C!==null&&L.isNodeMaterial)C.build(L,u,I0);L.onBeforeCompile(I0,w),ZJ=$0.acquireProgram(I0,P0),y0.set(P0,ZJ),m.uniforms=I0.uniforms}let w0=m.uniforms;if(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)w0.clippingPlanes=o.uniform;if(_J(L,I0),m.needsLights=TJ(L),m.lightsStateVersion=C0,m.needsLights)w0.ambientLightColor.value=d.state.ambient,w0.lightProbe.value=d.state.probe,w0.sunLights.value=d.state.sun,w0.sunLightShadows.value=d.state.sunShadow,w0.directionalLights.value=d.state.directional,w0.directionalLightShadows.value=d.state.directionalShadow,w0.spotLights.value=d.state.spot,w0.spotLightShadows.value=d.state.spotShadow,w0.rectAreaLights.value=d.state.rectArea,w0.ltc_1.value=d.state.rectAreaLTC1,w0.ltc_2.value=d.state.rectAreaLTC2,w0.pointLights.value=d.state.point,w0.pointLightShadows.value=d.state.pointShadow,w0.hemisphereLights.value=d.state.hemi,w0.sunShadowMatrix.value=d.state.sunShadowMatrix,w0.sunShadowCascade.value=d.state.sunShadowCascade,w0.directionalShadowMatrix.value=d.state.directionalShadowMatrix,w0.spotLightMatrix.value=d.state.spotLightMatrix,w0.spotLightMap.value=d.state.spotLightMap,w0.pointShadowMatrix.value=d.state.pointShadowMatrix;return m.numLightProbeGrids=k0(P.state.lightProbeGridArray),m.currentProgram=ZJ,m.uniformsList=null,ZJ}function QJ(L,j,u,m,d){let V0=b0.get(L),C0=V0.currentProgram.id+","+m+","+d,I0=V0.programVariants.get(C0);if(I0===void 0)I0=h0(L,j,u),V0.programVariants.set(C0,I0);else V0.currentProgram=I0,V0.uniformsList=null,V0.outputColorSpace=m,V0.toneMapping=d;return I0}function a0(L){if(L.uniformsList===null){let j=L.currentProgram.getUniforms();L.uniformsList=X6.seqWithValue(j.seq,L.uniforms)}return L.uniformsList}function _J(L,j){let u=b0.get(L);u.outputColorSpace=j.outputColorSpace,u.batching=j.batching,u.batchingColor=j.batchingColor,u.instancing=j.instancing,u.instancingColor=j.instancingColor,u.instancingMorph=j.instancingMorph,u.skinning=j.skinning,u.morphTargets=j.morphTargets,u.morphNormals=j.morphNormals,u.morphColors=j.morphColors,u.morphTargetsCount=j.morphTargetsCount,u.numClippingPlanes=j.numClippingPlanes,u.numIntersection=j.numClipIntersection,u.vertexAlphas=j.vertexAlphas,u.vertexTangents=j.vertexTangents,u.toneMapping=j.toneMapping}function e0(L,j,u,m,d){if(j.isScene!==!0)j=hJ;g0.resetTextureUnits();let V0=j.fog,C0=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?j.environment:null,I0=p===null?w.outputColorSpace:p.isXRRenderTarget===!0?p.texture.colorSpace:WJ.workingColorSpace,P0=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,y0=IJ.get(m.envMap||C0,P0),c0=m.vertexColors===!0&&!!u.attributes.color&&u.attributes.color.itemSize===4,ZJ=!!u.attributes.tangent&&(!!m.normalMap||m.anisotropy>0),w0=!!u.morphAttributes.position,KJ=!!u.morphAttributes.normal,xJ=!!u.morphAttributes.color,VJ=Z9;if(m.toneMapped){if(p===null||p.isXRRenderTarget===!0)VJ=w.toneMapping}let MJ=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,W8=MJ!==void 0?MJ.length:0,S0=b0.get(m),E8=P.state.lights;if(XJ===!0){if(HJ===!0||L!==n){let wJ=L===n&&m.id===X0;o.setState(m,L,wJ)}}let EJ=!1,x9=!1;if(m.version===S0.__version){if(S0.needsLights&&S0.lightsStateVersion!==E8.state.version)EJ=!0;else if(d.isBatchedMesh&&S0.batching===!1)EJ=!0;else if(!d.isBatchedMesh&&S0.batching===!0)EJ=!0;else if(d.isBatchedMesh&&S0.batchingColor===!0&&d._colorsTexture===null)EJ=!0;else if(d.isBatchedMesh&&S0.batchingColor===!1&&d._colorsTexture!==null)EJ=!0;else if(d.isInstancedMesh&&S0.instancing===!1)EJ=!0;else if(!d.isInstancedMesh&&S0.instancing===!0)EJ=!0;else if(d.isSkinnedMesh&&S0.skinning===!1)EJ=!0;else if(!d.isSkinnedMesh&&S0.skinning===!0)EJ=!0;else if(d.isInstancedMesh&&S0.instancingColor===!0&&d.instanceColor===null)EJ=!0;else if(d.isInstancedMesh&&S0.instancingColor===!1&&d.instanceColor!==null)EJ=!0;else if(d.isInstancedMesh&&S0.instancingMorph===!0&&d.morphTexture===null)EJ=!0;else if(d.isInstancedMesh&&S0.instancingMorph===!1&&d.morphTexture!==null)EJ=!0;else if(S0.envMap!==y0)EJ=!0;else if(m.fog===!0&&S0.fog!==V0)EJ=!0;else if(S0.numClippingPlanes!==void 0&&(S0.numClippingPlanes!==o.numPlanes||S0.numIntersection!==o.numIntersection))EJ=!0;else if(S0.vertexAlphas!==c0)EJ=!0;else if(S0.vertexTangents!==ZJ)EJ=!0;else if(S0.morphTargets!==w0)EJ=!0;else if(S0.morphNormals!==KJ)EJ=!0;else if(S0.morphColors!==xJ)EJ=!0;else if(S0.morphTargetsCount!==W8)EJ=!0;else if(S0.numLightProbeGrids!==k0(P.state.lightProbeGridArray))EJ=!0;else if(S0.outputColorSpace!==I0||S0.toneMapping!==VJ)x9=!0}else EJ=!0,S0.__version=m.version;let H8=S0.currentProgram;if(EJ===!0||x9===!0){if(H8=x9===!0?QJ(m,j,d,I0,VJ):h0(m,j,d),C&&m.isNodeMaterial)C.onUpdateProgram(m,H8,S0)}let D6=!1,A9=!1,g9=!1,GJ=H8.getUniforms(),Q8=S0.uniforms;if(L0.useProgram(H8.program))D6=!0,A9=!0,g9=!0;if(m.id!==X0)X0=m.id,A9=!0;if(D6||n!==L){if(L0.buffers.depth.getReversed()&&L.reversedDepth!==!0)L._reversedDepth=!0,L.updateProjectionMatrix();GJ.setValue(b,"projectionMatrix",L.projectionMatrix),GJ.setValue(b,"viewMatrix",L.matrixWorldInverse);let rJ=GJ.map.cameraPosition;if(rJ!==void 0)rJ.setValue(b,NJ.setFromMatrixPosition(L.matrixWorld));if(BJ.logarithmicDepthBuffer)GJ.setValue(b,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2));if(m.isMeshPhongMaterial||m.isMeshToonMaterial||m.isMeshLambertMaterial||m.isMeshBasicMaterial||m.isMeshStandardMaterial||m.isShaderMaterial)GJ.setValue(b,"isOrthographic",L.isOrthographicCamera===!0);if(n!==L)n=L,A9=!0,g9=!0}if(S0.needsLights){if(E8.state.sunShadowMap.length>0)GJ.setValue(b,"sunShadowMap",E8.state.sunShadowMap,g0);if(E8.state.directionalShadowMap.length>0)GJ.setValue(b,"directionalShadowMap",E8.state.directionalShadowMap,g0);if(E8.state.spotShadowMap.length>0)GJ.setValue(b,"spotShadowMap",E8.state.spotShadowMap,g0);if(E8.state.pointShadowMap.length>0)GJ.setValue(b,"pointShadowMap",E8.state.pointShadowMap,g0)}if(d.isSkinnedMesh){GJ.setOptional(b,d,"bindMatrix"),GJ.setOptional(b,d,"bindMatrixInverse");let wJ=d.skeleton;if(wJ){if(wJ.boneTexture===null)wJ.computeBoneTexture();GJ.setValue(b,"boneTexture",wJ.boneTexture,g0)}}if(d.isBatchedMesh){if(GJ.setOptional(b,d,"batchingTexture"),GJ.setValue(b,"batchingTexture",d._matricesTexture,g0),GJ.setOptional(b,d,"batchingIdTexture"),GJ.setValue(b,"batchingIdTexture",d._indirectTexture,g0),GJ.setOptional(b,d,"batchingColorTexture"),d._colorsTexture!==null)GJ.setValue(b,"batchingColorTexture",d._colorsTexture,g0)}let d8=u.morphAttributes;if(d8.position!==void 0||d8.normal!==void 0||d8.color!==void 0)v.update(d,u,H8);if(A9||S0.receiveShadow!==d.receiveShadow)S0.receiveShadow=d.receiveShadow,GJ.setValue(b,"receiveShadow",d.receiveShadow);if((m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial)&&m.envMap===null&&j.environment!==null)Q8.envMapIntensity.value=j.environmentIntensity;if(Q8.dfgLUT!==void 0)Q8.dfgLUT.value=wN();if(A9){if(GJ.setValue(b,"toneMappingExposure",w.toneMappingExposure),S0.needsLights)nJ(Q8,g9);if(V0&&m.fog===!0)K0.refreshFogUniforms(Q8,V0);if(K0.refreshMaterialUniforms(Q8,m,Y0,H0,P.state.transmissionRenderTarget[L.id]),S0.needsLights&&S0.numLightProbeGrids>0){let wJ=z,rJ=0;for(let N9 of P.state.lightProbeGridArray){if(N9.texture===null)continue;wJ.textures[rJ]=N9.texture,wJ.min[rJ]=N9.boundingBox.min,wJ.max[rJ]=N9.boundingBox.max,wJ.resolution[rJ]=N9.resolution,rJ++}for(let N9 in wJ)wJ[N9].length=rJ;Q8.probesSH.value=wJ.textures,Q8.probesMin.value=wJ.min,Q8.probesMax.value=wJ.max,Q8.probesResolution.value=wJ.resolution}X6.upload(b,a0(S0),Q8,g0)}if(m.isShaderMaterial&&m.uniformsNeedUpdate===!0)X6.upload(b,a0(S0),Q8,g0),m.uniformsNeedUpdate=!1;if(m.isSpriteMaterial)GJ.setValue(b,"center",d.center);if(GJ.setValue(b,"modelViewMatrix",d.modelViewMatrix),GJ.setValue(b,"normalMatrix",d.normalMatrix),GJ.setValue(b,"modelMatrix",d.matrixWorld),m.uniformsGroups!==void 0){let wJ=m.uniformsGroups;for(let rJ=0,N9=wJ.length;rJ<N9;rJ++){let rK=wJ[rJ];M0.update(rK,H8),M0.bind(rK,H8)}}return H8}function nJ(L,j){L.ambientLightColor.needsUpdate=j,L.lightProbe.needsUpdate=j,L.sunLights.needsUpdate=j,L.sunLightShadows.needsUpdate=j,L.directionalLights.needsUpdate=j,L.directionalLightShadows.needsUpdate=j,L.pointLights.needsUpdate=j,L.pointLightShadows.needsUpdate=j,L.spotLights.needsUpdate=j,L.spotLightShadows.needsUpdate=j,L.rectAreaLights.needsUpdate=j,L.hemisphereLights.needsUpdate=j}function TJ(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return c},this.getActiveMipmapLevel=function(){return r},this.getRenderTarget=function(){return p},this.setRenderTargetTextures=function(L,j,u){let m=b0.get(L);if(m.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,m.__autoAllocateDepthBuffer===!1)m.__useRenderToTexture=!1;b0.get(L.texture).__webglTexture=j,b0.get(L.depthTexture).__webglTexture=m.__autoAllocateDepthBuffer?void 0:u,m.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,j){let u=b0.get(L);u.__webglFramebuffer=j,u.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(L,j=0,u=0){p=L,c=j,r=u;let m=null,d=!1,V0=!1;if(L){let I0=b0.get(L);if(I0.__useDefaultFramebuffer!==void 0){L0.bindFramebuffer(b.FRAMEBUFFER,I0.__webglFramebuffer),Z0.copy(L.viewport),U0.copy(L.scissor),_0=L.scissorTest,L0.viewport(Z0),L0.scissor(U0),L0.setScissorTest(_0),X0=-1;return}else if(I0.__webglFramebuffer===void 0)g0.setupRenderTarget(L);else if(I0.__hasExternalTextures)g0.rebindTextures(L,b0.get(L.texture).__webglTexture,b0.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let c0=L.depthTexture;if(I0.__boundDepthTexture!==c0){if(c0!==null&&b0.has(c0)&&(L.width!==c0.image.width||L.height!==c0.image.height))throw Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");g0.setupDepthRenderbuffer(L)}}let P0=L.texture;if(P0.isData3DTexture||P0.isDataArrayTexture||P0.isCompressedArrayTexture)V0=!0;let y0=b0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget){if(Array.isArray(y0[j]))m=y0[j][u];else m=y0[j];d=!0}else if(L.samples>0&&g0.useMultisampledRTT(L)===!1)m=b0.get(L).__webglMultisampledFramebuffer;else if(Array.isArray(y0))m=y0[u];else m=y0;Z0.copy(L.viewport),U0.copy(L.scissor),_0=L.scissorTest}else Z0.copy(B0).multiplyScalar(Y0).floor(),U0.copy(D0).multiplyScalar(Y0).floor(),_0=j0;if(u!==0)m=y;if(L0.bindFramebuffer(b.FRAMEBUFFER,m))L0.drawBuffers(L,m);if(L0.viewport(Z0),L0.scissor(U0),L0.setScissorTest(_0),d){let I0=b0.get(L.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+j,I0.__webglTexture,u)}else if(V0){let I0=j;for(let P0=0;P0<L.textures.length;P0++){let y0=b0.get(L.textures[P0]);b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0+P0,y0.__webglTexture,u,I0)}}else if(L!==null&&u!==0){let I0=b0.get(L.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,I0.__webglTexture,u)}X0=-1};function DJ(L){let j=b0.get(L);if(j.__readFormat!==L.format||j.__readType!==L.type)j.__readFormat=L.format,j.__readType=L.type,j.__formatReadable=BJ.textureFormatReadable(L.format),j.__typeReadable=BJ.textureTypeReadable(L.type);return j}if(this.readRenderTargetPixels=function(L,j,u,m,d,V0,C0,I0=0){if(!(L&&L.isWebGLRenderTarget)){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let P0=b0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&C0!==void 0){if(P0=P0[C0],Array.isArray(P0))P0=P0[0]}if(P0){L0.bindFramebuffer(b.FRAMEBUFFER,P0);try{let y0=L.textures[I0],c0=y0.format,ZJ=y0.type;if(L.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+I0);let w0=DJ(y0);if(w0.__formatReadable===!1){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(w0.__typeReadable===!1){d0("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(j>=0&&j<=L.width-m&&(u>=0&&u<=L.height-d))b.readPixels(j,u,m,d,N0.convert(c0),N0.convert(ZJ),V0)}finally{let y0=p!==null?b0.get(p).__webglFramebuffer:null;L0.bindFramebuffer(b.FRAMEBUFFER,y0)}}},this.readRenderTargetPixelsAsync=async function(L,j,u,m,d,V0,C0,I0=0){if(!(L&&L.isWebGLRenderTarget))throw Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let P0=b0.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&C0!==void 0){if(P0=P0[C0],Array.isArray(P0))P0=P0[0]}if(P0)if(j>=0&&j<=L.width-m&&(u>=0&&u<=L.height-d)){L0.bindFramebuffer(b.FRAMEBUFFER,P0);let y0=L.textures[I0],c0=y0.format,ZJ=y0.type;if(L.textures.length>1)b.readBuffer(b.COLOR_ATTACHMENT0+I0);let w0=DJ(y0);if(w0.__formatReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(w0.__typeReadable===!1)throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let KJ=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,KJ),b.bufferData(b.PIXEL_PACK_BUFFER,V0.byteLength,b.STREAM_READ),b.readPixels(j,u,m,d,N0.convert(c0),N0.convert(ZJ),0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null);let xJ=p!==null?b0.get(p).__webglFramebuffer:null;L0.bindFramebuffer(b.FRAMEBUFFER,xJ);let VJ=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await IH(b,VJ,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,KJ),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,V0),b.bindBuffer(b.PIXEL_PACK_BUFFER,null),b.deleteBuffer(KJ),b.deleteSync(VJ),V0}else throw Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,j=null,u=0){let m=Math.pow(2,-u),d=Math.floor(L.image.width*m),V0=Math.floor(L.image.height*m),C0=j!==null?j.x:0,I0=j!==null?j.y:0;g0.setTexture2D(L,0),b.copyTexSubImage2D(b.TEXTURE_2D,u,0,0,C0,I0,d,V0),L0.unbindTexture()},this.copyTextureToTexture=function(L,j,u=null,m=null,d=0,V0=0){let C0,I0,P0,y0,c0,ZJ,w0,KJ,xJ,VJ=L.isCompressedTexture?L.mipmaps[V0]:L.image;if(u!==null)C0=u.max.x-u.min.x,I0=u.max.y-u.min.y,P0=u.isBox3?u.max.z-u.min.z:1,y0=u.min.x,c0=u.min.y,ZJ=u.isBox3?u.min.z:0;else{let GJ=Math.pow(2,-d);if(C0=Math.floor(VJ.width*GJ),I0=Math.floor(VJ.height*GJ),L.isDataArrayTexture)P0=VJ.depth;else if(L.isData3DTexture)P0=Math.floor(VJ.depth*GJ);else P0=1;y0=0,c0=0,ZJ=0}if(m!==null)w0=m.x,KJ=m.y,xJ=m.z;else w0=0,KJ=0,xJ=0;let MJ=N0.convert(j.format),W8=N0.convert(j.type),S0;if(j.isData3DTexture)g0.setTexture3D(j,0),S0=b.TEXTURE_3D;else if(j.isDataArrayTexture||j.isCompressedArrayTexture)g0.setTexture2DArray(j,0),S0=b.TEXTURE_2D_ARRAY;else g0.setTexture2D(j,0),S0=b.TEXTURE_2D;L0.activeTexture(b.TEXTURE0),L0.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,j.flipY),L0.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),L0.pixelStorei(b.UNPACK_ALIGNMENT,j.unpackAlignment);let E8=L0.getParameter(b.UNPACK_ROW_LENGTH),EJ=L0.getParameter(b.UNPACK_IMAGE_HEIGHT),x9=L0.getParameter(b.UNPACK_SKIP_PIXELS),H8=L0.getParameter(b.UNPACK_SKIP_ROWS),D6=L0.getParameter(b.UNPACK_SKIP_IMAGES);L0.pixelStorei(b.UNPACK_ROW_LENGTH,VJ.width),L0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,VJ.height),L0.pixelStorei(b.UNPACK_SKIP_PIXELS,y0),L0.pixelStorei(b.UNPACK_SKIP_ROWS,c0),L0.pixelStorei(b.UNPACK_SKIP_IMAGES,ZJ);let A9=L.isDataArrayTexture||L.isData3DTexture,g9=j.isDataArrayTexture||j.isData3DTexture;if(L.isDepthTexture){let GJ=b0.get(L),Q8=b0.get(j),d8=b0.get(GJ.__renderTarget),wJ=b0.get(Q8.__renderTarget);L0.bindFramebuffer(b.READ_FRAMEBUFFER,d8.__webglFramebuffer),L0.bindFramebuffer(b.DRAW_FRAMEBUFFER,wJ.__webglFramebuffer);for(let rJ=0;rJ<P0;rJ++){if(A9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b0.get(L).__webglTexture,d,ZJ+rJ),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b0.get(j).__webglTexture,V0,xJ+rJ);b.blitFramebuffer(y0,c0,y0+C0,c0+I0,w0,KJ,w0+C0,KJ+I0,b.DEPTH_BUFFER_BIT,b.NEAREST)}L0.bindFramebuffer(b.READ_FRAMEBUFFER,null),L0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(d!==0||L.isRenderTargetTexture||b0.has(L)){let GJ=b0.get(L),Q8=b0.get(j);L0.bindFramebuffer(b.READ_FRAMEBUFFER,l),L0.bindFramebuffer(b.DRAW_FRAMEBUFFER,T);for(let d8=0;d8<P0;d8++){if(A9)b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,GJ.__webglTexture,d,ZJ+d8);else b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,GJ.__webglTexture,d);if(g9)b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Q8.__webglTexture,V0,xJ+d8);else b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Q8.__webglTexture,V0);if(d!==0)b.blitFramebuffer(y0,c0,y0+C0,c0+I0,w0,KJ,w0+C0,KJ+I0,b.COLOR_BUFFER_BIT,b.NEAREST);else if(g9)b.copyTexSubImage3D(S0,V0,w0,KJ,xJ+d8,y0,c0,C0,I0);else b.copyTexSubImage2D(S0,V0,w0,KJ,y0,c0,C0,I0)}L0.bindFramebuffer(b.READ_FRAMEBUFFER,null),L0.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(g9)if(L.isDataTexture||L.isData3DTexture)b.texSubImage3D(S0,V0,w0,KJ,xJ,C0,I0,P0,MJ,W8,VJ.data);else if(j.isCompressedArrayTexture)b.compressedTexSubImage3D(S0,V0,w0,KJ,xJ,C0,I0,P0,MJ,VJ.data);else b.texSubImage3D(S0,V0,w0,KJ,xJ,C0,I0,P0,MJ,W8,VJ);else if(L.isDataTexture)b.texSubImage2D(b.TEXTURE_2D,V0,w0,KJ,C0,I0,MJ,W8,VJ.data);else if(L.isCompressedTexture)b.compressedTexSubImage2D(b.TEXTURE_2D,V0,w0,KJ,VJ.width,VJ.height,MJ,VJ.data);else b.texSubImage2D(b.TEXTURE_2D,V0,w0,KJ,C0,I0,MJ,W8,VJ);if(L0.pixelStorei(b.UNPACK_ROW_LENGTH,E8),L0.pixelStorei(b.UNPACK_IMAGE_HEIGHT,EJ),L0.pixelStorei(b.UNPACK_SKIP_PIXELS,x9),L0.pixelStorei(b.UNPACK_SKIP_ROWS,H8),L0.pixelStorei(b.UNPACK_SKIP_IMAGES,D6),V0===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0)b.generateMipmap(S0);L0.unbindTexture()},this.initRenderTarget=function(L){if(b0.get(L).__webglFramebuffer===void 0)g0.setupRenderTarget(L)},this.initTexture=function(L){if(L.isCubeTexture)g0.setTextureCube(L,0);else if(L.isData3DTexture)g0.setTexture3D(L,0);else if(L.isDataArrayTexture||L.isCompressedArrayTexture)g0.setTexture2DArray(L,0);else g0.setTexture2D(L,0);L0.unbindTexture()},this.resetState=function(){c=0,r=0,p=null,L0.reset(),q0.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ZK}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let Q=this.getContext();Q.drawingBufferColorSpace=WJ._getDrawingBufferColorSpace(J),Q.unpackColorSpace=WJ._getUnpackColorSpace()}}var M8=3.62,N6=2.52,Y9=5.46,DY=2.52,v7=[1.47,4.2].map((J)=>({z:J,width:1.14,bottom:0.69,top:2.06})),wK=Math.hypot(0.83,0.345,0.455),SK={dir:[0.83/wK,0.345/wK,0.455/wK],color:[1.38,1.2,0.96]},SJ={x:2.885,z:4.21,angle:-2.677};var T8={room:[0.14,0,0.02],origin:[2.856,0,0.452],yaw:-0.616,drums:{snare:[-0.183,0.704,0.312,0.151,0.293,-0.19],high:[-0.12,0.897,0.031,0.114,0.671,-0.24],mid:[0.146,0.852,0.035,0.112,0.598,-0.09],low:[0.291,0.664,0.331,0.123,0.332,-0.39]},cymbals:{hat:[-0.369,0.927,0.177,0.119,0.197,-0.095],crash:[-0.234,1.141,0.016,0.151,0.314,0.03],ride:[0.409,1.06,0.226,0.186,0.41,0.168]}},RY=0.3;function jK(J,Q){let Z=Math.min(1,J/(Q*0.3)),K=Math.max(0,(J/Q-0.965)/0.035);return 0.0165*(1-Z*Z*(3-2*Z))-0.0105*(J/Q)**1.6-0.0035*K*K}var w8=384,b9=128,y7=w8+2*b9,B9=[0.27,0.73].flatMap((J)=>[0.17,0.5,0.84].map((Q)=>[+(M8*J).toFixed(3),1.22,+(Y9*Q).toFixed(3)])),K8=[0.03,0.09,0.2,0.38,0.62];function vK(J,Q=1){let Z=new a9(J,w8*B9.length/Q,y7/Q,s6,n6);return Z.internalFormat="RGB9_E5",Z.minFilter=Z.magFilter=eJ,Z.generateMipmaps=!1,Z.needsUpdate=!0,Z}var SN=(J,Q)=>{let Z=new Uint32Array(Q);for(let K=0;K<Q;K++){let W=Math.max(0,J[K*4]),H=Math.max(0,J[K*4+1]),Y=Math.max(0,J[K*4+2]),$=Math.max(W,H,Y,0.000001),X=Math.max(-16,Math.floor(Math.log2($)))+16,U=2**(X-24);if(Math.round($/U)>511)X++,U*=2;Z[K]=(X<<27|Math.round(Y/U)<<18|Math.round(H/U)<<9|Math.round(W/U))>>>0}return Z};async function MY(J,Q,Z,K){let W=new PJ(w8*B9.length,y7,{type:k8,depthBuffer:!1}),H=new kJ(new r8(2,2),new fJ({depthTest:!1,uniforms:{src:{value:null},alpha:{value:0},origin:{value:new l0},tile:{value:1},size:{value:Z}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
 }`}));H.frustumCulled=!1;let Y=new K9(-1,1,1,-1,0,2),$=H.material.uniforms,X=W.width*y7,U=new S7(Z,{type:I8,generateMipmaps:!0,minFilter:B8}),N;K(null);for(let E=0;E<2;E++){for(let[O,R]of B9.entries()){console.info("Pass",E+1,"probe",O+1);let B=new Q7(0.05,32,U);B.position.set(...R),B.update(J,Q),$.src.value=U.texture;for(let[F,q]of K8.entries()){let I=F?b9:w8,z=O*w8+(F?(F-1)%2*b9:0),_=F?w8+Math.floor((F-1)/2)*b9:0;$.alpha.value=q,$.tile.value=I,$.origin.value.set(z,_),W.viewport.set(z,_,I,I),W.scissor.set(z,_,I,I),W.scissorTest=!0;let P=J.autoClear;J.autoClear=!1,J.setRenderTarget(W),J.render(H,Y),J.setRenderTarget(null),J.autoClear=P}}let G=new Float32Array(X*4);J.readRenderTargetPixels(W,0,0,W.width,y7,G),N=SN(G,X),K(vK(N))}return N}async function yK(J){let Q=await fetch(J);if(!Q.ok)throw Error("Could not load "+J+" ("+Q.status+")");return Q}function LY(){let J=navigator.connection,Q=performance.getEntriesByType("resource").filter((H)=>H.transferSize>0&&H.encodedBodySize>30000&&H.responseEnd>H.responseStart&&/\/(app\.js|poster[^/]*|doorway-[^/]*|entry\.dat)($|\?)/.test(H.name)),Z=Q.reduce((H,Y)=>H+Y.encodedBodySize,0),K=Q.reduce((H,Y)=>H+Y.responseEnd-Y.responseStart,0),W=K?Z*0.008/K:J?.downlink;return{mbps:W,saveData:!!J?.saveData,slow:!!J?.saveData||W<8||!K&&/2g|3g/.test(J?.effectiveType)}}async function fK(J,Q){let Z=J==="./entry.dat"&&window.starterRoom;window.starterRoom=null;let K=Z&&await Z.catch(()=>null)||await yK(J);if(!K.ok)throw Error("Could not load "+J+" ("+K.status+")");let W=Number(K.headers.get("content-length"));if(!W||!Q){let N=await K.arrayBuffer();return Q?.(1),N}let H=K.body.getReader(),Y=[],$=0;for(;;){let{done:N,value:E}=await H.read();if(N)break;Y.push(E),$+=E.byteLength,Q(Math.min(1,$/W))}let X=new Uint8Array($),U=0;for(let N of Y)X.set(N,U),U+=N.byteLength;return X.buffer}function VY(){let J=new URL("./decode-worker.js",import.meta.url);return J.search=new URL(import.meta.url).search,new Worker(J,{type:"module"})}var _Q=VY(),BY=!1;_Q.onerror=()=>{BY=!0};function bK(J,Q,Z){return new Promise((K,W)=>{let H=_Q&&!BY?_Q:VY();_Q=null,H.onmessage=({data:Y})=>{H.terminate(),Y.error?W(Error(Y.error)):K(Y.result)},H.onerror=(Y)=>{H.terminate(),W(Error(Y.message||"Could not decode the room"))},H.postMessage({kind:J,bytes:Q,options:Z},[Q])})}async function hK(J,Q,Z=!1){let K=J?2:1,W=await fK(Z?"./entry.dat":J?"./mobile/room.dat":"./room.dat",Q),{info:H,images:Y,atlas:$,models:X}=await bK("room",W,{phone:J,atlasWidth:w8*B9.length/K});return{images:Object.fromEntries(Object.entries(Y).map(([U,N])=>[U,new Blob([N],{type:"image/webp"})])),atlas:$&&vK($,K),models:X.map(({position:U,normal:N,uv:E,index:G,light:O,ranges:R,proxy:B,parts:F},q)=>{let I=H.models[q],z=new Z8;z.setAttribute("position",new mJ(U,3)),z.setAttribute("normal",new mJ(N,4,!0)),z.setAttribute("uv",J?new YQ(E,2):new mJ(E,2)),z.setIndex(new mJ(G,1));let _=new $Q(O,12);return["skyDirect","skyBounce","sunBounce"].forEach((P,A)=>z.setAttribute(P,new Q6(_,4,4*A,!0))),{g:z,m:{...I,color:new $J(...I.color)},ranges:R,proxy:B,parts:F}})}}var IY={imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"},jN;function _Y(){return jN??=(async()=>{try{let J=document.createElement("canvas");J.width=1,J.height=2;let Q=J.getContext("2d",{willReadFrequently:!0});Q.fillStyle="#fff",Q.fillRect(0,0,1,1);let Z=await new Promise((W)=>J.toBlob(W)),K=await createImageBitmap(Z,IY);return Q.clearRect(0,0,1,2),Q.drawImage(K,0,0),Q.getImageData(0,1,1,1).data[0]>128}catch{return!1}})()}_Y();async function E6(J,Q){if(await _Y()){let K=typeof J==="string"?await(await yK(J)).blob():J,W=new pJ(await createImageBitmap(K,IY));return W.flipY=!1,W.needsUpdate=!0,W.name=Q,W}let Z=typeof J==="string"?J:URL.createObjectURL(J);try{let K=await new OQ().loadAsync(Z);return K.name=Q,K}finally{if(Z!==J)URL.revokeObjectURL(Z)}}async function xK(J,Q,Z,K){let W=K?Object.keys(K):await(await yK("./textures.json")).json(),H={},Y=0,$=Math.min(Q?2:8,J.capabilities.getMaxAnisotropy());return await Promise.all(W.map(async(X)=>{let U=(Q?"./mobile/":"./t/")+X+".webp",N=H[X]=await E6(K?K[X]:U,U),E=X.startsWith("hills")||X==="ground";if(N.colorSpace=E?L9:j9,N.wrapS=N.wrapT=E?T7:C7,E)N.generateMipmaps=!1,N.minFilter=eJ;N.anisotropy=$,Z?.(++Y/W.length)})),H}async function zY(J,Q,Z){let K=await fK((Q?"./mobile/":"./")+J+".dat");return bK("sky",K,{models:Z.map(({g:W,m:H})=>({v:H.v,steps:H.steps,turns:H.turns,index:W.index.array}))})}async function AY(J,Q,Z){let K=(await bK("raw",await fK(J?"./entry-lamp.dat":Q?"./mobile/lamp.dat":"./lamp.dat"))).buffer;if(K.byteLength!==Z.reduce((H,{m:Y})=>H+4*Y.v,0))throw Error("Lamp version mismatch");let W=0;for(let{m:H,g:Y}of Z)Y.setAttribute("lampLight",new mJ(new Uint8Array(K,W,4*H.v),4,!0)),W+=4*H.v}function vN(J){return J.wrapS=J.wrapT=C7,J.magFilter=eJ,J.minFilter=B8,J.generateMipmaps=!0,J.needsUpdate=!0,J}function PY(J){let Q=J?512:1024,Z=Q/640,K=new Uint8Array(Q*Q*4),W=973,H=()=>(W=Math.imul(W,1664525)+1013904223>>>0)/4294967296,Y=Math.PI*2;for(let $=0;$<16;$++){let X=H()*Y,U=H()*Y,N=H()*Y,E=H()*124-62;for(let G=0;G<Q;G++){let O=Y*G/Q,R=128+E+34*Math.sin(3*O+X)+17*Math.sin(8*O+U)+8*Math.sin(19*O+N)+4*Math.sin(37*O+U),B=(G*Q+$*Q/16)*4;for(let F=B;F<B+Q/4;F+=4)K[F]=K[F+1]=128,K[F+3]=R}}for(let $=0;$<1550;$++){let X=H()*Q,U=H()*Q,N=(0.55+2.45*H()**4)*Z,E=N*(0.88+H()*0.4);for(let G=Math.floor(U-E);G<=U+E+1;G++)for(let O=Math.floor(X-N);O<=X+N+1;O++){let R=(O-X)/N,B=(G-U)/E,F=Math.min(1,0.5+(1-Math.sqrt(R*R+B*B))*N),q=4*((G&Q-1)*Q+(O&Q-1));if(F*255<=K[q+2])continue;K[q]=128+R*F*126,K[q+1]=128+B*F*126,K[q+2]=F*255}}return vN(new a9(K,Q,Q))}var kY=`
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
}`,CY=`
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
}`;var lJ=(J)=>J.toFixed(4),TY=`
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
}`,wY=`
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
const int PROBES=${B9.length};
const vec3 spot[PROBES]=vec3[PROBES](${B9.map((J)=>"vec3("+J.map(lJ)+")")});
vec2 octa(vec3 d){
 d/=abs(d.x)+abs(d.y)+abs(d.z);
 return d.z>=0.?d.xy:(1.-abs(d.yx))*vec2(d.x<0.?-1.:1.,d.y<0.?-1.:1.);
}
vec3 level(int probe,vec2 e,int l){
 float s=l==0?${lJ(w8)}:${lJ(b9)};
 vec2 at=vec2(float(probe)*${lJ(w8)},0.)+(l==0?vec2(0.):vec2(float((l-1)%2)*${lJ(b9)},${lJ(w8)}+float((l-1)/2)*${lJ(b9)}));
 return textureLod(reflections,(at+1.+(e*.5+.5)*(s-2.))/vec2(${lJ(w8*B9.length)},${lJ(y7)}),0.).rgb;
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
 float k=alpha<${lJ(K8[1])}?(alpha-${lJ(K8[0])})/${lJ(K8[1]-K8[0])}:alpha<${lJ(K8[2])}?1.+(alpha-${lJ(K8[1])})/${lJ(K8[2]-K8[1])}:alpha<${lJ(K8[3])}?2.+(alpha-${lJ(K8[2])})/${lJ(K8[3]-K8[2])}:3.+(alpha-${lJ(K8[3])})/${lJ(K8[4]-K8[3])};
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
`,SY=`
varying vec3 ray;
void main(){
 ray=position;
 vec4 v=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);
 gl_Position=v.xyww;
}`,jY=`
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
}`,vY=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,yY=`
void main(){gl_FragColor=vec4(1.);}`,gK=`
varying vec2 uv0;
void main(){uv0=uv;gl_Position=vec4(position.xy,0.,1.);}`,fY=`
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
}`,bY=`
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
}`,hY=`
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
}`,xY=`
void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z-=.00022*gl_Position.w;}`,gY=`
uniform vec2 stage;
uniform float wipe;
void main(){
 if((gl_FragCoord.x<wipe?stage.x:stage.y)!=4.)discard;
 gl_FragColor=vec4(.115,.092,.052,.24);
}`;function pY(J,Q,Z,K,W,H){let Y=Math.min(H?1024:4096,J.capabilities.maxTextureSize),$=new K9,X=new h(M8/2,N6/2,Y9/2);$.position.copy(X).addScaledVector(W,14),$.lookAt(X),$.updateMatrixWorld();let U=new R8(new h(-0.2,-0.2,-0.2),new h(M8+0.35,N6+0.2,Y9+0.2)).applyMatrix4($.matrixWorldInverse),{min:N,max:E}=U;Object.assign($,{left:N.x,right:E.x,bottom:N.y,top:E.y,near:-E.z-0.1,far:-N.z+0.1}),$.updateProjectionMatrix();let G=new t0().makeTranslation(0.5,0.5,0.5).multiply(new t0().makeScale(0.5,0.5,0.5)).multiply($.projectionMatrix).multiply($.matrixWorldInverse),O=new RJ(1/Y,Math.max(E.x-N.x,E.y-N.y),$.far-$.near,0.006),R=(y,l)=>new PJ(y,l,{depthTexture:new x8(y,l,H?h8:k8),minFilter:s8,magFilter:s8,format:i6}),B=R(Y,Y),F=new fJ({vertexShader:vY,fragmentShader:yY,side:G8,colorWrite:!1}),q=new v9;q.overrideMaterial=F;let I=new R8,z=new h;for(let y of K){if(y.parent!==Q)continue;let l=new kJ(y.geometry,F);l.matrix=y.matrix,l.matrixAutoUpdate=!1,q.add(l);let T=y.geometry.attributes.position;for(let c=0;c<T.count;c++){z.fromBufferAttribute(T,c);let r=Math.hypot(z.x-SJ.x,z.z-SJ.z);I.expandByPoint(z.set(SJ.x-r,z.y,SJ.z-r)),I.expandByPoint(z.set(SJ.x+r,z.y,SJ.z+r))}}let _=[Z,...Q.children.filter((y)=>y.name==="Eyeglass lens"||K.includes(y))];I.applyMatrix4(G);let P=(y)=>Math.min(Y,Math.max(0,Math.round(y*Y))),A=new RQ(new l0(P(I.min.x),P(I.min.y)),new l0(P(I.max.x),P(I.max.y))),D=A.getSize(new l0),M=R(D.x,D.y),w;function f(y){_.forEach((l)=>l.visible=!1),Q.overrideMaterial=F,J.setRenderTarget(B),J.render(Q,$),J.setRenderTarget(null),Q.overrideMaterial=null,_.forEach((l)=>l.visible=!0),J.initRenderTarget(M),J.copyTextureToTexture(B.depthTexture,M.depthTexture,A),w=void 0,C(y)}function C(y){if(w===y)return;if(w!==void 0)J.copyTextureToTexture(M.depthTexture,B.depthTexture,null,A.min);w=y,q.updateMatrixWorld(!0);let l=J.autoClear;J.autoClear=!1,J.setRenderTarget(B),J.render(q,$),J.setRenderTarget(null),J.autoClear=l}return f(0),{dispose(){B.dispose(),M.dispose(),F.dispose()},map:B.depthTexture,matrix:G,info:O,update:C,restore:f}}function Z7(J){let{position:Q,uv:Z}=J.attributes,K=[[0,1],[1,1],[1,0],[0,0]].map(([N,E])=>{for(let G=0;G<Q.count;G++)if(Z.getX(G)===N&&Z.getY(G)===E)return new h().fromBufferAttribute(Q,G);throw Error("Missing corner on display")}),W=K[1].clone().sub(K[0]),H=K[0].clone().sub(K[3]),Y=W.length(),$=H.length();W.normalize(),H.normalize();let X=W.clone().cross(H),U=K[2].clone().lerp(K[0],0.5);return{width:Y,height:$,right:W,up:H,normal:X,center:U,corners:K}}function mY(J,Q,Z){let{width:K,height:W,center:H,normal:Y,right:$,up:X,corners:U}=Z7(J.geometry),N=new X8,E=new PJ(Q?192:512,Q?108:288,{type:Z,generateMipmaps:!0,minFilter:B8,depthBuffer:!0}),G=new b8,O=new t0,R=new h,B=N.position,F=new h,q=new h,I=J.material.uniforms,z=-1,_=!1,P=0;function A(){I.reflected.value=null,I.mirror.value=0,z=-1}function D(M,w,f,C,y){if(z===C&&q.equals(f.position)&&(_||!y))return!1;R.subVectors(f.position,H);let l=R.dot(Y);if(l<0.035)return!1;if(f.updateMatrixWorld(),G.setFromProjectionMatrix(O.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse)),G.planes.some((p)=>U.every((X0)=>p.distanceToPoint(X0)<0)))return!1;let T=R.dot($),c=R.dot(X);B.copy(f.position).addScaledVector(Y,-2*l),N.up.copy(X),N.lookAt(F.copy(B).add(Y)),N.projectionMatrix.makePerspective(T-K/2,T+K/2,W/2-c,-W/2-c,l,l+10),N.projectionMatrixInverse.copy(N.projectionMatrix).invert();let r=M.getRenderTarget();J.visible=!1;try{M.setRenderTarget(E),M.render(w,N)}finally{J.visible=!0,M.setRenderTarget(r)}return q.copy(f.position),z=C,_=y,P++,I.reflected.value=E.texture,I.mirror.value=1,!0}return{dispose(){A(),E.dispose()},clear:A,capture:D,get captures(){return P}}}function yN(J){if(J.texture==="print")return 20;if(J.name.startsWith("Oak plank"))return 9;if(J.name==="Woven back")return 7;if(J.name==="Eyeglass lens")return 17;if(J.name.startsWith("Sedge "))return 12;if(["ticking","pillow","peony","percale","oxford","wool","towel","cotton"].includes(J.texture)&&J.rough>0.63)return 8;return{"Chair leather":1,ride:2,tom:3,head:4,Television:5,"Monitor glass":6,"Woven back":7,"Wire basket":10,"Warm putty":11,PET:13,"Opal diffuser":14,portfolio:15,"Black glass":16,"Sheer linen":19}[J.name]||0}var f0=(J)=>({value:J});function fN(J){return J.intersectsBox(this.geometry.boundingBox)}async function lY(J,{mobile:Q=!1,onProgress:Z,entry:K=!1}={}){let W=new TK({canvas:J,powerPreference:Q?"default":"high-performance",antialias:!1,preserveDrawingBuffer:!1}),H=new X8(68,1,0.021,32),Y=new v9,$=new v9,X=[],U=[],N=W.extensions.has("EXT_color_buffer_float")||W.extensions.has("EXT_color_buffer_half_float"),E={type:N?I8:P8,format:i8,depthBuffer:!1},G=0,O=0,R=()=>Z?.(Math.round(42*G+38*O));async function B(E0){return Promise.all([hK(Q,E0?(k0)=>{G=k0,R()}:void 0),xK(W,Q,E0?(k0)=>{O=k0,R()}:void 0)])}async function F(){let E0=await hK(!0,(k0)=>Z?.(Math.round(72*k0)),!0);return[E0,await xK(W,!0,null,E0.images)]}let[{models:q,atlas:I},z]=K?await F():await B(!0);Z?.(85);let _=f0(new l0),P=f0(0),A=[],D=1,M=f0(new h(1,1,1)),w=f0(0),f=f0(K?0:1),C=f0(I),y=f0(0),l=f0(new h(...SK.dir)),T=f0(new h(...SK.color)),c=f0(null),r=f0(new t0),p=f0(new RJ),X0=f0(0.36),n=f0(new h(M8,N6,Y9)),Z0=f0(v7.map((E0)=>new RJ(E0.z,E0.width/2,(E0.top+E0.bottom)/2,(E0.top-E0.bottom)/2))),U0=Q?{MOBILE:1}:{},_0={next:f0(null),turn:f0(0),at:f0(new h),facing:f0(new h),glow:f0(new h),spread:f0(1)},x={},t=f0(1),Q0=f0(0),H0=f0(0),Y0=f0(0),i=0,G0=0;W.setOpaqueSort((E0,k0)=>E0.renderOrder-k0.renderOrder||E0.z-k0.z||E0.material.id-k0.material.id);function B0(E0,k0,h0,{first:QJ,count:a0,lo:_J,hi:e0},nJ,TJ,DJ){let L=new Z8;L.attributes=k0.attributes,L.setIndex(h0),L.setDrawRange(QJ,a0),L.boundingBox=new R8(new h(..._J),new h(...e0)),L.boundingSphere=L.boundingBox.getBoundingSphere(new y9);let j=new kJ(L,nJ);if(j.matrixAutoUpdate=!1,j.name=TJ.name,j.renderOrder=DJ,TJ.moving)U.push(j);else j.intersectsFrustum=fN;return E0.add(j),j}let D0=f0(0),j0;function p0(){let E0=q;return j0??=AY(K,Q,E0).then(()=>{if(E0!==q)return;D0.value=1,i++}).catch((k0)=>{if(E0===q)j0=null;throw k0})}let s0=[];function XJ(){for(let[E0,{g:k0,m:h0,ranges:QJ,proxy:a0,parts:_J}]of q.entries()){let e0=yN(h0),nJ=e0===7||e0===10||e0===17,TJ=s0[E0]??=new fJ({defines:U0,vertexShader:TY,fragmentShader:wY,side:G8,transparent:nJ,depthWrite:!nJ,uniforms:{next:_0.next,turn:_0.turn,tvAt:_0.at,tvFacing:_0.facing,tvGlow:_0.glow,tvSpread:_0.spread,lampReady:D0,night:Q0,weather:H0,stormLight:Y0,finishType:f0(e0),reflected:f0(null),mirror:f0(0),power:t,lighting:M,stage:_,wipe:P,probe:f,reflections:C,sunDir:l,sunColor:T,shadowMap:c,shadowMatrix:r,shadowInfo:p,jitter:y,bounds:n,sashes:Z0,albedo:f0(h0.color),paper:f0(z.emulsion),surface:f0(e0===6?z.hills:z[h0.texture]||z.emulsion),hasTexture:f0(h0.texture?1:0),params:f0(new RJ(h0.rough,h0.metal,h0.bump,h0.emit||0))}});TJ.uniforms.paper.value=z.emulsion,TJ.uniforms.surface.value=e0===6?z.hills:z[h0.texture]||z.emulsion,TJ.defaultAttributeValues.lampLight=[0,0,0,0];let DJ=h0.name==="Crease"?3:e0===11||h0.name==="Ceiling"?2:e0===9?1:0;for(let L of QJ){let j=B0(Y,k0,k0.index,L,TJ,h0,DJ);if(e0===5||e0===6)X.push(mY(j,Q,E.type));if(e0===5)x.tv=j;if(e0===6)x.monitor=j;if(e0===15)x.laptop=j}if(a0.length&&e0!==5&&e0!==6){let L=new mJ(a0,1);for(let j of _J)B0($,k0,L,j,TJ,h0,DJ)}}}XJ();let HJ=new kJ(new C8(1,1,1),new fJ({vertexShader:SY,fragmentShader:jY,side:U8,depthWrite:!1,uniforms:{stage:_,wipe:P,night:Q0,weather:H0,stormLight:Y0,lighting:M,bounds:n,sashes:Z0,sunDir:l,outdoorGain:X0,hills:f0(z.hills),hillsDepth:f0(z.hillsdepth),ground:f0(z.ground)}}));HJ.frustumCulled=!1,HJ.renderOrder=100,Y.add(HJ),$.add(HJ.clone());let qJ;function NJ(){qJ?.dispose(),qJ=pY(W,Y,HJ,U,l.value,Q||K),c.value=qJ.map,r.value=qJ.matrix,p.value=qJ.info}NJ();let bJ=new fJ({vertexShader:xY,fragmentShader:gY,uniforms:{stage:_,wipe:P},transparent:!0,depthWrite:!1});function hJ(){if(A.length)return;for(let E0 of Y.children){let k0=E0.geometry;if(!E0.isMesh||E0===HJ)continue;let{start:h0,count:QJ}=k0.drawRange,a0=k0.index.array,_J=k0.attributes.position.count,e0=[],nJ=new Set;for(let L=h0;L<h0+QJ;L+=3)for(let j=0;j<3;j++){let u=a0[L+j],m=a0[L+(j+1)%3],d=u<m?u*_J+m:m*_J+u;if(!nJ.has(d))nJ.add(d),e0.push(u,m)}let TJ=new Z8;TJ.setAttribute("position",k0.attributes.position),TJ.setIndex(new mJ(new Uint32Array(e0),1)),TJ.boundingSphere=k0.boundingSphere;let DJ=new UQ(TJ,bJ);DJ.matrixAutoUpdate=!1,DJ.renderOrder=200,DJ.visible=!1,E0.add(DJ),A.push(DJ)}}function vJ(E0,k0){_.value.set(E0,k0),w.value=E0&&k0?E0:0;let h0=E0===4||k0===4;if(h0)hJ();for(let QJ of A)QJ.visible=h0}function J8(E0){D=E0,P.value=E0*k.width}let b=new Q9;Y.add(b);async function uJ(E0,k0){let h0=new PJ(1,1),QJ=new K9,a0=new v9,_J=new a8({colorWrite:!1,depthWrite:!1}),e0=()=>new Promise((u)=>setTimeout(u)),nJ=performance.now(),TJ=[...k0.filter(Boolean).map((u)=>()=>W.initTexture(u)),...E0.map(({g:u})=>()=>{let m=new Z8;m.attributes=u.attributes,m.setIndex(u.index),m.setDrawRange(0,3);let d=new kJ(m,_J);d.frustumCulled=!1,a0.add(d);let V0=W.getRenderTarget();W.setRenderTarget(h0),W.render(a0,QJ),W.setRenderTarget(V0),a0.remove(d)})];for(let u of TJ)if(u(),performance.now()-nJ>7)await e0(),nJ=performance.now();let DJ=W.getContext(),L=DJ.fenceSync(DJ.SYNC_GPU_COMMANDS_COMPLETE,0);DJ.flush();let j=performance.now()+20000;while(L&&performance.now()<j&&!DJ.isContextLost()&&DJ.clientWaitSync(L,0,0)===DJ.TIMEOUT_EXPIRED)await new Promise((u)=>setTimeout(u,8));DJ.deleteSync(L),_J.dispose(),h0.dispose()}let UJ;async function BJ(){if(!K)return;let[E0,k0]=await B(!1);if(q.length!==E0.models.length||q.some(({m:a0},_J)=>a0.name!==E0.models[_J].m.name))throw Error("Room tiers do not match");await uJ(E0.models,[...Object.values(k0),E0.atlas]);let h0=z;z=k0,Object.assign(HJ.material.uniforms,{hills:f0(z.hills),hillsDepth:f0(z.hillsdepth),ground:f0(z.ground)}),Y.remove(b);for(let a0 of A)a0.geometry.dispose();A.length=0;for(let a0 of[Y,$])for(let _J of[...a0.children]){if(_J.geometry===HJ.geometry)continue;a0.remove(_J),_J.geometry.dispose()}for(let a0 of X)a0.dispose();X.length=U.length=0,D0.value=0,j0=null,q=E0.models,C.value=E0.atlas,f.value=1,K=!1,XJ();let QJ=G0;G0=NaN,x0(QJ),NJ(),Y.add(b),UJ?.(h0);for(let a0 of Object.values(h0))a0.dispose();vJ(_.value.x,_.value.y)}let L0,YJ=new Map;async function b0(E0){if(K)throw Error("Waiting for the detailed room");if(L0??=q.map(({g:k0})=>k0.attributes.skyDirect.data.array.slice()),E0==="clear")return L0;if(!YJ.has(E0)){let k0=await zY(E0,Q,q);YJ.clear(),YJ.set(E0,k0)}return YJ.get(E0)}function g0(E0){for(let[k0,{g:h0}]of q.entries()){let QJ=h0.attributes.skyDirect.data;QJ.array.set(E0[k0]),QJ.needsUpdate=!0}i++}let IJ=new x8(1,1,h8),k=new PJ(1,1,{...E,depthBuffer:!0,depthTexture:IJ,samples:Q?0:2}),V=new K9(-1,1,1,-1,0,2),g=new kJ(new r8(2,2));g.frustumCulled=!1;let $0=Array.from({length:5},()=>new PJ(1,1,E)),K0=f0(10.4),F0=f0(0.088),R0=f0(new h),o=new fJ({vertexShader:gK,fragmentShader:fY,uniforms:{src:f0(null),size:f0(new l0)},depthTest:!1}),e=new fJ({defines:U0,vertexShader:bY,fragmentShader:hY,uniforms:{depth:f0(IJ),pixels:f0(new l0),tangent:f0(new l0),src:f0(k.texture),exposure:K0,glow:F0,sunScreen:R0,...Object.fromEntries($0.map((E0,k0)=>["b"+(k0+1),f0(E0.texture)]))},depthTest:!1}),O0=new PJ(1,1,{depthBuffer:!1}),v=f0(0),J0=f0(null),a=new fJ({defines:U0,vertexShader:kY,fragmentShader:CY,depthTest:!1,uniforms:{night:Q0,weather:H0,stormLight:Y0,elapsed:v,glassMap:J0,sashes:Z0,wall:f0(M8),eye:f0(H.matrixWorld),picture:f0(O0.texture),tangent:e.uniforms.tangent,pixels:e.uniforms.pixels,depth:f0(IJ)}}),N0=v7.map(({width:E0,z:k0,bottom:h0,top:QJ})=>new R8(new h(M8,h0,k0-E0/2),new h(M8,QJ,k0+E0/2))),q0=new b8,M0=new t0,v0=!1,T0=!1;function z0(){T0=Y0.value>0,J0.value??=PY(Q),g.material=a,W.setRenderTarget(null),W.render(g,V)}let S=new PJ(1,1,E),s=[[0,0],[-0.33,0.14],[0.22,-0.37],[0.38,0.32],[-0.17,-0.26],[-0.42,-0.41],[0.04,0.42],[0.47,-0.065]],W0=new fJ({vertexShader:gK,fragmentShader:`
 uniform sampler2D src;
 uniform float weight;
 varying vec2 uv0;
 void main(){gl_FragColor=vec4(texture2D(src,uv0).rgb,weight);}
 `,uniforms:{src:f0(k.texture),weight:f0(1)},depthTest:!1,transparent:!0,blending:c9});function x0(E0){if(E0===G0)return;G0=E0,i++;let k0=Math.cos(E0),h0=Math.sin(E0);for(let QJ of U)QJ.matrix.makeRotationY(E0),QJ.matrix.setPosition(SJ.x*(1-k0)-SJ.z*h0,0,SJ.z*(1-k0)+SJ.x*h0),QJ.matrixWorldNeedsUpdate=!0}let n0=new h,zJ=0;function cJ(){for(let E0 of X)E0.clear()}function AJ(E0=!0){if(qJ.update(G0),w.value!==0||_.value.x||_.value.y)return!1;if(!M.value.equals(n0))n0.copy(M.value),i++;y.value=0;let k0=E0&&!Q,h0=!1,{x:QJ,y:a0}=_.value;_.value.set(0,0);let _J=zJ;for(let e0=0;e0<X.length;e0++){let nJ=(_J+e0)%X.length;if(!X[nJ].capture(W,k0?Y:$,H,i,k0))continue;if(h0=!0,!E0){zJ=nJ+1;break}}return _.value.set(QJ,a0),h0}let CJ=(E0)=>MY(W,Y,E0,(k0)=>{C.value=k0,f.value=k0?1:0;for(let h0 of X)h0.clear()}),_8=1;function j8(E0){if(E0===_8)return!1;return _8=E0,U9(),!0}function U9(){let E0=Math.max(1,Math.round(W.domElement.width*_8)),k0=Math.max(1,Math.round(W.domElement.height*_8));k.setSize(E0,k0),S.setSize(E0,k0),J8(D),$0.forEach((h0,QJ)=>h0.setSize(Math.max(1,E0>>QJ+1),Math.max(1,k0>>QJ+1))),e.uniforms.pixels.value.set(1/E0,1/k0)}function _9(E0=1){let k0=innerWidth*innerHeight,h0=Q?Math.min(devicePixelRatio,Math.sqrt(820000/k0))*E0:Math.min(devicePixelRatio,1.7,Math.sqrt(3300000/k0))*E0,QJ=Math.max(1,Math.round(innerWidth*h0)),a0=Math.max(1,Math.round(innerHeight*h0));W.setSize(QJ,a0,!1),U9(),H.aspect=innerWidth/innerHeight,H.updateProjectionMatrix()}function z9(E0){W0.uniforms.weight.value=1/(E0+1),g.material=W0,W.setRenderTarget(S),W.autoClear=!1,W.render(g,V),W.autoClear=!0}function G9(E0=0,k0=!1,h0=!1,QJ=!1){if(qJ.update(G0),E0>0){let[DJ,L]=s[E0],j=innerWidth,u=innerHeight;H.setViewOffset(j,u,DJ*j/k.width,L*u/k.height,j,u)}if(y.value=E0,!h0)W.setRenderTarget(k),W.render(Y,H);let a0=h0?S:k;if(E0>0)H.clearViewOffset();if(k0)z9(E0),a0=S;if(QJ)return;e.uniforms.src.value=a0.texture,g.material=o;for(let DJ of $0)o.uniforms.src.value=a0.texture,o.uniforms.size.value.set(1.42/a0.width,1.42/a0.height),W.setRenderTarget(DJ),W.render(g,V),a0=DJ;let _J=Math.tan(H.fov*Math.PI/360);e.uniforms.tangent.value.set(_J*H.aspect,_J),H.updateMatrixWorld();let e0=l.value.clone().multiplyScalar(30).add(H.position).applyMatrix4(H.matrixWorldInverse),nJ=-e0.z;if(e0.applyMatrix4(H.projectionMatrix),R0.value.set(e0.x*0.5+0.5,e0.y*0.5+0.5,nJ>0&&Math.max(Math.abs(e0.x),Math.abs(e0.y))<1&&w.value===0?M.value.y:0),g.material=e,H0.value)q0.setFromProjectionMatrix(M0.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse)),v0=N0.some((DJ)=>q0.intersectsBox(DJ));let TJ=H0.value&&(v0||H0.value===2);if(TJ)O0.setSize(k.width,k.height);if(W.setRenderTarget(TJ?O0:null),W.render(g,V),TJ)z0()}return _9(),W.setRenderTarget(k),await W.compileAsync(Y,H),W.setRenderTarget(null),Z?.(94),{tv:_0,setDetail:j8,get detail(){return _8},get maps(){return z},set onSwap(E0){UJ=E0},setStage:vJ,setWipe:J8,get triangles(){return q.reduce((E0,{g:k0})=>E0+k0.index.count/3,0)},loadLamp:p0,lampReady:D0,dynamic:b,mobile:Q,night:Q0,weather:H0,stormLight:Y0,elapsed:v,presentRain:z0,get glassVisible(){return v0},get flashing(){return T0||Y0.value>0},refine:BJ,getLight:b0,applyLight:g0,get detailed(){return!K},floating:N,panels:X,screens:x,setChair:x0,get chairAngle(){return G0},outdoorGain:X0,camera:H,target:k,history:S,renderer:W,render:G9,resize:_9,bake:CJ,reflect:AJ,resetReflections:cJ,lighting:M.value,probe:f,mode:w,exposure:K0,glow:F0,scene:Y,refreshReflections(){i++},restore(){cJ(),qJ.restore(G0)},seedHistory(){z9(0),W.setRenderTarget(null)}}}function pK({target:J,renderer:Q,history:Z,exposure:K},W){if(W)J=Z;let{width:H,height:Y}=J,$=new Uint16Array(H*Y*4);Q.readRenderTargetPixels(J,0,0,H,Y,$);let X=`#?RADIANCE
FORMAT=32-bit_rle_rgbe

-Y `+Y+" +X "+H+`
`,U=4+4*(H+Math.ceil(H/128)),N=new Uint8Array(U*Y),E=new Uint8Array(4*H),G=0,O=(R)=>KQ.fromHalfFloat(R)*K.value;for(let R=Y-1;R>=0;R--){for(let B=0;B<H;B++){let F=(R*H+B)*4,q=O($[F]),I=O($[F+1]),z=O($[F+2]),_=Math.max(q,I,z),P=_<0.0000000000000000000000001?-128:Math.floor(Math.log2(_))+1,A=_<0.0000000000000000000000001?0:256*2**-P;E[B]=q*A,E[B+H]=I*A,E[B+2*H]=z*A,E[B+3*H]=P+128}N[G++]=2,N[G++]=2,N[G++]=H>>8,N[G++]=H&255;for(let B=0;B<4;B++)for(let F=0;F<H;F+=128){let q=Math.min(128,H-F);N[G++]=q,N.set(E.subarray(B*H+F,B*H+F+q),G),G+=q}}return new Blob([X,N],{type:"image/vnd.radiance"})}var I9=[["Doorway",0.54,1.5,4.72,-0.545,0,66,[-0.81,78]],["Bedside",1.95,1.44,3.55,-0.341,-0.227,62],["Drum kit",2.36,1.43,1.9,-0.475,-0.535,62],["Headboard",2.6,1.485,2.98,1.29,-0.327,68],["Windows",0.66,1.52,4.95,-1.097,-0.22,66],["Workspace",1.67,1.45,3.5,-2.676,-0.298,65,[-2.365,84]],["Desktop",2.37,1.25,4.21,-2.789,-0.405,62,[-2.55,77]],["Nightstand",1.16,1.24,4.04,1.021,-0.575,62],["Chest",1.57,1.21,3.2,-1.293,-0.24,61],["Hills",2.2,1.52,3.72,-1.82,-0.05,50],["Kit",2.62,1.62,1.45,-0.36,-0.78,62],["Entrance",2.245,1.43,3.635,2.172,-0.271,74],["TV intro",2.33,1.165,2.875,-1.405,-0.117,40]],bN=I9.length-1;function zQ(J,Q){let[,,,,Z,,K,W]=I9[J];if(J===bN)return[Z,Math.max(K,2*Math.atan(0.51/Q)*180/Math.PI)];let H=Math.min(1,Math.max(0,(1-Q)/0.5)),[Y,$]=W||[Z,K+12];return[Z+(Y-Z)*H,K+($-K)*H]}var AQ="williamjhanlon@icloud.com";var t8=(J)=>document.getElementById(J);function mK(J,Q){let Z=document.createElement("iframe");return Z.title="Will’s portfolio",Z.src="./laptop/index.html"+(Q?"?project="+Q:""),Z.onload=()=>{if(Z.isConnected&&!J.inert&&J.getClientRects().length&&!t8("postcard").open)Z.focus({preventScroll:!0})},J.append(Z),Z}function dY({sound:J,release:Q,restore:Z,update:K,preference:W}){let H=t8("phone"),Y=t8("postcard"),$=0,X,U=t8("email"),N=t8("copy"),E=t8("copyStatus");U.textContent=AQ,t8("write").href="mailto:"+AQ+"?subject="+encodeURIComponent("Junior opportunity for Will");function G(){clearTimeout(X),N.querySelector("span").textContent="Copy",N.querySelector("use").setAttribute("href","#icon-copy"),E.className="",E.textContent=""}function O(){let I=window.getSelection(),z=document.createRange();z.selectNodeContents(U),I.removeAllRanges(),I.addRange(z)}N.onclick=async()=>{G();try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(AQ);else{if(O(),!document.execCommand("copy"))throw Error();window.getSelection().removeAllRanges()}J.cue("copy"),N.querySelector("span").textContent="Copied",N.querySelector("use").setAttribute("href","#icon-check"),E.className="sr",E.textContent="Email copied",X=setTimeout(G,2400)}catch{O(),E.textContent="Address selected. Use Copy on your device."}};function R(){if(Y.open)return;Q(),G(),Y.showModal(),Y.scrollTop=0,J.cue("paper")}function B(){if(Y.close(),!H.open)Z()}for(let I of document.querySelectorAll("[data-contact]"))I.onclick=(z)=>{z.preventDefault(),R()};t8("putDown").onclick=B,Y.onpointerdown=(I)=>{if(I.target!==Y)return;let z=Y.getBoundingClientRect();if(I.clientX<z.left||I.clientX>z.right||I.clientY<z.top||I.clientY>z.bottom)B()},Y.onclose=()=>{J.cue("paper"),G(),K()};function F(){if(H.open)return;Q(),H.showModal(),mK(H,$),J.cue("phone")}function q(){if(!H.open||H.classList.contains("departing"))return;let I=()=>{H.classList.remove("departing"),H.close(),Z()};if(matchMedia("(prefers-reduced-motion: reduce)").matches)return I();H.classList.add("departing");let z=H.getAnimations().find((_)=>_.animationName==="lower");if(z)z.finished.then(I,I);else I()}return t8("putAway").onclick=q,H.oncancel=(I)=>{I.preventDefault(),q()},H.onclose=()=>{H.querySelector("iframe")?.remove(),J.cue("key"),K()},window.addEventListener("message",(I)=>{if(I.origin!==location.origin)return;let z=H.open?H:t8("computer");if(z.hidden||I.source!==z.querySelector("iframe")?.contentWindow)return;if(Y.open)return;if(I.data==="leave-laptop")if(H.open)q();else t8("stand").click();else if(I.data==="sound")W();else if(I.data==="contact")R();else if(I.data==="making")window.dispatchEvent(new Event("show-making"));else if(I.data==="key")J.cue("key");else if(Number.isInteger(I.data?.project)&&I.data.project>=0&&I.data.project<=5)$=I.data.project,K($)}),{contact:R,read:F,get open(){return Y.open||H.open},get reading(){return H.open},get current(){return $}}}var uY=(J,Q,Z)=>J+(Q-J)*Z,hN=(J)=>Math.atan2(Math.sin(J),Math.cos(J)),cY=(J)=>J*J*(3-2*J),xN=(J)=>J*J*J*(10+J*(6*J-15)),PQ=(J)=>document.getElementById(J);function nY(J,{invalidate:Q,unlock:Z,resetInput:K,portfolio:W,sound:H,portable:Y}){let{camera:$,screens:X}=J,U=Z7(X.laptop.geometry),N=U.normal,E=U.center.clone().addScaledVector(N,0.375),G=Math.atan2(U.center.x-SJ.x,U.center.z-SJ.z)-SJ.angle,O=new h,R=new h,B=matchMedia("(prefers-reduced-motion: reduce)"),F=document.body,q=PQ("computer"),I=PQ("deskActions"),z=new f9,_=new h,P=new R8(new h(SJ.x-0.31,0.34,SJ.z-0.34),new h(SJ.x+0.31,1.3,SJ.z+0.34)),A="walk",D,M,w,f=X.laptop.material.uniforms.surface,C=f.value,y=0,l=0;J.onSwap=()=>{let i=J.maps.portfolio;if(y===0)f.value=i;else if(T)f.value=T;C=i};let T=null;async function c(i){if(!Number.isInteger(i)||i<0||i===l)return;l=i;let G0=C;if(i){try{let B0="./laptop/previews/"+i+".webp";G0=await E6(B0,B0)}catch{if(l===i)l=y;return}if(i!==l){G0.dispose();return}G0.colorSpace=C.colorSpace,G0.anisotropy=C.anisotropy,G0.wrapS=C.wrapS,G0.wrapT=C.wrapT}if(f.value!==C)f.value.dispose();if(y=i,f.value=G0,T=G0===C?null:G0,J.refreshReflections(),A!=="laptop")Q()}let r=()=>({p:$.position.clone(),yaw:$.rotation.y,pitch:$.rotation.x,fov:$.fov,chair:J.chairAngle});function p(){if(Y())return 0.88;return Math.min(0.79,0.93*$.aspect*U.height/U.width,Math.max(0.48,1-118/innerHeight))}function X0(){let i=p()*innerHeight;q.style.width=i*U.width/U.height+"px",q.style.height=i+"px"}function n(i){if(A=i,F.dataset.place=A,I.hidden=A!=="laptop",q.inert=A!=="laptop",q.hidden=A==="walk",A==="laptop")w.focus({preventScroll:!0});else if(A==="walk")w?.remove(),w=null,Z0(!1)}function Z0(i){let G0=PQ("expand");G0.setAttribute("aria-pressed",String(i)),G0.textContent=i?"Shrink":"Expand",q.classList.toggle("expanded",i)}PQ("expand").onclick=()=>{let i=w?.contentDocument,G0=i?.querySelector("a[data-page][aria-current]"),B0=G0&&i.getElementById(G0.hash.slice(1));Z0(!q.classList.contains("expanded")),B0?.scrollIntoView({behavior:"instant"}),w?.focus()};function U0(i){if(i===0)$.position.copy(M.p),$.rotation.set(M.pitch,M.yaw,0,"YXZ"),$.fov=M.fov,J.setChair(M.chair);else{let G0=xN(i),B0=1-G0;O.set(SJ.x-0.08,Math.max(M.p.y,1.46),SJ.z-0.14),$.position.copy(M.p).multiplyScalar(B0*B0).addScaledVector(O,2*G0*B0).addScaledVector(E,G0*G0);let D0=1-cY(Math.min(1,i/0.7));R.subVectors(M.p,U.center);let j0=hN(M.yaw-Math.atan2(R.x,R.z)),p0=M.pitch+Math.atan2(R.y,Math.hypot(R.x,R.z));R.subVectors($.position,U.center),$.rotation.set(-Math.atan2(R.y,Math.hypot(R.x,R.z))+p0*D0,Math.atan2(R.x,R.z)+j0*D0,0,"YXZ");let s0=Math.atan(U.height/(0.75*p()))*360/Math.PI;$.fov=uY(M.fov,s0,cY(G0)),J.setChair(uY(M.chair,G,G0))}$.updateProjectionMatrix()}function _0(i){K(),n("moving"),H.cue("chair");let G0=i?1160:920,B0;D=(D0)=>{B0??=D0;let j0=B.matches?1:Math.min(1,Math.max(0,(D0-B0)/G0));if(U0(i?j0:1-j0),j0===1)D=null,n(i?"laptop":"walk")},Q()}function x(){if(A!=="walk")return;M=r(),Z(),_0(!0),X0(),w=mK(q,W.current)}function t(){if(A!=="laptop")return;J.renderer.domElement.focus({preventScroll:!0}),_0(!1)}function Q0(){D=null,M=null,J.setChair(0),n("walk")}function H0(i,G0){if(D||A==="laptop")return null;$.updateMatrixWorld(),z.setFromCamera({x:2*i/innerWidth-1,y:1-2*G0/innerHeight},$);let B0=N.dot(z.ray.direction);if(B0<-0.001){let D0=_.copy(U.center).sub($.position).dot(N)/B0;if(D0>0&&D0<3){if(z.ray.at(D0,_).sub(U.center),Math.abs(_.dot(U.right))<U.width*0.59&&Math.abs(_.dot(U.up))<U.height*0.67)return"laptop"}}if(!z.ray.intersectBox(P,_))return null;return _.distanceTo($.position)<3?"chair":null}function Y0(i,G0){let B0=(D0)=>Math.min(112,Math.max(26,D0+i));if(A==="walk"){$.fov=B0($.fov),$.rotation.y+=G0,$.updateProjectionMatrix();return}if(M)M.fov=B0(M.fov),M.yaw+=G0;if(A==="laptop")U0(1);if(Y()||!matchMedia("(max-width:900px),(max-height:620px)").matches)Z0(!1);X0()}return n("walk"),{get state(){return A},get busy(){return!!D},tick:(i)=>D?.(i),preview:c,sit:x,stand:t,cancel:Q0,hit:H0,resize:Y0}}var L8=(J,Q)=>J+Math.random()*(Q-J),gN=0.56,pN={kick:["kick",1],snare:["snare",0.95],"snare rim":["snare rim",0.95],high:["high",0.72],mid:["high",0.76,0.8],low:["low",0.85],hat:["hat",1.15,1,0.02],"hat edge":["hat edge",0.52,1,0.02],"hat pedal":["hat pedal",0.4,1,0.02],crash:["crash",0.75,1,0.3],ride:["ride",1.2,1,0.3],"ride bell":["ride bell",0.95,1,0.3]},sY=[T8.room[0]+T8.origin[0],T8.room[2]+T8.origin[2]];function iY(){let J=window.AudioContext||window.webkitAudioContext,Q=!!J,Z=!1,K,W,H,Y,$,X,U,N,E=0,G=0,O,R,B=!1,F={},q={},I=!1,z=0.29,_=1,P=-1,A=v7.map(()=>({pan:0,distance:3})),D=()=>K&&Q&&!document.hidden;function M(x,t){if(!K.createStereoPanner)return x;let Q0=K.createStereoPanner();return Q0.pan.value=t,Q0.connect(x),Q0}function w(x,t,Q0,H0,Y0,i,G0,B0=W){let D0=K.createGain(),j0=K.currentTime+Y0;if(D0.gain.setValueAtTime(0,j0),D0.gain.linearRampToValueAtTime(Q0,j0+i),D0.gain.exponentialRampToValueAtTime(0.00001,j0+H0),t.connect(D0).connect(M(B0,G0)),x.buffer)x.start(j0,L8(0,X.duration-H0));else x.start(j0);x.stop(j0+H0+0.01)}function f(x,t,Q0,H0,Y0=0,i=0,G0=0.004,B0){let D0=K.createOscillator(),j0=K.currentTime+Y0;D0.frequency.setValueAtTime(x,j0),D0.frequency.exponentialRampToValueAtTime(t,j0+H0*0.43),w(D0,D0,Q0,H0,Y0,G0,i,B0)}function C(x,t,Q0,H0,Y0=0,i=0,G0=0.004){let B0=K.createBufferSource(),D0=K.createBiquadFilter();B0.buffer=X,D0.type="bandpass",D0.frequency.value=x,D0.Q.value=t,B0.connect(D0),w(B0,D0,Q0,H0,Y0,G0,i)}function y(x,t,Q0,H0,Y0=$){let i=K.createBufferSource(),G0=K.createBiquadFilter(),B0=K.createGain(),D0=K.createOscillator(),j0=K.createGain();i.buffer=X,i.loop=!0,G0.type="bandpass",G0.Q.value=0.82,G0.frequency.value=x,D0.frequency.value=1/Q0,j0.gain.value=t,D0.connect(j0).connect(G0.frequency),D0.start(),B0.gain.value=H0,i.connect(G0).connect(B0).connect(Y0),i.start(0,L8(0,X.duration))}function l(){if(clearTimeout(U),E||G||!D())return;U=setTimeout(()=>{if(!D())return;let{pan:x,distance:t}=A[Math.random()<0.5?0:1],Q0=L8(1600,2450),H0=L8(0.011,0.019)/(t+1.3);if(f(Q0,Q0*L8(1.17,1.34),H0,0.24,0,x,0.042,H),f(Q0*1.28,Q0*0.94,H0*0.82,0.26,L8(0.13,0.22),x,0.035,H),Math.random()<0.55)f(Q0*1.13,Q0*1.43,H0*0.7,0.19,0.34,x,0.025,H);l()},L8(1e4,26000))}function T(){K=new J({latencyHint:"interactive"}),W=K.createGain(),W.gain.value=0;let x=K.createDynamicsCompressor();x.threshold.value=-10,x.knee.value=8,x.ratio.value=6,W.connect(x).connect(K.destination);for(let[Q0,H0,Y0]of[[0.016,0.108,-0.62],[0.027,0.077,0.55]]){let i=K.createDelay(0.04),G0=K.createGain();i.delayTime.value=Q0,G0.gain.value=H0,W.connect(i).connect(G0).connect(M(x,Y0))}H=K.createGain(),H.connect(W),Y=M(H,0),$=K.createGain(),$.gain.value=E?1:0.45,$.connect(Y),X=K.createBuffer(1,K.sampleRate*4,K.sampleRate);let t=X.getChannelData(0);for(let Q0=0;Q0<t.length;Q0++)t[Q0]=L8(-1,1);y(245,82,9.1,0.055),y(960,405,15.4,0.012),y(3410,380,7.2,0.0024),O=K.createGain(),O.connect(Y),O.gain.value=E*0.65,y(350,130,6.4,0.082,O),y(1550,360,11.1,0.05,O),y(4300,540,4.6,0.016,O)}function c(){if(clearTimeout(N),!Z||!Q||document.hidden)return;try{if(!K)T();if(K.state!=="running")K.resume().catch(()=>{});W.gain.setTargetAtTime(gN,K.currentTime,0.018),l()}catch{Q=!1}}function r(){if(clearTimeout(U),clearTimeout(N),K&&K.state!=="closed")if(W.gain.setTargetAtTime(0,K.currentTime,0.009),document.hidden)K.suspend().catch(()=>{});else N=setTimeout(()=>K.suspend().catch(()=>{}),125)}document.addEventListener("visibilitychange",()=>document.hidden?r():c());function p(x){let{x:t,z:Q0}=x.position,H0=x.rotation.y;for(let[B0,D0]of A.entries()){let j0=M8-t,p0=v7[B0].z-Q0;D0.distance=Math.hypot(j0,p0),D0.pan=(j0*Math.cos(H0)-p0*Math.sin(H0))/Math.max(0.3,D0.distance)*0.72}if(!D())return;if(Math.hypot(t-sY[0],Q0-sY[1])<2.6)n();let[Y0,i]=A,G0=Math.min(Y0.distance,i.distance);if(Y.pan)Y.pan.setTargetAtTime((Y0.pan*i.distance+i.pan*Y0.distance)/(Y0.distance+i.distance),K.currentTime,0.12);H.gain.setTargetAtTime((I?0.27:1)*(0.56+1.6/(1+G0)),K.currentTime,0.25)}function X0(x,t,Q0){if(!D()||x<=0)return;if(z+=x,z<(t?0.7:0.54)||K.currentTime-P<0.17)return;z=0,P=K.currentTime,_*=-1;let H0=_*0.18,Y0=L8(0.59,0.81)*(t?1.16:1)*(Q0?0.56:1),i=L8(0.96,1.04),G0=Q0?0.17:1,B0=L8(0.066,0.095)*(t?0.72:1);f(103*i,81,Y0*0.19,0.26,0,H0,0.005),f(184*i,173*i,Y0*0.084,0.157,0.002,H0,0.003),f(326*i,320*i,Y0*0.04*G0,0.102,0.001,H0,0.002),C(1210,1.3,0.14*Y0*G0,0.042,0,H0,0.001),f(131*i,99,Y0*0.084,0.164,B0,H0,0.006),C(640,1.1,0.085*Y0*G0,0.052,B0,H0,0.002)}function n(){if(R||B)return;B=!0,fetch("./drums.dat").then(async(x)=>{if(!x.ok)throw Error("Drums: "+x.status);let t=await x.arrayBuffer(),Q0=new DataView(t).getUint32(0,!0),H0=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,Q0))),Y0=4+Q0,i=await Promise.all(H0.map(async([G0,B0])=>{let D0=t.slice(Y0,Y0+=B0),j0=await new Promise((XJ,HJ)=>{K.decodeAudioData(D0,XJ,HJ)?.catch?.(HJ)}),p0=j0.getChannelData(0),s0=0;while(s0<p0.length&&Math.abs(p0[s0])<0.012)s0++;return{name:G0,buffer:j0,start:s0<p0.length?Math.max(0,s0/j0.sampleRate-0.001):0}}));R={};for(let G0 of i)(R[G0.name]||=[]).push(G0)}).catch((x)=>{console.warn("Using synthesized drums",x),setTimeout(()=>{B=!1},1e4)})}function Z0(x,t=0){if(!D())return;n();let[Q0,H0,Y0=1,i=0.12]=pN[x];if(!R)return U0(x.split(" ")[0],t);let G0=R[Q0],B0=F[Q0]=((F[Q0]??-1)+1+Math.floor(Math.random()*(G0.length-1)))%G0.length,{buffer:D0,start:j0}=G0[B0],p0=K.currentTime,s0=K.createBufferSource(),XJ=K.createGain();s0.buffer=D0,s0.playbackRate.value=Y0*L8(0.992,1.008),XJ.gain.value=H0*L8(0.84,1),s0.connect(XJ).connect(M(W,t*0.7)),s0.start(p0,j0);let HJ=x.split(" ")[0],qJ=q[HJ];if(qJ)qJ.env.gain.setTargetAtTime(0,p0,i),qJ.source.stop(p0+i*7);let NJ=q[HJ]={source:s0,env:XJ};s0.onended=()=>{if(XJ.disconnect(),q[HJ]===NJ)delete q[HJ]}}function U0(x,t){let Q0=L8(0.89,1.04);if(C(2300,0.64,0.18*Q0,0.048,0,t,0.001),x==="hat"||x==="crash"||x==="ride"){let H0=x==="hat"?0.19:x==="ride"?1.45:2.1;for(let Y0 of[5960,8450,11400])C(Y0,1.5,Q0*0.135,H0,0,t,0.001);for(let Y0 of[1422,2517,3360,4704,5863])f(Y0,Y0*0.998,Q0*0.021,H0*0.8,0,t,0.001)}else{let H0={snare:186,high:142,mid:117,low:91,kick:55}[x];if(f(H0*1.5,H0,Q0*0.25,0.49,0,t,0.001),f(H0*2.2,H0*1.61,Q0*0.14,0.34,0.002,t,0.001),x==="snare")C(3700,0.52,Q0*0.33,0.34,0.009,t,0.002)}}function _0(x){if(!D())return;switch(x){case"entry":{let t=E?1:0.55;C(980,1.6,0.21*t,0.1),f(271,152,0.14*t,0.12,0.035);for(let[Q0,H0]of[392,587.33,783.99].entries())f(H0,H0,(0.115-Q0*0.019)*t,1.28,0.09+Q0*0.105,0.17,0.014),f(H0*2.001,H0*2,0.021*t,0.55,0.093+Q0*0.105,0.17,0.008);break}case"chair":C(389,0.83,0.25,0.54,0,-0.14,0.09),C(670,0.65,0.12,0.51,0.17,0.06,0.13),f(173,122,0.052,0.45,0.16,0.08,0.066);break;case"paper":C(1670,0.55,0.105,0.29,0,0.12,0.07),C(3360,0.72,0.073,0.195,0.086,-0.11,0.02),C(518,0.6,0.158,0.22,0.12,-0.12,0.01);break;case"phone":C(460,0.6,0.27,0.32,0.02,0,0.076),f(433,660,0.064,0.21,0.075),f(880,880,0.039,0.29,0.14);break;case"copy":f(659,659,0.064,0.24),f(988,988,0.051,0.32,0.067);break;case"key":C(1770,1.3,0.14,0.075),f(481,310,0.067,0.062),f(265,178,0.062,0.08,0.053);break}}return{get enabled(){return Q},available:!!J,start(){if(!Z)Z=!0,c(),_0("entry")},toggle(){if(Q=!Q,Q)c(),_0("key");else r()},setReading(x){I=x},setWeather(x,t){if(G=t,E=x,!K)return;$.gain.setTargetAtTime(x?1:0.45,K.currentTime,0.32),O.gain.setTargetAtTime(x*0.65,K.currentTime,0.32),l()},thunder(){if(E!==2||!D())return;let x=L8(-0.45,0.45);C(99,1.7,0.56,3.5,0,x,0.12),C(171,1.15,0.27,2.1,0.14,x,0.09),C(68,1.2,0.72,3.4,0.61,-x,0.25)},listen:p,walk:X0,drum:Z0,cue:_0}}var q6=new h;function p8(J,Q,Z,K,W,H){let Y=2*Math.PI*W/4,$=Math.max(H-2*W,0),X=Math.PI/4;q6.copy(Q),q6[K]=0,q6.normalize();let U=0.5*Y/(Y+$),N=1-q6.angleTo(J)/X;if(Math.sign(q6[Z])===1)return N*U;else return $/(Y+$)+U+U*(1-N)}class kQ extends C8{constructor(J=1,Q=1,Z=1,K=2,W=0.1){let H=K*2+1;W=Math.min(J/2,Q/2,Z/2,W);super(1,1,1,H,H,H);if(this.type="RoundedBoxGeometry",this.parameters={width:J,height:Q,depth:Z,segments:K,radius:W},H===1)return;let Y=this.toNonIndexed();this.index=null,this.attributes.position=Y.attributes.position,this.attributes.normal=Y.attributes.normal,this.attributes.uv=Y.attributes.uv;let $=new h,X=new h,U=new h(J,Q,Z).divideScalar(2).subScalar(W),N=this.attributes.position.array,E=this.attributes.normal.array,G=this.attributes.uv.array,O=N.length/6,R=new h,B=0.5/H;for(let F=0,q=0;F<N.length;F+=3,q+=2)switch($.fromArray(N,F),X.copy($),X.x-=Math.sign(X.x)*B,X.y-=Math.sign(X.y)*B,X.z-=Math.sign(X.z)*B,X.normalize(),N[F+0]=U.x*Math.sign($.x)+X.x*W,N[F+1]=U.y*Math.sign($.y)+X.y*W,N[F+2]=U.z*Math.sign($.z)+X.z*W,E[F+0]=X.x,E[F+1]=X.y,E[F+2]=X.z,Math.floor(F/O)){case 0:R.set(1,0,0),G[q+0]=p8(R,X,"z","y",W,Z),G[q+1]=1-p8(R,X,"y","z",W,Q);break;case 1:R.set(-1,0,0),G[q+0]=1-p8(R,X,"z","y",W,Z),G[q+1]=1-p8(R,X,"y","z",W,Q);break;case 2:R.set(0,1,0),G[q+0]=1-p8(R,X,"x","z",W,J),G[q+1]=p8(R,X,"z","x",W,Z);break;case 3:R.set(0,-1,0),G[q+0]=1-p8(R,X,"x","z",W,J),G[q+1]=1-p8(R,X,"z","x",W,Z);break;case 4:R.set(0,0,1),G[q+0]=1-p8(R,X,"x","y",W,J),G[q+1]=1-p8(R,X,"y","x",W,Q);break;case 5:R.set(0,0,-1),G[q+0]=p8(R,X,"x","y",W,J),G[q+1]=1-p8(R,X,"y","x",W,Q);break}}static fromJSON(J){return new kQ(J.width,J.height,J.depth,J.segments,J.radius)}}var f7=(J)=>document.getElementById(J),CQ=0.00074,F6=new h(0.34299999999999997,0.569+11*CQ,DY+1.093-0.143),oY=new o8().setFromEuler(new D8(-Math.PI/2,Math.PI/2+0.037,0,"YXZ")),mN=matchMedia("(prefers-reduced-motion: reduce)");function K7(J,Q,Z,K,W,H,Y,$){let X=new kQ(Q,Z,K,4,W),U=X.attributes.normal,N=[];for(let G=0;G<U.count;G++){let O=0.57+0.43*U.getZ(G)+0.24*U.getY(G)-0.22*U.getX(G);N.push(O*0.34,O*0.34,O*0.34)}X.setAttribute("color",new yJ(N,3));let E=new kJ(X,new a8({vertexColors:!0,color:H}));return E.position.set(0,Y,$),J.add(E),E}function aY(J,Q,Z,K,W,H){let Y=document.createElement("canvas");Y.width=512,Y.height=Math.round(512*Z/Q);let $=Y.getContext("2d");$.scale(512/Q,512/Q),$.translate(Q/2,Z/2),H($);let X=new NQ(Y);X.colorSpace=j9;let U=new kJ(new r8(Q,Z),new a8({map:X,transparent:!0}));U.position.set(0,K,W),J.add(U)}function rY(J,Q,Z,K){let{camera:W}=J,H=new Q9;J.dynamic.add(H);let Y=f7("weatherTag"),$=f7("handset"),X=new f9,U=new h,N=K7(H,72,166,20,10,8814448,0,-1);K7(H,72,166,4,2,3157801,0,1),K7(H,72,166,11,5.5,15590865,0,7),K7(H,56,23,3,1.5,1649192,57,13),aY(H,52,18,57,14.6,(A)=>{A.fillStyle="#afdfb9",A.font="bold 5px monospace",A.fillText("W E A T H E R",-23,2,33);for(let D=0;D<3;D++)A.fillRect(15+3*D,3-2*(D+1),2,2*(D+1))});for(let A=-2;A<=2;A++)K7(H,2,6,1,0.5,6446676,-70,12.6).position.x=A*4;let E=Array.from(document.querySelectorAll("#weather button"),(A,D)=>{let M=28-D*26;K7(H,58,24,4,2,4670524,M,13);let w=K7(H,55,21,6,3,16777215,M,16);w.material.userData.key=!0,aY(w,50,21,0,3.1,(C)=>{if(C.fillStyle=C.strokeStyle="#102720",C.font="bold 7px sans-serif",C.fillText(A.textContent,-3,2.5),C.translate(-22,-8),C.scale(0.6666666666666666,0.6666666666666666),C.lineWidth=2,C.lineCap=C.lineJoin="round",C.stroke(new Path2D(A.querySelector("path").getAttribute("d"))),!D)C.beginPath(),C.arc(12,12,4,0,2*Math.PI),C.stroke()});let f=document.createElement("button");return f.setAttribute("aria-label",A.textContent),f.onclick=()=>K(A.dataset.sky||A.id),$.insertBefore(f,f7("returnRemote")),{key:w,button:f,y:M,source:A}}),G=f7("skyStatus");new MutationObserver(()=>f7("remoteStatus").textContent=G.textContent).observe(G,{childList:!0});let O=[];H.traverse((A)=>{if(A.material)O.push([A.material,A.material.color.clone()])});let R=!1,B=0,F=0;Y.onclick=f7("returnRemote").onclick=Z,$.oncancel=(A)=>{A.preventDefault(),Z()},$.onclick=(A)=>{if(A.target===$)Z()};function q(A){if(R===A)return;if(R=A,F=performance.now(),A)$.showModal();else $.close();Q()}function I(A){let D=mN.matches?1:Math.max(0,A-F)/440;F=A,B=R?Math.min(1,B+D):Math.max(0,B-D);let M=B*B*(3-2*B),w=Math.min(innerHeight*0.62,innerWidth*1.42,500)/166,f=0.14,C=2*f*Math.tan(W.fov*Math.PI/360)*w/innerHeight;U.set(0,0,-f).applyQuaternion(W.quaternion).add(W.position),H.position.lerpVectors(F6,U,M),H.position.y+=0.12*Math.sin(M*Math.PI),H.quaternion.slerpQuaternions(oY,W.quaternion,M),H.scale.setScalar(CQ+(C-CQ)*M),H.updateMatrixWorld();for(let{key:l,button:T,y:c,source:r}of E){let p=r.getAttribute("aria-pressed")==="true";if(l.material.color.set(p?16034883:14145995),l.position.z=p?15:16,T.setAttribute("aria-pressed",String(p)),T.disabled=M!==1,M===1){let X0=w*f/(f-C*(l.position.z+3));Object.assign(T.style,{width:56*X0+"px",height:24*X0+"px",top:"calc(50% - "+c*X0+"px)"})}}let y=J.night.value*(1-M);for(let[l,T]of O){let c=l.color;if(!l.userData.key)c.copy(T);c.r*=1-0.58*y,c.g*=1-0.77*y,c.b*=1-0.91*y}return B!==Number(R)}function z(A){U.set(0,83,19).multiplyScalar(CQ).applyQuaternion(oY).add(F6).project(W);let D=(U.x+1)*innerWidth/2,M=(1-U.y)*innerHeight/2-14;if(Y.hidden=R||B>0||W.position.y<0.86||W.position.x<F6.x||W.position.distanceTo(F6)>2.35||Math.abs(U.z)>1||D<12||D>innerWidth-12||M<120||M>innerHeight-74,Y.hidden)return;Y.style.left=Math.max(85,Math.min(innerWidth-85,D))+"px",Y.style.top=M+"px",Y.classList.toggle("targeted",A&&_(innerWidth/2,innerHeight/2))}function _(A,D){if(Y.hidden||!Y.getClientRects().length)return!1;let M=Y.getBoundingClientRect();return A>=M.left&&A<=M.right&&D>=M.top&&D<=M.bottom}function P(A,D){if(B||W.position.y<F6.y)return!1;return X.setFromCamera({x:2*A/innerWidth-1,y:1-2*D/innerHeight},W),X.intersectObject(N,!1).length>0}return I(0),{set:q,update:I,positionTag:z,hit:P,hitLabel:_}}function lN(){let J=new t0().makeTranslation(...T8.room).multiply(new t0().makeRotationY(T8.yaw).setPosition(...T8.origin)),Q=[];function Z($,X,[U,N,E],G,O=()=>$){let R=new kJ(X,new a8({side:G8}));R.matrixWorld.makeRotationFromEuler(G).setPosition(U,N,E).premultiply(J),R.userData={zone:O,local:R.matrixWorld.clone().invert()},Q.push(R)}let K=($)=>new W6($.map((X)=>new l0(...X)),64);for(let[$,[X,U,N,E,G,O]]of Object.entries(T8.drums)){let R=$==="snare",B=E*(R?0.865:0.8),F=R?[[E+0.004,-0.047],[E+0.006,-0.021]]:[];Z($,K([[0,-0.068],[E*0.71,-0.068],[E*0.86,-0.057],[E*0.92,-0.057],...F,[E+0.003,-0.007],[E+0.003,0.011],[E*0.955,0.018],[B,0.018],[B,0.0125],[0,0.0125]]),[X,U,N],new D8(G,O,0,"YXZ"),(q)=>R&&q>B?"snare rim":$)}for(let[$,[X,U,N,E,G,O]]of Object.entries(T8.cymbals)){let R=[[0,0.044],[0.0135,0.044],[0.0135,jK(0.0135,E)]];for(let B=1;B<=20;B++){let F=0.0135+(E-0.0135)*B/20;R.push([F,jK(F,E)])}R.push([E,-0.0145],[0,-0.0145]),Z($,K(R),[X,U,N],new D8(G,0,O),(B)=>$==="ride"&&B<E*RY?"ride bell":$==="hat"&&B>E*0.8?"hat edge":$)}let W=new D8(lK/2,0,0);Z("kick",K([[0,-0.048],[0.122,-0.048],[0.124,0.048],[0.107,0.053],[0.107,0.0625],[0,0.0625]]),[0.018,0.227,0.056],W);let H=new D8;Z("hat pedal",new C8(0.078,0.08,0.305),[-0.309,0.0645,0.385],H),Z("kick",new C8(0.078,0.08,0.305),[0.018,0.0645,0.299],H);let Y=new kJ(new K6(0.16,0.155,0.092,32),new a8);return Y.matrixWorld.makeTranslation(2.48+T8.room[0],0.471,0.965+T8.room[2]),Y.userData={zone:()=>null,local:new t0},Q.push(Y),Q}var lK=Math.PI,dN=matchMedia("(pointer:coarse)"),uN=Array.from({length:8},(J,Q)=>[12*Math.cos(Q*lK/4),12*Math.sin(Q*lK/4)]);function tY({camera:J,screens:Q,scene:Z}){let K=Z7(Q.tv.geometry),W=new y8().setFromNormalAndCoplanarPoint(K.normal,K.center),H=document.getElementById("tvMail"),Y=0,$=0;new ResizeObserver(([I])=>{Y=I.target.offsetWidth,$=I.target.offsetHeight}).observe(H);let X=lN(),U=new f9,N=new h,E=[],G=U.ray;function O(I,z){U.setFromCamera({x:2*I/innerWidth-1,y:1-2*z/innerHeight},J)}function R(){U.far=1/0;let I=U.intersectObjects(X,!1)[0];if(!I)return null;let{zone:z,local:_}=I.object.userData;return N.copy(I.point).applyMatrix4(_),{name:z(Math.hypot(N.x,N.z)),distance:I.distance}}function B(I,z){if(J.updateMatrixWorld(),O(I,z),!E[0]?.parent)E=Z.children.filter((P)=>P.name==="Black glass");if(U.far=2.6,U.intersectObjects(E,!1).length)return"phone";let _=R();if(W.distanceToPoint(J.position)>0&&G.intersectPlane(W,N)){let P=!_||G.origin.distanceTo(N)<_.distance;if(N.sub(K.center),P&&Math.abs(N.dot(K.right))<K.width*0.5&&Math.abs(N.dot(K.up))<K.height*0.5)return"tv"}if(_)return _.name;if(dN.matches)for(let[P,A]of uN){O(I+P,z+A);let D=R();if(D?.name)return D.name}return null}function F(I){let _=W.distanceToPoint(J.position)/K.center.distanceTo(J.position);N.copy(K.center).addScaledVector(K.up,K.height/2).project(J);let P=(N.x+1)*innerWidth*0.5,A=(1-N.y)*innerHeight*0.5-12;if(H.hidden=_<0.38||N.z>1||N.z<-1||P<96||P>innerWidth-96||A<115||A>innerHeight-90,H.classList.toggle("targeted",!H.hidden&&I&&Math.abs(P-innerWidth/2)<=Y/2&&A>=innerHeight/2&&A-$<=innerHeight/2),H.hidden)return;H.style.left=P+"px",H.style.top=A+"px"}function q(I,z){let _=document.createElement("span");_.className="strike",_.style.left=I+"px",_.style.top=z+"px",document.getElementById("stage").append(_),setTimeout(()=>_.remove(),350)}return{hit:B,positionTag:F,strike:q}}var dK=[[0.1634,0.1422,0.1167],[0.0125,0.0102,0.0073],[0.1738,0.1583,0.1372],[0.1737,0.1529,0.1285]];var nN=7600,sN=850;function eY(J,{invalidate:Q,watching:Z,mobile:K}){let{camera:W,screens:H,tv:Y}=J,{surface:$,power:X}=H.tv.material.uniforms,U=Z7(H.tv.geometry),N=U.width*U.height;Y.at.value.copy(U.center),Y.facing.value.copy(U.normal),Y.spread.value=N/Math.PI;let E=[null],G=new b8,O=new t0,R=new h,B=0,F=0,q=0,I=0;function z(){let M=dK[B],w=dK[F],f=Y.turn.value,C=X.value*N/Math.PI;Y.glow.value.set(...M.map((y,l)=>(y+(w[l]-y)*f)*C))}function _(){if(R.copy(W.position).sub(U.center).dot(U.normal)<0.1)return!1;return W.updateMatrixWorld(),G.setFromProjectionMatrix(O.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse)),[[0,0],[-0.4,0.4],[0.4,0.4],[-0.4,-0.4],[0.4,-0.4]].some(([M,w])=>G.containsPoint(R.copy(U.center).addScaledVector(U.right,M*U.width).addScaledVector(U.up,w*U.height)))}function P(){B=F,$.value=E[B],Y.next.value=null,Y.turn.value=0,q=0}function A(M,w=!1){if(!E[M]||M===B&&!q)return;if(q)P();if(F=M,Y.next.value=E[M],w)q=performance.now();else P();Q()}function D(){clearTimeout(I),I=setTimeout(()=>{if(!q&&Z()&&_())A((B+1)%E.length,!0);D()},nN)}return{show:A,light:z,get channel(){return q?F:B},tick(M){if(q){let w=Math.min(1,Math.max(0,(M-q)/sN));if(w===1)P();else Y.turn.value=w*w*(3-2*w)}return z(),!!q},async load(M){E[0]=$.value;let w=K?"-small":"",f=await Promise.all([1,2,3].map((C)=>{let y="./tv/"+C+w+".webp";return E6(y,y)}));for(let C of f)C.colorSpace=j9,C.wrapS=E[0].wrapS,C.wrapT=E[0].wrapT,C.anisotropy=E[0].anisotropy,J.renderer.initTexture(C),E.push(C);if(M)D()}}}var b7=[[4,"The mesh",(J)=>"The room starts as "+J+" triangles. Code builds the walls, furniture and drums. A cloth simulation draped the fabric."],[3,"Sunlight","Only the light that comes straight from the sun. It’s worked out live, so shadows soften with distance and follow the chair."],[2,"Bounced light","Light that has already hit something else. It was traced in advance, with 73,728 paths for every point in the mesh."],[1,"All the light","Sun, sky and bounced light together on plain grey clay. If this looks wrong, no texture will save it."],[0,"The finished room","Wood grain, fabric, reflections and glare go on last. Drag the line to compare."]],m8=(J)=>document.getElementById(J);function J$(J,{invalidate:Q,reduced:Z,onChange:K}){let W=m8("making"),H=m8("join"),Y=m8("joinRange"),$=-1,X=null,U=0,N=b7.map(([,F],q)=>{let I=document.createElement("button");return I.innerHTML="<i>"+(q+1)+"</i><span>"+F+"</span>",I.onclick=()=>G(q),m8("makingSteps").append(I),I});function E(F){J.setWipe(F),H.style.left=F*100+"%",Y.value=Math.round(F*100),Q()}function G(F){if(F<0||F>=b7.length)return;let q=$<0?0:b7[$][0];if(F===$)return;$=F;let[I,z,_]=b7[F];J.setStage(I,q),m8("makingTitle").textContent=z,m8("makingNote").textContent=typeof _==="function"?_(J.triangles.toLocaleString("en-GB")):_,N.forEach((P,A)=>P.setAttribute("aria-current",A===F?"step":"false")),m8("makingBack").disabled=F===0,m8("makingNext").textContent=F===b7.length-1?"Back to the room":"Next",X=Z.matches?null:performance.now(),U=0,E(Z.matches?1:0)}function O(){if($>=0)return;W.hidden=H.hidden=!1,document.body.classList.add("making"),K(!0),G(0),m8("makingNext").focus({preventScroll:!0})}function R(){if($<0)return;$=-1,X=null,W.hidden=H.hidden=!0,document.body.classList.remove("making"),J.setStage(0,0),K(!1),Q()}function B(F){if(X===null)return!1;let q=Math.min(1,Math.max(0,(F-X)/1150));if(E(U+(1-U)*(q<0.5?4*q*q*q:1-(2-2*q)**3/2)),q===1)X=null;return X!==null}return Y.oninput=()=>{X=null,E(Y.value/100)},H.onpointerdown=(F)=>{F.preventDefault(),X=null,H.setPointerCapture(F.pointerId)},H.onpointermove=(F)=>{if(H.hasPointerCapture(F.pointerId))E(Math.min(1,Math.max(0,F.clientX/innerWidth)))},m8("makingBack").onclick=()=>G($-1),m8("makingNext").onclick=()=>$===b7.length-1?R():G($+1),m8("makingClose").onclick=R,{open:O,close:R,tick:B,get active(){return $>=0}}}var i0=(J)=>document.getElementById(J),aJ=i0("room"),dJ=document.body,S8=new URLSearchParams(location.search),W7=(J,Q,Z)=>Math.min(Math.max(J,Q),Z),Q$=(J)=>String(J).padStart(2,"0"),$9=S8.has("fast"),TQ=S8.has("clean"),iN=!S8.has("view")&&!$9&&!TQ,h7=matchMedia("(prefers-reduced-motion: reduce)"),O6=matchMedia("(pointer:coarse)"),X9=S8.has("mobile")||!S8.has("quality")&&(O6.matches&&navigator.maxTouchPoints>0&&Math.min(screen.width,screen.height)<600||navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1),Z$=matchMedia("(max-width:760px), (max-height:550px)"),wQ=()=>X9||O6.matches||Z$.matches,oJ=()=>document.pointerLockElement===aJ,K$=()=>!!(document.fullscreenElement||document.webkitFullscreenElement),iK=!!(document.fullscreenEnabled||document.webkitFullscreenEnabled),jJ=iY(),l8=i0("stage"),uK=i0("enter"),W$=i0("loadStatus"),H$=!1,h9=!1,e8=!1,r0,cK=!1,Y$,H7,sK,$$,OJ=dY({sound:jJ,preference:oK,release(){if(!OJ.open)cK=oJ();x7(),Y$?.(),H7?.(!0)},restore(){if(cK)aK();cK=!1},update(J){if(J!==void 0)r0?.preview(J);else if(!OJ.open)$$?.();H7?.()}});function X$(){dJ.classList.toggle("portable",wQ()),i0("projects").querySelector("use").setAttribute("href",wQ()?"#icon-phone":"#icon-pc")}X$();for(let J of[Z$,O6])J.addEventListener("change",X$);function SQ(){for(let J of document.querySelectorAll("[data-sound]")){J.hidden=!jJ.available,J.setAttribute("aria-pressed",String(jJ.enabled)),J.title=jJ.enabled?"Mute sound (M)":"Turn on sound (M)",J.querySelector("use").setAttribute("href",jJ.enabled?"#icon-audio":"#icon-quiet");let Q=J.querySelector("span");if(Q)Q.textContent=jJ.enabled?"Sound on":"Sound off"}if(e8)W$.textContent=iK?"Opens in fullscreen"+(jJ.enabled?" with sound":""):jJ.enabled?"Opens with sound":"Explore with sound off"}function oK(){jJ.toggle(),H7?.(),SQ()}for(let J of document.querySelectorAll("[data-sound]"))J.onclick=oK;SQ();function x7(){if(oJ())document.exitPointerLock()}function U$(){if(K$()||!iK)return;let J=document.documentElement;try{if(J.requestFullscreen)J.requestFullscreen({navigationUI:"hide"}).catch(()=>{});else J.webkitRequestFullscreen?.()}catch{}}function aK(){if(O6.matches||oJ()||X9)return;if(!aJ.requestPointerLock){dJ.classList.add("drag");return}try{aJ.requestPointerLock()?.catch(()=>dJ.classList.add("drag"))}catch{dJ.classList.add("drag")}}function g7(J=!0){if(OJ.open)return;let Q=!h9;if(h9=!0,dJ.classList.add("entered"),e8)l8.inert=!1,i0("loading").inert=!0,aJ.focus({preventScroll:!0});if(Q)jJ.start();if(J&&e8)aK();if(Q)U$(),SQ(),sK?.()}i0("projects").onclick=(J)=>{if(J.metaKey||J.ctrlKey||J.shiftKey||J.altKey)return;if(J.preventDefault(),g7(!1),!e8||wQ())OJ.read();else r0.sit()};i0("tour").onclick=()=>{H$=!0,g7(!1),window.dispatchEvent(new Event("show-making"))};i0("pocket").onclick=()=>OJ.read();function nK(J){e8=J,l8.inert=!h9||!e8,i0("loading").inert=h9&&e8,dJ.classList.remove("failed"),dJ.classList.toggle("loaded",e8),uK.disabled=!e8,uK.onclick=()=>g7(),uK.querySelector("span").textContent=e8?"Enter room":"Restoring room",SQ()}async function sO(J){let Q=LY(),Z=S8.has("entry")||!$9&&!TQ&&!S8.has("quality"),K=await lY(aJ,{mobile:X9,onProgress:J,entry:Z});K.network=Q;let{camera:W,renderer:H,lighting:Y}=K;window.engine=K,K.toRadiance=(S)=>pK(K,S);let $=H.getContext(),X=$.getExtension("WEBGL_debug_renderer_info"),U=!S8.has("quality")&&X&&/swiftshader|llvmpipe/i.test($.getParameter(X.UNMASKED_RENDERER_WEBGL)),N=$9||U?0:X9?navigator.deviceMemory<=2?3:5:8,E=0,G=0,O=$9,R=!0,B=0,F=!0,q=null,I,z=[0,0],_=0,P=0,A=0,D=0,M=0,w=0,f=!1,C=new Set,y=new Map,l=i0("stick");function T(){if(clearTimeout(A),!P&&!document.hidden&&!f&&!OJ.reading)P=requestAnimationFrame(T0)}function c(){R=!0,window.converged=!1,T()}$$=T;function r(){C.clear(),z=[0,0],y.clear(),I=null,_=0,l.firstElementChild.style.transform=""}r0=nY(K,{invalidate:c,unlock:x7,resetInput:r,portfolio:OJ,sound:jJ,portable:wQ});let p=tY(K),X0=rY(K,c,()=>Y0("remote"),(S)=>{if(jJ.cue("key"),S==="night")g();else K0(S)}),n=J$(K,{invalidate:c,reduced:h7,onChange(S){if(S)Y0(null),x7(),r(),jJ.cue("key");else aJ.focus({preventScroll:!0});NJ()}}),Z0=S8.has("made")||H$;function U0(){if(OJ.reading)i0("putAway").click();if(r0.state==="laptop")r0.stand();Z0=!0,c()}i0("takeApart").onclick=U0,window.addEventListener("show-making",U0),Y$=()=>{r(),Y0(null)},H7=(S=OJ.open||r0.state==="laptop")=>{jJ.setReading(S),jJ.listen(W)};let _0=K.screens.tv.material.uniforms.power,x=!1,t,Q0=K.television=eY(K,{invalidate:c,mobile:X9,watching:()=>h9&&!document.hidden&&!l8.inert&&!OJ.open&&!n.active&&!q&&r0.state==="walk"});if(iN&&!h7.matches)_0.value=0;sK=()=>{if(x=_0.value===0,!X9&&!O6.matches&&!OJ.open)D0();r(),H7(),c()};let H0=[["settings","lights"],["help","guide"],["viewName","list"]];function Y0(S){q=q===S?null:S,X0.set(q==="remote");for(let[s,W0]of H0)i0(s).setAttribute("aria-expanded",String(s===q)),i0(W0).hidden=s!==q;if(dJ.classList.toggle("open",!!q),q)x7(),r(),dJ.classList.remove("hide")}H0.forEach(([S])=>i0(S).onclick=()=>Y0(S)),i0("hud").addEventListener("click",(S)=>{if(S.target.closest("button:not([data-sound], [data-contact], #pocket, #sit)"))jJ.cue("key")});function i(S){if(r(),r0.cancel(),G=0,B=(S+I9.length)%I9.length,B!==0)x=!1,_0.value=1;let[s,W0,x0,n0,,zJ]=I9[B],[cJ,AJ]=zQ(B,W.aspect);F=!0,W.position.set(W0,x0,n0),W.rotation.set(zJ,cJ,0,"YXZ"),W.fov=AJ,W.updateProjectionMatrix(),i0("viewName").innerHTML="<i>"+Q$(B+1)+"</i><span>"+s+"</span>",Array.from(i0("list").children).forEach((CJ,_8)=>CJ.classList.toggle("chosen",_8===B)),Y0(null),c()}for(let[S,[s]]of I9.entries()){let W0=document.createElement("button");W0.innerHTML="<i>"+Q$(S+1)+"</i>"+s,W0.onclick=()=>i(S),i0("list").append(W0)}i0("prev").onclick=()=>i(B-1),i0("next").onclick=()=>i(B+1),window.view=(S,s=!0)=>{if(i(S),s){if(!$9)K.reflect();K.render(),NJ(),H7()}R=!1,O=$9||s,E=performance.now(),window.converged=!1};function G0(S,s){if(l8.inert||OJ.open||q||r0.busy||r0.state==="laptop"||!(S||s))return;F=!1,W.rotation.y-=S*0.00214*W.fov/60,W.rotation.x=W7(W.rotation.x-s*0.00214*W.fov/60,-1.536,1.536),c()}function B0(S){if(l8.inert||OJ.open||r0.busy||r0.state==="laptop")return;W.fov=W7(W.fov+S,26,112),W.updateProjectionMatrix(),c()}function D0(){i0("hint").classList.add("show"),setTimeout(()=>i0("hint").classList.remove("show"),8000)}let j0=!1;function p0(){if(r0.state!=="walk"||l8.inert||OJ.open)return;n.close(),j0=oJ(),Y0(null),r0.sit()}function s0(){if(r0.state!=="laptop"||OJ.open)return;if(r0.stand(),j0)aK();j0=!1}i0("sit").onclick=i0("nearChair").onclick=p0,i0("stand").onclick=s0;let XJ=i0("tvMail");function HJ(S,s){if(l8.inert||OJ.open||q||n.active||r0.busy||r0.state==="laptop")return null;if(oJ()){if(XJ.classList.contains("targeted")&&!dJ.matches(".hide,.clean"))return"postcard";S=innerWidth/2,s=innerHeight/2}if(X0.hit(S,s)||oJ()&&X0.hitLabel(S,s))return"remote";return r0.hit(S,s)||p.hit(S,s)}function qJ(S,s){let W0=HJ(S,s);if(W0==="remote")Y0("remote");else if(W0==="chair"||W0==="laptop")p0();else if(W0==="phone")OJ.read();else if(W0==="tv"&&Q0.channel===1)U0();else if(W0==="tv"||W0==="postcard")OJ.contact();else if(W0){if(oJ())S=innerWidth/2,s=innerHeight/2;p.strike(S,s),jJ.drum(W0,S/innerWidth-0.5)}else if(!oJ())g7()}function NJ(){p.positionTag(oJ()),X0.positionTag(oJ());let S=HJ(innerWidth/2,innerHeight/2);dJ.classList.toggle("chair-near",S==="chair"),dJ.classList.toggle("aimed",!!S)}aJ.onpointerdown=XJ.onpointerdown=(S)=>{if(l8.inert||OJ.open||S.button!==0)return;if(q){Y0(null);return}if(r0.busy||r0.state==="laptop")return;if(oJ())return qJ(S.clientX,S.clientY);if(y.set(S.pointerId,{x:S.clientX,y:S.clientY,startX:S.clientX,startY:S.clientY,moved:!1,mail:S.currentTarget===XJ}),y.size>1)for(let s of y.values())s.moved=!0;aJ.setPointerCapture(S.pointerId),I=S.pointerId},aJ.onpointermove=(S)=>{if(oJ())return;let s=y.get(S.pointerId);if(!s){if(S.pointerType==="mouse")aJ.classList.toggle("hit",!!HJ(S.clientX,S.clientY));return}let W0=S.clientX-s.x,x0=S.clientY-s.y;if(s.x=S.clientX,s.y=S.clientY,Math.hypot(s.x-s.startX,s.y-s.startY)>5)s.moved=!0;if(y.size===2){let[n0,zJ]=y.values(),cJ=Math.hypot(n0.x-zJ.x,n0.y-zJ.y);if(_)B0((_-cJ)*0.13);_=cJ;return}if(I===S.pointerId&&s.moved)G0(W0,x0)};function bJ(S){let s=y.get(S.pointerId);if(y.delete(S.pointerId),_=0,I=y.keys().next().value,!s||s.moved||S.type!=="pointerup"||oJ())return;if(s.mail)OJ.contact();else qJ(S.clientX,S.clientY)}aJ.onlostpointercapture=aJ.onpointerup=aJ.onpointercancel=bJ;let hJ=!0,vJ=0;document.addEventListener("mousemove",(S)=>{if(oJ()&&!hJ&&performance.now()>=vJ)G0(S.movementX,S.movementY)}),document.addEventListener("pointerlockchange",()=>{if(dJ.classList.toggle("locked",oJ()),y.clear(),C.clear(),oJ()){if(hJ)vJ=performance.now()+200;hJ=!1,dJ.classList.remove("drag")}else vJ=0;NJ()}),document.addEventListener("pointerlockerror",()=>{dJ.classList.add("drag")}),aJ.onwheel=(S)=>{S.preventDefault(),B0(S.deltaY*0.024)},l.onpointerdown=(S)=>{if(l8.inert||OJ.open||r0.state!=="walk")return;l.setPointerCapture(S.pointerId),l.onpointermove(S)},l.onpointermove=(S)=>{if(!l.hasPointerCapture(S.pointerId))return;let s=l.getBoundingClientRect(),W0=S.clientX-s.x-s.width*0.5,x0=S.clientY-s.y-s.height*0.5,n0=Math.max(31,Math.hypot(W0,x0));z=[W0/n0,x0/n0],l.firstElementChild.style.transform="translate("+31*W0/n0+"px,"+31*x0/n0+"px)",T()},l.onlostpointercapture=()=>{z=[0,0],l.firstElementChild.style.transform=""};function J8(){if(!K$())U$();else if(document.exitFullscreen)document.exitFullscreen().catch(()=>{});else document.webkitExitFullscreen?.()}i0("full").onclick=J8,i0("full").hidden=!iK,i0("hdr").hidden=!K.floating;let b=[...document.querySelectorAll("#lights input")];function uJ(){b[1].disabled=!!(K.night.value||K.weather.value),b.forEach((S,s)=>{let W0=S.disabled?0:S.value;if(S.previousElementSibling.textContent=W0+(s===3?" EV":"%"),s<3)Y.setComponent(s,W0/100);else K.exposure.value=6*2**Number(S.value)}),c()}b.forEach((S)=>S.oninput=uJ);function UJ(S){K.setStage(S,S),document.querySelectorAll("[data-mode]").forEach((s)=>s.classList.toggle("chosen",+s.dataset.mode===S)),uJ()}document.querySelectorAll("[data-mode]").forEach((S)=>S.onclick=()=>UJ(+S.dataset.mode));let BJ,L0=0,YJ=1/0,b0=!1,g0=i0("skyStatus"),IJ=i0("details");function k(){if(K.detailed)return Promise.resolve();if(!BJ)IJ.hidden=!0,BJ=K.refine().then(()=>{if(K.night.value)V();c()}).catch((S)=>{throw BJ=null,IJ.hidden=!1,S});return BJ}IJ.onclick=async()=>{g0.textContent="Loading full detail…";try{await k(),g0.textContent=""}catch{g0.textContent="Still using the smaller room. Try again."}};function V(){K.loadLamp().then(()=>{if(K.night.value)c()}).catch((S)=>console.warn("Using approximate lamp lighting",S))}function g(){if(K.night.value=1-K.night.value,i0("night").setAttribute("aria-pressed",String(!!K.night.value)),K.night.value)V();K.resetReflections(),jJ.setWeather(K.weather.value,K.night.value),uJ()}i0("night").onclick=g;let $0=["clear","rain","storm"];async function K0(S){let s=$0.indexOf(S);if(s<0)return;let W0=++L0;if(g0.textContent="",K.weather.value===s)return;try{if(g0.textContent=K.detailed?"Loading light…":"Loading the full room and lighting…",await k(),W0!==L0)return;let x0=await K.getLight(S);if(W0!==L0)return;K.applyLight(x0),K.weather.value=s,K.elapsed.value=K.stormLight.value=0,YJ=s===2?performance.now()+8200:1/0,b0=!1,jJ.setWeather(s,K.night.value);for(let n0 of document.querySelectorAll("[data-sky]"))n0.setAttribute("aria-pressed",String(n0.dataset.sky===S));b[0].value=[30,55,61][s],b[1].value=s?0:100,b[3].value=[-0.1,0.2,0.3][s],g0.textContent="",uJ()}catch(x0){if(W0===L0)g0.textContent="Couldn’t load this weather. Tap to retry.";console.warn(x0)}}document.querySelectorAll("[data-sky]").forEach((S)=>S.onclick=()=>K0(S.dataset.sky)),i0("reset").onclick=()=>{if(K.night.value)g();b.forEach((S,s)=>{if(!K.weather.value||s===2)S.value=S.defaultValue}),UJ(0),K0("clear")},h7.addEventListener("change",()=>{K.stormLight.value=0,c()});function F0(S,s){let W0=URL.createObjectURL(S),x0=document.createElement("a");x0.href=W0,x0.download="Room-"+I9[B][0]+"."+s,x0.click(),setTimeout(()=>URL.revokeObjectURL(W0),9000)}i0("save").onclick=()=>{K.render(0,!1,G>0),aJ.toBlob((S)=>F0(S,"png"))},i0("hdr").onclick=()=>{if(G===0)K.render();F0(pK(K,G),"hdr")},window.onkeydown=(S)=>{if(S.ctrlKey||S.altKey||S.metaKey)return;let s=S.key.toLowerCase();if(s==="m"&&!S.repeat&&jJ.available)return oK();if(OJ.open||q==="remote")return;if(l8.inert){if(e8&&!S.repeat&&s==="enter"&&(S.target===dJ||S.target===aJ))S.preventDefault(),g7();return}if(S.target instanceof HTMLInputElement&&s.startsWith("arrow"))return;if((S.target instanceof HTMLButtonElement||S.target instanceof HTMLAnchorElement)&&(s===" "||s==="enter"))return;if(s.startsWith("arrow")||s===" ")S.preventDefault();if(S.repeat)return;if(s==="escape"){if(n.active)return n.close();if(r0.state==="walk")Y0(null),x7();return}if(s==="c"&&!r0.busy)return OJ.contact();if((s==="b"||s===" ")&&r0.state==="laptop")return s0();if(r0.busy||r0.state==="laptop")return;if(s==="f")return J8();if(s===" ")return p0();if(s==="enter"){if(oJ())qJ(0,0);else g7();return}if(s==="0")return i(9);if(/^[1-9]$/.test(s))return i(Number(s)-1);if(r0.state==="walk"){if(s==="tab"&&!S.shiftKey&&(oJ()||S.target===aJ||S.target===dJ)&&(!q||q==="help")){if(S.preventDefault(),Y0("help"),!q)i0("help").focus();return}if(s==="x")return n.active?n.close():U0();if(s==="l")return Y0("settings");if(s==="?")return Y0("help");if(s==="h"){Y0(null),dJ.classList.toggle("hide");return}}if(!q&&["w","a","s","d","q","e","shift","arrowright","arrowleft","arrowdown","arrowup"].includes(s))C.add(s),T()},window.onkeyup=(S)=>C.delete(S.key.toLowerCase()),window.onblur=r;let R0=[[0,2.247,1.62,3.43],[0.93,1.75,0,0.591],[0,0.56,1.12,1.69],[0,0.56,3.34,3.96],[3.03,M8,2.17,3.51],[1.55,3.5,4.54,Y9],[2.54,3.22,3.91,4.52],[2.05,3.53,0,0.79],[2.415,2.869,0.73,1.193],[3.019,3.43,0.65,1.194]];function o(S){let s=(QJ)=>Number(C.has(QJ)),W0=s("arrowright")-s("arrowleft"),x0=s("arrowdown")-s("arrowup"),n0=C.has("shift");if(n0&&(W0||x0))G0(S*W0*732,S*x0*620);let zJ=s("d")-s("a")+z[0]+(n0?0:W0),cJ=s("s")-s("w")+z[1]+(n0?0:x0),AJ=s("e")-s("q");if(r0.state!=="walk"||!(zJ||AJ||cJ))return;if(zJ||cJ)i0("hint").classList.remove("show");F=!1;let CJ=W.position,_8=W.rotation.y,j8=Math.cos(_8),U9=Math.sin(_8),_9=(C.has("shift")?2.22:1.16)*S/Math.max(1,Math.hypot(zJ,cJ)),z9=W7(CJ.x+(zJ*j8+cJ*U9)*_9,0.204,M8-0.221),G9=W7(CJ.z+(cJ*j8-zJ*U9)*_9,0.19,Y9-0.195),E0=CJ.x,k0=CJ.z,h0=(QJ,a0)=>R0.some(([_J,e0,nJ,TJ])=>QJ>_J&&QJ<e0&&a0>nJ&&a0<TJ);if(!h0(z9,CJ.z))CJ.x=z9;if(!h0(CJ.x,G9))CJ.z=G9;CJ.y=W7(CJ.y+AJ*0.84*S,0.73,1.93),jJ.walk(Math.hypot(CJ.x-E0,CJ.z-k0),C.has("shift"),CJ.z<1.33&&CJ.x>1.94),R=!0}function e(){let S=W.aspect,[s,W0]=zQ(B,S);K.resize();let[x0,n0]=zQ(B,W.aspect);r0.resize(n0-W0,F?x0-s:0,S),c()}window.onresize=e;function O0(){r(),cancelAnimationFrame(P),P=D=0,clearTimeout(A)}document.addEventListener("visibilitychange",()=>document.hidden?O0():c()),aJ.addEventListener("webglcontextlost",(S)=>{S.preventDefault(),f=!0,x7(),O0(),nK(!1),i0("progressValue").textContent="",W$.textContent="Restoring the display…"}),aJ.addEventListener("webglcontextrestored",()=>{f=!1,K.restore(),e(),nK(!0)});let v=X9?25:21.5,J0=X9?0.5:0.6,a={position:W.position.clone(),quaternion:W.quaternion.clone()},N0=X9?0.72:1,q0=70,M0=0;function v0(S){if(x||n.active||S>400||S<=0||r0.state==="laptop")return;if(M=S>v?M+1:Math.max(0,M-1),w=S<v*0.82?w+1:Math.max(0,w-3),M>=8&&N0>J0)N0=Math.max(J0,N0*0.86),q0=Math.min(900,q0*1.6),w=M=0;else if(w>=q0&&N0<1)N0=Math.min(1,N0*1.12),w=M=0}function T0(S){if(P=0,OJ.reading){D=0;return}let s=h9&&K.weather.value>0&&!h7.matches;if(s){K.elapsed.value=S*0.001;let AJ=S-YJ;if(K.stormLight.value=AJ>=0&&AJ<1300?Math.sin(Math.PI*Math.sqrt(AJ/1300))**2:0,AJ>=1650&&!b0)jJ.thunder(),b0=!0;if(AJ>4100)YJ=S+14000+Math.random()*18000,b0=!1}let W0=D?S-D:16,x0=Math.min(0.066,W0*0.001);if(x){t??=S;let AJ=h7.matches||r0.busy?1:W7((S-t-440)/870,0,1);if(_0.value!==AJ)_0.value=AJ,R=!0;x=AJ<1}if(r0.busy)r0.tick(S),R=!0;else if(!l8.inert&&!OJ.open&&!q)o(x0);if(Z0&&!l8.inert&&!OJ.open&&r0.state==="walk")Z0=!1,n.open();let n0=n.active&&n.tick(S);if(Q0.tick(S))R=!0;if(Q0.channel!==M0)M0=Q0.channel,R=!0;let cJ=R&&X0.update(S);if(R){if(h9)H7();if((!W.position.equals(a.position)||!W.quaternion.equals(a.quaternion))&&E&&S-E<150)v0(S-E),K.setDetail(N0);if(a.position.copy(W.position),a.quaternion.copy(W.quaternion),!$9)K.reflect(!1);K.render(),NJ(),E=S,G=0,window.converged=!1,O=$9,R=!1}else if(!O&&S-E>=185){let AJ=K.setDetail(1),CJ=K.reflect();if(O=!0,CJ||AJ)K.render()}else if(O&&G<N&&S-E>=205){if(!G)K.seedHistory();else K.render(G,!0);G++}else if(s&&r0.state==="walk"&&!OJ.open&&window.converged){if(K.glassVisible||K.flashing)K.presentRain()}if(cJ||n0)R=!0;if(window.converged=!R&&!x&&O&&G===N,x||r0.busy||C.size||z[0]||z[1]||R)D=S,T();else if(D=0,!window.converged){let AJ=(O?205:185)-(performance.now()-E);if(AJ>1)A=setTimeout(T,AJ);else T()}else if(s&&r0.state==="walk"&&!OJ.open&&(K.glassVisible||K.weather.value===2))A=setTimeout(T,U?120:X9?45:25)}if(S8.has("night"))g();if(i(W7(parseInt(S8.get("view"))||0,0,I9.length-1)),uJ(),!$9)K.setDetail(N0),K.reflect(!1);if(K.render(),NJ(),R=!1,E=performance.now(),nK(!0),h9)sK();if(r0.preview(OJ.current),dJ.classList.toggle("locked",oJ()),TQ)dJ.classList.add("clean");window.ready=window.completeFrame=!0;let z0=()=>Q0.load(!h7.matches&&!U&&!TQ&&!$9).then(()=>{Q0.ready=!0}).catch((S)=>console.warn("Keeping the first TV channel",S));if(K.detailed)z0();else if(IJ.hidden=!Q.saveData,!Q.saveData)setTimeout(()=>k().then(z0).catch(()=>{}),200);if(S8.has("weather"))K0(S8.get("weather"))}export{sO as start};
