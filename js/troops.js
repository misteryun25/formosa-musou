// ===== 兵種：盾兵、重兵、騎兵、突擊兵、擲彈兵、旗手 =====
// hp 體力倍率｜sp 速度倍率｜cap 同時人數｜max 繪製上限｜wd 出手前搖
const TY={
 shield:{n:'盾牌兵',tip:'正面擋住普通攻擊，用重攻擊破盾',hp:1.7,sp:.86,cap:16,max:22},
 heavy:{n:'重裝兵',tip:'打不退，出手很重。看到紅圈就閃開',hp:5,sp:.74,sc:1.26,cap:6,max:9,wd:1.05},
 cav:{n:'騎兵',tip:'直線衝撞。側身閃開，再用重攻擊打下馬',hp:2.2,sp:1.5,cap:6,max:8},
 scout:{n:'突擊兵',tip:'跑得快，砍完就退，常從側面摸過來',hp:1,sp:1.6,cap:9,max:13,wd:.4},
 bomb:{n:'擲彈兵',tip:'離開地上的紅圈。擊倒他會引爆，炸到旁邊的敵兵',hp:1,sp:1,cap:6,max:9,wd:.75},
 flag:{n:'旗手',tip:'旗子附近的敵兵會變強，先打倒他',hp:2.2,sp:.95,cap:3,max:5},
};
// 各軍的特殊兵種名稱；沒有騎兵的部隊改用突擊兵
const K_NAT={shield:'木盾勇士',heavy:'大力勇士',scout:'獵人',bomb:'火把手',flag:'部落旗手'}, K_FOLK={shield:'藤牌手',heavy:'大刀壯丁',scout:'快腳',bomb:'火藥手',flag:'義旗手'}, K_HAN={shield:'藤牌兵',heavy:'重甲刀手',cav:'馬隊',bomb:'火罐手',flag:'掌旗兵'}, K_EU={shield:'持盾兵',heavy:'重甲兵',cav:'騎兵',bomb:'擲彈兵',flag:'掌旗兵'};
const K_ALL={papora:K_NAT,seediq:K_NAT,farmer:K_FOLK,rebel:K_FOLK,black:{...K_HAN,heavy:'黑旗親兵'},ming:{...K_HAN,heavy:'鐵人軍'},qing:K_HAN,vocpike:K_EU,fr:{shield:'護盾水兵',heavy:'重裝陸戰兵',scout:'輕步兵',bomb:'擲彈兵',flag:'掌旗兵'},jp:{shield:'持盾工兵',heavy:'拔刀隊',cav:'騎兵',bomb:'擲彈工兵',flag:'旗手'},ronin:{shield:'持盾浪人',heavy:'大太刀浪人',scout:'快刀浪人',bomb:'焙烙手',flag:'旗指'}};
const kitKey=g=>typeof g==='string'?g:'rebel';
function kitOf(g,ally){ const N=K_ALL[kitKey(g)]||K_FOLK,t=Object.keys(N); return {n:N,t:ally?t.filter(k=>k==='shield'||k==='cav'||k==='scout'||k==='flag'):t}; }
const typeC=new Map();
function typeLook(g,t){ const key=(typeof g==='string'?g:JSON.stringify(g))+t; if(typeC.has(key)) return typeC.get(key); const b=typeof g==='string'?TROOPS[g]:g,k=kitKey(g),nat=K_ALL[k]===K_NAT,eu=k==='vocpike'||k==='fr'||k==='jp'; let o={...b,shield:0};
 if(t==='shield') o={...o,shield:k==='ming'||k==='qing'||k==='rebel'||k==='black'?'rattan':'round',weapon:nat?'shortspear':eu?'sabre':'dao',top:shade(b.top,.86)};
 if(t==='heavy') o={...o,weapon:k==='ronin'||k==='jp'?'katana':nat?'club':'greatblade',buff:1.35,beard:2,armor:nat||k==='farmer'?0:k==='ming'?0x3a3e44:0x6a6e74,top:shade(b.top,.7),bare:nat?1:b.bare,_mk:'ov',_ts:'spear',...(k==='ming'?{hat:'plume',hatc:0x3a3e44}:{})}; if(t==='heavy'&&nat) o.top=o.skin;
 if(t==='cav') o={...o,weapon:'spear',ride:1,top:shade(b.top,1.12),cape:0};
 if(t==='scout') o={...o,weapon:k==='ronin'?'katana':'dao',hat:nat||b.hat==='pompon'?b.hat:'headband',hatc:0x2a2a30,top:shade(b.top,.6),armor:0,_mk:'da'};
 if(t==='bomb') o={...o,weapon:'club',armor:0,strap:0x5a3a22,sash:0xd87a2a,_mk:'ov',_ts:'sword'};
 if(t==='flag') o={...o,weapon:'spear',top:shade(b.top,1.2),_ts:'spear'};
 const L=dress(o); typeC.set(key,L); return L; }

// 命中：回傳傷害倍率，負數表示完全擋下
function typeHit(e,f,o){ if(e.ty==='shield'&&e.st!==3&&e.st!==4&&e.frz<=0){ const a=Math.atan2(f.x-e.x,f.z-e.z); if(o.ch||o.brk){ if(f.isHero&&!e.brk){ e.brk=1; fx.burst(e.x,e.y+1.2,e.z,8,0xd8b070,6,5,1.2); } return 1.4; } if(!e.brk&&Math.abs(angd(e.yaw,a))<1.25){ if(!f.isHero&&Math.random()<.4) return .6; e.fl=.05; e.yaw+=angd(e.yaw,a)*.5; if(f.isHero){ G.addHit(); SND.play('guard'); fx.burst(e.x+Math.sin(a)*.5,e.y+1.2,e.z+Math.cos(a)*.5,3,0xfff0c0,4,2,.8); } return -1; } } return 1; }
function typeKO(e,f){ if(e.ty==='bomb'){ const x=e.x,z=e.z,s=e.side,g=G; setTimeout(()=>{ if(G!==g||g.over) return; blast(x,z,2.9,22*g.es,s?0:1,f); },380); } if(e.ty==='flag'&&e.side===1){ if(f.isHero){ G.morale=Math.min(100,G.morale+4); G.pop('旗手倒下',e); G.item(e.x,e.z,Math.random()<.5?'food':'wine'); } for(const q of G.tr) if(q.side===1&&q!==e&&q.st<3&&dist(q,e)<9){ q.buf=0; q.st=3; q.t=.8; q.vx=q.vz=0; } } }
// 爆炸：打 by 的敵方
function blast(x,z,r,dm,by,own){ const y=world.h(x,z); fx.burst(x,y+.4,z,18,0xffa050,8,7,1.6); fx.ring(x,y,z,r,0xffc080,.5); SND.play('boom'); const F=own&&own.isHero&&by===0?own:{x,z,side:by}; for(const q of G.tr) if(q.side!==by&&q.st!==5&&Math.hypot(q.x-x,q.z-z)<r) hitTroop(q,F,{x,z,dm,kb:6,up:6,ch:1,noel:1}); if(by===1&&Math.hypot(G.hero.x-x,G.hero.z-z)<r) hurtHero({x,z},{dm:15,un:1}); }

Object.assign(Game.prototype,{
 // 回傳 true 表示這名士兵本格已處理完
 typeAI(e,dt){ const h=this.hero; if((this.fr+(e.off*9|0))%10===0){ e.buf=0; for(const q of this.tr) if(q.ty==='flag'&&q.side===e.side&&q!==e&&q.st<3&&dist(q,e)<9){ e.buf=1; break; } }
  if(e.ty!=='cav') return false; e.cd-=dt; e.ph+=dt*(e.dash>0?15:11); e.mv=0; e.st=0; let g=e.g; if((this.fr+(e.off*9|0))%12===0||!g||g.dead||g.st===5){ let b=null,bd=34; if(e.side&&!h.dead){ b=h; bd=Math.min(34,dist(h,e)*.75); if(dist(h,e)>40) b=null; } for(const q of this.tr) if(q.side!==e.side&&q.st!==5){ const d=dist(q,e); if(d<bd){ bd=d; b=q; } } e.g=g=b; }
  let tx=g?g.x:e.side?0:h.x+Math.cos(e.off)*8,tz=g?g.z:e.side?MD-13:h.z+Math.sin(e.off)*8; const b=this.bases[e.base]; if(!g&&b){ tx=b.x+Math.cos(this.t*.4+e.off)*8; tz=b.z+Math.sin(this.t*.4+e.off)*8; } const a=Math.atan2(tx-e.x,tz-e.z),d=Math.hypot(tx-e.x,tz-e.z);
  if(e.dash>0){ e.dash-=dt; const v=11.5; e.x+=Math.sin(e.yaw)*v*dt; e.z+=Math.cos(e.yaw)*v*dt; if(Math.random()<dt*14) fx.burst(e.x,e.y+.2,e.z,1,0xd8c8a0,2,2,1.4); if(!e.dh&&g&&d<1.9){ e.dh=1; const o={dm:14*(.8+this.es*.2)*(e.buf?1.3:1),kb:8,up:e.side?0:4}; if(g===h) hurtHero(e,{...o,heavy:1}); else if(g.rig) hitOfficer(g,e,o); else hitTroop(g,e,{...o,up:5}); } }
  else { const run=e.cd>1.2&&d<9; const want=run?a+PI+.5:a; e.yaw+=angd(e.yaw,want)*Math.min(1,dt*3.2); const v=d>3||run?6:2.5; e.x+=Math.sin(e.yaw)*v*dt; e.z+=Math.cos(e.yaw)*v*dt; if(g&&e.cd<=0&&d>4.5&&d<17&&Math.abs(angd(e.yaw,a))<.22){ e.dash=1.7; e.dh=0; e.cd=rnd(3.4,5.4); if(g===h) this.pop('！',e,'red'); } }
  world.clamp(e); world.push(e,.6); e.y=world.h(e.x,e.z); return true; },
 typeStrike(e,g,dm){ const h=this.hero; if(e.ty==='heavy'){ if(dist(g,e)<3.4){ const o={dm:dm*2.1,kb:7,up:4}; if(g===h) hurtHero(e,{...o,heavy:1}); else if(g.rig) hitOfficer(g,e,o); else hitTroop(g,e,o); } fx.ring(e.x+Math.sin(e.yaw)*1.6,e.y,e.z+Math.cos(e.yaw)*1.6,2.2,0xe8c890,.4); if(dist(e,h)<18) shake=Math.max(shake,.12); return true; }
  if(e.ty==='bomb'){ const x=clamp(g.x+rnd(-.8,.8),1-MW,MW-1),z=clamp(g.z+rnd(-.8,.8),1-MD,MD-1),y=world.h(x,z),m=fx.mark(x,y,z,2.7),s=e.side; fx.burst(e.x,e.y+1.8,e.z,3,0xffa050,3,4); setTimeout(()=>{ if(G!==this||this.over){ fx.unmark(m); return; } fx.drop('ball',x,y,z,.45,()=>{ fx.unmark(m); if(G!==this||this.over) return; blast(x,z,2.7,12,s,null); }); },520); return true; }
  if(e.ty==='scout'){ if(dist(g,e)<3){ const o={dm:dm*.85,kb:2}; if(g===h) hurtHero(e,o); else if(g.rig) hitOfficer(g,e,o); else hitTroop(g,e,o); } const a=Math.atan2(e.x-g.x,e.z-g.z)+rnd(-.6,.6); e.x+=Math.sin(a)*1.6; e.z+=Math.cos(a)*1.6; return true; } return false; },
 // 第一次遇到新兵種時提示打法
 tips(dt){ this.tpT=(this.tpT||5)-dt; if(this.tpT>0||this.ult||this.over) return; this.tpT=.6; for(const e of this.tr) if(e.side===1&&e.ty&&e.st<3&&!this.seen[e.ty]&&dist(e,this.hero)<14){ const k=e.ty; this.seen[k]=1; this.tpT=6; SAVE.tip=SAVE.tip||{}; if((SAVE.tip[k]||0)>=2) return; SAVE.tip[k]=(SAVE.tip[k]||0)+1; this.banner(this.kit[1].n[k]||TY[k].n,TY[k].tip,'event'); return; } },
});

// 馬匹：把奔跑動作烘成貼圖後大量繪製
class HorseBatch{ constructor(c,n){ this.n=n; this.c=0; const F=12; let S=HorseBatch.cache[c]; if(!S){ const h=new Horse(c),ms=[]; h.g.traverse(o=>{ if(o.isMesh) ms.push(o); }); const at={},ix=[]; let V=0; for(const k of ['position','normal','uv','color','kind']) at[k]=[]; for(const m of ms){ const G_=m.geometry; for(const k in at) at[k].push(G_.attributes[k].array); for(const i of G_.index.array) ix.push(i+V); V+=G_.attributes.position.count; } const g=new T.BufferGeometry(); for(const k in at){ const L=at[k].reduce((a,b)=>a+b.length,0),A=new Float32Array(L); let o=0; for(const b of at[k]){ A.set(b,o); o+=b.length; } g.setAttribute(k,new T.BufferAttribute(A,L/V)); } g.setIndex(ix);
   const W=1024,H=Math.ceil(V*F/W),P=new Float32Array(W*H*4),N=new Float32Array(W*H*4),nm=new T.Matrix3(),v=new T.Vector3(); h.v=11; for(let f=0;f<F;f++){ h.p=f/F*TAU; h.v=11; h.anim(11,1e-5); h.g.updateMatrixWorld(true); let o=f*V; for(const m of ms){ const p=m.geometry.attributes.position,q=m.geometry.attributes.normal; nm.getNormalMatrix(m.matrixWorld); for(let i=0;i<p.count;i++,o++){ v.fromBufferAttribute(p,i).applyMatrix4(m.matrixWorld); P[o*4]=v.x;P[o*4+1]=v.y;P[o*4+2]=v.z; v.fromBufferAttribute(q,i).applyMatrix3(nm).normalize(); N[o*4]=v.x;N[o*4+1]=v.y;N[o*4+2]=v.z; } } } const mt=A=>{ const t=new T.DataTexture(A,W,H,T.RGBAFormat,T.FloatType); t.minFilter=t.magFilter=T.NearestFilter; t.needsUpdate=true; return t; }; S=HorseBatch.cache[c]={g,V,P:mt(P),N:mt(N)}; for(const m of ms) m.geometry.dispose(); }
   this.mat=humanMat({skin:c},'vat'); const u=this.mat.userData; u.vP.value=S.P; u.vN.value=S.N; u.vV.value=S.V; const q=new T.InstancedBufferGeometry(); for(const k of ['position','normal','uv','color','kind']) q.setAttribute(k,S.g.attributes[k]); q.setIndex(simplify(S.g,mobile?.05:.028)); this.aF=new T.InstancedBufferAttribute(new Float32Array(n*3),3); this.aT=new T.InstancedBufferAttribute(new Float32Array(n*3),3); q.setAttribute('aF',this.aF); q.setAttribute('aT',this.aT); this.m=new T.InstancedMesh(q,this.mat,n); this.m.frustumCulled=false; this.m.count=0; scene.add(this.m); }
 begin(){ this.c=0; } add(e){ if(this.c>=this.n) return; const i=this.c++,p=((e.ph*.9/TAU)%1+1)%1*12,a=Math.floor(p); this.aF.setXYZ(i,a%12,(a+1)%12,p-a); const t=e.fl>0?.3:0; this.aT.setXYZ(i,t,t*.8,t*.5); eA.set(0,e.yaw,0); qA.setFromEuler(eA); mA.compose(vA.set(e.x,e.y,e.z),qA,vS.set(1,1,1)); this.m.setMatrixAt(i,mA); }
 end(){ this.m.count=this.c; this.m.instanceMatrix.needsUpdate=true; this.aF.needsUpdate=true; this.aT.needsUpdate=true; }
 dispose(){ scene.remove(this.m); this.m.geometry.dispose(); this.mat.dispose(); } }
HorseBatch.cache={};
class FlagBatch{ constructor(c,n){ this.n=n; this.c=0; const g=bake([cyl(.03,.035,3.6,0x5a3422,[0,1.8,0]),...Array.from({length:7},(_,i)=>box(.24,1.15,.03,i===3?0xf0d890:c,[.14+i*.23,3.0-i*.012,Math.sin(i*.9)*.09],[0,Math.cos(i*.9)*.34,0])),sph(.07,0xd8a840,[0,3.64,0])]); this.m=new T.InstancedMesh(g,toonMat,n); for(let i=0;i<n;i++) this.m.setColorAt(i,new T.Color(0xffffff)); this.m.frustumCulled=false; this.m.count=0; scene.add(this.m); }
 begin(){ this.c=0; } add(e){ if(this.c>=this.n) return; const s=Math.sin(e.yaw),c=Math.cos(e.yaw); eA.set(0,e.yaw+Math.sin(performance.now()*.003+e.off)*.22,e.st===4||e.st===3?.5:0); qA.setFromEuler(eA); mA.compose(vA.set(e.x-c*.3-s*.05,e.y+.1,e.z+s*.3-c*.05),qA,vS.set(1,1,1)); this.m.setMatrixAt(this.c++,mA); }
 end(){ this.m.count=this.c; this.m.instanceMatrix.needsUpdate=true; } dispose(){ scene.remove(this.m); this.m.geometry.dispose(); } }
