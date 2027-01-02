// ===== 民國篇（1945 以後）：兵器、軍帽、兵種、武將與四場戰役 =====
ERAS.push(['民國時期','1945–1958','戰後衝突與海峽戰火']);
Object.assign(CAMP,{roc:['中華民國國軍',0x6a9ad8],pla:['中國人民解放軍',0xd8584a]});
// ---- 兵器 ----
{ const base=weaponMk; weaponMk=function(m,n,b){ const w=only(b),B=BIND[b],O=(x=0,y=0,z=0,rx=0,ry=0,rz=0,s=1)=>MX(B[0],B[1],B[2]).multiply(MX(x,y,z,rx,ry,rz,s)),P=(x,y,z)=>[B[0]+x,B[1]+y,B[2]+z],wd=0x6a4022,ir=0x3c4248,st=0xc9d2d8; const tube=(x,y0,y1,r,c,k=KD.steel,n_=12)=>m.sweep([P(x,y0,0),P(x,(y0+y1)/2,0),P(x,y1,0)],[r],{c,k,w,n:n_,sub:2,up:[0,0,1]}),bx=(x,y,z,a,h,d,c,k=KD.steel,rz=0)=>m.geo(new T.BoxGeometry(a,h,d),O(x,y,z,0,0,rz),c,k,w);
  switch(n){
   case 'smg': tube(.02,.08,.34,.022,ir); tube(.02,.34,.6,.0115,ir); m.lathe([[.014,-.014],[.02,0],[.014,.014]],12,O(.02,.58,0),ir,KD.steel,w); for(const y of [.38,.42,.46,.5]) m.lathe([[.012,-.006],[.019,0],[.012,.006]],12,O(.02,y,0),0x50585e,KD.steel,w); bx(.09,.25,0,.15,.032,.022,0x2c3036,KD.steel,-.06); m.sweep([P(.0,.1,0),P(-.03,-.02,0),P(-.055,-.2,0),P(-.075,-.3,0)],[[.02,.016],[.018,.015],[.028,.016],[.034,.016]],{c:wd,k:KD.wood,w,n:9,up:[0,0,1]}); m.sweep([P(-.0,.1,0),P(-.05,.07,0),P(-.08,.06,0)],[.014,.013],{c:wd,k:KD.wood,w,n:7,up:[0,0,1]}); break;
   case 'mg': tube(.02,.1,.34,.03,ir); tube(.02,.34,.92,.0135,ir); tube(-.012,.34,.74,.009,0x50585e); m.geo(new T.CylinderGeometry(.095,.095,.05,22),O(-.1,.22,0,Math.PI/2,0,0),0x2e3338,KD.steel,w); for(const s of [-1,1]) m.sweep([P(.03,.78,0),P(.13,.7,s*.07),P(.2,.66,s*.1)],[.0065],{c:ir,k:KD.steel,w,n:6}); m.lathe([[.014,-.02],[.026,.0],[.024,.03],[.014,.04]],12,O(.02,.9,0),ir,KD.steel,w); m.sweep([P(.0,.12,0),P(-.02,0,0),P(-.05,-.2,0),P(-.06,-.32,0)],[[.024,.018],[.018,.016],[.03,.018],[.038,.018]],{c:wd,k:KD.wood,w,n:9,up:[0,0,1]}); break;
   case 'rifle': base(m,'carbine',b); m.blade([[-.006,.006,.6],[-.016,.016,.66,1],[-.014,.014,.9,.8],[-.001,.001,1.0,.3]],.006,O(.02,0,0),st,KD.blade,w); break;
   case 'bazooka': m.lathe([[.05,-.36],[.056,-.36],[.056,-.3],[.05,-.28],[.05,.86],[.072,.94],[.066,.94],[.044,.84],[.044,-.36]],22,O(.05,.06,0),0x4a5238,KD.steel,w); for(const y of [.0,.34,.62]) m.lathe([[.05,-.012],[.056,0],[.05,.012]],20,O(.05,y,0),0x353b2a,KD.steel,w); bx(-.03,.0,0,.12,.03,.026,wd,KD.wood,.2); bx(-.03,.36,0,.12,.028,.026,wd,KD.wood,.1); bx(-.05,-.16,0,.1,.13,.03,wd,KD.wood); m.lathe([[.001,.1],[.02,.05],[.04,-.02],[.04,-.05]],18,O(.05,1.0,0),0x8a3a22,KD.steel,w); break;
   case 'grenade': tube(0,-.1,.13,.0145,wd,KD.wood); m.lathe([[.001,-.065],[.034,-.06],[.036,-.05],[.036,.05],[.032,.062],[.001,.064]],18,O(0,.19,0),0x4a5040,KD.steel,w); m.lathe([[.014,-.01],[.018,0],[.014,.01]],12,O(0,-.1,0),0xb89850,KD.gold,w); break;
   case 'gbelt': for(let i=0;i<3;i++){ const a=(i-1)*.3; m.sweep([P(Math.sin(a)*.02,-.06,i*.012),P(Math.sin(a)*.14,.12,i*.012)],[.012],{c:wd,k:KD.wood,w,n:8,sub:1}); m.ball(...P(Math.sin(a)*.18,.17,i*.012),.036,0x4a5040,KD.steel,w,[1,1.5,1],10); } break;
   case 'horn': m.lathe([[.018,-.02],[.024,.0],[.026,.05],[.045,.16],[.085,.28],[.14,.37],[.146,.37],[.09,.275],[.05,.155],[.032,.05],[.03,-.02]],28,O(0,.08,0),(u,v)=>v>.62&&v<.74?0xc8281e:0xd8d4c4,KD.steel,w); m.sweep([P(-.02,.1,0),P(-.07,.1,0),P(-.075,.2,0),P(-.045,.24,0)],[.009],{c:0x3a3e44,k:KD.steel,w,n:7,up:[0,0,1]}); break;
   case 'auto': bx(.018,.1,0,.034,.2,.026,0x2a2e33); bx(.022,.235,0,.02,.09,.018,0x3a4046); bx(-.03,.0,0,.1,.046,.026,wd,KD.wood,.25); m.sweep([P(.0,.07,0),P(-.03,.075,0),P(-.034,.035,0),P(-.012,.02,0)],[.004],{c:0x2a2e33,k:KD.steel,w,n:6}); bx(.038,.02,0,.014,.02,.012,0x50585e); break;
   case 'sniper': base(m,'musket',b); tube(.045,.0,.3,.0125,0x22262a); for(const y of [.0,.3]) m.lathe([[.012,-.02],[.019,-.014],[.019,.014],[.012,.02]],14,O(.045,y,0),0x22262a,KD.steel,w); for(const y of [.08,.22]) bx(.03,y,0,.02,.016,.014,0x22262a); break;
   case 'binoc': for(const q of [-1,1]) m.lathe([[.001,-.05],[.018,-.05],[.02,0],[.027,.06],[.03,.08],[.026,.08],[.001,.07]],16,O(0,.08,q*.032),0x24282a,KD.leather,w); bx(0,.08,0,.014,.05,.04,0x24282a); break;
   case 'flamer': tube(.02,-.05,.62,.02,ir); tube(-.02,.1,.5,.012,0x6a5a34); m.lathe([[.02,-.05],[.034,.0],[.03,.06],[.02,.07]],16,O(.02,.64,0),0x24282c,KD.steel,w); m.lathe([[.001,.1],[.014,.05],[.02,0]],10,O(.02,.72,0),0xffa030,KD.silk,w); bx(-.03,.0,0,.1,.028,.024,wd,KD.wood,.2); bx(-.04,.3,0,.1,.028,.024,wd,KD.wood,.1); m.sweep([P(.0,-.06,0),P(-.05,-.16,.02),P(-.16,-.2,.04),P(-.26,-.1,.0)],[.014],{c:0x1e1e20,k:KD.leather,w,n:7,up:[0,0,1]}); break;
   case 'mortar': m.lathe([[.045,-.3],[.052,-.3],[.052,.5],[.06,.52],[.06,.56],[.046,.56],[.044,-.28]],22,O(.04,.06,0),0x4a5238,KD.steel,w); m.ball(...P(.04,-.26,0),.055,0x343a2a,KD.steel,w); for(const q of [-1,1]) m.sweep([P(.04,.4,0),P(.14,.2,q*.08),P(.22,-.02,q*.14)],[.011],{c:0x343a2a,k:KD.steel,w,n:7}); bx(-.02,.02,0,.1,.03,.026,wd,KD.wood); bx(-.02,.32,0,.1,.03,.026,wd,KD.wood); break;
   case 'papers': for(let i=0;i<5;i++){ const a=(i-2)*.24; m.geo(new T.BoxGeometry(.1,.15,.0018),O(Math.sin(a)*.13,.03+Math.cos(a)*.11,i*.004,0,0,-a),i%2?0xf6f0de:0xe8dfc4,KD.cloth,w); for(const q of [-.03,0,.03]) m.geo(new T.BoxGeometry(.07,.006,.0024),O(Math.sin(a)*(.13+q),.03+Math.cos(a)*(.11+q),i*.004+.0004,0,0,-a),0x3a3430,KD.cloth,w); } break;
   default: base(m,n,b); } }; }
// ---- 軍帽 ----
{ const h0=hatMk; hatMk=function(m,L,F){ if(!['m1','softcap','fedora','bare'].includes(L.hat)) return h0(m,L,F); const H=only(4),h=L.hair||0x15110f,c=L.hatc||0x555c40,el=[1,1,1.18],q=m.q<1?18:40,at=(y,t=0)=>MX(0,y,-.004,t,0,0,el); if(L.hat==='bare') return hairShell(m,F,h,{th:.013}); hairShell(m,F,h,{th:.007});
  if(L.hat==='m1'){ m.lathe([[.1,-.014],[.128,-.02],[.133,-.014],[.124,.006],[.121,.03],[.108,.066],[.078,.096],[.04,.11],[.001,.114]],q,at(1.762,-.05),(u,v)=>c,KD.steel,H); m.lathe([[.123,.004],[.127,.011],[.123,.018]],q,at(1.762,-.05),shade(c,.7),KD.cloth,H); m.sweep([[-.098,1.752,.01],[-.088,1.66,.045],[-.03,1.578,.088],[.03,1.578,.088],[.088,1.66,.045],[.098,1.752,.01]],[[.007,.002]],{c:0x6a5a3a,k:KD.leather,w:H,n:5}); if(L.badge_) m.lathe([[.001,.006],[.013,.004],[.015,0]],14,MX(0,1.795,.126,Math.PI/2-.35),L.badge_,KD.gold,H); }
  else if(L.hat==='softcap'){ m.lathe([[.099,-.014],[.104,-.008],[.105,.02],[.109,.044],[.1,.06],[.06,.066],[.001,.066]],q,at(1.768,-.05),c,KD.cloth,H,(a,t)=>.0022*Math.sin(a*6)*t); m.loft({R:[[1.756,.094,.108,0,.004],[1.74,.106,.156,0,.004]],a0:-.9,a1:.9,n:m.q<1?8:20,sub:2,c:shade(c,.9),k:KD.cloth,w:H}); m.lathe([[.001,.006],[.012,.004],[.014,0]],5,MX(0,1.787,.122,Math.PI/2-.1),L.badge_||0xd0281e,KD.gold,H); }
  else { m.lathe([[.1,-.006],[.15,-.012],[.172,-.004],[.172,.002],[.15,-.004],[.103,.006],[.102,.05],[.09,.082],[.05,.078],[.001,.07]],q,at(1.768,-.07),c,KD.cloth,H); m.lathe([[.104,.004],[.107,.014],[.103,.026]],q,at(1.768,-.07),0x1c1a1a,KD.silk,H); } }; }
// ---- 戰法 ----
PJ.nade={v:17,life:.62,dm:.3,k:'nade',ex:3,xd:1.8,vy:4.6}; PJ.page={v:22,life:.55,dm:.55,k:'page',p:3}; PJ.sonic={v:20,life:.55,dm:.65,wave:1,p:9,rad:1.3,s:.7};
Object.assign(KF,{gn:KF.tw,gm:KF.tw,pg:KF.tl,pw:KF.tl,hs:KF.fn,hw:KF.fw});
Object.assign(MOV,{gn:{...MOV.tw,d:.58,pj:'nade'},gm:{...MOV.tv,pj:'nade',n:3},pg:{...MOV.tl,pj:'page',n:2},pw:{...MOV.tc,pj:'page',n:7},hs:{...MOV.fn,pj:'sonic'},hw:{...MOV.fw,rally:1}});
Object.assign(NMX,{gn:'投彈',gm:'三連投彈',pg:'擲狀',pw:'狀紙飛散',hs:'呼喊',hw:'號召群眾'});
Object.assign(KF,{pt:KF.dp,fl2:KF.gt,fv:KF.gv}); PJ.fire={v:13,life:.42,dm:.5,k:'fire',p:9,rad:1.1};
Object.assign(MOV,{pt:{...MOV.dp,T:[.26]},fl2:{...MOV.gt,pj:'fire'},fv:{...MOV.gv,pj:'fire',n:3}}); Object.assign(NMX,{pt:'手槍射擊',fl2:'噴火',fv:'火牆'});
Object.assign(STYLE,{
 rifle:{rig:'gun',r:3.5,sp:1.02,dm:1.02,gun:1,N:['sh','th','sh','sr','sh','sp'],C:['sv','up','sv','sw','qu','sv']},
 flamer:{rig:'gun',r:3,sp:.94,dm:.7,gun:1,N:['fl2','sr','fl2','fl2','ov','fl2'],C:['fv','up','fv','sw','qu','fv']},
 mortar:{rig:'gun',r:3.2,sp:.86,dm:1.3,gun:1,N:['cn','sr','cn','ov','cn','sp'],C:['cm','up','cm','sw','qu','cm']},
 caller:{rig:'dual',r:2.9,sp:1.14,dm:1.05,gun:1,N:['pt','pt','sr','pt','sp','pt'],C:['cm','up','cm','da','qu','cm']},
 smg:{rig:'gun',r:3.1,sp:1.1,dm:.56,gun:1,N:['gt','sr','gt','gt','ov','sp'],C:['gv','up','fl','da','gv','qu']},
 grenade:{rig:'sword',r:3,sp:1.08,dm:.98,gun:1,N:['gn','sl','gn','sr','gn','sp'],C:['gm','up','gm','da','qu','gm']},
 horn:{rig:'dual',r:3,sp:1.14,dm:.95,gun:1,N:['pt','hs','pt','sr','pt','hs'],C:['hw','up','hw','sw','qu','hw']},
 law:{rig:'fist',r:2.8,sp:1.3,dm:.92,gun:1,N:['pg','p2','kk','pg','p2','kk'],C:['pw','pu','pf','pw','qu','ps']}});
{ const mat=fx.xmat,w=()=>[[0,1]],mk=f=>{ const m=new Mk(1); f(m); const q=m.build(); for(const k of ['skinIndex','skinWeight','kind']) q.deleteAttribute(k); return q; },X={fire:mk(m=>{ m.ball(0,0,0,.34,0xffa028,0,w,[1,1,1.3],8); m.ball(.12,.14,-.2,.24,0xff6a18,0,w,[1,1,1],8); m.ball(-.14,.06,-.28,.2,0xffe070,0,w,[1,1,1],8); }),nade:mk(m=>{ m.sweep([[0,0,-.24],[0,0,.06]],[.032],{c:0x7a4a28,w,n:6,sub:1}); m.ball(0,0,.16,.085,0x4a5040,0,w,[1,1,1.5],8); }),page:mk(m=>{ m.geo(new T.BoxGeometry(.3,.015,.42),null,0xf4eeda,0,w); for(const z of [-.12,-.04,.04,.12]) m.geo(new T.BoxGeometry(.2,.021,.02),MX(0,0,z),0x3a3430,0,w); })}; for(const k in X){ const m=new T.InstancedMesh(X[k],mat,40); m.frustumCulled=false; m.count=0; scene.add(m); fx.xs[k]=m; } }
// ---- 兵種 ----
Object.assign(TROOPS,{
 roc:{skin:0xdcae84,hat:'m1',hatc:0x4c5a34,top:0x566a34,skirt:0x566a34,legs:0x4e6030,trim:0x4a4a30,strap:0x8a7a50,weapon:'rifle'}, rocg:{skin:0xdcae84,hat:'m1',hatc:0x4c5a34,top:0x627638,skirt:0x627638,legs:0x4e6030,trim:0x4a4a30,strap:0x8a7a50,weapon:'smg',shoot:1},
 pla:{skin:0xd8a87c,hat:'softcap',hatc:0xc09a50,top:0xc8a25a,skirt:0xc8a25a,legs:0xb8924c,trim:0x7a6a40,strap:0x6a5030,weapon:'rifle'}, plag:{skin:0xd8a87c,hat:'softcap',hatc:0xc09a50,top:0xd4b06a,skirt:0xd4b06a,legs:0xb8924c,trim:0x7a6a40,strap:0x6a5030,weapon:'smg',shoot:1},
 m27:{skin:0xdaa880,hat:'headband',hatc:0xf0ece0,top:0x2a3248,skirt:0x2a3248,legs:0x2c2e38,trim:0xc8a850,strap:0x6a4426,weapon:'rifle'}, m27g:{skin:0xdaa880,hat:'cap',hatc:0x20242e,top:0x4a5040,skirt:0x4a5040,legs:0x3a3e34,trim:0x8a7a50,strap:0x6a4426,weapon:'musket',shoot:1}});
const K_MOD={heavy:'機槍手',scout:'斥候',bomb:'擲彈兵',flag:'旗手'}; for(const k of ['roc','pla','m27']) K_ALL[k]=K_MOD;
{ const t0=typeLook; typeLook=function(g,t){ const k=kitKey(g); if(K_ALL[k]!==K_MOD) return t0(g,t); const key=(typeof g==='string'?g:JSON.stringify(g))+t; if(typeC.has(key)) return typeC.get(key); const b=typeof g==='string'?TROOPS[g]:g; const L=dress({...b,shield:0,...({heavy:{weapon:'mg',buff:1.3,top:shade(b.top,.78),sash:0x4a3a28,_mk:'sp',_ts:'spear'},scout:{weapon:'smg',top:shade(b.top,.7),_mk:'sr',_ts:'spear'},bomb:{weapon:'grenade',sash:0xc87a3a,_mk:'ov',_ts:'sword'},flag:{weapon:'rifle',top:shade(b.top,1.15),_ts:'spear'}}[t]||{})}); typeC.set(key,L); return L; }; }
// ---- 武將 ----
const uni=(c,o)=>({top:c,sleeve:'long',cuff:shade(c,.8),stand:1,collarc:shade(c,.85),buttons:0xc8a860,skirt:c,skirtLen:.26,trim:shade(c,.7),belt:0x4a3018,strap:0x5a3a20,legs:shade(c,.92),boots:0x2a1c12,booth:.4,...o});
Object.assign(HEROES,{
 panwen:{name:'潘文杰',role:'斯卡羅頭目',era:2,style:'bow',wn:'瑯嶠長弓',color:0x6ac08a,stat:[3,4,4],ult:['rain','十八社之箭',0xb0f0c0],
  bio:'瑯嶠（恆春）斯卡羅族的領袖，父親是客家人，被頭目卓杞篤收養。牡丹社事件時，他在各部落、清朝與日軍之間奔走調停。他一生都在替族人找生存的空間，立場曾受到不同評價。',
  look:{skin:0xa06a42,hair:0x15100e,face:{id:80},hat:'headband',hatc:0x2a6a5a,beads:1,longhair:1,top:0x2a4a48,vest:1,open:1,collarc:0xe0b040,skirt:0x3a2a24,skirtLen:.42,trim:0xe0b040,sash:0xc85a2a,neck:0xf0e0b0,armlet:0xd8a040,bracer:0x5a3420,legs:0xa06a42,boots:0x4a3020,booth:.2,cape:0x1c3a3a,capew:.8,weapon:'bow'}},
 liangong:{name:'邱良功',role:'浙江水師提督',era:2,style:'spear',wn:'破浪鉤鐮槍',color:0x58a8e0,stat:[4,5,3],ult:['wave','夾擊黑水洋',0xa8d8ff],
  bio:'金門人，由小兵升到提督。1809 年和王得祿在海上夾擊蔡牽，腿部受傷仍不退，終於使蔡牽船沉身亡。金門後浦的「欽旌節孝」坊，是為表彰他守寡的母親而建。',
  look:{skin:0xc89062,face:{id:81},hat:'qhelm',hatc:0x3a5a7a,top:0x1c5a80,sleeve:'long',cuff:0xd8b050,armor:0x4a5868,plate:'stud',studc:0xe0b850,pauldron:0x4a5868,plames:4,skirt:0x1c5a80,skirtLen:.6,tasset:2,trim:0xe0b850,belt:0x3a2418,panel:0x1c3a5a,bracer:0x4a5868,legs:0x26262a,boots:0x1a1a1c,booth:.42,cape:0x164a5a,beard:2,weapon:'trident'}},
 tangjing:{name:'唐景崧',role:'臺灣民主國總統',era:3,style:'brush',wn:'藍地黃虎大筆',color:0xe8c040,stat:[3,2,4],ult:['charms','黃虎旗升起',0xffe890],
  bio:'廣西人，進士出身，早年曾聯絡劉永福的黑旗軍抗法。1895 年任臺灣巡撫，在士紳推舉下成為臺灣民主國總統。日軍登陸後基隆失守，他就職約十天後內渡，留下不少批評。',
  look:{skin:0xe2b48e,face:{id:82},hat:'liang',top:0x1c3a6a,sleeve:'wide',cuff:0xe0b840,stand:1,collarc:0xe0b840,skirt:0x1c3a6a,skirtLen:.88,trim:0xe0b840,badge:0xf0d060,neck:0xb8482a,panel:0xe0b840,legs:0x26262a,boots:0x141418,booth:.34,mantle:0x16305a,beard:3,weapon:'brush'}},
 xuehong:{name:'謝雪紅',role:'臺中市民大會主席',era:4,style:'horn',wn:'手槍與擴音器',color:0xe05a5a,stat:[3,3,4],ult:['wave','人民大會',0xffb0a8],
  bio:'彰化人，出身貧苦，1928 年參與創立臺灣共產黨，日治時期長年入獄。1947 年 3 月 2 日在臺中主持市民大會。事件後經香港前往中國，後來也在政治運動中受到批判，1970 年病逝北京。',
  look:{female:1,skin:0xe8be98,hair:0x1a1412,face:{jaw:.3,eye:1.15,anger:.9,id:83},hat:'bob',hatc:0x1a1412,top:0x7a2430,sleeve:'long',cuff:0xe8e0d0,stand:1,collarc:0xe8e0d0,buttons:0xe8e0d0,skirt:0x2a2c3a,skirtLen:.6,trim:0x3a3c4a,belt:0x3a2418,strap:0x6a4426,pouch:0x6a4426,legs:0x2a2a30,boots:0x1a1414,booth:.14,weapon:'auto',off:'horn'}},
 yiren:{name:'鍾逸人',role:'二七部隊部隊長',era:4,style:'rifle',wn:'干城營步槍',color:0x5a9ac8,stat:[4,3,4],ult:['volley','保衛大臺中',0xa8d8ff],
  bio:'臺中人，當時是二十六歲的《和平日報》記者。「二七部隊」由他命名，紀念 2 月 27 日的查緝私菸衝突。事後入獄十七年，晚年寫下回憶錄《辛酸六十年》，2023 年以一百零二歲高齡辭世。',
  look:{...uni(0x4a5240,{}),skin:0xe0b48c,face:{id:84},hat:'bare',hair:0x15110f,scarf:0xe8e4d8,inner:0xf0ece0,pouch:0x6a4426,weapon:'rifle'}},
 jindao:{name:'黃金島',role:'二七部隊警備隊長',era:4,style:'grenade',wn:'烏牛欄手榴彈',color:0xd8a03a,stat:[5,3,4],ult:['bombard','橋頭伏擊',0xffd890],
  bio:'臺中人，二戰時曾被派往海南島。1947 年 3 月 16 日，他帶著三十多人在埔里烏牛欄抵擋一個營的兵力，撐了一晝夜。事後被捕，長年繫獄，晚年出版《二二八戰士黃金島的一生》。',
  look:{...uni(0x5a5a3c,{}),skin:0xc88e60,face:{id:85},hat:'cap',hatc:0x4a4c34,strap2:0x5a3a20,pouch:0x6a4426,bracer:0x5a3a20,legwrap:0x9a9068,booth:.14,weapon:'grenade',off:'gbelt'}},
 dezhang:{name:'湯德章',role:'臺南律師',era:4,style:'law',wn:'訴狀與柔術',color:0xe8d8a0,stat:[4,3,4],ult:['charms','燒毀名單',0xfff0c0],
  bio:'父親是日本人，母親是臺南人。做過警察，辭職後考取律師資格，替臺南市民辯護。二二八時負責維持治安，軍隊進城後燒毀參與者名單，受刑求仍不說出任何人，1947 年 3 月 13 日遭公開槍決。遇難處今名湯德章紀念公園。',
  look:{skin:0xe4b892,hair:0x15110f,face:{id:86},hat:'fedora',hatc:0x4a4640,top:0x3a3c44,sleeve:'long',cuff:0xf0ece0,collarc:0x2c2e36,inner:0xf4f0e6,open:1,skirt:0x3a3c44,skirtLen:.34,trim:0x2c2e36,sash:0x1c1c20,panel:0x7a1c24,legs:0x34363e,boots:0x141214,booth:.1,weapon:'',off:'papers'}},
 shouren:{name:'湯守仁',role:'鄒族青年領袖',era:4,style:'gun',wn:'狙擊步槍',color:0xe07840,stat:[5,3,5],ult:['volley','阿里山狙擊',0xffb888],
  bio:'阿里山鄒族人，二戰時曾在日軍中擔任軍官。二二八期間帶領鄒族青年下山協助嘉義。後來與高一生等人一同被捕，1954 年遭處決，是白色恐怖的受難者之一。',
  look:{skin:0xa06a44,hair:0x120e0c,face:{id:87},hat:'headband',hatc:0xb8281e,beads:1,longhair:1,top:0x8a2a1c,vest:1,open:1,collarc:0xe0b040,strap:0x5a3a20,skirt:0x4a4c34,skirtLen:.3,trim:0xe0b040,sash:0x2a2a30,neck:0xf0e8d0,bracer:0x5a3420,legs:0x4a4c34,legwrap:0x8a8260,boots:0x3a2418,booth:.16,weapon:'sniper'}},
 yuqingl:{name:'劉雨卿',role:'整編第二十一師師長',era:4,style:'pistols',wn:'雙手槍',color:0x7a92b8,stat:[4,4,3],ult:['volley','整編師推進',0xb8ccf0],
  bio:'四川人，抗戰時率川軍作戰。1947 年 3 月奉命帶整編第二十一師來臺鎮壓。部隊登陸後的掃射、搜捕與未經審判的處決造成大量死傷，責任歸屬至今仍是二二八研究的重點。',
  look:{...uni(0x5a5c3c,{epaulet:0xd0a850}),skin:0xd8a67c,face:{id:88},hat:'kepi',hatc:0x55573a,cape:0x3a3c28,weapon:'auto',off:'auto'}},
 liangrong:{name:'李良榮',role:'第二十二兵團司令',era:4,style:'cannon',wn:'六〇火箭筒',color:0x68a868,stat:[5,4,2],ult:['bombard','金門之熊',0xc0f0a8],
  bio:'福建同安人，黃埔一期。古寧頭戰役前負責金門防務的籌劃，並指揮前期作戰，戰車營也歸他調度。參戰的 M5A1 輕戰車因此得名「金門之熊」。戰後他把功勞讓給別人，離開軍職到南洋發展。',
  look:{...uni(0x62663e,{epaulet:0xd0a850}),skin:0xd8a478,face:{id:89},hat:'m1',hatc:0x565c3e,badge_:0xe0c060,pouch:0x6a5a34,strap2:0x6a5030,weapon:'bazooka'}},
 guangqian:{name:'李光前',role:'第四十二團團長',era:4,style:'smg',wn:'衝鋒槍',color:0x78c0a0,stat:[5,3,4],ult:['volley','身先士卒',0xb8f0d8],
  bio:'湖南人。1949 年 10 月 25 日清晨在古寧頭帶隊衝鋒時中彈陣亡，是國軍在此役陣亡階級最高的軍官。金門人在西浦頭為他建廟，尊稱「李將軍」，香火延續至今。',
  look:{...uni(0x6a6a44,{}),skin:0xd4a074,face:{id:90},hat:'m1',hatc:0x5a6042,strap2:0x6a5030,pouch:0x6a5a34,scarf:0x8a8a60,weapon:'smg'}},
 hulian:{name:'胡璉',role:'金門防衛司令',era:4,style:'gatling',wn:'輕機槍',color:0x5a88d0,stat:[4,5,2],ult:['bombard','太武山砲群',0xa8c8ff],
  bio:'陝西華縣人，黃埔四期。1949 年率第十二兵團增援金門，1958 年八二三砲戰時再度擔任司令。任內在金門造林、修路，並創辦酒廠，也就是今天的金門高粱酒。當地居民同時承受了長期的戰地管制。',
  look:{...uni(0x5e6242,{epaulet:0xe0c060}),skin:0xd8a880,face:{id:91},hat:'kepi',hatc:0x5a5e3e,cape:0x3e4230,strap2:0x6a5030,weapon:'mg'}},
 xingwen:{name:'吉星文',role:'金門防衛副司令',era:4,style:'mortar',wn:'八一迫擊砲',color:0xd8b048,stat:[5,4,3],ult:['bombard','砲火還擊',0xffe090],
  bio:'河南人，1937 年盧溝橋事變時是守軍第二一九團團長。1958 年 8 月 23 日傍晚，共軍砲擊金門，他和副司令趙家驤、章傑都在第一波砲火中殉職。',
  look:{...uni(0x6a6644,{}),skin:0xcc9468,face:{id:92},hat:'m1',hatc:0x5a5c40,strap2:0x6a5030,pouch:0x6a5a34,weapon:'mortar'}},
 shengming:{name:'王生明',role:'一江山地區司令',era:4,style:'rifle',wn:'上刺刀的步槍',color:0xa8b878,stat:[5,5,2],ult:['slam','同島一命',0xe0f0b0],
  bio:'湖南祁陽人，十五歲從軍。1955 年 1 月率約一千名守軍在一江山島抵抗陸海空聯合進攻，最後陣亡，守軍其餘多半戰死或被俘。戰後追晉少將，臺北有一江街紀念這場戰役。',
  look:{...uni(0x62643e,{}),skin:0xc88e62,face:{id:93},hat:'m1',hatc:0x545a3c,strap2:0x6a5030,pouch:0x6a5a34,armor:0x5a5638,plate:'stud',studc:0x8a7a50,weapon:'rifle'}},
 yefei:{name:'葉飛',role:'第三野戰軍第十兵團司令員',era:4,style:'pistols',wn:'駁殼雙槍',color:0xd86a48,stat:[4,3,4],ult:['rain','隔海砲群',0xffb890],
  bio:'出生在菲律賓，父親是福建南安人，母親是菲律賓人。1949 年攻下廈門後輕估金門守軍，登陸部隊全軍覆沒，他事後承擔失敗的責任。1958 年又在福建前線指揮砲擊金門。',
  look:{...uni(0xa08c58,{}),skin:0xd09a6c,face:{id:94},hat:'softcap',hatc:0x98864e,strap2:0x6a5030,cape:0x6a5c38,weapon:'auto',off:'auto'}},
 xiaofeng:{name:'蕭鋒',role:'第二十八軍副軍長',era:4,style:'smg',wn:'繳獲的衝鋒槍',color:0xc89a50,stat:[4,3,3],ult:['volley','第一梯隊',0xffd898],
  bio:'江西人。軍長不在時由他指揮金門登陸，戰前多次反映船隻不足、敵情不明。三個團約九千人過海後，船隻擱淺被毀，後援無法渡海。他一直保留作戰日記，晚年仍為這場戰役自責。',
  look:{...uni(0x988452,{}),skin:0xcc9468,face:{id:95},hat:'softcap',hatc:0x8e7c48,strap2:0x6a5030,pouch:0x6a5a34,legwrap:0xa89868,booth:.14,weapon:'smg'}},
 aiping:{name:'張愛萍',role:'浙東前線司令員',era:4,style:'caller',wn:'信號槍與望遠鏡',color:0x58a8d8,stat:[3,4,5],ult:['bombard','三軍協同',0xa8e0ff],
  bio:'四川達縣人，喜愛詩詞與書法。1955 年指揮解放軍第一次陸海空聯合登陸，攻占一江山島，國軍隨後撤離大陳。他後來參與中國的國防科技工作。',
  look:{...uni(0x9c8c60,{epaulet:0xd0a850}),skin:0xdcae86,face:{id:96},hat:'kepi',hatc:0x8e8054,cape:0x5a5a48,weapon:'auto',off:'binoc'}}
});
Object.assign(VIEW,{
 panwen:['native','在強權之間調停','日軍、清軍都比部落強大。他選擇談判，替各社爭取少流一點血。'], liangong:['qing','清剿蔡牽','金門子弟出身，要讓商船能平安出海。'], tangjing:['folk','臨危受命，終究離去','以獨立換取外國干預，卻沒有守到援兵出現。'],
 xuehong:['folk','主張人民自己作主','反對專制，信仰社會主義。有人敬佩她，也有人因此害怕她。'], yiren:['folk','保衛家鄉，爭取自治','有了武器，才有資格談判。他要的是臺灣人的自治。'], jindao:['folk','守住橋頭','讓同伴有時間撤退，自己留在最後面。'], dezhang:['folk','守住別人的名字','名單一旦落到軍警手裡，會有上百人送命。'], shouren:['native','下山幫助鄰居','嘉義來求援，族人決定出力，也期待山地能夠自治。'], yuqingl:['roc','奉命來臺鎮壓','對他而言是執行命令，對許多臺灣家庭而言是一生的傷痛。'],
 liangrong:['roc','守住家鄉對岸的島','同安就在海的另一邊。他知道退過這座島，就沒有退路。'], guangqian:['roc','帶頭衝鋒','部隊多半是新兵，團長不走在前面，沒有人敢往前。'], hulian:['roc','固守金門','先守住，再建設。他要讓這座島撐得下去。'], xingwen:['roc','軍人守土','從盧溝橋到金門，打了二十年的仗。'], shengming:['roc','與陣地共存亡','明知援軍到不了，仍選擇留在島上。'],
 yefei:['pla','渡海奪取金門','廈門已經拿下，他認為金門不難打。結果代價慘重。'], xiaofeng:['pla','奉命先行登陸','看出船不夠、潮水不對，仍然照命令出發。'], aiping:['pla','先奪制空與制海','吸取古寧頭的教訓，準備充分才動手。']});
glamAll(); for(const id of ['xuehong','yiren','jindao','dezhang','shouren','yuqingl','liangrong','guangqian','hulian','xingwen','shengming','yefei','xiaofeng','aiping']){ const L=HEROES[id].look; Object.assign(L,{hem:0,topk:1,skirtk:1,locks:0}); delete L.panel; delete L.panelk; L.trim=shade(L.skirt,.72); }
const FACE3={
 panwen:{f:{es:'gentle',br:'long',bs:'',wid:.99,ridge:1.25,nw:1.15,lip:1.15,cheek:1.3,age:1,anger:.3},hv:'feath',tall:1.02}, liangong:{f:{es:'sharp',br:'sword',bs:'ba',wid:1.03,sq:.7,nw:1.2,cheek:1.2,scar:2,anger:1.2,age:1},hatc:0x3a5a7a,sh:1.1,tall:1.03}, tangjing:{f:{es:'droop',br:'flat',bs:'goat',wid:1.03,fat:.35,nw:1.02,age:2,anger:.1,bc:0x3a3430,bg:1},bel:.3,sh:.97},
 xuehong:{female:1,f:{es:'femsharp',br:'fem',wid:1.0,cheek:1.15,nw:.98,lip:1.0,anger:.8,jaw:.3,mc:.4,fr:'bang'},hat:'headband',longhair:1,hv:'short',hatc:0x1a1412}, yiren:{f:{es:'sharp',br:'sword',bs:'',wid:.95,jaw:.3,nw:.95,anger:.8,mc:.8,fr:'short'},hat:'bare',tall:1.02}, jindao:{f:{es:'narrow',br:'bushy',bs:'stub',wid:1.04,sq:.8,nw:1.2,cheek:1.3,scar:3,anger:1.3},sh:1.1,tall:.99}, dezhang:{f:{es:'deep',br:'thin',bs:'pencil',wid:.98,sq:.4,ridge:1.15,nw:1.0,age:1,anger:.4,mc:-.3},tall:1.03,sh:1.02},
 shouren:{f:{es:'phoenix',br:'sword',bs:'',wid:.99,sq:.4,ridge:1.3,nw:1.15,lip:1.15,cheek:1.3,anger:1.1,fr:'short'},hv:'crop',sh:1.06,tall:1.03}, yuqingl:{f:{es:'narrow',br:'flat',bs:'pencil',wid:1.05,fat:.3,sq:.5,nw:1.1,age:2,anger:.9,mc:-1.2},sh:1.03}, liangrong:{f:{es:'gentle',br:'bushy',bs:'',wid:1.04,sq:.7,nw:1.2,cheek:1.2,age:1,anger:.5},sh:1.08,tall:.99}, guangqian:{f:{es:'sharp',br:'fierce',bs:'',wid:.96,sq:.5,nw:1.02,jaw:.45,anger:1.4,mc:.5},sh:1.05,tall:1.04},
 hulian:{f:{es:'round',br:'bushy',bs:'',wid:1.08,fat:.4,sq:.8,nw:1.15,age:2,anger:.7},bel:.35,sh:1.12}, xingwen:{f:{es:'phoenix',br:'fierce',bs:'stub',wid:1.02,sq:.9,nw:1.15,cheek:1.3,age:2,anger:1.3,scar:1},sh:1.12,tall:1.06}, shengming:{f:{es:'deep',br:'bushy',bs:'stub',wid:1.03,sq:.7,cheek:1.4,nw:1.2,age:2,anger:1.1,mc:-.8},sh:1.06,tall:.98},
 yefei:{f:{es:'deep',br:'sword',bs:'',wid:.99,ridge:1.35,nw:1.05,lip:1.15,cheek:1.2,anger:.8,age:1},tall:1.02}, xiaofeng:{f:{es:'tired',br:'sad',bs:'stub',wid:.97,len:1.04,fat:-.3,nw:1.1,cheek:1.4,age:2,anger:.4},sh:.98}, aiping:{f:{es:'gentle',br:'arch',bs:'',wid:.97,len:1.03,nw:.96,age:1,anger:.4,mc:.6},tall:1.03}};
for(const id of Object.keys(FACE3)){ const L=HEROES[id].look,{f,...o}=FACE3[id]; Object.assign(L,o); L.face={...L.face,scar:0,age:0,...f}; delete L.locks; }
// ---- 戰役 ----
const GUO=(h,c,g)=>({heroes:h,cmd:c,grunt:'roc',shooter:'rocg',gens:g}),JIE=(h,c,g)=>({heroes:h,cmd:c,grunt:'pla',shooter:'plag',gens:g});
STAGES.push(
 {id:'s1947',era:4,year:'1947 年 3 月 16 日',place:'南投埔里烏牛欄',title:'烏牛欄吊橋',scene:'bamboo',heri:['cart','barn','cart'],
  sides:[{name:'二七部隊',heroes:['jindao','yiren','xuehong'],cmd:'yiren',grunt:'m27',shooter:'m27g',gens:['jindao',['學生隊長','m27','rifle'],'shouren']},{name:'整編第二十一師',...GUO(['yuqingl'],'yuqingl',[['先遣連長','roc','rifle'],['機槍排長','rocg','smg'],['搜索隊長',off('rocg',{weapon:'smg'}),'smg']])}],
  intro:['二二八事件後，軍隊從基隆登陸。臺中的青年為了不讓市區變成戰場，帶著武器退往埔里。','三十多人守住烏牛欄的高地與吊橋，面對一整個營。'],
  events:[['rescue','被圍的學生','有學生在山坡上被包圍，快去救援！'],['intercept','日月潭方向的傳令','別讓對方兩路會合！']],
  facts:['二七部隊以臺中各校學生為主，約四百多人，名稱紀念 2 月 27 日臺北天馬茶房前的查緝私菸衝突。','謝雪紅在戰鬥當天是否仍在埔里，各方說法不一。湯守仁在嘉義活動，沒有參加這一戰，登場是遊戲安排。'],
  truth:'守軍抵擋了一晝夜，彈藥用盡後在深夜埋藏武器解散。二二八事件的死亡人數沒有定論，行政院 1992 年的研究報告推估在一萬八千到兩萬八千人之間。遇難者多數不是在戰鬥中死亡，而是遭到掃射、逮捕後處決或失蹤。1995 年總統代表政府道歉，2 月 28 日後來成為和平紀念日。'},
 {id:'s1949',era:4,year:'1949 年 10 月 25–27 日',place:'金門古寧頭',title:'古寧頭戰役',scene:'dock',heri:['temple','weir','cart','jars'],
  sides:[{name:'金門守軍（國軍）',...GUO(['liangrong','guangqian','hulian'],'hulian',['liangrong','guangqian',['戰車營排長','rocg','smg']])},{name:'登陸部隊（解放軍）',...JIE(['xiaofeng','yefei'],'yefei',['xiaofeng',['第二四四團先鋒','pla','rifle'],['第二五一團突擊隊長','plag','smg']])}],
  intro:['廈門失守後第八天的深夜，解放軍三個團約九千人分乘漁船渡海。','潮水把他們帶到古寧頭一帶的海灘。退潮之後，船再也開不回去。'],
  events:[['rescue','觀音亭山的守軍','山上的連隊被切斷，前去支援！'],['intercept','搶修船隻的部隊','別讓船隻重新下水！']],
  facts:['登陸的船隻因退潮擱淺，多數被燒毀，第二梯隊無法渡海增援，是勝負的關鍵。','葉飛與蕭鋒都在對岸指揮，沒有登陸。兩人在金門登場是遊戲安排。'],
  truth:'激戰三天，登陸部隊約九千人陣亡或被俘，國軍也有數千人傷亡。這場戰役讓國民政府保住金門，兩岸從此隔海對峙。許多士兵是被拉伕或俘虜後改編的農家子弟，在兩邊都打過仗。'},
 {id:'s1955',era:4,year:'1955 年 1 月 18–20 日',place:'浙江外海一江山島',title:'一江山島',scene:'cliff',heri:['jars'],envx:{pave:0,stars:0,g:[0x8a8468,0x74785a,0x9a9078],sides:{w:'sea',e:'sea',n:'cliff',s:'sea'},cloud:0,sky:0x6a90a8,mid:0xd8dcd8,fog:0xc0ccd0,sun:0xfff0dc,amb:0xa8b4bc,sea:0x3a7488,far:0x6a8490},hz0:'shell',
  sides:[{name:'一江山守軍（國軍）',...GUO(['shengming'],'shengming',[['突擊第四大隊長','roc','rifle'],['砲兵中隊長',off('rocg',{weapon:'mortar'}),'mortar'],['女隊員小隊長',off('rocg',{female:1}),'gun']])},{name:'登陸部隊（解放軍）',...JIE(['aiping'],'aiping',[['第一七八團營長','pla','rifle'],['噴火班長',off('plag',{weapon:'flamer'}),'flamer'],['爆破隊長',off('pla',{weapon:'grenade'}),'grenade']])}],
  intro:['一江山是大陳島前方不到兩平方公里的小島。','天亮之後，轟炸機、艦砲與岸砲同時落下，登陸艇跟在後面。'],
  events:[['rescue','一九〇高地','高地上的碉堡被圍住了！'],['intercept','登陸艇接駁隊','攔住第二波登陸部隊！']],
  facts:['守軍約一千人，登陸方動用上萬兵力，並首次由陸、海、空軍聯合作戰。','國軍記載戰鬥持續六十一小時，中國方面則記載登陸後當天就占領主要高地，兩邊的說法不同。'],
  truth:'守軍大半陣亡，其餘多數受傷被俘，王生明戰死。大陳島因此失去屏障，2 月在美國海軍掩護下撤離，島上居民約一萬八千人遷到臺灣，分住在各地的「大陳新村」。'},
 {id:'s1958',era:4,year:'1958 年 8–10 月',place:'金門太武山與料羅灣',title:'八二三砲戰',scene:'dock',dusk:1,heri:['temple','cart','jars','arch'],hz0:'shell',
  sides:[{name:'金門防衛司令部（國軍）',...GUO(['xingwen','hulian'],'hulian',['xingwen',['砲兵連長',off('rocg',{weapon:'mortar'}),'mortar'],['民防隊長',off('roc',{hat:'bamboo',top:0x3a4a6a}),'rifle']])},{name:'福建前線（解放軍）',...JIE(['yefei'],'yefei',[['砲兵團觀測官','plag','smg'],['海岸砲連長',off('plag',{weapon:'bazooka'}),'cannon'],'xiaofeng'])}],
  intro:['8 月 23 日傍晚六點半，對岸數百門大砲同時開火。','兩個小時內，金門落下五萬七千多發砲彈。補給船必須在砲火中搶灘。'],
  events:[['rescue','陽宅的居民','民房中彈，把居民帶進防空洞！'],['intercept','滲透的觀測組','找出替砲兵指引目標的人！']],
  facts:['八二三是砲戰，沒有大規模登陸與肉搏。本關的地面戰鬥完全是遊戲改編。','蕭鋒在 1958 年沒有參與砲戰，登場是遊戲安排。'],
  truth:'四十四天內，金門群島落下四十七萬多發砲彈，軍民都有死傷。之後改成「單打雙不打」，斷斷續續打了二十年，直到 1979 年 1 月 1 日中美建交才停止。當地人用砲彈鋼片打造的菜刀，成了和平的提醒。'});
CHAP.s1947=[
  {t:'府城的名單',y:'1947 年 3 月 11 日',p:'臺南市區',k:'escape',o:'名單上的鄉親',scene:'plaza',A:{name:'臺南市民',heroes:['dezhang'],gens:[['青年隊員','m27','rifle'],['學生代表','m27','rifle'],['退役警員','m27g','gun']]},i:['軍隊進入臺南，開始搜捕參加處理委員會的人。','湯德章把名單丟進火裡。現在，帶著這些人走出去。'],say:['名單燒了。沒有人會知道你們的名字。','往小路走，不要回頭！','你們都要好好活下去。'],r:'史實中，湯德章沒有率眾突圍，而是在家中拒捕，爭取時間燒毀名單後被帶走。他受刑求仍不供出任何人，3 月 13 日遭公開槍決。護送情節是遊戲改編，用來呈現他保護的那些人。'},
  {t:'下山的鄒族青年',y:'1947 年 3 月初',p:'嘉義水上機場外',k:'hunt',need:160,lim:160,A:{name:'嘉義民軍',heroes:['shouren'],gens:['shouren',['嘉義學生隊','m27','rifle'],['鄒族青年隊','m27g','gun']]},i:['嘉義市民與退守水上機場的軍隊對峙，派人上山求援。','湯守仁帶著鄒族青年下山。'],say:['平地的朋友有難，我們不能坐著看。','機場裡還有援軍！','撤的時候一起撤，不要留下任何人。'],r:'鄒族青年曾協助嘉義民軍圍困機場，後來看出局勢不對而回到山上。嘉義派去談和的代表，包括畫家陳澄波，在 3 月 25 日遭槍決。湯守仁與高一生等人在 1954 年被處決。'},
  {t:'解散之夜',y:'1947 年 3 月 16 日深夜',p:'埔里武德殿',k:'hold',o:'撤離的學生',d:135,dusk:1,A:{heroes:['yiren','xuehong']},i:['子彈快用完了，兩路軍隊正在靠近。','撐到學生們換下制服、埋好槍枝，從山路離開。'],say:['把槍埋起來，回家去！','再撐一下，還有人沒走！','記住今天，以後一定有人會問起。'],r:'當晚約十一時，二七部隊埋藏武器後解散。許多隊員後來被捕，鍾逸人入獄十七年。鍾逸人當天正在外地聯絡，不在埔里，本章讓他在場是遊戲安排。'}];
CHAP.s1949=[
  {t:'夜潮',y:'1949 年 10 月 25 日凌晨',p:'壟口至古寧頭海岸',k:'hold',o:'海岸碉堡',d:135,dusk:1,hz:'shell',A:{heroes:['liangrong','guangqian']},i:['凌晨兩點左右，海面上出現密密麻麻的船影。','壞在沙灘上的一輛戰車，成了第一座砲臺。'],say:['船上岸了，開火！','退潮了，他們的船走不了！','撐到天亮，飛機就來了！'],r:'前一天演習時拋錨在海灘上的戰車，正好封鎖了登陸點。李光前在清晨的反攻中陣亡。'},
  {t:'金門之熊',y:'1949 年 10 月 25 日',p:'觀音亭山・湖尾',k:'hunt',need:180,lim:165,A:{heroes:['liangrong','guangqian']},i:['天亮之後，輕戰車帶著步兵開始反攻。','趁對方還沒站穩，把他們趕回海邊。'],say:['戰車在前，步兵跟上！','他們沒有重武器！','觀音亭山拿回來了！'],r:'美製 M5A1 輕戰車在海灘與山頭來回作戰，國軍後來稱它們為「金門之熊」。其中一輛現在展示在古寧頭戰史館前。'},
  {t:'北山巷戰',y:'1949 年 10 月 26–27 日',p:'古寧頭北山村',k:'raid',act:'收復',o:['林厝','南山','北山洋樓'],A:{heroes:['hulian','liangrong']},i:['登陸部隊退進村莊，據守石造的洋樓。','胡璉的援軍已經上岸，逐屋推進。'],say:['巷子很窄，小心窗口！','村裡還有居民，看清楚再開槍！','洋樓拿下了，戰鬥結束了。'],r:'北山古洋樓至今留著滿牆彈孔。最後一批登陸士兵在北山斷崖下的海灘被俘。村民在戰後負責掩埋雙方的遺體。'}];
CHAP.s1955=[
  {t:'轟炸開始',y:'1955 年 1 月 18 日上午',p:'一江山島',k:'hold',o:'通信所',d:130,hz:'shell',A:{heroes:['shengming']},i:['早上八點，第一批轟炸機飛到島嶼上空。','守住通信所，和大陳的聯絡不能斷。'],say:['全員進入坑道！','電話線斷了，派人去接！','大陳，這裡是一江，我們還在！'],r:'對空與對海都處於劣勢的守軍，在砲擊中失去多數工事與通信線路。'},
  {t:'三軍協同',y:'1955 年 1 月 18 日下午',p:'一江山・二〇三高地',k:'raid',act:'攻占',o:['一八〇高地','一九〇高地','二〇三高地'],A:{name:'登陸部隊（解放軍）',...JIE(['aiping'],'aiping',[['第一七八團營長','pla','rifle'],['爆破隊長',off('pla',{weapon:'grenade'}),'grenade'],['噴火班長',off('plag',{weapon:'flamer'}),'flamer']])},B:{name:'一江山守軍（國軍）',...GUO(['shengming'],'shengming',['shengming',['突擊第四大隊長','roc','rifle'],['砲兵中隊長',off('rocg',{weapon:'mortar'}),'mortar']])},i:['這一章從登陸一方出發。','古寧頭的教訓是準備不足。這一次，先等飛機與軍艦壓制火力再上岸。'],say:['轟炸結束，登陸艇靠岸！','碉堡還有火力，繞過去！','二〇三高地拿下了！'],r:'這是解放軍第一次陸海空聯合登陸。登陸方也付出大量傷亡，據中國方面公布，陣亡約四百人。張愛萍在後方指揮，親自登島作戰是遊戲安排。'},
  {t:'告別大陳',y:'1955 年 2 月 8–12 日',p:'大陳島碼頭',k:'escape',o:'大陳的居民',scene:'dock',A:{name:'撤離掩護隊（國軍）',heroes:['hulian'],gens:[['防衛部參謀','rocg','smg'],['碼頭管制官','rocg','smg'],['義胞領隊',off('roc',{hat:'bamboo',top:0x3a4a6a}),'rifle']]},i:['一江山失守後，大陳再也守不住。','一萬八千名居民帶著祖先牌位與棉被，走向美國軍艦。'],say:['老人小孩先上船！','東西帶不走就放下吧。','再看一眼，這裡是家鄉。'],r:'撤離過程中沒有發生地面戰鬥，追擊情節是遊戲改編，胡璉當時也不在大陳。居民被安置在臺灣各地，許多人再也沒有回去。'}];
CHAP.s1958=[
  {t:'翠谷的傍晚',y:'1958 年 8 月 23 日傍晚',p:'太武山翠谷',k:'hold',o:'受傷的同袍',d:135,dusk:1,hz:'shell',A:{heroes:['xingwen']},i:['晚餐剛結束，砲彈突然落在山谷裡。','把受傷的人帶到山壁下面！'],say:['趴下！靠山壁走！','三位副司令都還在外面！','我們的砲兵開始還擊了！'],r:'第一波砲火落在翠谷水上餐廳一帶，趙家驤、章傑當場殉職，吉星文重傷不治。胡璉與正在訪問金門的國防部長俞大維躲過一劫。'},
  {t:'搶灘料羅灣',y:'1958 年 9 月',p:'金門料羅灣',k:'escape',o:'運補車隊',hz:'shell',A:{heroes:['hulian']},i:['封鎖之下，金門只剩不多的存糧與砲彈。','登陸運輸車衝上海灘，民防隊冒著砲火搬運。'],say:['車隊上岸了，快卸貨！','砲彈落在右邊，往左走！','這一批送到，又能撐一個月！'],r:'海軍與陸戰隊展開「鴻運計畫」，在砲火中搶灘運補。許多參與搬運的是金門的民防隊員與挑夫，傷亡往往沒有留下名字。'},
  {t:'八吋砲到了',y:'1958 年 9 月 26 日',p:'金門砲兵陣地',k:'raid',act:'架設',o:['東側砲位','彈藥庫','八吋砲陣地'],hz:'shell',A:{heroes:['hulian']},i:['美國提供的八吋榴彈砲趁夜運上島。','在天亮之前，把三處陣地清理出來。'],say:['砲位清空，把砲拖上來！','彈藥庫滅火了！','裝填，目標對岸砲陣地！'],r:'八吋砲 9 月 26 日起投入還擊，金門砲兵火力大增。10 月 6 日對岸宣布暫停砲擊，後來改為單日打、雙日不打。'}];
Object.assign(WHATIF,{s1947:[1,'如果民軍守住埔里，迫使政府坐下來談判，地方自治與縣市長民選也許會提早實現，許多人不必在獄中或逃亡中度過青春。'],s1949:[0,'如果登陸部隊拿下金門，國民政府失去最前線的屏障，臺灣海峽的局勢與兩岸後來的歷史都可能完全不同。'],s1955:[1,'如果守軍守住一江山，大陳也許能再撐一段時間，一萬八千名居民的遷徙可能延後，甚至不會發生。'],s1958:[0,'如果封鎖成功，金門可能被迫撤軍，臺灣海峽的界線會重新劃定，金門人的命運也會改變。']});
Object.assign(PIN,{s1947:[120.95,23.97,'l'],s1949:[0,0,'r',5,24],s1955:[0,0,'l',95,4],s1958:[0,0,'r',5,33]});
TIMELINE.push(['民國時期 1945–1958',[['1945','日本投降，中華民國政府接收臺灣'],['1947','二二八事件，全臺爆發衝突，軍隊來臺鎮壓','s1947'],['1949','臺灣開始戒嚴，直到 1987 年才解除'],['1949','古寧頭戰役。國民政府遷臺','s1949'],['1950','韓戰爆發，美國第七艦隊進入臺灣海峽'],['1954','鄒族領袖高一生、湯守仁等人遭處決'],['1955','一江山島失守，大陳居民撤到臺灣','s1955'],['1958','八二三砲戰，金門遭長期砲擊','s1958'],['1979','對岸停止砲擊金門']]]);
Object.assign(DLG,{
 s1947:{a:[['xuehong','臺中的市民選我當主席，不是要我坐著等軍隊進城。'],['yiren','在市區打起來，遭殃的是老百姓。我們退到埔里。'],['jindao','我在海南島打過仗。三十個人守一座橋，可以。守多久，看子彈。'],['yuqingl','奉令恢復秩序。放下武器，就不追究。'],['yiren','基隆、高雄的人也聽過這句話。']],
  c:['yuqingl','兩路包抄，不要正面過橋！'],e:[['jindao','子彈沒了。天還沒亮，快走。'],['yiren','部隊散了，名字留下來。二月二十七日，不能忘記。'],['','後來的四十年，許多家庭不敢提起這件事。1987 年解嚴前後，才有人走上街頭要求公布真相。']]},
 s1949:{a:[['xiaofeng','船只有三百多條，第二梯隊要等船回來才能過海。這樣打，我不放心。'],['yefei','廈門三天就拿下了。金門只剩殘兵，打過去！'],['liangrong','海灘埋好了雷，戰車也試過路。今晚的風向，往我們這裡吹。'],['guangqian','弟兄們多半是新兵。我走前面，你們跟著我。'],['hulian','十二兵團正在上岸。撐住，人馬上就到。']],
  c:['yefei','船呢？為什麼一條船都沒有回來！'],e:[['xiaofeng','九千個人過去，我一個都沒有接回來。'],['hulian','守住了。把他們也埋了吧，都是中國的農家子弟。'],['','海峽從此成為一條界線。金門的海灘上，軌條砦與地雷留了半個世紀。']]},
 s1955:{a:[['aiping','古寧頭輸在沒有制空、沒有制海。這一次，三軍一起上。'],['shengming','島小，沒有地方退。每個人都守好自己的洞口。'],['@大陳防衛部','一江，情況如何？'],['shengming','砲彈很密，還撐得住。替我告訴家裡，不用等我過年。']],
  c:['aiping','天氣放晴，飛機可以起飛了。'],e:[['','最後的通話結束後，一江山再也沒有回應。'],['aiping','島拿下來了。兩邊的人，都很年輕。'],['','兩週之後，大陳居民登上軍艦。他們在臺灣的新家，許多村子都叫「一江」或「大陳」。']]},
 s1958:{a:[['xingwen','從盧溝橋算起，砲聲聽了二十年。今天的天空，太安靜了。'],['hulian','傳令各部，晚飯後不要在空地逗留。'],['yefei','時間到。各砲群，開始射擊。'],['hulian','進坑道！接通砲兵指揮部，還擊！']],
  c:['yefei','換目標，封鎖料羅灣！'],e:[['hulian','坑道再挖深一點。這場仗，還有得等。'],['','單日落彈，雙日曬衣服。金門的孩子，靠聲音就能分辨砲彈會落在哪裡。'],['','1979 年砲聲停止。今天的金門，用當年的砲彈鋼片做菜刀。']]}});
Object.assign(CARD,{
 s1947:[['事件','天馬茶房前','1947 年 2 月 27 日傍晚，查緝員在臺北天馬茶房前打傷賣私菸的林江邁，並開槍打死路人，引爆累積的民怨。'],['人物','陳澄波','嘉義畫家，第一位作品入選日本帝展的臺灣油畫家。他代表市民到水上機場談和，1947 年 3 月 25 日遭槍決。'],['地名','湯德章紀念公園','臺南市中心的圓環，日治時期叫大正公園，後來稱民生綠園，1998 年改名，紀念在此遇難的湯德章。']],
 s1949:[['武器','金門之熊','參加古寧頭戰役的美製 M5A1 輕戰車。車身小、速度快，適合在海灘與小路作戰。'],['信仰','李將軍廟','金門西浦頭居民為陣亡的團長李光前建廟。現代軍人成為地方神明，是金門特有的信仰。'],['遺跡','北山古洋樓','古寧頭的南洋僑鄉洋樓，戰時成為爭奪焦點，牆上仍留著彈孔。']],
 s1955:[['地名','一江街','臺北市中山區的街道，紀念一江山島的守軍。各地也有以「一江」命名的村里。'],['遷徙','大陳義胞','1955 年 2 月遷臺的大陳居民約一萬八千人，帶來年糕、魚麵等家鄉味，分住在全臺三十多處新村。'],['條約','中美共同防禦條約','1954 年 12 月簽訂，明文協防臺灣與澎湖，沒有包括大陳、金門和馬祖。']],
 s1958:[['生活','單打雙不打','1958 年 10 月之後，對岸只在單數日砲擊，後期多半改打宣傳彈，直到 1979 年。'],['工藝','金門菜刀','用落在島上的砲彈鋼片打造。一發宣傳彈的彈殼可以做出數十把刀。'],['建設','戰地坑道','金門官兵與民眾開鑿大量坑道，翟山坑道能讓小艇從海上駛入，現在開放參觀。']]});
Object.assign(QUIZ,{
 s1947:[['二七部隊的名稱，紀念哪一天發生的事？',['2 月 27 日','2 月 28 日','7 月 27 日'],'2 月 27 日傍晚，臺北天馬茶房前發生查緝私菸的衝突，隔天擴大成全臺事件。'],['烏牛欄之役發生在今天的哪裡？',['南投埔里','臺南安平','屏東恆春'],'烏牛欄就是今天埔里的愛蘭臺地一帶。'],['湯德章為了保護參與者，做了什麼？',['燒毀名單','帶人搭船離開','寫信給總督府'],'他拒捕爭取時間燒毀名單，受刑求也不供出任何人。'],['二七部隊的成員，主要是什麼人？',['臺中各校的學生','退休的公務員','外國傭兵'],'以臺中師範、臺中一中、臺中商校等校學生為主。'],['為什麼二七部隊要離開臺中市區？',['避免市區變成戰場','要去霧社看櫻花','被日本軍隊趕走'],'他們不想讓市民受害，因此轉往埔里。'],['代表嘉義市民談和而遇難的畫家是誰？',['陳澄波','黃土水','李梅樹'],'陳澄波是第一位作品入選帝展的臺灣油畫家。'],['臺灣的戒嚴在哪一年解除？',['1987 年','1958 年','2000 年'],'從 1949 年開始，持續約三十八年。']],
 s1949:[['古寧頭戰役發生在哪座島？',['金門','澎湖','蘭嶼'],'古寧頭在金門島的西北角。'],['登陸部隊無法得到增援，主要原因是什麼？',['船隻擱淺被毀','士兵全部生病','海面結冰'],'退潮使船隻擱淺，多數被燒毀，第二梯隊沒有船可以過海。'],['「金門之熊」指的是什麼？',['輕戰車','一座山','一位將軍'],'指參戰的美製 M5A1 輕戰車。'],['被金門人建廟尊為「李將軍」的是誰？',['李光前','李良榮','李長庚'],'李光前團長在戰役中陣亡，西浦頭居民為他建廟。'],['登陸的解放軍大約有多少人？',['約九千人','約三百人','約十萬人'],'三個團約九千人渡海，最後陣亡或被俘。'],['古寧頭戰役後，兩岸關係有什麼變化？',['長期隔海對峙','立刻簽約統一','共同管理金門'],'國民政府保住金門，兩岸從此隔海對峙。'],['牆上仍留有彈孔的古寧頭建築是什麼？',['北山古洋樓','赤崁樓','億載金城'],'北山洋樓是南洋僑鄉建築，戰時成為爭奪焦點。']],
 s1955:[['一江山島位在哪裡？',['浙江外海','臺東外海','澎湖內海'],'它是大陳島前方的小島，不到兩平方公里。'],['一江山守軍的司令是誰？',['王生明','胡璉','孫立人'],'王生明率約一千名守軍抵抗，最後陣亡。'],['一江山失守後，哪裡的居民撤到臺灣？',['大陳島','海南島','香港'],'1955 年 2 月，約一萬八千名大陳居民遷臺。'],['這場戰役在解放軍戰史上有什麼特別之處？',['首次陸海空聯合登陸','首次使用火砲','首次在夜間行軍'],'登陸前先由飛機與軍艦壓制守軍火力。'],['《中美共同防禦條約》明文保護哪些地方？',['臺灣與澎湖','金門與馬祖','大陳與一江山'],'外島沒有列入，這影響了大陳的命運。'],['幫助大陳居民撤離的是哪一國的海軍？',['美國','日本','荷蘭'],'美國海軍第七艦隊掩護撤離。'],['臺北市哪一條街紀念這場戰役？',['一江街','迪化街','衡陽路'],'一江街在中山區。']],
 s1958:[['「八二三」指的是哪一天？',['1958 年 8 月 23 日','1949 年 8 月 23 日','1982 年 3 月'],'當天傍晚六點半，共軍開始大規模砲擊金門。'],['四十四天內，金門落下大約多少發砲彈？',['四十七萬發','四千七百發','四千七百萬發'],'平均每平方公里落下三千多發。'],['「單打雙不打」是什麼意思？',['單數日砲擊，雙數日停止','只打一座島','一人開砲，兩人休息'],'1958 年 10 月之後逐漸變成固定模式，直到 1979 年。'],['金門菜刀有名，原料常取自什麼？',['砲彈鋼片','廢棄鐵軌','沉船的錨'],'落在島上的砲彈鋼質佳，成了打刀的材料。'],['曾參加盧溝橋之戰、在八二三殉職的將領是誰？',['吉星文','王生明','李光前'],'他和趙家驤、章傑三位副司令都在首日砲火中殉職。'],['砲戰期間，金門最危急的問題是什麼？',['補給被封鎖','火山爆發','蝗蟲災害'],'海軍冒著砲火在料羅灣搶灘運補。'],['對岸在哪一年停止砲擊金門？',['1979 年','1965 年','1995 年'],'1979 年 1 月 1 日中國與美國建交，同日宣布停止砲擊。']]});
// 加入既有戰役
{ const S=id=>STAGES.find(s=>s.id===id),add=(id,i,h,f)=>{ const d=S(id).sides[i]; d.heroes=[...(d.heroes||[]),h]; d.gens=[...d.gens,h]; if(f) S(id).facts.push(f); };
 add('s1874',0,'panwen','潘文杰在牡丹社事件中主要負責調停，本關讓他參戰是遊戲安排。'); add('s1806',0,'liangong'); add('s1895',0,'tangjing','唐景崧在 1895 年 6 月初就已內渡，沒有參加臺南的戰鬥，本關讓他登場是遊戲安排。'); }
Object.assign(LINE,{panwen:['能談，就不要打。不能談，就別怪我。','夠了，讓他們把傷者帶走。'],liangong:['金門的子弟，不怕浪！','船頭調轉，繼續追！'],tangjing:['黃虎旗在此！','電報發出去，看哪一國肯回覆。'],
 xuehong:['站出來的人，不分男女！','大會繼續，下一個誰要發言？'],yiren:['這裡是我們的家鄉！','清點彈藥，照顧傷者。'],jindao:['等他們上橋，再丟！','換位置，別讓他們看出我們只有幾個人。'],dezhang:['要帶人走，先拿出公文來。','快走，這裡有我。'],shouren:['山上的路，你追不上我。','走，天亮前回到山上。'],yuqingl:['放下武器！','繼續推進，封鎖路口。'],
 liangrong:['戰車，開路！','海灘清理完畢。'],guangqian:['跟著我，衝！','不要停，繼續往前！'],hulian:['固守，然後反擊！','把坑道再挖深一點。'],xingwen:['裝填，高角度發射！','弟兄們，站穩了。'],shengming:['這座島，一步也不退！','回碉堡，準備下一波。'],
 yefei:['渡海！一鼓作氣！','鞏固灘頭，等第二梯隊。'],xiaofeng:['船回來之前，守住這裡！','統計人數……快。'],aiping:['信號升起，三軍齊發！','高地拿下，通知艦隊。']});
DUEL.push(['jindao','yuqingl','三十個人，擋你一個營。','年輕人，不要白白送命。'],['yiren','yuqingl','你們來之前，臺中很平靜。','我接到的命令不是這樣寫的。'],['guangqian','xiaofeng','沙灘就是你們的終點！','沒有船，我們也不會退。'],['hulian','yefei','又見面了，葉司令。','古寧頭的帳，我還記著。'],['shengming','aiping','要這座島，踏過我們再說。','你是一位可敬的對手。'],['xingwen','yefei','打了日本人八年，現在換成你。','我也打過日本人。所以才可惜。'],['liangong','caiqian','蔡牽，今天前後都是我們的船！','邱良功！腿斷了還追？'],['panwen','saigo','將軍，到此為止吧。','那就請各社頭目來談。'],['tangjing','liuyong','淵亭兄，當年在越南多虧有你。','大人，這次別先走啊。'],['dezhang','yuqingl','抓人要有證據，這是法律。','現在是非常時期。'],['shouren','yuqingl','山裡的人，也有名字。','報告裡不會寫。']);

// ---- 吉普車：民國篇的坐騎 ----
class Jeep{ constructor(){ if(!ENVTEX) makeEnv(R3); this.g=new T.Group(); this.b=new T.Group(); this.g.add(this.b); this.mat=humanMat({skin:0x5a6040},'plain'); this.p=0; this.v=0; const w=()=>[[0,1]],c=0x5c6240,d=0x4a5034,k=0x1c1c1c,part=(par,x,y,z,f)=>{ const m=new Mk(mobile?.6:1); f(m); const n=new T.Group(); n.position.set(x,y,z); n.add(new T.Mesh(m.build(),this.mat)); par.add(n); return n; },bx=(m,x,y,z,a,h,l,q,rx=0)=>m.geo(new T.BoxGeometry(a,h,l),MX(x,y,z,rx),q,KD.cloth,w);
  part(this.b,0,0,0,m=>{ bx(m,0,.62,-.1,1.5,.16,3.3,d); for(const s of [-1,1]){ bx(m,s*.72,.95,-.75,.07,.56,1.7,c); bx(m,s*.72,.84,.3,.07,.3,.5,c); bx(m,s*.82,.98,1.15,.3,.05,.95,d); bx(m,s*.82,.98,-1.0,.3,.05,.8,d); m.ball(s*.42,1.0,1.76,.095,0xf4ecc8,KD.silk,w,[1,1,.5],12); } bx(m,0,.95,-1.6,1.5,.56,.07,c); bx(m,0,1.0,1.15,1.14,.44,1.12,c); bx(m,0,1.235,1.15,1.1,.04,1.14,shade(c,1.1)); bx(m,0,.98,1.73,1.14,.5,.05,d); for(let i=0;i<7;i++) bx(m,(i-3)*.075,.98,1.765,.03,.34,.02,k); bx(m,0,.62,1.95,1.6,.13,.12,d); for(const s of [-1,1]) bx(m,s*.66,1.42,.56,.04,.5,.04,d,-.16); bx(m,0,1.66,.52,1.36,.04,.04,d); bx(m,0,1.2,.6,1.36,.04,.04,d); bx(m,0,1.2,-.35,.9,.14,.5,0x6a5c38); bx(m,0,1.42,-.66,.9,.44,.1,0x6a5c38); m.geo(new T.TorusGeometry(.19,.018,7,20),MX(0,1.42,.32,-.9),k,KD.leather,w); m.geo(new T.CylinderGeometry(.36,.36,.2,20),MX(0,1.02,-1.75,PI/2),k,KD.leather,w); });
  this.wh=[[-.72,1.2],[.72,1.2],[-.72,-1.1],[.72,-1.1]].map(([x,z])=>part(this.g,x,.4,z,m=>{ m.geo(new T.CylinderGeometry(.4,.4,.24,22),MX(0,0,0,0,0,PI/2),k,KD.leather,w); m.geo(new T.CylinderGeometry(.2,.2,.26,14),MX(0,0,0,0,0,PI/2),0x6a7048,KD.steel,w); for(let i=0;i<5;i++) m.ball(0,Math.cos(i*1.257)*.3,Math.sin(i*1.257)*.3,.045,0x2e2e2e,KD.leather,w,[2.8,1,1],6); })); }
 anim(v,dt){ this.v+=(v-this.v)*Math.min(1,dt*5); this.p+=dt*(6+this.v); for(const q of this.wh) q.rotation.x+=this.v*dt/.4; this.b.position.y=.012*Math.sin(this.p*2.3)+.02*Math.sin(this.p*1.1)*clampN(this.v/9); if(this.v>5&&G&&Math.random()<dt*14) fx.burst(this.g.position.x-Math.sin(this.g.rotation.y)*1.6,this.g.position.y+.2,this.g.position.z-Math.cos(this.g.rotation.y)*1.6,1,0xb8a888,1.5,2,1.6); } }
// 現代部隊：射擊兵較多；主戰役也有砲擊；按鈕改成「車」
{ const t0=Game.prototype.troop; Game.prototype.troop=function(side,x,z,base,sh,o){ const S=side?this.B:this.A; if(!sh&&!(o&&(o.cart||o.ty))&&K_ALL[kitKey(S.grunt)]===K_MOD&&Math.random()<.22) sh=true; return t0.call(this,side,x,z,base,sh,o); };
 const u0=Game.prototype.update; Game.prototype.update=function(dt){ if(!this.jb){ this.jb=1; $('bH').textContent=this.st.era===4?'車':'馬'; } u0.call(this,dt); if(!this.over&&!this.sc&&this.st.hz0&&this.phase===1){ this.hq=(this.hq===undefined?16:this.hq)-dt; if(this.hq<=0){ this.hq=[16,12,9][SAVE.diff]; const h=this.hero; for(let i=0;i<3;i++) setTimeout(()=>{ if(G===this&&!this.over&&this.phase===1) this.shell(clamp(h.x+rnd(-6,6)*(i?1:.3),2-MW,MW-2),clamp(h.z+rnd(-6,6)*(i?1:.3),5-MD,MD-5)); },i*320); } } }; }
CUST.weapon[1].push(['rifle','刺刀步槍','rifle'],['smg','衝鋒槍','smg'],['mg','輕機槍','gatling'],['bazooka','火箭筒','cannon'],['mortar','迫擊砲','mortar'],['flamer','火焰噴射器','flamer'],['grenade','手榴彈','grenade'],['sniper','狙擊步槍','gun']);
