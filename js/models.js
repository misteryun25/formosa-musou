// ===== 模型：人物、士兵、野獸、場景道具（全部用程式捏出來）=====
const T = THREE, PI = Math.PI;
const toonRamp = (()=>{ const t=new T.DataTexture(new Uint8Array([120,120,120, 190,190,190, 255,255,255, 255,255,255]),4,1,T.RGBFormat); t.minFilter=t.magFilter=T.NearestFilter; t.needsUpdate=true; return t; })();
const toonMat = new T.MeshToonMaterial({vertexColors:true, gradientMap:toonRamp});
const outlineMat = new T.ShaderMaterial({side:T.BackSide,uniforms:{w:{value:.017}},vertexShader:'uniform float w;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position+normal*w,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(.05,.05,.07,1.);}'});

const _c=new T.Color(), _m=new T.Matrix4(), _q=new T.Quaternion(), _e=new T.Euler();
// 一個零件 = [幾何, 顏色, 位置, 旋轉, 縮放]
function P(g,c,p,r,s){ return {g,c,p:p||[0,0,0],r:r||[0,0,0],s:s||[1,1,1]}; }
const box=(w,h,d,c,p,r,s)=>P(new T.BoxGeometry(w,h,d),c,p,r,s);
const cyl=(a,b,h,c,p,r,s,n)=>P(new T.CylinderGeometry(a,b,h,n||10),c,p,r,s);
const sph=(a,c,p,r,s,n)=>P(new T.SphereGeometry(a,n||12,Math.max(6,(n||12)*.7|0)),c,p,r,s);
const con=(a,h,c,p,r,s,n)=>P(new T.ConeGeometry(a,h,n||10),c,p,r,s);
const rock=(a,c,p,r,s)=>{ const g=new T.IcosahedronGeometry(a,a>3?4:2),q=g.attributes.position,k=(p?p[0]*3+p[1]:0)+a; for(let i=0;i<q.count;i++){ const x=q.getX(i)/a,y=q.getY(i)/a,z=q.getZ(i)/a,n=1+.17*Math.sin(x*3.1+k)*Math.cos(z*2.7+k)+.1*Math.sin(y*6+x*4+k)+.05*Math.sin(z*13+y*11); q.setXYZ(i,q.getX(i)*n,q.getY(i)*n,q.getZ(i)*n); } g.computeVertexNormals(); const o=P(g,c,p,r,s); o.k=12; return o; };
function bake(list,tx){
  const pos=[],nor=[],col=[],tex=[];
  for(const o of list){ if(!o) continue;
    const g=o.g.index?o.g.toNonIndexed():o.g;
    _m.compose(new T.Vector3(...o.p),_q.setFromEuler(_e.set(...o.r)),new T.Vector3(...o.s));
    g.applyMatrix4(_m); _c.setHex(o.c);
    const a=g.attributes.position.array,n=g.attributes.normal.array;
    for(let i=0;i<a.length;i++){pos.push(a[i]);nor.push(n[i]);}
    for(let i=0;i<a.length/3;i++){ col.push(_c.r,_c.g,_c.b); if(tx) tex.push(o.k||0); }
    g.dispose();
  }
  const b=new T.BufferGeometry();
  b.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  b.setAttribute('normal',new T.Float32BufferAttribute(nor,3));
  b.setAttribute('color',new T.Float32BufferAttribute(col,3));
  if(tx) b.setAttribute('tex',new T.Float32BufferAttribute(tex,1));
  return b;
}

// ---- 武器：握點在原點，刃沿 +Y ----
function weaponParts(w){
  const st=0xdfe6ea, wd=0x6b4326;
  switch(w){
    case 'spear': return [cyl(.022,.022,2.3,wd,[0,.35,0]),con(.06,.34,st,[0,1.66,0],0,[1,1,.35],6),cyl(.05,.02,.14,0xc8321f,[0,1.44,0])];
    case 'stonespear': return [cyl(.024,.028,2.1,wd,[0,.3,0]),con(.075,.32,0x6f7470,[0,1.48,0],0,[1,1,.4],5),cyl(.036,.036,.14,0xd8c49a,[0,1.3,0])];
    case 'guandao': return [cyl(.026,.026,2.1,0x3a2620,[0,.3,0]),box(.2,.78,.03,st,[.05,1.66,0]),con(.11,.3,st,[.02,2.18,0],[0,0,.15],[1,1,.15],4),box(.14,.05,.07,0xc9a24a,[0,1.28,0]),con(.07,.18,0xc8321f,[0,1.18,0],[PI,0,0])];
    case 'paiwan': return [cyl(.03,.026,.34,wd,[0,0,0]),box(.085,.86,.024,st,[0,.6,0]),con(.043,.14,st,[0,1.09,0],0,[1,1,.3],4),box(.13,.04,.06,0xd3382c,[0,.17,0]),sph(.04,0xffb84a,[0,-.18,0])];
    case 'dao': return [cyl(.024,.024,.26,0x4a2a1e,[0,-.02,0]),box(.09,.74,.022,st,[.01,.5,0]),con(.05,.16,st,[.0,.94,0],[0,0,.2],[1,1,.25],4),cyl(.075,.075,.03,0xc9a24a,[0,.12,0]),box(.05,.2,.02,0xb5281c,[0,-.24,0])];
    case 'sword': return [cyl(.022,.022,.26,0x23302c,[0,-.02,0]),box(.066,.92,.022,0xeef4f6,[0,.6,0]),con(.036,.14,0xeef4f6,[0,1.12,0],0,[1,1,.3],4),box(.17,.045,.05,0xe6c265,[0,.13,0]),box(.03,.26,.03,0xb5281c,[0,-.28,0])];
    case 'katana': return [cyl(.022,.022,.32,0x1a1a20,[0,-.04,0]),box(.045,.95,.018,0xeef4f6,[0,.62,.0],[0,0,-.03]),cyl(.06,.06,.02,0xc9a24a,[0,.14,0])];
    case 'sabre': return [cyl(.022,.022,.22,0x1a1a20,[0,0,0]),box(.05,.82,.018,0xeef4f6,[0,.55,0],[0,0,-.05]),P(new T.TorusGeometry(.08,.014,6,10,PI),0xd8b04a,[.02,.02,0],[0,0,-PI/2])];
    case 'rapier': return [cyl(.02,.02,.22,0x1a1a20,[0,0,0]),cyl(.007,.017,1.15,0xeef4f6,[0,.68,0]),P(new T.TorusGeometry(.08,.014,6,12),0xd8b04a,[0,.1,0],[PI/2,0,0])];
    case 'musket': return [box(.06,.5,.09,wd,[0,-.18,-.02],[.12,0,0]),cyl(.02,.024,1.3,0x3a3e44,[0,.6,.015]),box(.045,1.0,.045,wd,[0,.42,-.015]),con(.018,.34,st,[0,1.4,.02])];
    case 'bow': return [P(new T.TorusGeometry(.62,.02,6,16,PI*.9),wd,[-.42,0,0],[0,0,-PI*.45]),cyl(.004,.004,1.22,0xf0f0f0,[-.3,0,0])];
    case 'pudao': return [cyl(.026,.026,1.7,0x6b4326,[0,.2,0]),box(.15,.72,.025,st,[.03,1.38,0]),con(.1,.3,st,[-.0,1.86,0],[0,0,.25],[1,1,.15],4),cyl(.06,.06,.05,0xb08a3a,[0,1.02,0])];
    case 'greatblade': return [cyl(.03,.03,1.1,0x4a2a1e,[0,.0,0]),box(.2,.85,.03,st,[.05,.95,0],[0,0,-.06]),con(.15,.42,st,[.03,1.52,0],[0,0,.22],[1,1,.12],4),cyl(.1,.1,.04,0xc9a24a,[0,.53,0]),box(.05,.22,.03,0xb5281c,[0,-.6,0])];
    case 'trident': return [cyl(.024,.024,2.0,0x4a2a1e,[0,.3,0]),con(.055,.4,st,[0,1.5,0],0,[1,1,.35],6),...[-1,1].flatMap(q=>[P(new T.TorusGeometry(.17,.022,5,10,PI*.8),st,[q*.17,1.42,0],[0,0,q>0?-PI*.9:PI*.1],[1,1,.6])]),cyl(.05,.05,.05,0xc9a24a,[0,1.26,0]),con(.07,.22,0xc8281e,[0,1.12,0],[PI,0,0])];
    case 'bamboopole': return [cyl(.034,.036,2.3,0x8aa83a,[0,.3,0]),...[-.6,-.1,.4,.9,1.35].map(y=>cyl(.04,.04,.03,0x5f7a24,[0,y,0]))];
    case 'ironstaff': return [cyl(.034,.034,2.2,0x4a4e54,[0,.3,0]),cyl(.044,.044,.3,0x8a9098,[0,1.28,0]),cyl(.044,.044,.3,0x8a9098,[0,-.68,0])];
    case 'carbine': return [box(.055,.4,.08,wd,[0,-.14,-.02],[.12,0,0]),cyl(.018,.022,.95,0x3a3e44,[0,.45,.015]),box(.04,.6,.045,wd,[0,.26,-.015])];
    case 'pistol': return [box(.05,.2,.06,wd,[0,0,-.02],[.5,0,0]),cyl(.02,.024,.46,0x4a4e54,[0,.26,.05]),box(.04,.3,.04,wd,[0,.2,.025])];
    case 'fan': return Array.from({length:9},(_,i)=>box(.075,.44,.006,i%2?0xf2ead8:0xe0d4b8,[Math.sin((i-4)*.19)*.26,Math.cos((i-4)*.19)*.26,i*.003],[0,0,-(i-4)*.19]));
    case 'shortspear': return [cyl(.022,.022,1.5,wd,[0,.2,0]),con(.055,.34,0xd8a84a,[0,1.1,0],0,[1,1,.35],6)];
    case 'mace': return [cyl(.03,.03,1.3,wd,[0,.1,0]),sph(.16,0x5a5e64,[0,.85,0]),...Array.from({length:12},(_,i)=>con(.03,.12,0x9aa0a6,[Math.sin(i*2.4)*Math.sqrt(1-((i/5.5-1)**2))*.19,.85+(i/5.5-1)*.19,Math.cos(i*2.4)*Math.sqrt(Math.max(0,1-((i/5.5-1)**2)))*.19],[0,0,0],0,4))];
    case 'light': return [cyl(.034,.034,.32,0x3a3e46,[0,-.02,0]),cyl(.05,.05,.03,0xb8c0c8,[0,.14,0]),cyl(.036,.03,1.1,0x9af4ff,[0,.72,0]),sph(.032,0x9af4ff,[0,1.27,0],0,0,8)];
    case 'club': return [cyl(.06,.03,.9,wd,[0,.4,0])];
  }
  return [];
}
