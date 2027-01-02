// ===== 手機設定：鏡頭跟隨、按鈕大小與左右手、畫質、震動 =====
const MB=SAVE.m={q:3,cam:1,btn:1,left:0,vib:1,...(SAVE.m||{})}; // q：0 流暢 1 標準 2 精緻 3 自動
let mLow=false; // 自動模式：降過解析度仍不順時，減少士兵與草叢
const mq=()=>MB.q===3?(mLow?0:1):MB.q;
const vib=n=>{ if(mobile&&MB.vib&&navigator.vibrate) try{ navigator.vibrate(n); }catch(e){} };
function mApply(){ const b=document.body,po=innerWidth<innerHeight; b.classList.toggle('lefty',!!MB.left); b.style.setProperty('--k',Math.min([.88,1,1.16][MB.btn],po?(innerWidth-150)/246:Math.max(.8,(innerHeight-184)/188)).toFixed(3)); if(!mobile) return; const d=devicePixelRatio||1,t=[Math.min(d,1),Math.min(d,1.5),Math.min(d,2)][mq()]; if(MB.q!==3||mLow&&PR>t){ PR=t; R3.setPixelRatio(PR); size(); } mGrass(); }
function mGrass(){ if(mobile&&world&&world.g) world.g.traverse(o=>{ if(o.isInstancedMesh&&o.material===grassMat) o.visible=mq()>0; }); }
window.slowDown=f=>{ if(mobile&&MB.q===3&&!mLow&&PR<=.9&&f<28){ mLow=true; mApply(); } };
if(mobile){
 const tr0=Game.prototype.troop; Game.prototype.troop=function(...a){ if(this.tr.length>=[58,82,100][mq()]) return; return tr0.apply(this,a); };
 const cm0=Game.prototype.camera,wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
 Game.prototype.camera=function(dt){ const h=this.hero; if(!this.over&&!this.ult&&!h.dead){
   if(this.rec!==undefined){ const d=wrap(this.rec-cyaw.v); cyaw.v+=d*Math.min(1,dt*9); if(Math.abs(d)<.03||this.look>0) this.rec=undefined; }
   else if(MB.cam&&!(this.look>0)){ let t=null,bd=1e9; if(h.mv){ for(const e of this.of) if(e.side===1&&!e.dead){ const d=dist(e,h)-5; if(d<9&&d<bd){ bd=d; t=e; } } for(const e of this.tr) if(e.side===1&&e.st!==5){ const d=dist(e,h); if(d<8&&d<bd){ bd=d; t=e; } } }
    if(t){ const d=wrap(Math.atan2(t.x-h.x,t.z-h.z)+Math.PI-cyaw.v),o=Math.abs(d)-.55; if(o>0) cyaw.v+=Math.sign(d)*Math.min(o,2.1*dt); }
    else if(touch.my>-.35&&Math.hypot(touch.mx,touch.my)>.4&&!h.mv){ cyaw.v+=wrap(h.yaw+Math.PI-cyaw.v)*Math.min(1,dt*.9); } } }
  cm0.call(this,dt); };
 // 右半邊點兩下：鏡頭轉到武將背後
 let lt=0,lx=0,ly=0; cv.addEventListener('pointerdown',e=>{ if(screen!=='play'||e.pointerType==='mouse'||!G) return; const side=MB.left?e.clientX<innerWidth*.55:e.clientX>innerWidth*.45; if(!side) return; if(e.timeStamp-lt<300&&Math.hypot(e.clientX-lx,e.clientY-ly)<44){ G.rec=G.hero.yaw+Math.PI; G.look=0; lt=0; } else { lt=e.timeStamp; lx=e.clientX; ly=e.clientY; } });
 const hh0=hurtHero; hurtHero=function(f,o){ const a=G&&G.hero.hp; hh0(f,o); if(G&&G.hero.hp<a) vib(22); };
 $('bU').addEventListener('pointerdown',()=>{ if(G&&G.mus>=100) vib([30,40,60]); }); $('bA').addEventListener('pointerdown',()=>vib(8)); $('bC').addEventListener('pointerdown',()=>vib(12));
 // 進入戰場：保持螢幕不關、套用畫質、提示橫放
 const sw0=setWorld; setWorld=function(st){ sw0(st); mGrass(); };
 let wl=null; const wake=async()=>{ try{ if(navigator.wakeLock&&!wl){ wl=await navigator.wakeLock.request('screen'); wl.addEventListener('release',()=>wl=null); } }catch(e){} };
 const st0=start; start=function(){ wake(); st0(); if(!MB.hint&&innerWidth<innerHeight){ let n=0; const w=setInterval(()=>{ if(++n>60) return clearInterval(w); if(G&&playing&&!paused&&G.t>5){ clearInterval(w); MB.hint=1; store(); G.banner('橫放手機','視野更寬，敵人看得更清楚','good'); } },500); } };
 document.addEventListener('visibilitychange',()=>{ if(document.hidden){ if(screen==='play'&&playing&&G&&!G.over) pause(true); } else if(G&&!G.over) wake(); });
 addEventListener('orientationchange',()=>{ for(const t of [60,300,700]) setTimeout(()=>{ size(); mApply(); },t); }); addEventListener('resize',mApply);
 for(const n of ['gesturestart','gesturechange']) document.addEventListener(n,e=>e.preventDefault(),{passive:false}); document.addEventListener('contextmenu',e=>e.preventDefault());
 const sa=navigator.standalone||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches; if(sa) document.body.classList.add('pwa');
}
// 手機切到背景太久，繪圖資源可能被系統收回
cv.addEventListener('webglcontextlost',e=>{ e.preventDefault(); if(screen==='play') pause(true); const d=document.createElement('div'); d.id='lost'; d.innerHTML='<div class="box"><h2>畫面中斷了</h2><p>手機收回了繪圖資源。重新載入後，已完成的進度都還在，這一場要重打。</p><button class="main">重新載入</button></div>'; d.querySelector('button').onclick=()=>location.reload(); document.body.append(d); });
// 設定面板
const msetHtml=()=>{ const row=(t,k,o,n='')=>`<p>${t}</p><div class="seg">${o.map(([v,l])=>`<button data-a="mset" data-v="${k}:${v}" class="${MB[k]===v?'on':''}">${l}</button>`).join('')}</div>${n?`<small>${n}</small>`:''}`; return row('畫質','q',[[3,'自動'],[0,'流暢'],[1,'標準'],[2,'精緻']],'會卡或手機發燙時，選「流暢」。')+row('鏡頭自動跟隨','cam',[[1,'開啟'],[0,'關閉']],'攻擊時自動轉向附近敵人。在鏡頭那一側點兩下，也能轉到武將背後。')+row('按鈕大小','btn',[[0,'小'],[1,'中'],[2,'大']])+row('慣用手','left',[[0,'搖桿在左'],[1,'搖桿在右']])+(navigator.vibrate?row('震動','vib',[[1,'開啟'],[0,'關閉']]):''); };
if(mobile){
 const h0=UI.help,p0=UI.pause; UI.help=function(){ return h0.call(this).replace('<section><h3>按鍵</h3>',`<section><h3>手機設定</h3>${msetHtml()}</section><section><h3>按鍵</h3>`); };
 UI.pause=function(){ return UI.pm?`<div class="box mset"><h2>手機設定</h2>${msetHtml()}<button class="main" data-a="mback">完成</button></div>`:p0.call(this).replace('<button data-a="snd"','<button data-a="mopen">手機設定</button><button data-a="snd"'); };
 const re=()=>{ const m=$('menu'),y=m.scrollTop; m.innerHTML=UI[screen](); m.scrollTop=y; };
 ACT.mset=v=>{ const [k,x]=v.split(':'); MB[k]=+x; if(k==='q'){ mLow=false; if(+x===3){ PR=Math.min(devicePixelRatio||1,1.5); R3.setPixelRatio(PR); size(); } } store(); mApply(); if(k==='vib') vib(30); re(); }; ACT.mopen=()=>{ UI.pm=1; re(); }; ACT.mback=()=>{ UI.pm=0; re(); };
 const pz=pause; pause=function(v){ UI.pm=0; pz(v); };
}
mApply();
