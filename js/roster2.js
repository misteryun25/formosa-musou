// ===== 第四批武將與牡丹社戰役 =====
const PIN={s1628:[120.14,23.0,'l'],s1635:[120.27,23.2,'r'],s1645:[120.56,24.15,'r'],s1652:[120.3,22.93,'r'],s1661:[120.14,23.0,'l'],s1674:[120.3,22.97,'r'],s1683:[119.6,23.56,'r'],s1721:[120.24,22.98,'r'],s1787:[120.45,23.48,'r'],s1884:[121.44,25.15,'l'],s1895:[120.16,23.0,'r'],s1896a:[121.53,25.03,'l'],s1896b:[120.62,23.62,'r'],s1898:[120.54,22.55,'r'],s1930:[121.18,24.03,'l'],s1633:[119.42,24.42,'r'],s1662:[120.2,22.72,'l'],s1806:[120.12,23.18,'l'],s1895b:[120.97,24.78,'l']};
Object.assign(HEROES,{
 yanshi:{name:'顏思齊',role:'笨港拓墾首領',era:0,style:'axes',wn:'開山雙斧',color:0x4aa8a0,stat:[5,4,2],ult:['spin','十寨開山',0x9af0e0],
  bio:'福建漳州人。相傳 1624 年在日本密謀起事失敗，和鄭芝龍等人一起逃到臺灣，在笨港（今北港、新港一帶）建立十個寨子，招募漳泉移民開墾。隔年打獵後染病去世。事蹟多出自後人記載，部分學者對細節存疑。',
  look:{skin:0xc88c5c,face:{id:61},hat:'headband',hatc:0x1f6a68,top:0x1f5a5c,sleeve:'short',collarc:0xe8c060,inner:0xc88c5c,open:1,buff:1.25,skirt:0x2a4a54,skirtLen:.44,trim:0xe0b04a,strap:0x6a4426,strap2:0x6a4426,sash:0xd87a2a,bracer:0x6a4426,legs:0x3a3230,legwrap:0x9a8660,boots:0x241c16,booth:.12,mantle:0x4a3626,beard:2,weapon:'axe',off:'axe'}},
 dongshi:{name:'董夫人',role:'延平王夫人',era:1,style:'fans',wn:'朱雀雙鐵扇',color:0xe86a7a,stat:[3,3,5],ult:['wave','宮門勸課',0xffb0b8],
  bio:'鄭成功的正室、鄭經的母親，名友，泉州人。她常勸子孫撫恤軍民。1681 年鄭經病逝後，她支持鄭克塽繼位，同年去世。鐵扇是遊戲設計的兵器。',
  look:{female:1,skin:0xf0caa8,hair:0x14100e,face:{jaw:.2,eye:1.3,anger:.4,id:62},hat:'crown',hatc:0xb8281e,top:0xa82a3a,sleeve:'wide',cuff:0xf0d080,collarc:0xf0d080,inner:0xf4ecdc,skirt:0x7a1c30,skirtLen:.86,trim:0xe8b850,sash:0xe0b040,panel:0xf0e4cc,legs:0x3a2a30,boots:0x5a1c28,booth:.3,cape:0x5a1428,neck:0xe8c060,weapon:'ironfan',off:'ironfan'}},
 linqi:{name:'林圯',role:'竹山屯墾部將',era:1,style:'hoe',wn:'九齒釘耙',color:0xb0a04a,stat:[4,5,2],ult:['slam','水沙連開墾',0xf0e08a],
  bio:'鄭成功的舊部。相傳率兩百多名部屬到水沙連一帶屯墾，與原住民族發生衝突，和百餘名部下戰死。竹山舊名「林圯埔」就是紀念他。這段開墾對當地族人來說，是土地被侵奪的歷史。',
  look:{skin:0xc89060,face:{id:63},hat:'bamboo',top:0x6a6a34,sleeve:'long',cuff:0x8a7a4a,collarc:0xc8b070,armor:0x5a5044,plate:'lame',pauldron:0x5a5044,plames:3,skirt:0x5a5a30,skirtLen:.46,trim:0xc8a050,sash:0x8a3a20,bracer:0x5a3a22,legs:0x3a342a,legwrap:0xa89868,boots:0x2a2018,booth:.14,beard:3,weapon:'rake'}},
 wusha:{name:'吳沙',role:'蛤仔難拓墾首領',era:2,style:'hoe',wn:'頭圍大鋤',color:0x9ac04a,stat:[4,4,3],ult:['slam','頭圍築土',0xe0f090],
  bio:'福建漳浦人，住在三貂角。1796 年帶領漳、泉、粵移民進入蛤仔難（今宜蘭），在烏石港南邊築土圍，就是「頭圍」。噶瑪蘭人抵抗，他一度退回三貂。後來天花流行，他送藥方救人，雙方才暫時和解。之後噶瑪蘭人仍大量失去土地。',
  look:{skin:0xba8050,face:{id:64},hat:'headband',hatc:0x5a7a34,top:0x5a7a3a,sleeve:'short',collarc:0xe4dcc0,inner:0xba8050,open:1,skirt:0x4a5a34,skirtLen:.32,trim:0xe4dcc0,strap:0x6a4a2a,sash:0xb8772a,pouch:0x6a4a2a,bracer:0x6a4a2a,legs:0x5a4c3a,legwrap:0xc0b080,boots:0x33271e,booth:.12,scarf:0xe0d0a0,beard:3,weapon:'hoe'}},
 linwuli:{name:'林武力',role:'大甲西社頭目',era:2,style:'sickle',wn:'割稻雙鐮',color:0xd08a4a,stat:[5,3,4],ult:['spin','西社怒火',0xffc48a],
  bio:'道卡斯族大甲西社的頭目。1731 年因官府勞役過重，率族人起事。隔年清軍支援部隊殺害五名大肚社運糧族人冒功，中部十多社一起響應，一度圍攻彰化縣城。事件平定後，多個村社被迫改名。',
  look:{skin:0x9a6038,hair:0x15100e,face:{id:65},hat:'headband',hatc:0xb8482a,longhair:1,top:0x9a6038,bare:1,buff:1.2,strap:0x7a3a20,strap2:0x7a3a20,skirt:0xa8482a,skirtLen:.36,ragged:1,trim:0xe8dcc0,sash:0x2a2a30,neck:0xf2ead8,claw:1,armlet:0xb8482a,bracer:0x7a3a20,legs:0x9a6038,boots:0x5a3a24,booth:.2,tattoo:1,weapon:'sickle',off:'sickle'}},
 changgeng:{name:'李長庚',role:'浙江水師提督',era:2,style:'cannon',wn:'霆船紅衣砲',color:0x5a9ae0,stat:[5,4,2],ult:['bombard','霆船齊轟',0xa8d4ff],
  bio:'福建同安人，主持建造高大的「霆船」，在海上追擊蔡牽多年。1806 年在鹿耳門一帶圍困蔡牽，1808 年初追到黑水洋時中砲身亡。部將王得祿、邱良功兩年後才消滅蔡牽。',
  look:{skin:0xd29c70,face:{id:66},hat:'qhelm',hatc:0x4a5a70,top:0x1f4a80,sleeve:'long',cuff:0xd8b050,armor:0x4a5868,plate:'stud',studc:0xe0b850,pauldron:0x4a5868,plames:4,skirt:0x1f4a80,skirtLen:.62,tasset:2,trim:0xe0b850,belt:0x3a2418,panel:0x8a1c1c,bracer:0x4a5868,legs:0x26262a,boots:0x1a1a1c,booth:.42,cape:0x1c3a6a,beard:3,weapon:'cannon'}},
 caiqian:{name:'蔡牽',role:'自號鎮海王的海盜',era:2,style:'anchor',wn:'沉舟鐵錨',color:0x3ac0b8,stat:[5,4,2],ult:['slam','沉舟鹿耳門',0x8af0e8],
  bio:'福建同安人，嘉慶年間的海盜首領，船隊曾達百餘艘。1805 到 1806 年攻打臺灣，自號「鎮海王」，沉船堵塞鹿耳門並圍攻府城。1809 年在浙江外海被王得祿、邱良功夾擊，船沉身亡。',
  look:{skin:0xb87a4c,face:{id:67},hat:'headband',hatc:0x1a4a52,top:0x1c3a4a,sleeve:'short',collarc:0xe0b040,inner:0xb87a4c,open:1,buff:1.35,skirt:0x2a2a34,skirtLen:.42,trim:0xe0b040,strap:0x3a2a20,strap2:0x3a2a20,sash:0xb8281e,sash2:0xe0b040,neck:0xe0b040,armlet:0xe0b040,bracer:0x3a2a20,legs:0x3a342e,boots:0x1e1814,booth:.34,cape:0x14343c,beard:3,weapon:'anchor'}},
 caima:{name:'蔡牽媽',role:'鎮海夫人',era:2,style:'cannon',wn:'抬槍手砲',color:0xf08a3a,stat:[5,2,4],ult:['bombard','夫人放砲',0xffc080],
  bio:'蔡牽的妻子，民間稱她「蔡牽媽」。傳說她擅長火砲、精通海戰，還能指揮一支女兵。真實姓名與出身說法不一，屬於民間傳說色彩很濃的人物。',
  look:{female:1,skin:0xd89c70,hair:0x1a1210,face:{jaw:.3,eye:1.2,anger:1,id:68},hat:'headband',hatc:0xd8581e,top:0xc8501c,sleeve:'short',collarc:0xf0d080,inner:0x2a2a30,open:0,skirt:0x2a3a44,skirtLen:.44,trim:0xf0c050,strap:0x4a2e1c,strap2:0x4a2e1c,pouch:0x4a2e1c,sash:0x1f6a68,bracer:0x5a3a22,legs:0x2a2a30,boots:0x3a2418,booth:.42,bootcuff:0x6a4a30,neck:0xe0b040,cape:0x1c4a50,capew:.8,weapon:'handcannon'}},
 taichao:{name:'戴潮春',role:'八卦會領袖',era:2,style:'flag',wn:'八卦令旗',color:0xe0c040,stat:[3,4,4],ult:['wave','八卦聚義',0xfff090],
  bio:'彰化四張犁人，字萬生。原本辦團練維持治安，加入的人愈來愈多，官府開始鎮壓。1862 年起事攻下彰化城，自稱東王。這場戰事斷續延續約三年，是清代臺灣歷時最久的民變。',
  look:{skin:0xd8a47a,face:{id:69},hat:'headband',hatc:0xd8a020,top:0xc89a20,sleeve:'wide',cuff:0x7a1c1c,collarc:0x7a1c1c,inner:0xf0ead8,skirt:0xb88a1c,skirtLen:.76,trim:0x8a2018,sash:0x7a1c1c,panel:0x7a1c1c,badge:0xf0e0a0,legs:0x2a2a30,boots:0x1a1a1c,booth:.32,cape:0x7a1c1c,beard:2,weapon:'flag'}},
 aluku:{name:'阿祿古',role:'牡丹社頭目',era:2,style:'throw',wn:'石門標槍',color:0xd0483a,stat:[5,3,5],ult:['jrain','石門落石',0xff9a80],
  bio:'排灣族牡丹社的頭目。1874 年 5 月 22 日，日軍進入石門峽谷，族人憑險抵抗，阿祿古與兒子在這場戰鬥中陣亡。各種文獻對他名字的寫法不同。',
  look:{skin:0x94583a,hair:0x120e0c,face:{id:70},hat:'headband',hatc:0xb8281e,beads:1,longhair:1,top:0x1c1c22,vest:1,open:1,buff:1.15,collarc:0xd0482a,skirt:0x22222a,skirtLen:.38,trim:0xd8582a,sash:0xb8281e,neck:0xe8a030,claw:1,armlet:0xd8a040,bracer:0x5a3420,legs:0x94583a,boots:0x5a3a24,booth:.18,mantle:0x8a2a1c,tattoo:1,weapon:'javelin',back:'javelin'}},
 shenbao:{name:'沈葆楨',role:'欽差大臣',era:2,style:'fan',wn:'籌海羽扇',color:0x7ac8d8,stat:[3,3,4],ult:['wave','億載金城',0xc0f0f8],
  bio:'福州人，林則徐的女婿，主持福州船政。1874 年日軍出兵臺灣時奉命渡海籌防，修築「億載金城」，並奏請解除渡臺禁令、開通山路、增設臺北府。他與日軍沒有直接交戰。',
  look:{skin:0xe2b48e,face:{id:71},hat:'liang',top:0x1c3450,sleeve:'wide',cuff:0x4a90b8,stand:1,collarc:0x4a90b8,skirt:0x1c3450,skirtLen:.9,trim:0xd8b050,badge:0xe0c060,neck:0xb8482a,panel:0x2a5a80,legs:0x26262a,boots:0x141418,booth:.34,mantle:0x16283e,beard:3,weapon:'feather'}},
 saigo:{name:'西鄉從道',role:'臺灣蕃地事務都督',era:2,style:'gatling',wn:'加特林機關砲',color:0xd8a050,stat:[5,3,2],ult:['volley','都督彈幕',0xffd090],
  bio:'薩摩藩出身的日本陸軍中將，西鄉隆盛的弟弟。1874 年不顧政府延後的命令，率約三千六百人登陸恆春半島。戰鬥死者不多，但有五百多名士兵病死。職稱中的「蕃地」是當時日方用語，帶有歧視。',
  look:{skin:0xe0b48c,hair:0x1c1816,face:{id:72},hat:'kepi',hatc:0x1c2038,top:0x1c2238,sleeve:'long',cuff:0xd8b050,stand:1,collarc:0xd8b050,buttons:0xe0b850,epaulet:0xe0b850,skirt:0x1c2238,skirtLen:.28,trim:0xd8b050,belt:0x3a2418,strap:0xe8e0d0,legs:0xe8e2d4,boots:0x141416,booth:.48,badge:0xd8b050,cape:0x5a1a20,beard:3,weapon:'gatling'}},
 qiufeng:{name:'丘逢甲',role:'義軍統領・詩人',era:3,style:'brush',wn:'千鈞大筆',color:0x8a9ae0,stat:[4,2,5],ult:['wave','揮毫抗議',0xb8c4ff],
  bio:'客家籍進士、詩人。1895 年聯合士紳血書反對割臺，倡議建立臺灣民主國，擔任義軍統領。日軍逼近後，他在同年夏天內渡廣東，當時與後世對此評價不一。他終生寫詩懷念臺灣。',
  look:{skin:0xe4b892,face:{id:73},hat:'skullcap',hatc:0x1c1e26,top:0x3a4a8a,sleeve:'wide',cuff:0xe8e4d8,collarc:0xe8e4d8,inner:0xf4f0e4,skirt:0x34437a,skirtLen:.84,trim:0xd8b050,sash:0x1c1e2a,panel:0xe8e0cc,legs:0x26262a,boots:0x18181a,booth:.28,beard:1,scarf:0x8a1c24,weapon:'brush'}},
 shaozu:{name:'姜紹祖',role:'敢字營統領',era:3,style:'pistols',wn:'敢字雙短銃',color:0xff7a4a,stat:[4,2,5],ult:['volley','敢字當先',0xffb090],
  bio:'北埔「金廣福」墾首家族的後代。1895 年用家產招募「敢字營」，隨吳湯興抗日。7 月反攻新竹時被俘，死在獄中，年約二十歲。',
  look:{skin:0xe2b088,face:{id:74},hat:'turban',hatc:0xc83a1e,top:0x2a3444,sleeve:'long',cuff:0xe8784a,stand:1,collarc:0xe8784a,armor:0x5a3420,plate:'stud',studc:0xe0b050,skirt:0x2a3444,skirtLen:.4,trim:0xe8a050,strap:0x6a4426,strap2:0x6a4426,pouch:0x5a3a22,sash:0xc83a1e,bracer:0x5a3a22,legs:0x2a2a30,legwrap:0xb8a888,boots:0x241c16,booth:.14,cape:0xa82e18,capew:.7,beard:0,weapon:'pistol',off:'pistol'}},
 yuqing:{name:'余清芳',role:'西來庵事件領袖',era:3,style:'charm',wn:'七星劍與靈符',color:0xf0c040,stat:[3,3,4],ult:['charms','西來庵靈符',0xffe080],
  bio:'曾任巡查補。1915 年以臺南西來庵為據點，聯合江定、羅俊籌劃抗日，宣稱靈符能避刀槍，並以寺廟捐款作為經費。事件後八百多人被判死刑，引起輿論譁然，部分人獲得減刑；噍吧哖一帶也有許多居民喪生。',
  look:{skin:0xd8a478,face:{id:75},hat:'scholar',hatc:0x2a2418,top:0xd09a1c,sleeve:'wide',cuff:0x2a2a34,collarc:0x2a2a34,inner:0xf0ead8,skirt:0xc08a18,skirtLen:.8,trim:0x2a2a34,sash:0xa8281c,panel:0x2a2a34,badge:0xf4ecd8,legs:0x2a2a30,boots:0x1a1a1c,booth:.24,beard:1,neck:0x7a2a1c,weapon:'sword',off:'talis'}},
 liaotian:{name:'廖添丁',role:'民間傳說的義賊',era:3,style:'fist',wn:'無影拳腳',color:0xb0b8c8,stat:[4,2,5],ult:['spin','飛簷走壁',0xe0e8ff],
  bio:'臺中清水人。日治初期多次犯案並逃避追捕，1909 年在八里的山洞身亡，年僅二十六歲左右。說書、歌仔戲與廣播劇把他塑造成劫富濟貧的義賊，這些情節大多是後人創作。',
  look:{skin:0xd8a074,face:{id:76},hat:'baseball',hatc:0x5a5040,top:0x3a3a42,sleeve:'long',cuff:0x2a2a30,collarc:0xb8b0a0,inner:0xe8e0d0,open:1,skirt:0x34343c,skirtLen:.24,trim:0x9a9080,sash:0x8a1c1c,bracer:0xd8d0bc,legs:0x2a2a32,legwrap:0xd8d0bc,boots:0x1a1818,booth:.12,scarf:0xa82420,beard:0}}
});
Object.assign(VIEW,{
 yanshi:['folk','在新土地立足','逃離日本，也回不了家鄉。要活下來，就得在笨港砍出一片田。'],
 dongshi:['zheng','守住鄭家的門風','丈夫與兒子都忙著打仗，她在意的是將士的家眷有沒有飯吃。'],
 linqi:['zheng','帶著舊部開墾','軍糧要從土裡長出來。但是他看上的土地，早就有人居住。'],
 wusha:['folk','替移民找一塊地','有人稱他開蘭始祖，噶瑪蘭人卻因此失去家園。'],
 linwuli:['native','不再替官府白做工','勞役一件接一件，族人連自己的田都來不及收。'],
 changgeng:['qing','掃清海上盜匪','恨的是海盜，更恨後方扣住糧餉與船料的官員。'],
 caiqian:['folk','海上不必向誰磕頭','船隊靠收取通行費壯大。商人怕他，也有不少人靠他吃飯。'],
 caima:['folk','自己的船自己守','傳說裡，船上最準的那門砲歸她管。'],
 taichao:['folk','團練變成反抗軍','本來是為了保護鄉里，官府抓人之後，就沒有回頭路了。'],
 aluku:['native','外人不能帶兵進山','不論來的是哪一國的軍隊，沒有經過同意，就是入侵。'],
 shenbao:['qing','籌防與建設並行','不急著開戰，先把砲臺、道路與電報備好，讓對手知難而退。'],
 saigo:['sea','以問罪之名出兵','名義是替遇害的琉球人討公道，背後也想試探清朝對臺灣的態度。'],
 qiufeng:['folk','用筆喚起抵抗','條約沒有問過臺灣人。他先用血書抗議，再組織義軍。'],
 shaozu:['folk','敢字當先','家裡有田有屋，大可以離開。他選擇賣掉家產買槍。'],
 yuqing:['folk','借神明之力聚眾','相信靈符的人很多，走投無路的人更多。'],
 liaotian:['folk','不讓警察抓到','真實的他是逃犯，傳說裡的他是英雄。人們需要一個敢戲弄警察的人。']
});
glamAll();
const FACE2={
 yanshi:{f:{es:'round',br:'fierce',bs:'full',wid:1.08,sq:.9,nw:1.25,scar:1,anger:1.3,age:1,bc:0x1c1614},hv:'bun',sh:1.18,tall:1.05},
 dongshi:{female:1,f:{es:'fem',br:'fem',wid:.96,len:1.0,nw:.88,lip:1.05,anger:.3,jaw:.18,mc:.8,mole:[.028,1.652]},hatc:0xb8281e,tall:1.0},
 linqi:{f:{es:'narrow',br:'bushy',bs:'short',wid:1.07,sq:.8,nw:1.35,cheek:1.3,age:2,anger:1.1,scar:2,bc:0x3a322c},sh:1.14,tall:.98,bel:.3},
 wusha:{f:{es:'gentle',br:'bushy',bs:'full',wid:1.04,fat:.3,nw:1.3,lip:1.15,age:3,anger:.3,mc:1.5,bc:0xc0bab0,bg:1},hv:'short',hair:0x8a847c,sh:1.05,tall:.96},
 linwuli:{f:{es:'phoenix',br:'sword',bs:'',wid:1.0,sq:.6,ridge:1.3,nw:1.25,lip:1.2,cheek:1.4,anger:1.5,scar:4,fr:'wisp'},hv:'feath',sh:1.1,tall:1.03},
 changgeng:{f:{es:'sharp',br:'long',bs:'san',wid:1.02,sq:.6,nw:1.1,hump:.5,age:2,anger:1.2,bc:0x4a4440},hatc:0x4a5a70,sh:1.08,tall:1.04},
 caiqian:{f:{es:'narrow',br:'fierce',bs:'mutton',wid:1.1,sq:1,nw:1.35,ridge:1.4,scar:3,anger:1.6,mc:1.5,age:1},hv:'spiky',sh:1.22,tall:1.08,bel:.2},
 caima:{female:1,f:{es:'femsharp',br:'fem',wid:.98,cheek:1.2,nw:.95,lip:1.15,anger:1,jaw:.28,mc:1.5,fr:'side'},hv:'bun',tall:1.03},
 taichao:{f:{es:'gentle',br:'sword',bs:'ba',wid:1.0,nw:1.05,anger:.7,age:1,sq:.3,cheek:1.1},hv:'queue',tall:1.0},
 aluku:{f:{es:'deep',br:'bushy',bs:'',wid:1.03,sq:.6,ridge:1.4,nw:1.25,lip:1.2,cheek:1.5,age:1,anger:1.3,mc:-1},hv:'feath',sh:1.12,tall:1.05},
 shenbao:{f:{es:'tired',br:'flat',bs:'san',wid:.97,len:1.06,fat:-.4,nw:.98,age:2,anger:.5,bc:0x8a847c,bg:1},sh:.94},
 saigo:{f:{es:'round',br:'bushy',bs:'full',wid:1.09,fat:.5,sq:.7,nw:1.15,anger:.9,age:1,bc:0x1c1816},bel:.4,sh:1.1,tall:1.0},
 qiufeng:{f:{es:'gentle',br:'arch',bs:'pencil',wid:.93,len:1.03,jaw:.35,nw:.9,anger:.4,mc:.3},sh:.92,arm:.95,tall:1.0},
 shaozu:{f:{es:'sharp',br:'thin',bs:'',wid:.93,jaw:.25,nw:.92,lip:1.05,anger:1,mc:1.8,fr:'bang'},sh:.96,tall:.99},
 yuqing:{f:{es:'narrow',br:'arch',bs:'goat',wid:.98,nw:1.05,fat:-.3,anger:.8,mc:-.5,age:1},hv:'low',tall:.98},
 liaotian:{f:{es:'phoenix',br:'sword',bs:'',wid:.96,sq:.3,nw:1.0,anger:.7,mc:2.5,fr:'short'},tall:1.0}
};
for(const id of Object.keys(FACE2)){ const L=HEROES[id].look,{f,...o}=FACE2[id]; Object.assign(L,o); for(const k of ['top','skirt','cape']) if(o[k]) L[k]=vivid(o[k]); L.face={...L.face,scar:0,age:0,...f}; delete L.locks; }
// ---- 既有武將換上新兵器 ----
{ const re=(id,style,wn,o)=>{ const H=HEROES[id]; H.style=style; H.wn=wn; delete H.shot; delete H.wind; Object.assign(H.look,o); for(const k in o) if(o[k]===null) delete H.look[k]; };
 re('chenyong','fan','治世摺扇',{weapon:'fan',off:null}); re('hebin','abacus','通事大算盤',{weapon:'abacus',off:null}); re('jinniang','charm','短刀與平安符',{weapon:'dao',off:'talis'}); }
// ---- 牡丹社戰役 ----
TROOPS.paiwan={skin:0x94583a,hair:0x120e0c,hat:'headband',hatc:0xb8281e,longhair:1,top:0x22222a,skirt:0x2a2a34,legs:0x94583a,trim:0xd8582a,sash:0xb8281e,weapon:'paiwan'};
TROOPS.paiwang={skin:0x94583a,hair:0x120e0c,hat:'headband',hatc:0xe0a030,longhair:1,top:0x5a2a1c,skirt:0x22222a,legs:0x94583a,trim:0xe0a030,weapon:'musket',shoot:1};
K_ALL.paiwan=K_NAT;
STAGES.splice(STAGES.findIndex(q=>q.id==='s1884'),0,{id:'s1874',era:2,year:'1874',place:'恆春・石門',title:'石門峽谷',scene:'cliff',envx:{pave:0,stars:0,cloud:0,g:[0x8c8468,0x6f7a4a,0x9a8e70],sides:{w:'cliff',e:'cliff',n:'hill',s:'hill'},sky:0x4a86b0,mid:0xe0d8c0,fog:0xc8cdb8,sun:0xfff0d0,amb:0xa8b4b0,far:0x4a6a4c},
  sides:[{name:'牡丹社與高士佛社',heroes:['aluku'],cmd:'aluku',grunt:'paiwan',shooter:'paiwang',gens:[['高士佛社勇士','paiwan','sword'],['山地獵手','paiwang','gun'],['守谷勇士',off('paiwan',{weapon:'shortspear',shield:'round'}),'shield']]},
   {name:'日本遠征軍',heroes:['saigo'],cmd:'saigo',grunt:'jp',shooter:'jpg',gens:[['熊本鎮臺小隊長','jp','sword'],['施耐德槍隊長','jpg','gun'],['薩摩士族隊長',off('jp',{weapon:'katana',hatc:0x8a2424}),'blade']]}],
  intro:['日本以琉球人在八瑤灣遇害為理由，派兵登陸恆春半島。','石門兩側都是峭壁，中間只有一條溪。牡丹社人在這裡等著他們。'],
  events:[['rescue','受困的高士佛社族人','峽谷東側有族人被圍，快去救援！'],['intercept','日軍斥候隊','別讓斥候把山路畫成地圖！']],
  facts:['1871 年，漂流到八瑤灣的宮古島民有五十四人遇害，另有十二人獲救。語言不通與誤會造成的經過，各方說法至今仍有差異。','1874 年 5 月 22 日的石門之役，牡丹社頭目阿祿古父子陣亡。西鄉從道當天是否親臨前線，遊戲沒有依照史實安排。'],
  truth:'日軍在 6 月分三路攻入牡丹社與高士佛社，燒毀房舍。之後軍中疾病蔓延，死者遠多於戰死者。同年 10 月清、日在北京簽約，清朝支付五十萬兩，日軍 12 月撤離。清朝從此開始積極經營臺灣。'});
CHAP.s1874=[
  {t:'八瑤灣的漂流者',y:'1871 年冬',p:'八瑤灣往雙溪口',k:'escape',o:'倖存的宮古島民',A:{heroes:['aluku']},B:{name:'失控的追趕者',grunt:'paiwan',shooter:'paiwang',gens:[['追趕的勇士','paiwan','sword'],['帶路的獵手','paiwang','gun'],['持盾勇士',off('paiwan',{weapon:'shortspear',shield:'round'}),'shield']]},i:['一艘宮古島的船被颱風吹到八瑤灣，六十六人上岸。','語言不通，誤會愈來愈深。如果有人能把他們平安送到漢人村莊……'],say:['別拔刀，他們只是迷路的人！','後面還有人追來！','前面就是雙溪口了。'],r:'史實中，五十四名宮古島民遇害，另外十二人躲進漢人村莊，由楊友旺等人保護，後來平安送回琉球。本章是「如果有人護送」的假想劇本，阿祿古參與其中也是遊戲安排。'},
  {t:'石門伏擊',y:'1874 年 5 月 22 日',p:'石門峽谷',k:'hunt',need:170,lim:160,A:{heroes:['aluku']},i:['日軍小隊沿四重溪走進峽谷，兩邊是幾十公尺高的石壁。','等他們走到溪水中央，再動手。'],say:['躲在石頭後面，等他們走近。','丟石頭！投標槍！','他們有人爬上石壁了！'],r:'日軍約一百多人在石門與數十名族人交戰。日軍派人攀上峭壁從上方射擊，族人被迫撤退，阿祿古父子陣亡。這是整場事件最主要的一次戰鬥。'},
  {t:'欽差渡海',y:'1874 年夏',p:'安平二鯤鯓',k:'hold',o:'億載金城的工匠',d:140,A:{heroes:['shenbao']},scene:'fort',envx:{},hz:'shell',i:['沈葆楨奉命來臺籌防，一面交涉，一面趕造新式砲臺。','如果日軍提早打過來，這座還沒完工的砲臺撐得住嗎？'],say:['磚塊不夠，先把土牆堆高！','工匠退到後面，砲位留人！','只要砲臺蓋起來，對方就不敢輕動。'],r:'史實中兩軍沒有在安平交戰，本章是假想的攻防。二鯤鯓砲臺 1874 年動工、1876 年完成，是臺灣第一座西式砲臺，城門上「億載金城」四個字由沈葆楨題寫。'}];
WHATIF.s1874=[1,'如果牡丹社守住石門，日本遠征軍可能提早撤退，清朝也少了一個理由急著開山撫番。原住民族與兩個帝國的關係，也許會慢一點改變。'];
{ const T3=TIMELINE.find(t=>t[1].some(r=>r[2]==='s1884'))[1]; const at=y=>{ const i=T3.findIndex(r=>parseInt(r[0])>y); return i<0?T3.length:i; }; for(const r of [['1731','大甲西社事件，中部平埔族群聯合反抗勞役'],['1796','吳沙率移民進入蛤仔難，築頭圍'],['1862','戴潮春起事，攻下彰化城'],['1874','牡丹社事件，日軍攻打石門','s1874']]) if(!T3.some(q=>q[2]===r[2]&&r[2])) T3.splice(at(+r[0]),0,r);
 const T4=TIMELINE.find(t=>t[1].some(r=>r[2]==='s1930'))[1]; for(const r of [['1909','廖添丁在八里身亡，成為民間傳說'],['1915','西來庵事件，余清芳等人起事失敗']]){ const i=T4.findIndex(q=>parseInt(q[0])>+r[0]); T4.splice(i<0?T4.length:i,0,r); } }
DLG.s1874={a:[['saigo','五十四條人命，總要有人負責。清國說這裡不歸他們管，那就由我來管。'],['aluku','我不認識你說的那些國家。這條溪上面，是牡丹社。'],['saigo','交出凶手，我不為難其他部落。'],['aluku','帶著大砲來談道理的人，我們見過很多了。石門只有這麼寬，你進來試試。']],
  c:['saigo','從兩側的石壁爬上去！居高臨下射擊！'],e:[['aluku','頭目可以倒下，山不會倒。'],['shenbao','敵軍退了，但是再不建砲臺、不修路，下一次還會有人來。'],['','日軍十二月離開。隔年清朝設恆春縣，士兵開始往山裡修路，部落面對的壓力才正要開始。']]};
CARD.s1874=[['地名','石門古戰場','位在屏東縣牡丹鄉，四重溪穿過兩座石山之間。今天仍能看見當年攻防的峭壁地形。'],['建設','億載金城','沈葆楨請法國工程師設計的西式砲臺，1876 年完工，是臺灣第一座能安放大型洋砲的砲臺。'],['制度','解除渡臺禁令','沈葆楨奏請廢除限制漢人渡臺與進入山區的規定，1875 年獲准。移民更加自由，原住民族的土地卻受到更多侵占。']];
QUIZ.s1874=[['1874 年日本出兵臺灣，用的是什麼理由？',['琉球漂流民在臺灣遇害','荷蘭人邀請日本協防','清朝拒絕賣茶葉給日本'],'1871 年宮古島民在八瑤灣遇難後遇害，日本三年後以此為由出兵。'],['「億載金城」是誰主持修建的？',['沈葆楨','施琅','乃木希典'],'沈葆楨為了籌備海防，在安平修建二鯤鯓砲臺，並題寫門額。']];
// ---- 加入既有戰役 ----
{ const S=id=>STAGES.find(s=>s.id===id),add=(id,i,h,o={})=>{ const d=S(id).sides[i]; d.heroes=[...(d.heroes||[]),h]; if(o.cmd) d.cmd=h; else if(o.at!==undefined){ d.gens=d.gens.slice(); d.gens[o.at]=h; } else d.gens=[...d.gens,h]; if(o.f) S(id).facts.push(o.f); };
 add('s1633',0,'yanshi',{at:2,f:'顏思齊 1625 年就已去世，本關讓他和鄭芝龍並肩作戰是遊戲安排。'});
 add('s1662',0,'dongshi',{at:1,f:'董夫人當時人在廈門，沒有隨軍渡海，本關讓她上陣是遊戲安排。'});
 add('s1674',0,'linqi',{f:'林圯率部屯墾竹山的年代說法不一，他參加演武是遊戲安排。'});
 add('s1806',0,'changgeng',{at:0}); add('s1806',1,'caiqian',{cmd:1}); add('s1806',1,'caima',{at:1,f:'「蔡牽媽」的事蹟多來自民間傳說，是否參加這一戰沒有可靠記載。'});
 add('s1895b',0,'shaozu',{at:1}); add('s1895b',0,'qiufeng',{f:'丘逢甲在日軍南下前後已內渡廣東，沒有參加新竹的戰鬥，本關讓他登場是遊戲安排。'});
 const o=CHAP.s1806[2].o; o[1]='caima'; o[2]='caiqian'; CHAP.s1806[1].A.heroes.push('changgeng'); for(const i of [0,1]) CHAP.s1895b[i].A.heroes.push('shaozu');
 for(const [id,a,b] of [['s1806','@蔡牽','caiqian'],['s1895b','@姜紹祖','shaozu']]) for(const l of [...DLG[id].a,DLG[id].c,...DLG[id].e]) if(l[0]===a) l[0]=b;
 DLG.s1806.a.splice(2,0,['changgeng','蔡牽，我追了你十年。這次你自己把退路堵死了。']); DLG.s1806.a.splice(4,0,['caima','老爺，跟他們囉嗦什麼？砲已經裝好了。']);
 DLG.s1895b.a.splice(3,0,['qiufeng','我們用血寫過信，說「桑梓之地，義與存亡」。今天輪到用命來寫。','改寫自 1895 年臺灣士紳電文']);
 DLG.s1633.a.push(['yanshi','兄弟，笨港的弟兄都到齊了。先砍船，再喝酒！']); DLG.s1674.a.push(['linqi','俺只帶了釘耙來。田裡、陣上，一樣好用！']); DLG.s1662.a.splice(3,0,['dongshi','孩子，去吧。對自己人，能少殺一個就少殺一個。']); }
Object.assign(LINE,{
 yanshi:['砍樹砍人，都是這兩把斧！','今晚開席，十寨的弟兄都來！'],dongshi:['將士的家小，都等著你們平安回去。','別追了，讓他們走。'],linqi:['來，讓你嘗嘗釘耙的滋味！','地翻好了，可以下種。'],wusha:['有話好說，不然鋤頭不長眼。','先築土圍，再搭寮。'],
 linwuli:['我們不是官府的牛！','告訴縣官，西社的人站起來了！'],changgeng:['霆船的砲，你躲得過嗎？','追！不要讓他們逃回外海！'],caiqian:['敢擋鎮海王的船？','錨收起來，下一個港口！'],caima:['老娘這一砲，可不長眼睛。','裝藥！下一個是誰？'],
 taichao:['八卦旗下，都是兄弟！','豎旗！進彰化城！'],aluku:['這條溪，不歡迎帶槍的人。','收回標槍，守住隘口。'],shenbao:['不戰而退敵，才是上策。','傳令：砲臺繼續趕工。'],saigo:['機關砲，向前推！','清點人數。病倒的先送回船上。'],
 qiufeng:['筆比刀重，你接得住嗎？','這一戰，我要寫進詩裡。'],shaozu:['旗上寫著「敢」，你敢不敢？','敢字營，再往前！'],yuqing:['神明在上，刀槍不入！','把符分給弟兄們。'],liaotian:['要抓我？先追得上再說！','東西還給窮人，我先走一步。']});
DUEL.push(['changgeng','caiqian','蔡牽！今天不會再讓你跑掉。','李提督，你的船料又被扣住了吧？'],['wangde','caiqian','鹿耳門的水道，我比你熟。','那就看誰先擱淺！'],['caima','changgeng','提督大人，我先敬你一砲。','女流也上陣？來得好。'],['aluku','saigo','你的機關砲，爬不上這座山。','山總有路可以走。'],['shenbao','saigo','中將遠來，水土不服吧？','欽差大人，我們要的是賠償。'],['shaozu','nogi','少年的命，換你一條退路！','可惜了，這樣的年輕人。'],['yanshi','zhilong','老弟，船給你管，田給我開。','大哥，海上的錢比較快。'],['linqi','chenyong','軍師，釘耙也算兵器嗎？','能種出糧食的，都是好兵器。'],['dongshi','fengxi','侍衛長，刀該指向誰？','夫人……屬下不敢。'],['qiufeng','liuyong','將軍，臺南就拜託您了。','先生的詩，留著給後人看。']);
Object.assign(PIN,{s1874:[120.76,22.11,'r']});
const BYERA=new Set(['wusha','linwuli','taichao','yuqing','liaotian']); // 沒有專屬戰役：完成同時期任一戰役就能使用
