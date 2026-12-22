const any=()=>new Proxy(function(){}, {get:(t,k)=>k===Symbol.toPrimitive?()=>0:(k in t&&k!=='length'&&k!=='name'?t[k]:any()),apply:()=>any(),construct:()=>any(),set:()=>true});
const C=class{constructor(){return new Proxy(this,{get:(t,k)=>k in t?t[k]:(k==='position'||k==='rotation'||k==='shadow'||k==='target'||k==='domElement'||k==='style')?any():any(),set:(t,k,v)=>{t[k]=v;return true}})}};
export const Scene=C,WebGLRenderer=C,PerspectiveCamera=C,Vector3=C,HemisphereLight=C,DirectionalLight=C,Mesh=C,PlaneGeometry=C,ShadowMaterial=C,MeshStandardMaterial=C,BoxGeometry=C,Group=C,CanvasTexture=C,BufferGeometry=C,Float32BufferAttribute=C,LineSegments=C,LineBasicMaterial=C,CylinderGeometry=C,CurvePath=C,LineCurve3=C,QuadraticBezierCurve3=C,TubeGeometry=C,Raycaster=C,Vector2=C,Color=C,SphereGeometry=C,AmbientLight=C,PointLight=C;
export const DoubleSide=2;
export const RepeatWrapping=1,SRGBColorSpace='s';
export const OrbitControls=C,RoundedBoxGeometry=C,CSS2DRenderer=C,CSS2DObject=C;
