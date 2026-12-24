const $=i=>document.getElementById(i),R=n=>Math.floor(Math.random()*n),cl=(v,cap)=>Math.max(0,Math.min(cap||100,v));
const N={w:"ဉာဏ်ပညာ",h:"ကျန်းမာရေး",l:"ရုပ်ရည်",s:"စိတ်ခွန်အား",fm:"ဂုဏ်သတင်း",m:"ငွေ",lang:"ဘာသာစကား"},ST=["w","h","l","s","fm"];
const ETH=["ဗမာ","ရှမ်း","ကရင်","ကချင်","ရခိုင်","မွန်","ချင်း","အခြား"],REL=["ဗုဒ္ဓဘာသာ","ခရစ်ယာန်","အစ္စလာမ်","ဟိန္ဒူ"],FAM=["ဆင်းရဲသော","အလတ်စား","ချမ်းသာသော"],RGN=["မြို့ကြီး","ကျေးလက်","ပဋိပက္ခဒေသ"];
const SKIN_NAME=["အဖြူရောင်နီး","အဝါဖျော့","အညိုရောင်"];
const ETH_WEAR=[
  {n:"ဗမာ ရိုးရာဝတ်စုံ",wrap:"#a93b45",trim:"#e8c86a",top:"#f6efe0",head:"#9c2f38"},
  {n:"ရှမ်း ရိုးရာဝတ်စုံ",wrap:"#7d4ea0",trim:"#f0d489",top:"#f2ece0",head:"#6f3f8e"},
  {n:"ကရင် ရိုးရာဝတ်စုံ",wrap:"#3f6f55",trim:"#f1cd76",top:"#eef0df",head:"#2f5a45"},
  {n:"ကချင် ရိုးရာဝတ်စုံ",wrap:"#8c2f2c",trim:"#f2d27d",top:"#f0e4d2",head:"#75251f"},
  {n:"ရခိုင် ရိုးရာဝတ်စုံ",wrap:"#2d5d8a",trim:"#eac977",top:"#f3eee4",head:"#234a70"},
  {n:"မွန် ရိုးရာဝတ်စုံ",wrap:"#2f6b6b",trim:"#f0cf78",top:"#f0ede1",head:"#255757"},
  {n:"ချင်း ရိုးရာဝတ်စုံ",wrap:"#6d4b86",trim:"#f5d27f",top:"#efe6dc",head:"#58396f"},
  {n:"ခေတ်ပေါ် ဝတ်စုံ",wrap:"#4d6b78",trim:"#b9a36f",top:"#e8e3d2",head:"#33231a"}
];
const RG=y=>y<1937?"ဗြိတိသျှကိုလိုနီခေတ်":y<1948?"ကိုလိုနီ/ဂျပန်သိမ်းခေတ်":y<1962?"ပါလီမန်ဒီမိုကရေစီခေတ်":y<1988?"မဆလ (ဦးနေဝင်း) ခေတ်":y<2011?"စစ်အစိုးရခေတ်":y<2016?"ပြုပြင်ပြောင်းလဲရေးအစ (USDP)":y<2021?"NLD အစိုးရခေတ်":y<2030?"စစ်ကောင်စီခေတ်":y<2040?"ဖက်ဒရယ်ဒီမိုကရေစီ ပြုပြင်ရေးခေတ် (စိတ်ကူး)":y<2100?"တိုးတက်ရေးပါတီခေတ် (စိတ်ကူး)":"ဖွံ့ဖြိုးသော ဖက်ဒရယ်နိုင်ငံ (စိတ်ကူး)";
const SE=["ဇန်နဝါရီ - လွတ်လပ်ရေးနေ့","ဖေဖော်ဝါရီ - ပြည်ထောင်စုနေ့","မတ် - စာမေးပွဲရာသီ","ဧပြီ - သင်္ကြန်ရေပက်ပွဲ","မေ - ကဆုန်လပြည့်","ဇွန် - မိုးရာသီစ","ဇူလိုင် - ဝါဆိုလပြည့်","ဩဂုတ် - မိုးသည်း","စက်တင်ဘာ - မိုးကုန်ခါနီး","အောက်တိုဘာ - သီတင်းကျွတ်","နိုဝင်ဘာ - တန်ဆောင်မုန်း","ဒီဇင်ဘာ - ဆောင်းရာသီ"];

const MJ=[
  {n:"ဆေးပညာ",s:"s",min:85,d:6,c:1,j:"doc"},
  {n:"အင်ဂျင်နီယာ",s:"s",min:75,d:5,c:1,j:"eng"},
  {n:"ကွန်ပျူတာသိပ္ပံ (CS)",s:"s",min:72,d:4,c:1,j:"cs"},
  {n:"ဗိသုကာပညာ",s:"s",min:70,d:5,c:1,j:"arch"},
  {n:"သိပ္ပံ/စိုက်ပျိုးရေး",s:"s",min:55,d:4,c:1,j:"sci"},
  {n:"ဥပဒေ",s:"a",min:68,d:4,c:1,j:"law"},
  {n:"စီးပွားရေးစီမံခန့်ခွဲမှု (BBA)",s:"a",min:62,d:4,c:1,j:"bba"},
  {n:"နိုင်ငံတကာဆက်ဆံရေး (IR)",s:"a",min:64,d:4,c:1,j:"ir"},
  {n:"ပညာရေး",s:"*",min:50,d:4,j:"tch"},
  {n:"စီးပွားရေး/စီမံခန့်ခွဲမှု",s:"a",min:58,d:4,j:"biz"},
  {n:"ဘာသာစကား/အနုပညာ",s:"a",min:45,d:4,j:"art"}
];

const M_=j=>()=>S.deg&&MJ[S.deg-1].j==j,DG=()=>S.deg,MU=()=>S.mu||S.deg,ANY=()=>1,GV=()=>!(S.cdm==1&&S.y>=2021&&S.y<=2029);

const ABROAD_PLACES={
  "စင်ကာပူ":{uni:"National University of Singapore (NUS)",gov:"Singapore Public Service Division",biz:"Marina Bay Enterprise Pte. Ltd.",sch:"Singapore Trade & Tech Corp"},
  "ဩစတြေးလျ":{uni:"University of Melbourne",gov:"Australian Regional Services Dept",biz:"Southern Cross Solutions Pty Ltd",sch:"Pacific Rim Logistics Ltd"},
  "အမေရိကန်":{uni:"University of Washington",gov:"Municipal Civic Services Dept",biz:"Cascade Innovations Inc.",sch:"Pacific Northwest Works Co."},
  "အင်္ဂလန်":{uni:"University of Manchester",gov:"Local Borough Council Dept",biz:"Albion Commercial Group Ltd",sch:"Thames Valley Enterprises"},
  "ဂျပန်":{uni:"University of Tsukuba",gov:"Prefectural Civic Office",biz:"Sakura Systems K.K.",sch:"Kanto Trading Co., Ltd."},
  "ကိုရီးယား":{uni:"Yonsei University",gov:"Metropolitan Civic Bureau",biz:"Han River Digital Corp.",sch:"Sejong Commercial Co."},
  "ဂျာမနီ":{uni:"Technical University of Munich",gov:"Städtisches Verwaltungsamt",biz:"RheinTech GmbH",sch:"Bavaria Handels AG"},
  "ပြင်သစ်":{uni:"Sorbonne Université",gov:"Direction Municipale",biz:"Lumière Services SAS",sch:"Seine Commerce SA"},
  "တရုတ်":{uni:"Zhejiang University",gov:"Municipal Service Bureau",biz:"Pearl River Tech Co.",sch:"East Sea Trade Ltd."},
  "ထိုင်း":{uni:"Chiang Mai University",gov:"Provincial Civic Office",biz:"Siam Commercial & Services Co.",sch:"Chao Phraya Trading Ltd."}
};

const SCHOLARS={
  "ထိုင်း":{name:"Thai Government Scholarship (TGS)",diff:48,stipend:420,unis:["Chulalongkorn University","Mahidol University"]},
  "ဂျပန်":{name:"Monbukagakusho (MEXT) Scholarship",diff:58,stipend:620,unis:["The University of Tokyo","Kyoto University"]},
  "ကိုရီးယား":{name:"Korea Government Scholarship (GKS/KGSP)",diff:58,stipend:600,unis:["Seoul National University","KAIST"]},
  "စင်ကာပူ":{name:"Singapore International Graduate Award (SINGA)",diff:70,stipend:900,unis:["National University of Singapore","Nanyang Technological University"]},
  "ဩစတြေးလျ":{name:"Australia Awards Scholarship",diff:74,stipend:880,unis:["The University of Melbourne","Australian National University"]},
  "အမေရိကန်":{name:"Fulbright Foreign Student Program",diff:82,stipend:1050,unis:["Harvard University","University of Washington"]},
  "အင်္ဂလန်":{name:"Chevening Scholarship",diff:82,stipend:1000,unis:["University of Oxford","University of Manchester"]},
  "ဂျာမနီ":{name:"DAAD Scholarship",diff:72,stipend:760,unis:["Heidelberg University","Technical University of Munich"]},
  "ပြင်သစ်":{name:"Eiffel Excellence Scholarship",diff:76,stipend:720,unis:["Sorbonne Université","Université Paris-Saclay"]},
  "တရုတ်":{name:"Chinese Government Scholarship (CSC)",diff:52,stipend:560,unis:["Tsinghua University","Zhejiang University"]}
};

function foreignOrg(type, country){
  let p=ABROAD_PLACES[country]||{uni:`${country} National University`,gov:`${country} Civic Services Dept`,biz:`${country} Global Services Ltd.`,sch:`${country} Commercial Group`};
  if(type==="uni")return p.uni;
  if(type==="gov")return p.gov;
  if(type==="sch")return p.sch;
  return p.biz;
}
function scholarInfo(country){
  return SCHOLARS[country]||{name:country+" International Scholarship",diff:55,stipend:520,unis:[foreignOrg("uni",country)]};
}
function diffStars(d){
  let n=Math.max(1,Math.min(5,Math.round(d/20)));
  return "★".repeat(n)+"☆".repeat(5-n);
}
function scholarChance(i){
  let d=DS[i],s=scholarInfo(d[0]);
  let merit=(S.w||0)*.25+Math.min(45,(S.mk||0)/6*.25)+certs()*2+(S.ad||0)*4+(S.deg?6:0)+(S.rt?3:0)+(ok2(d)?8:0);
  return Math.max(8,Math.min(94,Math.round(112-s.diff+merit)));
}
function bestSchMajor(){
  let fd=S.y>=2030?5:0;
  let pool=MJ.map((m,i)=>({m,i,q:m.min-fd})).filter(x=>(x.m.s==="*"||x.m.s===S.st)&&((S.mk||0)/6)>=x.q);
  pool.sort((a,b)=>b.q-a.q);
  return pool.length?pool[0].i:(S.st==="s"?4:10);
}
function scholarPlan(){
  if(!S.deg)return {kind:"bachelor",label:"ဘွဲ့",years:4,mj:bestSchMajor()};
  if((S.ad||0)<2)return {kind:"postgraduate",label:"မဟာဘွဲ့",years:2,i:1};
  if((S.ad||0)<3)return {kind:"postgraduate",label:"ပါရဂူဘွဲ့",years:3,i:2};
  return {kind:"postgraduate",label:"ဘွဲ့လွန်သုတေသန",years:2,i:3};
}
function scholarUni(country,plan,merit){
  let u=scholarInfo(country),ix=merit>=u.diff+12?0:(u.unis.length>1?1:0);
  return u.unis[ix];
}

function eraOrg(type){
  if(S&&S.ab&&S.ab.d)return foreignOrg(type,S.ab.d);
  let y=(S&&S.y)||1990, t=(S&&S.town)||"ရန်ကုန်";
  if(type==="gov"){
    if(y<1948)return `${t} ခရိုင်အထွေထွေအုပ်ချုပ်ရေးရုံး`;
    if(y<1962)return `${t} မြို့နယ်အုပ်ချုပ်ရေးဌာန`;
    if(y<1988)return `${t} ပြည်သူ့ကောင်စီရုံး`;
    if(y<2011)return `${t} ခရိုင်/မြို့နယ် အထွေထွေအုပ်ချုပ်ရေးဦးစီးဌာန`;
    if(y<2021)return `${t} မြို့နယ်စည်ပင်/အုပ်ချုပ်ရေးရုံး`;
    return `${t} ဒေသအုပ်ချုပ်ရေးနှင့် ဝန်ဆောင်မှုရုံး`;
  }
  if(type==="sch"){
    if(y<1948)return `${t} အစိုးရအထက်တန်းကျောင်း`;
    if(y<1988)return `${t} အမှတ် (၁) အခြေခံပညာအထက်တန်းကျောင်း`;
    return `${t} အခြေခံပညာကျောင်း`;
  }
  if(type==="uni"){
    if(y<1964)return "ရန်ကုန်တက္ကသိုလ် / မန္တလေးကောလိပ်";
    return `${t} တက္ကသိုလ်/ကောလိပ်`;
  }
  if(type==="biz"){
    if(y<1962)return `${t} ကုန်သွယ်ရေးကုမ္ပဏီ`;
    if(y<1988)return `${t} သမဝါယမနှင့် ဝန်ဆောင်မှုလုပ်ငန်း`;
    if(y<2012)return `${t} ပုဂ္ဂလိက ကုန်သွယ်ရေး/ဝန်ဆောင်မှုလုပ်ငန်း`;
    return `${t} ပုဂ္ဂလိက ကုမ္ပဏီ/လုပ်ငန်း`;
  }
  return `${t} ဒေသလုပ်ငန်း`;
}

// cid indices:
// 0: ဆရာဝန်, 1: အင်ဂျင်နီယာ, 2: ကျောင်းဆရာ/ဆရာမ, 3: တက္ကသိုလ်ဆရာ/ဆရာမ,
// 4: မြို့ပြစီမံအုပ်ချုပ်ရေး, 5: အစိုးရဝန်ထမ်း, 6: နိုင်ငံရေး/လူမှုအဖွဲ့အစည်း,
// 7: NGO/INGO ဝန်ထမ်း, 8: စာရင်းကိုင်, 9: အကသင်ကြားသူ, 10: အဆို/အသံနည်းပြ,
// 11: IT နည်းပညာ, 12: ဆေးဝါးကျွမ်းကျင်သူ, 13: သူနာပြု, 14: စားဖိုမှူး,
// 15: သတင်းထောက်/မီဒီယာ, 16: ဂရပ်ဖစ်ဒီဇိုင်နာ, 17: HR ဝန်ထမ်း,
// 18: အရောင်းနှင့် စျေးကွက်, 19: ဟိုတယ်/ဧည့်ဝန်ဆောင်မှု, 20: ခရီးသွားလမ်းညွှန်,
// 21: အိမ်ခြံမြေ ကိုယ်စားလှယ်, 22: ပို့ဆောင်ရေး/ထောက်ပံ့ရေး, 23: အထည်ချုပ်စက်ရုံ,
// 24: လေယာဉ်မှူး, 25: ရေကြောင်းအရာရှိ, 26: တပ်မတော်, 27: ကျောက်မျက်/ရွှေပန်းထိမ်,
// 28: NUG ဝန်ထမ်း (၂၀၂၁-၂၀၂၉), 29: ရှေ့နေ (တရားသူကြီးချုပ် အမြင့်ဆုံး),
// 30: သံရုံးဝန်ထမ်း (နိုင်ငံခြားရေးဝန်ကြီး အမြင့်ဆုံး)
const CAR=[
["ဆရာဝန်","ဆေးပညာလက်ထောက်|လက်ထောက်ဆရာဝန်|ဆေးခန်း/ဆေးရုံတာဝန်ကျဆရာဝန်|အထွေထွေရောဂါကုဆရာဝန်|ဆေးရုံဆရာဝန်ကြီး",M_("doc"),3600,18,1],
["အင်ဂျင်နီယာ","လက်ထောက်အင်ဂျင်နီယာ|ကွင်းဆင်းအင်ဂျင်နီယာ|ဒီဇိုင်း/တည်ဆောက်ရေးအင်ဂျင်နီယာ|အင်ဂျင်နီယာတာဝန်ခံ|စီမံကိန်းအင်ဂျင်နီယာ",()=>M_("eng")()||M_("arch")(),3100,18,0],
["ကျောင်းဆရာ/ဆရာမ","ကျောင်းဆရာ/ဆရာမလောင်း|အလယ်တန်းပြဆရာ/ဆရာမ|အထက်တန်းပြဆရာ/ဆရာမ|ဒုကျောင်းအုပ်|ကျောင်းအုပ်",DG,1600,18,1],
["တက္ကသိုလ်ဆရာ/ဆရာမ","သရုပ်ပြ/နည်းပြ|လက်ထောက်ကထိက|ကထိက|တွဲဖက်ပါမောက္ခ|ပါမောက္ခ",DG,1900,18,1],
["မြို့ပြစီမံအုပ်ချုပ်ရေး","စာရေး/ရုံးဝန်ထမ်း|ဒုတိယဦးစီးမှူး|ဦးစီးမှူး|ရုံးတာဝန်ခံ|ဒေသအုပ်ချုပ်ရေးဝန်ထမ်း",DG,1600,18,1],
["အစိုးရဝန်ထမ်း","ရုံးအကူ/စာရေး|လက်ထောက်ဦးစီးမှူး|ဦးစီးမှူး|ဌာနတာဝန်ခံ|အကြီးတန်းဝန်ထမ်း",DG,1600,18,1],
["လူမှုအဖွဲ့အစည်း","လူငယ်အဖွဲ့ဝင်|ရပ်ရွာကိုယ်စားလှယ်|အဖွဲ့ဝင်|ကော်မတီဝင်|အမှုဆောင်အဖွဲ့ဝင်",ANY,700,18,0],
["NGO ဝန်ထမ်း","ကွင်းဆင်းလက်ထောက်|စီမံကိန်းလက်ထောက်|စီမံကိန်းအရာရှိ|ဒေသတာဝန်ခံ|စီမံကိန်းညှိနှိုင်းရေးမှူး",()=>DG()&&S.lang>=1,2800,18,0],
["စာရင်းကိုင်","စာရင်းကိုင်လက်ထောက်|စာရင်းစစ်/စာရင်းကိုင်|စာရင်းကိုင်|ဘဏ္ဍာရေးစာရင်းကိုင်|အကြီးတန်းစာရင်းကိုင်",()=>M_("biz")()||M_("bba")()||MU(),1800,18,0],
["အကဆရာ","အကအဖွဲ့ဝင်|အကသင်တန်းနည်းပြ|အကဆရာ/ဆရာမ|ယဉ်ကျေးမှုအကညွှန်ကြားသူ|အကစတူဒီယိုနည်းပြ",ANY,950,18,0],
["အဆိုနည်းပြ","အဆိုအဖွဲ့ဝင်|အသံလေ့ကျင့်ရေးနည်းပြ|အသံကျွမ်းကျင်သူ|တေးဂီတနည်းပြ|အသံဖမ်း/အဆိုနည်းပြ",ANY,1100,18,0],
["IT နည်းပညာ","IT အကူဝန်ထမ်း|ကွန်ပျူတာ/ကွန်ရက်ဝန်ထမ်း|စနစ်နည်းပညာရှင်|IT ဝန်ထမ်း|IT စနစ်တာဝန်ခံ",MU,1900,18,0],
["ဆေးဝါးကျွမ်းကျင်သူ","ဆေးဝါးလက်ထောက်|ဆေးဝါးစစ်ဆေးသူ|ဆေးဝါးကျွမ်းကျင်သူ|ဆေးဆိုင်တာဝန်ခံ|ဆေးဝါးထောက်ပံ့ရေးတာဝန်ခံ",M_("sci"),2200,18,0],
["သူနာပြု","သူနာပြုအကူ|လက်ထောက်သူနာပြု|သူနာပြု|ဝဒ်ခန်းသူနာပြု|အကြီးတန်းသူနာပြု",MU,1450,18,1],
["စားဖိုမှူး","မီးဖိုချောင်လက်ထောက်|ပြင်ဆင်ရေးစားဖိုမှူး|စားဖိုမှူး|မီးဖိုချောင်တာဝန်ခံ|အကြီးတန်းစားဖိုမှူး",ANY,1050,18,0],
["သတင်းထောက်","သတင်းထောက်လောင်း|သတင်းထောက်|အကြီးတန်းသတင်းထောက်|သတင်းတည်းဖြတ်သူ|မီဒီယာဝန်ထမ်း",MU,1150,18,0],
["ဂရပ်ဖစ်ဒီဇိုင်နာ","ဒီဇိုင်းလက်ထောက်|ဂရပ်ဖစ်ဒီဇိုင်နာ|အမြင်ဖန်တီးဒီဇိုင်နာ|အကြီးတန်းဒီဇိုင်နာ|ဒီဇိုင်းတာဝန်ခံ",MU,1600,18,0],
["HR ဝန်ထမ်း","HR လက်ထောက်|HR ဝန်ထမ်း|HR အရာရှိ|လူ့စွမ်းအားအရင်းအမြစ်ဝန်ထမ်း|HR တာဝန်ခံ",DG,1900,18,0],
["အရောင်းနှင့် စျေးကွက်","အရောင်းဝန်ထမ်း|စျေးကွက်ရှာဖွေရေးဝန်ထမ်း|အရောင်းအရာရှိ|စျေးကွက်ဝန်ထမ်း|အရောင်းတာဝန်ခံ",MU,1400,18,0],
["ဟိုတယ်/ဧည့်ဝန်ဆောင်မှု","ဧည့်ကြိုဝန်ထမ်း|ဧည့်ဝန်ဆောင်မှုဝန်ထမ်း|ကြီးကြပ်ရေးဝန်ထမ်း|ဧည့်ဝန်ဆောင်မှုတာဝန်ခံ|ဟိုတယ်ဝန်ထမ်း",MU,1300,18,0],
["ခရီးသွားလမ်းညွှန်","လမ်းညွှန်လက်ထောက်|ဒေသတွင်းလမ်းညွှန်|ခရီးသွားလမ်းညွှန်|ခရီးစဉ်ညှိနှိုင်းသူ|အကြီးတန်းလမ်းညွှန်",()=>MU()&&certs()>=1,1150,18,0],
["အိမ်ခြံမြေ ကိုယ်စားလှယ်","အိမ်ခြံမြေလက်ထောက်|အိမ်ခြံမြေအကျိုးဆောင်|အိမ်ခြံမြေအကြံပေး|အိမ်ခြံမြေဝန်ထမ်း|အကြီးတန်းအကျိုးဆောင်",MU,1400,18,0],
["ပို့ဆောင်ရေး/ထောက်ပံ့ရေး","ထောက်ပံ့ရေးလက်ထောက်|ပို့ဆောင်ရေးဝန်ထမ်း|ထောက်ပံ့ရေးညှိနှိုင်းသူ|ပို့ဆောင်ရေးတာဝန်ခံ|ထောက်ပံ့ရေးဝန်ထမ်း",MU,1600,18,0],
["အထည်ချုပ်စက်ရုံ","စက်ချုပ်ဝန်ထမ်း|အရည်အသွေးစစ်ဝန်ထမ်း|လိုင်းကြီးကြပ်သူ|ထုတ်လုပ်မှုဝန်ထမ်း|စက်ရုံတာဝန်ခံ",ANY,900,18,0],
["လေယာဉ်မှူး","လေယာဉ်မှူးသင်တန်းသား|ဒုတိယလေယာဉ်မှူး|လေယာဉ်မှူး|အကြီးတန်းလေယာဉ်မှူး|ပျံသန်းရေးလေယာဉ်မှူး",()=>DG()&&S.lang>=2,4800,18,0],
["ရေကြောင်းအရာရှိ","ရေကြောင်းသင်တန်းသား|လက်ထောက်ရေကြောင်းအရာရှိ|ရေကြောင်းအရာရှိ|အကြီးတန်းရေကြောင်းအရာရှိ|ရေကြောင်းတာဝန်ခံ",MU,2200,18,0],
["တပ်မတော်","တပ်သား|ဒုတပ်ကြပ်|တပ်ကြပ်|အရာခံဗိုလ်|အရာရှိ",ANY,1300,18,1],
["ကျောက်မျက်/ရွှေပန်းထိမ်","ပန်းထိမ်လက်ထောက်|ရွှေ/ကျောက်မျက်ပန်းထိမ်|ကျောက်မျက်သွေး/စစ်ဆေးသူ|ပန်းထိမ်ဆရာ|ကျောက်မျက်ပညာရှင်",ANY,1300,18,0],
["NUG ဝန်ထမ်း (၂၀၂၁-၂၀၂၉)","စေတနာ့ဝန်ထမ်း|အရာရှိ|အကြီးတန်းအရာရှိ|ညွှန်ကြားရေးမှူး|ဌာနမှူး",()=>S.y>=2021&&S.y<=2029&&MU(),950,18,0],
["ရှေ့နေ","ရှေ့နေအလုပ်သင်|အငယ်တန်းရှေ့နေ|အထက်တန်းရှေ့နေ|တရားလွှတ်တော်ရှေ့နေ|တရားသူကြီး|တရားသူကြီးချုပ်",()=>M_("law")()||(DG()&&S.w>=65),2500,18,1],
["သံရုံးဝန်ထမ်း","သံရုံးလက်ထောက်|သံတမန်ရေးရာအရာရှိ|ကောင်စစ်ဝန်/သံမှူး|သံအမတ်ကြီး|နိုင်ငံခြားရေးဝန်ကြီး",()=>DG()&&(M_("ir")()||S.lang>=1||S.ab),2900,18,1]
];

function jobOrgForCid(cid){
  if(S&&S.ab&&S.ab.d){
    if([4,5,26,29,30].includes(cid))return foreignOrg("gov",S.ab.d);
    if(cid===2||cid===3)return foreignOrg("uni",S.ab.d);
    if(cid===7)return `${S.ab.d} Community & Aid Foundation`;
    if(cid===28)return `${S.ab.d} Civic Support Office`;
    return foreignOrg("biz",S.ab.d);
  }
  if(cid===29)return `${(S&&S.town)||"ရန်ကုန်"} တရားရုံးနှင့် ဥပဒေရေးရာဌာန`;
  if(cid===30)return "နိုင်ငံခြားရေးဌာန / သံရုံး";
  if([4,5,26].includes(cid))return eraOrg("gov");
  if(cid===2)return eraOrg("sch");
  if(cid===3)return eraOrg("uni");
  if(cid===7)return `${(S&&S.town)||"ရန်ကုန်"} ဒေသဖွံ့ဖြိုးရေး NGO ရုံး`;
  if(cid===28)return "NUG ပြည်သူ့ဝန်ဆောင်မှုဌာန";
  return eraOrg("biz");
}

const BLD=["တစ်ဦးတည်းလုပ်ငန်းရှင်/Freelance","လုပ်ငန်းငယ်ပိုင်ရှင်","အသေးစားနှင့်အလတ်စားလုပ်ငန်းပိုင်ရှင်/မန်နေဂျင်းဒါရိုက်တာ","ကုမ္ပဏီအုပ်စုအကြီးအကဲ/ဥက္ကဋ္ဌ"];
const jn=(c,l)=>CAR[c][0]+" - "+CAR[c][1].split("|")[l]+" ("+jobOrgForCid(c)+")";
const J=[["လယ်သမား/အလုပ်သမား",()=>1,520],["ဆိုင်ဝန်ထမ်း",()=>S.a>=16,780,16],["အလုပ်သင်",()=>S.a>=16,420,16]].concat(CAR.map(c=>[c[0]+" ("+c[1].split("|")[0]+")",()=>c[2]()&&(!c[5]||GV()),c[3],c[4]]));
const BZ=[["စားသောက်ဆိုင်",3000],["ဆိုင်ကယ်/လျှပ်စစ်ပြင်ဆိုင်",2000],["အွန်လိုင်းရောင်းချရေး",1500]];
let S=null,TB=0,AM=-1,LS=-1,SLOT=1,WK="career",AV="main",SH="daily",SIT="info";
const FACE_EMO={happy:"😊",calm:"🙂",sad:"😢",sick:"😷",proud:"😌",angry:"😠",sleepy:"😴"};
let FACE={mood:"calm",text:"",until:0};
const SAVE_KEY=slot=>`mml6_slot_${slot}`;

function isArtCareerName(name){
  if(!name)return false;
  return ["အကဆရာ","အဆို/အသံနည်းပြ","အနုပညာရှင်","ဂီတပညာရှင်","စာရေးဆရာ","Content ဖန်တီးသူ"].some(k=>name.includes(k));
}

function hasDoctorTitle(st){
  if(!st)return false;
  if((st.ad||0)>=3)return true;
  if(st.job&&st.job.cid===0)return true;
  return false;
}
function dispName(nm, st){
  if(!nm)return "";
  let clean=nm.replace(/^ဒေါက်တာ\s+/,"");
  return hasDoctorTitle(st||S)?("ဒေါက်တာ "+clean):clean;
}
function syncDoctorTitle(){
  if(!S||!S.nm)return;
  let clean=S.nm.replace(/^ဒေါက်တာ\s+/,"");
  let wantDr=hasDoctorTitle(S);
  let next=wantDr?("ဒေါက်တာ "+clean):clean;
  if(S.nm!==next){
    S.nm=next;
    if(wantDr)lg(`🎖️ ဂုဏ်ပုဒ် - <b>${S.nm}</b> ဟူသော ဂုဏ်ပုဒ် ချီးမြှင့်ခံရပြီ။`,"y");
  }
}

function faceMood(st){
  st=st||S;if(!st)return "calm";
  if(st.jail&&st.jail.left>0)return "sad";
  if((st.s??60)<30)return "sad";
  if((st.h??60)<35)return "sick";
  if((st.c||0)>0||(st.k||0)>0)return "angry";
  if((st.fm??0)>=75||hasDoctorTitle(st))return "proud";
  if((st.a||0)>68)return "sleepy";
  if((st.s??50)>62)return "happy";
  return "calm";
}
function reactFace(mood,text){
  FACE={mood:mood||"calm",text:text||FACE_EMO[mood]||"✨",until:Date.now()+1500};
  updateFace();
  setTimeout(()=>{if(FACE.until<=Date.now())updateFace()},1600);
}
function updateFace(){
  let hot=FACE.until>Date.now(),m=hot?FACE.mood:faceMood(S);
  document.querySelectorAll(".cart-live").forEach(g=>g.setAttribute("data-mood",m));
  document.querySelectorAll(".face-bubble").forEach(b=>{
    b.textContent=hot?FACE.text:(FACE_EMO[m]||"🙂");
    b.classList.toggle("show",hot);
  });
}
function showInfoPopup(title, bodyHtml, isUrgent, closeLabel){
  let old=document.getElementById("md");if(old)old.remove();
  let d=document.createElement("div");
  d.id="md";d.className="pop"+(isUrgent?" urgent":"");
  d.onclick=e=>{if(e.target==d)d.remove()};
  d.innerHTML=`<div class="sh ${isUrgent?"death":""}"><div class="c ${isUrgent?"r":"y"}"><b>${title}</b><br><br>${bodyHtml}</div><button class="pri" onclick="this.closest('#md').remove()">${closeLabel||"ဆက်သွားမည်"}</button></div>`;
  document.body.appendChild(d);
}
let DECISION_ORDER=[];
function showDecisionPopup(title, bodyHtml, options, onPick, isUrgent){
  let old=document.getElementById("md");if(old)old.remove();
  let d=document.createElement("div");
  d.id="md";d.className="pop decision"+(isUrgent?" urgent":"");
  DECISION_ORDER=shuf(options.map((_,i)=>i));
  d.dataset.pick=onPick||"pk";
  d.innerHTML=`<div class="sh ${isUrgent?"death":""}"><div class="c ${isUrgent?"r":"y"}"><b>${title}</b><br><br>${bodyHtml}</div><div class="decision-actions">${DECISION_ORDER.map((oi,i)=>`<button class="decision-choice" onclick="pickDecision(${i})">${options[oi]}</button>`).join("")}</div></div>`;
  document.body.appendChild(d);
}
function pickDecision(i){
  let d=document.getElementById("md"),fn=(d&&d.dataset.pick)||"pk",oi=(DECISION_ORDER[i]!==undefined?DECISION_ORDER[i]:i);
  if(typeof window[fn]==="function")window[fn](oi);
}

const DEV_REPORT_KEY="mml_dev_reports_v1",DEV_EMAIL="ngabawa@gmail.com";
let REPORT_MAILTO="";
const escReport=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
function openMailClient(url){
  let a=document.createElement("a");a.href=url;a.style.display="none";document.body.appendChild(a);
  a.click();setTimeout(()=>a.remove(),0);
}
function openDeveloperReport(){
  if(!S)return;
  sheet(`<b>📮 Developer ကို အကြောင်းကြားမယ်</b><small>ရေးပြီး ပို့မယ်ကို နှိပ်လိုက်ရင် ဖုန်းရဲ့ အီးမေးလ်အက်ပ်မှာ <b>${DEV_EMAIL}</b> ဆီ ပို့ဖို့ ပြင်ဆင်ပေးပါလိမ့်မယ်။</small>`
    +`<div class="c"><b>အမျိုးအစား</b><select id="rpType"><option>🐞 Bug / ချို့ယွင်းချက်</option><option>💡 အကြံပြုချက်</option><option>🎮 ကစားရခက်တာ</option><option>🎵 တီးလုံး / အသံ</option><option>📱 မျက်နှာပြင် / UI</option><option>အခြား</option></select></div>`
    +`<div class="c"><b>အသေးစိတ်</b><textarea id="rpMsg" maxlength="1200" placeholder="ဘာဖြစ်ခဲ့လဲ၊ ဘယ်လိုပြန်ဖြစ်အောင်လုပ်ရမလဲဆိုတာ ရေးပေးပါ။"></textarea></div>`
    +`<div class="c"><b>ဆက်သွယ်ရန် (ရှိရင်)</b><input id="rpContact" maxlength="80" placeholder="အီးမေးလ် သို့မဟုတ် အကောင့်"></div>`
    +`<button class="pri" onclick="submitDeveloperReport()">📧 ရေးပြီး တိုက်ရိုက်ပို့မယ်</button>`);
}
function submitDeveloperReport(){
  let type=($("rpType")||{}).value||"အခြား",msg=($("rpMsg")||{}).value.trim(),contact=($("rpContact")||{}).value.trim();
  if(msg.length<5)return alert("အနည်းဆုံး စာလုံး ၅ လုံး ရေးပါ။");
  let ctx=S?`ဂိမ်း version v6 · နှစ် ${BN(S.y)} · အသက် ${BN(S.a)} · မျိုးဆက် ${BN(S.gen)} · Slot ${BN(SLOT)}`:"ဂိမ်း version v6";
  let body=`📮 ငါ့ဘဝ ဂိမ်း Report\nအမျိုးအစား - ${type}\n${ctx}\nအချိန် - ${new Date().toLocaleString()}\nဆက်သွယ်ရန် - ${contact||"မထည့်ပါ"}\n\nအသေးစိတ် -\n${msg}\n\nBrowser - ${navigator.userAgent.slice(0,140)}`;
  REPORT_MAILTO=`mailto:${DEV_EMAIL}?subject=`+encodeURIComponent("ငါ့ဘဝ ဂိမ်း Report - "+type)+"&body="+encodeURIComponent(body);
  try{
    let all=[];try{all=JSON.parse(localStorage.getItem(DEV_REPORT_KEY)||"[]")}catch(_){}
    all.push({at:Date.now(),type,body});localStorage.setItem(DEV_REPORT_KEY,JSON.stringify(all.slice(-20)));
  }catch(e){}
  let old=$("md");if(old)old.remove();
  showInfoPopup("📧 အီးမေးလ် ဖွင့်ပေးနေတယ်",`<small><b>${DEV_EMAIL}</b> ဆီ report ပို့ဖို့ အီးမေးလ်အက်ပ် ဖွင့်ပေးလိုက်ပါတယ်။ မပွင့်ရင် အောက်က ခလုတ်ကို ထပ်နှိပ်ပါ။</small><div class="report-preview">${escReport(body)}</div><div class="report-actions"><button class="pri" onclick="sendReportEmail()">📧 ထပ်ပို့မယ်</button></div>`,false,"ပိတ်မယ်");
  openMailClient(REPORT_MAILTO);
}
function sendReportEmail(){if(REPORT_MAILTO)openMailClient(REPORT_MAILTO)}

function start(){
  let modal=document.getElementById("md");if(modal)modal.remove();
  S=null;$("hd").innerHTML="";$("st").innerHTML="";$("st").dataset.k="";$("tb").innerHTML="";$("dk").style.display="none";
  let slots=[1,2,3].map(s=>{try{let r=localStorage.getItem(SAVE_KEY(s))||(s===1?localStorage.getItem("mml5"):null);return r?{s,d:JSON.parse(r)}:null}catch(e){return null}}).filter(Boolean);
  let ct=$("ct");
  ct.innerHTML=`<div class="c hero n">${logo(96)}<h2>ငါ့ဘဝ - မြန်မာ</h2><small>၁၉၂၀ မှ ၂၀၂၆ အထိ မြန်မာ့သမိုင်းနဲ့အတူ ဘဝတစ်ခုချင်းစီကို နှစ်စဉ်ရွေးချယ်ပြီး မျိုးဆက်ပေါင်းများစွာ လက်ဆင့်ကမ်းသွားပါ။</small></div>`
    +slots.map(x=>`<button class="pri n" onclick="ld(${x.s})">▶ Slot ${BN(x.s)} ဆက်ကစားမယ် (${dispName(x.d.S.nm,x.d.S)} · အသက် ${BN(x.d.S.a)} · မျိုးဆက် ${BN(x.d.S.gen)})</button>`).join("")
    +`<div class="c n"><small>ဇာတ်ကောင်အမည် (မမွေးဖွားမီ ပြင်နိုင်တယ်)</small><input id="nmIn" maxlength="20" placeholder="အမည်ထည့်ပါ (မထည့်ရင် ကိုယ့်ဟာကိုယ် ရွေးပေးမယ်)"></div>`
    +`<button class="pri n" onclick="init();mus(1)">🪷 ၁၉၂၀ ကနေ ဘဝစမယ်</button>`
    +`<button class="n" onclick="inst()">📲 ဖုန်းထဲ ထည့်သွင်းမယ် (အခမဲ့)</button>`+RULES+creditUI();
  ct.classList.remove("in");void ct.offsetWidth;ct.classList.add("in");
}

let BIRTH_OVERRIDE=null;
function init(){
  let bo=BIRTH_OVERRIDE;BIRTH_OVERRIDE=null;
  let g=bo?bo.g:R(2),e=bo?bo.e:R(8),r=bo?bo.r:(R(10)<7?0:1+R(3)),f=bo?bo.f:R(3),rg=bo?bo.rg:(R(10)<4?0:R(10)<7?1:2),y=bo?bo.y:1920+R(3),d=bo?bo.d:(e?1:0)+(r?1:0)+(f==0?1:0)+(rg?1:0);
  S={
    y,y0:y,a:0,g,e,r,f,rg,sys:bo?bo.sys:(y<2012?10:12),sk:bo?bo.sk:R(3),d,
    w:50+R(21)-d*3,h:60+R(31),l:30+R(61),s:50+R(21)-d*2,fm:null,m:0,fw:[300,2000,10000][f],
    c:0,k:0,sc:0,dr:0,uni:0,deg:0,mar:0,ma:0,role:"",rgm:"",st:"",mu:0,mk:0,mj:0,uy:0,
    job:null,lastJob:null,lang:0,ex:0,T:5,ev:null,L:[],kids:[],sr:50,ef:0,mf:0,rr:0,vr:0,trips:0,
    hb:{},dt:0,cz:{},lg:LGI(),gold:0,car:0,house:0,rt:0,pp:0,pa:0,ab:null,fr:[],co:[],
    pt:null,inl:null,dy:0,bh:[],yb:null,yi:0,dep:0,cdm:0,gv:0,lsy:{},ins:{},sm:{},
    medYear:0,healthIns:0,teachCount:0,hosp:null,hospCount:0,hospBudget:R(100)<10?0:(R(100)<70?1:2),scholName:"",scholUni:"",scholStipend:0,
    loans:[],crime:null,jail:null,birth:null,jobBan:0,therapy:0,mhosp:null,mhospCount:0,surpriseCount:0,
    lf:{h:f?1:0,d:f?1:0,c:f?1:0},
    lfMult:{h:1,d:1,c:1},
    ad:0,ae:0,ct:[],exc:{},pe:0,usedNews:[],ach:[],
    nm:((bo&&bo.nm)||($("nmIn")&&$("nmIn").value.trim())||pn(g,y,1,e,1)),
    gen:(LIN.gen=1),end:0,badHistory:0
  };
  S.par=[
    {n:"ဦး"+pn(0,y-30,1,0,1),r:"ဖခင်",by:y-22-R(10),rel:70,al:1,g:0},
    {n:"ဒေါ်"+pn(1,y-28,1,0,1),r:"မိခင်",by:y-20-R(8),rel:75,al:1,g:1}
  ];
  S.town=town(e,rg);
  S.birth={g,e,r,f,rg,sys:S.sys,sk:S.sk,d,y:y,nm:S.nm,town:S.town,fw:S.fw,w:S.w,h:S.h,l:S.l,s:S.s,par:JSON.parse(JSON.stringify(S.par))};
  ensureGameplayState();
  lg(`<b>မွေးဖွားတယ်</b> · ${g?"အမျိုးသမီး":"အမျိုးသား"} · ${ETH[e]} · ${REL[r]} · ${FAM[f]}အိမ်ထောင်စု · ${S.town} (${RGN[rg]}) · မွေးနှစ် ${y} · ခက်ခဲမှု ${"⭐".repeat(d+1)} · ${S.sys}တန်းစနစ်`);
  TB=0;WK="career";AV="main";AM=-1;SH="daily";SIT="info";view();
}

// ── Human limits: every gain has a quiet cost, and 100% is impossible ─────────
const CORE4=["w","h","l","s"],METER_CAP=96;
const TRADEOFF={w:{s:.25},h:{w:.2},l:{s:.2},s:{w:.15}};
function softGain(k,v){
  if(!CORE4.includes(k)||v<=0)return v;
  let cur=S[k]||0;
  if(cur>=METER_CAP)return 0;
  if(cur>88)return Math.max(.2,v*.3);
  if(cur>75)return Math.max(.4,v*.6);
  return v;
}
function fmtReward(r){
  return Object.entries(r||{}).filter(([,v])=>v).map(([k,v])=>k==="m"?"ငွေ "+K(v):(N[k]||k)+" +"+Math.round(v*10)/10).join("၊ ");
}
function lg(t,c){if(S.L.length>200)S.L.shift();S.L.push(`<div class="${c||""}">${t}</div>`)}
function ap(fx, reason, cat){
  fx=typeof fx=="function"?fx():fx;
  if(EASY()&&fx&&typeof fx=="object"){fx=Object.assign({},fx);["h","s"].forEach(k=>{if(fx[k]<0)fx[k]=fx[k]*0.7})}
  let o=[],bad=0,good=0;
  for(let k in fx){
    let v=fx[k];
    if(k=="f")k="fm";
    if(k=="fm"&&S.fm===null)continue;
    v=softGain(k,v);
    if(!v)continue;
    if(CORE4.includes(k)&&v>0){
      for(let t in TRADEOFF[k]){
        let tk=t,amount=(S[tk]||0)-TRADEOFF[k][t]*v;
        if((S[tk]||0)>10)S[tk]=Math.max(0,amount);
      }
    }
    if(k=="m"&&v){
      if(S.a<16)S.fw=Math.max(0,(S.fw||0)+v);
      else mv(v,reason||"လုပ်ဆောင်ချက်/ဖြစ်ရပ်",cat);
    }else{
      S[k]=(S[k]||0)+v;
      if(ST.includes(k))S[k]=cl(S[k]);
      if(CORE4.includes(k))S[k]=Math.min(METER_CAP,S[k]);
      if((k=="c"||k=="k")&&v>0)S.badHistory=(S.badHistory||0)+v;
    }
    if(v<0)bad++;
    if(v>0)good++;
    if(N[k]&&v)o.push(k=="m"?"ငွေ "+(v>0?"+":"")+K(v):N[k]+(v>0?" +":" ")+Math.round(v*10)/10);
  }
  syncDoctorTitle();
  if(bad>=2&&$("app"))$("app").classList.add("shake"),setTimeout(()=>$("app")&&$("app").classList.remove("shake"),400);
  else if(good>=2&&$("hd"))$("hd").classList.add("flash-gold"),setTimeout(()=>$("hd")&&$("hd").classList.remove("flash-gold"),650);
  if(bad>=2&&good===0)reactFace("sad","😢");
  else if(good>=2&&bad===0)reactFace("happy","😄");
  else if(good&&!bad)reactFace("proud","✨");
  return o.join("၊ ");
}
window.alert=m=>{let d=document.createElement("div");d.className="ts";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)};
function noTurns(){
  sfx("outofturns");
  if($("dk"))$("dk").classList.add("shake"),setTimeout(()=>$("dk")&&$("dk").classList.remove("shake"),400);
  alert("ဒီနှစ် လှုပ်ရှားမှု ကုန်သွားပြီ");
  return false;
}
function meditateFx(fx){
  return ()=>{
    S.medYear=(S.medYear||0)+1;
    if(S.dep&&S.medYear>=5){S.dep=0;sfx("good");lg("🧘 တစ်နှစ်အတွင်း တရားထိုင် ၅ ကြိမ်ပြည့်လို့ စိတ်ဓာတ် ပြန်ကောင်းလာပြီ။","r")}
    return typeof fx==="function"?fx():fx;
  };
}
const BN=n=>String(n).replace(/\d/g,d=>"၀၁၂၃၄၅၆၇၈၉"[d]);
const ECON_BENCH=[
  [1920,0.24,0.035,0.14,0.02],
  [1930,0.216,0.03,0.125,0.018],
  [1938,0.24,0.035,0.135,0.02],
  [1945,0.48,0.075,0.28,0.04],
  [1952,0.984,0.15,0.55,0.08],
  [1962,0.984,0.16,0.58,0.085],
  [1974,1.2,0.2,0.75,0.11],
  [1985,1.5,0.25,0.95,0.14],
  [1989,5.4,0.9,3.5,0.5],
  [1995,12,2.5,8,1],
  [2000,36,8,24,3],
  [2006,180,35,110,15],
  [2011,420,90,250,30],
  [2015,1123.2,240,650,65],
  [2018,1497.6,320,850,85],
  [2020,1497.6,360,920,90],
  [2022,1497.6,450,1250,120],
  [2023,1809.6,540,1600,150],
  [2024,2121.6,720,2100,200],
  [2025,2433.6,900,2500,240],
  [2026,3300,1440,2700,300],
  [2030,3800,1500,2800,320],
  [2040,5600,2100,3900,450],
  [2050,8500,3000,5600,650]
];
function econBench(yr){
  let y=yr||(S&&S.y)||2026;
  if(y<=ECON_BENCH[0][0]){let b=ECON_BENCH[0];return {sal:b[1],h:b[2],d:b[3],c:b[4]};}
  let last=ECON_BENCH[ECON_BENCH.length-1];
  if(y>=last[0]){let g=1+Math.min(1.5,(y-last[0])*0.015);return {sal:last[1]*g,h:last[2]*g,d:last[3]*g,c:last[4]*g};}
  for(let i=0;i<ECON_BENCH.length-1;i++){
    let a=ECON_BENCH[i],b=ECON_BENCH[i+1];
    if(y>=a[0]&&y<=b[0]){
      let t=(y-a[0])/(b[0]-a[0]);
      return {sal:a[1]+(b[1]-a[1])*t,h:a[2]+(b[2]-a[2])*t,d:a[3]+(b[3]-a[3])*t,c:a[4]+(b[4]-a[4])*t};
    }
  }
  return {sal:3300,h:1440,d:2700,c:300};
}
const curUnit=()=>((S&&S.y<1952)?" ရူပီး":" ကျပ်");
const K=v=>{
  let k=Math.round(v*1000),s=k<0?"-":"";k=Math.abs(k);
  if(k<100000)return s+BN(k.toLocaleString("en-US"))+curUnit();
  let l=Math.floor(k/100000),t=Math.floor(k%100000/10000);
  return s+BN(l.toLocaleString("en-US"))+"သိန်း"+(t?" "+BN(t)+"သောင်း":"");
};
// ── Income / expense ledger + responsible borrowing ────────────────────────
const INCOME_CATS=["လုပ်ခလစာ","ဘောနပ်စ်","ချေးငွေ","လုပ်ငန်းအမြတ်","အခြားဝင်ငွေ"];
const EXPENSE_CATS=["အစားအသောက်","နေအိမ်","အဝတ်အစား","ကျောင်းလခ","လုပ်ငန်းရင်းနှီးမြှုပ်နှံ","သားသမီးစရိတ်","အခြားစရိတ်"];
function catOf(l,v){
  l=String(l||"");
  if(/ပြန်ဆပ်/.test(l))return "အခြားစရိတ်";
  if(/ချေးငွေ|ချေးလို့|loan/i.test(l))return "ချေးငွေ";
  if(/လုပ်ခလစာ|ထောင်အလုပ်ဝင်ငွေ|ပြည်ပလုပ်ခ/.test(l))return "လုပ်ခလစာ";
  if(/ဘောနပ်စ်|Bonus|ဆုလာဘ်|ပွဲစဉ်ဆု/i.test(l))return "ဘောနပ်စ်";
  if(/လုပ်ငန်းအမြတ်/.test(l))return "လုပ်ငန်းအမြတ်";
  if(/ရင်းနှီး|လုပ်ငန်းစီမံခန့်ခွဲ/.test(l))return "လုပ်ငန်းရင်းနှီးမြှုပ်နှံ";
  if(/ကျောင်း|တက္ကသိုလ်စရိတ်|သင်တန်းစရိတ်|Scholarship/i.test(l))return "ကျောင်းလခ";
  if(/ကလေး|သားသမီး|မြေး/.test(l))return "သားသမီးစရိတ်";
  if(/အိမ်|နေထိုင်|ငှား/.test(l))return "နေအိမ်";
  if(/အစားအသောက်|စားရိတ်|အိမ်စား/.test(l))return "အစားအသောက်";
  if(/အဝတ်|ရုပ်ရည်|သနပ်ခါး/.test(l))return "အဝတ်အစား";
  return v>0?"အခြားဝင်ငွေ":"အခြားစရိတ်";
}
function loanList(){if(!S)return [];S.loans=S.loans||[];return S.loans}
function totalDebt(){return loanList().reduce((a,x)=>a+(x.bal||0),0)}
function debtCap(){
  let b=econBench(),inc=(S.yi||0)||(S.job?Math.round((S.job.s||0)*12*EM()):b.sal);
  return Math.max(Math.round(b.sal*1.8*100)/100,Math.round(inc*2.2));
}
function makeLoan(from,amt,rate,years,auto){
  let who=from==="bank"?((S.town||"ဒေသ")+" ဘဏ်"):((S.par||[]).find(p=>p.al&&p.r==="ဖခင်")||(S.par||[]).find(p=>p.al)||{n:"မိသားစု"}).n;
  return {from,who:who+(from==="bank"?"":" ("+(from==="parent"?"မိဘ":"မိဘ/ဆွေမျိုး")+")"),amt:Math.round(amt),bal:Math.round(amt),rate,years,left:years,y:S.y,auto:!!auto,familyOwed:from!=="bank"};
}
function bizLoanCap(){return Math.max(6000,Math.round(debtCap()*1.8))}
function bizManagement(j){
  let o=(j&&j.ops)||{};
  return Math.max(0,Math.min(100,Math.round(30+(o.quality||0)*7+(o.stock>0?10:0)+Math.min(o.marketing||0,3)*4+Math.min(o.staff||0,2)*4+(o.reputation||0)*3+skillLevel("trade")*3-(o.marketing>=4?8:0)-(o.staff>=3?6:0))));
}
function businessLoan(amt){
  let room=Math.max(0,bizLoanCap()-totalDebt()),loan=makeLoan("bank",Math.min(amt,room),7,8,false);
  loan.id="biz-"+S.y+"-"+R(100000);loan.biz=1;loan.credit=0;loanList().push(loan);
  record(loan.amt,"ချေးငွေ - "+loan.who+" (လုပ်ငန်း)","ချေးငွေ");
  lg("🏦 လုပ်ငန်းစတင်ဖို့ "+K(loan.amt)+" ချေးလိုက်တယ် (အတိုး ၇%၊ ၈ နှစ်)။ စီမံခန့်ခွဲမှုကောင်းရင် အတိုးလျော့ပြီး ကြွေးပိုမြန်ဆပ်ရမယ်။","r");sfx("loan");return loan;
}
function findBizLoan(){let id=S.job&&S.job.loanId;return id?loanList().find(x=>x.id===id):null}
function borrowAuto(need,reason){
  if(!S||S.a<16||need<=0)return 0;
  let room=Math.max(0,debtCap()-totalDebt()),amt=Math.min(Math.ceil(need/100)*100,Math.floor(room/100)*100);
  if(amt<100){if(!S.debtWarnY||S.debtWarnY<S.y){S.debtWarnY=S.y;lg("⚠️ ချေးငွေ ကန့်သတ်ချက်ပြည့်ပြီ။ စရိတ်လျှော့ဖို့ လိုအပ်တယ်။","r");sfx("bad")}return 0}
  let prev=loanList().find(x=>x.auto&&x.from==="bank"&&x.y===S.y&&x.bal>0);
  let loan;
  if(prev){prev.amt+=amt;prev.bal+=amt;loan=prev}else{loan=makeLoan("bank",amt,8,5,true);loanList().push(loan)}
  record(amt,"ချေးငွေ - "+loan.who,"ချေးငွေ");
  lg("🏦 "+(reason||"စရိတ်")+" အတွက် ဘဏ်ကနေ "+K(amt)+" ချေးလိုက်တယ် (နှုန်း ၈%၊ ၅ နှစ်ပြန်ဆပ်)။","r");sfx("loan");return amt;
}
function record(v,l,cat){
  if(!S||!v)return;
  S.m+=v;
  if(S.yb){
    let old=S.yb.it[l],e=(typeof old==="number")?{v:old,cat:catOf(l,old)}:(old||{v:0,cat:catOf(l,v)});
    e.v+=v;if(cat)e.cat=cat;S.yb.it[l]=e;
    if(v>0){let c=e.cat;if(c==="လုပ်ခလစာ"||c==="ဘောနပ်စ်"||c==="လုပ်ငန်းအမြတ်"||c==="အခြားဝင်ငွေ")S.yi=(S.yi||0)+v}
  }
}
function mv(v,l,cat,noBorrow){
  if(!S||!v)return;
  if(v<0&&S.a>=16){
    let short=(-v)-S.m;
    if(short>0&&!noBorrow)borrowAuto(short,l);
    if(S.m+v<0)v=-S.m;
  }
  record(v,l,cat);
  if(S.m<0)S.m=0;
}
function yearSum(it){return Object.values(it||{}).reduce((a,x)=>a+(typeof x==="number"?x:(x&&x.v)||0),0)}
function fin(){if(S.yb&&S.a>=16){let sum=yearSum(S.yb.it),net=S.m-S.yb.m0;S.bh.push({a:S.a,y:S.y,it:S.yb.it,ot:net-sum,net});if(S.bh.length>40)S.bh.shift()}S.yb={m0:S.m,it:{}};S.yi=0;S.lsy={}}
function serviceLoans(){
  if(!S||S.a<16||!loanList().length)return;
  loanList().forEach(x=>{
    x.bal=Math.max(0,Math.round(x.bal*(1+(x.rate||0)/100)));
    let due=Math.min(x.bal,Math.max(1,Math.round((x.amt||x.bal)/(x.years||5))));
    let pay=Math.min(due,Math.max(0,Math.round(S.m)));
    if(pay>0){record(-pay,"ချေးငွေပြန်ဆပ် - "+x.who,"အခြားစရိတ်");x.bal-=pay;if(x.bal===0&&x.familyOwed){(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+12)));S.sr=cl(S.sr+4);sfx("repay");lg("💚 "+x.who+"ဆီက ချေးငွေ ပြန်ဆပ်ပြီး ချစ်ခင်မှု ပြန်တက်သွားတယ်။","y")}}
    else lg("⚠️ "+x.who+"ဆီက ချေးငွေ ဒီနှစ် မပြန်ဆပ်နိုင်လို့ အတိုးတိုးသွားတယ်။","r");
    x.left=Math.max(0,x.left-1);
  });
  if(loanList().some(x=>x.bal<=0))S.loans=loanList().filter(x=>x.bal>0);
}
function sheet(h){let old=document.getElementById("md");if(old)old.remove();let d=document.createElement("div");d.id="md";d.onclick=e=>{if(e.target==d)d.remove()};d.innerHTML=`<div class="sh">${h}<button onclick="this.closest('#md').remove()">ပိတ်မယ်</button></div>`;document.body.appendChild(d)}
function budgetTotals(it){
  let t={};Object.entries(it||{}).forEach(([l,x])=>{let v=typeof x==="number"?x:(x&&x.v)||0,c=typeof x==="number"?catOf(l,v):(x.cat||catOf(l,v));t[c]=(t[c]||0)+v});return t;
}
function budgetCard(it,title){
  let t=budgetTotals(it),inc=INCOME_CATS.reduce((a,c)=>a+(t[c]||0),0),exp=EXPENSE_CATS.reduce((a,c)=>a+(t[c]||0),0);
  let net=inc+exp,peak=Math.max(1,inc,-exp);
  let rows=Object.entries(t).filter(([,v])=>v).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).map(([c,v])=>{let w=Math.min(100,Math.round(Math.abs(v)/peak*100));return `<div class="lg-row"><span>${c}</span><div class="lg-bar"><i class="${v<0?"dn":"up"}" style="width:${w}%"></i></div><b class="${v<0?"r":"g"}">${v>0?"+":"−"}${K(Math.abs(v))}</b></div>`}).join("");
  return `<div class="c ledger"><b>📒 ${title||"ဒီနှစ် ငွေစာရင်း"}</b><div class="ledger-sum"><span class="g">ဝင်ငွေ +${K(inc)}</span><span class="r">စရိတ် ${exp<0?"−"+K(-exp):K(0)}</span><span>အသားတင် <b class="${net<0?"r":"g"}">${net>=0?"+":"−"}${K(Math.abs(net))}</b></span></div>${rows||"<small>ဒီနှစ် ငွေလှုပ်ရှားမှု မရှိသေးဘူး။</small>"}</div>`;
}
function bud(){
  if(!S)return;
  if(S.a<16)return sheet(`<b>💰 ငွေစာရင်း</b><div class="c">အသက် ၁၆ မပြည့်သေးတော့ ကိုယ့်ဘာသာ ငွေမကိုင်ရသေးဘူး။ မိဘဆီက တောင်းသုံးရတယ်။</div>`);
  sheet(`<b>💰 ငွေစာရင်း · ချေးငွေ စီမံခန့်ခွဲမှု</b>`+moneyUI());
}
let DP=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();DP=e});
function inst(){if(DP){DP.prompt();DP=null}else sheet(`<b>📲 ဖုန်းထဲ ထည့်သွင်းနည်း</b><div class="c">iPhone/iPad - Safari ရဲ့ Share ခလုတ် → "Add to Home Screen"<br>Android - Chrome ရဲ့ ⋮ menu → "Install app" (သို့မဟုတ် "Add to Home screen")<br>ကွန်ပျူတာ - လိပ်စာဘားက Install အိုင်ကွန်ကို နှိပ်ပါ</div>`)}
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

function cart(z, stObj){
  let st=stObj||S||{},a=st.a||0,female=!!st.g,old=a>58;
  let k=Math.min(1.06,.8+a/110);
  let sk=["#efc49d","#d5a072","#a86f49"][st.sk||0],shade=["#d8a77e","#b77d54","#875638"][st.sk||0];
  let hc=old?"#d6d3cc":"#33231a",hl=old?"#efede6":"#5a3b29";
  let cid=st.job&&st.job.cid;
  let coat=cid===0||cid===15?"#f7f5ef":cid===26?"#5d7048":[4,5,29,30].includes(cid)?"#2f4767":(cid===2||cid===3)?"#3c6b74":(st.job&&st.job.b)?"#6d2d3f":female?"#7a9c86":"#4d6b78";
  let inner=female?"#f3d9c4":"#e8e3d2",collar=female?"#b98b62":"#b9a36f";
  let hairBack=female?`<path d="M28 34 Q26 14 50 12 Q74 14 72 34 L76 68 Q66 62 64 43 L36 43 Q34 62 24 68 Z" fill="${hc}"/>`:`<path d="M29 34 Q30 16 50 15 Q70 16 71 34 Q60 24 50 25 Q40 24 29 34Z" fill="${hc}"/>`;
  let hairFront=female?`<path d="M28 35 Q29 15 50 15 Q71 15 72 35 Q63 25 50 25 Q37 25 28 35Z" fill="${hc}"/><path d="M29 34 Q27 48 31 58" stroke="${hl}" stroke-width="2" fill="none" opacity=".65"/><path d="M71 34 Q73 48 69 58" stroke="${hl}" stroke-width="2" fill="none" opacity=".65"/>`:`<path d="M29 35 Q31 17 50 16 Q69 17 71 35 Q61 25 50 25 Q39 25 29 35Z" fill="${hc}"/><path d="M35 24 Q50 18 65 24" stroke="${hl}" stroke-width="1.6" fill="none" opacity=".5"/>`;
  let glasses=(st.w>=72||a>=52)?`<circle cx="42" cy="43" r="6.4" fill="none" stroke="#3b230c" stroke-width="1.3"/><circle cx="58" cy="43" r="6.4" fill="none" stroke="#3b230c" stroke-width="1.3"/><line x1="48.4" y1="43" x2="51.6" y2="43" stroke="#3b230c" stroke-width="1.3"/>`:"";
  let brows=`<path d="M37 36 Q42 34 46 36" stroke="${hc}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M54 36 Q58 34 63 36" stroke="${hc}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  let eyesOpen=`<g class="f-open"><ellipse cx="42" cy="43" rx="3.1" ry="3.5" fill="#fff"/><ellipse cx="58" cy="43" rx="3.1" ry="3.5" fill="#fff"/><circle cx="42" cy="43" r="2.1" fill="#2b211c"/><circle cx="58" cy="43" r="2.1" fill="#2b211c"/><circle cx="42.7" cy="42" r=".8" fill="#fff"/><circle cx="58.7" cy="42" r=".8" fill="#fff"/></g>`;
  let eyesHappy=`<g class="f-happy"><path d="M38 44q4-5 8 0" stroke="#2b211c" stroke-width="2.3" fill="none" stroke-linecap="round"/><path d="M54 44q4-5 8 0" stroke="#2b211c" stroke-width="2.3" fill="none" stroke-linecap="round"/></g>`;
  let eyesSad=`<g class="f-sad"><path d="M38 42q4 5 8 0" stroke="#2b211c" stroke-width="2.1" fill="none" stroke-linecap="round"/><path d="M54 42q4 5 8 0" stroke="#2b211c" stroke-width="2.1" fill="none" stroke-linecap="round"/></g>`;
  let eyesSleep=`<g class="f-sleep"><path d="M38 44h8" stroke="#2b211c" stroke-width="2.2" stroke-linecap="round"/><path d="M54 44h8" stroke="#2b211c" stroke-width="2.2" stroke-linecap="round"/></g>`;
  let mouths=`<g class="m-smile"><path d="M43 56 Q50 62 57 56" stroke="#8c4b43" stroke-width="2.1" fill="none" stroke-linecap="round"/></g>`
    +`<g class="m-neutral"><path d="M45 59 H55" stroke="#8c4b43" stroke-width="2" fill="none" stroke-linecap="round"/></g>`
    +`<g class="m-sad"><path d="M44 61 Q50 56 56 61" stroke="#8c4b43" stroke-width="2" fill="none" stroke-linecap="round"/></g>`
    +`<g class="m-angry"><path d="M44 61 Q50 57 56 61" stroke="#8c4b43" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M37 35 L46 38 M63 35 L54 38" stroke="#7a2b18" stroke-width="1.8" stroke-linecap="round"/></g>`
    +`<g class="m-sick"><path d="M44 60 Q50 57 56 60" stroke="#8c4b43" stroke-width="2" fill="none" stroke-linecap="round"/></g>`;
  let nose=`<path d="M50 45 q-2 5 1 6" stroke="${shade}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`;
  let face=`<path d="M30 32 Q30 17 50 16 Q70 17 70 32 L68 48 Q66 62 50 65 Q34 62 32 48 Z" fill="${sk}"/>`
    +`<ellipse cx="30" cy="43" rx="3.4" ry="5" fill="${sk}"/><ellipse cx="70" cy="43" rx="3.4" ry="5" fill="${sk}"/>`
    +`<path d="M32 50 Q50 66 68 50 Q65 62 50 65 Q35 62 32 50Z" fill="${shade}" opacity=".16"/>`
    +brows+eyesOpen+eyesHappy+eyesSad+eyesSleep+nose+glasses+mouths
    +`<circle class="cart-cheek" cx="36" cy="52" r="3.6" fill="${female?"#e99191":"#d9927d"}" opacity=".5"/><circle class="cart-cheek" cx="64" cy="52" r="3.6" fill="${female?"#e99191":"#d9927d"}" opacity=".5"/>`
    +((!female&&a>=35)?`<path d="M34 52 Q50 68 66 52" stroke="${hc}" stroke-width="1.2" fill="none" opacity=".18"/>`:"");
  let wrinkles=old?`<path d="M40 29 Q50 27 60 29 M38 49q4 2 8 0 M54 49q4 2 8 0" stroke="${shade}" stroke-width="1" fill="none" opacity=".5"/>`:"";
  let eth=ETH_WEAR[st.e||0]||ETH_WEAR[7];
  let body=`<path d="M9 100 Q13 73 36 68 L64 68 Q87 73 91 100 Z" fill="${coat}"/>`
    +`<path d="M12 100 Q18 78 34 72 L66 72 Q82 78 88 100 Z" fill="${eth.wrap}"/>`
    +`<path d="M34 72 Q50 78 66 72 L70 78 Q50 84 30 78 Z" fill="${eth.trim}" opacity=".88"/>`
    +`<path d="M12 100 Q18 78 34 72" stroke="${eth.trim}" stroke-width="2.2" fill="none" opacity=".72"/>`
    +`<path d="M88 100 Q82 78 66 72" stroke="${eth.trim}" stroke-width="2.2" fill="none" opacity=".72"/>`
    +(female?`<path d="M31 71 Q50 80 69 71 L73 79 Q50 88 27 79 Z" fill="${eth.top}" opacity=".9"/>`:`<path d="M41 69 Q50 75 59 69 L61 77 Q50 82 39 77 Z" fill="${eth.top}" opacity=".92"/>`)
    +`<path d="M44 62 L56 62 L58 72 Q50 77 42 72 Z" fill="${sk}"/>`
    +`<path d="M42 69 L50 79 L39 73 Z" fill="${inner}"/><path d="M58 69 L50 79 L61 73 Z" fill="${inner}"/>`
    +`<path d="M50 79 L50 100" stroke="${collar}" stroke-width="2" opacity=".55"/>`
    +`<circle cx="50" cy="84" r="1.6" fill="#d8a93c"/><circle cx="50" cy="92" r="1.6" fill="#d8a93c"/>`
    +(cid===0?`<path d="M36 71 L33 100" stroke="#d8d5ca" stroke-width="2" opacity=".8"/><path d="M64 71 L67 100" stroke="#d8d5ca" stroke-width="2" opacity=".8"/>`:"");
  let ethHead=(st.e===1||st.e===4||st.e===6)?`<path d="M27 31 Q50 17 73 31 L71 36 Q50 25 29 36 Z" fill="${eth.head}" opacity=".9"/>`:(st.e===2||st.e===3)?`<path d="M29 29 Q50 18 71 29" stroke="${eth.head}" stroke-width="5" fill="none" opacity=".85"/>`:"";
  let gradCap=(st.deg&&a>=21&&a<=26)?`<polygon points="50,7 22,18 50,27 78,18" fill="#1e1b18"/><rect x="44" y="20" width="12" height="5" fill="#1e1b18"/><line x1="72" y1="19" x2="72" y2="30" stroke="#eab43c" stroke-width="1.8"/>`:"";
  let spark=`<g class="cart-spark"><text x="14" y="28" font-size="14">✨</text><text x="80" y="32" font-size="11">✨</text></g>`;
  return `<svg width="${z}" height="${z}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#f7e4b8" stroke="#c8961e" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><circle cx="50" cy="50" r="44" fill="#fff4d4" opacity=".42"/><g transform="translate(50 100) scale(${k}) translate(-50 -100)"><g class="cart-live" data-mood="${faceMood(st)}"><g class="cart-body">${body}</g><g class="cart-head">${hairBack}${face}${hairFront}${ethHead}${wrinkles}${gradCap}${spark}</g></g></g></svg>`;
}

const MILESTONES=[
  ["phd_doc","🎖️ ဒေါက်တာဘွဲ့/ဆရာဝန်",()=>hasDoctorTitle(S),{m:3000,w:2,s:2}],
  ["abroad","🌏 နိုင်ငံခြားအတွေ့အကြုံ",()=>Boolean(S.ab||S.rt),{m:1500,w:2,s:2}],
  ["schol","🎓 နိုင်ငံတကာ Scholarship",()=>Boolean(S.schol),{m:2000,w:3}],
  ["tycoon","💎 သိန်း ၅၀၀+ ကြွယ်ဝမှု",()=>NW(S)>=50000,{m:5000,s:2,l:1}],
  ["polyglot","🗣️ ဘာသာစကား ၂ မျိုး+",()=>Object.values(S.lg||{}).filter(x=>x.lv>=1).length>=2,{m:800,w:2}],
  ["legacy3","🪷 မျိုးဆက် ၃ ဆက်+",()=>(S.gen||1)>=3,{m:1200,s:3,h:2}],
  ["clean","⚖️ သမာဓိရှင် (အသက် ၆၀+)",()=>S.a>=60&&!S.c&&!S.k,{m:1000,s:4,h:2}],
  ["game_first","🎮 ပထမဆုံး မြို့ပွဲဆု",()=>Object.keys(S.cityCollection||{}).length>=1,{m:300,s:1}],
  ["game_perfect","🌟 ပွဲစဉ် ပြည့်စုံဆု",()=>Boolean(S.cityPerfect),{m:600,s:2,w:1}],
  ["game_all","🏆 မြို့ပွဲ ၅ ခုလုံး ဗိုင်းလုပ်ဆု",()=>Object.keys(S.cityCollection||{}).length>=5,{m:2500,s:3,w:2}],
  ["balanced","🧘 မျှတသော ဘဝ (မီတာ ၄ ခု ၇၀%+)",()=>CORE4.every(k=>(S[k]||0)>=70),{m:1000,s:2,h:1}],
  ["lang_teacher","🗣️ အချိန်ပိုင်း ဘာသာစကားဆရာ",()=>(S.teachCount||0)>=1,{m:1200,w:2,f:2}],
  ["med_five","🧘 တစ်နှစ်အတွင်း တရားထိုင် ၅ ကြိမ်",()=>(S.medYear||0)>=5,{s:3,h:2}],
  ["hosp_survive","🏥 ဆေးရုံကုသမှု ပြီးဆုံး",()=>(S.hospCount||0)>=1,{m:900,s:2,h:3}],
  ["insured","🛡️ ကျန်းမာရေးအာမခံ ထားရှိသူ",()=>!!S.healthIns,{s:2,f:1}]
];

function checkMilestones(){
  if(!S)return;checkGoal();
  S.ach=S.ach||[];
  LIN.ach=LIN.ach||[];
  MILESTONES.forEach(([id,label,cond,rw])=>{
    if(!S.ach.includes(id)&&cond()){
      S.ach.push(id);
      let first=!LIN.ach.includes(id);
      if(first)LIN.ach.push(id);
      sfx("levelup");if(window.achToast)window.achToast("🏅 အောင်မြင်မှုသစ်",label);
      lg(`🏅 <b>အောင်မြင်မှုမှတ်တိုင်သစ်:</b> ${label}${first&&rw?` · 🎁 ${fmtReward(rw)}`:first?"":" (မျိုးရိုးမှတ်တမ်းမှာ ရရှိပြီးသား)"}`,"y");
      if(first&&rw)ap(rw,"အောင်မြင်မှုဆု - "+label,"ဘောနပ်စ်");
      reactFace("proud","🏆");
    }
  });
}

function lineageSummary(a){
  return [a.job,a.edu,"💰 "+a.wealth,a.spouse?("💍 "+a.spouse):"", "👶 "+BN(a.kids||0),
    a.house?"🏠 အိမ်ရှိ":"",a.car?"🚗 ကားရှိ":"",a.bad?("⚠️ မှုခင်း "+BN(a.bad)):"",
    (a.hb&&a.hb.length)?"🚬 "+a.hb.join("၊ "):"",(a.ach&&a.ach.length)?("🏅 "+BN(a.ach.length)):""].filter(Boolean).join(" · ");
}
function lineageTreeUI(){
  let hist=(S.ancestors||[]).slice();
  if((S.gen||1)<3&&hist.length<2)return "";
  let cur={
    nm:dispName(S.nm,S),a:S.a,y:S.y,by:S.y0||(S.birth&&S.birth.y)||S.y,gen:S.gen,cause:"လက်ရှိ မျိုးဆက်",
    job:S.job?S.job.n:((S.lastJob&&S.lastJob.n)||"အလုပ်မရှိ"),
    edu:S.deg?MJ[S.deg-1].n:(S.uni&&MJ[S.mj-1]?MJ[S.mj-1].n+" ကျောင်းသား":""),
    wealth:K(NW(S)),house:!!S.house,car:!!S.car,kids:(S.kids||[]).length,
    spouse:S.mar?"ရှိ":"မရှိ",ach:(S.ach||[]).slice(-3),bad:(S.c||0)+(S.k||0),
    hb:Object.keys(S.hb||{}).filter(k=>S.hb[k]).map(k=>HB[k]&&HB[k][2]).filter(Boolean)
  };
  let list=hist.concat([cur]).slice(-8);
  return `<div class="c lineage-tree"><b>🌳 မျိုးဆက် ${BN(S.gen)} — မိသားစုသစ်ပင်</b><small>မျိုးဆက် ၃ ကနေ စပြီး မိသားစုရဲ့ အတိတ်ကို ဒီပုံစံနဲ့ ပြပါတယ်။</small>`
    +`<div class="tree-trunk">`+list.map((a,i)=>`<div class="tree-node ${i===list.length-1?"current":""}"><span class="tree-dot">${i===list.length-1?"✨":"🌿"}</span><div class="tree-body"><b>မျိုးဆက် ${BN(a.gen)} · ${a.nm}</b><small>${BN(a.by)}–${BN(a.y)} · အသက် ${BN(a.a)} · ${a.cause}</small><div class=\"tree-tags\">${lineageSummary(a).split(" · ").map(t=>`<span>${t}</span>`).join("")}</div></div></div>`).join("")+`</div></div>`;
}

function pf(){
  let d=document.createElement("div");d.id="md";d.onclick=e=>{if(e.target==d)d.remove()};
  let ed=S.deg?MJ[S.deg-1].n+" ဘွဲ့ရ":S.uni?MJ[S.mj-1].n+" ကျောင်းသား":S.dr?"ကျောင်းထွက်":S.mu?"အခြေခံပညာအောင်":"ကျောင်းသား/ကလေး";
  let unlocked=MILESTONES.filter(m=>(LIN.ach||[]).includes(m[0])||(S.ach||[]).includes(m[0]));
  let badgeHtml=unlocked.length?`<div class="c"><b>🏅 မျိုးဆက်အောင်မြင်မှုများ</b><div class="badge-grid">${unlocked.map(m=>`<span class="badge-pill">${m[1]}${m[3]?`<small>🎁 ${fmtReward(m[3])}</small>`:""}</span>`).join("")}</div></div>`:"";
  d.innerHTML=`<div class="sh"><div style="text-align:center"><span class="profile-cart">${cart(150)}<span class="face-bubble"></span></span><br><b style="font-size:20px">${dispName(S.nm)}</b><br><small>မျိုးဆက် ${BN(S.gen)} · အသက် ${BN(S.a)} · ${BN(S.y)}</small></div><div class="c">${S.g?"အမျိုးသမီး":"အမျိုးသား"} · ${ETH[S.e]} · ${REL[S.r]} · ${ETH_WEAR[S.e]?ETH_WEAR[S.e].n:""}<br>${FAM[S.f]}အိမ်ထောင်စု · ${S.ab?S.ab.d+" (နိုင်ငံခြား)":(S.town||"")+" ("+RGN[S.rg]+")"}<br>ခက်ခဲမှု ${"⭐".repeat(S.d+1)}</div><div class="c">📚 ${ed}<br>💼 ${S.job?S.job.n:"အလုပ်မရှိ"}${S.role?" · "+S.role:""}<br>🎓 Scholarship: ${S.scholName?`${S.scholName}${S.scholUni?" · "+S.scholUni:""}${S.schol?` (${BN(S.scholLeft||0)} နှစ်ကျန်)`:""}`:(S.ab&&S.ab.sc?`${scholarInfo(S.ab.d).name} လျှောက်ထားနိုင်`:"မရှိသေး")}<br>🧘 ဒီနှစ် တရားထိုင် ${BN(S.medYear||0)}/၅<br>🗣️ အင်္ဂလိပ် ${S.lg?S.lg.EN.lv:0}<br>💰 ${S.a<16?"မိဘဆီက တောင်းသုံးရတယ်":K(S.m)}<br>🏠 ${S.house?"အိမ်ပိုင်ရှိ":"အိမ်မရှိ"} · 🚗 ${S.car?"ကားရှိ":"ကားမရှိ"} · 🥇 ${K(S.gold||0)}<br>💍 ${S.mar?"အိမ်ထောင်ရှိ":"လူပျို/အပျို"} · 👶 သားသမီး ${BN(S.kids.length)}</div>${badgeHtml}${lineageTreeUI()}<div class="c"><small>${RG(S.y)}</small></div><button onclick="this.closest('#md').remove()">ပိတ်မယ်</button></div>`;
  document.body.appendChild(d);updateFace();
}

const RULES=`<div class="c n"><b>📜 ကစားနည်းစည်းမျဉ်း</b><br><small>မီတာ ၄ ခု (ကျန်းမာရေး၊ ရုပ်ရည်၊ စိတ်ခွန်အား၊ ဉာဏ်ပညာ) ကို ၅၀% အောက် မကျအောင် ထိန်းပါ။<br>• လူ့အကန့်အသတ်ကြောင့် မီတာတွေ ၉၆% အထိသာ တက်နိုင်ပြီး ၇၅% ကျော်ရင် တက်လာတဲ့ အမြန်နှုန်း လျော့သွားပါတယ်။ တစ်ခု တက်တိုင်း ဆက်စပ်မီတာ (ဥပမာ ဉာဏ်ပညာတက်ရင် စိတ်ခွန်အား) အနည်းငယ် ကျတဲ့ သဘာဝ ကုန်ကျစရိတ်လည်း ရှိပါတယ်။<br>• အသက် ၆၀ ကျော်လျှင် အလုပ်အများစု ပင်စင်ယူရပြီး ကိုယ်ပိုင်လုပ်ငန်းနှင့် အနုပညာလုပ်ငန်းများသာ လုပ်နိုင်ပါမည်။<br>• ဆရာဝန်နှင့် ပါရဂူဘွဲ့ရများကို "ဒေါက်တာ" ဂုဏ်ပုဒ် ချီးမြှင့်သည်။<br>• သားသမီးနဲ့ ချစ်ခင်မှု ၈၀% ကျော်မှ နောက်မျိုးဆက်အဖြစ် ဆက်ကစားလို့ ရမယ်။ မဟုတ်ရင် ၁၉၂၀ ကနေ ပြန်စရမယ်။</small></div>`;
const logo=z=>`<div style="display:inline-flex;align-items:center;justify-content:center;width:${z}px;height:${z}px;border-radius:26%;background:linear-gradient(135deg,#b8293d 0%,#3a1610 55%,#d49422 100%);border:2px solid var(--gold2);font-size:${Math.round(z*.48)}px">🪷</div>`;
function ibar(){try{if(!matchMedia("(display-mode: standalone)").matches&&!navigator.standalone)$("ib").hidden=false}catch(e){}}

function bars(){
  let C={w:"#ff9f0a",h:"#34c759",l:"#af52de",s:"#0a84ff",fm:"#ff375f"},ks=ST.filter(k=>k!="fm"||S.fm!==null),key=ks.join(),st=$("st");
  $("hd").innerHTML=`<div class="av" onclick="pf()" role="button" tabindex="0" title="ကိုယ်ရေးအချက်အလက်">${cart(52)}<span class="face-bubble"></span></div><div class="nm"><b>${dispName(S.nm)}</b><small>မျိုးဆက် ${BN(S.gen)} · အသက် ${BN(S.a)} · ${BN(S.y)}</small><small>${S.ab?S.ab.d+" · ":""}${RG(S.y)}</small></div><span class="m" onclick="bud()" role="button" tabindex="0" title="ငွေစာရင်းနဲ့ ချေးငွေ ကြည့်မယ်">${S.a<16?"👪 မိဘပံ့ပိုး":"💰 "+K(S.m)}${totalDebt()>0?` <small class="debt">-${K(totalDebt())}</small>`:""}</span>`;
  if(st.dataset.k!=key||st.innerHTML==""){st.dataset.k=key;st.innerHTML=ks.map(k=>`<div class="b" data-k="${k}"><span>${N[k]}</span><i><u style="background:${C[k]};width:0"></u></i><em></em></div>`).join("");void st.offsetWidth}
  ks.forEach(k=>{let r=st.querySelector(`[data-k="${k}"]`),v=Math.round(S[k]);r.querySelector("u").style.width=v+"%";r.querySelector("em").textContent=BN(v)+"%";r.classList.toggle("lo",v<50)});
  updateFace();
}

const QUICK_ACTS=[
  ["📖 စာဖတ်မယ်",{w:2}],
  ["🚶 လမ်းလျှောက်မယ်",{h:2,s:1}],
  ["🧘 တရားထိုင်မယ်",meditateFx({s:4})],
  ["🍚 ရိုးရိုးစားမယ်",{h:1,m:-100}]
];
function goTab(i){
  if(typeof S!=="undefined"&&S&&TAB_LOCK[i]&&S.a<TAB_LOCK[i]){alert("🔒 အသက် "+BN(TAB_LOCK[i])+" နှစ်ပြည့်မှ ဖွင့်လို့ရမယ်");return}
  TB=i;AM=-1;LS=-1;TV="";ED="";AV="main";WK="career";
  if(i===1)SIT="info";
  if(i===2)SH="daily";
  view(1);
}
function goLifestyle(){TB=2;SH="home";AM=-1;LS=-1;TV="";ED="";view(1)}
function setWK(v){WK=v;AM=-1;TV="";ED="";SIT="biz"}
function setAV(v){AV=v;AM=-1;SH=v}
function setSit(v){SIT=v;AM=-1;LS=-1;TV="";ED="";TB=1;view(1)}
function setSH(v){SH=v;AM=-1;LS=-1;TB=2;view(1)}
function subTabs(items,active,setter,cls=""){
  return `<div class="subtab-wrap"><div class="subtabs ${cls}">`+items.filter(x=>subOpen(setter,x[0])).map(x=>`<button class="${active===x[0]?"on":""}" onclick="${setter}('${x[0]}')">${x[1]}</button>`).join("")+`</div></div>`;
}
function lifeUI(){return feed()}
const SIT_TABS=[
  ["info","📌 အခြေအနေ"],["edu","🎓 ပညာရေး"],["job","💼 အလုပ်"],["biz","🏪 လုပ်ငန်း"],["abr","✈️ နိုင်ငံခြား"]
];
const ACT_TABS=[
  ["daily","🍚 နေ့စဉ်ဘဝ"],["home","🏠 နေအိမ်"],["grow","🎯 တိုးတက်"],["fun","🎮 ပျော်ရွှင်"]
];
function situationUI(){
  let h=subTabs(SIT_TABS,SIT,"setSit");
  if(SIT==="edu")return h+eduSubUI();
  if(SIT==="job")return h+cvCard()+jobUI();
  if(SIT==="biz")return h+stage3BusinessUI();
  if(SIT==="abr")return h+foreignUI();
  return h+recommendCard(4)+situationHeroUI()+dailyActionsUI();
}
function activityUI(){
  let h=subTabs(ACT_TABS,SH,"setSH","activity-bar");
  if(SH==="home")return h+lifestyleTabUI();
  if(SH==="grow")return h+stage3SkillsUI();
  if(SH==="fun")return h+townUI()+fortuneUI()+cityGamesUI();
  return h+acts();
}
function familyUI(){return fam()}
function settingsUI(){
  let more=`<div class="c profile-short"><b>👤 ကိုယ်ရေးအချက်အလက်</b><small>ဇာတ်ကောင်ရဲ့ အခြေအနေ၊ အောင်မြင်မှုနဲ့ မျိုးရိုးမှတ်တမ်းကို ကြည့်ပါ။</small><button class="pri" onclick="pf()">ပရိုဖိုင် ဖွင့်မယ် ›</button></div><div class="c"><b>❓ ကစားနည်း</b><small>အခြေခံ ကစားနည်း ၄ ဆင့်ကို ပြန်ကြည့်ပါ။</small><button onclick="tutStart()">ကစားနည်း ပြန်ကြည့်မယ် ›</button></div>`;
  return storageUI()+sett()+(window.prefsUI?window.prefsUI():"")+fold("setmore","ℹ️ ပိုမိုကြည့်ရန် (ပရိုဖိုင်၊ ကစားနည်း၊ ဂိမ်းအကြောင်း)",more+(window.aboutUI?window.aboutUI():""),false);
}
function quickDo(fn){let d=document.getElementById("md");if(d)d.remove();fn()}
function quickActs(){
  if(!S)return;
  if(S.mhosp&&S.mhosp.left>0){
    return sheet(`<b>🏚️ စိတ်ရောဂါကုမှာ လုပ်ဆောင်ချက်</b><small>ဒီနှစ် လှုပ်ရှားမှု ${BN(S.T)}/၅ · ကုသမှု ${BN(S.mhosp.left)} နှစ်ကျန်</small>`
      +MENTAL_ACTS.map((x,i)=>`<button onclick="quickDo(()=>mentalAct(${i}))" ${S.T<=0?"disabled":""}>${x[0]}</button>`).join("")
      +`<button class="pri" onclick="quickDo(()=>next())">⏭ နောက်တစ်နှစ် ကုန်ဆုံးစေမယ်</button>`);
  }
  if(S.jail&&S.jail.left>0){
    return sheet(`<b>🚔 ထောင်ထဲက လှုပ်ရှားမှု</b><small>ထောင်မှာ ဒီလေးပဲ လုပ်လို့ရပါတယ်။</small>`
      +PRISON_ACTS.map((x,i)=>`<button onclick="quickDo(()=>prisonAct(${i}))" ${S.T<=0?"disabled":""}>${x[0]}</button>`).join("")
      +`<button class="pri" onclick="quickDo(()=>next())">⏭ နောက်တစ်နှစ် ကုန်ဆုံးစေမယ်</button>`);
  }
  sheet(`<b>⚡ မြန်မြန်လှုပ်ရှားမယ်</b><small>ဒီနှစ် လှုပ်ရှားမှု ${BN(S.T)}/၅ · နေရာတိုင်းကနေ သုံးလို့ရပါတယ်။</small>`
    +QUICK_ACTS.map((x,i)=>`<button onclick="quickDo(()=>use(QUICK_ACTS[${i}][1],QUICK_ACTS[${i}][0]))" ${S.T<=0?"disabled":""}>${x[0]}</button>`).join("")
    +`<button class="pri" onclick="quickDo(()=>{TB=2;SH='daily';AV='main';AM=-1;view(1)})">လှုပ်ရှားမှု အားလုံး ကြည့်မယ် ›</button>`);
}
function setViewMode(mode){
  let stark=mode==="prison"||mode==="hospital"||mode==="mental";
  document.body.classList.toggle("mode-prison",mode==="prison");
  document.body.classList.toggle("mode-hospital",mode==="hospital");
  document.body.classList.toggle("mode-mental",mode==="mental");
  $("tb").style.display=stark?"none":"";
  $("dk").style.display=stark?"none":"flex";
}
function view(an){
  if(S)ensureGameplayState();
  bars();
  if(S&&!S.end&&S.mhosp&&S.mhosp.left>0){
    setViewMode("mental");
    $("ct").innerHTML=mentalUI();if(an)$("ct").scrollTop=0;sv();return;
  }
  if(S&&!S.end&&S.hosp&&S.hosp.left>0){
    setViewMode("hospital");
    $("ct").innerHTML=hospitalUI();if(an)$("ct").scrollTop=0;sv();return;
  }
  if(S&&!S.end&&S.jail&&S.jail.left>0){
    setViewMode("prison");
    $("ct").innerHTML=jailUI();if(an)$("ct").scrollTop=0;sv();return;
  }
  setViewMode("");
  const tabs=[["ဘဝ","📜"],["အခြေအနေ","💼"],["လှုပ်ရှားမှု","⚡"],["မိသားစု","👥"],["ဆက်တင်","⚙️"]];
  $("tb").style.setProperty("--i",TB);
  $("tb").style.setProperty("--tab-count",tabs.length);
  $("tb").innerHTML=tabs.map((x,i)=>`<b class="main-tab ${TB==i?"on":""}" onclick="goTab(${i})"><span>${x[1]}</span>${x[0]}</b>`).join("");
  let ct=$("ct");ct.innerHTML=[lifeUI,situationUI,activityUI,familyUI,settingsUI][TB]();
  if(an){ct.scrollTop=0;ct.classList.remove("in");void ct.offsetWidth;ct.classList.add("in")}
  dock();
  if(TB==0)ct.scrollTop=ct.scrollHeight;
  sv();
}

function dock(){
  let hint=S.mhosp&&S.mhosp.left>0?"စိတ်ရောဂါကုမှာ အချိန်ကုန်ဆုံးဖို့ နှိပ်ပါ":S.jail&&S.jail.left>0?"ထောင်မှာ အချိန်ကုန်ဆုံးဖို့ နှိပ်ပါ":S.ev?"ဖြစ်လာတဲ့ကိစ္စကို အရင်ဆုံးဖြတ်ပါ":S.end?"ဘဝ ပြီးဆုံးသွားပြီ":"လှုပ်ရှားမှု အမှတ်သုံးပြီးရင် အသက် +၁ နှိပ်ပါ";
  $("dk").innerHTML=`<div class="dk-info"><b>ဒီနှစ် လှုပ်ရှားမှု ${BN(S.T)}/၅</b><small>${hint}</small></div><button class="dk-act home" onclick="goLifestyle()" title="နေထိုင်မှု စီမံခန့်ခွဲမယ်">🏠<small>နေထိုင်မှု</small></button><button class="dk-act" onclick="quickActs()" title="မြန်မြန်လှုပ်ရှားမယ်">⚡<small>လှုပ်ရှားမှု</small></button><button class="ag" ${S.ev||S.end?"disabled":""} onclick="next()" title="နောက်တစ်နှစ်သို့">+<small>အသက်</small></button>`;
}

function sv(f){
  try{
    if(S&&(f||!S.ev)){
      S.L=S.L.slice(-120);
      S.schemaVersion=6;localStorage.setItem(SAVE_KEY(SLOT),JSON.stringify({S,LIN,BGM_STYLE,MO,MV,SO,schemaVersion:6,savedAt:Date.now()}));
      localStorage.setItem("mml6_active",String(SLOT));
    }
  }catch(e){}
}
function ld(slot){
  try{
    SLOT=slot||Number(localStorage.getItem("mml6_active"))||1;
    let raw=localStorage.getItem(SAVE_KEY(SLOT))||localStorage.getItem("mml5");
    if(!raw)return start();
    let d=JSON.parse(raw);
    S=d.S;ensureGameplayState();LIN=d.LIN||LIN;
    if(d.BGM_STYLE!==undefined)BGM_STYLE=d.BGM_STYLE;
    if(d.MO!==undefined)MO=d.MO;
    if(d.MV!==undefined)MV=d.MV;
    if(d.SO!==undefined)SO=d.SO;
    S.lf=S.lf||{h:1,d:1,c:1};
    S.lfMult=S.lfMult||{h:1,d:1,c:1};
    S.usedNews=S.usedNews||[];
    S.ach=S.ach||[];
    syncDoctorTitle();
    S.eo=null;TB=0;AM=-1;LS=-1;WK="career";AV="main";SH="daily";SIT="info";if(MO)mus(1);view();
  }catch(e){start()}
}
function exportSave(){
  if(!S)return;
  let blob=new Blob([JSON.stringify({S,LIN,BGM_STYLE,MO,MV,SO})],{type:"application/json"});
  let a=document.createElement("a");
  a.href=URL.createObjectURL(blob);
  a.download=`ngar-bawa-gen${S.gen}-${S.y}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function buildObituaryData(){
  let ed=S.deg?MJ[S.deg-1].n+" ဘွဲ့ရ"+(S.ad>=3?" (ပါရဂူ)":""):S.mu?"အခြေခံပညာအောင်":"ပညာရေးခရီး ဖြတ်သန်းခဲ့သူ";
  const endedByCitizenship=S.endingType==="citizenship";
  let lifeSummary=[];
  lifeSummary.push(endedByCitizenship?`${BN(S.y0)} ခုနှစ်တွင် ${S.town||"မြန်မာပြည်"}၌ မွေးဖွားခဲ့ပြီး ${BN(S.y)} ခုနှစ်တွင် နိုင်ငံသားအဖြစ်ခံယူကာ ဘဝအခန်းကဏ္ဍသစ်သို့ ကူးပြောင်းခဲ့သည်။`:`${BN(S.y0)} ခုနှစ်တွင် ${S.town||"မြန်မာပြည်"}၌ မွေးဖွားခဲ့ပြီး ${BN(S.y)} ခုနှစ်၊ အသက် ${BN(S.a)} နှစ်တွင် ဘဝတစ်ပါးသို့ ကူးပြောင်းခဲ့သည်။`);
  if(!endedByCitizenship)lifeSummary.push(`သေဆုံးရသည့်အကြောင်းရင်း - ${S.deathCause||"အသက်အရွယ်ဆိုင်ရာ ကျန်းမာရေးချို့ယွင်းမှု"}။`);
  lifeSummary.push(`ပညာရေးအနေဖြင့် ${ed} ဖြစ်ခဲ့ပြီး ${S.job?`နောက်ဆုံးတာဝန်မှာ ${S.job.n} ဖြစ်သည်`:`လွတ်လပ်စွာ ဘဝခရီးကို ဖြတ်သန်းခဲ့သည်`}။`);
  if(S.mar&&S.pt)lifeSummary.push(`အိမ်ထောင်ဖက် ${S.pt.n} နှင့် ဘဝကို မျှဝေဖြတ်သန်းခဲ့ပြီး `+(S.kids.length?`သားသမီး ${BN(S.kids.length)} ဦး ထွန်းကားခဲ့သည်။`:`သားသမီး မထွန်းကားခဲ့ပါ။`));
  else if(S.kids.length)lifeSummary.push(`သားသမီး ${BN(S.kids.length)} ဦး ရှိခဲ့ပြီး မိသားစုနှင့် ပတ်ဝန်းကျင်အပေါ် စေတနာထားခဲ့သည်။`);
  if(S.c>0||S.k>0)lifeSummary.push(`ဘဝလမ်းခရီးတွင် အမှားအယွင်းနှင့် ဥပဒေ/သိက္ခာဆိုင်ရာ စိန်ခေါ်မှုအချို့လည်း ကြုံတွေ့ခဲ့ရသည်။`);
  else lifeSummary.push(`သမာဓိနှင့် ကြိုးစားအားထုတ်မှုတို့ဖြင့် ဘဝကို ရပ်တည်ခဲ့သူတစ်ဦး ဖြစ်သည်။`);
  return {
    name:dispName(S.nm),
    age:BN(S.a),
    years:`${BN(S.y0)} – ${BN(S.y)}`,
    gen:BN(S.gen),
    endedByCitizenship,
    deathCause:S.deathCause||"",
    viralLine:S.viralLine||"",
    bio:lifeSummary.join(" ")
  };
}

/* ── Memorial comments: warm, funny and gently honest ──────────────────────── */
const LIFE_COMMENTS=[
  {k:"plain",t:"warm",s:"အမြဲ ပြုံးတတ်တဲ့သူပါ။ သူ့ပြုံးက ပတ်ဝန်းကျင်ကို လှတစ်ခု ပေးတတ်တယ်။"},
  {k:"plain",t:"warm",s:"သူ့ကို သိခဲ့ရတာ ကျပ်တိုင်း ကံကောင်းသလို ခံစားရပါတယ်။"},
  {k:"plain",t:"warm",s:"လိုအပ်ရင် လက်ကူပေးတတ်တဲ့ အနေအထားကို အမြဲ သတိရမယ်။"},
  {k:"plain",t:"warm",s:"စကားလေး တစ်ကြောင်းနဲ့ စိတ်ကို ပြန်လန်းစေတတ်တယ်။"},
  {k:"plain",t:"warm",s:"သူ့ရဲ့ ရိုးသားမှုကို အမြဲ လေးစားခဲ့ပါတယ်။"},
  {k:"plain",t:"warm",s:"ပျော်ရွှင်စရာ အမှတ်တရလေးတွေ အများကြီး ချန်ထားပေးခဲ့တယ်။"},
  {k:"funny",t:"funny",s:"သူ့ရဲ့ ကြက်ဥ ကိစ္စကို ပြောရင် ဒီနေ့ထိ ရယ်နေတုန်းပဲ။"},
  {k:"funny",t:"funny",s:"ဗွက်အိုင်ထဲ ထိုင်ဆော့တဲ့နေ့ကို မမေ့နိုင်ဘူး။ ဓာတ်ပုံတောင် ရှိနေသေးတယ်။"},
  {k:"funny",t:"funny",s:"မနက်တိုင်း မျက်မှန်ထဲ ငုံ့ကြည့်ရင်း 'အိုး၊ ငါလား?' လို့ မေးတာ ပုံစံကျတယ်။"},
  {k:"funny",t:"funny",s:"သူက စာရွက်တွေကို အနုပညာလို့ ခေါ်တတ်တယ်။ ငါတို့ကတော့ စာရွက်လို့ပဲ ခေါ်တယ်။"},
  {k:"funny",t:"funny",s:"ပွဲတော်မှာ ကြက်ဖနဲ့ ပြေးပြိုင်ဖြစ်တာ ကြက်ဖက ချန်ပီယံ ဆက်ဖြစ်သွားတယ်။"},
  {k:"funny",t:"funny",s:"သူ့ဖုန်းကို ကြောင်က တွန်းချတာကို သူက ကြောင်ကိုယ်တိုင် ကယ်တယ်လို့ ပြောတယ်။"},
  {k:"funny",t:"funny",s:"emoji ကို တကယ်တီးမယ်လို့ ကြိုးစားတာ မြင်ရင် ရယ်မိပြီး မမေ့နိုင်ဘူး။"},
  {k:"funny",t:"funny",s:"သူ့ရဲ့ အသံက ရယ်ရင် အိမ်ထဲမှာ မီးပွင့်သလိုပဲ။"},
  {k:"funny",t:"funny",s:"အမြဲ နောက်ကျပေမယ့် အကြောင်းပြချက်က ဇာတ်လမ်းထက် ပိုစိတ်ဝင်စားစရာ ကောင်းတယ်။"},
  {k:"funny",t:"funny",s:"ကျူရှင်လုပ်ပေးတဲ့နေ့က ကလေးတွေက သူ့ကို ဆရာထက် ရယ်စရာ ကလေးလို့ ခေါ်ကြတယ်။"},
  {k:"plain",t:"reserved",s:"သူ့နဲ့ နားလည်မှု လွဲခဲ့တာတွေလည်း ရှိခဲ့တယ်။ အခုတော့ ပြန်ပြောလို့ မရတော့ဘူး။"},
  {k:"plain",t:"reserved",s:"အရင်က သူ့ကို နည်းနည်း စိတ်ဆိုခဲ့ဖူးတယ်။ ဒီနေ့မှ လွမ်းသိပ်သွားတယ်။"},
  {k:"plain",t:"reserved",s:"သူ့ဆီက လက်တွေ့ သင်ခန်းစာတွေ အများကြီး ရခဲ့ပေမယ့် အနာကျက်ဖို့ နည်းနည်း ကြာခဲ့ရတယ်။"},
  {k:"plain",t:"reserved",s:"ငါတို့ လမ်းခွဲခဲ့ပေမယ့် သူ့ကို မမေ့နိုင်ခဲ့ဘူး။"},
  {k:"plain",t:"reserved",s:"လိုအပ်တဲ့အချိန်မှာ သူ မရှိခဲ့တာကို ဝမ်းနည်းမိပါတယ်။"},
  {k:"plain",t:"reserved",s:"သူ့ရဲ့ ရွေးချယ်မှုတွေကို နားမလည်ခဲ့ပေမယ့် လေးစားတော့မယ်။"},
  {k:"plain",t:"reserved",s:"ငါတို့ စကားပြောခဲ့တဲ့ နောက်ဆုံးနေ့ကို အမြဲ ပြန်မြင်နေတယ်။"},
  {k:"plain",t:"reserved",s:"အမှားတွေလည်း ရှိခဲ့ပေမယ့် တောင်းပန်တတ်တဲ့ သူ့စိတ်ကို လက်ခံခဲ့ပါတယ်။"},
  {k:"job",t:"warm",s:"အလုပ်ကိစ္စမှာ သူ့လို ဇွဲရှိသူ ရှားတယ်။"},
  {k:"job",t:"funny",s:"ရုံး printer က စာရွက်မထုတ်ရင် သူကိုယ်တိုင် စာရွက်ဖြစ်သွားမယ်လို့ ပြောတာ ရယ်ရတယ်။"},
  {k:"job",t:"reserved",s:"အလုပ်ကို အရမ်း ဦးစားပေးလို့ မိသားစုအချိန် နည်းသွားတာကို နည်းနည်း ဝမ်းနည်းမိတယ်။"},
  {k:"job",t:"warm",s:"သူ့ရာထူးတက်တဲ့နေ့က ငါတို့အားလုံး ဂုဏ်ယူခဲ့ကြတယ်။"},
  {k:"job",t:"neutral",s:"အလုပ်အကိုင် အတက်အကျ ရှိခဲ့ပေမယ့် လက်မလွှတ်ခဲ့တာကို အမှတ်ရမယ်။"},
  {k:"job",t:"funny",s:"သူ့ရဲ့ နောက်ဆုံး ရုံးဝတ်စုံက တောက်ပနေတုန်းပဲ။ သူလိုပဲ။"},
  {k:"edu",t:"warm",s:"စာဖတ်တာကို သူက အမြဲ ပျော်ရွှင်စွာ လုပ်ခဲ့တယ်။"},
  {k:"edu",t:"funny",s:"စာအုပ်ထဲ ပုန်းအိပ်တာကို စာကြည့်တိုက်မှာ ရှာတွေ့တုန်းက ရယ်လို့ မရခဲ့ဘူး။"},
  {k:"edu",t:"reserved",s:"ပညာရေးမှာ လိုချင်တာ အကုန်မရခဲ့ပေမယ့် သင်ယူမှုကို မရပ်ခဲ့ပါ။"},
  {k:"edu",t:"warm",s:"ဘွဲ့ရတဲ့နေ့က သူ့မျက်နှာက အရမ်း တောက်နေတယ်။"},
  {k:"edu",t:"neutral",s:"ကျောင်းနှစ်တွေက သူ့ကို ပိုပြီး ခိုင်မာစေခဲ့တယ်လို့ ထင်ပါတယ်။"},
  {k:"spouse",t:"warm",s:"အိမ်ထောင်ဖက်အနေနဲ့ သူ့အပေါ် အမြဲ ယုံကြည်ခဲ့ပါတယ်။"},
  {k:"spouse",t:"funny",s:"မင်္ဂလာပွဲမှာ သူ လက်စွပ်ကို နှစ်ခါ လွဲချောခဲ့တာ ပြောရင် ရယ်ရတယ်။"},
  {k:"spouse",t:"reserved",s:"မငြင်းခဲ့ပေမယ့် ညဘက် စကားပြောချင်တာတွေ အများကြီး ကျန်နေခဲ့တယ်။"},
  {k:"kid",t:"warm",s:"သားသမီးတွေအတွက် သူက အမြဲ နမူနာကောင်း ဖြစ်ခဲ့တယ်။"},
  {k:"kid",t:"funny",s:"ကလေးတွေက သူ့ဘွဲ့လက်မှတ်ကို ပန်းချီစာရွက်လို့ သုံးတာကို သူ ပြုံးပြီး လက်ခံခဲ့တယ်။"},
  {k:"kid",t:"reserved",s:"ကလေးကြီးလာတဲ့အခါ သူ့အဖေ/အမေ့ အလိုက်ပြောစကားလေးတွေ ပိုလိုချင်လာတယ်။"},
  {k:"parent",t:"warm",s:"မိဘတွေကို ဂရုစိုက်တဲ့ သူ့စိတ်ကို သိကြပါတယ်။"},
  {k:"money",t:"funny",s:"ငွေရှာရင် သူက အမြဲ 'နောက်တစ်နှစ်ဆို ပိုကောင်းမယ်' လို့ ပြောတတ်တယ်။"},
  {k:"money",t:"neutral",s:"ငွေကြေး အတက်အကျ ရှိခဲ့ပေမယ့် လိုအပ်သူကို ကူညီတာ မရပ်ခဲ့ပါ။"},
  {k:"money",t:"reserved",s:"စရိတ်ကြီးတဲ့နှစ်တွေမှာ သူ တိတ်တဆိတ် စိတ်ဖိစီးနေတာ သိခဲ့ရတယ်။"},
  {k:"money",t:"warm",s:"ပထမဆုံး ကိုယ်ပိုင်အိမ်ရတဲ့နေ့က သူ့အပျော်ကို မမေ့နိုင်ဘူး။"},
  {k:"crime",t:"reserved",s:"ဘဝမှာ အမှားတစ်ခုက နာမည်ကို ထိခိုက်ခဲ့ပေမယ့် ပြန်ကောင်းအောင် ကြိုးစားခဲ့တယ်။"},
  {k:"crime",t:"neutral",s:"အရေးအကြောင်း အမှားတွေကနေ သင်ခန်းစာ ယူခဲ့တာကို လေးစားပါတယ်။"},
  {k:"crime",t:"funny",s:"ထောင်ထဲကနေတောင် သူက ကျူရှင်လုပ်ပေးချင်ခဲ့တယ်။ ဟုတ်တယ်၊ သူပဲ။"},
  {k:"travel",t:"warm",s:"နိုင်ငံခြားကနေ ပို့တဲ့ ဓာတ်ပုံလေးတွေကို ငါတို့ အမြဲ စောင့်ကြည့်ခဲ့ကြတယ်။"},
  {k:"travel",t:"reserved",s:"အဝေးရောက်နေတုန်း မိသားစုကို လွမ်းနေတာကို ဖုန်းထဲက အသံက ပြောနေတယ်။"},
  {k:"health",t:"warm",s:"ကျန်းမာရေး ပြန်ကောင်းလာတဲ့နေ့က သူ့ပြုံးက အရင်ထက် ပိုလှတယ်။"},
  {k:"health",t:"reserved",s:"စိတ်ကု လုပ်နေတဲ့အချိန်တွေမှာ သူ တစ်ယောက်တည်း မဟုတ်ဘူးဆိုတာ ပြောချင်ပါတယ်။"},
  {k:"old",t:"warm",s:"အသက်ကြီးလာပေမယ့် သူ့ရဲ့ သူငယ်ချင်းဆန်မှုက မပြောင်းခဲ့ဘူး။"},
  {k:"young",t:"funny",s:"ငယ်ငယ်က ဗွက်အိုင်ထဲ ခုန်ဆော့တာက အခု မြို့ကြီးထဲမှာတောင် ပြောခံရတယ်။"}
];
function memorialComments(){
  let h=2166136261;for(const ch of String((S.nm||"")+"|"+S.gen+"|"+S.a+"|"+S.y+"|"+(S.kids||[]).length)){h=Math.imul(h^ch.charCodeAt(0),16777619)}
  let seed=h>>>0,people=[];
  (S.par||[]).filter(p=>p.al).forEach(p=>people.push({n:p.n,r:p.r==="ဖခင်"?"ဖေဖေ":"မေမေ",rel:p.rel==null?50:p.rel}));
  if(S.pt)people.push({n:S.pt.n,r:S.mar?"အိမ်ထောင်ဖက်":"ချစ်သူ",rel:S.sr==null?50:S.sr});
  (S.kids||[]).forEach(k=>people.push({n:k.n,r:"သားသမီး",rel:k.rel==null?50:k.rel}));
  (S.fr||[]).forEach(f=>people.push({n:f.n,r:"သူငယ်ချင်း",rel:f.rel==null?50:f.rel}));
  if(!people.length)people.push({n:"အိမ်နီးချင်း",r:"အိမ်နီးချင်း",rel:50});
  let affection=Math.round(people.reduce((a,p)=>a+p.rel,0)/people.length);
  let tags=["plain","funny"];
  if(S.job)tags.push("job");
  if(S.deg||S.uni)tags.push("edu");
  if(S.mar||S.pt)tags.push("spouse");
  if((S.kids||[]).length)tags.push("kid");
  if((S.par||[]).some(p=>p.al))tags.push("parent");
  if(NW(S)>4000||S.house||S.car)tags.push("money");
  if(S.c>0||S.k>0||S.crime||S.jail)tags.push("crime");
  if(S.ab||S.trips)tags.push("travel");
  if(S.dep||S.therapy||S.jobBan||S.mhosp)tags.push("health");
  if(S.a>=65)tags.push("old");
  if(S.a<=18)tags.push("young");
  let tones=affection>=62?["warm","funny","neutral"]:affection>=42?["warm","funny","neutral","reserved"]:["reserved","neutral","funny"];
  let pool=LIFE_COMMENTS.filter(x=>tags.includes(x.k)&&tones.includes(x.t));
  if(pool.length<3)pool=LIFE_COMMENTS.filter(x=>tags.includes(x.k)||tones.includes(x.t));
  if(pool.length<3)pool=LIFE_COMMENTS.slice();
  let n=2+(seed%2),out=[],used=new Set();
  for(let i=0;i<n;i++){
    let j=seed%pool.length;
    while(used.has(j)&&used.size<pool.length)j=(j+7)%pool.length;
    used.add(j);
    let who=people[(seed+i*3)%people.length];
    out.push({who:who.n,r:who.r,text:pool[j].s});
  }
  return out;
}
function memorialCommentsHTML(){
  let cs=memorialComments();
  if(!cs.length)return "";
  return `<div class="funeral-comments"><b>💬 မိသားစုနှင့် မိတ်ဆွေများ၏ မှတ်ချက်</b>`
    +cs.map(x=>`<div class="funeral-comment"><span class="fc-name">${x.who} <small>· ${x.r}</small></span><span class="fc-text">${x.text}</span></div>`).join("")+`</div>`;
}
function obituaryCard(){
  let o=buildObituaryData();
  return `<div class="funeral-card n">
    <div class="funeral-badge">${o.endedByCitizenship?"🌏 ဘဝအခန်းကဏ္ဍသစ်":"🕊️ အသုဘဖိတ်စာ · ဘဝမှတ်တမ်း"}</div>
    <div style="margin:6px auto">${cart(96)}</div>
    <div class="funeral-title">${o.name}</div>
    <div class="funeral-sub">အသက် (${o.age}) နှစ် · ${o.years} · မျိုးဆက် (${o.gen})</div>
    <div class="funeral-bio">${o.bio}</div>
    ${o.viralLine?`<div class="funeral-viral">${o.viralLine}</div>`:""}
    ${memorialCommentsHTML()}
    <div class="funeral-quote">“ကောင်းမွန်သော အမှတ်တရများနှင့် မျိုးဆက်သစ်များ၏ ခြေလှမ်းများထဲတွင် ဆက်လက်ရှင်သန်နေပါစေ။”</div>
  </div>`;
}

const FUNNY_DEATHS=[
  {cause:"ရွာပွဲတော်မှာ ကြက်ဖနဲ့ ဒုတိယအကျော့ ပြေးပြိုင်ရာမှာ ရှုံးသွားပြီး လူအားလုံး ရယ်ကြတယ် (ကြက်ဖကတော့ ချန်ပီယံ ဆက်ဖြစ်နေတယ်)",tag:"ကြက်ဖ vs လူ"},
  {cause:"ကြောင်က ဖုန်းကို တွန်းချလို့ ရေပုံးထဲ ကျသွားရင်း ကိုယ်တိုင် ကယ်ဖို့ ခုန်ဆင်းမိသွားတယ် (ဓာတ်ပုံကတော့ viral ဖြစ်သွားတယ်)",tag:"ကြောင် vs ဖုန်း"},
  {cause:"စာမေးပွဲကြောက်လို့ စာအုပ်ထဲ ဝင်ပုန်းရင်း အိပ်ပျော်သွားပြီး မိသားစုက စာကြည့်တိုက်မှာ ရှာတွေ့သွားတယ်",tag:"စာအုပ်ထဲ ပုန်း"},
  {cause:"မနက်ခင်း မျက်နှာသစ်ရင်း မျက်မှန်ထဲကို ငုံ့ကြည့်ပြီး “အိုး၊ ငါလား?” လို့ မေးမိရင်း သတိလစ်သွားတယ်",tag:"မျက်မှန်ထဲက ငါ"},
  {cause:"အွန်လိုင်းမှာ “တီးလိုက်ပါ” ဆိုတဲ့ emoji ကို တကယ်တီးဖို့ ကြိုးစားရင်း စားပွဲပေါ် တက်မိသွားတယ်",tag:"emoji ကို တကယ်တီး"},
  {cause:"ဈေးထဲမှာ ဝယ်ထားတဲ့ ကြက်ဥတစ်လုံး ဦးခေါင်းပေါ် ကျလာလို့ လန့်ပြီး နို့တင်ကားပေါ် တက်မိသွားတယ်",tag:"ကြက်ဥ တစ်လုံး"},
  {cause:"ရုံး printer က စာရွက်ကို လုံးဝ မထုတ်တော့လို့ စိတ်ပျက်ရင်း ကိုယ်တိုင် စာရွက်ဖြစ်လိုက်မယ်လို့ ပြောမိပြီး သတိလစ်သွားတယ်",tag:"printer နဲ့ စာရွက်"}
];
function funnyDeath(){let pool=FUNNY_DEATHS.filter(x=>!x.min||S.a>=x.min);return pool[R(pool.length)]||FUNNY_DEATHS[0]}
function viralHeadline(cause,tag){
  let o=buildObituaryData();
  let lines=[
    `🚨 အသက် ${o.age} မှာ ${cause}။ နောက်ဆုံးစကားက “နောက်တစ်နှစ်ဆို ပိုကောင်းမယ်” တဲ့။`,
    `🎬 ${o.name} ရဲ့ နောက်ဆုံးခန်း — ${tag||"မမျှော်လင့်ထားတဲ့ အခိုက်အတန့်"}။ မြင်သူတိုင်း ရယ်ပြီး ငိုကြတယ်။`,
    `🕊️ ${o.name} · မျိုးဆက် ${o.gen} · ${cause}။ မြင်သူတိုင်း မှတ်မိကြတယ်။`
  ];
  return lines[R(lines.length)];
}
function viralizeDeath(){
  if(S.viralLine)return;
  let cause=S.deathCause||"";
  let funny=FUNNY_DEATHS.find(x=>cause.indexOf(x.cause)>=0);
  S.viralLine=viralHeadline(cause,funny&&funny.tag);
}
function shareCaption(){
  let o=buildObituaryData();
  let url=(()=>{try{return location.href.split("#")[0]}catch(e){return ""}})();
  return (o.viralLine||`🕊️ ${o.name} · အသက် ${o.age} · မျိုးဆက် ${o.gen} ရဲ့ ဘဝခရီး ပြီးဆုံးပါပြီ။`)
    +`\n\n${o.deathCause?("သေဆုံးရသည့်အကြောင်းရင်း - "+o.deathCause):"ဘဝအခန်းကဏ္ဍသစ်သို့ ကူးပြောင်းသွားပါပြီ။"}`
    +`\n${o.bio}\n\n${url}\n#ငါ့ဘဝ #ViralLife #MyLifeSim`;
}
function shareBar(){
  return `<div class="share-bar"><b>📤 ဒီဘဝကို မျှဝေမယ်</b><small>အောက်က app တွေကို နှိပ်ရင် caption ပြင်ဆင်ပြီး တိုက်ရိုက် ဖွင့်ပေးပါမယ်။ ကျန်တဲ့ app တွေအတွက် ဓာတ်ပုံ ရယူပြီး caption ကူးပါ။</small>`
    +`<div class="share-direct"><button class="share-tt" onclick="socialShare('tt')">🎵 TikTok</button><button class="share-fb" onclick="socialShare('fb')">📘 Facebook</button><button class="share-tg" onclick="socialShare('tg')">✈️ Telegram</button></div>`
    +`<div class="share-other"><button class="pri" onclick="downloadStoryCard()">📸 ဓာတ်ပုံ ရယူမယ်</button><button onclick="copyCaption()">📋 Caption ကူးမယ်</button><button onclick="shareLifeStory()">📤 အခြား App များနဲ့ မျှဝေမယ်</button></div></div>`;
}
function copyTextSilent(t){
  try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>fallbackCopyText(t));return}}
  catch(e){}
  fallbackCopyText(t);
}
function fallbackCopyText(t){
  let i=document.createElement("textarea");i.value=t;i.style.position="fixed";i.style.opacity="0";document.body.appendChild(i);i.select();
  try{document.execCommand("copy")}catch(e){}finally{i.remove()}
}
function shareToast(msg){
  let old=document.getElementById("shareToast");if(old)old.remove();
  let d=document.createElement("div");d.id="shareToast";d.className="share-toast";d.textContent=msg;document.body.appendChild(d);
  setTimeout(()=>{if(d.parentNode)d.remove()},3200);
}
function socialShare(app){
  let text=shareCaption(),url=(()=>{try{return location.href.split("#")[0]}catch(e){return ""}})();
  copyTextSilent(text);
  let dest="";
  if(app==="fb")dest=`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`;
  else if(app==="tg")dest=`https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
  else{
    app="tt";dest="https://www.tiktok.com/upload";
    try{let c=storyCanvas(),o=buildObituaryData(),a=document.createElement("a");a.download=`ngar-bawa-viral-gen${o.gen}-${o.years.split("–")[1]||S.y}.png`;a.href=c.toDataURL("image/png");a.click()}catch(e){}
  }
  window.open(dest,"_blank","noopener,noreferrer");
  sfx("cash");
  shareToast(app==="tt"?"🎵 TikTok အတွက် ဓာတ်ပုံနဲ့ caption ပြင်ဆင်ပြီးပါပြီ။":"✍️ Caption ကူးပြီး app ထဲမှာ တပ်ဆင်ဖို့ အဆင်သင့်ပါ။");
}
function copyCaption(){
  copyTextSilent(shareCaption());sfx("cash");
  shareToast("📋 Caption ကူးပြီး - ဓာတ်ပုံနဲ့အတူ သုံးလို့ရပါပြီ။");
}
function shareChooser(hideNative){
  sheet(`<b>📤 အခြား App များနဲ့ မျှဝေမယ်</b><small>ဓာတ်ပုံကို အရင် ရယူပြီး caption ကို ကူးပါ။</small>`
    +(!hideNative&&navigator.share?`<button class="pri" onclick="shareLifeStory(true)">📤 ဖုန်းထဲက App များ ›</button>`:"")
    +`<button onclick="copyCaption()">📋 Caption ကူးမယ်</button>`);
}
function shareLifeStory(hideNative){
  let text=shareCaption(),url=(()=>{try{return location.href.split("#")[0]}catch(e){return ""}})();
  if(!hideNative&&navigator.share){navigator.share({title:"ငါ့ဘဝ - ဘဝမှတ်တမ်း",text,url}).catch(()=>shareChooser(true))}
  else shareChooser(true);
}
function wrapStoryText(ctx,text,x,y,maxWidth,lineHeight,maxLines){
  let chars=Array.from(text||""),line="",n=0;
  for(let i=0;i<chars.length;i++){
    let test=line+chars[i];
    if(ctx.measureText(test).width>maxWidth&&line){ctx.fillText(line,x,y+n*lineHeight);n++;line=chars[i];if(n>=maxLines-1)break}
    else line=test;
  }
  if(line&&n<maxLines)ctx.fillText(line,x,y+n*lineHeight);
  return y+(n+1)*lineHeight;
}
function drawStoryFrame(ctx,t){
  let w=ctx.canvas.width,h=ctx.canvas.height,o=buildObituaryData(),p=(t%6000)/6000;
  let g=ctx.createLinearGradient(0,0,w,h);g.addColorStop(0,"#1a0709");g.addColorStop(.55,"#3a1610");g.addColorStop(1,"#b86a18");ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
  ctx.save();ctx.globalAlpha=.12;ctx.fillStyle="#f2c24f";for(let i=0;i<7;i++){let r=90+i*46;ctx.beginPath();ctx.arc(w*.5,h*.18+Math.sin(p*6+i)*18,r,0,Math.PI*2);ctx.fill()}ctx.restore();
  ctx.textAlign="center";ctx.fillStyle="#f2c24f";ctx.font="800 62px system-ui, sans-serif";ctx.fillText("🪷 ငါ့ဘဝ",w/2,110);
  ctx.fillStyle="#fff8e8";ctx.font="800 76px system-ui, sans-serif";ctx.fillText(o.name,w/2,215);
  ctx.fillStyle="#f2c24f";ctx.font="700 40px system-ui, sans-serif";ctx.fillText(`အသက် ${o.age} · မျိုးဆက် ${o.gen} · ${o.years}`,w/2,285);
  ctx.fillStyle="#fff";ctx.font="600 34px system-ui, sans-serif";wrapStoryText(ctx,o.deathCause||"ဘဝအခန်းကဏ္ဍသစ်",w/2,375,w-140,48,3);
  ctx.fillStyle="#ffe9b8";ctx.font="700 38px system-ui, sans-serif";wrapStoryText(ctx,o.viralLine||"ဘဝတစ်ခုရဲ့ နောက်ဆုံးခန်း",w/2,545,w-140,52,4);
  ctx.fillStyle="rgba(255,255,255,.85)";ctx.font="500 26px system-ui, sans-serif";wrapStoryText(ctx,o.bio,w/2,800,w-150,38,7);
  ctx.fillStyle="#f2c24f";ctx.font="800 32px system-ui, sans-serif";ctx.fillText("#ငါ့ဘဝ  #ViralLife",w/2,h-90);
  ctx.fillStyle="rgba(255,255,255,.35)";ctx.fillRect(0,h-18,w*(.2+p*.8),18);
}
function storyCanvas(w,h){
  let c=document.createElement("canvas");c.width=w||1080;c.height=h||1350;
  drawStoryFrame(c.getContext("2d"),0);return c;
}
function downloadStoryCard(){
  let c=storyCanvas(),o=buildObituaryData(),a=document.createElement("a");
  a.download=`ngar-bawa-viral-gen${o.gen}-${o.years.split("–")[1]||S.y}.png`;a.href=c.toDataURL("image/png");a.click();sfx("cash");
  showInfoPopup("📸 ဓာတ်ပုံ ရပြီ","<small>ဓာတ်ပုံကို မည်သည့် app မဆို အပ်ပြီး caption ကို ကူးထည့်လို့ရပါတယ်။</small>");
}
function heirButtons(){
  let ok=S.kids.map((k,i)=>[k,i]).filter(x=>x[0].rel>80);
  return (ok.length
    ?ok.map(x=>`<button class="pri" onclick="hr(${x[1]})">▶ ဆက်ခံသူ - ${x[0].n} အဖြစ် ဆက်ကစားမယ် (အသက် ${BN(S.y-x[0].by)} · ❤️${Math.round(x[0].rel)}%)${bizHint(x[0])}</button>`).join("")
      +`<button class="pri lineage-restart" onclick="restartGeneration()">🌱 ဒီမိသားစုရဲ့ မွေးနှစ်ကနေ မျိုးဆက်သစ် ပြန်စမယ် (မျိုးရိုးမှတ်တမ်း ကျန်မယ်)</button>`
    :`<button class="pri lineage-restart" onclick="restartGeneration()">🌱 ဆက်ခံသူမရှိပါ · မျိုးဆက်သစ် ပြန်စမယ် (မျိုးရိုးမှတ်တမ်း ကျန်မယ်)</button>`);
}
function showEndPopup(){
  let o=buildObituaryData(),citizenship=o.endedByCitizenship;
  showInfoPopup(citizenship?"🌏 ဘဝအခန်းကဏ္ဍသစ်":"🕊️ ဘဝခရီး ပြီးဆုံးခြင်း အသိပေးချက်",
    obituaryCard()+shareBar()+heirButtons()+`<small>${citizenship?"နိုင်ငံသားခံယူပြီး ဘဝအခန်းကဏ္ဍသစ်ကို ဒီ popup ထဲကနေပဲ ဆက်လို့ရပါတယ်။":"ဒီ popup ထဲကနေပဲ ဆက်ခံသူကို ရွေးပြီး ဆက်ကစားလို့ရပါတယ်။"}</small>`,
    true,"မှတ်တမ်းကြည့်မယ်");
}
function feed(){
  let L=S.L.slice(-60),b=S.L.length-L.length,h=L.map((x,i)=>b+i>=(S.rn||0)?x.replace('<div class="','<div class="n '):x).join("");S.rn=S.L.length;
  if(S.end){
    h+=obituaryCard()+shareBar()+heirButtons();
  }else if(S.ev){
    h+=`<div class="c n"><b>${S.ev.t}</b></div>`+S.ev.o.map((x,i)=>`<button onclick="pk(${i})">${optHtml(x[0],x[1])}</button>`).join("");
  }
  return h;
}

const TOWN_SPOTS=[
 {icon:"🏛️",name:"မြို့တော်ခန်းမနှင့် ပြတိုက်",desc:"ဒေသသမိုင်း၊ ယဉ်ကျေးမှုနှင့် လူမှုအဖွဲ့အစည်းများကို လေ့လာပါ။",age:8,cost:20,first:{w:2,s:2,f:1},again:{w:1,s:1}},
 {icon:"📚",name:"စာကြည့်တိုက်",desc:"စာအုပ်ဖတ်၊ သုတေသနလုပ်ပြီး ပညာရေးအခွင့်အလမ်း ရှာဖွေပါ။",age:10,cost:0,first:{w:4},again:{w:2}},
 {icon:"🌳",name:"ပန်းခြံနှင့် အားကစားကွင်း",desc:"လမ်းလျှောက်၊ အားကစားလုပ်ပြီး မိတ်ဆွေသစ်များ တွေ့ဆုံပါ။",age:5,cost:10,first:{h:3,s:2},again:{h:2,s:1}},
 {icon:"🛍️",name:"ဈေးနှင့် လက်မှုလုပ်ငန်းတန်း",desc:"ဈေးနှုန်း၊ အရောင်းအဝယ်နှင့် ဒေသထွက်ကုန်များကို လေ့လာပါ။",age:12,cost:0,first:{w:2,m:100},again:{w:1,m:30}},
 {icon:"🏥",name:"ဆေးရုံနှင့် ကျန်းမာရေးဌာန",desc:"ကျန်းမာရေးအသိပညာနှင့် အရေးပေါ်ကူညီရေးကို လေ့လာပါ။",age:12,cost:30,first:{h:2,w:2},again:{h:1}},
 {icon:"🎭",name:"ယဉ်ကျေးမှုနှင့် အနုပညာစင်တာ",desc:"ဂီတ၊ အက၊ ပန်းချီနှင့် ဖျော်ဖြေပွဲများမှ အတွေ့အကြုံရယူပါ။",age:10,cost:50,first:{s:3,l:1},again:{s:2}}
];
function visitTown(i){
 const p=TOWN_SPOTS[i]; if(!p||S.a<p.age)return;
 S.townSeen=S.townSeen||{}; const key=String(S.y)+":"+i;
 if(S.townSeen[key])return alert("ဒီနှစ် ဒီနေရာကို သွားပြီးပါပြီ။ နောက်နှစ်မှ ထပ်သွားနိုင်မယ်။");
 if(S.m<p.cost)return alert("ခရီးစရိတ် မလုံလောက်ဘူး။");
 const first=!S.townDiscoveries||!S.townDiscoveries[i];
 S.townSeen[key]=1; S.townDiscoveries=S.townDiscoveries||{}; S.townDiscoveries[i]=1;
 const fx=first?p.first:p.again;
 use(()=>{if(p.cost)mv(-p.cost,"မြို့တွင်းလှည့်လည်စရိတ်"); if(first){S.townRep=(S.townRep||0)+1;return fx;}return fx;},p.name+(first?" ပထမဆုံး စူးစမ်းလေ့လာ":" သွားရောက်လည်ပတ်"));
}
function townUI(){
 S.townSeen=S.townSeen||{};S.townDiscoveries=S.townDiscoveries||{};
 const found=Object.keys(S.townDiscoveries).length;
 let h=`<div class="c town-hero"><b>🗺️ ${S.ab?S.ab.d:(S.town||"ကိုယ့်မြို့")} — မြို့တွင်းစူးစမ်းခရီး</b><p>ကိုယ့်ပတ်ဝန်းကျင်ကို လေ့လာ၊ အတွေ့အကြုံသစ်တွေ ရယူပြီး ဘဝမှတ်တမ်းထဲမှာ နေရာသစ်တွေ စုဆောင်းပါ။</p><small>ရှာဖွေတွေ့ရှိမှု ${found}/${TOWN_SPOTS.length} · ဒီနှစ် လုပ်ဆောင်မှု ${BN(S.T)}/၅</small></div>`;
 h+=TOWN_SPOTS.map((p,i)=>{const seen=!!S.townDiscoveries[i],today=!!S.townSeen[String(S.y)+":"+i],locked=S.a<p.age;return `<div class="c town-card"><div class="town-icon">${p.icon}</div><div class="town-info"><b>${p.name}</b><small>${p.desc}</small><small>${locked?`🔒 အသက် ${p.age} နှစ်မှ`:seen?"✅ ရှာဖွေတွေ့ရှိပြီး": "✨ ပထမဆုံး ရှာဖွေတွေ့ရှိနိုင်သည်"} · ${p.cost?K(p.cost):"အခမဲ့"}</small></div><button ${locked||today||S.T<=0||S.m<p.cost?"disabled":""} onclick="visitTown(${i})">${today?"ဒီနှစ် သွားပြီး":seen?"ထပ်သွားမယ်":"စူးစမ်းမယ်"}</button></div>`}).join("");
 h+=`<div class="c"><b>💡 ခရီးသွားမှတ်တမ်း</b><br><small>နေရာတစ်ခုစီကို တစ်နှစ်လျှင် တစ်ကြိမ်သာ သွားနိုင်သည်။ ပထမဆုံးသွားရောက်မှုတွင် အပိုအတွေ့အကြုံရမည်။ ခရီးစရိတ်သည် မြို့နှင့်ခေတ်အလိုက် အနည်းငယ်သာ သတ်မှတ်ထားပြီး အဓိကဂိမ်းစီးပွားရေးကို မထိခိုက်စေပါ။</small></div>`;
 return h;
}

const FORTUNES=[
  {id:"money",good:"နောက်တစ်နှစ်မှာ ငွေကြေး အဆင်ပြေမယ်",bad:"နောက်တစ်နှစ်မှာ ငွေကြေး ကျပ်တည်းမယ်",apply:()=>ap({m:Math.round(280*EM())},"🔮 ဗေဒင်အတိုင်း ငွေကြေး အဆင်ပြေ")},
  {id:"health",good:"နောက်တစ်နှစ်မှာ ကျန်းမာရေး တက်မယ်",bad:"နောက်တစ်နှစ်မှာ ကျန်းမာရေး နည်းနည်း ကျမယ်",apply:()=>ap({h:3},"🔮 ဗေဒင်အတိုင်း ကျန်းမာရေး ကောင်း")},
  {id:"mind",good:"နောက်တစ်နှစ်မှာ စိတ်ခွန်အား ပြန်တက်မယ်",bad:"နောက်တစ်နှစ်မှာ စိတ်ညစ်ရမယ်",apply:()=>ap({s:3},"🔮 ဗေဒင်အတိုင်း စိတ်ခွန်အား ကောင်း")},
  {id:"career",good:"နောက်တစ်နှစ်မှာ အလုပ်/ပညာမှာ တိုးတက်မယ်",bad:"နောက်တစ်နှစ်မှာ အလုပ်/ပညာ အတားအဆီး ရှိမယ်",apply:()=>ap({w:2,f:1},"🔮 ဗေဒင်အတိုင်း တိုးတက်မှု")},
  {id:"family",good:"နောက်တစ်နှစ်မှာ မိသားစုနဲ့ ပိုရင်းနှီးမယ်",bad:"နောက်တစ်နှစ်မှာ မိသားစုနဲ့ အနည်းငယ် ဝေးမယ်",apply:()=>{let r={s:2};((S.par||[]).concat(S.kids||[])).forEach(p=>p.rel=cl(p.rel+4));return ap(r,"🔮 ဗေဒင်အတိုင်း မိသားစု ရင်းနှီး")}}
];
function fortuneUI(){
  if(S.a<7)return "";
  let last=S.fortuneResult?`<div class="c"><small>ယခင်ဟောချက် - ${S.fortuneResult}</small></div>`:"";
  return `<div class="c fortune-card"><b>🔮 ဗေဒင်မေးမယ်</b><small>နောက်တစ်နှစ်အတွက် တစ်ခု ဟောပေးပါမယ်။ ၆၀% မှန်တတ်ပါတယ်။</small>${last}<button onclick="askFortune()" ${S.T<=0?"disabled":""}>🔮 ဗေဒင်မေးမယ် (၁ လှုပ်ရှားမှု)</button></div>`;
}
function askFortune(){
  if(S.a<7)return alert("အသက် ၇ နှစ်ကနေ ဗေဒင်မေးလို့ရပါတယ်။");
  use(()=>{
    let f=FORTUNES[R(FORTUNES.length)],hit=R(100)<60;
    S.fortune={id:f.id,text:hit?f.good:f.bad,hit,by:S.y};S.fortuneResult="";
    showInfoPopup("🔮 ဗေဒင်ဟောချက်",`<b>${S.fortune.text}</b><br><small>နောက်တစ်နှစ်မှာ မှန်မှန်း ပြန်စစ်ပါမယ်။</small>`);
    return {s:1,m:-80};
  },"🔮 ဗေဒင်မေးမယ်");
}
function resolveFortune(){
  let f=S.fortune;if(!f||f.by!==S.y-1)return;
  let cfg=FORTUNES.find(x=>x.id===f.id);
  if(cfg&&f.hit)cfg.apply();
  S.fortuneResult=f.hit?"✅ မှန်ခဲ့တယ်":"❌ မမှန်ခဲ့ဘူး";S.fortune=null;
  lg(f.hit?"🔮 ဗေဒင်ဟောချက် မှန်ခဲ့တယ်။":"🔮 ဗေဒင်ဟောချက် မမှန်ခဲ့ဘူး။",f.hit?"r":"");
}
const CITY_MINIGAMES=[
  {id:"market",minAge:10,icon:"🧺",art:"🏪",customer:"🧑‍🌾",skill:"trade",name:"ဈေးထဲ အလျင်အမြန်ရွေး",desc:"ဈေးတန်ပစ္စည်းတွေကို ဖောက်သည်နဲ့ ကိုက်အောင် ရွေးပေးပါ။",rounds:[
    {q:"မိုးရွာတော့မယ်။ ဘာကို အရင်ကမ်းလှမ်းမလဲ?",icons:["☂️","🕶️","💐"],o:[["ရေစိုခံ ထီး",2],["နေရောင်ကာမျက်မှန်",0],["ပွဲတော်ပန်းစည်း",1]]},
    {q:"လက်ကျန်ငွေနည်းတဲ့ ကျောင်းသားက စာအုပ်လိုတယ်။",icons:["📚","📕","🎮"],o:[["အခြေအနေကောင်းတဲ့ တစ်ပတ်ရစ်စာအုပ်",2],["ဈေးအကြီးဆုံးအသစ်",0],["ဖတ်စရာမလိုဘူးလို့ ပြောမယ်",0]]},
    {q:"ဈေးသည်က အမြတ်နည်းပေမယ့် ဒေသထွက်သီးနှံ ကမ်းလှမ်းတယ်။",icons:["🍊","🥭","🍍"],o:[["လတ်ဆတ်မှုနဲ့ အရသာကို ပြောပြမယ်",2],["မကြည့်ဘဲ ဈေးလျှော့ခိုင်းမယ်",0],["အနည်းငယ်စမ်းမြည်းပြီး ဆုံးဖြတ်မယ်",1]]}
  ]},
  {id:"tea",minAge:12,icon:"☕",art:"🫖",customer:"👵",skill:"care",name:"လက်ဖက်ရည်ဆိုင် အော်ဒါပွဲ",desc:"ဆိုင်လူစည်ချိန်မှာ မှန်ကန်ပြီး ယဉ်ကျေးတဲ့ ဝန်ဆောင်မှုပေးပါ။",rounds:[
    {q:"အဘွားတစ်ယောက်က လက်ဖက်ရည် မချိုဘဲ မှာတယ်။",icons:["🍵","🧋","☕"],o:[["မချိုဘဲ သေချာမှာပေးမယ်",2],["ပုံမှန်အတိုင်းပဲ ပေးမယ်",0],["အချိုနည်းနည်းနဲ့ အတည်ပြုမေးမယ်",1]]},
    {q:"စားပွဲတစ်ခုမှာ ကလေးက ရေခွက်လဲကျသွားတယ်။",icons:["🧹","🙈","🫗"],o:[["အရင်ဆုံး လုံခြုံအောင် ရှင်းပြီး ရေအသစ်ပေးမယ်",2],["မမြင်ချင်ယောင်ဆောင်မယ်",0],["အခြားအော်ဒါတွေပြီးမှ ပြန်လာမယ်",1]]},
    {q:"မိတ်ဆွေနှစ်ယောက် အော်ဒါတစ်ခု နောက်ကျလို့ စောင့်နေကြတယ်။",icons:["🗣️","⏳","🍵"],o:[["နောက်ကျတာကို ပြောပြပြီး ချက်ချင်းစစ်ပေးမယ်",2],["စောင့်ခိုင်းထားမယ်",0],["အရင်ဆုံး တစ်ယောက်ကို ရေနွေးကြမ်းပေးမယ်",1]]}
  ]},
  {id:"festival",minAge:6,icon:"🥁",art:"🎪",customer:"🦚",skill:"leadership",name:"ရပ်ကွက်ပွဲတော် စည်းချက်",desc:"ပွဲတော်အဖွဲ့နဲ့ စည်းချက်ကိုက်အောင် သံစဉ်ကို မှတ်ပြီး တီးပါ။",rounds:[
    {q:"🥁 🎶 🥁 — နောက်စည်းချက်ကို ရွေးပါ",icons:["🥁","🎶","👏"],o:[["တီးဝိုင်းသံ",2],["ပုလွေသံ",0],["လက်ခုပ်သံ",1]]},
    {q:"🎶 👏 🎶 — နောက်စည်းချက်ကို ရွေးပါ",icons:["👏","🎶","🥁"],o:[["လက်ခုပ်သံ",0],["ပုလွေသံ",2],["တီးဝိုင်းသံ",1]]},
    {q:"🥁 🥁 🎶 — အဖွဲ့နဲ့အတူ ပိတ်သံတီးပါ",icons:["🎶","🥁","👏"],o:[["ပုလွေသံ",0],["တီးဝိုင်းသံ",1],["လက်ခုပ်သံ",2]]}
  ]},
  {id:"field",minAge:8,icon:"🌾",art:"🌻",customer:"👩‍🌾",skill:"craft",name:"လယ်ယာ ရိတ်သိမ်းပွဲ",desc:"မှည့်ပြီးသား သီးနှံကို အချိန်မှန် ရွေးရိတ်ပြီး လယ်သမားကို ကူပါ။",rounds:[
    {q:"ဆန်စပါး မှည့်နေပြီ။ ဘာလုပ်မလဲ?",icons:["🌾","🌱","🥀"],o:[["တံစဉ်နဲ့ ညင်ညင်သာသာ ရိတ်မယ်",2],["အစိမ်းလိုက်ပဲ ဆွဲချွေမယ်",0],["နေပူထဲ တစ်နေ့လုံး ထားမယ်",1]]},
    {q:"မိုးမလာခင် ကောက်ရိုးတွေကို ဘယ်လို သိမ်းမလဲ?",icons:["🧺","🪣","🔥"],o:[["ခြောက်သွေ့တဲ့ ကျီထဲ အုပ်သိမ်းမယ်",2],["မြေပေါ်မှာပဲ ချထားမယ်",0],["မီးရှို့လိုက်မယ်",0]]},
    {q:"အသီးအနှံ ပိုမရဖို့ ဘာလုပ်မလဲ?",icons:["💧","🪓","🧪"],o:[["ရေ မျှတအောင် လောင်းပေးမယ်",2],["ပင်စည်ကို ခုတ်လိုက်မယ်",0],["ဓာတ်မြေသြဇာ အလွန်အကျွံ ထည့်မယ်",1]]}
  ]},
  {id:"puzzle",minAge:9,icon:"🧩",art:"🔮",customer:"🦉",skill:"analysis",name:"ဉာဏ်စမ်း ပုံတွဲပွဲ",desc:"ပုံစံကို လေ့လာပြီး ပျောက်နေတဲ့ အပိုင်းကို မြန်မြန်ရှာပါ။",rounds:[
    {q:"🔴 🔵 🔴 🔵 🔴 — နောက်တစ်ခုက ဘာလဲ?",icons:["🔵","🔴","🟡"],o:[["အပြာရောင် စက်ဝိုင်း",2],["အနီရောင် စက်ဝိုင်း",0],["အဝါရောင် စက်ဝိုင်း",0]]},
    {q:"🌱 🌿 🍃 🌱 🌿 — နောက်တစ်ခုက ဘာလဲ?",icons:["🍃","🌱","🌳"],o:[["အရွက်ကြီး",2],["အပေါက်လေး",0],["သစ်ပင်ကြီး",0]]},
    {q:"1 · 3 · 5 · 7 — နောက်ဂဏန်းက ဘယ်လောက်လဲ?",icons:["၉","၈","၁၀"],o:[["၉ (နောက်တစ်ခု)",2],["၈",0],["၁၀",0]]}
  ]}
];
const CITY_ACT_CATEGORY=99;
const CRIME_ACT_CATEGORY=98;
function cityGameSessionUI(){
  const s=S.citySession;
  if(!s)return "";
  const g=CITY_MINIGAMES.find(x=>x.id===s.id);if(!g)return "";
  if(s.paused)return `<div class="c city-game-head"><b>⏸️ ပွဲစဉ်ကို ခဏရပ်ထားတယ်</b><small>ပြီးထားတဲ့အလှည့်တွေကို သိမ်းထားတယ်။ လှုပ်ရှားမှု ၁ မှတ်က စတင်ချိန်မှာ အသုံးပြုပြီးပါပြီ။</small><button class="pri" onclick="resumeCityGamePopup()">ပြန်ဆက်ကစားမယ်</button></div>`;
  const round=g.rounds[s.round];
  const progress=g.rounds.map((_,i)=>`<i class="${i<s.round||s.feedback?"done":""}"></i>`).join("");
  const react=s.feedback?(s.feedback.points===2?"win":s.feedback.points===0?"lose":"ok"):"idle";
  const people={market:"🧑‍🌾",tea:"🧑‍🍳",festival:"🧍",field:"👩‍🌾",puzzle:"🦉"};
  const bubbles={market:"ဝယ်သူ ရောက်လာပြီ!",tea:"အော်ဒါလေး သတိထားပေးပါ",festival:"နောက်စည်းချက်ကို မှတ်ထား!",field:"မှည့်တာကို ရွေးပါနော်!",puzzle:"ပုံစံကို ကြည့်နော်~"};
  let scene=`<div class="city-playfield ${g.id} ${react}"><span class="city-sky">${g.id==="festival"?"✨":g.id==="field"?"🌤️":g.id==="puzzle"?"🔮":"☀️"}</span><span class="city-ground"></span><span class="city-person">${people[g.id]||"🧍"}</span><span class="city-scene-art">${round.icons[s.feedback?s.lastChoice||0:0]}</span><span class="city-customer">${g.customer}</span><span class="city-bubble">${bubbles[g.id]||"ကစားကြရအောင်!"}</span>${s.feedback?`<span class="city-score-pop">${s.feedback.quick?"⚡ ":""}+${s.feedback.points*10+(s.feedback.quick?5:0)}</span>`:""}</div>`;
  let stars="★".repeat(Math.min(5,Math.max(0,Math.floor((s.score||0)/1.5))))+"☆".repeat(5-Math.min(5,Math.max(0,Math.floor((s.score||0)/1.5))));
  let top=`<div class="c city-game-head"><b>${g.icon} ${g.name}</b><small>အလှည့် ${BN(s.round+1)}/${BN(g.rounds.length)} · လှုပ်ရှားမှု ၁ မှတ် · မှတ် ${BN(Math.round(s.score||0))}</small><div class="city-progress">${progress}</div><div class="city-stars">${stars}</div></div>`;
  if(s.feedback){
    const fb=s.feedback,last=s.round===g.rounds.length-1;
    return top+scene+`<div class="c city-feedback ${fb.points===1?"soft":""}"><span class="city-feedback-art">${fb.points===2?"🌟":fb.points===1?"🙂":"💭"}</span><b>${fb.text}</b>${fb.quick?`<span class="city-combo quick">⚡ မြန်မြန်ဖြေလို့ အပိုမှတ်</span>`:""}${s.streak>=2?`<span class="city-combo">🔥 ${BN(s.streak)} ဆက်တိုက်</span>`:""}<button class="pri" onclick="cityGameContinue()">${last?"ရလဒ်ကြည့်မယ်":"နောက်တစ်လှည့် ›"}</button></div>`;
  }
  return top+scene+`<div class="c city-scene city-scene-question"><small>အလှည့် ${BN(s.round+1)} · ⚡ ၂.၆ စက္ကန့်အတွင်း ဖြေရင် အပိုမှတ်</small><b>${round.q}</b><div class="city-timer"><i></i></div></div>`+
    round.o.map((o,i)=>`<button class="city-choice" onclick="cityGamePick(${i})"><span class="city-choice-art">${round.icons[i]}</span><span>${o[0]}</span><span class="city-choice-tap">ရွေးမယ် ›</span></button>`).join("")+
    `<button class="secondary" onclick="S.citySession.paused=true;renderCityGamePopup()">⏸️ ခဏရပ်မယ်</button>`;
}
function gameSheetHead(){
  return `<div class="game-sheet-head"><b>🎮 Mini game · ${S.citySession?(CITY_MINIGAMES.find(x=>x.id===S.citySession.id)||{}).name||"":""}</b><button class="game-close" onclick="this.closest('#md').remove()">✕</button></div>`;
}
function openCityGamePopup(){
  if(!S||!S.citySession)return;
  let old=document.getElementById("md");if(old)old.remove();
  let d=document.createElement("div");d.id="md";d.className="game";
  d.onclick=e=>{if(e.target===d)d.remove()};
  d.innerHTML=`<div class="sh game-sheet">${gameSheetHead()}${cityGameSessionUI()}</div>`;
  document.body.appendChild(d);
}
function renderCityGamePopup(){
  if(!S||!S.citySession)return closeCityGamePopup();
  let d=document.getElementById("md");
  if(!d||!d.classList.contains("game"))return openCityGamePopup();
  let sh=d.querySelector(".sh");if(!sh)return openCityGamePopup();
  sh.innerHTML=gameSheetHead()+cityGameSessionUI();
}
function closeCityGamePopup(){
  let d=document.getElementById("md");if(d&&d.classList.contains("game"))d.remove();
}
function resumeCityGamePopup(){if(S.citySession)S.citySession.paused=false;renderCityGamePopup()}
function cityGamesUI(){
  ensureGameplayState();
  let sessionCard="";
  if(S.citySession){
    let g=CITY_MINIGAMES.find(x=>x.id===S.citySession.id);
    if(g)sessionCard=`<div class="c city-resume"><b>🎮 ${g.name} ဆက်ရှိနေတယ်</b><small>အလှည့် ${BN(S.citySession.round+1)} · popup ထဲမှာ ဆက်ကစားနိုင်ပါတယ်။</small><button class="pri" onclick="openCityGamePopup()">ပွဲထဲ ပြန်ဝင်မယ်</button><button onclick="S.citySession=null;view()">ပွဲကို ပယ်မယ်</button></div>`;
  }
  S.cityPlayedYear=S.cityPlayedYear||{};
  const available=CITY_MINIGAMES.filter(g=>S.a>=g.minAge);
  if(!available.length)return `<div class="c city-intro"><b>🏮 မြို့ထဲ ထွက်လည်မယ်</b><p>မြို့ပွဲတော်နဲ့ mini game တွေကို အသက် ၆ နှစ်မှ စကစားနိုင်မယ်။</p></div>`;
  return sessionCard+`<div class="c city-intro"><b>🏮 မြို့ထဲ ထွက်လည်မယ်</b><p>မြို့ရဲ့ နေ့စဉ်ဘဝထဲက အခိုက်အတန့်တိုလေးတွေမှာ ပါဝင်ပါ။ ဂိမ်းကို popup ထဲမှာ ချက်ချင်းဆော့ရပြီး စာမျက်နှာ အောက်ကို မဆင်းရပါဘူး။</p></div>`+
    available.map(g=>{let done=S.cityPlayedYear[g.id]===S.y;return `<div class="c city-card"><div class="town-icon">${g.icon}</div><div class="town-info"><b>${g.name}</b><small>${g.desc}</small><small>✨ ${STAGE3_SKILLS.find(k=>k.id===g.skill).name} · အသက် ${BN(g.minAge)} နှစ်မှ · 🎁 ဆု ငွေ+မီတာ</small></div><button ${done||S.T<=0?"disabled":""} onclick="cityGameStart('${g.id}')">${done?"ဒီနှစ် ကစားပြီး":"စကစားမယ်"}</button></div>`}).join("")+
    `<div class="c"><b>🏅 မြို့မှတ်တမ်း ${BN(Object.keys(S.cityCollection||{}).length)}/${BN(CITY_MINIGAMES.length)}</b><div class="badge-grid">${CITY_MINIGAMES.map(g=>`<span class="badge-pill">${S.cityCollection&&S.cityCollection[g.id]?g.icon+" "+g.name:"🔒"} </span>`).join("")}</div></div>`;
}
function cityGameStart(id){
  const g=CITY_MINIGAMES.find(x=>x.id===id);if(!g)return;
  if(S.a<g.minAge)return alert(`အသက် ${BN(g.minAge)} နှစ်မှ ဒီပွဲကို ကစားနိုင်မယ်။`);
  S.cityPlayedYear=S.cityPlayedYear||{};
  if(S.cityPlayedYear[id]===S.y)return alert("ဒီနှစ် ဒီ mini game ကို ကစားပြီးပါပြီ။");
  if(S.T<=0)return noTurns();
  use(()=>{S.citySession={id,round:0,score:0,streak:0,feedback:null,roundStart:Date.now()};sfx("event");reactFace("happy","🎮");return{};},g.name+" စတင်");
  openCityGamePopup();
}
function cityGamePick(index){
  const s=S.citySession,g=s&&CITY_MINIGAMES.find(x=>x.id===s.id),round=g&&g.rounds[s.round],pick=round&&round.o[index];
  if(!pick||s.feedback)return;
  let quick=Date.now()-(s.roundStart||Date.now())<2600;
  s.lastChoice=index;s.score+=pick[1]+(quick?1:0);s.streak=pick[1]===2?(s.streak||0)+1:0;
  if(s.streak===3)s.score++;
  s.feedback={points:pick[1],quick,text:pick[1]===2?"ကောင်းကောင်းရွေးလိုက်တယ်!":pick[1]===1?"အဆင်ပြေတဲ့ ရွေးချယ်မှုပါ။":"ဒီတစ်ခါတော့ မကိုက်သေးဘူး။"};
  sfx(s.id==="festival"?"drum":pick[1]===2?"clap":pick[1]===0?"groan":"click");
  if(s.streak>=3)setTimeout(()=>sfx("laugh"),150);
  renderCityGamePopup();
}
function cityGameContinue(){
  const s=S.citySession,g=s&&CITY_MINIGAMES.find(x=>x.id===s.id);if(!g||!s.feedback)return;
  if(s.round<g.rounds.length-1){s.round++;s.feedback=null;s.roundStart=Date.now();renderCityGamePopup();return;}
  const score=s.score+skillLevel(g.skill),perfect=s.score>=5,success=score>=4;
  S.cityPlayedYear[s.id]=S.y;S.citySession=null;S.cityCollection=S.cityCollection||{};
  const first=!S.cityCollection[g.id];if(success)S.cityCollection[g.id]=1;
  if(perfect)S.cityPerfect=true;
  use(()=>{addSkillXP(g.skill,perfect?1.5:success?1:.5);let cash=perfect?120:success?65:20;if(first&&success)cash+=80;let fx={m:cash,s:perfect?2:1,w:perfect?2:1};if(perfect)fx.h=1;sfx(success?"levelup":"click");lg(perfect?"🌟 အရမ်းကောင်းတဲ့ ပွဲစဉ်! မြို့မှာ လူသိများလာတယ်။":success?"🏅 ပွဲစဉ်ကို အောင်မြင်စွာ ပြီးမြောက်တယ်။":"🎟️ ပွဲစဉ်ပြီးဆုံးပြီ။ နောက်တစ်ခါ ပိုတော်လာမယ်။","r");return fx;},g.name+" ပြီးဆုံး",true);
  closeCityGamePopup();
}
function acts(){
  if(AM===CITY_ACT_CATEGORY)return cityGamesUI();
  if(AM===CRIME_ACT_CATEGORY)return `<button onclick="AM=-1;view()">‹ နောက်သို့</button>`+crimeUI();
  if(AM==3)return lgui();
  if(AM<0){
    let list=ACT.map((c,i)=>[c,i]).filter(([c,i])=>i!==7&&(i==3?S.a>=10:c[2].some(x=>S.a>=x[2]&&(!x[3]||S.y>=x[3])))&&(!c[1].startsWith("NUG")||(S.y>=2021&&S.y<=2029))&&(!c[1].includes("လူမှုကွန်ယက်")||smAvail()));
    let groups=[
      ["🍚 နေ့စဉ်ဘဝ",["အစားအသောက်","လေ့ကျင့်ခန်း","ရုပ်ရည်","အိမ်မှုကိစ္စ"]],
      ["🧠 စိတ်နဲ့ တိုးတက်",["စိတ်နဲ့ဉာဏ်","ဘာသာစကား","တူရိယာ","လူမှုကွန်ယက်","လက်တွေ့စိန်ခေါ်"]],
      ["👥 လူမှုနဲ့ ငွေ",["လူမှုရေး","ငွေရေးကြေးရေး","NUG"]]
    ];
    let parts=groups.map(([title,names])=>{
      let items=list.filter(([c,i])=>names.some(n=>c[1].includes(n)));
      if(!items.length)return "";
      return `<div class="act-group"><b>${title}</b><div class="act-cats">`
        +items.map(([c,i])=>`<button onclick="AM=${i};view()">${c[0]} ${c[1]} ›</button>`).join("")+`</div></div>`;
    });
    let h=parts.slice(0,2).join(""),more=parts.slice(2).join("");
    if(S.a>=12)more+=`<div class="act-group"><b>🕳️ မှုခင်း</b><div class="act-cats"><button class="danger" onclick="AM=${CRIME_ACT_CATEGORY};view()">🕳️ ငွေရှာ မှုခင်းများ ›</button></div></div>`;
    return recommendCard(6)+fold("actall","📂 လုပ်ဆောင်ချက် အားလုံး ကြည့်မယ် (အမျိုးအစားအလိုက်)",h+more,false);
  }
  let c=ACT[AM];
  return `<button onclick="AM=-1;view()">‹ နောက်သို့</button><div class="c"><b>${c[0]} ${c[1]}</b></div>`+c[2].map((x,j)=>{
    if(S.a<x[2])return "";
    if(x[3]&&S.y<x[3])return "";
    let free=(AM==7&&j<=6);
    let dis=(!free&&S.T<=0)?"disabled":"";
    return `<button ${dis} onclick="use(ACT[${AM}][2][${j}][1],ACT[${AM}][2][${j}][0],${free})">${x[0]}${fxPreview(x[1])}${free?'<small class="req">လှုပ်ရှားမှု အမှတ် မကုန်ပါ</small>':""}</button>`;
  }).join("");
}

function haveChildNow(){
  if(!S.mar||!S.pt)return alert("အိမ်ထောင်ရှိမှ သားသမီးယူလို့ရမယ်");
  if(S.a<18)return alert("အသက် ၁၈ ကျော်မှ သားသမီးယူလို့ရမယ်");
  if(S.kids.length>=4)return alert("သားသမီး အများဆုံး အရေအတွက် ပြည့်နေပြီ");
  if(S.T<=0)return noTurns();
  if(S.m<500)return alert("ကလေးမွေးဖွား/ပြုစုစရိတ် ငွေမလောက်ဘူး");
  let g=R(2), n=pn(g,S.y,0,0,1);
  S.kids.push({n,g,by:S.y,rel:75,q:50,edu:0,kidMar:0,kidHasChild:0});
  S.T--;
  mv(-500,"သားသမီးယူခြင်း ကုန်ကျစရိတ်");
  S.s=cl(S.s+3,METER_CAP);
  sfx("levelup");
  lg(`👶 ${n} မွေးဖွားလာပြီ။`,"y");
  setTimeout(()=>nameKid(S.kids.length-1),350);
  view();
}

function urgeKidMarry(i){
  let k=S.kids[i]; if(!k)return;
  if(S.T<=0)return noTurns();
  let age=S.y-k.by;
  if(age<20)return alert("သားသမီး အသက် ၂၀ ကျော်မှ အိမ်ထောင်ပြုရန် တိုက်တွန်းလို့ရမယ်");
  S.T--;
  if(k.kidMar){
    k.rel=cl(k.rel+2);
    lg(`💍 ${k.n} က အိမ်ထောင်ပြုပြီးသား ဖြစ်နေပါတယ်။`,"y");
  }else if(R(100)<65+(k.rel-50)*.4){
    k.kidMar=1;
    k.rel=cl(k.rel+4);
    S.s=cl(S.s+2,METER_CAP);
    sfx("levelup");
    lg(`💍 မိဘတိုက်တွန်းမှုကြောင့် ${k.n} (${BN(age)} နှစ်) အိမ်ထောင်ပြုလိုက်ပြီ။`,"y");
  }else{
    k.rel=cl(k.rel-4);
    S.s=cl(S.s-2,METER_CAP);
    sfx("bad");
    lg(`💬 ${k.n} ကို အိမ်ထောင်ပြုဖို့ တိုက်တွန်းပေမဲ့ အချိန်ယူဦးမယ်လို့ ပြောတယ်။`,"r");
  }
  view();
}

function urgeKidChild(i){
  let k=S.kids[i]; if(!k)return;
  if(S.T<=0)return noTurns();
  let age=S.y-k.by;
  if(age<20)return alert("သားသမီး အသက် ၂၀ ကျော်မှ သားသမီးယူရန် တိုက်တွန်းလို့ရမယ်");
  S.T--;
  if(!k.kidMar)k.kidMar=1;
  if(R(100)<60+(k.rel-50)*.4){
    k.kidHasChild=(k.kidHasChild||0)+1;
    k.rel=cl(k.rel+5);
    S.s=cl(S.s+3,METER_CAP);
    sfx("levelup");
    lg(`👶 မိဘတိုက်တွန်းမှုကြောင့် ${k.n} တို့ မိသားစုမှာ မြေးလေးတစ်ယောက် ထပ်မံရရှိလာပြီ။`,"y");
  }else{
    k.rel=cl(k.rel-3);
    sfx("bad");
    lg(`💬 ${k.n} ကို သားသမီးယူဖို့ တိုက်တွန်းပေမဲ့ အခြေအနေ စောင့်ကြည့်ဦးမယ်လို့ ဆိုတယ်။`,"r");
  }
  view();
}

function fam(){
  let h=`<div class="c"><b>👪 မိဘများ</b></div>`,P=S.pt;
  (S.par||[]).forEach((p,i)=>{
    let a=S.y-p.by;
    h+=p.al
      ?`<div class="c">${p.r} ${p.n} · ${BN(a)} နှစ်<br>❤️ ချစ်ခင်မှု ${Math.round(p.rel)}%</div><button onclick="pa(${i})">အချိန်ပေး ဂရုစိုက်မယ်</button>`
      :`<div class="c">🕯️ ${p.r} ${p.n} (ကွယ်လွန်)</div>`;
  });
  let hp=h;h="";
  if(S.a>=16){
    if(P){
      h+=`<div class="c"><b>${P.st=="m"?"💑 ဇနီး/ခင်ပွန်း":P.st=="e"?"💍 စေ့စပ်ထားသူ":"❤️ ချစ်သူ"}</b> ${P.n}${P.nat!="မြန်မာ"?` (${P.nat}နိုင်ငံသား)`:""}<br>ချစ်ခင်မှု ${Math.round(S.sr)}%<br>🏠 ${FAM[partnerCls(P)]}အိမ်ထောင်စု</div><button onclick="partnerProfile()">👤 ပရိုဖိုင် ကြည့်မယ်</button><button onclick="pt(0)">အချိန်ပေးမယ်</button>`;
      if(P.st=="d"&&S.sr>=60&&S.a>=18)h+=S.g?`<small>ချစ်ခင်မှုများရင် သူ့ဘက်က လက်ထပ်ဖို့ ပြောလာနိုင်တယ်။</small>`:`<button onclick="pt(1)">💍 လက်ထပ်ခွင့်တောင်းမယ် (လက်စွပ်နဲ့ စေ့စပ်ခ ${K(2000)})</button>`;
      if(P.st=="e")h+=`<button onclick="pt(5)">🎊 မင်္ဂလာပွဲ လုပ်မယ်${S.g?"":" ("+K(1000)+")"}</button>`;
      if(P.st=="m"&&S.a>=18&&S.kids.length<4)h+=`<button class="pri" onclick="haveChildNow()">👶 သားသမီးယူရန် (${K(500)})</button>`;
      h+=P.st=="m"?`<button onclick="pt(3)">ကွာရှင်းမယ်</button>`:`<button onclick="pt(4)">လမ်းခွဲမယ်</button>`;
      if(P.st=="m"&&S.inl)h+=`<div class="c">👵 ယောက္ခမအိမ်ထောင်စု ❤️ ${Math.round(S.inl.rel)}%</div><button onclick="pt(2)">အချိန်ပေးမယ်</button>`;
    }else h+=`<button onclick="dt()">💘 ချစ်သူရှာမယ် (တစ်နှစ်တစ်ခါ · ~${BN(dc())}%)</button>`;
  }
  let hs=h;h="";
  S.kids.forEach((k,i)=>{
    let a=S.y-k.by;
    let stTxt=(k.kidMar?"💍 အိမ်ထောင်ရှိ":"")+(k.kidHasChild?` · 👶 မြေး ${BN(k.kidHasChild)} ဦး`:"");
    h+=`<div class="c"><b>${k.g?"👧":"👦"} ${k.n}</b> · ${BN(a)} နှစ်${stTxt?` (${stTxt})`:""}<br>❤️ ချစ်ခင်မှု ${Math.round(k.rel)}% · 🧠 ${Math.round(k.q)}% · 📚 ပညာ ${BN(Math.floor(k.edu))}</div><button onclick="ka(${i},0)">အချိန်ပေးမယ်</button><button onclick="ka(${i},1)">စကားပြော နားထောင်ပေးမယ်</button>`+(a>=5&&a<=22?`<button onclick="ka(${i},2)">ကျောင်းစရိတ် ထောက်ပံ့မယ် (ငွေ -800)</button>`:"")+(a>=20?`<button onclick="urgeKidMarry(${i})">💍 အသက် ၂၀ ကျော် သားသမီးကို အိမ်ထောင်ပြုရန် တိုက်တွန်းမယ်</button><button onclick="urgeKidChild(${i})">👶 အသက် ၂၀ ကျော် သားသမီးကို သားသမီးယူရန် တိုက်တွန်းမယ်</button>`:"");
  });
  let hk=h;h="";
  h+=`<div class="c"><b>🧑‍🤝‍🧑 သူငယ်ချင်းများ</b></div>`+(S.fr.length?S.fr.map((f,i)=>`<button onclick="fa(${i})">${f.n} ❤️${Math.round(f.rel)}% · အချိန်ပေးမယ်</button>`).join(""):"<small>သူငယ်ချင်း မရှိသေးဘူး</small>");
  if(S.co.length)h+=`<div class="c"><b>💼 လုပ်ဖော်ကိုင်ဖက်များ</b></div>`+S.co.map((f,i)=>`<button onclick="ca(${i})">${f.n} ❤️${Math.round(f.rel)}% · အတူထမင်းစားမယ်</button>`).join("");
  return attentionCard()+(S.a>=18?hs+hk+hp:hp+hs+hk)+fold("famfr","🧑‍🤝‍🧑 သူငယ်ချင်း / လုပ်ဖော်ကိုင်ဖက်",h,false)+`<div class="c r">💡 ကိုယ်ဆုံးသွားရင် သားသမီးနဲ့ ချစ်ခင်မှု ၈၀% ကျော်မှ နောက်မျိုးဆက် ဆက်ကစားလို့ရပြီး အမွေ ${K(NW(S)*.9)} ရမယ်။ မဟုတ်ရင် ၁၉၂၀ ကနေ ပြန်စရမယ်။</div>`;
}

function ka(i,t){if(S.T<=0)return noTurns();if(t==2&&S.m<800)return alert("ငွေမလောက်ဘူး");let k=S.kids[i];if(t==0){k.rel=cl(k.rel+6);k.q=cl(k.q+1)}if(t==1){k.rel=cl(k.rel+4);k.q=cl(k.q+3)}if(t==2){k.edu=Math.min(10,k.edu+1);k.q=cl(k.q+1)}use(t==2?{m:-800}:{s:1},k.n+" - "+["အချိန်ပေး","စကားပြောနားထောင်","ပညာရေးထောက်ပံ့"][t],false,"သားသမီးစရိတ်")}
function fa(i){
  if(S.T<=0)return noTurns();
  let f=S.fr[i];
  f.rel=cl(f.rel+8);
  let note="";
  if(S.mar&&S.pt&&f.g!==undefined&&f.g!==S.g){
    S.sr=cl(S.sr-5);
    note=" · အိမ်ထောင်ဖက် ချစ်ခင်မှု -5%";
  }
  use({s:2},f.n+" နဲ့ အချိန်ပေး"+note);
}
function ca(i){if(S.T<=0)return noTurns();S.co[i].rel=cl(S.co[i].rel+8);use({s:1},S.co[i].n+" နဲ့ အတူထမင်းစား")}
const NATS=["ထိုင်း","ဂျပန်","ကိုရီးယား","စင်ကာပူ","ဩစတြေးလျ","အမေရိကန်","အင်္ဂလန်"];
const partnerCls=P=>P&&P.cls!=null?P.cls:1;
const newPartnerCls=()=>{let r=R(100);return r<20?2:r<70?1:0};
function partnerFinance(P){
  let c=partnerCls(P),b=econBench();
  return [
    {inc:+(b.sal*0.55).toFixed(3),exp:+(b.d*0.75+b.c*0.6).toFixed(3)},
    {inc:+(b.sal*1.15).toFixed(3),exp:+(b.d*0.7+b.c*0.6).toFixed(3)},
    {inc:+(b.sal*2.4).toFixed(3),exp:+(b.d*0.8+b.c*0.8).toFixed(3)}
  ][c];
}
function partnerProfile(){
  let P=S.pt;if(!P)return;
  let c=partnerCls(P),f=partnerFinance(P),st=P.st==="m"?"ဇနီး/ခင်ပွန်း":P.st==="e"?"စေ့စပ်ထားသူ":"ချစ်သူ";
  let note=c===2?"💰 ချမ်းသာသော အိမ်ထောင်စု - လက်ထပ်ရင် ဝင်ငွေ မျှဝေရ":c===0?"👛 ဆင်းရဲသော အိမ်ထောင်စု - လက်ထပ်ရင် စရိတ် ထောက်ပံ့ရ":"⚖️ အလတ်စား အိမ်ထောင်စု - ဝင်ငွေနဲ့ စရိတ် မျှတ";
  showInfoPopup(`👤 ${P.n} ရဲ့ ပရိုဖိုင်`,
    `<b>${st} · ${P.n}</b><br>${P.nat!=="မြန်မာ"?`${P.nat}နိုင်ငံသား<br>`:""}<br>❤️ ချစ်ခင်မှု ${Math.round(S.sr)}%<br>🏠 အိမ်ထောင်စု - ${FAM[c]}${note}<br><br>• လက်ထပ်ပြီးနောက် ဝင်ငွေ - <b>${K(Math.round(f.inc))}/နှစ်</b><br>• လက်ထပ်ပြီးနောက် စရိတ် - <b>${K(Math.round(f.exp))}/နှစ်</b><br><br><small>ဒီအချက်အလက်တွေကို ကြည့်ပြီး လက်ထပ်မလား ဆုံးဖြတ်နိုင်ပါတယ်။</small>`);
}
const dc=()=>Math.max(5,Math.min(80,Math.round(70-(S.a-16)*1.6+S.l*.2+S.s*.1-(S.l<50?20:0))));
function dt(){if(S.dy==S.y)return alert("ဒီနှစ် ချစ်သူရှာပြီးပြီ");S.dy=S.y;if(R(100)>=dc()){sfx("bad");lg("💔 ဒီနှစ်တော့ ဖူးစာမဆုံသေးဘူး။ အသက်ကြီးလာရင် အခွင့်အလမ်း ပိုနည်းလာတတ်တယ်။");return view()}let ss=R(100)<(S.y>=2100?12:S.y>=2040?8:0),g=ss?S.g:(S.g?0:1),fo=S.ab?R(10)<7:R(10)<1,nat=fo?(S.ab?S.ab.d:NATS[R(NATS.length)]):"မြန်မာ";S.pt={n:pn(g,S.y-S.a+R(7)-3,0,0,nat=="မြန်မာ"),g,nat,st:"d",cls:newPartnerCls()};S.sr=50+R(25);sfx("good");lg(`💘 ${S.pt.n} ${nat!="မြန်မာ"?"("+nat+"နိုင်ငံသား) ":""}နဲ့ ချစ်သူဖြစ်သွားပြီ။`,"r");view()}
function pt(t){
  let P=S.pt;if(!P)return;
  if(t==0||t==2){if(S.T<=0)return noTurns();if(t==0){S.sr=cl(S.sr+8);return use({s:2},P.n+" နဲ့ အချိန်ပေး")}S.inl.rel=cl(S.inl.rel+8);return use({s:1},"ယောက္ခမအိမ်ထောင်စုနဲ့ အချိန်ပေး")}
  if(t==1){if(S.m<2000)return alert("စေ့စပ်စရိတ် ငွေမလောက်ဘူး");mv(-2000,"လက်စွပ်နဲ့ စေ့စပ်စရိတ်");if(R(100)<S.sr*.9+(S.m>8000?5:0)){P.st="e";S.sr=cl(S.sr+5);sfx("levelup");lg(`💍 ${P.n} က လက်ခံလိုက်ပြီ။ စေ့စပ်ပြီးပြီ`,"r")}else{S.sr=cl(S.sr-15);sfx("bad");lg(`💔 ${P.n} က ငြင်းလိုက်တယ်။`,"r");if(R(10)<3)S.pt=null}return view()}
  if(t==5){if(!S.g){if(S.m<1000)return alert("မင်္ဂလာပွဲစရိတ် ငွေမလောက်ဘူး");mv(-1000,"မင်္ဂလာပွဲစရိတ်")}P.st="m";S.mar=1;S.ma=S.a;S.inl={rel:S.a>=18&&S.a<=23?40:60};if(S.a>=18&&S.a<=23)(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel-10)));S.sr=cl(S.sr+8);sfx("levelup");lg(`🎊 ${P.n} (${FAM[partnerCls(P)]}အိမ်ထောင်စု) နဲ့ လက်ထပ်လိုက်ပြီ။ ${partnerCls(P)===2?"မျှဝေဝင်ငွေ ရရှိမယ်":partnerCls(P)===0?"စရိတ် ထောက်ပံ့ရမယ်":"ဝင်ငွေနဲ့ စရိတ် မျှတမယ်"}။`,"r");return view()}
  if(t==4){S.pt=null;lg("လမ်းခွဲလိုက်တယ်။");sfx("bad");ap({s:-4});return view()}
  if(t==3)divorce(0);
}
function divorce(a){
  mv(-Math.round(S.m*.3),"ကွာရှင်းမှု ဥစ္စာခွဲဝေ");
  S.kids.forEach(k=>k.rel=cl(k.rel-20));
  S.s=cl(S.s-30,METER_CAP);
  S.mar=0;S.pt=null;S.inl=null;
  sfx("bad");
  lg(a?"💔 အိမ်ထောင်ကွဲသွားလို့ စိတ်ခွန်အား -30% နဲ့ သားသမီးချစ်ခင်မှု -20% ထိခိုက်သွားတယ်။":"💔 ကွာရှင်းလိုက်တယ်။ စိတ်ခွန်အား -30% နဲ့ သားသမီးချစ်ခင်မှု -20% လျော့ကျသွားတယ်။","r");
  view();
}
function pa(i){if(S.T<=0)return noTurns();let p=S.par[i];p.rel=cl(p.rel+6);use({s:1},p.r+"နဲ့ အချိန်ပေး")}

const bgmHz=m=>440*Math.pow(2,(m-69)/12);
const BGM_MODES=[
  {id:0,name:"ဆိုင်းဝိုင်း / ပတ်ဝိုင်းဟန်",desc:"သံယူ (C E F G B) နဲ့ ပတ်ဝိုင်း ကြေးမောင်းဟန်",step:440,
   notes:[48,55,60,64,65,67,71,72,76,77,79,83],mel:[11,10,9,8,7,6,5,6,7,5,4,5,6,4,3,2],bass:[0,1,0,1]},
  {id:1,name:"စောင်းကောက် / ဟန်းလုံဟန်",desc:"ဟန်းလုံ စောင်းသံ (အီး၊ဘီ အနည်းငယ်လျော့) ငြိမ့်ညောင်းဟန်",step:540,
   notes:[48,55,60,62,63.5,65,67,70.5,72,74,75.5,79],mel:[11,10,9,8,7,6,5,6,7,8,6,5,4,3,4,2],bass:[0,1,0,1]},
  {id:2,name:"နှဲ / ငါးဘောက်ဟန်",desc:"ငါးဘောက် (F G A C D) နှဲသံနဲ့ ကျေးလက်တီးလုံး",step:480,
   notes:[41,48,53,55,57,60,62,65,67,69,72,74],mel:[11,10,9,8,7,6,5,4,5,6,7,8,6,5,4,3],bass:[0,1,0,1]},
  {id:3,name:"မင်္ဂလာ / တစံခေါင်းဟန်",desc:"တစံခေါင်း (C E F G A) ပွဲတော် ကြေးမောင်းဟန်",step:420,
   notes:[48,55,60,64,65,67,69,72,76,77,79,81],mel:[11,10,9,8,7,6,5,6,7,8,9,7,6,5,4,3],bass:[0,1,0,1]}
];

function sett(){
  return `<div class="c n"><b>💾 ဂိမ်းသိမ်းဆည်းမှု Slot များ (လက်ရှိ: Slot ${BN(SLOT)})</b><br><small>Slot ၃ ခုအထိ ခွဲသိမ်းနိုင်ပြီး JSON အဖြစ်လည်း သိမ်းဆည်းနိုင်ပါတယ်</small></div>`
    +[1,2,3].map(s=>`<button class="${SLOT==s?"pri":""}" onclick="SLOT=${s};sv(1);alert('Slot ${BN(s)} မှာ သိမ်းပြီးပါပြီ');view()">${SLOT==s?"✔ ":""}💾 Slot ${BN(s)} မှာ သိမ်းမယ်</button>`).join("")
    +`<button onclick="exportSave()">📤 Save ဖိုင် (JSON) ထုတ်ယူမယ်</button>`
    +`<div class="c n"><b>🎵 မြန်မာ့ရိုးရာ နောက်ခံတီးလုံး (၄ မျိုး)</b><br><small>ကိုယ်နှစ်သက်တဲ့ တီးလုံးဟန်ကို ရွေးချယ်နားဆင်နိုင်ပါတယ်</small></div>`
    +BGM_MODES.map(m=>`<button class="${BGM_STYLE==m.id?"pri":""}" onclick="setBgmMode(${m.id});view()">${BGM_STYLE==m.id?"✔ ":"🎶 "}${m.name} <small style="display:block;font-weight:400;opacity:.85">${m.desc}</small></button>`).join("")
    +`<button onclick="mus(!MO);view()">${MO?"🔊 နောက်ခံတီးလုံး ပိတ်မယ်":"🔈 နောက်ခံတီးလုံး ဖွင့်မယ်"}</button>`
    +`<div class="c">အသံအတိုးအကျယ် <input type="range" min="0" max="100" value="${Math.round(MV*100)}" oninput="vol(this.value)" style="width:75%"></div>`
    +`<button onclick="SO=!SO;view()">${SO?"🔔 Sound Effect ပိတ်မယ်":"🔕 Sound Effect ဖွင့်မယ်"}</button>`
    +`<button class="pri" onclick="inst()">📲 ဖုန်းထဲ ထည့်သွင်းမယ်</button>`
    +`<button onclick="S&&S.end?restartGeneration():start()">🆕 မျိုးဆက်သစ် / ဂိမ်းအသစ်</button>`
    +`<button class="pri report-dev" onclick="openDeveloperReport()">📮 Developer ကို အကြောင်းကြားမယ် (Bug / အကြံပြုချက်)</button>`+RULES;
}

function pk(i){
  let modal=document.getElementById("md");if(modal)modal.remove();
  let ev=S.ev,x=ev&&ev.o[i];if(!x)return;
  let s=ap(x[1],x[0]);lg("➜ "+x[0]+(s?` (${s})`:""));if(x[2])lg(x[2],"r");
  let bad=/ -/.test(s||""),good=/\+/.test(s||"")&&!bad;
  if(ev&&ev.fun){sfx("laugh");setTimeout(()=>sfx("clap"),160)}
  else if(good)sfx("clap");else if(bad)sfx("groan");else sfx("click");
  S.ev=null;checkMilestones();view();
}
function use(fx,l,noTurnCost,cat){
  if(!noTurnCost&&S.T<=0)return noTurns();
  let r=typeof fx=="function"?fx():fx;
  if(r===false)return;
  if(!noTurnCost)S.T--;
  if(r.f>0)S.gd=(S.gd||0)+1;
  let s=ap(r,l,cat);
  lg("• "+l+(s?` (${s})`:""));
  sfx(r.m&&Math.abs(r.m)>=500?"cash":/\+/.test(s||"")&&!/ -/.test(s||"")?"good":"click");
  checkMilestones();
  view();
}
let TV="",ED="";
const GATE={0:{3:2,4:3},2:{3:1},3:{2:2,3:3,4:3,5:4},29:{3:2,4:3},30:{2:1,3:2,4:3}};
const STD=125;
function pay(cid,l){
  let c=CAR[cid],n=c[1].split("|").length,f=Math.min(1.75,Math.max(.75,c[3]/1600));
  let mult=l<n-3?(1.05+l*0.18):[1.45,2.1,3.0][l-(n-3)];
  return Math.max(12,Math.round(STD*mult*f));
}
const ADV=[["ဘွဲ့လွန်လက်မှတ် (PGD)",1,500,1],["မဟာဘွဲ့",2,1500,2],["ပါရဂူဘွဲ့ (PhD)",4,1200,3],["ဘွဲ့လွန်သုတေသန (Postdoc)",2,500,4]];
const CERTS=[["စာရင်းကိုင်လက်မှတ်သင်တန်း",1,300,"acc"],["IT လက်မှတ်သင်တန်း",1,400,"it"],["သူနာပြုသင်တန်း",2,500,"nurse"],["သတင်းမီဒီယာသင်တန်း",1,300,"media"],["ဂရပ်ဖစ်ဒီဇိုင်းသင်တန်း",1,350,"design"],["ဟိုတယ်/ဧည့်ဝန်ဆောင်သင်တန်း",1,300,"hotel"],["ခရီးသွားလမ်းညွှန်လိုင်စင်သင်တန်း",1,300,"tour"],["ရေကြောင်းသင်တန်း",2,600,"sea"],["ချက်ပြုတ်ရေးသင်တန်း",1,250,"chef"]];
const HM=(...k)=>()=>S.deg&&k.includes(MJ[S.deg-1].j),CT=id=>()=>(S.ct||[]).includes(id),OR=(...f)=>()=>f.some(x=>x());
CAR[2][2]=HM("tch");
CAR[8][2]=OR(HM("biz","bba"),CT("acc"));
CAR[11][2]=OR(HM("sci","eng","cs"),CT("it"));
CAR[13][2]=CT("nurse");
CAR[15][2]=OR(HM("art"),CT("media"));
CAR[16][2]=OR(HM("art","arch"),CT("design"));
CAR[17][2]=HM("biz","bba");
CAR[19][2]=OR(MU,CT("hotel"));
CAR[20][2]=CT("tour");
CAR[24][2]=()=>HM("sci","eng")()&&S.lang>=2;
CAR[25][2]=OR(CT("sea"),HM("eng"));

const LF={
  h:[["အခန်းငယ်/အဆောင် ငှားနေမယ်",0.72],["တိုက်ခန်း ပုံမှန်ငှားနေမယ်",1.0],["အိမ်ကောင်း/ကွန်ဒို ငှားနေမယ်",1.75]],
  d:[["ချွေတာပြီး ရိုးရိုးစားမယ်",0.78],["ပုံမှန် အာဟာရပြည့် စားမယ်",1.0],["ကောင်းကောင်းမွန်မွန် စားမယ်",1.45]],
  c:[["ပေါ့ပေါ့ပါးပါး ဝတ်မယ်",0.75],["ပုံမှန် သပ်သပ်ရပ်ရပ် ဝတ်မယ်",1.0],["ခေတ်မီ လှလှပပ ဝတ်မယ်",1.6]]
};
function lifestyleAnnualCost(k, idx){
  let b=econBench(), mult=(S&&S.lfMult&&S.lfMult[k])||1;
  let base=k==="h"?(S&&S.house?b.h*[0.12,0.22,0.38][idx]:b.h*LF.h[idx][1]):k==="d"?b.d*LF.d[idx][1]:b.c*LF.c[idx][1];
  return +(base*mult).toFixed(3);
}

function applyLifestyleYearly(){
  S.lf=S.lf||{h:1,d:1,c:1};
  S.lfMult=S.lfMult||{h:1,d:1,c:1};
  let L=S.lf;
  let rates=[0.97, 1.0, 1.02];

  ["h","d","c"].forEach(k=>{
    let idx=L[k]||0;
    S.lfMult[k]=Math.max(0.75, Math.min(1.6, (S.lfMult[k]||1) * rates[idx]));
  });

  let f=(S.ab?1+.25*S.ab.mu:1) * ((S.uni&&S.a<26)?.45:1);
  let share=x=>+(x*f).toFixed(3);
  let hCost=share(lifestyleAnnualCost("h",L.h||0));
  let dCost=share(lifestyleAnnualCost("d",L.d||0));
  let cCost=share(lifestyleAnnualCost("c",L.c||0));
  mv(-hCost,S.house?"အိမ်ပိုင် ပြုပြင်ထိန်းသိမ်းစရိတ် (တစ်နှစ်စာ)":"အိမ်ငှားခ/နေအိမ်စရိတ် (တစ်နှစ်စာ)","နေအိမ်");
  mv(-dCost,"အစားအသောက်စရိတ် (တစ်နှစ်စာ)","အစားအသောက်");
  mv(-cCost,"အဝတ်အစားစရိတ် (တစ်နှစ်စာ)","အဝတ်အစား");
  if(S.a>=16){let tc=+(econBench().sal*(S.car?0.03:0.12)*f).toFixed(3);mv(-tc,S.car?"သွားလာရေးစရိတ် - ကားရှိလို့ လျော့သက်သာတယ် (တစ်နှစ်စာ)":"သွားလာရေးစရိတ် - ကားမရှိလို့ ကားခ/လမ်းစရိတ် (တစ်နှစ်စာ)","သွားလာရေး")}

  let hIdx=L.h||0;
  let hBondDelta=hIdx===0?-3:hIdx===1?1:4;
  let hMoodDelta=hIdx===0?-2:hIdx===1?1:3;
  S.s=cl(S.s+hMoodDelta,METER_CAP);
  (S.par||[]).forEach(p=>{if(p.al)p.rel=cl(p.rel+hBondDelta)});
  S.kids.forEach(k=>{k.rel=cl(k.rel+hBondDelta)});
  if(S.pt)S.sr=cl(S.sr+hBondDelta);

  let dIdx=L.d||0;
  let healthDelta=dIdx===0?-3:dIdx===1?1:3;
  S.h=cl(S.h+healthDelta,METER_CAP);

  let cIdx=L.c||0;
  let lookDelta=cIdx===0?-2:cIdx===1?1:3;
  let fameDelta=cIdx===0?-2:cIdx===1?0:2;
  S.l=cl(S.l+lookDelta,METER_CAP);
  if(S.fm!==null)S.fm=cl(S.fm+fameDelta);
}

function living(){
  applyLifestyleYearly();
  let b=econBench();
  if(S.mar&&S.pt){
    let pf=partnerFinance(S.pt);
    mv(pf.inc,"အိမ်ထောင်ဖက် ဝင်ငွေ (တစ်နှစ်စာ)","အခြားဝင်ငွေ");
    mv(-pf.exp,"အိမ်ထောင်ဖက် စားဝတ်နေရေးစရိတ် (တစ်နှစ်စာ)","အခြားစရိတ်");
  }
  S.kids.forEach(k=>{
    let age=S.y-k.by;
    if(age<22)mv(-+((age<6?b.d*0.35:b.d*0.5+b.c*0.4)).toFixed(3),"သားသမီး စားဝတ်နေရေးနှင့် ပညာစရိတ် (တစ်နှစ်စာ)","သားသမီးစရိတ်");
  });
  if(S.a>=25)(S.par||[]).forEach(p=>{if(p.al&&S.y-p.by>60)mv(-+(b.d*0.3).toFixed(3),"မိဘထောက်ပံ့စရိတ် (တစ်နှစ်စာ)","အခြားစရိတ်")});
}

function eduYear(){
  let funded=!!(S.ab&&S.ab.sc&&S.schol&&(S.scholLeft||0)>0);
  let stipend=()=>mv(Math.round((S.scholStipend||550)*EM()),"Scholarship နေထိုင်စရိတ်","ကျောင်းလခ");
  let finish=()=>{if(funded){S.schol=0;S.scholLeft=0;lg("🎓 Scholarship ကာလပြီးဆုံးပြီ။ နောက်ထပ်ဘွဲ့အတွက် ထပ်လျှောက်နိုင်ပါတယ်။","r")}};
  let m=S.ab?(funded?0:2):1,c;
  if(S.uni&&S.a>=16){
    let t=Math.round(520*EM()*m);
    if(funded){S.scholLeft--;stipend();if(S.scholLeft<=0)finish()}
    else if(S.famSup&&!S.ab&&S.a<26&&S.fw>=t){S.fw-=t;lg("👪 မိသားစုက ကျောင်းလခ ပေးလိုက်တယ်။")}
    else{if(S.famSup){S.famSup=0;lg("👪 မိသားစုမှာ ငွေမလောက်တော့လို့ ကျောင်းလခ ပံ့ပိုးမှု ရပ်သွားတယ်။ ကိုယ်တိုင်ပေးရမယ်။","r")}mv(-t,"တက္ကသိုလ်စရိတ်","ကျောင်းလခ")}
  }
  let e=S.ae;
  if(e){
    c=e.k=="a"?ADV[e.i]:CERTS[e.i];
    if(funded){S.scholLeft--;stipend()}
    else mv(-Math.round(c[2]*EM()*m),"သင်တန်းစရိတ် - "+c[0],"ကျောင်းလခ");
    e.n++;S.w=cl(S.w+1,METER_CAP);
    if(e.n>=c[1]){
      if(e.k=="a"){
        if(S.w<50&&R(100)<40){e.n--;sfx("bad");lg("စာမေးပွဲကျလို့ တစ်နှစ်ထပ်တက်ရတယ်။","r")}
        else{
          S.ad=Math.max(S.ad,c[3]);S.ae=0;syncDoctorTitle();
          sfx("levelup");lg(`🎓 ${c[0]} ရရှိပြီ။`);finish();
        }
      }else{
        S.ct.push(c[3]);S.ae=0;sfx("levelup");lg(`📜 ${c[0]} ပြီးသွားပြီ။`);finish();
      }
    }
  }
}

function aenr(k,i){
  if(S.a>=50)return alert("အသက် ၅၀ ကျော်ချိန်မှာ သင်တန်းအသစ် တက်ရန် မသင့်တော်တော့ပါ");
  if(S.ae)return alert("လက်ရှိသင်တန်းကို အရင်ပြီးအောင် တက်ပါ");
  if(S.uni)return alert("တက္ကသိုလ်ကို အရင်ပြီးအောင် တက်ပါ");
  let c=k=="a"?ADV[i]:CERTS[i];
  if(k=="a"){
    if(!S.deg)return alert("ရိုးရိုးဘွဲ့ ရပြီးမှ တက်လို့ရမယ်");
    if(S.job&&S.job.b)return alert("ကိုယ်ပိုင်လုပ်ငန်းကို အရင် ရောင်း/ပိတ်ပါ");
    if(S.job&&!S.job.pt)return uniQuitAsk(()=>aenr(k,i));
    if(S.ad<[0,0,2,3][i])return alert("အရင်အဆင့်ဘွဲ့ လိုတယ်");
    if(S.ad>=c[3])return alert("ဒီဘွဲ့ ရပြီးသား ဖြစ်နေပြီ");
  }else{
    if(S.ct.includes(c[3]))return alert("ဒီလက်မှတ် ရပြီးသား ဖြစ်နေပြီ");
    if(c[3]=="nurse"&&!S.mu)return alert("ဆယ်တန်းအောင်မှ တက်လို့ရမယ်");
  }
  let funded=!!(S.ab&&S.ab.sc&&S.schol&&(S.scholLeft||0)>0);
  if(!funded&&S.m<c[2]*EM()*(S.ab?2:1))return alert("သင်တန်းစရိတ် ငွေမလောက်ဘူး");
  S.ae={k,i,n:0};sfx("good");lg(`📚 ${c[0]} စတက်ပြီ။`,"r");view();
}

function cvCard(){
  let schol=S.scholName?`${S.scholName}${S.scholUni?" · "+S.scholUni:""}${S.schol?` (${BN(S.scholLeft||0)} နှစ်ကျန်)`:""}`: "မရှိ";
  return `<div class="c"><b>📄 ကိုယ်ရေးရာဇဝင် (CV)</b><br>ပညာ - ${S.deg?MJ[S.deg-1].n+" ဘွဲ့"+(S.ad?" · "+["","ဘွဲ့လွန်လက်မှတ်","မဟာဘွဲ့","ပါရဂူဘွဲ့","ပါရဂူလွန်သုတေသန"][S.ad]:""):S.mu?"အခြေခံပညာအောင်":"မအောင်သေး"}<br>Scholarship - ${schol}<br>သင်တန်းလက်မှတ် - ${(S.ct||[]).length?CERTS.filter(c=>S.ct.includes(c[3])).map(c=>c[0]).join("၊ "):"မရှိ"}<br>အလုပ်အတွေ့အကြုံ ${BN(S.ex)} နှစ် · နိုင်ငံခြားအတွေ့အကြုံ ${S.rt?"ရှိ":"မရှိ"}<br>တူရိယာ - ${INS.filter(x=>insLv(x[0])>0).map(x=>x[1]+" အဆင့် "+BN(insLv(x[0]))).join("၊ ")||"မရှိ"}<br>${smAvail()?`လူမှုကွန်ယက် ကြည့်ရှုသူ ${BN(smTotal())}<br>`:""}ဘာသာစကား - ${LG.filter(g=>S.lg[g[1]].lv).map(g=>S.lg[g[1]].best).join("၊ ")||"လက်မှတ်မရှိ"}${teachableLangs().length?" · 🗣️ ဘာသာစကားဆရာလုပ်နိုင်":""}</div>`;
}
function majorCheck(i){
  let m=MJ[i],fd=S.y>=2030?5:0,q=Math.max(40,(m.min||40)-fd),moveCost=+(econBench().sal*0.8).toFixed(3);
  if(m.s!=="*"&&m.s!==S.st)return {ok:false,reason:!S.st?"သိပ္ပံ/ဝိဇ္ဇာ တွဲမရွေးရသေးပါ။":`${m.s==="s"?"သိပ္ပံ":"ဝိဇ္ဇာ"}တွဲသာ လက်ခံပါသည် (သင်သည် ${S.st==="s"?"သိပ္ပံ":"ဝိဇ္ဇာ"}တွဲဖြစ်သည်)။`};
  if(m.c&&S.rg&&S.m<moveCost&&!fd&&!S.ab)return {ok:false,reason:`မြို့ကြီးတက္ကသိုလ် ပြောင်းတက်စရိတ် ${K(moveCost)} လိုအပ်ပါသည်။ လက်ကျန်ငွေ မလောက်သေးပါ။`};
  if((S.mk||0)/6<q)return {ok:false,reason:`အမှတ်မမီသဖြင့် လျှောက်ထား၍ မရပါ - လိုအပ် ${BN(Math.round(q*6))}/၆၀၀၊ ရရှိ ${BN(S.mk||0)}/၆၀၀ သာ ရှိပါသည်။`};
  return {ok:true,reason:""};
}
function bachUI(){
  if(S.a>=45)return `<div class="c">အသက် ၄၅ ကျော်နေပြီဖြစ်၍ တက္ကသိုလ်ဘွဲ့သစ် လျှောက်ထားရန် မသင့်တော်တော့ပါ။</div>`;
  if(S.deg)return `<div class="c">ရိုးရိုးဘွဲ့ ရပြီးသားဖြစ်ပါသည်။ မဟာဘွဲ့/ပါရဂူကို ဘွဲ့လွန်မီနူးတွင် ရွေးချယ်ပါ။</div>`;
  if(S.uni)return `<div class="c">တက္ကသိုလ် တက်ရောက်နေဆဲ ဖြစ်ပါသည်။</div>`;
  if(!S.mu)return `<div class="c">အခြေခံပညာအထက်တန်း စာမေးပွဲ အောင်မြင်ပြီးမှ လျှောက်ထားနိုင်ပါမည်။</div>`;
  return `<div class="c"><b>ဘာသာရပ် ရွေးချယ်ရန်</b> (စာမေးပွဲရမှတ် ${BN(S.mk||0)}/၆၀၀)<br><small>🏙️ မြို့ကြီးတက္ကသိုလ်များသည် နယ်မှလာသူများအတွက် စရိတ်ပိုများပါသည်။ အမှတ်နည်းပါက အသက်မွေးဝမ်းကျောင်း ဒီပလိုမာ (အနည်းဆုံး ၂၄၀/၆၀၀) ကို ရွေးချယ်နိုင်ပါသည်။</small></div>`+MJ.map((m,i)=>{
    let ck=majorCheck(i),need=Math.round(Math.max(40,(m.min||40)-(S.y>=2030?5:0))*6);
    return `<button onclick="ua(${i})" ${ck.ok?"":"disabled"}>${m.n} (အနည်းဆုံး ${BN(need)}/၆၀၀)${m.c?" 🏙️":""}${m.low?" · အနိမ့်ဆုံး":""}${ck.ok?"":`<small class="req">${ck.reason}</small>`}</button>`;
  }).join("");
}
function mastUI(){
  if(S.a>=50)return `<div class="c">အသက် ၅၀ ကျော်ချိန်မှာ ဘွဲ့လွန်ပညာ ဆက်တက်ရန် မဖြစ်နိုင်တော့ပါ။</div>`;
  if(!S.deg)return `<div class="c">ရိုးရိုးဘွဲ့ ရပြီးမှ ဘွဲ့လွန် တက်လို့ရမယ်။</div>`;
  let m=S.ab?2*(S.ab.sc&&S.schol?.35:1):1;
  return `<div class="c"><b>🏛️ ဘွဲ့လွန်ပညာ</b><br><small>ဘွဲ့မြင့်လေ ရာထူးတိုးဖို့ အားသာလေပဲ။ ကျောင်းတက်နေတုန်းတော့ အလုပ်မလုပ်ရဘူး။</small></div>`+ADV.map((c,i)=>`<button onclick="aenr('a',${i})">${S.ad>=c[3]?"✔ ":""}${c[0]} (${BN(c[1])} နှစ်၊ တစ်နှစ် ${K(c[2]*EM()*m)})</button>`).join("");
}
function certUI(){
  let m=S.ab?2*(S.ab.sc&&S.schol?.35:1):1;
  return `<div class="c"><b>📜 လက်မှတ်သင်တန်းများ</b><br><small>အလုပ်တချို့ လျှောက်ဖို့ ဒီလက်မှတ်တွေ လိုတယ်။ အလုပ်လုပ်ရင်း တက်လို့ရတယ်။</small></div>`+CERTS.map((c,i)=>`<button onclick="aenr('c',${i})">${S.ct.includes(c[3])?"✔ ":""}${c[0]} (${BN(c[1])} နှစ်၊ တစ်နှစ် ${K(c[2]*EM()*m)})</button>`).join("");
}

function getReapplyJobLabel(j, i){
  if(!S.lastJob||S.lastJob.jIdx!==i)return j[0];
  let downLvl=Math.max(0,(S.lastJob.lvl||0)-1);
  if(i>=3){
    let cid=i-3;
    return `${CAR[cid][0]} (${CAR[cid][1].split("|")[downLvl]} · ယခင်ရာထူးထက် တစ်ဆင့်နိမ့်)`;
  }
  return j[0];
}

function isSeniorArtJob(jIdx){
  if(jIdx<3)return false;
  let cid=jIdx-3;
  return isArtCareerName(CAR[cid][0]);
}

const DEG_CAREER={doc:[0],eng:[1,2],cs:[11,15,16],arch:[1,16],sci:[4,11,24,25],law:[29],bba:[8,17,18,21,22],ir:[7,30],tch:[2,3],biz:[8,17,18,21,22],art:[9,10,15,16,26]};
function careerScore(i){
  if(i<3)return 0;
  let cid=i-3,c=CAR[cid],score=0,m=S.deg?MJ[S.deg-1]:null;
  if(m&&DEG_CAREER[m.j]&&DEG_CAREER[m.j].includes(cid))score+=12;
  else if(m&&c[2]())score+=4;
  if((S.ct||[]).length&&c[2]())score+=2;
  if(S.lastJob&&S.lastJob.jIdx===i)score-=3;
  return score;
}
function jobDetail(i){
  let j=J[i],cid=i-3,c=cid>=0?CAR[cid]:null,title=getReapplyJobLabel(j,i);
  let payNow=cid>=0?pay(cid,0):j[2],levels=c?c[1].split("|"):[];
  let match=careerScore(i)>=12?"⭐ သင့်ဘွဲ့နဲ့ တိုက်ရိုက် ကိုက်ညီ":(S.deg&&c&&c[2]()?"သင့်ပညာနဲ့ လျှောက်လို့ရ":"အတွေ့အကြုံနဲ့ စတင်နိုင်");
  let body=`<b>${title}</b><br><small>${match}</small>`
    +`<br><br>• စတင်လစာ - <b>${K(payNow*EM())}</b>/နှစ်`
    +`<br>• အနိမ့်ဆုံးအသက် - ${j[3]||18} နှစ်`
    +(levels.length?`<br>• ရာထူးလမ်းကြောင်း - ${levels.join(" › ")}`:"")
    +`<br><br><button class="pri" onclick="quickDo(()=>ja(${i},0))">ဒီအလုပ် လျှောက်မယ်</button>`
    +(i>2&&S.a>=18?`<button onclick="quickDo(()=>ja(${i},1))">လာဘ်ပေးပြီး လျှောက်မယ်</button>`:"");
  showInfoPopup("💼 အလုပ်အသေးစိတ်",body);
}
function jobUI(){
  let a=S.a;
  if(S.jobBan&&!S.therapy)return `<div class="c r">🚫 စိတ်ရောဂါကု/မိမိကိုယ်ကို ထိခိုက်စေမှုအပြီး အလုပ်အသစ် လျှောက်ခွင့် မရတော့ပါ။<br><small>ပြန်လုပ်ချင်ရင် အောက်က 💬 အပတ်စဉ် therapy ကို စတင်ပါ။</small></div>`+`<button onclick="joinTherapy()" ${S.T<=0?"disabled":""}>💬 အပတ်စဉ် therapy စတင်မယ် (နှစ်စဉ် -၂ လှုပ်ရှားမှု)</button>`;
  if(a<16)return `<div class="c">အသက် ၁၆ နှစ်ကျော်မှ အချိန်ပိုင်း/အလုပ်သင်၊ ၁၈ နှစ်ကျော်မှ အမြဲတမ်းအလုပ် လုပ်လို့ရမယ်။</div>`;
  if(S.job)return `<div class="c">လက်ရှိအလုပ် - ${S.job.n}<br><small>အလုပ်ပြောင်းချင်ရင် အရင်ထွက်ပြီးမှ လျှောက်ပါ။</small></div>`;
  let isRetired=a>=60;
  let ok=J.map((j,i)=>[j,i]).filter(([j,i])=>{
    if(!j[1]()||a<(j[3]||18))return false;
    if(isRetired&&!isSeniorArtJob(i))return false;
    if(S.jobBan&&!isLowRankJob(i))return false;
    return true;
  });
  ok.sort((x,y)=>careerScore(y[1])-careerScore(x[1])||y[0][2]-x[0][2]);
  let suggested=ok.filter(([j,i])=>careerScore(i)>=12).length;
  let note=S.jobBan&&S.therapy?`<div class="c y"><b>💬 Therapy လုပ်ဆောင်နေတယ်</b><small>နှစ်စဉ် လှုပ်ရှားမှု ၂ ခု အလိုအလျောက် ကုန်ပါတယ်။ နိမ့်ပါးအလုပ်တွေပဲ လျှောက်ခွင့်ရပါတယ်။</small></div>`:"";
  if(S.deg&&suggested)note+=`<div class="c"><b>⭐ သင့်ဘွဲ့ (${MJ[S.deg-1].n})နဲ့ ကိုက်တဲ့ အလုပ် ${BN(suggested)} ခုကို အရင်ဆုံး ပြထားပါတယ်။</b><small>အလုပ်တစ်ခုကို နှိပ်ရင် လစာ၊ ရာထူးလမ်းကြောင်းနဲ့ လျှောက်ရန် ခလုတ်တွေ ပါတဲ့ အသေးစိတ် ပွင့်ပါမယ်။</small></div>`;
  return note+ok.map(([j,i])=>{
    let sc=careerScore(i),lbl=getReapplyJobLabel(j,i);
    return `<button onclick="jobDetail(${i})">${sc>=12?"⭐ ":""}${lbl}${sc>=12?" · ဘွဲ့နဲ့ကိုက်":""}</button>`;
  }).join("");
}
function foreignUI(){
  let a=S.a,x="";if(a<18)return `<div class="c">အသက် ၁၈ နှစ်ပြည့်မှ ပတ်စပို့ လျှောက်လို့ရမယ်။</div>`;
  x+=`<div class="c"><b>🛂 ပတ်စပို့</b><br>`+(S.pp?(ppv()?`သက်တမ်း ${BN(S.pe)} ခုနှစ်အထိ`:"သက်တမ်းကုန်သွားပြီ"):S.pa?"လျှောက်ထားပြီး စောင့်နေတုန်း":"မရှိသေးဘူး")+`</div>`;
  if(!S.pp&&!S.pa)x+=`<button onclick="pp0()">ပတ်စပို့ လျှောက်မယ် (၁သိန်း ၅သောင်း)</button>`;
  if(!S.pp&&S.pa)x+=`<button onclick="pp1()">လာဘ်ပေးပြီး အမြန်ထုတ်မယ်</button>`;
  if(S.pp&&!ppv())x+=`<button onclick="pp2()">ပတ်စပို့ သက်တမ်းတိုးမယ် (၆သောင်း)</button>`;
  if(S.ab)return x+abPanel();
  if(ppv()){
    x+=`<div class="c"><b>✈️ နိုင်ငံခြားသွားမယ်</b></div>`;
    DS.forEach((d,i)=>{
      x+=`<button onclick="trip(${i})">အပျော်ခရီး - ${d[0]} (${K(d[1]*.6)} · ဗီဇာ ~${BN(vz(i,'t'))}%)</button>`;
      if(ok2(d)&&a<60){
        x+=`<button onclick="go(${i},'w')">အလုပ်သွားမယ် - ${d[0]} (${K(d[1])} · ဗီဇာ ~${BN(vz(i,'w'))}%)</button>`;
        if(i&&a<=35)x+=`<button onclick="go(${i},'s')">ပညာတော်သင် သွားမယ် - ${d[0]} (ဗီဇာ ~${BN(vz(i,'s'))}%)</button>`;
      }else if(!ok2(d)&&a<60)x+=`<small>${d[0]} - ဘာသာစကားလက်မှတ် လိုတယ်</small>`;
    });
  }
  return x;
}
const ppv=()=>S.pp&&S.y<S.pe;
function pp2(){if(S.m<60)return alert("ငွေမလောက်ဘူး");mv(-60,"ပတ်စပို့ သက်တမ်းတိုးခ");S.pe=S.y+5;sfx("good");lg("🛂 ပတ်စပို့ သက်တမ်း ၅ နှစ် တိုးပြီးသွားပြီ။");view()}

function askUsed(k){
  let j=S.job;if(!j)return false;
  j.asks=j.asks||{};
  if(j.asks[k]===S.y){alert("ဒီနှစ်မှာ တောင်းပြီးသား ဖြစ်ပါတယ်။ နောက်နှစ်မှ ထပ်တောင်းပါ။");return true}
  j.asks[k]=S.y;return false;
}
function studentStudyGroup(){
  if(S.a<6)return alert("ကျောင်းသားအုပ်စု လုပ်ဆောင်ချက်က အသက် ၆ နှစ်ကနေ ရပါတယ်။");
  use(()=>({w:3,s:1,f:1}),"🎓 စာလေ့လာအုပ်စုနဲ့ ပြင်ဆင်မယ်");
}
function studentTutor(){
  if(S.a<16)return alert("အသက် ၁၆ နှစ်ပြည့်မှ သင်ပေးလို့ရပါတယ်။");
  use(()=>({m:Math.round(220*EM()),w:1,s:2,f:1}),"🎓 အတန်းငယ်များကို စာသင်ပေးမယ်");
}
function studentClub(){
  use(()=>({s:3,l:1,f:2}),"🎓 ကျောင်းကလပ်/လူမှုရေး လှုပ်ရှားမှု လုပ်မယ်");
}
function requestRaise(){
  let j=S.job;if(!j||j.b)return alert("အလုပ်သမားအနေနဲ့ပဲ လစာတိုး တောင်းလို့ရပါတယ်။");
  if(S.T<=0)return noTurns();if(askUsed("raise"))return;
  use(()=>{
    let rel=S.co.length?S.co.reduce((a,x)=>a+x.rel,0)/S.co.length:50;
    let chance=Math.max(5,Math.min(80,18+j.p*6+S.w*.25+(rel-50)*.3));
    if(R(100)<chance){
      let inc=Math.max(60,Math.round(j.s*(.08+R(7)/100)));
      j.s+=inc;j.p=0;sfx("cash");
      lg(`💰 လစာတိုးရပြီ - တစ်နှစ်လျှင် ${K(inc*12*EM())} ပိုရမယ်။`,"r");
      return {s:3,f:1};
    }
    sfx("bad");lg("📉 လစာတိုး ငြင်းခံရတယ်။ နောက်နှစ် ပိုကြိုးစားဖို့ လိုပါတယ်။","r");
    return {s:-4,h:-1};
  },"💼 လစာတိုး တောင်းမယ်");
}
function requestAllowance(){
  let j=S.job;if(!j||j.b)return alert("အလုပ်သမားအနေနဲ့ပဲ ထောက်ပံ့ကြေး တောင်းလို့ရပါတယ်။");
  if(S.T<=0)return noTurns();if(askUsed("allowance"))return;
  use(()=>{
    let chance=Math.max(5,Math.min(75,24+j.p*4+S.w*.2+(S.fm||0)*.1+(S.deg?8:0)));
    if(R(100)<chance){
      let amt=Math.round(j.s*EM()*(1+R(3)));
      sfx("cash");lg(`🧾 ခရီးစရိတ်/ထောက်ပံ့ကြေး ${K(amt)} ရလိုက်တယ်။`,"r");
      return {m:amt,s:3,f:1};
    }
    sfx("bad");lg("🧾 ထောက်ပံ့ကြေး တောင်းတာ ငြင်းခံရတယ်။","r");
    return {s:-3};
  },"💼 ခရီးစရိတ်/ထောက်ပံ့ကြေး တောင်းမယ်");
}
function requestPromotion(){
  let j=S.job;if(!j||j.b)return alert("ရာထူးတိုးကို အလုပ်သမားအနေနဲ့ပဲ တောင်းလို့ရပါတယ်။");
  if(j.cid===undefined||j.cid<0)return alert("ရာထူးအဆင့်စနစ်ရှိတဲ့ ဌာနမှာပဲ တောင်းလို့ရပါတယ်။");
  let mx=CAR[j.cid][1].split("|").length-1;
  if((j.lvl||0)>=mx)return alert("အဆင့်အမြင့်ဆုံး ရောက်ပြီးသားပါ။");
  if((j.y||0)<1)return alert("အနည်းဆုံး တစ်နှစ် အလုပ်လုပ်ပြီးမှ တောင်းပါ။");
  if(S.T<=0)return noTurns();if(askUsed("promotion"))return;
  use(()=>{
    let rel=S.co.length?S.co.reduce((a,x)=>a+x.rel,0)/S.co.length:50;
    let chance=Math.max(3,Math.min(75,4+j.p*14+S.w*.1+S.ad*2+(rel>=60?10:0)+(S.deg?8:0)));
    if(R(100)<chance){
      j.lvl=(j.lvl||0)+1;j.y=0;j.p=0;
      j.s=Math.round(pay(j.cid,j.lvl)*(j.abroad&&S.ab?S.ab.mu*.85:1));
      j.n=(j.abroad&&S.ab?S.ab.d+" - ":"")+jn(j.cid,j.lvl);
      if(CAR[j.cid][6]&&S.fm===null)S.fm=20;
      syncDoctorTitle();sfx("levelup");
      lg(`📈 ရာထူးတိုးရပြီ → ${j.n}`,"r");
      return {s:5,f:2,w:1};
    }
    j.p=Math.max(0,(j.p||0)-1);
    sfx("bad");lg("📉 ရာထူးတိုး မရသေးဘူး။ လုပ်ငန်းခေါ်ဆိုမှု တစ်ခု လျော့သွားတယ်။","r");
    return {s:-5,h:-1};
  },"📈 ရာထူးတိုး တောင်းမယ်");
}
function corruptDeal(){
  let j=S.job;if(!j||j.b)return alert("အလုပ်သမားအနေနဲ့ပဲ လာဘ်ယူအခွင့်အရေး ရပါတယ်။");
  if(S.T<=0)return noTurns();if(askUsed("corrupt"))return;
  use(()=>{
    let ok=R(100)<Math.min(70,30+S.w*.2+j.p*3);
    S.c=(S.c||0)+1;S.badHistory=(S.badHistory||0)+1;
    if(ok){
      let gain=Math.round(j.s*EM()*(1.2+R(8)/10));
      sfx("cash");lg(`🕳️ လာဘ်ယူလိုက်မယ် ${K(gain)}။ မှတ်တမ်းမှာ ကျန်နေမယ်။`,"r");
      return {m:gain,f:-8,s:-2};
    }
    sfx("bad");lg("🚓 လာဘ်ယူတာ မိသွားတယ်။ ငွေပြန်ဆပ်ရပြီး ဂုဏ်သိက္ခာ ကျသွားတယ်။","r");
    return {m:-Math.round(j.s*EM()),s:-6,f:-10};
  },"🕳️ လာဘ်ယူမယ် (အဂတိ)");
}
function situationActionUI(){
  let btn=[],role=[];
  if(S.job&&!S.job.b){
    role.push("💼 အလုပ်သမား");
    btn.push(["💰 လစာတိုး တောင်းမယ်","requestRaise()"]);
    btn.push(["🧾 ထောက်ပံ့ကြေး တောင်းမယ်","requestAllowance()"]);
    btn.push(["📈 ရာထူးတိုး တောင်းမယ်","requestPromotion()"]);
    btn.push(["🕳️ လာဘ်ယူမယ်","corruptDeal()"]);
  }
  if(S.job&&S.job.b)role.push("🏪 လုပ်ငန်းရှင်");
  if(!btn.length)return "";
  return `<div class="c situation-card"><b>📌 ${role.join(" · ")} — လက်ရှိ အခြေအနေ</b><small>ဒီအခြေအနေမှာ လုပ်လို့ရတာတွေကို ဒီနေရာကနေပဲ ရွေးပါ။</small></div>`
    +btn.map(x=>`<button ${S.T<=0?"disabled":""} onclick="${x[1]}">${x[0]}</button>`).join("");
}
const COMPASS_ACTS=[
  {label:"🚶 လမ်းလျှောက်မယ်",why:"ကျန်းမာရေး မီတာက အနည်းငယ် နိမ့်နေတယ်။ လမ်းလျှောက်ရင် စိတ်လည်း ပြေသွားတယ်။",fn:"compassWalk",ok:()=>S.a>=3},
  {label:"🧘 တရားထိုင်မယ်",why:"စိတ်ခွန်အား ပြန်ဖြည့်ဖို့ အကောင်းဆုံးအချိန်ပါ။ တရားထိုင် ၅ ကြိမ်ဆို စိတ်ကျရောဂါလည်း ပျောက်နိုင်တယ်။",fn:"compassMeditate",ok:()=>S.a>=8},
  {label:"📖 စာဖတ်မယ်",why:"ဉာဏ်ပညာက အနာဂတ်ကို ပွင့်စေတယ်။ ဒီနှစ် စာနည်းနည်း ဖတ်ကြည့်ပါ။",fn:"compassRead",ok:()=>S.a>=6},
  {label:"🧼 သန့်ရှင်းရေးလုပ်မယ်",why:"ရုပ်ရည်နဲ့ ဂုဏ်သတင်းကို ဂရုစိုက်ဖို့ လိုအချိန်ပါ။",fn:"compassGroom",ok:()=>S.a>=6},
  {label:"📚 စာကြိုးစားမယ်",why:"ကျောင်းသားဖြစ်နေတုန်းဆိုတော့ ဒီနှစ် စာလေ့လာချိန် ရင်းနှီးကြည့်ပါ။",fn:"compassStudy",ok:()=>isStudent()},
  {label:"💼 အလုပ်မှာ ကြိုးစားမယ်",why:"လက်ရှိအလုပ်မှာ ဂုဏ်သတင်းတက်ဖို့ တစ်နှစ်ရဲ့ အချိန်လေး ရင်းနှီးကြည့်ပါ။",fn:"compassWork",ok:()=>!!(S.job&&!S.job.b)},
  {label:"🏪 လုပ်ငန်း စီမံခန့်ခွဲမယ်",why:"ကုန်ပစ္စည်း၊ အရည်အသွေးနဲ့ ကြော်ငြာကို ညီမျှအောင် ပြန်စစ်ကြည့်ပါ။",fn:"compassBiz",ok:()=>!!(S.job&&S.job.b)},
  {label:"💼 အလုပ်ရှာမယ်",why:"အလုပ်မရှိသေးရင် ခေတ်နဲ့ ကိုက်တဲ့ ဌာနကို လျှောက်ကြည့်ဖို့ အချိန်ရောက်ပြီ။",fn:"compassJob",ok:()=>S.a>=16&&!S.job&&(!S.jobBan||S.therapy)},
  {label:"🧸 ကစားမယ်",why:"ကလေးဘဝမှာ ကစားရင်း စိတ်လည်း ပျော်ရွှင်ပြီး ကျန်းမာရေးလည်း ကောင်းသွားတယ်။",fn:"compassPlay",ok:()=>S.a<8}
];
let COMPASS_PICK=0;
function isStudent(){return !!(S.uni||S.ae||(S.a>=6&&!S.mu&&!S.dr))}
const canAttendTuition=()=>isStudent()&&S.f>=1;
function quickStudy(k){
  if(k==="teach"){
    if(S.a<16){alert("အသက် ၁၆ ပြည့်မှ အတန်းငယ်များကို စာသင်ပေးလို့ရပါတယ်။");return false}
    return studentTutor();
  }
  if(!isStudent()){alert("ကျောင်းသားမဟုတ်ရင် ဒီလုပ်ဆောင်ချက်တွေ မရှိပါ။ ပညာရေးမှာ ကျောင်းပြန်တက်လို့ရပါတယ်။");return false}
  if(k==="study")return S.uni?un(0):studentStudyGroup();
  if(k==="tuition"){
    if(S.uni)return un(1);
    if(S.f<1){alert("မိဘတွေ ဆင်းရဲနေလို့ ကျူရှင် မတက်နိုင်ပါ။ အလတ်စား သို့မဟုတ် ချမ်းသာသော အိမ်ထောင်စုကလေးမှ တက်ခွင့်ရပါတယ်။");return false}
    return sch("ကျူရှင်တက်မယ် (-၂သိန်း)");
  }
  if(k==="club")return S.uni?un(2):studentClub();
}
function compassWalk(){use({h:2,s:1},"🚶 လမ်းလျှောက်မယ် (လမ်းပြ)")}
function compassMeditate(){use(meditateFx({s:4}),"🧘 တရားထိုင်မယ် (လမ်းပြ)")}
function compassRead(){use({w:2},"📖 စာဖတ်မယ် (လမ်းပြ)")}
function compassGroom(){use({l:3,m:-60},"🧼 သန့်ရှင်းရေး လုပ်မယ် (လမ်းပြ)")}
function compassStudy(){quickStudy("study")}
function compassWork(){jw(0)}
function compassBiz(){setSit("biz")}
function compassJob(){setSit("job")}
function compassPlay(){use({s:2,h:1},"🧸 ကစားမယ် (လမ်းပြ)")}
function compassPick(){
  let avail=COMPASS_ACTS.map((a,i)=>[a,i]).filter(([a])=>!a.ok||a.ok());
  if(!avail.length)return 0;
  let score=([a,i])=>
    (i===0&&S.h<55?7:0)+(i===1&&S.s<55?7:0)+(i===2&&S.w<55?7:0)+(i===3&&S.l<55?7:0)
    +(i===4&&isStudent()?5:0)+(i===5?6:0)+(i===6?6:0)+(i===7?7:0)+(i===8?5:0);
  avail.sort((a,b)=>score(b)-score(a));
  return avail[0][1];
}
function compassUI(){
  return `<div class="c compass-card"><b>🧭 ဘဝ လမ်းပြ</b><small>ဘာလုပ်ရမှန်းမသိရင် နှိပ်ပါ။ အခြေအနေနဲ့ မီတာကို ကြည့်ပြီး တစ်ခုတည်း အကြံပြုပါမယ်။</small><button class="pri" onclick="lifeCompass()" ${S.T<=0?"disabled":""}>✨ အကြံပြုချက် ရယူမယ်</button></div>`;
}
function lifeCompass(){
  if(S.T<=0)return noTurns();
  COMPASS_PICK=compassPick();let a=COMPASS_ACTS[COMPASS_PICK];
  sfx("good");reactFace("happy","🧭");
  showInfoPopup("🧭 ဘဝ လမ်းပြ",`<b>${a.label}</b><br><br><small>${a.why}</small><br><button class="pri" onclick="quickDo(()=>doCompass(${COMPASS_PICK}))">ဒီလုပ်ဆောင်ချက် လုပ်မယ်</button>`);
}
function doCompass(i){let a=COMPASS_ACTS[i];if(a&&typeof window[a.fn]==="function")window[a.fn]()}

function situationHeroUI(){
  let a=S.a,h='<div class="c situation-hero"><b>📌 လက်ရှိ အခြေအနေ</b><br>';
  if(a>=6&&!S.mu&&!S.dr)h+=`ကျောင်းသား - ${S.mf?"စာမေးပွဲ ပြန်ဖြေဖို့ ပြင်နေတယ်":"အတန်း "+BN(Math.min(a-5,S.sys))}${S.st?" · "+(S.st=="s"?"သိပ္ပံတွဲ":"ဝိဇ္ဇာတွဲ"):""}`;
  else if(S.uni)h+=`တက္ကသိုလ်ကျောင်းသား - ${MJ[S.mj-1].n} (${BN(S.uy)}/${BN(MJ[S.mj-1].d)} နှစ်)${S.schol?` · 🎓 Scholarship (${BN(S.scholLeft||0)} နှစ်ကျန်)`:""}`;
  else h+=S.deg?"ဘွဲ့ရ - "+MJ[S.deg-1].n:S.dr?"ကျောင်းထွက်":S.mu?"ဆယ်တန်း/ဆယ့်နှစ်တန်းအောင်":"ကလေးဘဝ";
  if(S.ae){let cc=S.ae.k=="a"?ADV[S.ae.i]:CERTS[S.ae.i];h+=`<br>📚 ${cc[0]} (${BN(S.ae.n)}/${BN(cc[1])} နှစ်)`}
  h+=`<br>💼 ${S.job?S.job.n+(S.job.b?"":" ("+K(S.job.s*EM())+"/နှစ်)"):"အလုပ်မရှိ"}${S.ab?"<br>🌏 "+S.ab.d+"မှာ ရောက်နေတယ်":""}</div>`;
  return h;
}
function dailyActionsUI(){
  let a=S.a,h="";
  if(S.uni){
    h+=famSupBtn();
    h+=`<button onclick="un(0)" ${S.T<=0?"disabled":""}>📖 စာလေ့လာမယ်</button>`
      +`<button onclick="un(1)" ${S.T<=0?"disabled":""}>🧑‍🏫 အလုပ်သင်လုပ်မယ် (+၃သိန်း)</button>`
      +`<button onclick="un(2)" ${S.T<=0?"disabled":""}>🎊 ကလပ်/လူမှုရေး လုပ်မယ်</button>`
      +`<button class="danger" onclick="un(3)" ${S.T<=0?"disabled":""}>🕳️ စာမေးပွဲမှာ လာဘ်ပေးမယ်</button>`;
  }else if(isStudent()){
    h+=`<button onclick="quickStudy('study')" ${S.T<=0?"disabled":""}>📖 စာကြိုးစားမယ်</button>`;
    h+=S.f>=1
      ?`<button onclick="quickStudy('tuition')" ${S.T<=0?"disabled":""}>🧑‍🏫 ကျူရှင် တက်မယ် (-၂သိန်း)</button>`
      :`<button disabled>🧑‍🏫 ကျူရှင် တက်မယ်<small class="req">မိဘဆင်းရဲ · ခွင့်မရ</small></button>`;
    if(S.a>=16)h+=`<button onclick="quickStudy('teach')" ${S.T<=0?"disabled":""}>🧑‍🏫 အတန်းငယ်များကို စာသင်ပေးမယ်</button>`;
    h+=`<button onclick="quickStudy('club')" ${S.T<=0?"disabled":""}>🎊 ကျောင်းပြင်ပ လှုပ်ရှားမယ်</button>`
      +`<button class="danger" onclick="sch('ကျောင်းထွက်မယ်')" ${S.T<=0?"disabled":""}>🚪 ကျောင်းထွက်မယ်</button>`;
  }else if(a<6){
    h+=`<div class="c"><small>ကလေးဘဝမှာ ကစား၊ အနားယူ၊ စားသောက်ရင်း ကြီးထွားနေပါတယ်။ စာသင်ချိန် ၆ နှစ်ကနေ စပါတယ်။</small></div>`
      +`<button onclick="use({s:2,h:1},'🧸 ကစားမယ်')" ${S.T<=0?"disabled":""}>🧸 ကစားမယ်</button>`;
  }
  if(S.mf)h+=`<button onclick="sch('စာမေးပွဲ ပြန်ဖြေမယ် (နောက်နှစ်)')">📝 စာမေးပွဲ ပြန်ဖြေမယ်</button>`;
  if(S.dr&&!S.mu&&a<=30)h+=`<button onclick="reschool()">📚 ကျောင်းပြန်တက်မယ်</button>`;
  if(S.jobBan&&!S.mhosp)h+=`<button onclick="joinTherapy()" ${S.T<=0?"disabled":""}>💬 ${S.therapy?"Therapy လုပ်နေတုန်း":"အပတ်စဉ် therapy စတင်မယ် (နှစ်စဉ် -၂ လှုပ်ရှားမှု)"}</button>`;
  if(S.job&&!S.job.b){
    h+=`<button onclick="jw(0)" ${S.T<=0?"disabled":""}>💼 အလုပ်ကြိုးစားမယ်</button>`
      +`<button onclick="jw(1)">🚪 အလုပ်ထွက်မယ်</button>`;
  }else if(a>=18&&!S.jobBan&&!S.job){
    h+=`<div class="c"><small>အလုပ်လျှောက်ရန် အပေါ်က 💼 အလုပ် ကို ရွေးပါ။</small></div>`;
  }
  h+=situationActionUI()+goalCardUI()+fold("sitmore","🧭 ဘဝလမ်းပြ / ပိုမိုကြည့်ရန်",compassUI(),false);
  return h;
}
function eduSubUI(){
  let bk=`<button onclick="ED='';view(1)">‹ ပညာရေး ရွေးချယ်မယ်</button>`;
  if(ED==="b")return bk+bachUI();
  if(ED==="m")return bk+mastUI();
  if(ED==="c")return bk+certUI();
  return ""
    +`<button class="pri" onclick="ED='b';view(1)">🎓 ရိုးရိုးဘွဲ့ (တက္ကသိုလ်) ›</button>`
    +`<button class="pri" onclick="ED='m';view(1)">🏛️ မဟာဘွဲ့ / ပါရဂူ ›</button>`
    +`<button class="pri" onclick="ED='c';view(1)">📜 လက်မှတ်သင်တန်းများ ›</button>`;
}
function situationOverviewUI(){return situationHeroUI()+goalCardUI()+dailyActionsUI()}
function t3(){return situationOverviewUI()}

function sch(l){if(l.startsWith("စာမေးပွဲ ပြန်ဖြေမယ်")){S.rr=1;lg("နောက်နှစ် စာမေးပွဲ ပြန်ဖြေဖို့ စာရင်းသွင်းလိုက်ပြီ။");return view()}if(l.startsWith("ကျောင်းထွက်မယ်")){S.dr=1;sfx("bad");lg("ကျောင်းထွက်လိုက်ပြီ။ ပညာမရှိရင် ခရီးဝေးဖို့ ခက်တတ်တယ်။","r");return view()}let m={"စာကြိုးစားမယ်":{w:2,sc:2},"ကျူရှင်တက်မယ် (-၂သိန်း)":{w:3,sc:3,m:-200},"ကျောင်းပြင်ပ လှုပ်ရှားမယ်":{s:2,l:1}}[l];if(S.T>0&&m.sc)S.ef=(S.ef||0)+m.sc;use(m,l)}
function un(i){let f=[{w:3,sc:1},{m:300,s:1},{s:2,f:1},{c:1,m:-300}][i];if(i==3){sfx("bad");lg("လာဘ်ပေးလိုက်လို့ ဂုဏ်သိက္ခာ ကျသွားတယ်။","r")}use(f,["စာလေ့လာ","အလုပ်သင်","လူမှုရေး","လာဘ်ပေး"][i])}
function ua(i){
  if(S.job&&S.job.b){sfx("bad");return alert("ကိုယ်ပိုင်လုပ်ငန်းကို အရင် ရောင်း/ပိတ်ပြီးမှ တက္ကသိုလ် တက်လို့ရမယ်။")}
  if(S.job&&!S.job.pt)return uniQuitAsk(()=>ua(i));
  let ck=majorCheck(i);
  if(!ck.ok){sfx("bad");return alert(ck.reason)}
  let m=MJ[i],fee=+(econBench().sal*(m.c&&S.rg?0.2:0.08)).toFixed(3);
  S.uni=1;S.mj=i+1;S.uy=0;
  if(fee>0)mv(-fee,"ပညာရေးစရိတ်","ပညာရေးစရိတ်",true);
  sfx("levelup");lg(`🎓 ${m.n} (${eraOrg("uni")}) ဝင်ခွင့်ရရှိလိုက်ပြီ။ 💡 မိသားစုကို ကျောင်းလခ ပံ့ပိုးပေးဖို့ တောင်းလို့ရတယ်။`);view();
}

function ja(i,b){
  if(S.jobBan&&!S.therapy)return alert("စိတ်ရောဂါကုမှုအပြီး အလုပ်လျှောက်ခွင့် မရတော့ပါ။ အပတ်စဉ် therapy စတင်ပါ။");
  if(S.jobBan&&S.therapy&&!isLowRankJob(i))return alert("Therapy ကာလမှာ နိမ့်ပါးအလုပ်တွေပဲ လျှောက်လို့ရပါတယ်။");
  let j=J[i],p=ch(i,b)-(S.ab?20:0);if(b){S.c++;mv(-500,"လာဘ်ပေးငွေ","အခြားစရိတ်")}
  if(R(100)<p){
    let cid=i>=3?i-3:-1;
    let startLvl=(S.lastJob&&S.lastJob.jIdx===i)?Math.max(0,(S.lastJob.lvl||0)-1):0;
    if(cid>=0){
      let maxL=CAR[cid][1].split("|").length-1;
      startLvl=Math.min(maxL,startLvl);
    }
    let orgName=cid>=0?jobOrgForCid(cid):eraOrg("biz");
    S.job={
      cid,jIdx:i,lvl:startLvl,y:0,p:0,abroad:S.ab?1:0,gov:cid>=0?CAR[cid][5]:0,
      s:Math.round((cid>=0?pay(cid,startLvl):j[2])*(S.a<18?.5:(S.uni?.4:1))*(S.ab?S.ab.mu*.85:1)),
      n:(S.ab?S.ab.d+" - ":"")+(cid>=0?jn(cid,startLvl):j[0]+" ("+orgName+")"+(S.a<18?" (အချိန်ပိုင်း)":""))
    };
    if(S.uni&&S.job){S.job.pt=1;if(S.job.n.indexOf("အချိန်ပိုင်း")<0)S.job.n+=" (အချိန်ပိုင်း)";lg("🎓 တက္ကသိုလ်တက်နေလို့ အချိန်ပိုင်းအလုပ်အဖြစ် လက်ခံတယ် (လစာ ၄၀%)။")}
    if(S.lastJob&&S.lastJob.jIdx===i)S.lastJob=null;
    S.co=[];if(cid>=0&&CAR[cid][6]&&S.fm===null)S.fm=20;
    syncDoctorTitle();
    sfx("levelup");lg("✅ "+S.job.n+" အလုပ်ရပြီ။");
  }else{sfx("bad");lg("❌ "+j[0]+" လျှောက်တာ မအောင်မြင်ဘူး။","r")}
  view();
}
function bzCost(i){
  let mult=[1.1,0.75,0.55][i]||0.8;
  return Math.max(0.05,+(econBench().sal*mult).toFixed(3));
}
function bz(i){
  if(S.jobBan)return alert("စိတ်ရောဂါကုမှုအပြီး ကိုယ်ပိုင်လုပ်ငန်း စတင်ခွင့် မရတော့ပါ။");
  if(S.job)return alert("လက်ရှိအလုပ်ကနေ အရင်ထွက်ပြီးမှ ကိုယ်ပိုင်လုပ်ငန်း စတင်နိုင်မယ်။");
  if(S.a<18)return alert("အသက် ၁၈ ပြည့်မှ ကိုယ်ပိုင်လုပ်ငန်း စတင်နိုင်မယ်။");
  let b=BZ[i],cap=bzCost(i),paid=Math.min(S.m,cap),loan=null;
  if(cap>paid&&bizLoanCap()-totalDebt()<cap-paid)return alert("ရင်းနှီးငွေ မလောက်သေးပါ။ ဘဏ်ချေးငွေ ကန့်သတ်ချက်လည်း ပြည့်နေပါတယ်။");
  if(paid>0)mv(-paid,"လုပ်ငန်းရင်းနှီးမြှုပ်နှံ","လုပ်ငန်းရင်းနှီးမြှုပ်နှံ",true);
  if(cap>paid)loan=businessLoan(cap-paid);
  S.job={
    n:b[0]+" - "+BLD[0]+" ("+eraOrg("biz")+")",
    s:0,b:1,cap,baseCap:cap,lvl:0,pf:0,lossStreak:0,
    ops:{quality:1,marketing:1,staff:0,stock:3,reputation:1,priceTier:1},
    loanId:loan&&loan.id
  };
  S.co=[];sfx("levelup");
  lg("🏪 "+b[0]+" လုပ်ငန်း စတင်လိုက်ပြီ။ ဈေးကွက်ကို သေချာစီမံပြီး အမြတ်ထွက်အောင် ကြိုးစားပါ။"+(loan?" (ဘဏ်ချေးငွေဖြင့် စတင်ထားသည်။)":""));
  view();
}
function jw(q){
  if(q){
    if(S.job&&!S.job.b){
      S.lastJob={jIdx:S.job.jIdx,lvl:S.job.lvl||0,title:S.job.n};
    }
    sfx("bad");lg("အလုပ်ထွက်လိုက်ပြီ။");S.job=null;S.co=[];return view();
  }
  if(S.T<=0)return noTurns();S.T--;S.job.p++;S.w=cl(S.w+1,METER_CAP);sfx("good");lg("• အလုပ်မှာ ကြိုးစားလုပ်ကိုင်တယ်။");view();
}

const H={
1920:{t:"ရန်ကုန်တက္ကသိုလ်အက်ဥပဒေကို ကျောင်းသားတွေ ကန့်ကွက်ပြီး သပိတ်မှောက်နေကြတယ်။",o:[["သပိတ်ထဲ ပါဝင်မယ်",{s:4,f:2}],["စာဆက်လေ့လာမယ်",{w:3}]]},
1930:{t:"ကျေးလက်မှာ စီးပွားပျက်ကပ်နဲ့အတူ ဆရာစံ ပုန်ကန်မှု ဖြစ်နေတယ်။",o:[["ရွာမှာ အဆင်ပြေသလို လုပ်ကိုင်မယ်",{m:-200}],["မြို့တက်ပြီး အလုပ်ရှာမယ်",{m:-300,s:-2}]]},
1942:{t:"ဂျပန်တပ်တွေ ဝင်လာပြီး စစ်ဒဏ်ကြောင့် ပတ်ဝန်းကျင်တစ်ခုလုံး ထိခိုက်ပျက်စီးနေတယ်။",o:[["ရွာတောဘက် ရှောင်တိမ်းမယ်",{h:-4,s:2}],["မြို့မှာ ဆက်နေမယ်",{h:-8,m:-300}]]},
1948:{t:"၁၉၄၈ ဇန်နဝါရီ ၄ ရက် လွတ်လပ်ရေး ရပြီ။ ဒါပေမဲ့ ပြည်တွင်းပဋိပက္ခတွေလည်း စနေတယ်။",o:[["တိုင်းပြည်ပြန်ထူထောင်ဖို့ ကြိုးစားမယ်",{s:5,f:2}],["မိသားစုကိုပဲ ကြည့်မယ်",{m:100}]]},
1962:{t:"၁၉၆၂ မတ်လမှာ စစ်တပ်က အာဏာသိမ်းပြီး စီးပွားရေးကို နိုင်ငံပိုင်သိမ်းလိုက်တယ်။",o:[["အခြေအနေအတိုင်း လိုက်နေမယ်",{m:-300}],["ပညာကို ဆက်လေ့လာမယ်",{w:3,m:-200}]]},
1974:{t:"ဦးသန့်ဈာပနအရေး ကျောင်းသားအရေးအခင်း ဖြစ်ပေါ်နေတယ်။",o:[["အရေးအခင်းမှာ ပါဝင်မယ်",{s:3,h:-6,f:3}],["စာကိုပဲ အာရုံစိုက်မယ်",{w:3}]]},
1988:{t:"၈၈၈၈ ဒီမိုကရေစီအရေးတော်ပုံ ဖြစ်ပြီး စစ်တပ်က ဖြိုခွင်းတယ်။ တက္ကသိုလ်တွေလည်း ပိတ်ထားတယ်။",o:[["ဒီမိုကရေစီအရေးမှာ ပါဝင်မယ်",{s:5,h:-10,f:3}],["ကျောင်းပိတ်တုန်း စာဖတ်မယ်",{w:3}],["အိမ်ရှောင်နေမယ်",{s:-3}]]},
1990:{t:"ရွေးကောက်ပွဲမှာ NLD အနိုင်ရပေမဲ့ အာဏာမလွှဲဘူး။",o:[["မျှော်လင့်ချက်မပျက်ဘဲ ကြိုးစားမယ်",{s:4}],["စိတ်ပျက်ပြီး နေမယ်",{s:-5}]]},
1996:{t:"ကျောင်းသားဆန္ဒပြမှုတွေကြောင့် တက္ကသိုလ်တွေ မကြာခဏ ပိတ်ခံရတယ်။",o:[["ကိုယ့်ဟာကိုယ် စာလေ့လာမယ်",{w:3}],["အချိန်ကုန်ခံလိုက်မယ်",{w:-2,s:-2}]]},
2007:{t:"သံဃာတော်တွေ ဦးဆောင်တဲ့ ရွှေဝါရောင်တော်လှန်ရေး ဖြစ်ပွားတယ်။",o:[["ထောက်ခံအလှူ ထည့်မယ်",{s:3,m:-150}],["စောင့်ကြည့်နေမယ်",{}]]},
2008:{t:"မေလမှာ နာဂစ်မုန်တိုင်း တိုက်ခတ်ပြီး ဧရာဝတီတိုင်း အကြီးအကျယ် ပျက်စီးသွားတယ်။",o:[["ကူညီကယ်ဆယ်ရေးမှာ ပါဝင်မယ်",{s:5,f:3,m:-200}],["ကိုယ့်မိသားစုကိုပဲ ကာကွယ်မယ်",{h:1}]]},
2011:{t:"ပြုပြင်ပြောင်းလဲရေး စတင်ပြီး လွတ်လပ်ခွင့်တွေ နည်းနည်းပွင့်လာတယ်။",o:[["အခွင့်အလမ်းကို ဖမ်းဆုပ်မယ်",{m:300,s:3}],["သတိထား စောင့်ကြည့်မယ်",{}]]},
2015:{t:"ရွေးကောက်ပွဲမှာ NLD အပြတ်အသတ် အနိုင်ရသွားတယ်။",o:[["မျှော်လင့်ချက်နဲ့ ကြိုးစားမယ်",{s:4,m:200}]]},
2020:{t:"ကိုဗစ်-၁၉ ကူးစက်ရောဂါကြောင့် ကျောင်းတွေပိတ်ပြီး စီးပွားရေးလည်း ထိခိုက်တယ်။",o:[["စာအုပ်/အွန်လိုင်းကနေ လေ့လာမယ်",{w:5,m:-100}],["ဖုန်းပဲ ကစားနေမယ်",{w:-6,s:-2}],["မိသားစုအလုပ် ဝိုင်းကူမယ်",{m:200,h:-3}]]},
2021:{t:"၂၀၂၁ ဖေဖော်ဝါရီ ၁ ရက်မှာ စစ်တပ်က အာဏာသိမ်းလိုက်တယ်။ ပညာရေးနဲ့ စီးပွားရေးလည်း ယိုင်နဲ့သွားတယ်။",o:[["အခက်အခဲကြားက ပညာဆက်ရှာမယ်",{w:4,s:3,m:-300}],["ဒုက္ခရောက်သူတွေကို ကူညီမယ်",{s:5,m:-200,f:3}],["စီးပွားရေးကိုပဲ အာရုံစိုက်မယ်",{m:200,s:-3}]]},
2022:{t:"လက်နက်ကိုင်ပဋိပက္ခတွေ ပြင်းထန်လာပြီး လူအများ နေရပ်စွန့်ခွာနေရတယ်။",o:[["လုံခြုံတဲ့မြို့ကို ပြောင်းမယ်",{m:-500,h:3}],["ရပ်ရွာမှာ ဆက်နေမယ်",{h:-8,s:3}],["နိုင်ငံခြားထွက်ဖို့ ကြိုးစားမယ်",{m:-1500,w:2}]]},
2023:{t:"မေလမှာ မိုခါဆိုင်ကလုန်း တိုက်ခတ်ပြီး ရခိုင်ဒေသ ပျက်စီးဆုံးရှုံးတယ်။",o:[["အလှူ/လူအားနဲ့ ကူညီမယ်",{s:5,m:-200,f:3}],["မိသားစုကိုပဲ ကာကွယ်မယ်",{h:2}]]},
2024:{t:"စက်တင်ဘာမှာ ယာဂီတိုင်ဖုန်းကြောင့် ရေကြီးမှု ကြီးကြီးမားမား ဖြစ်ပွားတယ်။",o:[["အိမ်နီးချင်းတွေကို ဝိုင်းကူမယ်",{s:4,f:3,m:-300}],["ပိုင်ဆိုင်မှုကိုပဲ စောင့်မယ်",{h:-6,m:-500}]]},
2025:{t:"မတ် ၂၈ ရက်မှာ စစ်ကိုင်းအနီး ငလျင်ကြီး လှုပ်ခတ်ပြီး ပျက်စီးမှုများစွာ ဖြစ်သွားတယ်။",o:[["ကယ်ဆယ်ရေးမှာ ပါဝင်မယ်",{s:5,h:-3,f:4}],["လှူဒါန်းမယ်",{m:-300,s:3,f:2}],["ကိုယ့်ကိုယ်ကိုပဲ ကာကွယ်မယ်",{h:1}]]},
2026:{t:"ရေကြီးမှု ထပ်ဖြစ်ပြန်တယ်။",o:[["ရပ်ရွာနဲ့အတူ ပြန်ထူထောင်မယ်",{s:4,f:3,m:-200}],["ကိုယ်ပိုင်အကာအကွယ်ပဲ လုပ်မယ်",{h:-2}]]},
2030:{t:"ဖက်ဒရယ်ဒီမိုကရေစီ ပြုပြင်ရေးခေတ် စတင်ပြီ။ (စိတ်ကူးဇာတ်လမ်း)",o:[["ပညာနဲ့အတူ တိုင်းပြည်ပြန်တည်ဆောက်မယ်",{s:6,w:3,f:3}]]}
};

function mk(t,o){return{t,o}}
const E=[
{a:[25,58],c:()=>S.job&&!S.job.b&&S.a<60,t:"အလုပ်ခွင်မှာ လာဘ်ယူဖို့ အခွင့်အရေးပေါ်လာတယ်။",o:[["ငြင်းပယ်မယ်",{s:4,f:3}],["လက်ခံမယ်",{m:3200,c:1,f:-15}]]},
{a:[14,32],t:"သူငယ်ချင်းတွေက ရိုက်ပွဲ/မူးယစ်ဆေး/ခိုးယူမှုထဲ ပါဖို့ ခေါ်နေတယ်။",o:[["ငြင်းမယ်",{s:3,w:1}],["ပါဝင်မယ်",{k:1,h:-8,s:-8,m:400},"ပြစ်မှုလမ်းက ဘဝကို ချောက်ထဲဆွဲချတတ်တယ်။"]]},
{a:[24,65],c:()=>S.job&&S.job.cid>=0&&CAR[S.job.cid][6],wt:2,t:"လူထုက ယုံကြည်လို့ အလှူငွေ ကိုင်တွယ်ခွင့်ရတယ်။",o:[["ရိုးရိုးသားသား ဝန်ဆောင်မယ်",{f:8,s:3}],["ကိုယ်ကျိုးအတွက် သုံးမယ်",{m:2200,c:1,f:-25}]]},
{a:[60,105],t:"အသက်ကြီးပိုင်း ရောက်လာပြီ။",o:[["ကျန်းမာရေးကို ဂရုစိုက်မယ်",{h:5}],["မြေးတွေကို စာသင်ပေးမယ်",{s:4,w:1}]]},
{a:[18,55],c:()=>S.y>=2030,wt:3,t:"ပြုပြင်ပြောင်းလဲရေးကာလမှာ နိုင်ငံပြန်တည်ဆောက်ဖို့ အခွင့်အလမ်းတွေ ပေါ်လာတယ်။",o:[["ကျွမ်းကျင်မှုနဲ့ ပါဝင်မယ်",()=>S.deg?{m:2200,s:5,f:3}:{m:950,s:3,f:1},"ပညာရှိသူအတွက် အခွင့်အလမ်း ပိုများတယ်။"],["စေတနာ့ဝန်ထမ်း/စာသင်မယ်",{s:6,f:5}]]},
{a:[18,32],c:()=>S.y>=2024&&S.y<2030&&(S.g==0||S.a<=27),wt:2,t:"စစ်မှုထမ်းဥပဒေအရ ခေါ်ယူမှုနဲ့ ကြုံလာရတယ်။",o:[["ပုန်းရှောင်နေမယ်",{m:-1000,s:-5}],["နိုင်ငံခြားထွက်ဖို့ ကြိုးစားမယ်",{m:-2500}],["ကျောင်းဆက်တက်ပြီး ရွှေ့ဆိုင်းမယ်",{w:3,m:-500}]]}
];

function yt(){
  let opts=[
    ["ငွေမလောက်လို့ အခွင့်အရေးတစ်ခု လက်လွတ်သွားတယ်။",[["ဆက်သွားမယ်",{m:-1500,s:-5}]]]
  ];
  if(S.a>=20&&S.a<=42&&S.mar){
    opts.push(["ကလေးပြုစုရေးနဲ့ အလုပ်/ဘဝကြား ချိန်ညှိရခက်နေတယ်။",[["ဆက်သွားမယ်",()=>({m:-1000,w:-2,s:S.g?-5:-2})]]]);
  }
  if(S.a>=20&&S.a<=50&&S.mar){
    opts.push(["အိမ်ထောင်ရေးမှာ စကားများပြီး နားလည်မှု လွဲနေတယ်။",[["ဝန်ခံပြီး ပြင်မယ်",{s:-3}],["ဖုံးကွယ်ထားမယ်",{s:-8,l:-2}]]]);
  }
  if(S.a>=20&&S.a<=45&&S.mar&&S.inl){
    opts.push(["ယောက္ခမနဲ့ အတူနေရင်း စကားများမိတယ်။",[["သည်းခံမယ်",{s:-4}],["ခွဲနေမယ်",{m:-800}]]]);
  }
  return opts[R(opts.length)];
}
function pick(){
  let ma=S.sys==10?16:17;
  if(S.job&&S.job.gov&&S.y>=2021&&S.y<=2029&&!S.cdm)return cdmEv();
  if(S.pt&&S.pt.st=="m"&&S.sr<30&&R(100)<25)return chEv();
  if(S.pt&&S.pt.st=="m"&&S.pt.nat!="မြန်မာ"&&!S.ab&&R(100)<25)return fpEv();
  if(S.jail&&S.jail.left>0)return null;
  if(S.hosp&&S.hosp.left>0)return null;
  if(S.mhosp&&S.mhosp.left>0)return null;
  if((S.c>=3||S.k>=2)&&!S.ar&&R(100)<88)return arrest(S.c>=3?"corruption":"crime");
  if(S.a==ma-2&&!S.dr&&!S.st)return mk("တွဲရွေးရမယ့်အချိန် ရောက်ပြီ။",[["သိပ္ပံတွဲ",()=>{S.st="s";return{}}],["ဝိဇ္ဇာတွဲ",()=>{S.st="a";return{}}]]);
  if(S.rg==1&&S.f==0&&S.a>=8&&S.a<=ma&&!S.dr&&R(10)<2)return mk("ဆင်းရဲတဲ့ ကျေးလက်မိသားစုမှာ ကျောင်းစရိတ် ခက်ခဲလာတယ်။",[["မိသားစုကို ကူရင်း ဆက်တက်မယ်",{m:200,h:-2,w:1}],["ကျောင်းထွက်မယ်",()=>{S.dr=1;return{m:300}}]]);
  if(H[S.y])return hv(H[S.y]);
  let dzChance=S.h>=65?2:S.h>=40?5:9;
  let dz=R(100)<dzChance?dis():null;if(dz)return dz;
  let hb=(S.a>=12&&S.a<=55&&R(100)<18)?habEv():null;if(hb)return hb;
  let L=E.filter(e=>S.a>=e.a[0]&&S.a<=e.a[1]&&(!e.c||e.c())),p=[];
  L.forEach(e=>{for(let i=0;i<(e.wt||1);i++)p.push(e)});
  if(!p.length||R(10)<4)return null;
  let e=p[R(p.length)];return e.id=="yt"?yt():e;
}

function next(){
  if(S.mhosp&&S.mhosp.left>0)return mentalYear();
  if(S.hosp&&S.hosp.left>0)return hospitalYear();
  if(S.jail&&S.jail.left>0)return jailYear();
  let ma=S.sys==10?16:17;bdaySnap();serviceLoans();fin();sfx("age");S.a++;S.y++;S.T=(S.rg==2&&S.y>=2021&&S.y<2030)?4:5;if(S.therapy){S.T=Math.max(1,S.T-2);lg("💬 အပတ်စဉ် therapy အတွက် လှုပ်ရှားမှု ၂ ခု ကုန်သွားတယ်။","y")}S.medYear=0;resolveFortune();era();
  let rg=RG(S.y);if(rg!=S.rgm){S.rgm=rg;lg("🏛️ "+rg,"r")}
  lg(`အသက် ${BN(S.a)} (${BN(S.y)}) · ${SE[R(12)]}`,'y');yearly();
  if(S.a>=6&&!S.mu&&!S.dr){S.sc++;S.w=cl(S.w+1,METER_CAP);if(S.rg==2&&S.y>=2021&&S.y<2030&&R(10)<4){S.sc--;lg("ကျောင်းပိတ်ခံရတယ်။","r")}}
  if(S.a==ma&&!S.dr)matric();if(S.rr&&!S.mu&&!S.dr){S.rr=0;matric()}
  if(S.uni){
    if([1988,1996,2000,2021].includes(S.y))lg("တက္ကသိုလ်ပိတ်ထားလို့ ပညာသင်နှစ် မတိုးဘူး။","r");
    else{S.uy++;S.w=cl(S.w+2)}
    if(S.uy>=MJ[S.mj-1].d&&S.w<50&&R(100)<50){S.uy--;lg("စာမေးပွဲကျလို့ တစ်နှစ်ထပ်တက်ရတယ်။","r")}
    else if(S.uy>=MJ[S.mj-1].d){S.deg=S.mj;S.uni=0;S.schol=0;S.scholLeft=0;S.famSup=0;sfx("levelup");lg("🎓 ဘွဲ့ရပြီ။");if(S.job&&S.job.pt&&!S.job.b){S.job.pt=0;S.job.s=Math.round(S.job.s/.4);S.job.n=S.job.n.replace(" (အချိန်ပိုင်း)","");lg("💼 ဘွဲ့ရပြီးလို့ အချိန်ပြည့်အလုပ်အဖြစ် တိုးမြှင့်ပေးတယ်။","r")}}
  }
  if(S.a>=60&&S.job&&!S.job.b&&!isArtCareerName(S.job.n)){
    lg(`🧓 အသက် ${BN(S.a)} ပြည့်ပြီဖြစ်၍ ${S.job.n} တာဝန်မှ ပင်စင်ယူပြီး အနားယူလိုက်ပြီ။`,"r");
    S.job=null;S.co=[];
  }
  if(S.job)jobYear();
  if(S.a>=18)living();else applyLifestyleYearly();
  upkeep();
  if(S.m<=0&&S.a>=18)S.s=cl(S.s-3,METER_CAP);
  let y=S.y;if(y<1948)S.s=cl(S.s-1,METER_CAP);if(y>=1948&&y<1962)S.s=cl(S.s+1,METER_CAP);if(y>=1962&&y<2011)mv(-Math.round(S.m*.03),"ငွေတန်ဖိုးကျ");if(y>=2021&&y<2030){mv(-Math.round(S.m*.07),"ငွေတန်ဖိုးကျ (ဈေးနှုန်းတက်)");S.s=cl(S.s-1)}if(y>=2030)S.s=cl(S.s+2,METER_CAP);
  if(S.a>45)S.l=cl(S.l-1,METER_CAP);if(S.a>55)S.h=cl(S.h-1,METER_CAP);
  rules();depr();checkMilestones();
  bdayCard();
  let admitted=maybeHospital();
  if(S.h<=0||(S.a>70&&R(100)<(S.a-70)*4)||S.a>105)return end();
  S.ev=admitted?null:(pick()||kidEv());if(S.ev&&S.ev.o.length>1)S.ev.o=shuf(S.ev.o.slice());
  if(S.ev){
    let funEv=!!S.ev.fun;
    setTimeout(()=>sfx(funEv?"funny":"event"),240);
    showDecisionPopup("📢 ဒီနှစ် ဖြစ်ရပ်",
      `<b>${S.ev.t}</b><br><br><small>ဒီ popup ထဲကနေပဲ ရွေးချယ်စရာကို နှိပ်ပြီး ဘဝကို ဆက်လို့ရပါတယ်။</small>`,
      S.ev.o.map(x=>optHtml(x[0],x[1])),"pk");
  }
  if(!S.ev)lg("ဒီနှစ်တော့ အေးအေးဆေးဆေး ကုန်ဆုံးသွားတယ်။");view();
}

let LIN={gen:1,max:0};
const NM=[[1950,"ဘသင် ဘမောင် တင်ဦး ကျော်စိန် မြင့်သိန်း ရွှေကျော် စံရွှေ သိန်းဖေ အောင်ကျော် ဘိုးကျော် လှမောင် သန်းထွန်း စိန်ဝင်း ဘခင် မောင်လှ ဘစိန်".split(" "),"ခင်မေ မြမြ အေးအေး ရွှေစင် ကြည်ကြည် ခင်ညွန့် ညွန့်ညွန့် စန်းစန်း တင်တင် ခင်စု ဝင်းဝင်း မိုးမိုး သန်းသန်း ခင်ခင်ကြီး အေးမြင့် မြင့်မြင့်".split(" ")],
[1980,"မြင့်ဦး စိုးမင်း ဝင်းဇော် သန့်ဇင် ကျော်သူ ဇော်မင်း ထွန်းထွန်း လှိုင် ဝင်းမောင် အောင်သူ ကျော်ထွန်း စောလွင် မျိုးမင်း သူရိန် ဇော်ဇော် ကျော်ကျော်".split(" "),"မိုးမိုး ဝါဝါ နီနီ ခင်မာလာ နွယ်နွယ် သန်းသန်းအေး ရွှေရည် ဖြူဖြူ သီတာ မေမေ ခင်ခင် ကြည်ကြည်ဝင်း မြင့်မြင့်ခိုင် ခင်သူ ထားထား အိအိ".split(" ")],
[2005,"ကျော်ဇင်ဝင်း နေလင်း ထက်ထက် ဘုန်းမြတ် အောင်ကိုကို သီဟ မင်းထက် ဇေယျာ ဝေယံ ကိုကို စိုးသူ ရဲထက် မင်းနိုင် ဘုန်းနိုင် ဇော်လင်း ဟိန်းထက်".split(" "),"ဖြိုးဖြိုး သဇင် မေသန္တာ နန်းခင် ဇင်မာ ရတနာ မြတ်သူဇာ ပိုင်ပိုင် နန်းမေ ကေသီ စုမွန် ဝတ်ရည် ချိုချို ခိုင်ခိုင် မေဇင် အိမွန်".split(" ")],
[2029,"မျိုးမြတ် ဟိန်းလင်း နေဘုန်း ကောင်းထက် ရဲမြတ် သန့်စင် အာကာ ဘုန်းမြင့် ဇင်မင်း ထင်လင်း လင်းလက် မင်းခန့် အောင်ထက် ဇေယျာသူ ပိုင်ထက် သုခ".split(" "),"ရတနာဝင်း ချမ်းမြေ့ ကြယ်စင် ဝတ်ရည် နီလာ သူဇာ ဇွန်မွန် မေမြတ် ခင်ပိုင် ချိုမြတ် ပန်းပွင့် အိမ်စံ ကေသီခိုင် သီရိ နှင်းဆီ မြတ်နိုး".split(" ")],
[9999,"ဖြိုးမင်းသူ ရှင်သန့် ပိုင်ဇင် ကောင်းမြတ် ထက်လင်း နေလင်းထက် မြတ်သူရိန် ဝေဟင် သဒ္ဓါ ပီယ ဇော်လတ် အောင်ဝေ နိုင်ဇော် ဘုန်းလတ် သူရ အရွှေ".split(" "),"နှင်းဆီ သီရိ ရတီ စန္ဒာ မေဇင် ဝေလ ပန်းခိုင် မိုးသက် ခိုင်နွယ် ရွှေဥဒေါင်း သစ္စာ နှင်းနု ဇာဇာ မြတ်မွန် ချမ်းချမ်း ဖူးစာ".split(" ")]];
const pre=(g,e,peer)=>{
  if(peer){
    if(e==1)return g?"နန်း":"စိုင်း";
    if(e==2)return g?"နော်":"စော";
    return g?"မ ":"ကို ";
  }
  return e==1?(g?"နန်း":"စိုင်း"):e==2?(g?"နော်":"စော"):"";
};
const usedN=()=>{if(!S)return new Set();return new Set([S.nm,S.pt&&S.pt.n,...(S.fr||[]).map(x=>x.n),...(S.co||[]).map(x=>x.n),...(S.kids||[]).map(x=>x.n),...(S.par||[]).map(x=>x.n)].filter(Boolean))};
function pn(g,by,nu,e,noPeer){
  by=by||(S?S.y-S.a:1990);
  e=e===undefined?(S?S.e:0):e;
  let peer=!noPeer&&nu!==1;
  let L=NM.find(x=>by<=x[0]),A=g?L[2]:L[1],u=nu?new Set():usedN(),n,i=0;
  do{n=pre(g,e,peer)+A[R(A.length)];i++}while(u.has(n)&&i<20);
  if(u.has(n)){let k=2;while(u.has(n+" "+BN(k)))k++;n=n+" "+BN(k)}
  return n;
}
const TW={c:["ရန်ကုန်","မန္တလေး","နေပြည်တော်","ပဲခူး","မော်လမြိုင်","ပုသိမ်"],r:["ပျဉ်းမနား","မိတ္ထီလာ","ပခုက္ကူ","ရွှေဘို","မုံရွာ","တောင်ငူ","ပြည်","မကွေး"],x:["မြဝတီ","လိုင်ဇာ","ဖလမ်း","ကျိုင်းတုံ","မြောက်ဦး","ဘူးသီးတောင်"]};
const ETW={1:["တောင်ကြီး","လားရှိုး","ကျိုင်းတုံ"],2:["ဖားအံ","မြဝတီ","ကော့ကရိတ်"],3:["မြစ်ကြီးနား","ဗန်းမော်","ပူတာအို"],4:["စစ်တွေ","ကျောက်ဖြူ","မြောက်ဦး"],5:["မော်လမြိုင်","ရေး","သထုံ"],6:["ဟားခါး","ဖလမ်း","ထန်တလန်"]};
const town=(e,rg)=>{let a=(e>0&&e<7&&R(10)<7)?ETW[e]:(rg==0?TW.c:rg==1?TW.r:TW.x);return a[R(a.length)]};
const EA=[[1920,"",1],[2030,"ဖက်ဒရယ်ဒီမိုကရေစီ ပြုပြင်ရေးခေတ် စတင်လာပြီ။ (စိတ်ကူးဇာတ်လမ်း)",1.1],[2040,"တိုးတက်ရေးပါတီခေတ် စတင်လာပြီ။ (စိတ်ကူးဇာတ်လမ်း)",1.8],[2050,"အာဆီယံတွင် တည်ငြိမ်ငြိမ်းချမ်းသော နိုင်ငံအဖြစ် ရပ်တည်လာပြီ။",3],[2100,"အခြေခံအဆောက်အအုံနှင့် နည်းပညာ ဖွံ့ဖြိုးတိုးတက်လာပြီ။",5.5],[2200,"ဘက်မလိုက် ငြိမ်းချမ်းသော နိုင်ငံအဖြစ် ဆက်လက်ရပ်တည်နေသည်။",4.2],[2300,"ငြိမ်းချမ်းပြည့်စုံသော နိုင်ငံတစ်ခု ဖြစ်လာပြီ။",6.5]];
const EM=()=>+(econBench().sal/1500).toFixed(4);
function era(){runConsequences();famBizYear();uniWorkGuard();let e=EA.filter(e=>S.y>=e[0]).pop();if(e&&e!=S.eo){S.eo=e;if(e[1])lg("🌏 "+e[1],"r")}S.kids.forEach(k=>{k.rel=cl(k.rel-1);let g=S.y-k.by;if(g>=6&&g<=17)k.edu=Math.min(10,k.edu+(S.f>=1||S.m>3000?.6:.3))});S.sr=cl(S.sr-1);parents()}

const KV=[["စာမေးပွဲရလဒ် မကောင်းဘဲ ပြန်လာတယ်။",[["ကြိုးစားထားတာကို ချီးကျူးပြီး အကြောင်းရင်းကို အတူရှာမယ်",8,5,"ကြိုးစားအားထုတ်မှုကို အသိအမှတ်ပြုပေးရင် ကလေးက စိတ်ဓာတ်တက်တယ်။"],["ဆူပြီး တခြားကလေးနဲ့ နှိုင်းယှဉ်မယ်",-10,-3,"နှိုင်းယှဉ်ခံရရင် ကလေးက ကိုယ့်ကိုယ်ကို ယုံကြည်မှု လျော့တတ်တယ်။"],["မမေးဘဲ ဒီအတိုင်း ထားလိုက်မယ်",-4,-1,"ဂရုမစိုက်မိရင် ကလေးနဲ့ ဝေးကွာသွားတတ်တယ်။"]]],
["ကလေးက လိမ်ညာထားတာ သိလိုက်ရတယ်။",[["အေးအေးဆေးဆေး မေးပြီး အမှန်ပြောခွင့်ပေးမယ်",7,4,"ကြောက်အောင်ခြောက်တာထက် ယုံကြည်မှု တည်ဆောက်ပေးတာ ပိုကောင်းတယ်။"],["ရိုက်မယ်",-15,-5,"ရိုက်နှက်ရင် ကြောက်စိတ်ပဲ ကျန်ပြီး ဆက်ဆံရေး ထိခိုက်တယ်။"],["မသိချင်ယောင် ဆောင်နေမယ်",-3,-2,"လွှတ်ထားလိုက်ရင် အကျင့်ဆိုး ဖြစ်သွားနိုင်တယ်။"]]],
["ကလေးက ဖုန်းကို အရမ်းကစားနေတယ်။",[["အတူတူ စည်းကမ်းလုပ်ပြီး ကိုယ်တိုင်လည်း လိုက်နာမယ်",6,4,"ကလေးတွေက လူကြီးလုပ်ပုံကို အတုယူတတ်တယ်။"],["ဖုန်းကို ချက်ချင်း သိမ်းလိုက်မယ်",-8,0,"အကြောင်းမရှင်းဘဲ သိမ်းလိုက်ရင် ပိုဆန့်ကျင်ချင်လာတယ်။"]]],
["ကလေးက စိတ်ဆိုးပြီး ငိုနေတယ်။",[["ကြားဖြတ်မပြောဘဲ နားထောင်ပေးပြီး ခံစားချက်ကို နားလည်ပေးမယ်",8,4,"နားထောင်ပေးတာက နားလည်မှုရဖို့ အကောင်းဆုံးလမ်းပဲ။"],["\"ငြိမ်ငြိမ်နေ\" လို့ ပြောမယ်",-6,-2,"ခံစားချက်ကို ဖိထားရင် စိတ်ပိုပင်ပန်းစေတယ်။"]]],
["ကျောင်းစရိတ် ပိုခက်ခဲလာတယ်။",[["ကိုယ့်အသုံးစရိတ်လျှော့ပြီး ကလေးပညာရေးကို ထောက်ပံ့မယ်",3,2,"ပညာရေးက ကလေးရဲ့ အနာဂတ်ကို ပြောင်းလဲပေးနိုင်တယ်။",{m:-1000}],["ကျောင်းဆက်မထားနိုင်တော့ဘူးလို့ ပြောမယ်",-6,-3,"ပညာမရှိရင် ခရီးဝေးဖို့ ခက်တတ်တယ်။"]]],
["ဆယ်ကျော်သက်အရွယ်မှာ ချစ်သူရပြီး ကျောင်းထွက်ချင်နေတယ်။",[["နားထောင်ပေးပြီး အနာဂတ်အတွက် အတူတူ စဉ်းစားကြည့်မယ်",8,4,"ကြင်ကြင်နာနာ ရှင်းပြတာက အတင်းတားတာထက် ပိုထိရောက်တယ်။"],["တားပြီး စကားမပြောတော့ဘူး",-14,-4,"စကားမပြောဘဲ နေလိုက်ရင် ကလေးက ပိုဝေးသွားတတ်တယ်။"]]]];
function kidEv(){let ks=S.kids.filter(k=>S.y-k.by>=3&&S.y-k.by<=19);if(!ks.length||R(10)<4)return null;let k=ks[R(ks.length)],T=KV[R(KV.length)];return {t:`${k.n} (${BN(S.y-k.by)} နှစ်) - ${T[0]}`,o:T[1].map(x=>[x[0],()=>{k.rel=cl(k.rel+x[1]);k.q=cl(k.q+x[2]);return x[4]||{}},x[3]])}}
E.push({a:[20,42],c:()=>S.mar&&S.kids.length<3&&(S.y<2300||R(10)<3),wt:2,t:"သားသမီးယူဖို့ အချိန်ကျလာပြီ။",o:[["ကလေးယူမယ်",()=>{let g=R(2),n=pn(g,S.y,0,0,1);S.kids.push({n,g,by:S.y,rel:70,q:50,edu:0,kidMar:0,kidHasChild:0});sfx("levelup");lg("👶 "+n+" မွေးလာပြီ။");setTimeout(()=>nameKid(S.kids.length-1),400);return{m:-500,s:2}}],["နောက်မှ စဉ်းစားမယ်",{}]]});
H[1938]={t:"၁၃၀၀ ပြည့် အရေးတော်ပုံ - ရေနံမြေလုပ်သားတွေနဲ့ ကျောင်းသားတွေ သပိတ်မှောက်နေကြတယ်။",o:[["ထောက်ခံမယ်",{s:3,f:2}],["မိသားစုကိုပဲ ကြည့်မယ်",{m:100}]]};
H[1947]={t:"၁၉၄၇ ပင်လုံစာချုပ် လက်မှတ်ထိုးပြီးနောက် ဗိုလ်ချုပ်အောင်ဆန်း လုပ်ကြံခံလိုက်ရတယ်။",o:[["ပြည်ထောင်စုအတွက် မျှော်လင့်မယ်",{s:3}],["စိုးရိမ်ပူပန်မယ်",{s:-3}]]};
H[1987]={t:"၁၉၈၇ မှာ ငွေစက္ကူတွေ တရားမဝင် ကြေညာခံရလို့ စုထားတဲ့ငွေတွေ ဆုံးရှုံးသွားတယ်။",o:[["လက်ခံပြီး အစကနေ ပြန်စမယ်",()=>({m:-Math.round(S.m*.5),s:-3})]]};

function chooseDeathCause(){
  const crimeCauses=[
    "ရာဇဝတ်အဖွဲ့အတွင်း အာဏာပြိုင်ဆိုင်မှုကြောင့် ဖြစ်ပွားသော အကြမ်းဖက်မှု",
    "အန္တရာယ်ရှိသော ရာဇဝတ်လုပ်ရပ်အပြီး ဖြစ်ပွားခဲ့သည့် ယာဉ်မတော်တဆမှု",
    "ယခင်ပြစ်မှုများနှင့် ဆက်စပ်လာသော လက်တုံ့ပြန်တိုက်ခိုက်မှု"
  ];
  if(S.a>=6&&R(100)<12)return funnyDeath().cause;
  if(((S.badHistory||0)>=2||S.c>=3)&&R(100)<65)return crimeCauses[R(crimeCauses.length)];
  if(S.hb&&S.hb.drug&&R(100)<45)return "မူးယစ်ဆေးဝါးသုံးစွဲမှုနှင့် ဆက်စပ်သော ပြင်းထန်သည့် ကျန်းမာရေးအရေးပေါ်အခြေအနေ";
  if(S.hosp&&S.hosp.kind==="major"&&S.hosp.lethal)return S.hosp.cause;
  if(S.lastDisease&&S.y-(S.lastDiseaseYear||S.y)<=2)return `${S.lastDisease} ၏ ပြင်းထန်သော နောက်ဆက်တွဲ`;
  if(S.a>=35&&R(100)<6)return "ရွာပွဲတော်တွင် ကြက်ဖနှင့်ပြေးပြိုင်ရာမှ ဖြစ်ပွားခဲ့သည့် ထူးဆန်းသော မတော်တဆမှု (အဲဒီကြက်ဖကတော့ အနိုင်ရသွားသည်)";
  if(S.cz){
    const untreated=Object.keys(S.cz).filter(n=>!S.cz[n]);
    if(untreated.length)return `${untreated[0]} ကို မကုသဘဲထားမှုနှင့် ဆက်စပ်သော ကျန်းမာရေးနောက်ဆက်တွဲ`;
  }
  if(S.a>=70){
    const ageCauses=["နှလုံးသွေးကြောရောဂါ","လေဖြတ်ခြင်း","အဆုတ်ရောင်ရောဂါ","အသက်အရွယ်နှင့် ဆက်စပ်သော ကျန်းမာရေးချို့ယွင်းမှု"];
    return ageCauses[R(ageCauses.length)];
  }
  return ["ပြင်းထန်သော ကူးစက်ရောဂါ","မတော်တဆ ဒဏ်ရာရမှု","နှလုံးနှင့် သွေးကြောဆိုင်ရာ ရောဂါ"][R(3)];
}
function end(){
  S.end=1;S.endingType="death";S.deathCause=S.deathCause||chooseDeathCause();viralizeDeath();LIN.max=Math.max(LIN.max,S.y);sfx("death");
  lg(`⚰️ ${dispName(S.nm)} - အသက် ${BN(S.a)} နှစ်မှာ ${S.deathCause} ကြောင့် ဘဝခရီး ပြီးဆုံးသွားပြီ။ (${BN(S.y)})`,"y");
  TB=0;view();showEndPopup();
}

function hr(i){
  let modal=document.getElementById("md");if(modal)modal.remove();
  let fb=(S.job&&S.job.b)?JSON.parse(JSON.stringify(S.job)):(S.famBiz?JSON.parse(JSON.stringify(S.famBiz.biz)):null);
  let k=S.kids[i],p=S,a=p.y-k.by,e=Math.floor(k.edu),inh=Math.round(NW(p)*(k.rel>=50?.9:.45)),q=k.q;LIN.gen++;
  S=Object.assign({},p,{
    a,g:k.g,nm:k.n,
    w:cl(Math.round(30+q*.4+e*3)),h:cl(65+R(25)),l:30+R(60),s:cl(Math.round(35+q*.3+k.rel*.2)),
    fm:null,famBiz:null,unl:null,m:a>=16?inh:0,f:inh>8000?2:inh>2000?1:0,c:0,k:0,ar:0,sc:e*2,
    dr:a>=12&&e<2?1:0,mu:a>=17&&e>=3?1:0,mk:Math.min(580,200+e*40),ef:e*2,
    mf:(a>=17&&e==2)?1:0,rr:0,vr:0,trips:0,st:R(2)?"s":"a",uni:0,schol:0,scholLeft:0,
    deg:a>=22&&e>=6?1+R(11):0,mj:0,uy:0,mar:k.kidMar?1:0,ma:k.kidMar?Math.max(18,a-1):0,sr:50,role:"",job:null,lastJob:null,lang:0,
    hb:{},dt:0,cz:{},lg:LGI(),gold:0,car:0,house:0,rt:0,pp:0,pa:0,ab:null,
    fw:inh,ins:{},sm:{},town:p.town,
    lf:{h:inh>2000?1:0,d:inh>2000?1:0,c:inh>2000?1:0},
    lfMult:{h:1,d:1,c:1},
    ad:0,ae:0,ct:[],exc:{},pe:0,usedNews:[],fr:[],co:[],pt:null,inl:null,dy:0,bh:[],yb:null,yi:0,
    dep:0,cdm:0,gv:0,lsy:{},ex:0,T:5,ev:null,L:[],kids:[],end:0,endingType:null,deathCause:"",lastDisease:null,lastDiseaseYear:0,badHistory:0,
    jobBan:0,mhosp:null,mhospCount:0,surpriseCount:0,
    medYear:0,healthIns:p.healthIns||0,teachCount:0,hosp:null,hospCount:0,hospBudget:R(100)<10?0:(R(100)<70?1:2),scholName:"",scholUni:"",scholStipend:0,
    citySession:null,cityPlayedYear:{},
    par:[
      {n:dispName(p.nm,p),r:p.g?"မိခင်":"ဖခင်",by:p.y-p.a,rel:k.rel,al:0,g:p.g},
      {n:(p.g?"ဦး":"ဒေါ်")+pn(p.g?0:1,p.y-p.a-28,1,0,1),r:p.g?"ဖခင်":"မိခင်",by:p.y-p.a+R(4)-2,rel:60,al:R(2),g:p.g?0:1}
    ],
    gen:LIN.gen,sk:R(3),sys:k.by<2012?10:12,rgm:""
  });
  syncDoctorTitle();
  if(fb)famBizReceive(fb,a);
  sfx("levelup");lg(`🪷 ${dispName(S.nm)} အဖြစ် ဆက်ကစားပြီ - မျိုးဆက် ${BN(S.gen)}`,"y");lg(`အသက် ${BN(a)} · အမွေ ${K(inh)} ရရှိတယ်။`);TB=0;SH="daily";SIT="info";view();
}

const BUY=(c,f)=>()=>S.m<c?(alert("ငွေမလောက်ဘူး"),false):f(c);
const NG=f=>()=>(S.y<2021||S.y>2029)?(alert("ဒီကာလမှာ မရှိဘူး"),false):(typeof f=="function"?f():f);
const ACT=[
["🥗","အစားအသောက်",[["ဟင်းသီးဟင်းရွက်၊ ငါး၊ ပဲ စားမယ်",()=>{S.dt++;return{h:3,m:-150}},1],["ရေများများ သောက်မယ်",{h:1},1],["ဆီကြော်/မုန့်တွေ စားမယ်",()=>{S.dt--;return{h:-2,s:1,m:-80}},1],["☕ ကော်ဖီဆိုင်ကနေ တစ်ခွက်သောက်မယ်",()=>S.m<80?(alert("ငွေမလောက်ဘူး"),false):{m:-80,s:3,h:-1},10],["🍜 ဈေးထဲက မနက်စာ စားမယ်",()=>S.m<120?(alert("ငွေမလောက်ဘူး"),false):{m:-120,h:2,s:1},6]]],
["🏃","လေ့ကျင့်ခန်း",[["လမ်းလျှောက်မယ်",{h:2,l:1,s:1},2],["ကွင်းထဲ ပြေးကစားမယ်",{h:3,s:1},3],["ယောဂ/ကိုယ်လက်လှုပ်ရှား လုပ်မယ်",{h:2,s:2},8],["ဘောလုံး/အားကစား လုပ်မယ်",{h:3,l:2,s:1},8],["ကျန်းမာရေး စစ်ဆေးမယ်",{h:2,m:-300},1],["အကျင့်ဆိုး ဖြတ်ဖို့ ကြိုးစားမယ်",()=>{let ks=Object.keys(S.hb).filter(k=>S.hb[k]);if(!ks.length)return alert("ဖြတ်စရာ အကျင့်ဆိုး မရှိဘူး"),false;if(R(100)<30+S.s*.5){S.hb[ks[0]]=0;sfx("good");lg("အကျင့်ဆိုး ဖြတ်နိုင်သွားပြီ ✅","r")}else{sfx("bad");lg("မအောင်မြင်သေးဘူး ❌","r")}return{s:1}},12],["🚌 ဘတ်စ်ကားစောင့်ရင်း လမ်းလျှောက်မယ်",{h:2,s:1,m:-40},8]]],
["🧠","စိတ်နဲ့ဉာဏ်",[["စာဖတ်မယ်",{w:2},4],["ပုံဆွဲ/ဂီတ လေ့ကျင့်မယ်",{w:1,s:2},4],["ပဟေဠိ/ဉာဏ်စမ်း ကစားမယ်",{w:2},5],["တရားထိုင်မယ်",meditateFx({s:4}),7],["🎧 သီချင်းနားထောင်မယ်",{s:3},6]]],
["🗣️","ဘာသာစကား ကျွမ်းကျင်မှု",[]],
["💄","ရုပ်ရည်",[["သနပ်ခါးလိမ်း၊ ကိုယ်လက်သန့်ရှင်းမယ်",{l:3,m:-60},10],["ဆံပင်/အဝတ်အစား ပြင်ဆင်မယ်",{l:3,m:-150},13]]],
["👥","လူမှုရေး",[["သူငယ်ချင်းနဲ့ တွေ့မယ်",{s:3},10],["ဘုန်းကြီးကျောင်း/ဘုရား လှူမယ်",{s:3,f:2,m:-100},10],["စေတနာ့ဝန်ထမ်း လုပ်မယ်",{s:2,f:3},14]]],
["💰","ငွေရေးကြေးရေး",[["အချိန်ပိုင်းအလုပ် လုပ်မယ်",{m:320,h:-1},16],["ရွှေ/ဘဏ်မှာ စုမယ် (၅%)",()=>({m:Math.round(S.m*.05)}),16],["ရင်းနှီးမြှုပ်နှံမယ် (အန္တရာယ်ရှိ)",()=>R(2)?{m:Math.round(S.m*.15)}:{m:-Math.round(S.m*.1)},18],["📱 ဖုန်းကြေး ပြန်ဖြည့်မယ်",()=>S.m<150?(alert("ငွေမလောက်ဘူး"),false):{m:-150,s:1,w:1},10],["📦 အွန်လိုင်းက ပစ္စည်း ပြန်ပို့မယ်",()=>({m:130,w:1,s:1}),12]]],
["🏠","နေထိုင်မှုနဲ့ ပိုင်ဆိုင်မှု",[["ရွှေဝယ်မယ် (၅သိန်း)",BUY(500,c=>{S.gold=(S.gold||0)+500;return{m:-c}}),16],["ရွှေရောင်းမယ်",()=>{let g=S.gold||0;if(!g)return alert("ရွှေမရှိဘူး"),false;S.gold=0;return{m:g}},16],["လက်ဝတ်ရတနာ ဝယ်မယ် (၃သိန်း)",BUY(300,c=>({m:-c,l:3,s:1})),16],["ကားဝယ်မယ် (၆၀သိန်း · သွားလာစရိတ် သက်သာ)",BUY(6000,c=>{if(S.car)return alert("ကားရှိပြီးသားပဲ"),false;S.car=1;return{m:-c,s:3}}),18],["ကားရောင်းမယ်",()=>{if(!S.car)return alert("ကားမရှိဘူး"),false;S.car=0;return{m:4000}},18],["အိမ်ခြံဝယ်မယ် (၁၅၀သိန်း)",BUY(15000,c=>{if(S.house)return alert("အိမ်ရှိပြီးသားပဲ"),false;S.house=1;return{m:-c,s:5}}),18],["အိမ်ခြံရောင်းမယ်",()=>{if(!S.house)return alert("အိမ်မရှိဘူး"),false;S.house=0;return{m:12000}},18]]],
["🕊️","NUG နဲ့ ရပ်ရွာလှုပ်ရှားမှု",[["NUG ပညာရေး/ကျန်းမာရေးမှာ စေတနာ့ဝန်ထမ်း လုပ်မယ်",NG(()=>R(100)<5?{h:-10,s:-8}:{s:3,f:3,w:1,m:-100}),16],["NUG ရန်ပုံငွေ လှူမယ်",NG({m:-300,s:2,f:2}),16],["CDM ဝန်ထမ်းတွေကို ကူညီမယ်",NG({m:-200,s:3,f:2}),16],["အွန်လိုင်းကနေ ကလေးတွေကို စာသင်ပေးမယ်",NG({w:1,s:3,f:2}),16]]],
["🧹","အိမ်မှုကိစ္စ",[["🧺 အဝတ်လျှော်မယ်",{h:1,l:2},6],["🧹 အခန်းသန့်ရှင်းရေး လုပ်မယ်",{s:2,f:2},6]]]
];

const NW=p=>(p.m||0)+(p.gold||0)+(p.house?15000:0)+(p.car?3000:0);
const LG=[["အင်္ဂလိပ် (IELTS)","EN","IELTS",[],0],["အင်္ဂလိပ် (TOEFL)","E2","TOEFL",[],1990],["ဂျပန်","JP","JLPT",[],1990],["ကိုရီးယား","KR","TOPIK",[],2000],["တရုတ်","CN","HSK",[],1990],["ပြင်သစ်","FR","DELF",[],0],["ဂျာမန်","DE","Goethe",[],1990],["ထိုင်း","TH","ထိုင်းစာ",[],0]];
const LGI=()=>({EN:{p:0,lv:0},JP:{p:0,lv:0},KR:{p:0,lv:0},CN:{p:0,lv:0},FR:{p:0,lv:0},DE:{p:0,lv:0},E2:{p:0,lv:0},TH:{p:0,lv:0}});
const certs=()=>Object.values(S.lg||{}).reduce((a,x)=>a+x.lv,0);
const ch=(i,b)=>Math.max(5,Math.min(95,Math.round(20+S.w*.25+Math.min(S.ex,5)*2+Math.min((S.exc[i-3]||0)*4,20)+Math.min(certs()*3,9)+S.ad*3+(S.deg?15:S.mu?6:0)+(S.rt?10:0)+(i<3?25:0)+(b?35:0))));
const INFO={EN:"IELTS ရမှတ် ၃.၅–၈.၀",E2:"TOEFL iBT ၀–၁၂၀",JP:"JLPT N5–N1",KR:"TOPIK I–II",CN:"HSK ၁–၆",FR:"DELF A1–B2",DE:"Goethe A1–B2",TH:"ထိုင်းစာ အဆင့် ၁–၃"};
const EX={EN:{s:1,min:3.5,max:8,st:.5,tr:[5,6.5,7.5],fee:300},E2:{s:1,min:0,max:120,st:1,tr:[72,94,105],fee:280},JP:{t:[["N5",180,80,0,1],["N4",180,90,8,1],["N3",180,95,16,2],["N2",180,90,24,2],["N1",180,100,32,3]],fee:150},KR:{t:[["TOPIK I",200,80,0,1],["TOPIK II",300,120,16,2]],fee:150},CN:{t:[["HSK ၁",200,120,0,1],["HSK ၂",200,120,6,1],["HSK ၃",300,180,12,2],["HSK ၄",300,180,18,2],["HSK ၅",300,180,26,3],["HSK ၆",300,180,34,3]],fee:150},FR:{t:[["A1",100,50,0,1],["A2",100,50,6,1],["B1",100,50,14,2],["B2",100,50,22,3]],fee:200},DE:{t:[["A1",100,60,0,1],["A2",100,60,6,1],["B1",100,60,14,2],["B2",100,60,22,3]],fee:200},TH:{t:[["အခြေခံ",100,60,0,1],["အလယ်",100,60,12,2],["အဆင့်မြင့်",100,60,24,3]],fee:100}};
const perf=(s,df)=>Math.max(0,Math.min(100,15+s.p*5+S.w*.3+R(15)-7-(S.w<50?10:0)-df));
const teachableLangs=()=>LG.map((g,i)=>({g,i})).filter(x=>(S.lg[x.g[1]].lv||0)>=3);
function teachLanguage(i){
  if(S.jobBan)return alert("စိတ်ရောဂါကုမှုအပြီး အချိန်ပိုင်းအလုပ်လည်း လုပ်ခွင့်မရတော့ပါ။");
  if(!teachableLangs().some(x=>x.i===i))return alert("ဘာသာစကားကို အဆင့်မြင့်ဆုံးအထိ ကျွမ်းကျင်မှ သင်ပေးလို့ရပါတယ်။");
  if(S.a<16)return alert("အသက် ၁၆ နှစ်ပြည့်မှ အချိန်ပိုင်း သင်ပေးလို့ရပါတယ်။");
  let g=LG[i];
  use(()=>{
    S.teachCount=(S.teachCount||0)+1;
    let rate=420+(S.ab?260:0)+(g[1]==="EN"?180:0)+(S.deg?120:0);
    return {m:Math.round(rate*EM()),w:1,s:2,f:1};
  },`🗣️ ${g[0]} ဘာသာစကား သင်ပေး (အချိန်ပိုင်း)`);
}
function langFluency(s){
  let lv=s.lv||0,p=s.p||0;
  if(lv>=3)return "အဆင့်မြင့် ကျွမ်းကျင်";
  if(lv===2)return "ကျွမ်းကျင်";
  if(lv===1)return "စကားပြော တတ်မြောက်";
  if(p>=8)return "အခြေခံ တတ်မြောက်";
  if(p>0)return "စတင် လေ့လာ";
  return "မလေ့လာရသေး";
}
function lgui(){
  if(LS<0){
    let teach=teachableLangs();
    return `<button onclick="AM=-1;view()">‹ နောက်သို့</button><div class="c"><b>🗣️ ဘာသာစကား ကျွမ်းကျင်မှု</b>${teach.length?`<br><small class="teach-note">အဆင့်မြင့်ဆုံး ကျွမ်းကျင်ပြီးသားဘာသာစကား ${BN(teach.length)} မျိုးကို အချိန်ပိုင်း သင်ပေးလို့ရပါပြီ။</small>`:""}</div>`
      +LG.map((g,i)=>`<button onclick="LS=${i};view()">${g[0]} · ${langFluency(S.lg[g[1]])}${S.lg[g[1]].best?" · "+S.lg[g[1]].best:""}${(S.lg[g[1]].lv||0)>=3?" · 🏅":""}</button>`).join("")
      +(teach.length?`<div class="c teach-card"><b>💼 အချိန်ပိုင်း ဘာသာစကားဆရာ</b><small>တစ်ကြိမ်လျှင် လှုပ်ရှားမှု ၁ ခု သုံးပြီး ဆရာခ ရပါတယ်။</small></div>`+teach.map(x=>`<button class="pri" onclick="teachLanguage(${x.i})">${x.g[0]} သင်ပေးမယ် · ${K(Math.round((420+(S.ab?260:0)+(x.g[1]==="EN"?180:0)+(S.deg?120:0))*EM()))}</button>`).join(""):"");
  }
  let g=LG[LS],s=S.lg[g[1]],E=EX[g[1]],h=`<button onclick="LS=-1;view()">‹ ဘာသာစကား ကျွမ်းကျင်မှု</button><div class="c"><b>${g[0]}</b> · ${langFluency(s)}${s.best?" · "+s.best:""} · လေ့လာမှု ${BN(Math.floor(s.p))}<br><small>${INFO[g[1]]}</small></div><button onclick="ls(${LS})">📖 လေ့လာမယ်</button>`;
  if((s.lv||0)>=3&&S.a>=16)h+=`<button class="pri" onclick="teachLanguage(${LS})">💼 ${g[0]} အချိန်ပိုင်း သင်ပေးမယ်</button>`;
  if(E.s)return h+`<button class="pri" onclick="ex(${LS},0)">📝 စာမေးပွဲဖြေမယ် (${K(E.fee)})</button>`;
  return h+E.t.map((t,j)=>`<button onclick="ex(${LS},${j})">${s.ps&&s.ps[t[0]]?"✔ ":""}${t[0]} ဖြေမယ် (အောင်မှတ် ${BN(t[2])}/${BN(t[1])} · ${K(E.fee)})</button>`).join("");
}
function ls(i){if(S.T<=0)return noTurns();let k=LG[i][1];S.lsy=S.lsy||{};let f=Object.keys(S.lsy),m=(f.length==0||f[0]==k)?1:.2;S.lsy[k]=1;if(S.lg[k].lv==0&&LG.filter(g=>S.lg[g[1]].lv>=1).length>=3)m*=.2;S.lg[k].p+=m;use({w:1},LG[i][0]+" လေ့လာ")}
function ex(i,ti){if(S.T<=0)return noTurns();let g=LG[i],k=g[1],s=S.lg[k],E=EX[k];if((S.a<16?S.fw:S.m)<E.fee)return alert("ငွေမလောက်ဘူး");S.T--;ap({m:-E.fee});s.ps=s.ps||{};if(E.s){let p=perf(s,0),sc=Math.max(E.min,Math.min(E.max,Math.round((E.min+(E.max-E.min)*p/100)/E.st)*E.st)),f=E.st<1?sc.toFixed(1):sc;if(!s.sc||sc>s.sc){s.sc=sc;s.best=g[2]+" "+f}let tr=E.tr.filter(x=>sc>=x).length;if(tr>s.lv)s.lv=tr;lg(`📝 ${g[2]} ရမှတ် ${f} / ${E.max}`,"r");if(sc>=E.tr[0])sfx("good");else sfx("bad")}else{let t=E.t[ti],sc=Math.round(perf(s,t[3])/100*t[1]),pass=sc>=t[2],tr=t[4];if(k=="KR"&&ti==1&&sc>=190)tr=3;if(pass){s.ps[t[0]]=1;if(tr>=s.lv)s.best=g[2]+" "+t[0];if(tr>s.lv)s.lv=tr}lg(`📝 ${g[2]} ${t[0]} ရမှတ် ${BN(sc)}/${BN(t[1])} - ${pass?"အောင်ပြီ 🏅":"မအောင်ဘူး ❌"}`,"r");sfx(pass?"good":"bad")}S.lang=Math.max(S.lg.EN.lv,S.lg.E2.lv);view()}

const DS=[
  ["ထိုင်း",300,1.3,null],
  ["ဂျပန်",1200,3,["JP",1]],
  ["ကိုရီးယား",1000,3,["KR",1]],
  ["စင်ကာပူ",800,4,["EN",2]],
  ["ဩစတြေးလျ",1600,4.2,["EN",2]],
  ["အမေရိကန်",1800,4.5,["EN",2]],
  ["အင်္ဂလန်",1700,4.3,["EN",2]],
  ["ဂျာမနီ",1500,3,["DE",2]],
  ["ပြင်သစ်",1500,3,["FR",1]],
  ["တရုတ်",900,2.5,["CN",1]]
];
const ok2=d=>!d[3]||(d[3][0]=="EN"?S.lang:S.lg[d[3][0]].lv)>=d[3][1];
function pp0(){if(S.m<150)return alert("ငွေမလောက်ဘူး");S.m-=150;S.pa=S.y;S.pd=S.y>=2030?0:(S.e?1:0)+(S.r?1:0)+(S.y>=2021?1:0)+R(2);lg("🛂 ပတ်စပို့ လျှောက်ထားလိုက်ပြီ။");if(!S.pd){S.pp=1;S.pe=S.y+5;sfx("levelup");lg("🛂 ပတ်စပို့ ရပြီ။")}else sfx("cash");view()}
function pp1(){if(S.m<400)return alert("ငွေမလောက်ဘူး");S.m-=400;S.c++;S.pp=1;S.pe=S.y+5;sfx("bad");lg("🛂 လာဘ်ပေးပြီး ပတ်စပို့ ထုတ်လိုက်တယ်။","r");view()}
const vz=(i,t)=>{let d=DS[i],c=(t=="t"?70:t=="w"?55:45)+(certs()>=2?10:0)+(S.deg?10:0)+(S.trips>0?8:0)+(S.m>=d[1]*3?10:0)-Math.min(S.vr*10,30);return Math.max(10,Math.min(95,c))};
function visa(i,t,fee){if(S.m<fee)return alert("ဗီဇာကြေး ငွေမလောက်ဘူး"),false;S.m-=fee;if(R(100)<vz(i,t))return true;S.vr++;sfx("bad");lg(`🛂 ${DS[i][0]} ဗီဇာ ကျသွားတယ်။`,"r");view();return false}
function trip(i){let d=DS[i],c=d[1]*.6;if(!ppv())return alert("ပတ်စပို့ သက်တမ်းကုန်နေပြီ");if(S.m<c+80)return alert("ငွေမလောက်ဘူး");if(!visa(i,"t",80))return;sfx("levelup");lg(`🧳 ${d[0]}ကို အပျော်ခရီး ထွက်လိုက်တယ် (${ap({m:-c,s:8,h:2})})`);S.trips++;view()}
function go(i,t){
  let d=DS[i];if(!ppv())return alert("ပတ်စပို့ သက်တမ်းကုန်နေပြီ");if(S.job)return alert("လက်ရှိအလုပ်ကနေ အရင်ထွက်ပါ");if(S.uni||S.ae)return alert("ကျောင်း/သင်တန်းကို အရင်ပြီးအောင် တက်ပါ");
  if(t=="s"){
    if(!S.mu)return alert("အခြေခံပညာ အောင်မှ လျှောက်လို့ရမယ်");
    let p=20+S.w*.4+certs()*6+S.mk/6*.3;
    if(R(100)>=p){sfx("bad");lg(`❌ ${d[0]} ပညာတော်သင် ဝင်ခွင့် မရခဲ့ဘူး။`,"r");return view()}
    if(!visa(i,"s",100))return;
    S.ab={d:d[0],n:0,mu:d[2],sc:1};
    S.schol=0;S.scholLeft=0;
    sfx("levelup");lg(`🎓 ${d[0]} ပညာတော်သင်ဗီဇာ ရပြီ။ ${scholarInfo(d[0]).name} ကို အလိုအလျောက် လျှောက်ထားပါမယ်။`,"r");
    return applyScholarship(true);
  }
  if(S.m<d[1]+120)return alert("ငွေမလောက်ဘူး");if(!visa(i,"w",120))return;S.m-=d[1];S.ab={d:d[0],n:0,mu:d[2]};S.job={cid:-1,lvl:0,y:0,p:0,abroad:1,gov:0,s:Math.round(950*d[2]),n:d[0]+" - အခြေခံလုပ်သား ("+foreignOrg("sch",d[0])+")"};S.co=[];sfx("levelup");lg(`✈️ ${d[0]}ကို အလုပ်ဗီဇာနဲ့ ထွက်လာပြီ။`,"r");view()
}
function applyScholarship(auto){
  if(!S.ab||!S.ab.sc)return alert("နိုင်ငံခြား ပညာတော်သင် ခရီးစဉ်မှာသာ လျှောက်လို့ရမယ်");
  if(S.schol&&(S.scholLeft||0)>0)return alert("လက်ရှိဘွဲ့အတွက် Scholarship ရရှိပြီးသား ဖြစ်ပါတယ်");
  let info=scholarInfo(S.ab.d),plan=scholarPlan(),chance=scholarChance(DS.findIndex(d=>d[0]===S.ab.d));
  let merit=(S.w||0)*.25+Math.min(45,(S.mk||0)/6*.25)+certs()*2+(S.ad||0)*4+(S.deg?6:0)+(S.rt?3:0);
  let uni=scholarUni(S.ab.d,plan,merit),stipend=info.stipend+(plan.kind==="postgraduate"?120:0),mjName=S.mj?MJ[S.mj-1].n:plan.label;
  if(R(100)<chance){
    S.schol=1;S.scholLeft=plan.years;S.scholName=info.name;S.scholUni=uni;S.scholStipend=stipend;
    if(plan.kind==="bachelor"){S.uni=1;S.mj=plan.mj+1;S.uy=0;S.ae=0}
    else{S.uni=0;S.ae={k:"a",i:plan.i,n:0}}
    sfx("levelup");
    lg(`🏆 ${info.name} ရရှိပြီ! ${uni} မှာ ${plan.label} ကို ကျောင်းလခ အခမဲ့ + နှစ်စဉ် ${K(stipend)} နေထိုင်စရိတ်နဲ့ အလိုအလျောက် စာရင်းသွင်းပေးလိုက်တယ်။`,"y");
    showInfoPopup("🎓 Scholarship ရရှိခြင်း",`<b>${info.name}</b> (${S.ab.d})<br><br>• အလိုအလျောက် စာရင်းသွင်းကျောင်း - <b>${uni}</b><br>• သင်တန်း - <b>${plan.label}</b> (${BN(plan.years)} နှစ်)<br>• ကျောင်းလခ - <b>အခမဲ့</b><br>• နှစ်စဉ် နေထိုင်စရိတ် - <b>${K(stipend)}</b><br><br><small>ပညာတော်သင် ခက်ခဲမှု ${diffStars(info.diff)} · ရနိုင်ခြေ ~${BN(chance)}%</small>`,false);
  }else{
    sfx("bad");
    lg(`📄 ${info.name} လျှောက်လွှာ မအောင်မြင်သေးပါ (လိုအပ်ချက် ${diffStars(info.diff)} · ရနိုင်ခြေ ~${BN(chance)}%)။ နောက်နှစ် ထပ်ကြိုးစားနိုင်ပါတယ်။`,"r");
    if(!auto)showInfoPopup("📄 Scholarship ရလဒ်",`<b>${info.name}</b> လျှောက်လွှာ ယခုနှစ် မအောင်မြင်ပါ။<br><br><small>ခက်ခဲမှု ${diffStars(info.diff)} · ရနိုင်ခြေ ~${BN(chance)}% · နောက်နှစ် ထပ်လျှောက်နိုင်ပါတယ်။</small>`,false);
  }
  view();
}
function abPanel(){
  let b=S.ab,fm=S.mar||S.kids.length,info=scholarInfo(b.d);
  let canApplySch=b.sc&&(!S.schol||(S.scholLeft||0)<=0);
  let schBtn=canApplySch?`<button class="pri" onclick="applyScholarship()">🎓 ${info.name} လျှောက်မယ် · ${diffStars(info.diff)}</button>`:"";
  let schLine=b.sc?`<br>🎓 ${S.scholName||info.name}${S.scholUni?" · "+S.scholUni:""}${S.schol?` · ${BN(S.scholLeft||0)} နှစ်ကျန် · နေထိုင်စရိတ် ${K(S.scholStipend||info.stipend)}/နှစ်`:(S.scholUni?" · ကာလပြီး":" · မလျှောက်ရသေး")}`:"";
  return `<div class="c"><b>🌏 ${b.d}မှာ နေနေတယ်</b><br>နေတာ ${BN(b.n)} နှစ်ရှိပြီ · မိသားစု ${b.fam?"အတူနေတယ်":"မြန်မာပြည်မှာ ကျန်ခဲ့တယ်"}${schLine}</div>`
    +schBtn
    +`<button onclick="rmt(0)">📞 မိသားစုကို ဗီဒီယိုခေါ်မယ်</button><button onclick="rmt(1)">💸 မိသားစုဆီ ငွေလွှဲမယ် (၃သိန်း)</button>`+(fm&&!b.fam?`<button onclick="fv()">👪 မိသားစုကို ခေါ်မယ် (ဗီဇာ + ၅သိန်း)</button>`:"")+`<button onclick="ret()">🏠 မြန်မာပြည် ပြန်လာမယ်</button>`+(b.n>=5?`<button onclick="cit()">🛂 ${b.d} နိုင်ငံသားခံယူမယ် (ဂိမ်းပြီးမယ်)</button>`:`<small>နိုင်ငံသားခံယူခွင့်က ၅ နှစ်နေပြီးမှ ရမယ်</small>`)
}
function rmt(t){use(()=>{let v=t?8:6;S.kids.forEach(k=>k.rel=cl(k.rel+v));S.sr=cl(S.sr+v);(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+v)));return t?{m:-300,s:1}:{s:2}},t?"မိသားစုဆီ ငွေလွှဲ":"ဗီဒီယိုခေါ်")}
function fv(){if(S.m<500)return alert("ငွေမလောက်ဘူး");S.m-=500;let c=60+(S.ab.t=="w"?10:0)+(S.deg?10:0);if(R(100)<c){S.ab.fam=1;sfx("levelup");lg("👪 မိသားစုဗီဇာ ရလို့ အတူနေရပြီ။","r")}else{sfx("bad");lg("❌ မိသားစုဗီဇာ ကျသွားတယ်။","r")}view()}
function ret(){S.ab=null;S.schol=0;S.scholLeft=0;S.rt=1;if(S.job&&S.job.abroad)S.job=null;sfx("good");lg(`🏠 မြန်မာပြည် ပြန်ရောက်ပြီ (${ap({s:5})})။`,"r");view()}
function cit(){S.end=1;S.endingType="citizenship";S.deathCause="";S.kids=[];sfx("levelup");lg("🌏 နိုင်ငံခြားမှာ နိုင်ငံသား ခံယူလိုက်ပြီ။","r");view();showEndPopup()}

const HB={smoke:["ဆေးလိပ်သောက်ဖို့",{h:-2,m:-120},"ဆေးလိပ်"],alc:["အရက်သောက်ဖို့",{h:-2,s:-1,m:-200},"အရက်"],gam:["ကံစမ်းမဲ/လောင်းကစားလုပ်ဖို့",{m:-400,s:-1},"လောင်းကစား"],drug:["မူးယစ်ဆေးသုံးဖို့",{h:-5,m:-500,s:-3},"မူးယစ်ဆေး"]};
function habEv(){let ks=Object.keys(HB).filter(k=>!S.hb[k]);if(!ks.length)return null;let k=ks[R(ks.length)],h=HB[k];return {t:`သူငယ်ချင်း/အသိုင်းအဝိုင်းက ${h[0]} တိုက်တွန်းနေတယ်။`,o:[["ငြင်းပြီး ရှောင်မယ်",{s:2}],["စမ်းကြည့်မယ်",()=>{S.hb[k]=1;if(k=="drug"){S.k++;S.badHistory=(S.badHistory||0)+1}return{s:1}}]]}}
const DZ=[
  ["ရာသီတုပ်ကွေး (အဖျားတက်ခြင်း)","a",()=>1,0.08,2],
  ["အစာအဆိပ်သင့်ခြင်း (ဝမ်းလျှောခြင်း)","a",()=>1,0.07,2],
  ["သွေးလွန်တုပ်ကွေး","a",()=>S.y>=1970,0.18,3],
  ["ငှက်ဖျားရောဂါ","a",()=>S.rg>0,0.14,3],
  ["အစာအိမ်ရောင်ရမ်းခြင်း (Gastritis)","a",()=>S.a>=16,0.12,2],
  ["တီဘီရောဂါ (ဆေး ၆ လ ပုံမှန်သောက်ရန်)","a",()=>S.a>=12&&S.h<55,0.28,5],
  ["သွေးတိုးရောဂါ","c",()=>S.a>=38&&R(100)<18+(S.dt<-2?15:0)-(S.dt>3?10:0)+(S.hb.smoke?8:0)],
  ["ဆီးချိုရောဂါ","c",()=>S.a>=38&&R(100)<15+(S.dt<-2?18:0)-(S.dt>3?10:0)],
  ["အသည်းအဆီဖုံး/အသည်းရောဂါ","c",()=>S.hb.alc&&S.a>=32],
  ["နာတာရှည် အဆုတ်ရောဂါ","c",()=>S.hb.smoke&&S.a>=40],
  ["နှလုံးသွေးကြောရောဂါ","c",()=>S.a>=52&&R(100)<14],
  ["ကျောက်ကပ်ရောဂါ","c",()=>S.a>=55&&R(100)<8]
];
function dis(){
  S.cz=S.cz||{};
  let L=DZ.filter(d=>(d[1]=="a"||S.cz[d[0]]===undefined)&&d[2]());
  if(!L.length)return null;
  let d=L[R(L.length)],n=d[0],cost=+(d[3]*econBench().sal).toFixed(3);
  if(d[1]=="a")return {t:`🤒 ${n} ဖြစ်နေလို့ နေမကောင်း ဖြစ်နေတယ်။`,o:[
    ["ဆေးခန်းပြပြီး ဆေးသေချာသောက်မယ်",()=>{return {h:-1,m:-cost,s:1}}],
    ["ဆေးရုံတက်ပြီး သေချာကုသမယ်",()=>{hospitalize(n,"minor");return {h:2,m:-cost}}],
    ["အိမ်မှာပဲ အနားယူပြီး ကြည့်မယ်",()=>{let severe=R(100)<d[4]*4;if(severe){S.lastDisease=n;S.lastDiseaseYear=S.y}return severe?{h:-16,m:-(cost*2.5)}:{h:-4}}]
  ]};
  return {t:`🩺 ဆေးစစ်ချက်အရ ${n} စတင်တွေ့ရှိရတယ်။`,o:[
    ["ဆရာဝန်ညွှန်ကြားချက်အတိုင်း ပုံမှန်ဆေးသောက်မယ်",()=>{S.cz[n]=1;return{m:-cost,h:1,s:1}}],
    ["အစားအသောက်နဲ့ လေ့ကျင့်ခန်းပဲ အရင်ပြင်မယ်",()=>{S.cz[n]=0;return{w:1,h:-2}}]
  ]};
}

function upkeep(){
  soc();eduYear();
  if(S.a==16){mv(Math.round(S.fw*.05),"မိသားစုပေးငွေ");lg("💰 အသက် ၁၆ ပြည့်ပြီ - ကိုယ့်ဘာသာ ငွေစကိုင်ရပြီ။","r")}
  if(S.fw<0)S.fw=0;if(S.gold)S.gold=Math.round(S.gold*1.03);if(S.car)mv(-+(econBench().sal*0.06).toFixed(3),"ကားထိန်းသိမ်းစရိတ် (တစ်နှစ်စာ)","သွားလာရေး");
  for(let k in S.hb)if(S.hb[k])lg(`🚬 ${HB[k][2]} ကြောင့် စရိတ်ကုန်ပြီး ကျန်းမာရေး ထိခိုက်နေတယ် (${ap(HB[k][1])})`,"r");
  for(let n in S.cz){if(S.cz[n]){ap({m:-100*12});lg(`🩺 ${n} - ဆေးသောက်ပြီး ထိန်းထားတယ်။`)}else{S.lastDisease=n;S.lastDiseaseYear=S.y;lg(`🩺 ${n} - မကုဘဲ ထားလို့ ပိုဆိုးလာတယ် (${ap({h:-3})})`,"r");if(R(100)<4){S.h=cl(S.h-25,METER_CAP);lg(`⚠️ ${n} ပြင်းထန်လာပြီ။`,"r")}}}
  if(S.pa&&!S.pp&&S.y>=S.pa+S.pd){S.pp=1;S.pe=S.y+5;lg("🛂 ပတ်စပို့ ထွက်လာပြီ။","r")}
  if(S.ab){let b=S.ab;b.n++;ap({s:-1,w:1});if(S.pp&&!ppv())ap({s:-2});if(b.fam)mv(-Math.round(450*EM()),"မိသားစု နိုင်ငံခြားနေထိုင်စရိတ်");S.kids.forEach(k=>k.rel=cl(k.rel-(b.fam?0:4)));S.sr=cl(S.sr-(b.fam?0:4));(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel-2)));lg(`🌏 ${b.d}မှာ နေနေတာ ${BN(b.n)} နှစ်ရှိပြီ`)}
  if(S.healthIns)mv(-HI_COST(),"ကျန်းမာရေးအာမခံ ပရီမီယံ","အခြားစရိတ်");
  taxes();
}

E.push({a:[18,80],wt:2,c:()=>S.ab,t:"နိုင်ငံခြားမှာ မိသားစုကို အရမ်းလွမ်းနေမိတယ်။",o:[["မိသားစုဆီ ငွေလွှဲပြီး ဖုန်းဆက်မယ်",()=>{(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+8)));return{m:-500,s:2}}],["သည်းခံပြီး အလုပ်ဆက်လုပ်မယ်",{s:-3}]]});

E.push(
 {a:[18,60],wt:2,fun:true,t:"လူနာက မင်းကို ဆရာဝန်မဟုတ်ဘဲ ဆံပင်ညှပ်ဆရာလို့ မှားခေါ်ပြီး 'ဘာပုံ လိုချင်လဲ' လို့ မေးနေတယ်။",c:()=>S.job&&S.job.cid===0,o:[["ရယ်ပြီး ရှင်းပြမယ်",{s:3,w:1},"ဆေးခန်းထဲမှာ ရယ်သံပါသွားတယ်။"],["တည်ငြိမ်စွာ ပြန်ပြောမယ်",{s:1,f:1}]]},
 {a:[22,60],fun:true,t:"မင်းရေးထားတဲ့ အင်ဂျင်နီယာ ပုံစံက လက်ဖက်ရည်ခွက်ထဲ မျောသွားလို့ လုပ်ဖော်ကိုင်ဖက်က 'မျောတာတောင် တည်ငြိမ်တယ်' လို့ ပြောတယ်။",c:()=>S.job&&S.job.cid===1,o:[["စာရွက်အသစ် ပြန်ရေးမယ်",{w:2}],["လက်ဖက်ရည်ကို သောက်လိုက်မယ်",{s:2,m:-60},"အစီအစဉ်က သောက်သူဆီ ရောက်သွားတယ်။"]]},
 {a:[18,60],fun:true,t:"ကျောင်းသားတစ်ယောက်က စာမေးပွဲမှာ မင်းနာမည်ကို မှားရေးပြီး 'ဆရာမ ကျေးဇူးတင်ပါတယ်' လို့ ဆရာ့အမည်နဲ့ ပြန်ရေးထားတယ်။",c:()=>S.job&&(S.job.cid===2||S.job.cid===3),o:[["ဟားဟားပြီး ဒီအမှားကို သင်ခန်းစာလုပ်မယ်",{s:3,w:1}],["စိတ်ဆိုးပြီး ပြန်ပြင်ခိုင်းမယ်",{s:-2}]]},
 {a:[18,60],fun:true,t:"ရုံးက ဖိုင်တွဲ ၁၂ ခု တောင်းတယ်။ မင်းမှာ ၁၁ ခုပဲ ရှိလို့ နောက်ဆုံးဖိုင်ကို ကိုယ့်အမည်နဲ့ ပြန်ဖန်တီးလိုက်မယ်။",c:()=>S.job&&[4,5,29,30].includes(S.job.cid),o:[["ရိုးသားစွာ ကျန်တာ နောက်နေ့ပို့မယ်",{s:2,f:1}],["ဖန်တီးလိုက်မယ်",{m:180,c:1,s:-2},"စာရွက်တွေက မင်းကိုယ်တိုင်ပဲ ထောက်ခံနေတယ်။"]]},
 {a:[18,60],fun:true,t:"Server ပြန်ဖွင့်ဖို့ မေ့နေတုန်း ကိုယ့်ကွန်ပျူတာကို ငုံ့ကြည့်ပြီး 'ဘာလို့ မရသလဲ' လို့ မေးနေမိတယ်။",c:()=>S.job&&S.job.cid===11,o:[["သိသွားပြီး ပြန်ဖွင့်မယ်",{w:2,s:2}],["ကော်ဖီ တစ်ခွက် ထပ်သောက်မယ်",{s:1,m:-80}]]},
 {a:[18,60],fun:true,t:"ဟင်းချိုထဲ ဆား လက်ဖက်ရည်ဇွန်းနဲ့ ထည့်မိလို့ အရသာက ပင်လယ်ထက် ငန်သွားတယ်။",c:()=>S.job&&S.job.cid===15,o:[["ရယ်ပြီး အသစ်ပြန်ချက်မယ်",{s:2,w:1,m:-120}],["ဖောက်သည်ကို 'အထူးငန်ဟင်း' လို့ ပြောမယ်",{s:-2,f:-1,m:100},"ဖောက်သည်က ရေ ၃ ခွက် တောင်းသွားတယ်။"]]},
 {a:[18,65],fun:true,t:"အရောင်းပွဲမှာ ဈေးညှိနေတုန်း ကိုယ်ကိုယ်တိုင် စျေးလျှော့ပြီး ဖောက်သည်ကို ပိုပေးလိုက်မိတယ်။",c:()=>S.job&&(S.job.cid===17||S.job.cid===18),o:[["ရယ်ပြီး သဘောတူမယ်",{s:2,m:-100}],["ပြန်ညှိမယ်",{w:1,m:120}]]},
 {a:[18,60],fun:true,t:"အိမ်ခြံမြေ ဖောက်သည်က 'အိမ်က မင်းလို ရိုးသားတယ်' လို့ ပြောပြီး ကော်မရှင်ကို လက်နဲ့ ရေတွက်ပြလိုက်တယ်။",c:()=>S.job&&S.job.cid===21,o:[["ကျေးဇူးတင်ပြီး လက်ခံမယ်",{s:2,m:240}],["စာချုပ်နဲ့ တရားဝင်မယ်",{w:1,f:2}]]},
 {a:[18,55],fun:true,t:"လေယာဉ်မှာ ခရီးသည်က မင်းကို လမ်းပြမေးတယ်။ မင်းက တောင်ပံကို ညွှန်းပြီး 'အဲဒီဘက်က ရန်ကုန်' လို့ ပြောမိတယ်။",c:()=>S.job&&S.job.cid===24,o:[["ရှင်းပြပြီး စာအုပ်ပြမယ်",{s:2,w:1}],["တိတ်တိတ်လေး ပြုံးလိုက်မယ်",{s:-1}]]},
 {a:[18,65],fun:true,t:"ဖောက်သည်က ပစ္စည်းပြန်လိုချင်တယ်ဆိုပြီး မင်းဆိုင်ရဲ့ လက်ခုပ်သံကိုပါ 'အထုပ်ထဲ ထည့်ပေးပါ' လို့ ပြောတယ်။",c:()=>S.job&&S.job.b,o:[["ရယ်ပြီး လက်ခုပ်လေး ပေးလိုက်မယ်",{s:3,f:1},"sitcom ထဲက လို အခန်းတစ်ခန်း ဖြစ်သွားတယ်။"],["တရားဝင် ပြန်အမ်းမယ်",{m:-150,w:1}]]},
 {a:[16,35],wt:2,fun:true,t:"အွန်လိုင်းအစည်းအဝေးမှာ မိုက်ခရိုဖွင့်ထားမိပြီး ကိုယ့်အကြောင်း ညည်းသံက လူအားလုံးကြားသွားတယ်။",c:()=>S.y>=2012,o:[["'မျှဝေတာပါ' လို့ ရယ်လိုက်မယ်",{s:3,f:1}],["ချက်ချင်း မိုက်ခရိုပိတ်မယ်",{s:-2,w:1}]]},
 {a:[18,55],wt:2,fun:true,t:"အိမ်ထောင်ဖက်က မင်းရဲ့ ငွေစာရင်းကို 'ဘတ်ဂျက်' လို့ ခေါ်ပြီး မင်းရဲ့ ကိုယ်ပိုင်အသုံးစရိတ်ကို 'အနုပညာ' လို့ ခေါ်တယ်။",c:()=>S.mar&&S.pt,o:[["အနုပညာကို လျှော့မယ်",{s:2,m:120}],["ဘတ်ဂျက်ကို ထိပ်ဆုံးကနေ ပြန်ရေးမယ်",{s:-1,w:1,m:-100},"နှစ်ယောက်စလုံး စာရင်းကိုင်ဖြစ်သွားတယ်။"]]},
 {a:[20,50],fun:true,t:"ကလေးက မင်းရဲ့ တက္ကသိုလ်ဘွဲ့လက်မှတ်ကို ပန်းချီစာရွက်လို့ သုံးပြီး နေရာတွေ ဆွဲထားတယ်။",c:()=>S.kids.length>0,o:[["ပြုံးပြီး အနုပညာသမားလို့ ခေါ်မယ်",{s:3,w:1}],["စာရွက်အသစ် တောင်းမယ်",{s:-1,m:-80}]]},
 {a:[16,40],fun:true,t:"ဈေးထဲ ရောက်မှ ပိုက်ဆံအိတ် အိမ်မှာ ကျန်နေတာ သိသွားတယ်။ ဈေးသည်က 'ချစ်စရာကတော့ ရှိတယ်' လို့ ပြောတယ်။",c:()=>S.m<1500,o:[["ပြန်လာပြီး ယူမယ်",{s:1,h:-1}],["ဈေးသည်ဆီက အကြွေးတောင်းမယ်",{m:80,f:-1,s:-1},"အကြွေးက ချစ်စရာမဟုတ်ဘူး။"]]},
 {a:[18,45],fun:true,t:"လျှောက်လွှာ ၂၀ ပို့လိုက်ရာ ၁၉ ခုက auto-reply ပြန်လာပြီး တစ်ခုကတော့ 'မင်းကို ကျွန်တော်တို့ ရှာနေတယ်' လို့ ပြန်လာတယ်။",c:()=>!S.job&&S.a>=18,o:[["ခေါ်ဆိုမှုကို လက်ခံမယ်",{s:3,w:1,m:300}],["နောက်တစ်ခါ ထပ်လျှောက်မယ်",{w:2,s:-1}]]},
 {a:[18,60],fun:true,t:"နိုင်ငံခြားမှာ မြန်မာ့လက်ဖက်ရည် ချက်မယ်ဆိုပြီး မီးဖိုချောင်က မီးခိုးနံ့ တက်လာတယ်။ အိမ်ရှင်က 'ဒါက အနံ့သစ်လား' လို့ မေးတယ်။",c:()=>!!S.ab,o:[["ပြုံးပြီး မြန်မာ့အနံ့လို့ ပြောမယ်",{s:3,f:1}],["ပြတင်းပေါက်ဖွင့်ပြီး ရှင်းမယ်",{s:1,m:-100}]]},
 {a:[60,95],fun:true,t:"မြေးက မင်းကို 'အဘိုး/အဘွား' လို့ ခေါ်တာ မကြိုက်သေးလို့ 'ကို/မ' လို့ ပြန်ခေါ်ခိုင်းတယ်။",c:()=>S.a>=60,o:[["ရယ်ပြီး ခေါ်ခိုင်းတာ လိုက်မယ်",{s:4,f:1},"မြေးက မင်းကို နာမည်နဲ့ပဲ ခေါ်တော့တယ်။"],["ဆိုးဆိုးဝါးဝါး ငြင်းမယ်",{s:-2}]]},
  {a:[18,70],wt:2,fun:true,t:"မိသားစု ဓာတ်ပုံတစ်ပုံမှာ မင်းက မျက်လုံးဖွင့်ထားပေမယ့် လူအားလုံးက မင်းကို 'အိပ်နေတာ' လို့ ပြောကြတယ်။",c:()=>S.kids.length||S.mar,o:[["ဓာတ်ပုံကို အသစ်ပြန်ရိုက်မယ်",{s:2,m:-80}],["ဒါက ကိုယ့်ပုံစံလို့ ပြောမယ်",{s:3,l:1},"sitcom ပုံစံ ဓာတ်ပုံ ဖြစ်သွားတယ်။"]]},
  {a:[16,70],wt:2,fun:true,t:"ရိုးရာပွဲမှာ မင်းရဲ့ တိုင်းရင်းသားဝတ်စုံက လူအားလုံးထက် ပိုထင်ရှားနေတယ်။ တစ်ယောက်က 'ဒါ မင်းရဲ့ အမှတ်တံဆိပ်လား' လို့ မေးတယ်။",c:()=>!!ETH_WEAR[S.e],o:[["ဟုတ်တယ်လို့ ဂုဏ်ယူပြောမယ်",{s:4,f:2},"ရိုးရာဝတ်စုံက ဓာတ်ပုံတော်တော်များများမှာ ပါသွားတယ်။"],["ခေတ်ပေါ် ပြောင်းဝတ်မယ်",{l:2,s:-1}]]},
  {a:[18,60],fun:true,t:"ကျောင်းသားက 'ဆရာရဲ့ အင်္ဂလိပ် အသံထွက်က ရုပ်ရှင်ထဲကလိုပဲ' လို့ ပြောတယ်။ မင်းက ရယ်မိပြီး နောက်တစ်ကြောင်း သင်ပြမယ်။",c:()=>teachableLangs().length,o:[["ကျောင်းသားကို ချီးကျူးပြီး ဆက်သင်မယ်",{s:3,f:2,m:260}],["မျက်နှာထားတည်ငြိမ်အောင် ကြိုးစားမယ်",{w:1,s:1}]]},
  {a:[18,60],fun:true,t:"အာမခံကုမ္ပဏီက မင်းကို 'ဘေးကင်းရေး သတိပေးချက်' ပို့လာတယ်။ မင်းက လက်ဖက်ရည်ခွက်ကိုပါ အာမခံထားလား မေးမိတယ်။",c:()=>!!S.healthIns,o:[["လက်ဖက်ရည်ခွက်ပါ ထည့်လိုက်မယ်",{s:3,m:-80}],["မေးမှုကို တိတ်တိတ်ဖျက်မယ်",{s:1,w:1}]]},
  {a:[18,80],fun:true,t:"ဆေးရုံက ဆင်းပြီးနောက် မင်းက ဆရာဝန်ပြောတဲ့ 'နားယူပါ' ဆိုတဲ့ စကားကို အလုပ်ခွင်မှာ ထပ်ပြောမိတယ်။ လူအားလုံး ရယ်ကြတယ်။",c:()=>(S.hospCount||0)>0,o:[["ရယ်ပြီး ရက်ချိန်းယူမယ်",{s:4,h:2}],["တိတ်တိတ်နေမယ်",{s:-1,h:1}]]},
  {a:[16,60],fun:true,t:"တရားထိုင်ရင်း ဖုန်းမြည်လာလို့ မင်းက 'ခေါ်ဆိုသူက စိတ်တည်ငြိမ်ချင်တာလား' လို့ ပြန်မေးမိတယ်။",c:()=>S.dep||(S.medYear||0)>0,o:[["ပြုံးပြီး ဖုန်းပြန်ခေါ်မယ်",{s:3}],["ဖုန်းပိတ်ပြီး ဆက်ထိုင်မယ်",{s:2,w:1}]]}
);

const NEWS=[
  ["n1",1920,1947,"ရန်ကုန်နှင့် နယ်မြို့များတွင် လမ်းပန်းဆက်သွယ်ရေးနှင့် ကုန်စည်စီးဆင်းမှု အပြောင်းအလဲများ ရှိနေသည်။",{m:-60},0],
  ["n2",1920,1947,"ကျေးလက်စိုက်ပျိုးရေးလုပ်ငန်းများတွင် မိုးလေဝသအပေါ် မှီခိုနေရပြီး အထွက်နှုန်း ကွာခြားနေသည်။",{s:-1},0],
  ["n3",1925,1947,"မြို့ပြစာသင်ကျောင်းနှင့် စာပေအသင်းများတွင် ခေတ်ပညာရေးအပေါ် စိတ်ဝင်စားမှု တိုးလာသည်။",{w:2},6],
  ["n4",1948,1961,"လွတ်လပ်ရေးရပြီးနောက် နိုင်ငံပြန်လည်ထူထောင်ရေးနှင့် ပညာရေးကဏ္ဍ ကြိုးပမ်းမှုများ ရှိနေသည်။",{s:2,w:1},6],
  ["n5",1948,1961,"မြို့ပြနှင့် ကျေးလက်အကြား ကုန်သွယ်ရေးလမ်းကြောင်းများ ပြန်လည်ဖွင့်လှစ်လာသည်။",{m:80},16],
  ["n6",1962,1987,"စီးပွားရေးစနစ်ပြောင်းလဲမှုကြောင့် ကုန်ပစ္စည်းအချို့ ရှားပါးပြီး တန်းစီဝယ်ယူရမှုများ ရှိနေသည်။",{m:-80,s:-2},0],
  ["n7",1962,1987,"စာတတ်မြောက်ရေးနှင့် အခြေခံပညာသင်ကြားရေး လှုပ်ရှားမှုများ ဆက်လက်ဆောင်ရွက်နေသည်။",{w:2},6],
  ["n8",1988,2010,"ဆက်သွယ်ရေးနှင့် နိုင်ငံတကာအချက်အလက် ရရှိမှု အကန့်အသတ်များအကြား လူငယ်များ ကိုယ်ပိုင်လေ့လာနေကြသည်။",{w:1,s:-1},10],
  ["n9",1995,2010,"ပုဂ္ဂလိကကျူရှင်နှင့် ဘာသာစကားသင်တန်းများ မြို့ကြီးများတွင် ပိုမိုများပြားလာသည်။",{w:2},12],
  ["n10",2011,2020,"မိုဘိုင်းဖုန်းနှင့် အင်တာနက်အသုံးပြုမှု ကျယ်ပြန့်လာပြီး သတင်းအချက်အလက် ပိုမိုမြန်ဆန်လာသည်။",{w:2,s:1},8],
  ["n11",2012,2020,"ခရီးသွားလာမှုနှင့် စီးပွားရေးကဏ္ဍသစ်များ ဖွံ့ဖြိုးလာပြီး အလုပ်အကိုင်အခွင့်အလမ်း တိုးလာသည်။",{m:120},16],
  ["n12",2021,2029,"ကုန်ဈေးနှုန်းနှင့် ငွေကြေးဖောင်းပွမှုကြောင့် အိမ်ထောင်စုအသုံးစရိတ်များ ပိုမိုဖိအားများလာသည်။",{m:-150,s:-2},0],
  ["n13",2021,2029,"အွန်လိုင်းပညာရေး၊ Remote အလုပ်နှင့် ဒစ်ဂျစ်တယ်ဝန်ဆောင်မှုများ တွင်ကျယ်လာသည်။",{w:2},14],
  ["n14",2030,2400,"ပညာရေးနှင့် ကျွမ်းကျင်မှုအခြေပြု အလုပ်အကိုင်ကဏ္ဍများ တိုးတက်လာပြီး မျှော်လင့်ချက်သစ်များ ပေါ်လာသည်။",{w:2,s:2,m:120},12]
];

NEWS.push(
  ["n15",1920,1947,"ရထားလမ်းနှင့် ရေလမ်းကြောင်းများကြောင့် ဆန်စပါးနှင့် ကုန်စည်များ မြို့ကြီးများဆီ ပိုမိုရောက်ရှိလာသည်။",{m:60},0],
  ["n16",1925,1947,"မြို့ကြီးများတွင် ရုပ်ရှင်ရုံနှင့် ပွဲတော်များ ပိုမိုစည်ကားလာပြီး လူငယ်များ အပန်းဖြေရန် နေရာပိုရလာသည်။",{s:1},8],
  ["n17",1930,1947,"ရေဒီယို ကြားနာသူများ တိုးလာပြီး သတင်းနှင့် သီချင်းများ အိမ်တွင်းသို့ ရောက်ရှိလာသည်။",{w:1},6],
  ["n18",1920,1947,"မိုးဦးကျပြီးနောက် လယ်သမားများ ထွန်ယက်စိုက်ပျိုးရေး စတင်ကြသဖြင့် ရွာများ အလုပ်များလာသည်။",{s:1},0],
  ["n19",1920,1947,"အဆင့်မြင့်ပညာသင်ယူရန် ရန်ကုန်သို့ သွားရောက်သူများ တိုးလာသည်။",{w:1},14],
  ["n20",1948,1961,"ဆက်သွယ်ရေးနှင့် ပို့ဆောင်ရေးလမ်းကြောင်းများ တဖြည်းဖြည်း ပြန်လည်ကောင်းမွန်လာသည်။",{m:60},0],
  ["n21",1948,1961,"မြို့နှင့်ရွာတွင် စာကြည့်တိုက်နှင့် စာအုပ်ဆိုင်များ ပိုမိုဖွင့်လှစ်လာသည်။",{w:1},8],
  ["n22",1948,1987,"ပွဲတော်ရာသီတွင် ရုပ်ရှင်နှင့် ဂီတပွဲများ ပြန်လည်စည်ကားလာသည်။",{s:1},4],
  ["n23",1962,1987,"ရေဒီယိုနှင့် သတင်းစာတို့မှတစ်ဆင့် နေ့စဉ်သတင်းများ ကြားသိရသည်။",{w:1},8],
  ["n24",1962,2010,"ကျောင်းသူကျောင်းသားများ စာမေးပွဲရလဒ်ကို စိတ်လှုပ်ရှားစွာ စောင့်မျှော်နေကြသည်။",{s:-1},10],
  ["n25",1920,2400,"ရပ်ကွက်ထဲရှိ ဈေးသည်များနှင့် လက်ဖက်ရည်ဆိုင်များ နေ့စဉ်စည်ကားနေဆဲဖြစ်သည်။",{s:1},0],
  ["n26",1962,2010,"ကုန်ဈေးနှုန်း အတက်အကျကြောင့် ငွေကြေးသုံးစွဲရာတွင် ဂရုတစိုက် စီစဉ်ရသည်။",{m:-50},16],
  ["n27",1988,2010,"ဗီဒီယိုနှင့် ရုပ်သံအစီအစဉ်များ မြို့ပြတွင် ပိုမိုရေပန်းစားလာသည်။",{s:1},6],
  ["n28",1995,2010,"ကွန်ပျူတာနှင့် အင်္ဂလိပ်စာသင်တန်းများကို လူငယ်များ စိတ်ဝင်တစား တက်ရောက်ကြသည်။",{w:2},12],
  ["n29",1988,2010,"ဆိုင်ကယ်နှင့် ကားအသုံးပြုမှု တိုးလာပြီး လမ်းပန်းဆက်သွယ်ရေး လျင်မြန်လာသည်။",{m:70},18],
  ["n30",2000,2012,"မိုဘိုင်းဖုန်း SIM ကတ်ဈေးနှုန်း မြင့်သော်လည်း ဖုန်းသုံးလိုသူများ အားထုတ်ရှာဖွေကြသည်။",{w:1},14],
  ["n31",2013,2020,"SIM ကတ်ဈေးနှုန်း သက်သာလာပြီး ဖုန်းသုံးစွဲသူ အလျင်အမြန် တိုးလာသည်။",{w:2},8],
  ["n32",2012,2400,"Facebook၊ Viber စသည့် အက်ပ်များဖြင့် မိသားစုနှင့် မိတ်ဆွေများ ဆက်သွယ်ရာ လွယ်ကူလာသည်။",{s:2},10],
  ["n33",2016,2400,"မိုဘိုင်းငွေပေးချေမှုနှင့် အွန်လိုင်းဈေးဝယ်မှု ရေပန်းစားလာသည်။",{m:80},16],
  ["n34",2012,2019,"ခရီးသွားလုပ်ငန်းနှင့် စားသောက်ဆိုင်များ တိုးပွားလာပြီး လုပ်ငန်းသစ်များ ပေါ်ပေါက်လာသည်။",{m:100},16],
  ["n35",2021,2400,"လျှပ်စစ်မီး ပြတ်တောက်မှုများကြောင့် မိသားစုအများစု နေ့စဉ်အစီအစဉ်ကို ပြန်လည်ချိန်ညှိရသည်။",{s:-1},0],
  ["n36",2021,2400,"အွန်လိုင်းငွေလွှဲခြင်းနှင့် e-wallet အသုံးပြုမှု ပိုမိုကျယ်ပြန့်လာသည်။",{w:1},14],
  ["n37",2030,2400,"ဒစ်ဂျစ်တယ်ကျွမ်းကျင်မှု လိုအပ်လာပြီး သင်ကြားရေးပုံစံများ ပြောင်းလဲလာသည်။",{w:2},12],
  ["n38",2030,2400,"ကျန်းမာရေးစောင့်ရှောက်မှုနည်းပညာ တိုးတက်လာသဖြင့် အသက်ရှည်ရှည်နေနိုင်ရန် မျှော်လင့်ချက် ပိုရှိလာသည်။",{h:1},0],
  ["n39",1920,2400,"မိုးရာသီကူးပြောင်းချိန်တွင် ကျန်းမာရေးကို ဂရုစိုက်ရန် ရပ်ရွာတွင် သတိပေးသံများ ကြားရသည်။",{h:-1},0],
  ["n40",1920,2400,"ရပ်ရွာလူထုက ကျောင်းနှင့် ဘုန်းကြီးကျောင်း ပြုပြင်ရေးကို စုပေါင်းကူညီကြသည်။",{s:1},0]
);

const MOM=[
 /* ---- ကလေးဘဝ ---- */
 {i:"m01",a:[1,5],ic:"🧑",tg:"ကလေးဘဝ",t:()=>"ပထမဆုံး လမ်းလျှောက်နိုင်လာတယ်။ အိမ်သားအားလုံး လက်ခုပ်တီးပြီး အားပေးကြတယ်။",fx:{s:1}},
 {i:"m02",a:[1,4],ic:"🧑",tg:"ကလေးဘဝ",t:()=>"ပထမဆုံး စကားလုံးလေး ပြောနိုင်လာတယ်။ ပတ်ဝန်းကျင်က အားလုံး ပျော်ရွှင်ကြတယ်။",fx:{w:1}},
 {i:"m03",a:[0,6],f:1,ic:"👪",tg:"မိသားစု",c:()=>(S.par||[]).some(p=>p.al),t:()=>"အိပ်ခါနီး မိခင်ရဲ့ သီချင်းသံကို နားထောင်ရင်း အိပ်ပျော်သွားတယ်။",fx:{s:1}},
 {i:"m04",a:[2,6],ic:"🧑",tg:"ကလေးဘဝ",t:()=>"အိမ်ရှေ့ကြက်ကလေးတွေနောက် လိုက်ပြေးရင်း လဲကျပေမဲ့ ပြုံးပြုံးလေး ပြန်ထတယ်။",fx:{h:1}},
 {i:"m05",a:[0,7],f:1,ic:"👪",tg:"မိသားစု",c:()=>(S.par||[]).some(p=>p.al),t:()=>"ဖျားနာလို့ တစ်ရက်နှစ်ရက် အိပ်ရာထဲမှာနေရတယ်။ မိဘတွေ ညလုံးပေါက် စောင့်ပေးတယ်။",fx:{h:-1,s:1}},
 {i:"m06",a:[3,8],ic:"🌱",tg:"ကလေးဘဝ",t:()=>"ဘေးအိမ်က အဘွားကြီးက ပုံပြင်ပြပေးတယ်။ ဇာတ်ကောင်တွေကို စိတ်ကူးထဲ မြင်ယောင်နေမိတယ်။",fx:{w:1}},
 /* ---- ကျောင်းနှင့် ကစားနည်း ---- */
 {i:"m07",a:[6,13],ic:"🎒",tg:"ကျောင်း",c:()=>!S.dr,t:()=>"ဆရာမက မင်းရဲ့ လက်ရေးလှတာကို အားလုံးရှေ့မှာ ချီးကျူးတယ်။",fx:{w:1,s:1}},
 {i:"m08",a:[8,18],ic:"🎒",tg:"ကျောင်း",c:()=>!S.dr,t:()=>"စာမေးပွဲမတိုင်ခင် ညနေတွေမှာ စာကျက်ရင်း မျက်လုံးတွေ ကျလာတယ်။ ဒါပေမဲ့ ဆက်ကြိုးစားလိုက်တယ်။",fx:{w:1,h:-1}},
 {i:"m09",a:[6,14],ic:"🧑",tg:"သူငယ်ချင်း",c:()=>!S.dr,t:()=>"ကျောင်းနားက ဈေးသည်ဦးလေးရဲ့ မုန့်ကို သူငယ်ချင်းတွေနဲ့ ခွဲစားတယ်။ အရသာကို အခုထိ မှတ်မိနေတယ်။",fx:{s:1}},
 {i:"m10",a:[7,16],ic:"🧑",tg:"ကစားပွဲ",t:()=>"ခြင်းလုံးကစားရင်း ပထမဆုံးအကြိမ် အဆက်မပြတ် ကန်နိုင်လာတယ်။ သူငယ်ချင်းတွေ ကျယ်ကျယ်ကြီး အားပေးတယ်။",fx:{h:1,s:1}},
 {i:"m11",a:[5,16],f:1,ic:"🎉",tg:"ပွဲတော်",c:()=>(S.par||[]).some(p=>p.al),t:()=>"ညပိုင်း အငြိမ့်ပွဲကို မိဘတွေနဲ့အတူ သွားကြည့်တယ်။ မီးရောင်တွေကို မမေ့နိုင်ဘူး။",fx:{s:2}},
 {i:"m12",a:[5,11],ic:"🧑",tg:"ကစားဖော်",t:()=>"မိုးရွာတဲ့နေ့ စက္ကူလှေလေးကို ရေစီးထဲ လွှတ်ကစားတယ်။ အဝတ်စိုပြီး အိမ်ပြန်ရောက်တော့ ဆူခံရတယ်။",fx:{s:1}},
 {i:"m13",a:[6,14],ic:"🧑",tg:"အိမ်ကူ",c:()=>S.birth&&S.birth.rg===1,t:()=>"ရေခပ်တာ၊ ထင်းကောက်တာတွေ အိမ်ကူလုပ်ရင်း ကိုယ်လက်ပိုခိုင်မာလာသလို ခံစားရတယ်။",fx:{h:1}},
 {i:"m14",a:[5,16],ic:"📻",tg:"ရေဒီယို",c:()=>S.y>=1935&&S.y<=1995,t:()=>"အိမ်နီးချင်းအိမ်က ရေဒီယိုကို ကလေးတွေ ဝိုင်းထိုင်နားထောင်ကြတယ်။",fx:{w:1}},
 {i:"m15",a:[5,16],ic:"🎬",tg:"တီဗွီ",c:()=>S.y>=1985&&S.y<=2010,t:()=>"အိမ်နီးချင်းအိမ်မှာ တီဗွီကြည့်ဖို့ ညနေတိုင်း စုရုံးကြတယ်။",fx:{s:1}},
 {i:"m16",a:[8,17],ic:"📱",tg:"ဂိမ်း",c:()=>S.y>=2005,t:()=>"ဂိမ်းဆော့ရင်း အချိန်ကုန်သွားတာ မသိလိုက်ဘူး။ မျက်လုံးနဲ့ ကျောပါ ညောင်းလာတယ်။",fx:{s:1,h:-1}},
 /* ---- ဆယ်ကျော်သက် ---- */
 {i:"m17",a:[12,18],ic:"🎒",tg:"ကျောင်း",c:()=>!S.dr,t:()=>"ကျောင်းက စာဆိုပြိုင်ပွဲ ဝင်ဖြစ်တယ်။ အမှတ်မရပေမဲ့ ဗဟုသုတတွေ တိုးလာတယ်။",fx:{w:2}},
 {i:"m18",a:[13,19],ic:"🧑",tg:"အတွေး",t:()=>"ကိုယ့်ဘဝမှာ ဘာဖြစ်ချင်တာလဲလို့ ညဘက် စဉ်းစားရင်း အိပ်မပျော်ဘူး။",fx:{w:1,s:-1}},
 {i:"m19",a:[14,20],ic:"🧑",tg:"နှလုံးသား",t:()=>"တစ်ယောက်ယောက်ကို ခိုးကြည့်မိတာ သူငယ်ချင်းက သိသွားပြီး စနောက်တယ်။",fx:{s:1}},
 {i:"m20",a:[13,19],ic:"💼",tg:"ပထမဆုံးဝင်ငွေ",t:()=>"ပထမဆုံး ကိုယ့်လက်နဲ့ ပိုက်ဆံရှာကြည့်တယ်။ ရတာနည်းပေမဲ့ ကိုယ့်ကိုယ်ကို ဂုဏ်ယူတယ်။",fx:{s:2}},
 {i:"m21",a:[11,18],ic:"🎒",tg:"ကျောင်း",c:()=>!S.dr,t:()=>"စာမေးပွဲရလဒ် မထင်သလောက် ညံ့နေလို့ စိတ်ညစ်တယ်။ ဒါပေမဲ့ ပြင်ကြိုးစားဖို့ ဆုံးဖြတ်လိုက်တယ်။",fx:{w:1,s:-1}},
 /* ---- အလုပ်ခွင် ---- */
 {i:"m22",a:[18,64],ic:"💼",tg:"အလုပ်",c:()=>S.job&&!S.job.b,t:()=>`${S.job.n} တာဝန်ကို အချိန်မီပြီးအောင် လုပ်နိုင်လို့ လုပ်ဖော်ကိုင်ဖက်တွေက ကျေးဇူးတင်တယ်။`,fx:{s:1,w:1}},
 {i:"m23",a:[18,64],ic:"💼",tg:"အလုပ်",c:()=>S.job&&!S.job.b,t:()=>"အလုပ်မှာ အဆင်မပြေတာလေးတွေ ကြုံပေမဲ့ စိတ်ရှည်ရှည်နဲ့ ဖြေရှင်းလိုက်တယ်။",fx:{w:1}},
 {i:"m24",a:[18,64],ic:"💼",tg:"အလုပ်",c:()=>S.job&&!S.job.b,t:()=>"အလုပ်ပြီးတာနဲ့ လက်ဖက်ရည်ဆိုင်မှာ လုပ်ဖော်ကိုင်ဖက်တွေနဲ့ ထိုင်ပြီး ရီမောကြတယ်။",fx:{s:2}},
 {i:"m25",a:[18,70],ic:"💼",tg:"လုပ်ငန်း",c:()=>S.job&&S.job.b,t:()=>`${S.job.n} ကို ဖောက်သည်တစ်ယောက်က သူငယ်ချင်းတွေကို ပြောပြပေးတယ်။ ဈေးကွက်အနည်းငယ် ကျယ်လာတယ်။`,fx:{s:1,w:1}},
 {i:"m26",a:[18,70],ic:"💼",tg:"လုပ်ငန်း",c:()=>S.job&&S.job.b,t:()=>"ကုန်ဈေးတက်လာလို့ တွက်ချက်ရတာ ပိုခက်လာတယ်။ ဒါပေမဲ့ ဈေးနှုန်းကို ညှိလိုက်တယ်။",fx:{w:1,s:-1}},
 {i:"m27",a:[18,59],ic:"🧑",tg:"အလုပ်ရှာဖွေ",c:()=>!S.job&&!S.ab,t:()=>"အလုပ်မရှိတဲ့နေ့တွေမှာ အနီးအနားက လူတွေကို အခွင့်အလမ်းမေးရင်း လမ်းလျှောက်ရတယ်။",fx:{s:-1,w:1}},
 {i:"m28",a:[18,75],ic:"🧑",tg:"ကျန်းမာရေး",t:()=>"မနက်စောစော လမ်းလျှောက်တာ အကျင့်ဖြစ်လာတယ်။ ကိုယ်လက်ပေါ့ပါးလာတယ်။",fx:{h:1}},
 {i:"m29",a:[16,80],ic:"🧑",tg:"စာဖတ်ခြင်း",t:()=>"ညဘက် စာအုပ်တစ်အုပ်ကို တစ်ထိုင်တည်း ဖတ်ပြီးသွားတယ်။ အတွေးအသစ်တွေ ပေါ်လာတယ်။",fx:{w:2}},
 {i:"m30",a:[10,90],ic:"🙏",tg:"ဘာသာရေး",c:()=>S.birth&&S.birth.r===0,t:()=>"ဘုရားဖူးပြီး ရေစက်ချ အမျှဝေတယ်။ စိတ်ထဲ အေးချမ်းသွားတယ်။",fx:{s:2}},
 {i:"m31",a:[10,90],ic:"🙏",tg:"ဘာသာရေး",c:()=>S.birth&&S.birth.r===1,t:()=>"ဘုရားကျောင်းမှာ အသင်းတော်နဲ့အတူ ဆုတောင်းပြီး ရင်ထဲ အေးချမ်းသွားတယ်။",fx:{s:2}},
 {i:"m32",a:[10,90],ic:"🙏",tg:"ဘာသာရေး",c:()=>S.birth&&S.birth.r===2,t:()=>"ဗလီမှာ ဆုတောင်းပြီး အသိုင်းအဝိုင်းနဲ့ တွေ့ဆုံတာ စိတ်ချမ်းသာစေတယ်။",fx:{s:2}},
 {i:"m33",a:[10,90],ic:"🙏",tg:"ဘာသာရေး",c:()=>S.birth&&S.birth.r===3,t:()=>"ဘာသာရေးပွဲမှာ မိသားစုနဲ့အတူ ပါဝင်ပြီး စိတ်ဓာတ်ကြည်လင်လာတယ်။",fx:{s:2}},
 {i:"m34",a:[14,80],ic:"📱",tg:"ဖုန်း",c:()=>S.y>=2010,t:()=>"ဖုန်းထဲက သတင်းတွေ အရမ်းကြည့်မိလို့ အိပ်ချိန်ကျော်သွားတယ်။",fx:{h:-1,s:-1}},
 {i:"m35",a:[14,80],ic:"📱",tg:"ဖုန်း",c:()=>S.y>=2013,t:()=>"မိတ်ဆွေဟောင်းတစ်ယောက်ကို အွန်လိုင်းမှာ ပြန်တွေ့ပြီး စကားအများကြီး ပြောဖြစ်တယ်။",fx:{s:2}},
 {i:"m36",a:[16,75],ic:"🎬",tg:"ရုပ်ရှင်",c:()=>S.y>=1950&&S.y<=1995,t:()=>"ရုပ်ရှင်ရုံမှာ ဇာတ်ကားကြည့်ပြီး ပျော်ရွှင်တဲ့ ညတစ်ညကို ဖြတ်သန်းတယ်။",fx:{s:2}},
 {i:"m37",a:[16,80],ic:"📻",tg:"ရေဒီယို",c:()=>S.y>=1930&&S.y<=1990,t:()=>"ရေဒီယိုမှာ သီချင်းနဲ့ သတင်းကို နားထောင်ရင်း ညနေခင်းကို ဖြတ်သန်းတယ်။",fx:{s:1}},
 /* ---- အသက်ကြီးသူ ---- */
 {i:"m38",a:[60,110],ic:"🧑",tg:"နေ့စဉ်",t:()=>"လက်ဖက်ရည်ဆိုင်မှာ ဘဝတူ လူကြီးတွေနဲ့ နေ့လယ်ခင်းကို ဖြတ်သန်းတယ်။",fx:{s:2}},
 {i:"m39",a:[60,110],ic:"🧑",tg:"ကျန်းမာရေး",t:()=>"ဒူးနာလာလို့ လှေကားတက်ရတာ အရင်လို မလွယ်တော့ဘူး။",fx:{h:-1}},
 {i:"m40",a:[60,110],ic:"🧑",tg:"ပြန်လည်သုံးသပ်",t:()=>"ဖြတ်သန်းလာတဲ့ ဘဝကို ပြန်တွေးရင်း အပြုံးတစ်ခု ပေါ်လာတယ်။",fx:{s:2}},
 {i:"m41",a:[55,110],ic:"🌱",tg:"ဝါသနာ",t:()=>"အိမ်ရှေ့ခြံလေးမှာ အပင်စိုက်ရတာ စိတ်ကို ငြိမ်းချမ်းစေတယ်။",fx:{s:1,h:1}},
 /* ---- မိသားစု ---- */
 {i:"f01",a:[20,70],f:1,ic:"👪",tg:"မိသားစု",c:()=>S.mar&&S.pt&&S.kids.length,t:()=>{let k=S.kids[R(S.kids.length)];return `${S.pt.n} နဲ့ ညစာစားရင်း ${k.n} ရဲ့ အနာဂတ်အကြောင်း ပြောဖြစ်တယ်။`},fx:{s:2}},
 {i:"f02",a:[18,70],f:1,ic:"👪",tg:"မိသားစု",c:()=>S.kids.some(k=>S.y-k.by<=3),t:()=>{let k=S.kids.filter(k=>S.y-k.by<=3);k=k[R(k.length)];return `${k.n} က ညဘက်ငိုလို့ တစ်ညလုံး မအိပ်ရဘူး။ မနက်ပင်ပန်းပေမဲ့ ရင်ထဲက ပျော်နေတယ်။`},fx:{h:-1,s:1}},
 {i:"f03",a:[20,75],f:1,ic:"👪",tg:"မိသားစု",c:()=>S.kids.some(k=>{let a=S.y-k.by;return a>=4&&a<=12}),t:()=>{let k=S.kids.filter(k=>{let a=S.y-k.by;return a>=4&&a<=12});k=k[R(k.length)];return `${k.n} က ကျောင်းကပြန်လာပြီး ဒီနေ့ သင်ခဲ့တာတွေကို ဝမ်းသာအားရ ပြောပြတယ်။`},fx:{s:2}},
 {i:"f04",a:[28,75],f:1,ic:"👪",tg:"မိသားစု",c:()=>S.kids.some(k=>{let a=S.y-k.by;return a>=13&&a<=19}),t:()=>{let k=S.kids.filter(k=>{let a=S.y-k.by;return a>=13&&a<=19});k=k[R(k.length)];return `${k.n} က အခုတလော စကားနည်းလာတယ်။ နားလည်ပေးဖို့ စိတ်ရှည်ရှည် ကြိုးစားလိုက်တယ်။`},fx:{s:-1,w:1}},
 {i:"f05",a:[38,95],f:1,ic:"👪",tg:"မိသားစု",c:()=>S.kids.some(k=>S.y-k.by>=20),t:()=>{let k=S.kids.filter(k=>S.y-k.by>=20);k=k[R(k.length)];return `${k.n} က အိမ်ကို လာလည်ပြီး ဝမ်းသာစရာ သတင်းတွေ ပြောပြတယ်။`},fx:{s:2}},
 {i:"f06",a:[20,85],f:1,ic:"👪",tg:"အိမ်ထောင်",c:()=>S.mar&&S.pt,t:()=>`${S.pt.n} နဲ့ ညနေခင်း လမ်းလျှောက်ရင်း အနာဂတ်အကြောင်း စကားပြောဖြစ်တယ်။`,fx:{s:2}},
 {i:"f07",a:[20,85],f:1,ic:"👪",tg:"အိမ်ထောင်",c:()=>S.mar&&S.pt,t:()=>`${S.pt.n} နဲ့ အသုံးစရိတ်ကိစ္စ အနည်းငယ် ငြင်းခုံကြပေမဲ့ နောက်ဆုံး အပြန်အလှန် ညှိလိုက်ကြတယ်။`,fx:{s:-1,w:1}},
 {i:"f08",a:[20,90],f:1,ic:"👪",tg:"အိမ်ထောင်",c:()=>S.mar&&S.pt,t:()=>`${S.pt.n} က မထင်ထားတဲ့ လက်ဆောင်လေးတစ်ခု ပေးလို့ ရင်ထဲ ပူနွေးသွားတယ်။`,fx:{s:3}},
 {i:"f09",a:[8,70],f:1,ic:"👪",tg:"မိဘ",c:()=>(S.par||[]).some(p=>p.al),t:()=>{let p=S.par.filter(p=>p.al);p=p[R(p.length)];return `${p.r} နဲ့အတူ ထမင်းစားရင်း ငယ်ဘဝအကြောင်းတွေ ပြန်ပြောကြတယ်။`},fx:{s:2}},
 {i:"f10",a:[22,70],f:1,ic:"👪",tg:"မိဘ",c:()=>(S.par||[]).some(p=>p.al),t:()=>{let p=S.par.filter(p=>p.al);p=p[R(p.length)];return `${p.r} ကို ဆေးခန်းလိုက်ပို့ရတယ်။ ကျန်းမာရေး ဂရုစိုက်ဖို့ ပြောလိုက်ရတယ်။`},fx:{s:1}},
 {i:"f11",a:[8,17],f:1,ic:"👪",tg:"မိဘ",c:()=>(S.par||[]).some(p=>p.al),t:()=>{let p=S.par.filter(p=>p.al);p=p[R(p.length)];return `${p.r} က စာကျက်ဖို့ ဆိုပြီး ဆူပေမဲ့ နောက်မှ မုန့်ဝယ်ပေးတယ်။`},fx:{s:1,w:1}},
 {i:"f12",a:[16,40],f:1,ic:"👪",tg:"ဆွေမျိုး",t:()=>"ဦးလေးတစ်ယောက်က အလုပ်အခွင့်အလမ်းတစ်ခုကို မေးပေးမယ်လို့ ပြောတယ်။",fx:{s:1}},
 {i:"f13",a:[10,90],f:1,ic:"🎉",tg:"မိသားစုပွဲ",c:()=>(S.par||[]).some(p=>p.al)||S.kids.length||S.mar,t:()=>"မိသားစုလိုက် ပွဲတော်သွားပြီး ညနေမှာ အတူ ထမင်းစားကြတယ်။",fx:{s:2}},
 {i:"f14",a:[50,110],f:1,ic:"👪",tg:"မြေးမြစ်",c:()=>S.kids.some(k=>k.kidHasChild),t:()=>"မြေးလေးကို ပွေ့ချီထားရတာ ကိုယ့်စိတ်ကို အရမ်းပေါ့ပါးစေတယ်။",fx:{s:3}},
 {i:"z00",a:[0,0],ic:"🌱",tg:"မွေးကင်းစ",t:()=>"မွေးဖွားပြီး ပထမဆုံး ငိုသံကို မိသားစုက ဝမ်းသာအားရ ကြားခဲ့ကြတယ်။",fx:{s:1}},
 {i:"z01",a:[0,0],ic:"🌱",tg:"မွေးကင်းစ",t:()=>"မိခင်ရဲ့ ရင်ခွင်ထဲမှာ နွေးထွေးစွာ အိပ်ပျော်သွားတယ်။",fx:{s:1}},
 {i:"u01",a:[3,110],ic:"🌦️",tg:"ရာသီဥတု",t:()=>"မိုးရွာထဲ ထီးမပါဘဲ လမ်းလျှောက်မိပြီး ကိုယ်တစ်ခုလုံး စိုသွားတယ်။ ဒါပေမဲ့ ပြုံးမိတယ်။",fx:{s:1}},
 {i:"u02",a:[3,110],ic:"🌳",tg:"အနားယူ",t:()=>"နေ့လယ်ခင်းမှာ သစ်ပင်အရိပ်အောက် ထိုင်ပြီး လေအေးကို ခံစားတယ်။",fx:{s:1,h:1}},
 {i:"u03",a:[3,110],ic:"🍜",tg:"စားသောက်",t:()=>"လမ်းဘေးဈေးသည်ဆီက မုန့်ဟင်းခါးရနံ့ကြောင့် ဗိုက်ဆာလာတယ်။",fx:{s:1}},
 {i:"u04",a:[4,110],ic:"🌙",tg:"ညခင်း",t:()=>"ညအိပ်ရာမဝင်ခင် ကြယ်တွေကို ကြည့်ရင်း စိတ်ထဲ အေးချမ်းသွားတယ်။",fx:{s:1}},
 {i:"u05",a:[6,110],ic:"🧑",tg:"အနားယူ",t:()=>"ဒီနေ့ ဘာမှမလုပ်ဘဲ အနားယူလိုက်တာ ကိုယ်လက်ပေါ့သွားတယ်။",fx:{h:1}},
 {i:"u06",a:[10,110],ic:"🧑",tg:"မထင်မှတ်ဘဲ",t:()=>"လမ်းမှာ မထင်မှတ်ဘဲ မိတ်ဆွေဟောင်းတစ်ယောက်နဲ့ ဆုံမိတယ်။",fx:{s:1}}
];

function pickMoment(fam){
  S.usedMom=S.usedMom||[];
  let ok=MOM.filter(m=>!!m.f===fam&&S.a>=m.a[0]&&S.a<=m.a[1]&&(!m.c||m.c()));
  if(!ok.length)return null;
  let fresh=ok.filter(m=>!S.usedMom.includes(m.i));
  if(!fresh.length){S.usedMom=S.usedMom.filter(id=>!ok.some(m=>m.i===id));fresh=ok}
  let m=fresh[R(fresh.length)];
  S.usedMom.push(m.i);if(S.usedMom.length>70)S.usedMom.shift();
  return m;
}
function momentLine(fam,fb){
  let m=pickMoment(fam),icon,tag,txt,fx;
  if(!m)return;icon=m.ic;tag=m.tg;txt=m.t();fx=m.fx;
  let s=ap(fx);
  lg(`${icon} ${tag} - ${txt}${s?` (${s})`:""}`);
}

function hv(e){if(S.a>=14&&S.a<=70)return e;return mk(`📜 ${BN(S.y)} - ${e.t}`,[["ဆက်သွားမယ်",{s:-2}]])}

function personalLine(){
  let loc=S.ab?S.ab.d:(S.town||"ရပ်ရွာ"), a=S.a, j=S.job?S.job.n:"";
  if(S.ab){
    if(S.ab.sc)return `${loc} မှာ နိုင်ငံခြားပညာတော်သင်အဖြစ် ကျောင်းစာနဲ့ ယဉ်ကျေးမှုအသစ်တွေကြား ကြိုးစားဖြတ်သန်းနေတယ်။`;
    return `${loc} မှာ အလုပ်ခွင်နဲ့ နိုင်ငံခြားနေထိုင်မှုဘဝကို အံဝင်ခွင်ကျဖြစ်အောင် ရပ်တည်နေတယ်။`;
  }
  if(a<6)return `${loc} မှာ ငယ်ဘဝကို လွတ်လပ်ပျော်ရွှင်စွာ ဖြတ်သန်းရင်း အနီးအနားက အရာတွေကို စူးစမ်းနေတယ်။`;
  if(a<18)return `${loc} မှာ ${S.dr?"ဘဝရပ်တည်မှုအတွက်":"ကျောင်းစာတွေနဲ့အတူ"} အသက် ${BN(a)} နှစ်အရွယ် ဖြတ်သန်းမှုတွေကို ကြုံတွေ့နေတယ်။`;
  if(S.job&&!S.job.b)return `${loc} မှာ ${j} တာဝန်ကို ထမ်းဆောင်ရင်း လုပ်ငန်းခွင်အတွေ့အကြုံတွေ ရရှိနေတယ်။`;
  if(S.job&&S.job.b)return `${loc} မှာ ${j} လုပ်ငန်းကို ဦးစီးရင်း ဖောက်သည်တွေနဲ့ ဈေးကွက်အခြေအနေကို လေ့လာနေတယ်။`;
  if(a>=60)return `${loc} မှာ အသက် ${BN(a)} နှစ်အရွယ် အေးချမ်းစွာ အနားယူရင်း ဖြတ်သန်းခဲ့တဲ့ ဘဝအတွေ့အကြုံတွေကို ပြန်သုံးသပ်နေတယ်။`;
  return `${loc} မှာ အသက် ${BN(a)} နှစ်အရွယ် ကိုယ့်ဘဝလမ်းကြောင်းအတွက် ဆုံးဖြတ်ချက်တွေ ချမှတ်နေတယ်။`;
}

function familyLine(){
  let loc=S.ab?`${S.ab.d} မှတစ်ဆင့် ${S.town||"မိသားစု"}`:(S.town||"မိသားစု"), a=S.a;
  let alivePar=(S.par||[]).filter(p=>p.al);
  if(S.mar&&S.pt&&S.kids.length)return `${loc} မှာ အိမ်ထောင်ဖက် ${S.pt.n} နဲ့ သားသမီး ${BN(S.kids.length)} ဦးအတွက် နေ့စဉ်စားဝတ်နေရေးနဲ့ အနာဂတ်ကို အတူစီစဉ်နေတယ်။`;
  if(S.mar&&S.pt)return `${loc} မှာ အိမ်ထောင်ဖက် ${S.pt.n} နဲ့အတူ အိမ်ထောင်ရေးခရီးကို အပြန်အလှန် နားလည်မှုနဲ့ ဖြတ်သန်းနေတယ်။`;
  if(alivePar.length)return `${loc} မှာ ${alivePar.map(p=>p.r).join("နဲ့")}တို့နဲ့အတူ မိသားစုအရေးနဲ့ အသက် ${BN(a)} နှစ်အရွယ် အခြေအနေတွေ မျှဝေပြောဆိုဖြစ်တယ်။`;
  return `${loc} မှာ ဆွေမျိုးမိတ်ဆွေတွေနဲ့ အပြန်အလှန် ဖေးမကူညီရင်း မိသားစုဆက်ဆံရေးကို ထိန်းသိမ်းနေတယ်။`;
}

function yearly(){
  S.usedNews=S.usedNews||[];
  let N1=NEWS.filter(n=>S.y>=n[1]&&S.y<=n[2]&&S.a>=(n[5]||0)&&!S.usedNews.includes(n[0]));
  if(!N1.length){
    let pool=NEWS.filter(n=>S.y>=n[1]&&S.y<=n[2]&&S.a>=(n[5]||0));
    if(pool.length){
      S.usedNews=S.usedNews.filter(id=>!pool.some(p=>p[0]===id));
      N1=pool;
    }
  }
  if(N1.length){
    let n=N1[R(N1.length)];
    S.usedNews.push(n[0]);
    let s=ap(n[4]);
    lg(`📰 သတင်း - ${n[3]}${s?` (${s})`:""}`);
  }
  if(R(10)<8)momentLine(false,personalLine);
  if(R(10)<6&&((S.par||[]).some(p=>p.al)||S.kids.length||S.mar))momentLine(true,familyLine);
}

function parents(){
  (S.par||[]).forEach(p=>{
    if(!p.al)return;
    p.rel=cl(p.rel-1);
    let a=S.y-p.by;
    if(a>62&&R(100)<(a-62)*3){
      p.al=0;
      S.s=cl(S.s-15,METER_CAP);
      sfx("bad");
      lg(`🕯️ ${p.r} ${p.n} ကွယ်လွန်သွားပြီ။ စိတ်ခွန်အား -15% ကျသွားတယ်။`,"r");
      let inhMsg="";
      if(p.rel>=50){let v=[300,1500,6000][S.f];mv(v,"အမွေ");lg("အမွေ +"+K(v));inhMsg=`<br>💰 ရရှိသော အမွေ: <b>${K(v)}</b>`}
      showInfoPopup(
        `🕯️ ${p.r} ကွယ်လွန်ခြင်း သတင်း`,
        `<b>${p.r} ${p.n}</b> (အသက် ${BN(a)} နှစ်) သည် ${BN(S.y)} ခုနှစ်တွင် ကွယ်လွန်သွားခဲ့ပါသည်။<br><br>• စိတ်ခွန်အား <b>-15%</b> ကျဆင်းသွားသည်${inhMsg}`,
        true
      );
    }
  });
}

E.push({a:[18,80],wt:2,c:()=>S.ab,t:"နိုင်ငံခြားမှာ မိသားစုကို အရမ်းလွမ်းနေမိတယ်။",o:[["မိသားစုဆီ ငွေလွှဲပြီး ဖုန်းဆက်မယ်",()=>{(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+8)));return{m:-500,s:2}}],["သည်းခံပြီး အလုပ်ဆက်လုပ်မယ်",{s:-3}]]});

/* မြန်မာ့ရိုးရာ နောက်ခံတီးလုံး (၄ မျိုး) + Sound Effects */
let AU=null, MG=null, SG=null, SO=1, MV=.5, MO=1, MT=null, BT=0, BGM_STYLE=0, NEXT_NOTE_TIME=0, RAF_BGM=null;

function au(){
  if(!AU){
    AU=new(window.AudioContext||window.webkitAudioContext)();
    MG=AU.createGain();MG.gain.value=MV*.42;
    let soft=AU.createBiquadFilter();soft.type="lowpass";soft.frequency.value=2200;soft.Q.value=.4;
    MG.connect(soft);soft.connect(AU.destination);
    SG=AU.createGain();SG.gain.value=.48;SG.connect(AU.destination);
  }
  if(AU.state=="suspended")AU.resume();
}

function vol(v){MV=v/100;if(MG)MG.gain.value=MV*.42}
function setBgmMode(id){BGM_STYLE=id;if(MO){mus(1);sfx("good")}}
function mus(on){
  MO=on?1:0;
  if(RAF_BGM){cancelAnimationFrame(RAF_BGM);RAF_BGM=null;}
  if(!MO)return;
  try{
    au();
    NEXT_NOTE_TIME=AU.currentTime+0.05;
    const loop=()=>{
      if(!MO||!AU)return;
      let mode=BGM_MODES[BGM_STYLE]||BGM_MODES[0];
      let stepSec=(mode.step||380)/1000;
      if(NEXT_NOTE_TIME<AU.currentTime-0.5)NEXT_NOTE_TIME=AU.currentTime+0.05;
      while(NEXT_NOTE_TIME<AU.currentTime+0.18){
        tkAt(NEXT_NOTE_TIME);
        NEXT_NOTE_TIME+=stepSec;
      }
      RAF_BGM=requestAnimationFrame(loop);
    };
    RAF_BGM=requestAnimationFrame(loop);
  }catch(e){}
}

function tone(f,t,d,v,ty,slideTo){
  let o=AU.createOscillator(),g=AU.createGain();
  o.type=ty||"sine";o.frequency.setValueAtTime(f,t);
  if(slideTo)o.frequency.exponentialRampToValueAtTime(slideTo,t+d);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g);g.connect(SG);o.start(t);o.stop(t+d+.05);
}

function sfx(k){
  if(!SO)return;
  try{
    au();let t=AU.currentTime;
    let m={
      click:()=>{let base=740+(R(9)-4)*26;tone(base,t,.055,.11,"sine",base*1.2);tone(base*1.5,t+.015,.035,.04,"triangle")},
      event:()=>{[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,t+i*.07,.26,.16,"triangle"))},
      good:()=>{[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,t+i*.065,.28,.16,"triangle"))},
      levelup:()=>{[392,523.25,659.25,783.99,1046.5,1567.98].forEach((f,i)=>tone(f,t+i*.06,.36,.18,"triangle"))},
      cash:()=>{tone(987.77,t,.09,.15,"sine");tone(1318.51,t+.075,.22,.16,"triangle")},
      bad:()=>{tone(220,t,.24,.18,"sawtooth",135);tone(155.56,t+.08,.32,.15,"triangle",98)},
      age:()=>{tone(392,t,.42,.15,"sine",440);tone(587.33,t+.09,.55,.12,"triangle")},
      drum:()=>{drum(t,.13);drum(t+.16,.09)},
      death:()=>{tone(110,t,.85,.18,"triangle",55);tone(196,t+.28,1.1,.1,"sine",98)},
      outofturns:()=>{tone(190,t,.14,.18,"sawtooth",140);tone(150,t+.15,.18,.18,"sawtooth",110)}
    };
    const extra={
      click:()=>{let b=620+R(5)*40;tone(b,t,.07,.09,"sine",b*1.4);tone(b*2,t+.02,.05,.035,"triangle")},
      event:()=>{[523.25,622.25,783.99].forEach((f,i)=>tone(f,t+i*.055,.2,.1,"triangle"));tone(1046.5,t+.19,.3,.09,"sine")},
      good:()=>{[587.33,739.99,880,1174.66].forEach((f,i)=>tone(f,t+i*.05,.23,.11,"triangle"));drum(t+.2,.22)},
      cash:()=>{clk(t);[784,988,1318.5].forEach((f,i)=>tone(f,t+i*.07,.16,.1,i==2?"triangle":"sine"))},
      bad:()=>{tone(233,t,.18,.12,"sawtooth",180);tone(175,t+.1,.26,.11,"triangle",120);drum(t+.16,.32)},
      gavel:()=>{drum(t,.9);drum(t+.13,.6);tone(196,t,.34,.13,"triangle",98)},
      siren:()=>{tone(660,t,.32,.1,"sine",990);tone(990,t+.32,.32,.1,"sine",620)},
      loan:()=>{clk(t);[392,523.25,659.25].forEach((f,i)=>tone(f,t+.05+i*.07,.18,.09,"triangle"))},
      repay:()=>{[523.25,659.25,783.99,1046.5].forEach((f,i)=>tone(f,t+i*.06,.22,.1,"sine"))},
      reborn:()=>{[261.63,329.63,392,523.25,659.25].forEach((f,i)=>tone(f,t+i*.1,.4,.1,"sine"));tone(784,t+.52,.65,.08,"triangle")},
      funny:()=>{laughAt(t);clapAt(t+.12)},
      clap:()=>clapAt(t),
      laugh:()=>laughAt(t),
      groan:()=>groanAt(t),
      boo:()=>booAt(t),
      cheer:()=>cheerAt(t),
      rim:()=>{tone(880,t,.12,.09,"square",620);tone(440,t+.13,.1,.06,"triangle")}
    };
    let play=extra[k]||m[k];play&&play();
  }catch(e){}
}

function env(o,t,p,d){let g=AU.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(p,t+.07);g.gain.setTargetAtTime(.0001,t+d*.45,Math.max(.08,d*.35));o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.2)}
function pat(f,t,v){[[1,.15,1.3],[2,.045,.65]].forEach(x=>{let o=AU.createOscillator();o.type="sine";o.frequency.value=f*x[0];env(o,t,x[1]*v,x[2])})}
function saung(f,t,v){let o=AU.createOscillator(),o2=AU.createOscillator();o.type="triangle";o.frequency.setValueAtTime(f*1.006,t);o.frequency.exponentialRampToValueAtTime(f,t+.09);env(o,t,.14*v,.9);o2.type="sine";o2.frequency.value=f*2;env(o2,t,.025*v,.3)}
function flute(f,t,d){let o=AU.createOscillator();o.type="sine";o.frequency.value=f;env(o,t,.1,d)}
function gong(f,t){[[1,.075,2.4],[2.68,.018,1.5]].forEach(x=>{let o=AU.createOscillator();o.type="sine";o.frequency.value=f*x[0];env(o,t,x[1],x[2])})}
function hne(f,t,d){let o=AU.createOscillator(),b=AU.createBiquadFilter(),l=AU.createOscillator(),lq=AU.createGain(),g=AU.createGain();o.type="triangle";o.frequency.value=f;b.type="lowpass";b.frequency.value=1500;b.Q.value=.4;l.frequency.value=4.6;lq.gain.value=2.4;l.connect(lq);lq.connect(o.frequency);l.start(t);l.stop(t+d+.1);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.05,t+.3);g.gain.setTargetAtTime(.0001,t+d*.5,Math.max(.12,d*.4));o.connect(b);b.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.2)}
function drum(t,v){let o=AU.createOscillator();o.type="sine";o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(62,t+.22);env(o,t,.1*v,.34)}
function clk(t){let b=AU.createBuffer(1,1800,AU.sampleRate),d=b.getChannelData(0);for(let i=0;i<1800;i++)d[i]=(Math.random()*2-1)*(1-i/1800);let s=AU.createBufferSource(),f=AU.createBiquadFilter(),g=AU.createGain();s.buffer=b;f.type="bandpass";f.frequency.value=2800;f.Q.value=.5;g.gain.value=.035;s.connect(f);f.connect(g);g.connect(MG);s.start(t)}

function noiseBurst(t,d,cut,vol){
  let len=Math.ceil(AU.sampleRate*d),b=AU.createBuffer(1,len,AU.sampleRate),data=b.getChannelData(0);
  for(let i=0;i<len;i++)data[i]=(Math.random()*2-1)*(1-i/len);
  let src=AU.createBufferSource(),f=AU.createBiquadFilter(),g=AU.createGain();
  src.buffer=b;f.type="bandpass";f.frequency.value=cut;f.Q.value=.8;g.gain.value=vol;
  src.connect(f);f.connect(g);g.connect(SG);src.start(t);
}
function clapAt(t){noiseBurst(t,.05,2600,.15);noiseBurst(t+.07,.07,1800,.12);noiseBurst(t+.15,.09,1200,.09)}
function laughAt(t){[330,392,349,294].forEach((f,i)=>{tone(f,t+i*.13,.18,.07,"sawtooth",f*1.08);tone(f*2,t+i*.13,.1,.02,"sine")})}
function groanAt(t){tone(196,t,.55,.11,"sawtooth",120);tone(147,t+.12,.6,.08,"triangle",96)}
function booAt(t){tone(130,t,.7,.09,"sawtooth",105);tone(110,t+.18,.65,.07,"square",90)}
function cheerAt(t){for(let i=0;i<6;i++)tone(520+R(700),t+i*.035,.16,.03,"triangle",900+R(500));clapAt(t)}

function tkAt(t){
  if(!AU||AU.state!="running")return;
  let M=BGM_MODES[BGM_STYLE]||BGM_MODES[0],i=BT%M.mel.length,n=bgmHz(M.notes[M.mel[i]]);BT++;
  let step=i%4,bar=(i/4|0)%4,bass=bgmHz(M.notes[M.bass[bar]]);
  if(BGM_STYLE===0){
    pat(n,t,1);
    if(step===2)pat(bgmHz(M.notes[M.mel[(i+1)%M.mel.length]]),Math.max(AU.currentTime,t-.06),.3);
    if(step===0){pat(bass,t,.75);gong(bass/2,t);drum(t,.75)}
    else if(step===2)drum(t,.35);
    if(i%16===0)flute(n,t,.8);
  }else if(BGM_STYLE===1){
    saung(n,t,1);
    if(step===0||step===3)saung(bass,t+.1,.45);
    if(i%8===0)gong(bass/2,t);
  }else if(BGM_STYLE===2){
    hne(n,t,.42);
    if(step===0){saung(bass,t,.5);drum(t,.5)}
    if(i%8===4)flute(n,t,.3);
  }else{
    pat(n,t,1);
    if(step===0){gong(bass/2,t);drum(t,.7)}
    else if(step===2)drum(t,.4);
    if(i%8===0)flute(n,t,.7);
  }
}

function matric(){let g=S.sys==10?"ဆယ်တန်း":"ဆယ့်နှစ်တန်း";S.mk=Math.max(40,Math.min(580,Math.round(40+S.w*1.5+Math.min(S.ef||0,30)*9+R(41)-20)));let why=` (ဉာဏ်ပညာ ${BN(Math.round(S.w))}% · ကြိုးစားမှု ${BN(Math.min(S.ef||0,30))}/၃၀)`;if(S.mk>=240){S.mu=1;S.mf=0;sfx("levelup");lg(`📝 ${g} စာမေးပွဲ ရမှတ် ${BN(S.mk)}/၆၀၀ - အောင်ပြီ 🎉${why}`,"r")}else{S.mf=1;sfx("bad");lg(`📝 ${g} စာမေးပွဲ ရမှတ် ${BN(S.mk)}/၆၀၀ - ကျသွားပြီ ❌${why} · ${(S.ef||0)<12?"စာကြိုးစားမှု/ကျူရှင် နည်းတယ်":"ဉာဏ်ပညာနဲ့ ကြိုးစားမှု ထပ်တိုးဖို့ လိုတယ်"}`,"r")}}
E.push({a:[18,55],wt:2,c:()=>S.ab&&!S.ab.fam&&S.kids.length,t:"နိုင်ငံခြားရောက်နေတုန်း မြန်မာပြည်က ကလေးက လွမ်းလို့ ငိုနေတယ်။",o:[["ဗီဒီယိုခေါ်ပြီး ချော့ပြောမယ်",()=>{S.kids.forEach(k=>k.rel=cl(k.rel+8));return{s:-1}}],["အလုပ်မအားဘူးလို့ ပြောမယ်",()=>{S.kids.forEach(k=>k.rel=cl(k.rel-10));return{}}]]});
E.push({a:[25,75],wt:2,c:()=>S.ab&&(S.par||[]).some(p=>p.al&&S.y-p.by>=60),t:"မြန်မာပြည်က မိဘ နေမကောင်းဘူးလို့ ကြားရတယ်။",o:[["အမြန်ပြန်လာမယ်",()=>{S.ab=null;S.schol=0;S.scholLeft=0;S.rt=1;S.par.forEach(p=>p.al&&(p.rel=cl(p.rel+12)));return{m:-300,s:2}}],["ငွေပို့ပြီး ဟိုမှာပဲ ဆက်နေမယ်",()=>{S.par.forEach(p=>p.al&&(p.rel=cl(p.rel+4)));return{m:-500,s:-3}}]]});

function jobYear(){
  let j=S.job;
  if(j.b){
    j.ops=j.ops||{quality:1,marketing:1,staff:0,stock:3,reputation:1,priceTier:1};
    let o=j.ops, tier=o.priceTier||1;
    let demandBoost=(tier===0?0.12:tier===2?-0.10:0);
    let priceMult=(tier===0?0.85:tier===2?1.25:1.0);
    let chance=Math.max(28,Math.min(92,54+S.w*.2+S.s*.18+skillLevel("trade")*3+o.quality*2.5+o.marketing*2+o.staff*2+(o.reputation||0)*2.5+demandBoost*100-(S.y>=2021&&S.y<2030?10:0)-(o.stock<=0?22:0)));
    let win=R(100)<chance;
    let baseMargin=win?(0.54+(R(45)/100)+o.quality*0.04+o.marketing*0.025+o.staff*0.02+skillLevel("trade")*0.02+(o.stock>0?0.08:-0.25)):-(0.08+R(14)/100);
    let v=+(j.cap*baseMargin*priceMult).toFixed(3);
    if(o.stock>0)o.stock=Math.max(0,o.stock-1);
    if(o.staff>0)v=+(v-o.staff*j.cap*0.015).toFixed(3);
    mv(v,v>0?"လုပ်ငန်းအမြတ်":"လုပ်ငန်းအရှုံး",v>0?"လုပ်ငန်းအမြတ်":"လုပ်ငန်းရင်းနှီးမြှုပ်နှံ");
    j.pf=+((j.pf||0)+v).toFixed(3);if(v>0)j.cap=+(j.cap+v*0.12).toFixed(3);
    j.lossStreak=v<0?(j.lossStreak||0)+1:0;
    j.mgmt=bizManagement(j);let bl=findBizLoan();
    if(bl&&v>0&&j.mgmt>=55){
      let relief=+(Math.min(bl.bal,v*(j.mgmt>=75?.2:.1))).toFixed(3);
      if(relief>0){
        bl.bal=+(bl.bal-relief).toFixed(3);bl.credit=(bl.credit||0)+1;
        let oldRate=bl.rate;bl.rate=Math.max(4,bl.rate-(j.mgmt>=75?1:0));
        lg(`🏦 စီမံခန့်ခွဲမှု ${BN(j.mgmt)}% ကောင်းသဖြင့် ဘဏ်ချေးငွေထဲမှ ${K(relief)} ပိုမိုလျှော့ချပေးပြီး အတိုး ${BN(oldRate)}% → ${BN(bl.rate)}% လျှော့ပေးလိုက်သည်။`,"r");
      }
    }else if(bl&&v<0&&j.mgmt<40){bl.rate=Math.min(12,bl.rate+1);lg("⚠️ စီမံခန့်ခွဲမှု အားနည်းသဖြင့် လုပ်ငန်းချေးငွေအတိုး ၁% တိုးလာသည်။","r")}
    let nl=Math.min(3,Math.floor(Math.max(0,j.pf)/Math.max(0.05,j.cap*1.6)));
    if(nl>(j.lvl||0)){j.lvl=nl;j.cap=+(j.cap*1.25).toFixed(3);j.n=j.n.split(" - ")[0]+" - "+BLD[nl]+" ("+eraOrg("biz")+")";sfx("levelup");lg(`📈 လုပ်ငန်းတိုးတက်လာပြီး ${BLD[nl]} အဆင့် ရောက်ရှိသွားပြီ။`,"r")}
    else if(v>0)sfx("cash");
    lg(`💼 ဒီနှစ် လုပ်ငန်း${v>0?"အမြတ်":"အရှုံး"} · ${K(Math.abs(v))}${v<0?" ရှုံးသည်":""}`);
    if(j.pf<-(j.cap*1.35)||(j.lossStreak>=3&&S.m<j.cap*0.1)){
      let bizName=j.n.split(" - ")[0];
      S.job=null;S.co=[];
      S.s=cl(S.s-10,METER_CAP);S.h=cl(S.h-4,METER_CAP);
      if(S.fm!==null)S.fm=cl(S.fm-8);
      sfx("bad");
      lg(`💥 ရှုံးနိမ့်မှုနှင့် စီမံခန့်ခွဲမှု အခက်အခဲများကြောင့် ${bizName} လုပ်ငန်း ပိတ်သိမ်းလိုက်ရပြီ။ စိတ်ဖိစီးမှု တိုးလာသည်။`,"r");
    }
    return;
  }
  let domMult=(j.abroad&&S.ab)?1.15:1.0;
  mv(+(j.s*12*EM()*domMult*(S.rt?1.15:1)).toFixed(3),"လုပ်ခလစာ (တစ်နှစ်စာ)");S.ex++;if(j.cid>=0)S.exc[j.cid]=(S.exc[j.cid]||0)+1;j.y=(j.y||0)+1;
  if(j.cid>=0){
    let c=CAR[j.cid],mx=c[1].split("|").length-1,cr=S.co.length?S.co.reduce((a,x)=>a+x.rel,0)/S.co.length:0;
    if(S.w>=50&&j.lvl<mx&&j.y>=2&&S.ad>=((GATE[j.cid]||{})[j.lvl+1]||0)&&!j.pt&&(j.p>=2||R(100)<(j.p>=1?45:2)+S.w*.05+S.ad*2+(cr>=60?8:0))){
      let hw=j.p;j.lvl++;j.y=0;j.p=0;j.s=Math.round(pay(j.cid,j.lvl)*(j.abroad&&S.ab?S.ab.mu*.85:1));
      j.n=(j.abroad&&S.ab?S.ab.d+" - ":"")+jn(j.cid,j.lvl);
      if(c[6])ap({f:8});syncDoctorTitle();
      sfx("levelup");lg(`📈 ရာထူးတိုးပြီ → ${j.n}${hw>=1?" · ကြိုးစားလုပ်ခဲ့လို့ ရတာပါ 👍":" · အခွင့်ကောင်းတာပါ"}`,"r");
    }
  }else if(j.p>=2){j.s=Math.round(j.s*1.1);j.p=0;sfx("cash");lg("လစာတိုးလာပြီ။")}
}

function taxes(){if(S.a<16)return;let i=S.yi||0,j=S.job,t=0;if(i>0)t=Math.round(i*(j&&j.b?.22:i>36000?.1:i>18000?.05:.02));if(t)mv(-t,"အခွန်");let p=(S.house?100:0)+(S.car?20:0);if(p)mv(-p,"ပိုင်ဆိုင်မှုအခွန်")}
function depr(){
  if(S.s<20&&!S.dep){S.dep=1;sfx("bad");lg("😞 စိတ်ဓာတ် အရမ်းကျပြီး စိတ်ကျရောဂါ ဝင်လာပြီ။","r")}
  if(S.dep){
    let byMed=(S.medYear||0)>=5,byMood=S.s>=35;
    if(byMed||byMood){
      S.dep=0;sfx("good");
      lg(byMed?"🧘 တရားထိုင် ၅ ကြိမ်ပြည့်လို့ စိတ်ကျရောဂါ ပျောက်သွားပြီ။":"🌤️ စိတ်ခွန်အား ၃၅% ပြန်ရောက်လို့ စိတ်ကျရောဂါ ပျောက်သွားပြီ။","r");
    }
  }
  if(S.dep){let f=S.fr.filter(x=>x.rel>=60).length>=2?5:10;S.h=cl(S.h-f,METER_CAP);S.w=cl(S.w-f,METER_CAP);S.l=cl(S.l-f,METER_CAP);if(S.fm!==null)S.fm=cl(S.fm-f);lg(`😞 စိတ်ကျရောဂါကြောင့် မီတာတွေ ${BN(f)}% စီ လျော့သွားတယ်။`,"r")}
}

function soc(){
  if(S.y==2030){
    if(S.cdm==2&&S.job&&S.job.gov){S.job=null;S.co=[];ap({s:-50});sfx("bad");lg("🏛️ ၂၀၃၀ ပြောင်းလဲမှုမှာ CDM မပါခဲ့လို့ အလုပ်ပြုတ်သွားတယ်။","r")}
    if(S.cdm==1){ap({s:10,f:3});sfx("levelup");lg("🕊️ CDM ပါဝင်ခဲ့သူတွေကို ပြန်လည်အသိအမှတ်ပြု ဂုဏ်ပြုလိုက်ပြီ။","r")}
  }
  S.fr.forEach(f=>f.rel=cl(f.rel-3));
  S.fr=S.fr.filter(f=>{if(f.rel<20){lg(`🧑‍🤝‍🧑 ${f.n} နဲ့ အဆက်အသွယ်ပြတ်သွားတယ်။`,"r");return false}return true});
  if(S.a>=5&&R(100)<(S.a>=6&&S.a<=17&&!S.dr?(S.l<50?10:18):(S.l<50?4:8))&&S.fr.length<6){
    let fg=R(2);
    S.fr.push({n:pn(fg,S.y-S.a+R(5)-2,0,S.e,false),rel:50,g:fg});lg("🧑‍🤝‍🧑 သူငယ်ချင်းအသစ်တစ်ယောက် ရလာတယ်။");
  }
  if(S.fr.some(f=>f.rel>=60))ap({s:2});
  if(!S.fr.length&&S.a>=5)ap({s:-3});
  S.co.forEach(f=>f.rel=cl(f.rel-2));
  if(S.job&&!S.job.b&&R(100)<50&&S.co.length<6){
    let cg=R(2);
    S.co.push({n:pn(cg,S.y-S.a+R(7)-3,0,S.e,false),rel:50,g:cg});lg("💼 လုပ်ဖော်ကိုင်ဖက်အသစ် ရလာတယ်။");
  }
  if(S.pt){
    if(S.pt.st!="m"&&S.sr<20){lg(`💔 ${S.pt.n} နဲ့ ချစ်ခင်မှုနည်းလာလို့ လမ်းခွဲလိုက်ကြတယ်။`,"r");S.pt=null}
    else if(S.pt.st=="m"){
      if(S.sr<30&&R(100)<12)divorce(1);
      else if(S.inl){S.inl.rel=cl(S.inl.rel-2);if(S.inl.rel<50){lg(`👵 ယောက္ခမအိမ်ထောင်စုက ပြဿနာရှာနေတယ် (${ap({s:-6})})`,"r");S.sr=cl(S.sr-3)}}
    }
  }
}

function cdmEv(){return mk("၂၀၂၁ အာဏာသိမ်းပြီးနောက် CDM (အာဏာဖီဆန်ရေး) ပါမလား ဆုံးဖြတ်ရမယ့်အချိန် ရောက်လာပြီ။",[["CDM ပါပြီး အလုပ်ထွက်မယ်",()=>{S.cdm=1;S.job=null;S.co=[];return{m:-300,s:4,f:3}}],["အလုပ်ဆက်လုပ်မယ်",()=>{S.cdm=2;return{s:-2}}]])}
function chEv(){return mk("အိမ်ထောင်ဖက်နဲ့ ချစ်ခင်မှု နည်းလာပြီး ဖောက်ပြန်နေတာ သိလိုက်ရတယ်။",[["ခွင့်လွှတ်ပြီး ပြန်ညှိမယ်",()=>{S.sr=cl(S.sr+12);return{s:-6}}],["ကွာရှင်းမယ်",()=>{divorce(0);return{}}],["မသိချင်ယောင် ဆောင်နေမယ်",()=>{S.sr=cl(S.sr-5);return{s:-8}}]])}
function fpEv(){return mk("နိုင်ငံခြားသား အိမ်ထောင်ဖက်ရဲ့ နေထိုင်ခွင့်/ဥပဒေပိုင်း ပြဿနာ ကြုံလာတယ်။",[["ရှေ့နေငှားပြီး လျှောက်မယ်",{m:-500,s:-1}],["ရင်ဆိုင်ကြိုးစားမယ်",()=>{S.sr=cl(S.sr-8);return{s:-5}}]])}
E.push({a:[18,45],wt:2,c:()=>S.g&&S.pt&&S.pt.st=="d"&&S.sr>=60,t:"ချစ်သူက လက်စွပ်ထိုးပေးပြီး လက်ထပ်ဖို့ တောင်းဆိုလာတယ်။",o:[["လက်ခံမယ်",()=>{S.pt.st="e";S.sr=cl(S.sr+5);sfx("levelup");return{s:3}}],["ငြင်းမယ်",()=>{S.sr=cl(S.sr-15);if(R(10)<3){S.pt=null;lg("ချစ်သူက လမ်းခွဲသွားတယ်။","r")}return{s:-2}}]]});
DZ.push(["နာတာရှည်ရောဂါ (ကျန်းမာရေး အားနည်းလို့ ဖြစ်တာ)","c",()=>S.h<50&&R(100)<35]);

function rules(){
  if(S.h<50){let x=Math.round(150*Math.sqrt(EM()));if(S.a>=16)mv(-x,"ဆေးကုသစရိတ်");else S.fw=Math.max(0,S.fw-x)}
  if(S.s<50&&S.a>=5){[S.fr,S.co,S.kids].forEach(a=>a.forEach(f=>f.rel=cl(f.rel-10)));(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel-10)));if(S.pt)S.sr=cl(S.sr-10);lg("😔 စိတ်ခွန်အား ၅၀% အောက်ကျသွားလို့ သူငယ်ချင်းနဲ့ မိသားစု ချစ်ခင်မှု ၁၀% စီ လျော့သွားတယ်။","r")}
  if(S.a>65&&!S.pt&&!S.kids.length)ap({s:-2});
  if((S.c>0||S.k>0||Object.values(S.hb).some(x=>x))&&R(100)<25){let e=[["ခိုးခံရ/လိမ်ခံရလို့ ပစ္စည်းတွေ ဆုံးရှုံးသွားတယ်။",{m:-300,s:-4}],["မတော်တဆ ထိခိုက်မိလို့ ဒဏ်ရာရသွားတယ်။",{h:-10,m:-300}],["နာမည်ပျက်သွားလို့ မိတ်ဆွေတွေ ဝေးကွာသွားတယ်။",()=>{S.fr.forEach(f=>f.rel=cl(f.rel-15));return{s:-5}}]][R(3)];lg("⚖️ အကျိုးဆက် - "+e[0],"r");ap(e[1])}
  if((S.gd||0)>=3&&R(100)<20){let e=[["မမျှော်လင့်ဘဲ လူကြီးတစ်ယောက်က ကူညီပေးလိုက်တယ်။",{m:300,s:3}],["ကောင်းမှုလုပ်ခဲ့လို့ ရပ်ရွာက ချီးကျူးကြတယ်။",{s:4,f:2}]][R(2)];lg("🍀 ကောင်းမှုအကျိုး - "+e[0],"r");ap(e[1])}
  S.gd=Math.max(0,(S.gd||0)-.3);if(S.fm!==null&&!(S.job&&S.job.cid>=0&&CAR[S.job.cid][6])&&smTotal()<5000)S.fm=cl(S.fm-2);let t=smTotal();if(smAvail()&&t>=1000&&S.a>=14)mv(Math.round(t/300),"လူမှုကွန်ယက်ဝင်ငွေ");
}

const HI_COST=()=>Math.round(420*EM());
function insuranceCard(){
  let c=HI_COST();
  return `<div class="c insurance-card"><b>🛡️ ကျန်းမာရေးအာမခံ</b><small>${S.healthIns?`သက်ဝင်နေပြီ · တစ်နှစ်လျှင် ${K(c)} · ဆေးရုံစရိတ် ၆၅% လျော့`:`တစ်နှစ်လျှင် ${K(c)} · မတော်တဆ/ပြင်းထန်ရောဂါ ဆေးရုံစရိတ် ၆၅% လျော့`}</small></div>`
    +(S.healthIns?`<button onclick="alert('အာမခံ သက်ဝင်နေပြီး နှစ်စဉ် ပရီမီယံ ပေးနေရပါတယ်။')">✔ အာမခံ သက်ဝင်နေပြီ</button>`:`<button onclick="buyHealthInsurance()">အာမခံ စမယ် (${K(c)}/နှစ်)</button>`);
}
function buyHealthInsurance(){
  if(S.healthIns)return alert("အာမခံ ရပြီးသား ဖြစ်ပါတယ်။");
  if(S.a<16)return alert("အသက် ၁၆ နှစ်ပြည့်မှ အာမခံ လုပ်လို့ရပါတယ်။");
  if(S.m<HI_COST())return alert("ပရီမီယံ ငွေမလောက်ဘူး။");
  S.healthIns=1;mv(-HI_COST(),"ကျန်းမာရေးအာမခံ ပရီမီယံ","အခြားစရိတ်",true);sfx("good");lg("🛡️ ကျန်းမာရေးအာမခံ စတင်သွားပြီ။ ဆေးရုံတက်ရင် စရိတ် အများစု ပြန်ရပါမယ်။","r");view();
}
const HOSP_ACC=["လမ်းမတော်တဆမှု","အလုပ်ခွင်မတော်တဆမှု","ပြုတ်ကျပြီး ဒဏ်ရာရခြင်း"];
const HOSP_MINOR=[
  {n:"တုပ်ကွေး",y:1},
  {n:"COVID-19",y:1},
  {n:"ခြေထောက်ကျိုး",y:1},
  {n:"လည်ချောင်းကျိုး",y:1},
  {n:"အစာအဆိပ်သင့်ခြင်း",y:1}
];
const HOSP_MAJOR=[
  {n:"ကင်ဆာ",y:4,cure:.14,lethal:1},
  {n:"လေဖြတ်ခြင်း (Paralysis)",y:3,cure:.2,lethal:1},
  {n:"ကိုးမာ (Coma)",y:5,cure:.5,lethal:0},
  {n:"ကျောက်ကပ်ရောဂါ",y:3,cure:.22,lethal:1},
  {n:"ပြင်းထန်အဆုတ်ရောင်ရောဂါ",y:2,cure:.32,lethal:1}
];
const HOSP_DZ=HOSP_MAJOR.map(x=>x.n);
function hospCase(cause,kind){
  let src=kind==="minor"?HOSP_MINOR:kind==="major"?HOSP_MAJOR:null;
  return (src&&src.find(x=>x.n===cause))||{n:cause,y:1,cure:0,lethal:0};
}
function hospitalize(cause,kind){
  if(!S||S.end||S.hosp||S.jail||S.mhosp||S.h<=0)return false;
  kind=kind||"accident";
  let info=hospCase(cause,kind),years=Math.max(1,info.y||1);
  let base=kind==="major"?1100:kind==="minor"?420:620;
  let cost=Math.round(base*EM()*(S.healthIns?.35:1));
  S.hosp={left:years,total:years,cause,kind,severe:kind==="major",cost,y:S.y,cure:info.cure||0,lethal:!!info.lethal,treated:0};
  if(kind==="major"){S.lastDisease=cause;S.lastDiseaseYear=S.y}
  S.hospCount=(S.hospCount||0)+1;S.ev=null;sfx("siren");
  let tone=kind==="major"?"ရေရှည်ကုသမှု":"အနားယူကုသမှု";
  lg(`🏥 ${cause} ကြောင့် ဆေးရုံ တက်လိုက်ရတယ် (${BN(years)} နှစ် · ${K(cost)})။`,"r");
  showInfoPopup("🏥 ဆေးရုံ ဝင်ရောက်ခြင်း",`<b>${cause}</b><br><br>• အမျိုးအစား - <b>${tone}</b><br>• ဆေးရုံတက်ရက် - <b>${BN(years)} နှစ်</b><br>• ကုသစရိတ် - <b>${K(cost)}/နှစ်</b>${S.healthIns?" (အာမခံ ၆၅% လျော့)":""}<br><br><small>${kind==="major"?"ဒီရောဂါက နှစ်အတန်ကြာ ကုသရနိုင်ပြီး ပြန်ကောင်းနိုင်သလို အသက်ဆုံးနိုင်ပါတယ်။":"အနားယူပြီး တစ်နှစ်အကြာမှာ ပြန်ကောင်းသွားပါမယ်။"}</small>`,false);
  return true;
}
function maybeHospital(){
  if(!S||S.end||S.hosp||S.jail||S.mhosp||S.h<=0)return false;
  if(R(100)<55||(EASY()&&R(100)<50))return false;
  if((S.hospCount||0)>=1&&S.h>=25)return false;
  let guard=S.h>=70?.15:S.h>=45?.45:1;
  if(R(1000)<14*guard*(S.a>=60?1.3:1))return hospitalize(HOSP_ACC[R(HOSP_ACC.length)],"accident");
  if(S.h<20&&R(1000)<22)return hospitalize(HOSP_MAJOR[R(HOSP_MAJOR.length)].n,"major");
  if(S.h<35&&R(1000)<28*guard)return hospitalize(HOSP_MINOR[R(HOSP_MINOR.length)].n,"minor");
  return false;
}
function hospitalRest(){use({h:4,s:2,m:-60},"ဆေးရုံ - အနားယူမယ်")}
function hospitalCall(){
  use(()=>{
    (S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+6)));
    (S.kids||[]).forEach(k=>k.rel=cl(k.rel+5));
    S.sr=cl(S.sr+5);return {s:4,f:1};
  },"ဆေးရုံ - မိသားစုကို ဖုန်းခေါ်မယ်");
}
function hospitalConsult(){
  if(S.m<250)return alert("ဆရာဝန်နဲ့ တိုင်ပင်ဖို့ ငွေမလောက်ဘူး။");
  if(S.hosp)S.hosp.treated=(S.hosp.treated||0)+1;
  use({m:-250,w:1,s:1,h:1},"ဆေးရုံ - ဆရာဝန်နဲ့ တိုင်ပင်မယ်");
}
function hospitalYear(){
  let h=S.hosp;if(!h)return next();
  serviceLoans();fin();S.y++;S.a++;S.T=5;S.medYear=0;era();
  h.left--;h.treated=h.treated||0;mv(-h.cost,"ဆေးရုံ ကုသစရိတ်","ကျန်းမာရေး");
  let gain=h.kind==="major"?(h.lethal?4:6):12;
  S.h=cl(S.h+gain+h.treated*2,METER_CAP);S.s=cl(S.s+(h.kind==="major"?1:3),METER_CAP);
  lg(`🏥 ဆေးရုံမှာ ${h.cause} အတွက် ကုသမှု ဆက်လက်လုပ်နေတယ်။ (${BN(h.left)} နှစ်ကျန်)`,"r");
  if(S.h<=0){S.hosp=null;S.deathCause=h.cause;return end()}
  let cureChance=Math.min(.92,(h.cure||0)+h.treated*.12+(S.healthIns?.08:0));
  let recovered=h.left<=0&&!h.lethal;
  if(!recovered&&h.kind==="major"&&h.left<h.total&&R(100)<cureChance*100)recovered=true;
  if(recovered){
    S.hosp=null;S.lastDisease=null;S.lastDiseaseYear=0;sfx("reborn");
    showInfoPopup("🏥 ဆေးရုံမှ ဆင်းရပြီ",`<b>${h.cause}</b> ကုသမှု အောင်မြင်ပြီး အိမ်ပြန်ရောက်ပါပြီ။<br><br><small>${h.kind==="major"?"ရေရှည်ကုသမှုအပြီး ကျန်းမာရေး ပြန်ကောင်းလာပါတယ်။":"အနားယူပြီးနောက် ပုံမှန်ဘဝ ပြန်စနိုင်ပါပြီ။"}</small>`,false);
  }else if(h.left<=0){
    S.hosp=null;S.deathCause=h.cause;
    showInfoPopup("🕯️ ကုသမှု မအောင်မြင်ခြင်း",`<b>${h.cause}</b> အတွက် ကုသမှု မအောင်မြင်ခဲ့ပါ။<br><br><small>ရေရှည်ရောဂါက ခန္ဓာကိုယ်ကို လွှမ်းမိုးသွားတယ်။</small>`,true);
    return end();
  }
  view();
}
function hospitalUI(){
  let h=S.hosp,tone=h.kind==="major"?"ရေရှည်ကုသမှု":"ပြန်လည်ကောင်းမွန်ရေး";
  let ins=S.healthIns?"သက်ဝင်":"မရှိ";
  return `<div class="mode-screen hospital-screen">
    <header class="mode-head"><span class="mode-kicker">HOSPITAL · ${tone}</span><span class="mode-year">${BN(S.y)}</span></header>
    <div class="mode-hero">
      <div class="mode-icon">🏥</div>
      <div class="mode-title"><h1>ဆေးရုံ</h1><p>${h.cause}</p></div>
      <div class="mode-big">${BN(h.left)}<small>နှစ်ကျန်</small></div>
    </div>
    <div class="mode-meta">
      <div><small>စုစုပေါင်း</small><b>${BN(h.total)} နှစ်</b></div>
      <div><small>ကုသစရိတ်</small><b>${K(h.cost)}/နှစ်</b></div>
      <div><small>အာမခံ</small><b>${ins}</b></div>
      <div><small>လှုပ်ရှားမှု</small><b>${BN(S.T)}/၅</b></div>
    </div>
    <div class="mode-section-label">ဒီနှစ် လုပ်ဆောင်ချက်</div>
    <div class="mode-actions">
      <button onclick="hospitalRest()" ${S.T<=0?"disabled":""}>🌙 အနားယူမယ်</button>
      <button onclick="hospitalCall()" ${S.T<=0?"disabled":""}>📞 မိသားစုကို ခေါ်မယ်</button>
      <button onclick="hospitalConsult()" ${S.T<=0?"disabled":""}>🩺 ဆရာဝန်နဲ့ တိုင်ပင်မယ်</button>
    </div>
    <button class="mode-next" onclick="next()">နောက်တစ်နှစ် ›</button>
  </div>`;
}
function lifestyleTabUI(){
  return insuranceCard()+lfui(1);
}
function lfui(standalone){
  S.lf=S.lf||{h:1,d:1,c:1};
  S.lfMult=S.lfMult||{h:1,d:1,c:1};
  let L=S.lf, e=EM();
  let effLabel=["ဈေးအသက်သာဆုံး (-5%/နှစ်)","အလယ်အလတ် (-1%/နှစ်)","ဈေးအကြီးဆုံး (+2%/နှစ်)"];
  let meterInfo={
    h:"နေအိမ် → မိသားစုဝင် ချစ်ခင်မှု + စိတ်ခွန်အား",
    d:"အစားအသောက် → ကျန်းမာရေး",
    c:"အဝတ်အစား → ရုပ်ရည် + ဂုဏ်သတင်း"
  };
  return (standalone?"":`<button onclick="AM=-1;view()">‹ နောက်သို့</button>`)
    +`<div class="c"><b>🏠 နေထိုင်မှုပုံစံ</b><br><small>ဈေးအသက်သာဆုံးက နှစ်စဉ် -5%၊ အလယ်အလတ်က -1%၊ ဈေးအကြီးဆုံးက +2% ပြောင်းလဲပြီး နှစ်စဉ်ကုန်ကျစရိတ်ကို နေထိုင်သည့်အတိုင်း တိုးစေပါတယ်။ ${S.house?"(အိမ်ပိုင်ရှိသဖြင့် ငှားခ မပေးရဘဲ ပြုပြင်ထိန်းသိမ်းခသာ ကျပါသည် — နေအိမ်စရိတ် ~၉၀%+ သက်သာပါသည်)":"(အိမ်ငှားနေရင် နှစ်စဉ် ငှားခ ပေးရပါသည်)"}</small></div>`
    +[["h","🏠 နေအိမ်"],["d","🍚 အစားအသောက်"],["c","👘 အဝတ်အစား"]].map(([k,t])=>{
      return `<div class="c"><b>${t}</b> · <small>${meterInfo[k]}</small></div>`
        +LF[k].map((x,j)=>{
          let cCost=lifestyleAnnualCost(k,j);
          return `<button class="${L[k]==j?"pri":""}" onclick="S.lf.${k}=${j};view()">${L[k]==j?"✔ ":""}${x[0]} (${K(cCost)}/နှစ်)</button>`;
        }).join("");
    }).join("")
    +`<div class="c"><b>🏦 ပိုင်ဆိုင်မှု</b><br><small>အိမ်ခြံ ${S.house?"ရှိ":"မရှိ"} · ကား ${S.car?"ရှိ":"မရှိ"} · ရွှေ ${K(S.gold||0)} · စုစုပေါင်း ${K(NW(S))}</small></div>`
    +ACT[7][2].map((x,j)=>S.a>=x[2]?`<button onclick="use(ACT[7][2][${j}][1],ACT[7][2][${j}][0],true)">${x[0]}</button>`:"").join("")
}

const shuf=a=>{for(let i=a.length-1;i>0;i--){let j=R(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
function nameKid(i){let k=S.kids[i];if(!k)return;let sg=pn(R(2),S.y,0,0,1);sheet(`<b>👶 ကလေးအမည်ပေးမယ်</b><div class="c">${S.pt?S.pt.n:"အိမ်ထောင်ဖက်"} အကြံပြုတဲ့နာမည် - <b>${sg}</b></div><button class="pri" onclick="nk(${i},'${sg}',1)">${sg} လို့ပဲ ပေးမယ်</button><div class="c"><input id="kn" maxlength="20" placeholder="ကိုယ်ပိုင်နာမည် ရိုက်ထည့်ပါ"></div><button onclick="nk(${i},'',0)">ကိုယ်ပိုင်နာမည် ပေးမယ်</button>`)}
function nk(i,sg,ok){let k=S.kids[i];if(ok){k.n=sg;S.sr=cl(S.sr+3);sfx("good");lg(`👶 ကလေးနာမည်ကို ${sg} လို့ ပေးလိုက်တယ်။`)}else{let v=$("kn").value.trim();if(!v)return alert("နာမည်ရိုက်ထည့်ပါ");if(R(100)<Math.max(25,Math.min(95,60+(S.sr-50)*.6))){k.n=v;sfx("good");lg(`👶 ကလေးနာမည် ${v} ကို အိမ်ထောင်ဖက် သဘောတူလိုက်တယ်။`)}else{let s2=pn(R(2),S.y,0,0,1);k.n=s2;S.sr=cl(S.sr-4);sfx("bad");lg(`👶 ${v} ကို သဘောမတူလို့ ${s2} လို့ ပေးလိုက်ရတယ်။`,"r")}}let m=$("md");if(m)m.remove();view()}

E.push({a:[18,40],wt:2,c:()=>!S.mar&&(S.par||[]).some(p=>p.al)&&(!S.pt||S.pt.st=="d"),t:"မိဘတွေက အိမ်ထောင်ပြုဖို့ တိုက်တွန်းနေတယ်။",o:[["မိဘစကားနားထောင်ပြီး ကြိုးစားကြည့်မယ်",()=>{if(R(100)<50){if(S.pt){S.pt.st="e";S.sr=cl(S.sr+5);lg(`💍 ${S.pt.n} နဲ့ စေ့စပ်ဖို့ သဘောတူလိုက်ပြီ။`,"r")}else{let g=S.g?0:1;S.pt={n:pn(g,S.y-S.a+R(7)-3,0,0,1),g,nat:"မြန်မာ",st:"e",cls:newPartnerCls()};S.sr=55+R(15);lg(`💍 မိဘတွေ မိတ်ဆက်ပေးတဲ့ ${S.pt.n} နဲ့ စေ့စပ်ဖို့ သဘောတူလိုက်ပြီ။`,"r")}}else lg("မိဘဖြစ်စေချင်သလိုတော့ ဖြစ်မလာခဲ့ဘူး။");return{s:-1}}],["အခုတော့ လက်မထပ်သေးဘူးလို့ ရှင်းပြမယ်",()=>{(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel-4)));return{s:1}}]]});

if(document.addEventListener){
  document.addEventListener("pointerdown",e=>{
    try{au()}catch(_){}
    let t=e.target;
    if(t&&t.closest&&t.closest("button,#tb b,.av,.m")){
      rip(e);
      sfx("click");
    }
  },true);
}

function reschool(){let ma=S.sys==10?16:17;if(S.job)return alert("အလုပ်ကနေ အရင်ထွက်ပါ");S.dr=0;S.mf=S.a>ma?1:0;sfx("good");lg("📚 ကျောင်းပြန်တက်ဖို့ ဆုံးဖြတ်လိုက်ပြီ။","r");view()}
const INS=[["piano","စန္ဒယား"],["guitar","ဂစ်တာ"],["drum","ဒရမ်"],["saung","စောင်း"],["pattala","ပတ္တလား"],["violin","တယော"],["vocal","အဆိုပညာ"]];
const insLv=k=>Math.min(5,Math.floor(((S.ins||{})[k]||0)/4)),instMax=()=>Math.max(0,...INS.map(x=>insLv(x[0])));
function practice(k,n){S.ins=S.ins||{};let b=insLv(k);S.ins[k]=(S.ins[k]||0)+1+(S.w>=70?.5:0);let a=insLv(k);lg(`🎵 ${n} လေ့ကျင့်တယ် (အဆင့် ${BN(a)})${a>b?" - အဆင့်တက်သွားပြီ!":""}`,a>b?"r":"");if(a>b)sfx("levelup");return{s:2,w:1,m:-100}}
const SMP=[["fb","Facebook",2012],["yt","YouTube",2012],["ig","Instagram",2014],["tt","TikTok",2019]];
const smTotal=()=>Object.values(S.sm||{}).reduce((a,b)=>a+b,0);
const smAvail=()=>!!(S&&S.y>=2012&&S.a>=13);
function post(k,n,y0){if(!smAvail())return alert("အင်တာနက်နဲ့ လူမှုကွန်ယက် မရနိုင်သေးပါ။"),false;if(S.y<y0)return alert(`${n} ကို ${BN(y0)} ခုနှစ်နောက်ပိုင်းမှ သုံးလို့ရမယ်`),false;S.sm=S.sm||{};let g=Math.round(20+R(60)+S.l*.5+S.w*.3),vir=R(100)<8;if(vir)g*=30+R(120);S.sm[k]=(S.sm[k]||0)+g;let t=smTotal();if(S.fm===null&&t>=5000)S.fm=15;lg(`📱 ${n} မှာ Content တင်တယ် - ${vir?"လူတွေ ဝိုင်းရှယ်ကြလို့ လူသိများသွားပြီ! ":""}ကြည့်ရှုသူ စုစုပေါင်း ${BN(t)}`,vir?"r":"");if(vir)sfx("levelup");return R(10)<1?{s:-2}:{s:1,f:t>=5000?1:0}}

ACT.push(["🎵","တူရိယာနဲ့ အဆိုပညာ",INS.map(x=>[x[1]+" လေ့ကျင့်မယ်",()=>practice(x[0],x[1]),5])]);
ACT.push(["📱","လူမှုကွန်ယက်",SMP.map(x=>[x[1]+" မှာ Content တင်မယ်",()=>post(x[0],x[1],x[2]),13,x[2]])]);
ACT[5][2].push(["အသင်း/ပွဲတော်မှာ လူသစ်တွေနဲ့ မိတ်ဆက်မယ်",()=>{if(R(100)<(S.l<50?25:40)&&S.fr.length<6){let fg=R(2);S.fr.push({n:pn(fg,S.y-S.a+R(5)-2,0,S.e,false),rel:45,g:fg});lg("🧑‍🤝‍🧑 သူငယ်ချင်းအသစ်တစ်ယောက် ရလာတယ်။")}return{s:2}},10]);

const NEWC=[
["ဘာသာရေးခေါင်းဆောင်","ဘာသာရေးအကူ|ဘာသာရေးဆရာ|ဘာသာရေးခေါင်းဆောင်ငယ်|ဘာသာရေးခေါင်းဆောင်|ဘာသာရေးအကြီးအကဲ",()=>S.a>=20,900,18,0,1],
["ရပ်ရွာခေါင်းဆောင်","အသင်းအဖွဲ့ဝင်|ရပ်ကွက်/ကျေးရွာ လူကြီး|အသင်းဥက္ကဋ္ဌ|ရပ်ရွာအကြီးအကဲ|ဒေသလူထုခေါင်းဆောင်",()=>S.a>=25,900,18,0,1],
["အနုပညာရှင် (ရုပ်ရှင်/ဇာတ်ခုံ)","အားမွေးအနုပညာရှင်|ဇာတ်ပို့အနုပညာရှင်|နာမည်ရအနုပညာရှင်|ထင်ရှားတဲ့အနုပညာရှင်|ထိပ်တန်းအနုပညာရှင်",()=>S.l>=50||instMax()>=1,1050,18,0,1],
["ဂီတပညာရှင်","လမ်းဘေးတီးမှုတ်သူ|ပွဲတီးဝိုင်းဝင်|ဂီတအဖွဲ့ဝင်|နာမည်ရဂီတပညာရှင်|ထိပ်တန်းဂီတပညာရှင်",()=>instMax()>=2,1050,18,0,1],
["စာရေးဆရာ","စာမူရေးသူ|ဝတ္ထုတိုရေးသူ|ဝတ္ထုရှည်စာရေးဆရာ|နာမည်ကြီးစာရေးဆရာ|စာပေဆုရ စာရေးဆရာ",MU,1050,18,0,1],
["Content ဖန်တီးသူ (Vlogger)","ဝါသနာအလိုက် ဖန်တီးသူ|နာမည်ရ Content Creator|လူကြိုက်များ Vlogger|ထိပ်တန်း Influencer|မီဒီယာကုမ္ပဏီပိုင်ရှင်",()=>smAvail()&&smTotal()>=20000,750,18,0,1]
];
NEWC.forEach(c=>{CAR.push(c);J.push([c[0]+" ("+c[1].split("|")[0]+")",()=>c[2]()&&(!c[5]||GV()),c[3],c[4]])});
CAR[6][6]=1;CAR[10][2]=()=>insLv("vocal")>=2;
const gt=(i,y1,cy)=>{let f=CAR[i][2];CAR[i][2]=()=>f()&&S.y>=y1&&(S.rg==0||S.y>=cy)};
gt(7,1995,2008);gt(11,1995,2010);gt(16,1995,2010);gt(19,1950,1995);gt(20,1988,1995);gt(21,1990,2010);gt(22,1960,2000);gt(23,1990,1995);gt(24,1948,9999);gt(25,1950,9999);
gt(29,1948,1960);gt(30,1948,1962);

function rip(e){let s=document.createElement("span");s.className="rp";s.style.left=e.clientX+"px";s.style.top=e.clientY+"px";document.body.appendChild(s);setTimeout(()=>s.remove(),650)}


// ── Expanded content pack (append-only for backward-compatible saves) ──
// The economy stores values in thousand-MMK units. Recurring wages and
// recurring household budgets are annualized from monthly reference values.
MJ.push(
 {n:"စာရင်းကိုင်နှင့် ဘဏ္ဍာရေး",s:"a",min:56,d:3,j:"biz"},
 {n:"စိတ်ပညာနှင့် လူမှုရေး",s:"a",min:58,d:4,j:"art"},
 {n:"သတင်းမီဒီယာနှင့် ဆက်သွယ်ရေး",s:"a",min:54,d:3,j:"art"},
 {n:"အစားအသောက်နှင့် ဟိုတယ်စီမံခန့်ခွဲမှု",s:"a",min:50,d:3,j:"biz"},
 {n:"ဒေတာသိပ္ပံနှင့် AI",s:"s",min:72,d:4,j:"cs"},
 {n:"အသက်မွေးဝမ်းကျောင်း ဒီပလိုမာ",s:"*",min:40,d:2,j:"art",low:1}
);

CERTS.push(
 ["ဒစ်ဂျစ်တယ်စျေးကွက်သင်တန်း",1,420,"marketing"],
 ["စိုက်ပျိုးရေးနည်းပညာသင်တန်း",1,320,"agri"],
 ["လျှပ်စစ်နှင့် ဆိုလာပြုပြင်ရေး",2,520,"solar"],
 ["စက်ပြင်နှင့် EV နည်းပညာ",2,600,"mechanic"],
 ["အရေးပေါ်ရှေးဦးသူနာပြု",1,260,"firstaid"],
 ["Project Management သင်တန်း",1,480,"pm"]
);

const EXTRA_CAREERS=[
 ["စိုက်ပျိုးရေးနည်းပညာရှင်","စိုက်ပျိုးရေးအကူ|ကွင်းဆင်းနည်းပညာရှင်|စိုက်ပျိုးရေးအကြံပေး|စီမံကိန်းတာဝန်ခံ|စိုက်ပျိုးရေးပညာရှင်",()=>S.a>=18&&S.rg>0||CT("agri"),1250,18,0,1],
 ["ဆိုလာ/လျှပ်စစ်နည်းပညာရှင်","အလုပ်သင်|လျှပ်စစ်ပြုပြင်ရေးသမား|ဆိုလာတပ်ဆင်ရေးနည်းပညာရှင်|အဖွဲ့ခေါင်းဆောင်|နည်းပညာလုပ်ငန်းပိုင်ရှင်",()=>CT("solar")||HM("eng","sci")(),1650,18,0,1],
 ["စက်ပြင်/EV နည်းပညာရှင်","အလုပ်သင်စက်ပြင်|စက်ပြင်|အကြီးတန်းစက်ပြင်|ဝပ်ရှော့ကြီးကြပ်သူ|ဝပ်ရှော့ပိုင်ရှင်",()=>CT("mechanic")||HM("eng")(),1500,18,0,1],
 ["ဒစ်ဂျစ်တယ်စျေးကွက်ကျွမ်းကျင်သူ","Content အကူ|Digital Marketing ဝန်ထမ်း|Campaign Specialist|Marketing Manager|အတိုင်ပင်ခံ",()=>CT("marketing")||HM("biz","bba","cs")(),1800,18,0,1],
 ["ဒေတာခွဲခြမ်းစိတ်ဖြာသူ","Data Assistant|Junior Data Analyst|Data Analyst|Senior Analyst|Data Science Lead",()=>HM("cs")()&&S.w>=65,2400,18,0,1],
 ["လူမှုရေး/အကြံပေးဝန်ထမ်း","အကူဝန်ထမ်း|လူမှုရေးဝန်ထမ်း|အကြံပေး|Senior Counsellor|အဖွဲ့ခေါင်းဆောင်",()=>HM("art")()||CT("firstaid"),1450,18,0,1],
 ["ပို့ကုန်/သွင်းကုန် ကုန်သွယ်ရေး","ဂိုဒေါင်အကူ|ကုန်သွယ်ရေးဝန်ထမ်း|Import/Export Officer|ကုန်သွယ်ရေးမန်နေဂျာ|လုပ်ငန်းရှင်",()=>S.lang>=1&&S.a>=18,1900,18,0,1],
 ["အွန်လိုင်းသင်ကြားရေးဆရာ","သင်ကြားရေးအကူ|Online Tutor|သင်ရိုးဖန်တီးသူ|ပညာရေးအကြံပေး|သင်ကြားရေးလုပ်ငန်းရှင်",()=>S.w>=65&&S.lang>=1,1550,18,0,1]
];
EXTRA_CAREERS.forEach(c=>{CAR.push(c);J.push([c[0]+" ("+c[1].split("|")[0]+")",()=>c[2]()&&(!c[5]||GV()),c[3],c[4]])});

// More event variety with meaningful trade-offs and contextual gates.
E.push(
 {a:[16,28],wt:2,c:()=>!S.job&&S.a>=16,t:"မိတ်ဆွေတစ်ဦးက အလုပ်သင်အခွင့်အရေးတစ်ခု မိတ်ဆက်ပေးလာတယ်။",o:[
  ["အခကြေးငွေနည်းပေမယ့် သင်ယူခွင့်ကောင်းတဲ့ အလုပ်သင်ကို ရွေးမယ်",{w:3,s:2,m:-120}],
  ["ချက်ချင်းဝင်ငွေရမယ့် အလုပ်ကို ရှာမယ်",{m:180,s:1}],
  ["ကိုယ်ပိုင် Portfolio တည်ဆောက်မယ်",{w:2,m:-60}]]},
 {a:[18,45],wt:2,c:()=>S.job&&!S.job.b,t:"လုပ်ငန်းခွင်မှာ Digital Skill အသစ်တစ်ခု သင်ယူဖို့ အခွင့်အရေးရလာတယ်။",o:[
  ["သင်တန်းတက်ပြီး အချိန်ပေးမယ်",{w:4,m:-180}],
  ["အလုပ်ပြီးမှ ကိုယ်တိုင်လေ့လာမယ်",{w:2,s:-1}],
  ["အခုအလုပ်ကိုပဲ အာရုံစိုက်မယ်",{m:80}]]},
 {a:[20,55],wt:2,c:()=>S.m>500,t:"မိသားစုအိမ်မှာ မိုးယိုပြီး ပြုပြင်ဖို့ လိုလာတယ်။",o:[
  ["အရေးကြီးတဲ့နေရာတွေကို အရင်ပြင်မယ်",{m:-450,h:2,s:2}],
  ["အပြည့်အစုံ ပြုပြင်မယ်",{m:-900,s:4}],
  ["နောက်နှစ်မှ ပြင်မယ်",{s:-3}]]},
 {a:[18,50],wt:2,c:()=>S.a>=18,t:"ဘဏ်/မိုဘိုင်းငွေကြေးဝန်ဆောင်မှုက စုဆောင်းငွေအစီအစဉ်တစ်ခု ကမ်းလှမ်းလာတယ်။",o:[
  ["ဝင်ငွေရဲ့ အနည်းငယ်ကို အရေးပေါ်ရန်ပုံငွေ စုမယ်",()=>({m:-Math.min(S.m,Math.round(S.m*.08)),w:1,s:3})],
  ["လက်ထဲမှာပဲ ငွေထားမယ်",{s:1}],
  ["အန္တရာယ်မြင့် ရင်းနှီးမြှုပ်နှံမှုကို ရှောင်မယ်",{w:2}]]},
 {a:[18,60],wt:2,c:()=>S.a>=18&&S.rg===1,t:"ကျေးရွာမှာ ရာသီဥတုမမှန်လို့ စိုက်ပျိုးရေးအထွက်နှုန်း ထိခိုက်လာတယ်။",o:[
  ["မျိုးစေ့/ရေစီမံခန့်ခွဲမှုနည်းလမ်းသစ် သုံးမယ်",{m:-250,w:3}],
  ["အလုပ်အကိုင်အပို ရှာမယ်",{m:120,s:-1}],
  ["ရပ်ရွာနဲ့ အတူကူညီမယ်",{s:3,f:2}]]},
 {a:[18,40],wt:2,c:()=>S.a>=18&&S.lang>=1,t:"နိုင်ငံတကာအဖွဲ့အစည်းတစ်ခုက အဝေးမှအလုပ်လုပ်ဖို့ အင်တာဗျူးခေါ်တယ်။",o:[
  ["အင်တာဗျူးအတွက် ပြင်ဆင်မယ်",{w:3,m:-80}],
  ["အခွင့်အရေးကို လက်ခံစမ်းသပ်မယ်",()=>R(100)<55+S.w*.3?{m:500,w:2,s:2}:{s:-3,m:-100}],
  ["လက်ရှိအလုပ်ကို ဆက်လုပ်မယ်",{s:1}]]},
 {a:[25,65],wt:1,c:()=>S.mar&&S.pt,t:"အိမ်ထောင်ဖက်နဲ့ အလုပ်-မိသားစု အချိန်ခွဲဝေမှုအပေါ် သဘောထားကွဲလွဲလာတယ်။",o:[
  ["တစ်ပတ်တာ အချိန်ဇယား အတူတူရေးဆွဲမယ်",()=>{S.sr=cl(S.sr+8);return{s:2}}],
  ["အလုပ်ကိုပဲ ဦးစားပေးမယ်",()=>{S.sr=cl(S.sr-8);return{m:100}}],
  ["မိသားစုနေ့တစ်နေ့ သတ်မှတ်မယ်",()=>{S.sr=cl(S.sr+5);return{m:-80}}]]},
 {a:[14,22],wt:2,c:()=>S.a>=14&&S.a<=22,t:"ကျောင်း/ရပ်ရွာက ပြိုင်ပွဲတစ်ခုမှာ ပါဝင်ဖို့ ဖိတ်ခေါ်ခံရတယ်။",o:[
  ["အသင်းနဲ့ ပါဝင်ယှဉ်ပြိုင်မယ်",{w:2,s:3,l:2}],
  ["စီစဉ်ကူညီသူအဖြစ် ပါဝင်မယ်",{s:3,f:2}],
  ["စာ/အလုပ်ကို ဦးစားပေးမယ်",{w:1}]]}
);
E.push(
 {a:[6,12],wt:2,c:()=>!S.dr&&S.sc>0,t:"စာသင်ခန်းမှာ ကိုယ့်ပုံဆွဲစာအုပ်ကို သူငယ်ချင်းတွေ သဘောကျနေကြတယ်။",o:[["အတူတူ ပုံဆွဲမယ်",{s:2,w:1}],["ပုံဆွဲနည်း သင်ပေးမယ်",{s:2,f:1}],["ကိုယ့်အလုပ်ကို ဆက်လုပ်မယ်",{w:1}]]},
 {a:[13,17],wt:2,c:()=>!S.dr&&S.sc>0,t:"စာမေးပွဲ၊ သူငယ်ချင်းတွေနဲ့ မိသားစုမျှော်လင့်ချက်တွေ တစ်ပြိုင်နက်တည်း ဖိအားပေးနေတယ်။",o:[["အလုပ်တွေကို အစီအစဉ်ဆွဲပြီး ယုံကြည်ရသူတစ်ဦးနဲ့ တိုင်ပင်မယ်",{w:2,s:3}],["တစ်ညလုံး မအိပ်ဘဲ အားလုံးကို ပြီးအောင်လုပ်မယ်",{w:1,h:-2,s:-3}],["ကျောင်းအကြံပေး/မိသားစုကို အကူအညီတောင်းမယ်",{s:3,w:1}]]},
 {a:[18,32],wt:2,c:()=>!!S.job&&!S.job.b&&S.ex<=3,t:"အလုပ်အစပိုင်းမှာ ကိုယ်လုပ်ထားတဲ့ အမှားသေးသေးကို အဖွဲ့က သတိထားမိသွားတယ်။",o:[["တာဝန်ယူပြီး ပြင်ဆင်နည်းကို မေးမယ်",{w:2,s:2}],["မသိသလို နေမယ်",{s:-3}],["အတွေ့အကြုံရှိတဲ့ လုပ်ဖော်ကိုင်ဖက်ဆီ အကြံတောင်းမယ်",{w:1,s:2}]]},
 {a:[22,50],wt:2,c:()=>S.kids.some(k=>S.y-k.by<6),t:"အလုပ်များတဲ့နေ့မှာ ကလေးငယ်နဲ့ အချိန်ပေးဖို့ ခက်နေတယ်။",o:[["ဖုန်းပိတ်ပြီး အချိန်တိုတိုပဲဖြစ်ဖြစ် အတူကစားမယ်",()=>{S.kids.filter(k=>S.y-k.by<6).forEach(k=>k.rel=cl(k.rel+6));return{s:2}}],["မိသားစုနဲ့ အလုပ်ချိန်ကို ညှိနှိုင်းမယ်",()=>{S.kids.filter(k=>S.y-k.by<6).forEach(k=>k.rel=cl(k.rel+3));return{m:-100,s:1}}],["အလုပ်ကိုပဲ ဆက်လုပ်မယ်",()=>{S.kids.filter(k=>S.y-k.by<6).forEach(k=>k.rel=cl(k.rel-5));return{m:100}}]]},
 {a:[35,75],wt:2,c:()=>S.par.some(p=>p.al&&S.y-p.by>60),t:"မိဘတစ်ဦးရဲ့ ဆေးခန်းချိန်းဆိုမှုနဲ့ ကိုယ့်အလုပ်အစီအစဉ် တိုက်နေတယ်။",o:[["အချိန်ညှိပြီး အတူလိုက်ပို့မယ်",{m:-120,s:2}],["မောင်နှမ/ဆွေမျိုးနဲ့ တာဝန်ခွဲမယ်",{s:2,w:1}],["အခုအပတ်ကို ကျော်လိုက်မယ်",{s:-3}]]},
 {a:[60,100],wt:2,c:()=>!S.job&&!S.end,t:"အလုပ်အနားယူပြီးနောက် နေ့စဉ်ဘဝကို ပုံစံအသစ်နဲ့ စီစဉ်ဖို့ လိုလာတယ်။",o:[["မိတ်ဆွေတွေနဲ့ အပတ်စဉ် တွေ့ဆုံဖို့ ချိန်းမယ်",{s:3}],["မြေးတွေကို ကိုယ်တတ်တဲ့အရာ သင်ပေးမယ်",{s:3,w:1}],["နေ့တိုင်း အနည်းငယ် လမ်းလျှောက်မယ်",{h:2,s:1}]]}
);

// Interactive practical drills: short simulations with probabilistic outcomes.
const FIELD_DRILLS=[
 ["အလုပ်အင်တာဗျူး Simulation",()=>{let score=S.w*.45+(S.lang||0)*8+(S.ad||0)*3+R(26);return score>=55?{w:2,s:3,m:180}:{w:1,s:-2,m:-40}}],
 ["အရေးပေါ်ဘတ်ဂျက် စီမံခြင်း",()=>({m:-Math.min(S.m,Math.round(S.m*.05)),w:3,s:2})],
 ["လုပ်ငန်းငယ် Market Research",()=>{let score=S.w*.4+S.s*.25+R(35);return score>=55?{w:3,m:220,s:1}:{w:2,m:-80}}],
 ["Community Project စီစဉ်ခြင်း",()=>{let score=S.s*.45+S.w*.25+R(30);return score>=50?{s:4,f:2,w:1}:{s:1,f:1,m:-60}}],
 ["ပထမဦးဆုံးအကူအညီ လေ့ကျင့်ခြင်း",()=>({h:2,w:2,s:1,m:-70})]
];
ACT.push(["🧩","လက်တွေ့စိန်ခေါ်မှုများ",FIELD_DRILLS.map(x=>[x[0],x[1],14])]);

// ── Stage 4 gameplay systems: skill progression, city mini-games and business operations ──
// Kept as an append-only layer so existing save slots and career/degree indexes remain valid.
const STAGE3_SKILLS = [
  {id:"craft",icon:"🛠️",name:"လက်မှုပညာ",desc:"ပြုပြင်ရေး၊ ထုတ်လုပ်ရေးနှင့် လက်တွေ့ကျွမ်းကျင်မှု"},
  {id:"trade",icon:"🤝",name:"အရောင်းအဝယ်",desc:"ဖောက်သည်ဝန်ဆောင်မှု၊ ဈေးနှုန်းညှိနှိုင်းမှု"},
  {id:"analysis",icon:"🧠",name:"ခွဲခြမ်းစိတ်ဖြာမှု",desc:"သုတေသန၊ စီမံကိန်းနှင့် ပြဿနာဖြေရှင်းမှု"},
  {id:"care",icon:"🩺",name:"ပြုစုစောင့်ရှောက်မှု",desc:"ကျန်းမာရေး၊ ပထမအကူအညီနှင့် လူမှုကူညီမှု"},
  {id:"fitness",icon:"🏃",name:"ကိုယ်လက်ကြံ့ခိုင်မှု",desc:"အားကစား၊ လှုပ်ရှားမှုနှင့် ခံနိုင်ရည်"},
  {id:"leadership",icon:"🌟",name:"ခေါင်းဆောင်မှု",desc:"အသင်းအဖွဲ့၊ ဆက်သွယ်ရေးနှင့် စီမံခန့်ခွဲမှု"}
];
const STAGE3_CHALLENGES = {
  trade:{title:"ဈေးဆိုင်မှာ ဈေးနှုန်းညှိနှိုင်းခြင်း",choices:[
    {label:"အရည်အသွေးနဲ့ တန်ဖိုးကို ရှင်းပြမယ်",base:2,good:{trade:2,leadership:1,m:140},bad:{trade:1,m:-30}},
    {label:"အထူးလျှော့ဈေး ပေးမယ်",base:1,good:{trade:1,m:70,s:1},bad:{trade:1,m:-90}},
    {label:"ဖောက်သည်လိုအပ်ချက်ကို အရင်နားထောင်မယ်",base:3,good:{trade:2,care:1,s:2},bad:{trade:1,s:1}}
  ]},
  craft:{title:"အိမ်သုံးပစ္စည်း ပြုပြင်ရေး",choices:[
    {label:"အရင်ဆုံး ချို့ယွင်းချက်ကို စစ်ဆေးမယ်",base:3,good:{craft:2,analysis:1,w:1},bad:{craft:1,m:-40}},
    {label:"အပိုပစ္စည်းကို ချက်ချင်းလဲမယ်",base:1,good:{craft:1,m:-20},bad:{craft:1,m:-100}},
    {label:"ကျွမ်းကျင်သူဆီ အကြံဉာဏ်တောင်းမယ်",base:2,good:{craft:1,leadership:1,s:1},bad:{craft:1,m:-20}}
  ]},
  care:{title:"အရေးပေါ်အကူအညီ ဆုံးဖြတ်ချက်",choices:[
    {label:"ပတ်ဝန်းကျင်လုံခြုံမှုကို အရင်စစ်မယ်",base:3,good:{care:2,analysis:1,w:1},bad:{care:1,s:-1}},
    {label:"အကူအညီခေါ်ပြီး လူနာကို စောင့်ကြည့်မယ်",base:3,good:{care:2,leadership:1,s:2},bad:{care:1,s:1}},
    {label:"မသေချာတဲ့ ကုသမှုကို ကိုယ်တိုင်မလုပ်ဘူး",base:2,good:{care:1,w:2},bad:{care:1}}
  ]},
  analysis:{title:"လုပ်ငန်းငယ်အတွက် အချက်အလက်ရွေးချယ်ခြင်း",choices:[
    {label:"ကုန်ကျစရိတ်နဲ့ ဝယ်လိုအားကို နှိုင်းယှဉ်မယ်",base:3,good:{analysis:2,trade:1,w:2},bad:{analysis:1,w:1}},
    {label:"ပြိုင်ဘက်ဆိုင်ရဲ့ ဈေးနှုန်းကို လေ့လာမယ်",base:2,good:{analysis:1,trade:2,w:1},bad:{analysis:1}},
    {label:"အချက်အလက်မလုံလောက်သေးလို့ စမ်းသပ်ရောင်းချမယ်",base:2,good:{analysis:2,m:80},bad:{analysis:1,m:-40}}
  ]},
  leadership:{title:"ရပ်ရွာပွဲတော် စီစဉ်ခြင်း",choices:[
    {label:"တာဝန်တွေကို အဖွဲ့ဝင်အလိုက် ခွဲဝေမယ်",base:3,good:{leadership:2,trade:1,f:2},bad:{leadership:1,s:-1}},
    {label:"လူတိုင်းရဲ့ အကြံပြုချက်ကို စုဆောင်းမယ်",base:2,good:{leadership:2,care:1,s:2},bad:{leadership:1,s:1}},
    {label:"ဘတ်ဂျက်နဲ့ အချိန်ဇယားကို အရင်သတ်မှတ်မယ်",base:3,good:{leadership:1,analysis:2,w:1},bad:{leadership:1}}
  ]},
  fitness:{title:"အားကစားအစီအစဉ် ရွေးချယ်ခြင်း",choices:[
    {label:"ကိုယ့်အခြေအနေနဲ့ကိုက်ညီတဲ့ အရှိန်နဲ့ လေ့ကျင့်မယ်",base:3,good:{fitness:2,h:3,s:1},bad:{fitness:1,h:-1}},
    {label:"အဖွဲ့လိုက် အားကစားလုပ်မယ်",base:2,good:{fitness:2,leadership:1,h:2},bad:{fitness:1,h:1}},
    {label:"အနားယူချိန်ပါ ထည့်သွင်းစီစဉ်မယ်",base:2,good:{fitness:1,analysis:1,h:2},bad:{fitness:1,h:1}}
  ]}
};
function ensureGameplayState(){
  if(!S)return;
  S.schemaVersion=Math.max(6,S.schemaVersion||0);
  S.loans=S.loans||[];S.crime=S.crime||null;S.jail=S.jail||null;S.birth=S.birth||null;
  S.medYear=S.medYear||0;S.healthIns=S.healthIns||0;S.teachCount=S.teachCount||0;
  S.hosp=S.hosp||null;S.hospCount=S.hospCount||0;if(S.hospBudget==null)S.hospBudget=1;S.fortune=S.fortune||null;S.fortuneResult=S.fortuneResult||"";S.scholName=S.scholName||"";
  S.jobBan=S.jobBan||0;S.therapy=S.therapy||0;S.mhosp=S.mhosp||null;S.mhospCount=S.mhospCount||0;
  if(S.pt&&S.pt.cls==null)S.pt.cls=1;
  S.surpriseCount=S.surpriseCount||0;
  S.scholUni=S.scholUni||"";S.scholStipend=S.scholStipend||0;
  if(S.yb&&S.yb.it)Object.keys(S.yb.it).forEach(l=>{if(typeof S.yb.it[l]==="number")S.yb.it[l]={v:S.yb.it[l],cat:catOf(l,S.yb.it[l])}});
  S.skills=S.skills||{};
  STAGE3_SKILLS.forEach(k=>{let v=S.skills[k.id];if(typeof v==="number")S.skills[k.id]={xp:v};else if(!v)S.skills[k.id]={xp:0};});
  S.activeChallenge=S.activeChallenge||null;
  S.cityPlayedYear=S.cityPlayedYear||{};
  S.cityCollection=S.cityCollection||{};
  if(S.job&&S.job.b){S.job.ops=S.job.ops||{quality:1,marketing:0,staff:0,stock:2,reputation:0};}
}
function skillLevel(id){let v=S.skills&&S.skills[id];return Math.min(5,Math.floor((v?v.xp:0)/4));}
function addSkillXP(id,n){ensureGameplayState();if(!S.skills[id])S.skills[id]={xp:0};let before=skillLevel(id);S.skills[id].xp=Math.min(20,(S.skills[id].xp||0)+n);let after=skillLevel(id);if(after>before){sfx("levelup");lg(`🌟 ${STAGE3_SKILLS.find(x=>x.id===id).name} အဆင့် ${BN(after)} ရောက်ပြီ။`,"r");}return after>before;}
function stage3SkillsUI(){
  ensureGameplayState();
  let h=`<div class="c"><b>🎯 ကျွမ်းကျင်မှုတိုးတက်ရေး</b><p>လုပ်ငန်းခွင်နဲ့ နေ့စဉ်ဘဝမှာ အသုံးဝင်တဲ့ ကျွမ်းကျင်မှု ၆ မျိုးကို လက်တွေ့လုပ်ဆောင်မှုတွေကနေ တိုးတက်စေပါ။</p><small>အဆင့်တစ်ဆင့်တက်ရန် XP ၄ မှတ် လိုအပ်သည် · အများဆုံး အဆင့် ၅</small></div>`;
  if(S.activeChallenge){let c=STAGE3_CHALLENGES[S.activeChallenge];h+=`<div class="c challenge-card"><b>🧩 ${c.title}</b><small>အခြေအနေကို သေချာစဉ်းစားပြီး ရွေးချယ်ပါ။</small>${c.choices.map((x,i)=>`<button onclick="stage3ResolveChallenge('${S.activeChallenge}',${i})" ${S.T<=0?"disabled":""}>${x.label}</button>`).join("")}<button class="secondary" onclick="S.activeChallenge=null;view()">မလုပ်တော့ဘူး</button></div>`;}
  h+=STAGE3_SKILLS.map(k=>{let xp=S.skills[k.id].xp||0,lv=skillLevel(k.id);return `<div class="c skill-card"><div class="skill-head"><b>${k.icon} ${k.name}</b><strong>Lv ${BN(lv)}/၅</strong></div><small>${k.desc}</small><div class="skill-track"><i style="width:${xp/20*100}%"></i></div><small>XP ${BN(Math.floor(xp))}/၂၀</small><button onclick="stage3Practice('${k.id}')" ${S.T<=0||S.a<8?"disabled":""}>လေ့ကျင့်ရန် (၁ လှုပ်ရှားမှု)</button><button class="secondary" onclick="stage3Challenge('${k.id}')" ${S.T<=0||S.a<12?"disabled":""}>🧩 လက်တွေ့စိန်ခေါ်မှု</button></div>`}).join("");
  h+=`<div class="c"><b>ယခုနှစ် လှုပ်ရှားမှု ${BN(S.T)}/၅</b><br><small>လေ့ကျင့်မှုနှင့် စိန်ခေါ်မှုတိုင်းသည် တစ်နှစ်တာ လှုပ်ရှားမှုအမှတ်တစ်မှတ် အသုံးပြုသည်။</small></div>`;return h;
}
function stage3Practice(id){
  let k=STAGE3_SKILLS.find(x=>x.id===id);if(!k||S.a<8)return;
  use(()=>{addSkillXP(id,1);let fx={w:1};if(id==="fitness")fx.h=2;if(id==="care")fx.s=1;if(id==="trade")fx.s=1;if(id==="craft")fx.w=1;if(id==="analysis")fx.w=2;if(id==="leadership")fx.s=2;return fx;},k.name+" လေ့ကျင့်");
}
function stage3Challenge(id){
  let k=STAGE3_SKILLS.find(x=>x.id===id),c=STAGE3_CHALLENGES[id];if(!k||!c||S.a<12)return;
  S.activeChallenge=id;view(1);
}
function stage3ResolveChallenge(id,index){
  let c=STAGE3_CHALLENGES[id],pick=c&&c.choices[index];if(!pick)return;
  S.activeChallenge=null;
  use(()=>{let score=skillLevel(id)+pick.base+Math.random()*2,success=score>=3.2;addSkillXP(id,success?1.5:1);let fx=Object.assign({},success?pick.good:pick.bad);if(success)lg("🏅 စိန်ခေါ်မှု အောင်မြင်တယ်။","r");else lg("📘 ရလဒ်က မပြည့်စုံသေးပေမယ့် အတွေ့အကြုံ ရရှိတယ်။");return fx;},c.title);
}
function stage3BusinessUI(){
  ensureGameplayState();let j=S.job;
  if(!j||!j.b){let employed=!!j;return `<div class="c"><b>🏪 ကိုယ်ပိုင်လုပ်ငန်း စီမံခန့်ခွဲမှု</b><p>ကုန်ပစ္စည်း၊ အရည်အသွေး၊ ဝန်ထမ်းနဲ့ ကြော်ငြာကို ကိုယ်တိုင်စီမံပြီး လုပ်ငန်းအမြတ်/အရှုံးကို နှစ်စဉ် စောင့်ကြည့်ပါ။</p></div>`+(employed?`<div class="c">လက်ရှိ ${j.n} အလုပ်ကို အရင်ထွက်ပြီးမှ ကိုယ်ပိုင်လုပ်ငန်း စတင်နိုင်မယ်။</div>`:`<div class="c"><b>လုပ်ငန်းစတင်ရန်</b><small>ငွေလုံလောက်ရင် ငွေသားနဲ့၊ မလောက်ရင် ဘဏ်က ၇% အတိုးနဲ့ ချေးပြီး စတင်နိုင်ပါတယ်။ စီမံခန့်ခွဲမှုကောင်းရင် အတိုးလျော့ပြီး ကြွေးပိုမြန်ဆပ်ရပါမယ်။</small></div>`+BZ.map((b,i)=>`<button onclick="bz(${i})" ${S.a<18||S.m+Math.max(0,bizLoanCap()-totalDebt())<b[1]?"disabled":""}>${b[0]} တည်ထောင်မယ် · ${K(b[1])}${S.m<b[1]?" (ဘဏ်ချေးငွေ)":""}</button>`).join(""));}

  let bl=findBizLoan();
  let o=j.ops,cap=j.cap||1000,rep=Math.max(0,Math.min(100,30+(o.reputation||0)*5+skillLevel("trade")*3)),mgmt=bizManagement(j);
  return `<div class="c biz-hero"><b>🏪 ${j.n}</b><p>လုပ်ငန်းအဆင့် ${BN(j.lvl||0)} · စုစုပေါင်းအမြတ်/အရှုံး ${K(j.pf||0)}</p><small>အရင်းအနှီး ${K(cap)} · ယုံကြည်မှု ${BN(rep)}% · စီမံခန့်ခွဲမှု ${BN(mgmt)}%</small></div>
    ${bl?`<div class="c biz-loan"><b>🏦 လုပ်ငန်းချေးငွေ</b><p>ကျန် <b class="r">${K(bl.bal)}</b> · အတိုး ${BN(bl.rate)}% · အပိုဆပ်ခ ${BN(bl.credit||0)} ကြိမ်</p><small>အမြတ်ရပြီး စီမံခန့်ခွဲမှု ၅၅%+ ရှိရင် ဘဏ်က ကြွေးပိုဆပ်ပေးပြီး ၇၅%+ မှာ အတိုး ၁% လျော့ပေးပါတယ်။</small></div>`:""}
    <div class="biz-stats"><div><b>⭐ ${BN(o.quality)}</b><small>အရည်အသွေး</small></div><div><b>📦 ${BN(o.stock)}</b><small>ကုန်ပစ္စည်း</small></div><div><b>👥 ${BN(o.staff)}</b><small>ဝန်ထမ်း</small></div><div><b>📣 ${BN(o.marketing)}</b><small>ကြော်ငြာ</small></div></div>
    <div class="c"><b>🧰 လုပ်ငန်းလည်ပတ်မှု</b><small>စီမံခန့်ခွဲမှုတစ်ခုစီသည် လှုပ်ရှားမှုတစ်မှတ်နှင့် လုပ်ငန်းအရင်းအနှီးအချို့ အသုံးပြုမည်။</small></div>
    <button onclick="stage3Biz('stock')" ${S.T<=0||S.m<cap*.08||o.stock>=5?"disabled":""}>📦 ကုန်ပစ္စည်း ပြန်ဖြည့်မယ် · ${K(cap*.08)}</button>
    <button onclick="stage3Biz('quality')" ${S.T<=0||S.m<cap*.1||o.quality>=5?"disabled":""}>⭐ အရည်အသွေး မြှင့်မယ် · ${K(cap*.1)}</button>
    <button onclick="stage3Biz('marketing')" ${S.T<=0||S.m<cap*.06||o.marketing>=5?"disabled":""}>📣 ကြော်ငြာ/အွန်လိုင်းမြှင့်တင်မယ် · ${K(cap*.06)}</button>
    <button onclick="stage3Biz('staff')" ${S.T<=0||S.m<cap*.12||o.staff>=3?"disabled":""}>👥 ဝန်ထမ်းခန့်မယ် · ${K(cap*.12)}</button>
    <button onclick="stage3Biz('research')" ${S.T<=0||S.m<cap*.04?"disabled":""}>📊 ဈေးကွက်သုတေသနလုပ်မယ် · ${K(cap*.04)}</button>
    <button class="secondary" onclick="stage3Biz('launch')" ${S.T<=0||o.stock<=0?"disabled":""}>🚀 အထူးရောင်းအားလှုပ်ရှားမှု စမယ်</button>
    <div class="c"><b>💡 လုပ်ငန်းအကြံပြုချက်</b><br><small>ကုန်ပစ္စည်းမရှိရင် ရောင်းအားကျနိုင်တယ်။ အရည်အသွေးနဲ့ ဝန်ဆောင်မှုက ဖောက်သည်ယုံကြည်မှုကို တိုးစေတယ်။ ကြော်ငြာအလွန်အကျွံလုပ်ခြင်းထက် အရည်အသွေးနဲ့ ဈေးကွက်ကို ညီမျှအောင် စီမံပါ။</small></div>`;
}
function stage3BusinessUI(){return famBizCardUI()+stage3BusinessUI_()}
function stage3BusinessUI_(){
  ensureGameplayState();let j=S.job;
  if(!j||!j.b){
    let employed=!!j;
    let h=`<div class="c"><b>🏪 ကိုယ်ပိုင်လုပ်ငန်း Tycoon စီမံခန့်ခွဲမှု</b><p>ဈေးနှုန်းမူဝါဒ၊ ကုန်လက်ကျန်၊ အရည်အသွေး၊ ဝန်ထမ်းနဲ့ ရောင်းအားမြှင့်တင်မှုတွေကို ကိုယ်တိုင်ဆုံးဖြတ်ပါ။ ဆုံးရှုံးမှုကြီးရင် သို့မဟုတ် ၃ နှစ်ဆက်တိုက် ရှုံးရင် လုပ်ငန်းပိတ်သိမ်းသွားနိုင်ပါတယ်။</p></div>`;
    if(employed)return h+`<div class="c">လက်ရှိ <b>${j.n}</b> အလုပ်မှ ထွက်ပြီးမှ ကိုယ်ပိုင်လုပ်ငန်း စတင်နိုင်ပါမည်။</div>`;
    return h+`<div class="c"><b>လုပ်ငန်းစတင်ရန်</b><small>မိမိငွေဖြင့် စတင်နိုင်သလို လိုအပ်ပါက ဘဏ်ချေးငွေဖြင့်လည်း စတင်နိုင်ပါသည်။</small></div>`
      +BZ.map((b,i)=>{
        let cost=bzCost(i);
        return `<button onclick="bz(${i})" ${S.a<18||S.m+Math.max(0,bizLoanCap()-totalDebt())<cost?"disabled":""}>${b[0]} စတင်မယ် · ${K(cost)}${S.m<cost?" (ဘဏ်ချေးငွေပါမည်)":""}</button>`;
      }).join("");
  }

  let bl=findBizLoan();
  let o=j.ops,cap=j.cap||1,tier=o.priceTier||1;
  let tierNames=["ဈေးသက်သာ (ဖောက်သည်များ)","မျှတသောဈေး","ပရီမီယံ (အမြတ်နှုန်းမြင့်)"];
  let rep=Math.max(0,Math.min(100,30+(o.reputation||0)*5+skillLevel("trade")*3)),mgmt=bizManagement(j);
  let riskPct=Math.min(100,Math.max(0,Math.round((Math.max(0,-(j.pf||0))/(cap*1.35))*100)));
  return `<div class="c biz-hero"><b>🏪 ${j.n}</b><p>အဆင့် ${BN(j.lvl||0)} · စုစုပေါင်း အမြတ်/ရှုံး <b>${(j.pf||0)>=0?"+":"−"}${K(Math.abs(j.pf||0))}</b></p><small>အရင်းအနှီး ${K(cap)} · ယုံကြည်မှု ${BN(rep)}% · စီမံမှု ${BN(mgmt)}% · ပိတ်သိမ်းအန္တရာယ် ${BN(riskPct)}%</small></div>`
    +(bl?`<div class="c biz-loan"><b>🏦 လုပ်ငန်းချေးငွေ</b><p>လက်ကျန် <b class="r">${K(bl.bal)}</b> · အတိုး ${BN(bl.rate)}%</p><small>စီမံမှု ၅၅%+ ရှိလျှင် ဘဏ်က ကြွေးပိုလျှော့ပေးပြီး ၇၅%+ တွင် အတိုး ၁% လျှော့ပေးပါသည်။</small></div>`:"")
    +`<div class="biz-stats"><div><b>⭐ ${BN(o.quality)}</b><small>အရည်အသွေး</small></div><div><b>📦 ${BN(o.stock)}</b><small>ကုန်လက်ကျန်</small></div><div><b>👥 ${BN(o.staff)}</b><small>ဝန်ထမ်း</small></div><div><b>📣 ${BN(o.marketing)}</b><small>ကြော်ငြာ</small></div></div>`
    +`<div class="c"><b>💲 ဈေးနှုန်းမူဝါဒ - ${tierNames[tier]}</b><br><small>ဈေးနှုန်းမူဝါဒ ပြောင်းခြင်းသည် လှုပ်ရှားမှုအမှတ် မကုန်ပါ။</small><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">`
    +tierNames.map((tn,ti)=>`<button class="${tier===ti?"pri":""}" onclick="S.job.ops.priceTier=${ti};view()">${tn}</button>`).join("")
    +`</div></div>`
    +`<div class="c"><b>🧰 လုပ်ငန်းလည်ပတ်မှု (၁ လှုပ်ရှားမှုစီ)</b></div>`
    +`<button onclick="stage3Biz('stock')" ${S.T<=0||S.m<+(cap*.08).toFixed(3)||o.stock>=5?"disabled":""}>📦 ကုန်ပစ္စည်း ဖြည့်မယ် · ${K(+(cap*.08).toFixed(3))}</button>`
    +`<button onclick="stage3Biz('quality')" ${S.T<=0||S.m<+(cap*.1).toFixed(3)||o.quality>=5?"disabled":""}>⭐ အရည်အသွေး မြှင့်မယ် · ${K(+(cap*.1).toFixed(3))}</button>`
    +`<button onclick="stage3Biz('marketing')" ${S.T<=0||S.m<+(cap*.06).toFixed(3)||o.marketing>=5?"disabled":""}>📣 ကြော်ငြာမြှင့်တင်မယ် · ${K(+(cap*.06).toFixed(3))}</button>`
    +`<button onclick="stage3Biz('staff')" ${S.T<=0||S.m<+(cap*.12).toFixed(3)||o.staff>=3?"disabled":""}>👥 ဝန်ထမ်း ခန့်မယ် · ${K(+(cap*.12).toFixed(3))}</button>`
    +`<button onclick="stage3Biz('research')" ${S.T<=0||S.m<+(cap*.04).toFixed(3)?"disabled":""}>📊 ဈေးကွက်လေ့လာမယ် · ${K(+(cap*.04).toFixed(3))}</button>`
    +`<button onclick="stage3Biz('expand')" ${S.T<=0||S.m<+(cap*.25).toFixed(3)?"disabled":""}>🏗️ ဆိုင်ခွဲ/အရင်းအနှီး တိုးချဲ့မယ် · ${K(+(cap*.25).toFixed(3))}</button>`
    +`<button class="secondary" onclick="stage3Biz('launch')" ${S.T<=0||o.stock<=0?"disabled":""}>🚀 အထူးရောင်းအားပွဲ ကျင်းပမယ်</button>`;
}
function stage3Biz(action){
  ensureGameplayState();let j=S.job;if(!j||!j.b)return;let o=j.ops,cap=j.cap||1,fees={stock:.08,quality:.1,marketing:.06,staff:.12,research:.04,expand:.25,launch:.14},fee=+(cap*fees[action]).toFixed(3);
  if(S.T<=0)return noTurns();if(S.m<fee)return alert("လက်ကျန်ငွေ မလောက်သေးပါ။");
  if(action==="quality"&&o.quality>=5||action==="marketing"&&o.marketing>=5||action==="staff"&&o.staff>=3)return alert("ဒီအပိုင်းက အမြင့်ဆုံးအဆင့် ရောက်နေပါပြီ။");
  if(action==="launch"&&o.stock<=0)return alert("ရောင်းအားပွဲ ကျင်းပရန် ကုန်လက်ကျန် အရင်ဖြည့်ပါ။");
  use(()=>{
    mv(-fee,"လုပ်ငန်းရင်းနှီးမြှုပ်နှံ - "+action,"လုပ်ငန်းရင်းနှီးမြှုပ်နှံ");
    if(action==="stock"){o.stock=Math.min(5,o.stock+2);lg("📦 ကုန်လက်ကျန် တိုးလာသဖြင့် ဝယ်လိုအားကို ဖြည့်ဆည်းနိုင်ပြီ။");}
    if(action==="quality"){o.quality++;o.reputation=(o.reputation||0)+1;lg("⭐ ထုတ်ကုန်/ဝန်ဆောင်မှု အရည်အသွေး ပိုကောင်းလာပြီ။");}
    if(action==="marketing"){o.marketing++;lg("📣 ကြော်ငြာလှုပ်ရှားမှုကြောင့် ဖောက်သည်အသစ်တွေ ပိုသိလာပြီ။");}
    if(action==="staff"){o.staff++;lg("👥 ဝန်ထမ်းအင်အား တိုးလာသဖြင့် ဝန်ဆောင်မှု ပိုမြန်ဆန်လာပြီ။");}
    if(action==="research"){addSkillXP("analysis",1);addSkillXP("trade",.5);o.reputation=(o.reputation||0)+1;lg("📊 ဈေးကွက်အခြေအနေကို သေချာလေ့လာပြီး ဗျူဟာ ပိုကောင်းလာပြီ။");}
    if(action==="expand"){
      j.cap=+(cap*1.2).toFixed(3);o.reputation=(o.reputation||0)+1;addSkillXP("leadership",1);
      lg(`🏗️ လုပ်ငန်းအရင်းအနှီး ${K(j.cap)} အထိ တိုးချဲ့လိုက်ပြီ။`);
    }
    if(action==="launch"){
      o.stock=Math.max(0,o.stock-1);
      let priceBonus=(o.priceTier===0?1.2:o.priceTier===2?-0.8:0.3);
      let score=skillLevel("trade")+o.quality+o.marketing+priceBonus+Math.random()*3;
      if(score>=4.6){
        let gain=+(cap*(.24+o.quality*.03)).toFixed(3);
        mv(gain,"လုပ်ငန်းအမြတ်","လုပ်ငန်းအမြတ်");
        j.pf=+((j.pf||0)+gain).toFixed(3);
        o.reputation=(o.reputation||0)+2;addSkillXP("trade",1);
        lg(`🎉 အထူးရောင်းအားပွဲ အောင်မြင်ပြီး ${K(gain)} အမြတ်ရရှိလိုက်ပြီ။`,"r");
      }else{
        let loss=+(cap*.08).toFixed(3);
        mv(-loss,"လုပ်ငန်းရင်းနှီးမြှုပ်နှံ","လုပ်ငန်းရင်းနှီးမြှုပ်နှံ");
        j.pf=+((j.pf||0)-loss).toFixed(3);
        o.reputation=Math.max(0,(o.reputation||0)-1);
        lg(`📉 ရောင်းအားပွဲ မျှော်မှန်းသလောက် မအောင်မြင်ဘဲ ${K(loss)} ကုန်ကျသွားသည်။`,"r");
      }
    }
    if(action!=="launch")addSkillXP("leadership",.5);
    return {w:1,s:1};
  },({stock:"ကုန်ပစ္စည်း ဖြည့်",quality:"အရည်အသွေး မြှင့်",marketing:"ကြော်ငြာလုပ်",staff:"ဝန်ထမ်းခန့်",research:"ဈေးကွက်လေ့လာ",expand:"လုပ်ငန်းတိုးချဲ့",launch:"အထူးရောင်းအားပွဲ"})[action]);
}


// ── Law enforcement: arrest → court → sentence → prison ────────────────────
const CRIME_INFO={
  corruption:{name:"အဂတိလိုက်စားမှု",years:[3,6],fine:2500},
  crime:{name:"ပြစ်မှုကျူးလွန်မှု",years:[2,4],fine:1200},
  theft:{name:"ခိုးယူမှု",years:[1,3],fine:900},
  fraud:{name:"လိမ်လည်မှု",years:[2,5],fine:1800},
  robbery:{name:"ဓားပြမှု",years:[4,8],fine:3200},
  murder:{name:"လူသတ်မှု",years:[10,18],fine:8000},
  suicide:{name:"မိမိကိုယ်ကို ထိခိုက်စေရန် ကြိုးပမ်းမှု",years:[1,3],fine:600}
};
function arrest(kind,label){
  let info=CRIME_INFO[kind]||CRIME_INFO.crime;
  S.crime={kind,label:label||info.name,y:S.y,evidence:Math.max(S.c||0,S.k||0,1)};
  S.ar=1;S.c=0;S.k=0;S.ev=null;sfx("siren");
  lg(`🚓 ${info.name} အတွက် ဖမ်းဆီးခံလိုက်ရတယ်။ တရားရုံးကို ရင်ဆိုင်ရမယ်။`,"r");
  return mk("🚓 ရဲက လက်ချုပ်ချုပ်လိုက်ပြီ။ တရားရုံးမှာ ဘယ်လို ရင်ဆိုင်မလဲ?",[
    ["တရားရုံးကို ကိုယ်တိုင် ရင်ဆိုင်မယ်",()=>courtVerdict(false,false),"အထောက်အထား ရှိနေရင် အပြစ်ရှားနှုန်း မြင့်တယ်"],
    ["ရှေ့နေငှားပြီး ခုခံမယ် (-၁၂သိန်း)",()=>{if(S.m<1200){alert("ရှေ့နေခ ငွေမလောက်ဘူး။");return false}mv(-1200,"ရှေ့နေခ","အခြားစရိတ်",true);return courtVerdict(true,false)},"အပြစ်ရှားနှုန်း လျော့ပြီး ပြစ်ဒဏ် တစ်နှစ်လျော့နိုင်"],
    ["ပြစ်ဝန်ခံပြီး တောင်းပန်မယ်",()=>courtVerdict(false,true),"ပြစ်ဒဏ် လျော့ဖို့ အခွင့်ရှိပေမယ့် အပြစ်ရှိတယ်လို့ သတ်မှတ်ခံရမယ်"]
  ]);
}
function courtVerdict(lawyer,confess){
  let c=S.crime||{kind:"crime"},info=CRIME_INFO[c.kind]||CRIME_INFO.crime;
  let guilty=confess||R(100)<(lawyer?58:88);
  let yrs=guilty?Math.max(1,info.years[0]+R(info.years[1]-info.years[0]+1)-(lawyer?1:0)-(confess?1:0)):0;
  let fine=guilty?Math.round(info.fine*(lawyer?.7:1)):0;
  if(fine)mv(-fine,"တရားရုံး ဒဏ်ကြေး/ပြန်လျော်ငွေ","အခြားစရိတ်",true);
  if(guilty){
    S.jail={left:yrs,total:yrs,kind:c.kind,reason:info.name,y:S.y};
    S.ar=1;S.c=0;S.k=0;S.job=null;if(S.fm!==null)S.fm=0;
    sfx("gavel");
    showInfoPopup("⚖️ တရားရုံး စီရင်ချက်",`<b>${info.name}</b> အမှုမှာ <b>အပြစ်ရှိသည်</b> ဟု ဆုံးဖြတ်လိုက်ပါသည်။<br><br>• ထောင်ဒဏ် <b>${BN(yrs)} နှစ်</b>${fine?`<br>• ဒဏ်ကြေး/ပြန်လျော်ငွေ <b>${K(fine)}</b>`:""}<br><br><small>ထောင်ထဲမှာ စာဖတ်၊ တရားထိုင်၊ လေ့ကျင့်ခန်း၊ အကျဉ်းသားအလုပ်၊ ဆူပူမှု၊ လာဘ်ပေးမှုနဲ့ အယူခံမှုတွေ လုပ်နိုင်ပါတယ်။</small>`);
    return {s:-18,h:-8,l:-4};
  }
  S.c=0;S.k=0;S.crime=null;S.ar=0;sfx("good");
  showInfoPopup("⚖️ တရားရုံး စီရင်ချက်",`<b>${info.name}</b> အမှုမှာ <b>အပြစ်မရှိ</b> ဟု လွတ်မြောက်ခွင့် ရသွားပါတယ်။ ဂုဏ်သိက္ခာ ပြန်တက်လာတယ်။`);
  return {s:6,f:2};
}
function jailYear(){
  let j=S.jail;if(!j)return next();
  serviceLoans();fin();
  j.left--;S.y++;S.a++;S.T=5;era();
  S.h=cl(S.h-4,METER_CAP);S.s=cl(S.s-5,METER_CAP);S.w=cl(S.w+1,METER_CAP);
  mv(-150,"ထောင်နေထိုင်စရိတ်","အခြားစရိတ်");
  lg(`🚔 ${BN(S.y)} · ${j.reason} အတွက် ${j.left>0?BN(j.left)+" နှစ်ကျန်သေးတယ်":"ပြစ်ဒဏ်ပြီးဆုံးပြီ"}။`,"r");
  if(j.left<=0){
    S.jail=null;S.crime=null;S.ar=0;S.c=0;S.k=0;sfx("reborn");
    showInfoPopup("🕊️ ထောင်မှ လွတ်မြောက်ခြင်း",`<b>${BN(j.total)} နှစ်</b> ပြစ်ဒဏ် ပြီးဆုံးပြီး လွတ်မြောက်သွားပါပြီ။ ဘဝကို အသစ်ပြန်စဖို့ အခွင့်ရှိပါပြီ။`);
  }
  view();
}
const PRISON_ACTS=[
  ["📖 စာဖတ်မယ်",()=>({w:3,s:1})],
  ["🧘 တရားထိုင်မယ်",meditateFx(()=>({s:5,h:1}))],
  ["🏃 ကိုယ်လက်လှုပ်ရှား လုပ်မယ်",()=>({h:3,s:1})],
  ["🔨 အကျဉ်းသားအလုပ် လုပ်မယ်",()=>({m:120+R(80),h:-1,s:-1})],
  ["🔥 ဆူပူမယ်",()=>{
    let ok=R(100)<35;
    if(S.jail)S.jail.left=Math.max(0,S.jail.left+(ok?-1:1));
    S.badHistory=(S.badHistory||0)+2;
    return {c:1,s:ok?2:-6,h:ok?-2:-6,f:ok?1:-2};
  }],
  ["💸 လာဘ်ပေးမယ်",()=>{
    if(S.m<400){alert("လာဘ်ပေးဖို့ ငွေမလောက်ဘူး။");return false}
    let ok=R(100)<55;
    if(ok&&S.jail)S.jail.left=Math.max(0,S.jail.left-1);
    return {m:-400,c:ok?0:1,s:ok?3:-4,f:ok?1:-2};
  }],
  ["⚖️ အယူခံတင်မယ်",()=>{
    let ok=R(100)<25;
    if(ok&&S.jail)S.jail.left=Math.max(0,S.jail.left-1);
    return {w:1,s:ok?3:-1};
  }]
];
function prisonAct(i){
  if(!S.jail||!PRISON_ACTS[i])return;
  let a=PRISON_ACTS[i],total=S.jail.total;sfx("event");
  use(()=>{
    let r=typeof a[1]=="function"?a[1]():a[1];
    if(r===false)return false;
    if(S.jail&&S.jail.left<=0){
      S.jail=null;S.crime=null;S.ar=0;S.c=0;S.k=0;sfx("reborn");
      showInfoPopup("🕊️ ထောင်မှ လွတ်မြောက်ခြင်း",`<b>${BN(total)} နှစ်</b> ပြစ်ဒဏ် မကုန်ဆုံးခင်မှာပဲ လွတ်မြောက်သွားပါပြီ။ ဘဝကို အသစ်ပြန်စဖို့ အခွင့်ရှိပါပြီ။`);
    }
    return r;
  },"ထောင် - "+a[0].slice(2));
}
function jailUI(){
  let j=S.jail;
  return `<div class="mode-screen prison-screen">
    <header class="mode-head"><span class="mode-kicker">PRISON · ပြစ်ဒဏ်</span><span class="mode-year">${BN(S.y)}</span></header>
    <div class="mode-hero">
      <div class="mode-icon">🚔</div>
      <div class="mode-title"><h1>အကျဉ်းခန်း</h1><p>${j.reason}</p></div>
      <div class="mode-big">${BN(j.left)}<small>နှစ်ကျန်</small></div>
    </div>
    <div class="mode-meta">
      <div><small>ပြစ်ဒဏ်</small><b>${BN(j.total)} နှစ်</b></div>
      <div><small>ရာဇဝတ်မှတ်တမ်း</small><b>${BN(S.c||0)}</b></div>
      <div><small>လှုပ်ရှားမှု</small><b>${BN(S.T)}/၅</b></div>
    </div>
    <div class="mode-section-label">အကျဉ်းခန်း လုပ်ဆောင်ချက်</div>
    <div class="mode-actions">${PRISON_ACTS.map((x,i)=>`<button onclick="prisonAct(${i})" ${S.T<=0?"disabled":""}>${x[0]}</button>`).join("")}</div>
    <button class="mode-next" onclick="next()">နောက်တစ်နှစ် ›</button>
  </div>`;
}

const CRIME_JOBS=[
  {n:"👛 ပိုက်ဆံအိတ် လျှိုမယ်",age:12,min:80,pay:180,rate:42,risk:18,kind:"theft"},
  {n:"🛍️ ဈေးဆိုင်က ပစ္စည်း ခိုးမယ်",age:14,min:150,pay:320,rate:34,risk:26,kind:"theft"},
  {n:"📄 စာချုပ်လိမ်လည်မယ်",age:16,min:300,pay:700,rate:26,risk:34,kind:"fraud"},
  {n:"📱 အွန်လိုင်း လိမ်ညာငွေတောင်းမယ်",age:16,min:200,pay:520,rate:24,risk:36,kind:"fraud"},
  {n:"🏦 ဓားပြတိုက်မယ်",age:18,min:900,pay:1600,rate:12,risk:60,kind:"robbery"},
  {n:"🚢 တရားမဝင် ပစ္စည်း သယ်မယ်",age:18,min:1200,pay:2400,rate:14,risk:55,kind:"crime"},
  {n:"💬 ငွေညှင်းတောင်းမယ်",age:18,min:600,pay:1100,rate:18,risk:48,kind:"crime"}
];
function crimeRate(c){
  return Math.max(3,Math.min(75,c.rate+(S.w-50)*.12+(S.s-50)*.12-(S.c||0)*4-(S.k||0)*4));
}
function crimeUI(){
  if(!S||S.a<12||S.end||S.jail||S.hosp||S.mhosp)return "";
  let h=`<div class="c situation-card danger"><b>🕳️ ငွေရှာ မှုခင်းများ</b><small>အောင်မြင်ရင် ငွေရမယ်။ မိရင် ဖမ်းဆီးခံရပြီး တရားရုံး ရင်ဆိုင်ရမယ်။</small></div>`;
  h+=CRIME_JOBS.map((c,i)=>S.a>=c.age?`<button class="danger" ${S.T<=0?"disabled":""} onclick="doCrime(${i})">${c.n}</button>`:"").join("");
  if(S.a>=18)h+=`<button class="danger" ${S.T<=0?"disabled":""} onclick="doMurder()">🔪 လုပ်ကြေးနဲ့ လူသတ်မယ် · မိရင် ၁၀–၁၈ နှစ်</button>`;
  if(S.a>=16)h+=`<button class="danger" ${S.T<=0?"disabled":""} onclick="suicidePrompt()">🕯️ မိမိကိုယ်ကို ထိခိုက်စေမယ် · စိတ်ရောဂါကု/ဖမ်းဆီး</button>`;
  return h;
}
function triggerArrest(kind,label){
  if(S.a<16){ap({s:-3,w:-1});lg("📢 ကလေးဖြစ်လို့ ဆရာ/မိဘတွေက ဆုံးမပြီး ပြန်လွှတ်ပေးတယ်။ နောက်ထပ် မလုပ်ရဘူး။","r");S.ev=null;S.crime=null;view();return null}
  if(R(100)<(EASY()?65:25)){ap({s:-3,m:-Math.round(S.m*.05)});lg("🚓 ရဲက သတိပေးပြီး ဒဏ်ကြေးအနည်းငယ်နဲ့ ပြန်လွှတ်ပေးတယ်။","r");S.ev=null;S.crime=null;view();return null}
  let ev=arrest(kind,label);
  S.ev=ev;
  if(ev&&ev.o.length>1){
    showDecisionPopup("🚓 ဖမ်းဆီးခံလိုက်ရပြီ",
      `<b>${ev.t}</b><br><br><small>ဒီ popup ထဲကနေပဲ တရားရုံးမှာ ဘယ်လို ရင်ဆိုင်မလဲ ရွေးပါ။</small>`,
      ev.o.map(x=>optHtml(x[0],x[1])),"pk");
  }
  view();
  return ev;
}
function doCrime(i){
  let c=CRIME_JOBS[i];if(!c)return;
  if(S.a<c.age)return alert("အသက် "+BN(c.age)+" ပြည့်မှ ဒီလုပ်ငန်း လုပ်လို့ရပါတယ်။");
  if(S.T<=0)return noTurns();
  let cash=S.a>=16?S.m:(S.fw||0);
  if(cash<c.min)return alert("ဒီမှုခင်းအတွက် အနည်းဆုံး "+K(c.min)+" လိုပါတယ်။");
  S.T--;
  let ok=R(100)<crimeRate(c);
  if(ok){
    let gain=Math.round(c.pay*EM()*(.8+R(7)/10));
    ap({m:gain,c:1,s:-2,f:-3});
    S.badHistory=(S.badHistory||0)+1;
    sfx("cash");lg(`🕳️ ${c.n} အောင်မြင်ပြီး ${K(gain)} ရသွားတယ်။ ရာဇဝတ်မှတ်တမ်း ကျန်နေတယ်။`,"r");
    checkMilestones();view();return;
  }
  let loss=Math.round(c.pay*EM()*.35);
  ap({m:-Math.min(cash,loss),h:-Math.max(1,Math.round(c.risk/12)),s:-8,f:-6});
  sfx("bad");lg(`🚓 ${c.n} မိသွားပြီး ဆုံးရှုံးမှု ရှိသွားတယ်။`,"r");
  triggerArrest(c.kind,c.n);
}
function doMurder(){
  if(S.a<18)return alert("အသက် ၁၈ ပြည့်မှ ဒီရွေးချယ်မှု ပေါ်ပါတယ်။");
  if(S.T<=0)return noTurns();
  S.T--;
  let ok=R(100)<6;
  if(ok){
    let gain=Math.round(6000*EM()*(.8+R(6)/10));
    ap({m:gain,c:2,k:2,s:-10,f:-30,h:-5});
    S.badHistory=(S.badHistory||0)+4;
    sfx("cash");lg(`🔪 လူသတ်မှု အောင်မြင်သွားပေမယ့် သက်သေတွေ ကျန်နေတယ်။ ${K(gain)} ရထားပေမယ့် နောက်နှစ်မှာ ဖမ်းခံရနိုင်တယ်။`,"r");
    checkMilestones();view();return;
  }
  ap({h:-10,s:-12,f:-20});
  sfx("bad");lg("🚓 လူသတ်ရန် ကြိုးပမ်းမှု မအောင်မြင်ဘဲ ဖမ်းဆီးခံလိုက်ရတယ်။","r");
  triggerArrest("murder","လူသတ်ရန် ကြိုးပမ်းမှု");
}
function suicidePrompt(){
  if(S.a<16)return alert("ဒီရွေးချယ်မှုက အသက် ၁၆ နှစ်အထက် အတွက်ပဲ ဖြစ်ပါတယ်။");
  if(S.jail||S.hosp||S.mhosp)return alert("လက်ရှိ အခြေအနေမှာ ဒီရွေးချယ်မှု မရှိပါ။");
  showDecisionPopup("🕯️ နောက်ဆုံး ဆုံးဖြတ်ချက်",
    `ဒီအချိန်က အရမ်းခက်ခဲနေတယ်။ မလုပ်တော့ဘဲ အကူအညီတောင်းလို့လည်း ရပါတယ်။<br><br><small>ဆက်လုပ်ရင် အောင်မြင်လျှင် စိတ်ရောဂါကု ၁၀ နှစ်၊ မအောင်မြင်လျှင် ဖမ်းဆီးခံရမယ်။</small>`,
    ["မလုပ်တော့ပါ · အကူအညီတောင်းမယ်","ဆက်လုပ်မယ်"],"suicideAnswer");
}
const LOW_JOB_IDX=[0,1,2];
function isLowRankJob(i){
  if(LOW_JOB_IDX.includes(i))return true;
  let cid=i-3;
  return cid>=0&&!!CAR[cid]&&CAR[cid][3]<=1100&&typeof CAR[cid][2]==="function";
}
function joinTherapy(){
  if(!S.jobBan)return alert("ဒီလုပ်ဆောင်ချက်က စိတ်ရောဂါကုပြီး အလုပ်ပြန်ရှာနေသူအတွက် ဖြစ်ပါတယ်။");
  if(S.mhosp||S.hosp||S.jail)return alert("လက်ရှိ အခြေအနေမှာ therapy မစနိုင်သေးပါ။");
  if(S.therapy)return alert("အပတ်စဉ် therapy လုပ်နေပြီးသား ဖြစ်ပါတယ်။");
  S.therapy=1;sfx("good");
  lg("💬 အပတ်စဉ် စိတ်ကု therapy စတင်လိုက်ပြီ။ နှစ်စဉ် လှုပ်ရှားမှု ၂ ခု အလိုအလျောက် ကုန်ပြီး နိမ့်ပါးအလုပ်တွေ ပြန်လုပ်ခွင့်ရမယ်။","r");
  view();
}
function suicideAnswer(i){
  let d=$("md");if(d)d.remove();
  if(i===0){
    sfx("good");S.s=cl(S.s+4);lg("🌤️ အကူအညီတောင်းလိုက်ပြီ။ စိတ်ကျရောဂါက ကုသလို့ရပါတယ်။","r");view();return;
  }
  if(i!==1)return;
  if(S.T<=0)return noTurns();
  S.T--;S.jobBan=1;S.therapy=0;
  let ok=R(100)<5;
  if(ok){commitMentalHospital();return;}
  ap({h:-18,s:-20,f:-10});
  sfx("bad");lg("🚓 လူတွေ ကယ်လိုက်ပြီး ရဲက စိတ်ရောဂါကု စာရင်းသွင်းခိုင်းတယ်။ အလုပ်ပြန်လုပ်ခွင့် မရတော့ဘူး။","r");
  triggerArrest("suicide","မိမိကိုယ်ကို ထိခိုက်စေရန် ကြိုးပမ်းမှု");
}
function commitMentalHospital(){
  S.hosp=null;S.ev=null;S.job=null;S.co=[];S.dep=1;S.jobBan=1;S.therapy=0;
  S.mhosp={left:10,total:10,y:S.y,cause:"စိတ်ကျရောဂါကြောင့် ပြင်းထန်စိတ်ဒဏ်ရာ",treated:0};
  S.mhospCount=(S.mhospCount||0)+1;
  sfx("siren");
  showInfoPopup("🏚️ စိတ်ရောဂါကု ဆေးရုံသို့ ပို့ဆောင်ခြင်း",
    `<b>${BN(10)} နှစ်</b> စိတ်ရောဂါကု ကုသမှုခံယူရမယ်။<br><br><small>ပြန်ထွက်ပြီးနောက် အလုပ်အသစ်၊ ကိုယ်ပိုင်လုပ်ငန်းနဲ့ အချိန်ပိုင်းအလုပ်တွေ လုပ်ခွင့် မရတော့ပါ။</small>`,false);
  view();
}
const MENTAL_ACTS=[
  ["🛌 အနားယူမယ်",()=>({h:3,s:2})],
  ["💬 စိတ်ကု ဆွေးနွေးမယ်",()=>{if(S.mhosp)S.mhosp.treated=(S.mhosp.treated||0)+1;return {m:-150,s:5,w:1}}],
  ["🧘 တရားထိုင်မယ်",meditateFx(()=>({s:4,h:1}))],
  ["📞 မိသားစုကို ခေါ်မယ်",()=>{(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+5)));(S.kids||[]).forEach(k=>k.rel=cl(k.rel+4));S.sr=cl(S.sr+4);return {s:4,f:1}}],
  ["💊 ဆေးညွှန်း တိုင်ပင်မယ်",()=>{if(S.mhosp)S.mhosp.treated=(S.mhosp.treated||0)+1;return {m:-250,h:2,s:2}}]
];
function mentalAct(i){
  let a=MENTAL_ACTS[i];if(!S.mhosp||!a)return;
  if(S.T<=0)return noTurns();
  use(()=>typeof a[1]=="function"?a[1]():a[1],"စိတ်ရောဂါကု - "+a[0].slice(2));
}
function mentalYear(){
  let m=S.mhosp;if(!m)return next();
  serviceLoans();fin();S.y++;S.a++;S.T=5;S.medYear=0;era();
  m.left--;m.treated=m.treated||0;
  let cost=Math.round(300*EM()*(S.healthIns?.5:1));
  mv(-cost,"စိတ်ရောဂါကု ကုသစရိတ်","ကျန်းမာရေး");
  S.h=cl(S.h+2+m.treated*.5,METER_CAP);S.s=cl(S.s+1+m.treated*.5,METER_CAP);
  lg(`🏚️ စိတ်ရောဂါကုမှာ ကုသမှု ဆက်လက်လုပ်နေတယ်။ (${BN(m.left)} နှစ်ကျန်)`,"r");
  if(m.left<=0){
    S.mhosp=null;S.dep=0;S.s=Math.max(35,S.s);sfx("reborn");
    showInfoPopup("🏚️ စိတ်ရောဂါကု ပြီးဆုံး",
      `${BN(m.total)} နှစ် ကုသမှုပြီး အိမ်ပြန်ရောက်ပါပြီ။<br><br><small>အလုပ်ပြန်လုပ်ချင်ရင် 💼 အခြေအနေ › 💼 အလုပ်မှာ အပတ်စဉ် therapy စတင်ပါ။ နှစ်စဉ် လှုပ်ရှားမှု ၂ ခု ကုန်ပြီး နိမ့်ပါးအလုပ်တွေ ပြန်လုပ်ခွင့်ရမယ်။</small>`,false);
  }
  view();
}
function mentalUI(){
  let m=S.mhosp;
  return `<div class="mode-screen mental-screen">
    <header class="mode-head"><span class="mode-kicker">MENTAL CARE · စိတ်ရောဂါကု</span><span class="mode-year">${BN(S.y)}</span></header>
    <div class="mode-hero">
      <div class="mode-icon">🏚️</div>
      <div class="mode-title"><h1>စိတ်ရောဂါကု ဆေးရုံ</h1><p>${m.cause}</p></div>
      <div class="mode-big">${BN(m.left)}<small>နှစ်ကျန်</small></div>
    </div>
    <div class="mode-meta">
      <div><small>စုစုပေါင်း</small><b>${BN(m.total)} နှစ်</b></div>
      <div><small>ကုသမှု</small><b>${BN(m.treated||0)} ကြိမ်</b></div>
      <div><small>အလုပ်ခွင့်</small><b>မရှိ</b></div>
      <div><small>လှုပ်ရှားမှု</small><b>${BN(S.T)}/၅</b></div>
    </div>
    <div class="mode-section-label">ဒီနှစ် လုပ်ဆောင်ချက်</div>
    <div class="mode-actions">${MENTAL_ACTS.map((x,i)=>`<button onclick="mentalAct(${i})" ${S.T<=0?"disabled":""}>${x[0]}</button>`).join("")}</div>
    <button class="mode-next" onclick="next()">နောက်တစ်နှစ် ›</button>
  </div>`;
}

// ── Money tab: categorized budget + loan management ─────────────────────────
function moneyUI(){
  if(S.a<16)return `<div class="c">အသက် ၁၆ မပြည့်သေးတော့ မိဘဆီက တောင်းသုံးရတယ်။</div>`;
  let loans=loanList();
  let h=`<div class="c money-hero"><b>💰 ငွေကြေး ဒက်ရှ်ဘုတ်</b><p>လက်ကျန် <b>${K(S.m)}</b> · ချေးငွေ ကျန် <b class="r">${K(totalDebt())}</b> · ပိုင်ဆိုင်မှု ${K(NW(S))}</p><small>အသုံးစရိတ် လိုအပ်ရင် ဘဏ်ကနေ အလိုအလျောက် ချေးပေးပေမယ့် နှစ်စဉ် အတိုးနဲ့ ပြန်ဆပ်ရပါမယ်။</small></div>`;
  h+=budgetCard(S.yb&&S.yb.it,"ဒီနှစ် ငွေစာရင်း");
  h+=`<div class="c loan-box"><b>🏦 ချေးငွေ စီမံခန့်ခွဲမှု</b><small>ဘဏ် အတိုး ၈% · ၅ နှစ်။ မိသားစု (မိဘ/ဆွေမျိုးသာ) အတိုး ၃% · ၃ နှစ်၊ ချေးဖို့ ၂၅% ပဲ အခွင့်ရတယ်။ ကလေးနဲ့ သူငယ်ချင်းဆီက မချေးပါ။ မပြန်ဆပ်ရင် ချစ်ခင်မှု ကျပြီး ပြန်ဆပ်မှ ပြန်တက်တယ်။</small><button onclick="applyLoan('bank')" ${S.a<18||debtCap()-totalDebt()<500?"disabled":""}>ဘဏ်ကနေ ချေးမယ်</button><button onclick="applyLoan('family')" ${S.a<18||debtCap()-totalDebt()<500?"disabled":""}>မိသားစုဆီက ချေးမယ်</button></div>`;
  h+=loans.length?`<div class="c"><b>📋 လက်ရှိ ချေးငွေများ</b>`+loans.map((x,i)=>`<div class="lg-row"><span>${x.who} · ${K(x.bal)} (${x.rate}%)</span><button onclick="repayLoan(${i})" ${S.m<x.bal?"disabled":""}>ပြန်ဆပ်မယ်</button></div>`).join("")+`</div>`:`<div class="c">လက်ရှိ ချေးငွေ မရှိဘူး။ 👍</div>`;
  h+=S.bh.slice().reverse().slice(0,12).map(r=>`<div class="c"><b>${r.y} (အသက် ${r.a})</b> · အသားတင် <strong class="${r.net<0?"r":"g"}">${r.net<0?"−":r.net>0?"+":""}${K(Math.abs(r.net||0))}</strong></div>`).join("");
  return h;
}
function applyLoan(from){
  if(S.a<18)return alert("အသက် ၁၈ ပြည့်မှ ချေးလို့ရမယ်။");
  let room=debtCap()-totalDebt();
  if(room<500)return alert("ချေးငွေ ကန့်သတ်ချက်ပြည့်နေပြီ။ စရိတ်လျှော့ပါ။");
  let rate=8,years=5,p=null;
  if(from==="family"){
    p=(S.par||[]).filter(x=>x.al&&/ဖခင်|မိခင်|အဒေါ်|ဦးလေး|အမျိုးသမီး|အမျိုးသား/.test(x.r||""))[0];
    if(!p)return alert("ရှင်သန်နေတဲ့ မိဘ/ဆွေမျိုး မရှိဘူး။ ကလေးနဲ့ မိတ်ဆွေဆီက မချေးပါ။");
    if(R(100)>25){sfx("bad");return alert("မိသားစုက ဒီတစ်ခါ ငွေမချေးချင်ဘူးတဲ့။ နောက်နှစ် ထပ်ကြိုးစားပါ။");}
    rate=3;years=3;
  }
  let amt=Math.min(from==="bank"?3000:1500,Math.floor(room/100)*100);
  if(amt<500)return alert("ချေးလို့ရတဲ့ ပမာဏ နည်းနေတယ်။");
  let x=makeLoan(from,amt,rate,years,false);
  if(p){p.rel=cl(p.rel-12);S.sr=cl(S.sr-4)}
  loanList().push(x);record(amt,"ချေးငွေ - "+x.who,"ချေးငွေ");
  sfx("loan");lg(`🏦 ${x.who}ဆီက ${K(amt)} ချေးလိုက်တယ် (အတိုး ${rate}%)။`,"r");view(1);if(document.getElementById("md"))bud();
}
function repayLoan(i){
  let a=loanList(),x=a[i];if(!x)return;
  if(S.m<x.bal)return alert("ပြန်ဆပ်ဖို့ ငွေမလောက်ဘူး။");
  mv(-x.bal,"ချေးငွေပြန်ဆပ် - "+x.who,"အခြားစရိတ်",true);
  if(x.familyOwed){(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+12)));S.sr=cl(S.sr+4)}
  a.splice(i,1);sfx("repay");lg(`✅ ${x.who}ဆီက ချေးငွေ ပြန်ဆပ်ပြီး ချစ်ခင်မှု ပြန်တက်သွားတယ်။`,"y");view(1);if(document.getElementById("md"))bud();
}

// ── Surprise: lineage restart keeps an ancestor chronicle ──────────────────
function restartGeneration(){
  let modal=document.getElementById("md");if(modal)modal.remove();
  if(!S||!S.end)return;
  let b=S.birth||{g:S.g,e:S.e,r:S.r,f:S.f,rg:S.rg,y:S.y0,d:S.d,sk:S.sk,sys:S.sys,nm:S.nm,town:S.town,fw:S.fw,w:S.w,h:S.h,l:S.l,s:S.s};
  LIN.lineage=LIN.lineage||[];
  LIN.lineage.push({
    nm:dispName(S.nm,S),a:S.a,y:S.y,by:S.y0||(S.birth&&S.birth.y)||S.y,gen:S.gen,
    cause:S.deathCause||"မသိသော အကြောင်းရင်း",
    job:S.job?S.job.n:((S.lastJob&&S.lastJob.n)||"အလုပ်မရှိ"),
    edu:S.deg?MJ[S.deg-1].n:(S.uni&&MJ[S.mj-1]?MJ[S.mj-1].n+" ကျောင်းသား":""),
    wealth:K(NW(S)),house:!!S.house,car:!!S.car,kids:(S.kids||[]).length,
    spouse:S.mar?"ရှိ":"မရှိ",ach:(S.ach||[]).slice(-3),
    bad:(S.c||0)+(S.k||0),hb:Object.keys(S.hb||{}).filter(k=>S.hb[k]).map(k=>HB[k]&&HB[k][2]).filter(Boolean)
  });
  if(LIN.lineage.length>12)LIN.lineage.shift();
  let gen=(S.gen||1)+1;
  BIRTH_OVERRIDE=Object.assign({},b,{nm:dispName(S.nm,S)});
  init();
  SH="daily";SIT="info";
  S.gen=LIN.gen=gen;S.ancestors=LIN.lineage.slice();
  ["town","fw","w","h","l","s","par"].forEach(k=>{if(b[k]!==undefined)S[k]=JSON.parse(JSON.stringify(b[k]))});
  S.birth=Object.assign({},b);
  view();sfx("reborn");
  showInfoPopup("🌱 မျိုးဆက်သစ် စတင်ပြီ",`<b>${BN(b.y)}</b> မွေးနှစ်ကနေ မျိုးဆက် <b>${BN(gen)}</b> အဖြစ် ပြန်စပါပြီ။<br><br>အရင် မျိုးဆက်ရဲ့ မှတ်တမ်းကို ကိုယ်ရေးအချက်အလက် (👤) ထဲက <b>🌳 မျိုးရိုးမှတ်တမ်း</b> မှာ ဆက်လက်မြင်ရပါမယ်။`);
}

// ── Funny everyday events (and one or two tempting bad ideas) ───────────────
E.push(
  {a:[8,70],wt:1,t:"စျေးထဲမှာ ဝယ်ထားတဲ့ ကြက်ဥတစ်လုံး စျေးသည်လက်ထဲမှာ ကွဲသွားတယ်။ စျေးသည်က မသိသလို ထည့်ပေးတယ်။",o:[
    ["မတော်တဆပါဆိုပြီး ငြိမ်ခံမယ်",{k:1,s:-1,f:-1}],
    ["ကွဲသွားကြောင်း သေချာရှင်းပြမယ်",{s:3,f:2,m:-40},"စျေးသည်က နားလည်ပြီး အသစ်လဲပေးတယ်။ ရိုးသားမှုက ဂုဏ်သတင်းတက်စေတယ်။"],
    ["စျေးသည်ကို ရန်တွေ့မယ်",{k:1,s:-6,f:-4,h:-2},"လူတွေ ဝိုင်းကြည့်နေတယ်။ ရယ်စရာဖြစ်သွားပေမယ့် ဂုဏ်သိက္ခာ ကျသွားတယ်။"]
  ]},
  {a:[10,80],wt:1,t:"အိမ်က ကြောင်က မင်းရဲ့ ဘွဲ့လက်မှတ်ပေါ် ထိုင်နေတယ်။ သူ့မျက်နှာက အရမ်းတည်ငြိမ်တယ်။",o:[["ညင်သာစွာ ရွှေ့ပေးမယ်",{s:2,w:1}],["ကြောင်ကို နာယကအဖြစ် ခန့်လိုက်မယ် 🐈",()=>({s:5,l:1})]]},
  {a:[16,70],wt:1,t:"ဘဏ်ဝန်ထမ်းက \"ချေးငွေပြန်ဆပ်တာ ဂုဏ်ယူစရာပါ\" လို့ ပြောတယ်။ မင်းက ငွေထုတ်ဖို့ လာတာပါ။",o:[["ပြုံးပြီး ပြန်ဆပ်ရန် စဉ်းစားမယ်",{s:2}],["ငွေထုတ်ပြီး ရေခဲမုန့်ဝယ်မယ် 🍦",{m:-80,s:3,h:-1}]]},
  {a:[18,60],wt:1,t:"ရုံးက ပရင်တာက ငွေစက္ကူလို ပုံစံ ထုတ်နေတယ်။ လူတွေက ရယ်ရင်း လက်နဲ့ ဆွဲနေကြတယ်။",o:[["စက်ကို ပြန်စစ်ဆေးခိုင်းမယ်",{s:2,f:1}],["အိမ်ယူသွားမယ် (မင်းကိုပဲ လိုက်တယ်)",()=>({k:1,c:1,m:300,s:-3})]]},
  {a:[14,75],wt:1,t:"မင်းရဲ့ ဖေ့စ်ဘုတ်မှာ ငယ်ငယ်က ဓာတ်ပုံတစ်ပုံ ပြန်ပေါ်လာတယ်။ ဆံပင်က ရိုးရာဦးထုပ်လို ဖြစ်နေတယ်။",o:[["ဟာ့ဟာ့ ဆိုပြီး share လိုက်မယ် 😂",{s:4,l:-1}],["တိတ်တိတ်လေး ဖျက်လိုက်မယ်",{s:-1,l:2}]]}
);


// Events that quietly tempt a character away from the straight path.
E.push(
  {a:[16,75],wt:2,c:()=>S.y>=2020,t:"ဈေးထဲက ဆိုင်ငယ်မှာ slot စက် 🎰 က “မင်းအတွက် ကံကောင်းနေတယ်” ဆိုပြီး မီးလှနေတယ်။",o:[
    ["မကစားဘဲ ဖြတ်သွားမယ်",{s:3,f:2}],
    ["၁၀၀၀ ထည့်ကစားမယ်",()=>{S.hb.gam=1;return R(100)<18?{m:2600,s:2,h:-1}:{m:-1000,s:-4,h:-2};},"မီးလုံးတွေ လှည့်နေတယ်။ နောက်တစ်ခေါက် ရှိသေးတယ်ဆိုတာ မမေ့နဲ့။"],
    ["ငွေအားလုံး ထည့်မယ်",()=>{S.hb.gam=1;S.badHistory=(S.badHistory||0)+1;let cash=S.a>=16?S.m:(S.fw||0);return {m:-Math.min(cash,Math.max(500,Math.round(cash*.4))),s:-7,h:-4};},"ဒီမှာ ရှုံးတာက ပိုမြန်တယ်။"]
  ]},
  {a:[15,45],wt:2,c:()=>S.y>=1998&&!S.hb.drug,t:"ကလပ်တံခါးဝမှာ လူတစ်ယောက်က “ဒါလေးသောက်ရင် ပင်ပန်းတာ ပျောက်သွားမယ်” ဆိုပြီး အထုပ်လေး ကမ်းပေးတယ် 💊။",o:[
    ["ငြင်းပြီး အိမ်ပြန်မယ်",{s:3,h:2}],
    ["စမ်းကြည့်မယ်",()=>{S.hb.drug=1;S.k++;return {h:-9,s:-9,m:-350,f:-3};},"ပျောက်သွားတာက ပင်ပန်းမှုတောင် ဖြစ်နိုင်တယ်။"],
    ["သူ့ကို ရဲကို အကြောင်းကြားမယ်",()=>{S.badHistory=(S.badHistory||0)+1;return {s:2,f:2,c:-1};},"မင်းကို ကယ်သူက မင်းကိုပဲ သတိပေးခဲ့တယ်။"]
  ]},
  {a:[16,38],wt:2,c:()=>S.y>=1995,t:"သူငယ်ချင်းက “ကလပ်မှာ တီးလုံးကောင်းတယ်၊ မင်းကိုပဲ ခေါ်ချင်တယ်” လို့ ဖုန်းခေါ်တယ် 🕺။",o:[
    ["မသွားဘူး၊ စာဖတ်မယ်",{w:2,s:1}],
    ["သွားမယ် 🍸",()=>{S.hb.alc=1;return {s:6,m:-320,h:-3,f:-3};},"နောက်တစ်နေ့ မနက်က မီးလုံးတွေ ပိုတောက်နေတယ်။"],
    ["သွားပြီး ငွေလွယ်လွယ်ရှာမယ်",()=>{S.hb.alc=1;S.k++;S.badHistory=(S.badHistory||0)+1;return {m:700,s:-7,h:-5,f:-8};},"လွယ်တဲ့ငွေက လွယ်တဲ့မှုခင်းနဲ့ တွဲလာတတ်တယ်။"]
  ]},
  {a:[20,60],wt:2,c:()=>S.y>=2005&&!!(S.job&&!S.job.b),t:"ရုံးမှာ ငွေတောင်းခံလွှာ နှစ်ခု ပြင်ဆင်ခိုင်းတယ်။ ကိုယ့်အမည်ပဲ ထည့်ရမယ်ဆိုတာ လူမသိဘူး။",o:[
    ["ငြင်းပြီး မှတ်တမ်းတင်မယ်",{f:4,s:2}],
    ["ပြင်ပေးမယ်",()=>{S.c++;return {m:1800,s:-6,f:-12};},"စာရွက်က သန့်ရှင်းပေမယ့် ကိုယ့်အမှတ်တရက မဟုတ်တော့ဘူး။"]
  ]},
  {a:[14,30],wt:1,c:()=>S.y>=2012,t:"ဖုန်းဈေးကွက်မှာ ဈေးအရမ်းသက်သာတဲ့ ဖုန်းတစ်လုံး ရှိနေတယ်။ ကတ်ထဲက ဆံပင်က မင်းရဲ့ ဆံပင်နဲ့ တူနေတယ်။",o:[
    ["မဝယ်ဘူး",{s:2}],
    ["ဝယ်မယ်",()=>{S.k++;return {m:-450,l:1,s:-5};},"ဖုန်းက မင်းကိုပဲ လိုက်နေတယ်။"]
  ]},
  {a:[16,60],wt:2,c:()=>S.y>=2018,t:"အွန်လိုင်းအုပ်စုက “၁၅ မိနစ်နဲ့ ငွေထွက်မယ်” ဆိုပြီး link ပို့လာတယ်။",o:[
    ["Block လုပ်မယ်",{s:2,w:1}],
    ["ပါမယ်",()=>{S.k++;S.badHistory=(S.badHistory||0)+1;return {m:950,s:-6,f:-6};},"ပိုက်ဆံက ရောက်လာပေမယ့် နာမည်က ကျန်သွားတယ်။"]
  ]},
  {a:[18,55],wt:1,c:()=>S.y>=2010,t:"ငွေလိုနေချိန်မှာ လမ်းထောင့်က လူက “စာရွက်မပါဘဲ ချေးပေးမယ်” လို့ ပြောတယ်။",o:[
    ["မယူဘူး",{s:2}],
    ["ယူမယ်",()=>{S.badHistory=(S.badHistory||0)+1;return {m:1200,h:-4,s:-7};},"အတိုးက နောက်နှစ်မှာ ပြန်လာမယ်။"]
  ]}
);

// More small, recognisable life moments - the kind people retell at lunch.
E.push(
  {a:[16,60],wt:2,c:()=>!!(S.job&&!S.job.b),t:"ရုံးက printer က စာရွက်ကို ထဲမှာပဲ ကျောက်ချထားတယ်။ လူအားလုံးက မင်းကိုပဲ ကြည့်နေကြတယ် 🖨️။",o:[
    ["အေးဆေး ပြန်စစ်မယ်",()=>({w:2,s:1,f:1})],
    ["ကိုယ်တိုင် လှုပ်မယ်",()=>({s:-2,w:1,m:-200})],
    ["“ဒါက team building ပါ” လို့ ပြောမယ်",()=>({s:4,f:-2})]
  ]},
  {a:[10,30],wt:1,t:"အိမ်က အဝတ်လျှော်စက် ရုတ်တရက် တီးတိုးတီးတိုး သီချင်းဆိုလာတယ်။ ဘယ်သူမှ မသိဘူး 🧺။",o:[
    ["ပိတ်ပြီး လက်နဲ့ လျှော်မယ်",{h:1,s:1}],
    ["သီချင်းကို ဆက်နားထောင်မယ်",{s:3,w:-1}],
    ["ဗီဒီယိုရိုက်ပြီး အွန်လိုင်းတင်မယ်",{s:2,w:1,l:1}]
  ]},
  {a:[16,45],wt:2,t:"လစာ ဝင်လာတာနဲ့ တစ်ပြိုင်နက် မီးခ၊ ရေခ၊ ဖုန်းကြေး သုံးခု တစ်ပြိုင်တည်း လာတောင်းတယ် 💸။",o:[
    ["စာရင်းချပြီး တစ်ခုချင်း ဆပ်မယ်",()=>({w:2,s:1,m:-Math.round(Math.min(S.m*.6,1800))})],
    ["မမြင်ချင်ယောင် ဆောင်မယ်",{s:-3,h:-2}],
    ["မိဘဆီကနေ နည်းနည်း တောင်းမယ်",()=>{(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel-3)));return{m:900,s:-2}}]
  ]},
  {a:[18,50],wt:1,c:()=>S.mar,t:"အိမ်ထောင်ဖက်က “မင်းက ငါ့စကား နားထောင်လား?” လို့ မေးတယ်။ အဖြေက အရေးကြီးတယ်။",o:[
    ["“ဟုတ်ပါတယ်၊ ဒါပေမယ့် နားလည်အောင် ပြောပြပါ”",()=>{S.sr=cl(S.sr+5);return{s:2}}],
    ["ငြိမ်နေမယ်",()=>{S.sr=cl(S.sr-6);return{s:-3}}],
    ["ဆိုင်ကနေ သူကြိုက်တာလေး ပြန်ယူမယ်",()=>{S.sr=cl(S.sr+8);return{m:-350,s:2}}]
  ]},
  {a:[6,22],wt:2,c:()=>isStudent(),t:"ကျောင်းက မနက်ခင်း စာမေးပွဲမှာ ခဲတံ မလာသူ သုံးယောက်က မင်းဆီ လက်လှမ်းလာကြတယ် ✏️။",o:[
    ["တစ်ချောင်းချင်း ခွဲပေးမယ်",{s:3,f:2}],
    ["ကိုယ့်ခဲတံကိုပဲ ကာကွယ်မယ်",{s:-2,w:1}],
    ["ဆရာ့ဆီ ပြောမယ်",{f:3,s:-1}]
  ]},
  {a:[18,65],wt:2,t:"ဘဏ်မှာ နံပါတ်ယူထားတာ ၄၇ ဆိုတော့ ကုလားထိုင်က မင်းကို သိပ်ရင်းနှီးသွားပြီ 🪑။",o:[
    ["စောင့်ရင်း စာဖတ်မယ်",{w:3,s:1}],
    ["အပ်လို့ရမလား မေးမယ်",{s:2,f:-1}],
    ["အိမ်ပြန်ပြီး နောက်နေ့ လာမယ်",{s:1,m:200}]
  ]},
  {a:[12,40],wt:1,t:"ဖုန်းမှာ data ကုန်သွားပြီး မင်းရဲ့ အကောင်းဆုံးသူငယ်ချင်းက မက်ဆေ့ချ် ၁၇ ခု ပို့ထားတယ် 📱။",o:[
    ["WiFi ရှာပြီး ဖတ်မယ်",{s:2,w:1}],
    ["ပြန်မဖြေဘဲ နောက်နေ့မှ ပြောမယ်",{s:-2}],
    ["သူ့ကို ဖုန်းဆက်မယ်",()=>({m:-80,s:3})]
  ]},
  {a:[20,55],wt:2,c:()=>S.job&&!S.job.b,t:"အစည်းအဝေးမှာ မင်းတင်ပြတဲ့ slide နောက်ဆုံးစာမျက်နှာမှာ “နောက်တစ်ကျော့ ဆက်မယ်” ဆိုတဲ့ စာသား ကျန်နေတယ် 📊။",o:[
    ["ရယ်ပြီး ဆက်ဆွေးနွေးမယ်",{s:3,f:1}],
    ["တိတ်တဆိတ် ပိတ်လိုက်မယ်",{s:-2,f:-1}],
    ["ဒါကိုပဲ နောက်ဆုံးအချက်လို့ ပြောမယ်",{s:1,w:2}]
  ]},
  {a:[8,35],wt:1,t:"မိုးရွာလို့ လမ်းမှာ ဗွက်အိုင်တစ်ခုတွေ့တယ်။",o:[
    ["ဗွက်အိုင်ပေါ် တက်ခုန်မယ်",{s:4}],
    ["ကျော်သွားမယ်",{}],
    ["ဗွက်အိုင်ထဲ ထိုင်ဆော့မယ်",{h:-4,s:1,f:-1},"ဖြစ်ရပ်ကို မြင်သူတွေက ပြုံးမိကြပေမယ့် ကျန်းမာရေး ထိခိုက်သွားတယ်။"]
  ]},
  {a:[18,45],wt:1,t:"ပထမဆုံး ရတဲ့ ပိုကြီးငွေနဲ့ ဘာဝယ်မလဲဆိုတာ မိသားစုက ညနေတစ်ခုလုံး ဆွေးနွေးကြတယ် 🛍️။",o:[
    ["မိဘကို ဝတ်စုံအသစ် ဝယ်ပေးမယ်",()=>{(S.par||[]).forEach(p=>p.al&&(p.rel=cl(p.rel+10)));return{m:-1200,s:4}}],
    ["ကိုယ့်အတွက် ဖုန်းအသစ် ဝယ်မယ်",{m:-1400,l:3,s:2}],
    ["ငွေစုထားမယ်",{m:0,w:2,s:1,f:2}]
  ]}
);
E.push(
  {a:[15,50],wt:2,fun:true,t:"လက်ဖက်ရည်ဆိုင်မှာ 'ပုံမှန်အတိုင်း' မှာလိုက်ပေမဲ့ ဆိုင်ရှင်နဲ့ ကိုယ်က ပုံမှန်အတိုင်း တစ်မျိုးစီ ထင်နေကြတယ် ☕။",o:[
    ["ရယ်ပြီး ကြိုက်တာကို ရှင်းပြလိုက်မယ်",{s:3,f:1}],
    ["လာချတဲ့အတိုင်းပဲ အရသာခံ သောက်မယ်",{s:2,h:1}],
    ["အခြားတစ်ခွက် ထပ်မှာလိုက်မယ်",{m:-+(econBench().d*.04).toFixed(3),s:2}]
  ]},
  {a:[12,35],wt:2,fun:true,t:"မိုးရွာလို့ ထီးမပါဘဲ ပြေးလာပေမဲ့ ထီးဆောင်းလာတဲ့ သူငယ်ချင်းက ကိုယ့်ထက် ပိုစိုရွှဲနေတယ် ☔။",o:[
    ["လှောင်ပြောင်ပြီး အတူတူ ရယ်မောမယ်",{s:4,f:2}],
    ["ကိုယ့်အင်္ကျီကို အရင် လဲလိုက်မယ်",{h:1,s:1}],
    ["လက်ဖက်ရည်ပူပူ သွားသောက်မယ်",{h:2,s:3,m:-+(econBench().d*.05).toFixed(3)}]
  ]},
  {a:[18,55],wt:2,fun:true,t:"ဖုန်း battery က ၁% ရောက်နေချိန်မှာ အရေးကြီးဆုံး မက်ဆေ့ချ် ဝင်လာတယ် 🔋။",o:[
    ["Power bank ချက်ချင်း ထိုးလိုက်မယ်",{s:2,w:1}],
    ["ဖုန်းကို ချက်ချင်းပိတ်ပြီး ခဏနားမယ်",{s:3,h:1}],
    ["အမြန်ဆုံး အရေးကြီးစာကို အရင်ဖြေမယ်",{w:2,s:-1}]
  ]},
  {a:[16,60],wt:2,fun:true,t:"စကားပြောနေရင်း ကိုယ်ပြောချင်တဲ့ စကားလုံးက ပါးစပ်ဖျားမှာ ပျောက်သွားလို့ လက်ဟန်ခြေဟန်နဲ့ ရှင်းပြနေရတယ် 😂။",o:[
    ["ကိုယ့်ကိုယ်ကို ရယ်ပြီး ရှင်းပြမယ်",{s:3,f:1}],
    ["စာအုပ်ထဲက စကားလုံးအသစ်နဲ့ အစားထိုးမယ်",{w:2,s:1}],
    ["စကားလမ်းကြောင်း ပြောင်းလိုက်မယ်",{s:1}]
  ]},
  {a:[20,65],wt:2,c:()=>!!S.job&&!S.job.b,fun:true,t:"မနက်ပိုင်း အစည်းအဝေးမှာ 'မင်္ဂလာညချမ်းပါ' လို့ နှုတ်ဆက်မိသွားတယ် 🌅။",o:[
    ["ပြုံးပြီး 'မနက်ခင်းအတွက် ကြိုပြောတာပါ' လို့ ဖြေမယ်",{s:3,f:2}],
    ["တိတ်တိတ်လေး ပြန်ပြင်ပြီး ဆက်ပြောမယ်",{s:1,w:1}],
    ["ကော်ဖီတစ်ခွက် ယူပြီး စိတ်ပြေလက်ပျောက် နေမယ်",{s:2,m:-+(econBench().d*.03).toFixed(3)}]
  ]}
);

// Initialize only after all feature data and functions have been registered.
ibar();
start();


/* ============================================================
   CONTENT PACK v2 · consequences, history, goals, birthday card,
   warnings, achievement toasts, activity emoji
   ============================================================ */
/* ---- delayed consequences (saved as plain data in S.cq) ---- */
function schedule(n,t,fx){S.cq=S.cq||[];S.cq.push({y:S.y+n,t:t,fx:fx||{}})}
function runConsequences(){
  if(!S||!S.cq||!S.cq.length)return;
  let due=S.cq.filter(c=>S.y>=c.y);if(!due.length)return;
  S.cq=S.cq.filter(c=>S.y<c.y);
  due.forEach(c=>{let s=ap(c.fx||{},c.t,"အကျိုးဆက်");lg("⏳ အကျိုးဆက် - "+c.t+(s?` (${s})`:""))});
}
const CQ_HINT="⏳ ဒီရွေးချယ်မှုရဲ့ အကျိုးဆက်ကို နောင်နှစ်တွေမှာ တွေ့ရလိမ့်မယ်။";
function later(min,max,goodChance,good,bad){return ()=>{let ok=R(100)<goodChance;schedule(min+R(max-min+1),ok?good[0]:bad[0],ok?good[1]:bad[1])}}

/* ---- new decisions: every choice can echo years later ---- */
E.push(
{a:[22,60],c:()=>S.m>=1500,wt:1,t:"သူငယ်ချင်းတစ်ယောက်က လုပ်ငန်းအတွက် ငွေချေးဖို့ တောင်းဆိုလာတယ်။",o:[
  ["ငွေချေးမယ်",()=>{later(2,4,60,["ချေးထားတဲ့ သူငယ်ချင်းက ငွေပြန်ပေးပြီး ကျေးဇူးတင်စကား ပြောတယ်။ လုပ်ငန်းလည်း အဆင်ပြေလာပြီ။",{m:900,s:3}],["ချေးထားတဲ့ သူငယ်ချင်းက ငွေပြန်မပေးနိုင်ဘဲ ပျောက်သွားတယ်။ ယုံကြည်မှု ထိခိုက်သွားတယ်။",{s:-3,w:1}])();return{m:-600,s:1}},CQ_HINT],
  ["အနည်းငယ်သာ ကူညီမယ်",()=>{later(2,3,80,["အနည်းငယ်ပဲ ကူညီခဲ့ပေမဲ့ သူငယ်ချင်းက ဂုဏ်ယူစွာ ပြန်ပေးပြီး ဆက်ဆံရေး ပိုခိုင်မာလာတယ်။",{s:2,m:300}],["ကူညီမှုနည်းလို့ သူငယ်ချင်းက အနည်းငယ် စိတ်ကွက်သွားတယ်။",{s:-1}])();return{m:-200,s:1}},CQ_HINT],
  ["မချေးဘူးလို့ ပြောမယ်",()=>{if(R(100)<55)schedule(2,"ငြင်းခဲ့တဲ့ သူငယ်ချင်းနဲ့ ဆက်သွယ်မှု နည်းလာတယ်။",{s:-2});return{s:-1}},CQ_HINT]]},
{a:[35,75],c:()=>S.h<78,wt:1,t:"ဆရာဝန်က သွေးတိုး/ဆီးချိုရောဂါ စစ်ဆေးဖို့ အကြံပေးတယ်။",o:[
  ["စစ်ဆေးပြီး ကုသမှုကို စောစောစီးစီး စတင်မယ်",()=>{schedule(4+R(3),"စောစောစစ်ဆေးထားလို့ ကျန်းမာရေးကို တည်ငြိမ်အောင် ထိန်းထားနိုင်တယ်။",{h:4,s:2});return{m:-200,h:2}},CQ_HINT],
  ["အလုပ်များလို့ နောက်မှ စစ်မယ်",()=>{if(R(100)<65)schedule(2+R(4),"မစစ်ဆေးခဲ့လို့ ကျန်းမာရေး ရုတ်တရက် ဆိုးလာတယ်။",{h:-10,s:-3});return{m:100}},CQ_HINT]]},
{a:[16,19],c:()=>!S.dr&&!S.uni,wt:1,t:"မိသားစုက အလုပ်လုပ်ဖို့ တောင်းဆိုနေပေမဲ့ ပညာဆက်သင်ချင်တယ်။",o:[
  ["ညပိုင်းကျောင်း/ကျူရှင်နဲ့ တွဲလုပ်မယ်",()=>{schedule(3+R(3),"ဆက်ကြိုးစားခဲ့လို့ အလုပ်အကိုင် အခွင့်အလမ်းတွေ ပိုရလာတယ်။",{m:900,w:1,s:2});return{w:2,h:-2,m:100}},CQ_HINT],
  ["ပညာကို ခေတ္တရပ်ပြီး အလုပ်လုပ်မယ်",()=>{schedule(5+R(3),"ပညာမပြည့်စုံလို့ ရာထူးတက်ဖို့ အခက်အခဲ ရှိနေတယ်။",{s:-2,m:-200});return{m:500,w:-2}},CQ_HINT]]},
{a:[18,70],wt:1,t:"အိမ်နီးချင်းအိမ် မီးလောင်လို့ ကူညီဖို့ လူလိုနေတယ်။",o:[
  ["အရင်ဆုံး ဝင်ကူမယ်",()=>{schedule(2+R(4),"အရင်က ကူညီခဲ့တဲ့ အိမ်နီးချင်းတွေက အခက်အခဲကြုံတဲ့အချိန် ပြန်ကူညီကြတယ်။",{s:3,m:300});return{h:-1,s:3}},CQ_HINT],
  ["ဘေးကနေ ကြည့်ပြီး အရေးပေါ်ဖုန်းဆက်မယ်",{s:1}],
  ["ကိုယ့်အိမ်ကိုပဲ စောင့်ကြည့်မယ်",{s:-2}]]},
{a:[20,55],c:()=>S.job,wt:1,t:"အလုပ်ခွင်မှာ အထက်လူကြီးက သူ့အမှားကို မင်းယူပေးဖို့ ပြောတယ်။",o:[
  ["ငြင်းပြီး အမှန်ကို ပြောမယ်",()=>{schedule(2,"သမာဓိရှိတာကို လူတွေ သတိထားမိပြီး ယုံကြည်မှု ရလာတယ်။",{s:3,m:600});return{s:1,w:1}},CQ_HINT],
  ["လက်ခံလိုက်မယ်",()=>{schedule(2,"အမှားကို ယူခဲ့လို့ လုပ်ဖော်ကိုင်ဖက်အကြား ယုံကြည်မှု ကျသွားတယ်။",{s:-3,m:-300});return{s:-2}},CQ_HINT]]},
{a:[20,60],c:()=>S.m>=500,wt:1,t:"မထင်မှတ်ဘဲ ငွေအနည်းငယ် ရလာတယ်။",o:[
  ["အရေးပေါ်အတွက် စုထားမယ်",()=>{schedule(3+R(3),"အရေးပေါ်လိုအပ်တဲ့အချိန် စုထားတဲ့ငွေကြောင့် စိတ်သက်သာတယ်။",{s:3,h:1});return{m:700}},CQ_HINT],
  ["ပျော်ရွှင်စွာ သုံးမယ်",{m:-300,s:3}]]},
{a:[28,65],c:()=>(S.par||[]).some(p=>p.al),wt:1,t:"မိဘတစ်ပါး နေမကောင်းဖြစ်လို့ ပြုစုဖို့ လိုနေတယ်။",o:[
  ["အချိန်ပေးပြီး ကိုယ်တိုင် ပြုစုမယ်",()=>{schedule(3,"မိဘကို ဂရုစိုက်ခဲ့တာကို မိသားစုက မမေ့ကြဘူး။ ဆွေမျိုးတွေ ပိုနီးစပ်လာတယ်။",{s:4});return{h:-2,s:2}},CQ_HINT],
  ["ငွေလွှဲပေးပြီး လူငှားပြုစုမယ်",{m:-500,s:-1}]]},
{a:[24,55],c:()=>S.m>=2000,wt:1,t:"လုပ်ငန်းမိတ်ဖက်အဖြစ် ပါဝင်ဖို့ ဖိတ်ခေါ်မှု ရလာတယ်။",o:[
  ["ဝင်မယ် (ရင်းနှီးမြှုပ်နှံမယ်)",()=>{later(2,4,55,["မိတ်ဖက်လုပ်ငန်း အဆင်ပြေပြီး အမြတ်ရလာတယ်။",{m:2500,s:3}],["မိတ်ဖက်လုပ်ငန်း မအောင်မြင်ဘဲ အရင်းပျောက်သွားတယ်။",{m:-1200,s:-3,w:1}])();return{m:-1000}},CQ_HINT],
  ["သေချာအောင် လေ့လာပြီးမှ ဆုံးဖြတ်မယ်",()=>{later(2,3,70,["လေ့လာချိန်ယူခဲ့လို့ ပိုကောင်းတဲ့ လုပ်ငန်းအခွင့်အလမ်းကို ရွေးနိုင်ခဲ့တယ်။",{m:900,w:1}],["အချိန်ကြာသွားလို့ အခွင့်အလမ်းက လွတ်သွားတယ်။",{s:-1}])();return{w:1}},CQ_HINT],
  ["မဝင်ဘူး",{}]]},
{a:[18,50],wt:1,t:"ညကျောင်းမှာ ကျွမ်းကျင်မှုသင်တန်း ကြော်ငြာတွေ့တယ်။",o:[
  ["သင်တန်းတက်မယ်",()=>{schedule(3+R(2),"သင်ယူခဲ့တဲ့ ကျွမ်းကျင်မှုကြောင့် အလုပ်အကိုင်မှာ ပိုကောင်းတဲ့ အခွင့်အလမ်း ရလာတယ်။",{m:1000,s:2});return{m:-300,w:2}},CQ_HINT],
  ["မတက်တော့ဘူး",{}]]},
{a:[18,60],wt:1,t:"ရပ်ကွက်အားကစားအသင်းက ဝင်ဖို့ ဖိတ်ခေါ်တယ်။",o:[
  ["ဝင်မယ်",()=>{schedule(4+R(3),"ပုံမှန် လေ့ကျင့်ခဲ့လို့ အသက်ကြီးလာတာတောင် ကိုယ်ခံအားကောင်းနေတယ်။",{h:4});return{h:2,s:2}},CQ_HINT],
  ["အချိန်မရှိဘူး",{}]]}
);

/* ---- more history (H[year]); a modest choice with a lasting echo ---- */
Object.assign(H,{
 1920:{t:"၁၉၂၀ ဒီဇင်ဘာမှာ ရန်ကုန်တက္ကသိုလ်ဥပဒေကို ကန့်ကွက်ပြီး ကျောင်းသားတွေ သပိတ်မှောက်ကြတယ်။",o:[["ကျောင်းသားတွေနဲ့အတူ ထောက်ခံမယ်",()=>{schedule(2,"ပညာရေးလှုပ်ရှားမှုမှာ ပါဝင်ခဲ့လို့ လူငယ်အသိုင်းအဝိုင်းမှာ လေးစားခံရတယ်။",{s:2});return{s:2,w:1}}],["စာကိုပဲ ဆက်လေ့လာမယ်",{w:2}]]},
 1930:{t:"၁၉၃၀ ပြည့်နှစ်ကာလမှာ စီးပွားပျက်ကပ်ကြောင့် ဆန်ဈေးကျပြီး လယ်သမားတွေ ဒုက္ခရောက်ကာ ဆရာစံ ခေါင်းဆောင်တဲ့ လယ်သမားလှုပ်ရှားမှုလည်း ပေါ်ပေါက်ခဲ့တယ်။",o:[["မိသားစုလယ်ယာကို ကူညီပြီး စုထားမယ်",()=>{schedule(3,"ခက်ခဲတဲ့ကာလမှာ ချွေတာစုဆောင်းခဲ့လို့ မိသားစု ပြန်လည်ထူထောင်နိုင်တယ်။",{m:500,s:2});return{m:100,h:-1}}],["မြို့ကို ရွှေ့ပြီး အလုပ်ရှာမယ်",{m:-100,w:1,s:-1}]]},
 1937:{t:"၁၉၃၇ ဧပြီ ၁ ရက်မှာ မြန်မာနိုင်ငံကို ဗြိတိသျှအိန္ဒိယကနေ ခွဲထုတ်ပြီး သီးခြားအုပ်ချုပ်ရေး စတင်ခဲ့တယ်။",o:[["ပြောင်းလဲမှုတွေကို သတင်းလိုက်ကြည့်မယ်",{w:2}],["နေ့စဉ်အလုပ်ကိုပဲ ဆက်လုပ်မယ်",{m:100}]]},
 1942:{t:"၁၉၄၂ မှာ ဂျပန်တပ်တွေ မြန်မာနိုင်ငံကို သိမ်းပိုက်လာပြီး စစ်ဘေးကြောင့် လူတွေ ထွက်ပြေးနေကြတယ်။",o:[["မိသားစုနဲ့အတူ ရှောင်တိမ်းပြီး ခိုလှုံမယ်",()=>{schedule(2,"စစ်ဘေးကို ရှောင်နိုင်ခဲ့လို့ မိသားစု လုံခြုံခဲ့တယ်။",{s:2});return{h:-3,m:-200,s:-2}}],["ဒေသမှာပဲ နေပြီး တတ်နိုင်သလောက် ကူညီမယ်",{h:-2,s:2}]]},
 1945:{t:"၁၉၄၅ မှာ စစ်ပြီးဆုံးပြီး ပြန်လည်တည်ဆောက်ရေး စတင်ခဲ့တယ်။",o:[["ပြန်လည်တည်ဆောက်ရေးမှာ ပါဝင်မယ်",()=>{schedule(3,"ပြန်လည်တည်ဆောက်ရေးမှာ ပါဝင်ခဲ့တဲ့ အတွေ့အကြုံက ဘဝမှာ အကျိုးပြုတယ်။",{w:1,m:400});return{s:2,h:-1,m:100}}],["မိသားစုကို အရင်ပြန်စုစည်းမယ်",{s:2}]]},
 1948:{t:"၁၉၄၈ ဇန်နဝါရီ ၄ ရက်မှာ မြန်မာနိုင်ငံ လွတ်လပ်ရေး ရရှိခဲ့တယ်။",o:[["လွတ်လပ်ရေးနေ့ပွဲမှာ ပျော်ရွှင်စွာ ပါဝင်မယ်",{s:4}],["နောက်ဆက်တွဲ အခက်အခဲတွေကို စိုးရိမ်မယ်",{s:-1,w:1}]]},
 1962:{t:"၁၉၆၂ မတ်လမှာ အာဏာသိမ်းမှု ဖြစ်ပွားပြီး စီးပွားရေးနဲ့ ပညာရေးမူဝါဒတွေ ပြောင်းလဲလာတယ်။",o:[["အခြေအနေကို ဂရုတစိုက် ကြည့်ပြီး မိသားစုကို ဦးစားပေးမယ်",{s:-1}],["ဗဟုသုတတိုးအောင် စာအုပ်တွေ ဆက်ဖတ်မယ်",{w:2}]]},
 1988:{t:"၁၉၈၈ မှာ တစ်နိုင်ငံလုံး လူထုလှုပ်ရှားမှုတွေ ပေါ်ပေါက်ခဲ့ပြီး ကျောင်းတွေ ပိတ်ထားခဲ့တယ်။",o:[["အိမ်ကနေ စာဆက်လေ့လာမယ်",{w:2,s:-1}],["ရပ်ကွက်ထဲ လူထုနဲ့ ပူးပေါင်းပါဝင်မယ်",()=>{schedule(2,"ရပ်ရွာအတွက် ပါဝင်ခဲ့တာကို အိမ်နီးချင်းတွေ လေးစားကြတယ်။",{s:2});return{s:2,h:-3}}],["ဘေးကင်းတဲ့နေရာမှာ နေမယ်",{s:-1}]]},
 1990:{t:"၁၉၉၀ မေလမှာ ရွေးကောက်ပွဲ ကျင်းပခဲ့ပြီး လူအများ မဲပေးခဲ့ကြတယ်။",o:[["မဲပေးမယ်",{s:1,w:1}],["နိုင်ငံရေးမပါဘဲ ကိုယ်ပိုင်အလုပ်ကို အာရုံစိုက်မယ်",{m:100}]]},
 2007:{t:"၂၀၀၇ စက်တင်ဘာမှာ ဆီဈေးတက်မှုကြောင့် ရွှေဝါရောင်တော်လှန်ရေး လူထုလှုပ်ရှားမှု ပေါ်ပေါက်ခဲ့တယ်။",o:[["ဘုန်းကြီးကျောင်းတွေကို ဆွမ်းလှူပြီး ထောက်ခံမယ်",{s:2,m:-50}],["ဘေးကင်းအောင် အိမ်မှာ နေမယ်",{s:-1}]]},
 2008:{t:"၂၀၀၈ မေလမှာ နာဂစ်မုန်တိုင်းက ဧရာဝတီတိုင်းနဲ့ ရန်ကုန်ဒေသတွေကို ပြင်းထန်စွာ ထိခိုက်စေခဲ့တယ်။",o:[["အလှူရှင်တွေနဲ့အတူ အကူအညီ ပေးမယ်",()=>{schedule(2,"ဒုက္ခသည်တွေကို ကူညီခဲ့တဲ့ အတွေ့အကြုံက စိတ်ထဲ တန်ဖိုးကြီးကျန်ခဲ့တယ်။",{s:3});return{m:-300,s:3,h:-2}}],["မိသားစုကို အရင်ကာကွယ်မယ်",{s:1}]]},
 2010:{t:"၂၀၁၀ နိုဝင်ဘာမှာ ရွေးကောက်ပွဲ ကျင်းပပြီး ဒေါ်အောင်ဆန်းစုကြည်ကို နေအိမ်အကျယ်ချုပ်ကနေ လွှတ်ပေးခဲ့တယ်။",o:[["သတင်းအသစ်တွေကို စိတ်ဝင်စားပြီး လိုက်ကြည့်မယ်",{w:1,s:1}],["နေ့စဉ်အလုပ်ကိုပဲ ဆက်လုပ်မယ်",{m:100}]]},
 2011:{t:"၂၀၁၁ မှာ အစိုးရအသစ် ပေါ်ပေါက်ပြီး ပြုပြင်ပြောင်းလဲရေးတွေ စတင်လာတယ်။ ဖုန်းနဲ့ အင်တာနက် တဖြည်းဖြည်း တိုးလာမယ်။",o:[["နည်းပညာသင်တန်း တက်မယ်",()=>{schedule(3,"သင်ယူထားတဲ့ နည်းပညာကြောင့် အလုပ်အခွင့်အလမ်းတွေ တိုးလာတယ်။",{m:800});return{m:-200,w:2}}],["ရှိပြီးသားအလုပ်ကိုပဲ ဆက်လုပ်မယ်",{m:100}]]},
 2015:{t:"၂၀၁၅ နိုဝင်ဘာမှာ ရွေးကောက်ပွဲ ကျင်းပခဲ့ပြီး လူထုက အများအပြား မဲပေးခဲ့ကြတယ်။",o:[["မဲပေးမယ်",{s:2}],["မဲမပေးဘဲ အလုပ်ပဲ လုပ်မယ်",{m:100}]]},
 2020:{t:"၂၀၂၀ မှာ ကိုဗစ်-၁၉ ကပ်ရောဂါနဲ့ လမ်းပိတ်ခြင်းတွေ ဖြစ်ပေါ်ခဲ့ပြီး နိုဝင်ဘာမှာ ရွေးကောက်ပွဲလည်း ကျင်းပခဲ့တယ်။",o:[["အိမ်မှာ ဘေးကင်းအောင်နေပြီး အွန်လိုင်းကနေ သင်ယူ/အလုပ်လုပ်မယ်",{w:2,s:-1,h:1}],["ဝင်ငွေရအောင် အန္တရာယ်ရှိပေမယ့် ပြင်ပထွက်လုပ်မယ်",{m:300,h:-3}]]},
 2021:{t:"၂၀၂၁ ဖေဖော်ဝါရီ ၁ ရက်မှာ အာဏာသိမ်းမှု ဖြစ်ပွားပြီး နိုင်ငံရေးအခြေအနေ ပြောင်းလဲကာ လူထုလှုပ်ရှားမှုတွေ ပေါ်ပေါက်ခဲ့တယ်။",o:[["မိသားစုလုံခြုံရေးကို ဦးစားပေးပြီး ရပ်ရွာမှာ နေမယ်",{s:-1}],["အကူအညီလိုအပ်သူတွေကို တတ်နိုင်သလောက် လှူမယ်",()=>{schedule(2,"လိုအပ်သူတွေကို ကူညီခဲ့တာကြောင့် ရပ်ရွာမှာ လေးစားခံရတယ်။",{s:3});return{m:-300,s:3}}],["ပညာ/အလုပ်အတွက် အခြားနေရာ စဉ်းစားမယ်",{w:1,s:-2}]]}
});

/* ---- life goals ---- */
const GOALS=[
 ["family","👨‍👩‍👧 မိသားစု ပြည့်စုံမယ်","အိမ်ထောင်ကျပြီး သားသမီး ၂ ယောက်ရအောင်",()=>Math.min(1,((S.mar?1:0)+Math.min(2,S.kids.length))/3),{s:4,h:2}],
 ["house","🏠 ကိုယ်ပိုင်အိမ် ဝယ်မယ်","အိမ်ခြံမြေ ကိုယ်ပိုင်ဖြစ်အောင်",()=>S.house?1:Math.min(.9,S.m/15000),{s:3,m:500}],
 ["degree","🎓 ဘွဲ့ရမယ်","တက္ကသိုလ်ဘွဲ့ ရအောင်",()=>S.deg?1:S.uni?.5+Math.min(.45,S.uy/8):Math.min(.3,S.w/300),{w:3,s:3}],
 ["biz","🏪 ကိုယ်ပိုင်လုပ်ငန်း စမယ်","ကိုယ်ပိုင်လုပ်ငန်း ဖွင့်လှစ်ရအောင်",()=>S.job&&S.job.b?1:Math.min(.8,S.m/6000),{m:800,s:3}],
 ["balance","🧘 မျှတတဲ့ ဘဝ","မီတာ ၄ ခုလုံး ၇၀% အထက်ရအောင်",()=>CORE4.reduce((a,k)=>a+Math.min(1,(S[k]||0)/70),0)/4,{s:3,h:2}],
 ["rich","💎 ချမ်းသာမယ်","ပိုင်ဆိုင်မှု သိန်း ၅၀၀ ရောက်အောင်",()=>Math.min(1,NW(S)/50000),{s:3,w:1}],
 ["abroad","🌏 နိုင်ငံခြားအတွေ့အကြုံ","နိုင်ငံခြားမှာ ပညာ/အလုပ် ရအောင်",()=>(S.ab||S.rt)?1:0,{w:2,s:3}],
 ["elder","🌳 အသက်ရှည်ရှည် နေမယ်","အသက် ၇၀ အထိ ရှင်သန်ရအောင်",()=>Math.min(1,S.a/70),{s:4,h:3}]
];
function goalProgress(g){try{return Math.max(0,Math.min(1,g[3]()))}catch(e){return 0}}
function checkGoal(){
  if(!S||!S.goal)return;S.goalDone=S.goalDone||[];
  let g=GOALS.find(x=>x[0]===S.goal);if(!g||S.goalDone.includes(g[0]))return;
  if(goalProgress(g)>=1){S.goalDone.push(g[0]);ap(g[4],"ရည်မှန်းချက် ပြည့်မီ","ဘောနပ်စ်");lg(`🎯 <b>ရည်မှန်းချက် ပြည့်မီပြီ:</b> ${g[1]}`,"y");if(window.achToast)window.achToast("🎯 ရည်မှန်းချက် ပြည့်မီပြီ",g[1]);S.goal=null}
}
function goalCardUI(){
  S.goalDone=S.goalDone||[];
  let g=GOALS.find(x=>x[0]===S.goal);
  if(!g)return `<div class="c goal-card"><b>🎯 ဘဝ ရည်မှန်းချက်</b><small>ရည်မှန်းချက်တစ်ခု ရွေးပြီး တစ်သက်တာ ကြိုးစားကြည့်ပါ။ ပြည့်မီရင် ဆုလာဘ်ရမယ်။${S.goalDone.length?` (ပြည့်မီပြီး ${BN(S.goalDone.length)} ခု)`:""}</small><button class="pri" onclick="pickGoal()">ရည်မှန်းချက် ရွေးမယ် ›</button></div>`;
  let p=Math.round(goalProgress(g)*100);
  return `<div class="c goal-card"><b>${g[1]}</b><small>${g[2]}</small><div class="gbar"><i><u style="width:${p}%"></u></i><em>${BN(p)}%</em></div><button onclick="pickGoal()">ရည်မှန်းချက် ပြောင်းမယ်</button></div>`;
}
function creditUI(){return `<div class="credit n"><i></i><p>ဤဂိမ်းကို မြန်မာပြည်သူတို့၏ မျှော်လင့်ချက်အတွက်<br><b>Peter</b> က ဖန်တီးထားပါသည်။</p><small>Developed by Peter, for the hope of Myanmar citizens.</small></div>`}
function pickGoal(){
  S.goalDone=S.goalDone||[];
  sheet(`<b>🎯 ရည်မှန်းချက် ရွေးပါ</b><small>တစ်ကြိမ်မှာ တစ်ခုပဲ လိုက်နိုင်ပါတယ်။</small>`+GOALS.filter(g=>!S.goalDone.includes(g[0])).map(g=>`<button onclick="setGoal('${g[0]}')">${g[1]}<small>${g[2]}</small></button>`).join(""));
}
function setGoal(id){let m=document.getElementById("md");if(m)m.remove();S.goal=id;let g=GOALS.find(x=>x[0]===id);lg(`🎯 ရည်မှန်းချက် သတ်မှတ်လိုက်ပြီ - ${g[1]}`);sfx("click");view()}

/* ---- birthday summary (year in review) ---- */
function bdaySnap(){if(S)S.snap={h:S.h,l:S.l,s:S.s,w:S.w,m:S.m}}
function bdayCard(){
  if(S&&S.job&&!S.job.b&&S.job.p>0)S.job.p=Math.max(0,+(S.job.p-0.5).toFixed(1));
  if(!S||!S.snap)return;let n=S.snap,parts=[],net=0;
  [["h","ကျန်းမာရေး"],["l","ရုပ်ရည်"],["s","စိတ်ခွန်အား"],["w","ဉာဏ်ပညာ"]].forEach(([k,nm])=>{let d=Math.round((S[k]||0)-(n[k]||0));if(d){net+=d;parts.push(`${nm} ${d>0?"+":"-"}${BN(Math.abs(d))}`)}});
  let dm=(S.m||0)-(n.m||0);if(Math.abs(dm)>=200)parts.push(`ငွေ ${dm>0?"+":"-"}${K(Math.abs(dm))}`);
  let mood=net>=4?"ဒီနှစ်က ကောင်းမွန်တဲ့ နှစ်တစ်နှစ် ဖြစ်ခဲ့တယ်။":net<=-4?"ဒီနှစ်က ခက်ခဲခဲ့တယ်။ နောက်နှစ်မှာ ပြန်ကောင်းအောင် ကြိုးစားမယ်။":"ဒီနှစ်က တည်ငြိမ်ခဲ့တယ်။";
  lg(`🎂 အသက် ${BN(S.a)} နှစ် အနှစ်ချုပ် - ${mood}${parts.length?` (${parts.join(" ၊ ")})`:""}`);
}

/* ---- gentle warnings & achievement toasts (UI side lives in the add-on) ---- */
function fixActEmoji(){
  const MAP=[[/ဟင်းသီးဟင်းရွက်/,"🥬"],[/ရေများများ/,"💧"],[/ဆီကြော်/,"🍟"],[/လမ်းလျှောက်/,"🚶"],[/ကွင်းထဲ/,"🏃"],[/ယောဂ/,"🧘"],[/ဘောလုံး/,"⚽"],[/ကျန်းမာရေး စစ်ဆေး/,"🩺"],[/အကျင့်ဆိုး/,"🚭"],[/စာဖတ်/,"📖"],[/ပုံဆွဲ/,"🎨"],[/ပဟေဠိ/,"🧩"],[/တရားထိုင်/,"🙏"],[/သနပ်ခါး/,"🌿"],[/ဆံပင်/,"💇"],[/သူငယ်ချင်းနဲ့/,"🤝"],[/ဘုန်းကြီးကျောင်း/,"🪔"],[/စေတနာ့ဝန်ထမ်း လုပ်မယ်$/,"🤲"],[/အသင်း|ပွဲတော်/,"🎊"],[/အချိန်ပိုင်းအလုပ်/,"🕒"],[/ဘဏ်မှာ စု/,"🏦"],[/ရင်းနှီးမြှုပ်နှံ/,"📈"],[/ရွှေဝယ်/,"🪙"],[/ရွှေရောင်း/,"💰"],[/လက်ဝတ်ရတနာ/,"💍"],[/ကားဝယ်/,"🚗"],[/ကားရောင်း/,"🚙"],[/အိမ်ခြံဝယ်/,"🏡"],[/အိမ်ခြံရောင်း/,"🏷️"],[/ရန်ပုံငွေ/,"💛"],[/CDM/,"✊"],[/အွန်လိုင်းကနေ/,"💻"],[/NUG/,"🕊️"],[/စန္ဒယား/,"🎹"],[/ဂစ်တာ/,"🎸"],[/ဒရမ်/,"🥁"],[/စောင်း/,"🎶"],[/ပတ္တလား/,"🎼"],[/တယော/,"🎻"],[/အဆိုပညာ/,"🎤"],[/Facebook/,"📘"],[/YouTube/,"▶️"],[/Instagram/,"📸"],[/TikTok/,"🎵"],[/အင်တာဗျူး/,"💼"],[/ဘတ်ဂျက်/,"🧾"],[/Market Research/,"🔎"],[/Community Project/,"🏘️"],[/ပထမဦးဆုံးအကူအညီ/,"🩹"]];
  const has=/^\p{Extended_Pictographic}/u;
  ACT.forEach(c=>c[2].forEach(x=>{if(!has.test(x[0])){let m=MAP.find(r=>r[0].test(x[0]));x[0]=(m?m[1]:c[0])+" "+x[0]}}));
}


/* ---- family business inheritance (heirs receive the business; under-18 heirs get it at 18) ---- */
function bizHint(k){
  let has=(S.job&&S.job.b)||S.famBiz;if(!has)return "";
  return (S.y-k.by)>=18?" · 🏪 လုပ်ငန်းပါ ဆက်ခံမယ်":" · 🏪 ၁၈ နှစ်ပြည့်မှ လုပ်ငန်းဆက်ခံမယ်";
}
function famBizReceive(fb,a){
  fb.lossStreak=0;fb.pf=0;fb.heir=(fb.heir||0)+1;
  let base=fb.n.split(" - ")[0];
  if(a>=18){S.job=fb;S.co=[];S.famBiz=null;sfx("levelup");lg(`🏪 မိသားစုလုပ်ငန်း <b>${base}</b> ကို အမွေဆက်ခံလိုက်ပြီ။ ကိုယ်တိုင် ဆက်လုပ်နိုင်ပြီ။`)}
  else{S.famBiz={biz:fb,mode:"mgr",asked:0};lg(`🏪 မိသားစုလုပ်ငန်း <b>${base}</b> ကို အသက် ၁၈ ပြည့်မှ ဆက်ခံရမယ် (${BN(18-a)} နှစ်အကြာ)။ အဲ့ဒီအထိ ဆွေမျိုးတစ်ဦးက စီမံပေးပြီး အမြတ်ဝေစု ပေးမယ်။`)}
}
function famBizYear(){
  let f=S&&S.famBiz;if(!f)return;let b=f.biz;
  if(f.mode==="mgr"){
    let win=R(100)<68,v=+(b.cap*(win?(0.30+R(25)/100):-(0.04+R(6)/100))).toFixed(3);
    if(v>0)b.cap=+(b.cap+v*0.12).toFixed(3);
    let share=v>0?+(v*0.4).toFixed(3):0;
    if(share>0){mv(share,"မိသားစုလုပ်ငန်း အမြတ်ဝေစု");lg(`🏪 မိသားစုလုပ်ငန်းကနေ အမြတ်ဝေစု ${K(share)} ရရှိတယ်။`)}
    else lg("🏪 မိသားစုလုပ်ငန်း ဒီနှစ် အမြတ်မရဘူး။ ဆွေမျိုးက ဆက်စီမံနေတယ်။");
  }
  if(S.a>=18&&!f.asked){f.asked=1;f.pending=1}
}
function famBizChoice(){
  let b=S.famBiz.biz,base=b.n.split(" - ")[0];
  sheet(`<b>🏪 မိသားစုလုပ်ငန်း - ${base}</b><small>အသက် ၁၈ ပြည့်ပြီ။ မိသားစုလုပ်ငန်းကို ဘယ်လိုလုပ်မလဲ?</small>`+
    `<button class="pri" onclick="famBizPick('take')">🏪 ကိုယ်တိုင် ဆက်ခံမယ်<small>လက်ရှိအလုပ်ရှိရင် ထွက်ရမယ်။ အမြတ်အားလုံး ကိုယ့်ဆီ။</small></button>`+
    `<button onclick="famBizPick('keep')">👔 မန်နေဂျာနဲ့ပဲ ဆက်ထားမယ်<small>အမြတ်ဝေစု ၄၀% ရမယ်။ နောက်မှ ပြန်ယူလို့ရတယ်။</small></button>`+
    `<button onclick="famBizPick('sell')">💰 ရောင်းမယ်<small>${K(Math.round(b.cap*1.6*1000)/1000)} ရမယ်။</small></button>`);
}
function famBizPick(k){
  let m=document.getElementById("md");if(m)m.remove();let f=S.famBiz;if(!f)return;let b=f.biz,base=b.n.split(" - ")[0];
  if(k==="take"){if(S.job&&!S.job.b)S.lastJob=S.job;S.job=b;S.co=[];S.famBiz=null;sfx("levelup");lg(`🏪 <b>${base}</b> ကို ကိုယ်တိုင် ဆက်ခံလိုက်ပြီ။ ဒီကနေစပြီး မိသားစုလုပ်ငန်းကို ကိုယ်တိုင်စီမံရမယ်။`)}
  else if(k==="sell"){let v=Math.round(b.cap*1.6*1000)/1000;mv(v,"မိသားစုလုပ်ငန်း ရောင်းချ");S.famBiz=null;lg(`💰 <b>${base}</b> ကို ရောင်းလိုက်ပြီး ${K(v)} ရရှိတယ်။`)}
  else{f.mode="mgr";f.asked=1;lg(`👔 <b>${base}</b> ကို မန်နေဂျာနဲ့ပဲ ဆက်ထားမယ်။ နောက်မှ ပြန်ယူလို့ရတယ်။`)}
  view();
}
function famBizCardUI(){
  let f=S.famBiz;if(!f)return "";let b=f.biz,base=b.n.split(" - ")[0];
  return `<div class="c"><b>🏪 မိသားစုလုပ်ငန်း - ${base}</b><small>${S.a<18?`အသက် ၁၈ ပြည့်ရင် ဆက်ခံရမယ် (${BN(18-S.a)} နှစ်လိုသေးတယ်)။ အဲ့ဒီအထိ ဆွေမျိုးက စီမံပေးနေပြီး အမြတ်ဝေစု ၄၀% ရမယ်။`:"မန်နေဂျာက စီမံနေပြီး အမြတ်ဝေစု ၄၀% ရနေတယ်။"}</small>${S.a>=18?`<button class="pri" onclick="famBizPick('take')">🏪 ကိုယ်တိုင် ပြန်ယူမယ်</button><button onclick="famBizPick('sell')">💰 ရောင်းမယ်</button>`:""}</div>`;
}


/* ---- 1 · see the result before you tap ---- */
const FXI={h:"❤️",w:"💡",s:"😊",l:"✨",m:"💰",f:"🪷"};
function fxSigns(fx){
  try{
    let acc={};
    const add=o=>Object.keys(o).forEach(k=>{if(o[k]){acc[k]=acc[k]||{};acc[k][o[k]>0?"p":"n"]=1}});
    if(fx&&typeof fx==="object"){add(fx);return acc}
    if(typeof fx==="function"){
      let all=fx.toString().match(/\{(?:\s*[a-z]{1,2}\s*:\s*-?\d+(?:\.\d+)?\s*,?)+\}/g)||[];
      all.forEach(l=>add(Function("return "+l)()));
      return all.length?acc:null;
    }
  }catch(e){}
  return null;
}
function fxPreview(fx){
  let a=fxSigns(fx),src=typeof fx==="function"?fx.toString():"",h="";
  if(a)Object.keys(FXI).forEach(k=>{let s=a[k];if(!s)return;let up=s.p&&!s.n,dn=s.n&&!s.p;h+=`<i class="${up?"up":dn?"dn":"mix"}">${FXI[k]}${up?"↑":dn?"↓":"↕"}</i>`});
  if(/\bR\(/.test(src))h+=`<i class="rnd">🎲</i>`;
  if(/schedule\(/.test(src))h+=`<i class="later">⏳</i>`;
  return h?`<small class="fxp">${h}</small>`:"";
}
function optHtml(label,fx){let p=fxPreview(fx);return p?`<span class="bt">${label}${p}</span>`:label}

/* ---- 2 · features unlock as the character grows ---- */
const TAB_LOCK={1:6,2:3};
const SUB_LOCK={setSit:{edu:6,job:16,biz:18,abr:18},setSH:{home:12,grow:10,fun:6}};
const UNLOCKS=[
 [3,"⚡ လုပ်စရာ","စားသောက်၊ ကစားပြီး ကျန်းမာရေး တိုးအောင် လုပ်စရာတွေ ရွေးလို့ရပြီ။"],
 [6,"🎒 ကျောင်း / အခြေအနေ","ကျောင်းတက်ရမယ့် အရွယ်ရောက်ပြီ။ “အခြေအနေ” တက်ဘ်မှာ ပညာရေးကို ကြည့်ပါ။"],
 [10,"🎯 တိုးတက်ရေး","ကျွမ်းကျင်မှုတွေ လေ့ကျင့်လို့ရပြီ။"],
 [12,"🏠 နေအိမ်","နေအိမ်ပြင်ဆင်ခြင်း၊ လိုက်ဖ်စတိုင် ရွေးလို့ရပြီ။"],
 [16,"💼 အလုပ်","အလုပ်လျှောက်လို့ရပြီ။ လစာနဲ့ ငွေရှာတာ စပါပြီ။"],
 [18,"🏪 လုပ်ငန်း / ✈️ နိုင်ငံခြား","ကိုယ်ပိုင်လုပ်ငန်းနဲ့ နိုင်ငံခြားခရီးကို စဉ်းစားလို့ရပြီ။"]
];
function subOpen(setter,k){return !S||S.a>=((SUB_LOCK[setter]||{})[k]||0)}


/* ---- hierarchy helpers: the important thing first, the rest behind "more" ---- */
const FOLD={};
function fold(key,title,html,open){
  if(!html)return "";
  let o=(key in FOLD)?FOLD[key]:!!open;
  return `<details class="fold" ${o?"open":""} ontoggle="FOLD['${key}']=this.open"><summary>${title}</summary>${html}</details>`;
}
function fxMax(fx){
  try{
    let out={};
    const add=o=>Object.keys(o).forEach(k=>{if(typeof o[k]==="number"){if(!(k in out)||Math.abs(o[k])>Math.abs(out[k]))out[k]=o[k]}});
    if(fx&&typeof fx==="object"){add(fx);return out}
    if(typeof fx==="function"){
      let all=fx.toString().match(/\{(?:\s*[a-z]{1,2}\s*:\s*-?\d+(?:\.\d+)?\s*,?)+\}/g)||[];
      all.forEach(l=>add(Function("return "+l)()));
      return all.length?out:null;
    }
  }catch(e){}
  return null;
}
function nextUpCard(){
  if(!S||S.a<3||S.ev||S.jail||S.hosp||S.mhosp||S.end)return "";
  if(S.T<=0)return `<div class="c nextup"><b>⭐ ဒီနှစ် လုပ်စရာ ကုန်ပြီ</b><small>အောက်က <b>+၁</b> ကို နှိပ်ပြီး နောက်နှစ်ကို ဆက်သွားပါ။</small></div>`;
  const NM={h:"❤️ ကျန်းမာရေး",s:"😊 စိတ်ခွန်အား",w:"💡 ဉာဏ်ပညာ",l:"✨ ရုပ်ရည်"};
  let weak=["h","s","w","l"].sort((a,b)=>(S[a]||0)-(S[b]||0))[0],cands=[];
  ACT.forEach((cat,i)=>{
    if(i===7||i===CITY_ACT_CATEGORY||(cat[1].startsWith("NUG")&&!(S.y>=2021&&S.y<=2029)))return;
    cat[2].forEach((x,j)=>{
      if(S.a<x[2]||(x[3]&&S.y<x[3]))return;
      let o=fxMax(x[1]);if(!o||!(o[weak]>0))return;
      if(o.m<0&&S.m<=0)return;
      let sc=o[weak]*3,neg=0;Object.keys(o).forEach(k=>{if(k!==weak&&k!=="m"){o[k]>0?sc+=o[k]:neg+=o[k]}});
      cands.push([sc+neg-(o.m<0?1:0),i,j]);
    });
  });
  cands.sort((a,b)=>b[0]-a[0]);
  let seen={},pick=[];cands.forEach(c=>{if(pick.length<3&&!seen[c[1]+":"+(c[0]|0)]){seen[c[1]+":"+(c[0]|0)]=1;pick.push(c)}});
  if(!pick.length)return "";
  let low=(S[weak]||0)<80;
  return `<div class="c nextup"><b>⭐ အရင်လုပ်သင့်တာ</b><small>${low?`${NM[weak]} နိမ့်နေတယ် (${BN(Math.round(S[weak]))}%) - ဒါတွေက တိုးစေမယ်`:"အားလုံး ကောင်းနေတယ် - ကြိုက်တာ ရွေးပါ"}</small>`
    +pick.map(([sc,i,j])=>{let x=ACT[i][2][j];return `<button onclick="use(ACT[${i}][2][${j}][1],ACT[${i}][2][${j}][0],false)">${x[0]}${fxPreview(x[1])}</button>`}).join("")+`</div>`;
}
function attentionCard(){
  if(!S)return "";let w=null;
  const see=(n,rel,btn)=>{if(rel<55&&(!w||rel<w[1]))w=[n,rel,btn]};
  (S.par||[]).forEach((p,i)=>{if(p.al)see(p.r+" "+p.n,p.rel,`pa(${i})`)});
  if(S.a>=16&&S.pt)see(S.pt.n,S.sr,`pt(0)`);
  (S.kids||[]).forEach((k,i)=>see(k.n,k.rel,`ka(${i},0)`));
  if(!w)return "";
  return `<div class="c nextup"><b>⭐ အရင် ဂရုစိုက်ပါ</b><small>${w[0]} နဲ့ ချစ်ခင်မှု ${BN(Math.round(w[1]))}% ပဲရှိတော့တယ်။</small><button class="pri" onclick="${w[2]}">❤️ ${w[0]} နဲ့ အချိန်ပေးမယ်</button></div>`;
}
function storageUI(){
  let ok=window.__persist===true;
  return `<div class="c"><b>🛡️ သိမ်းဆည်းမှု လုံခြုံရေး</b><small>${ok?"✅ ဒီဖုန်းက သိမ်းထားတဲ့ ဂိမ်းကို အလိုအလျောက် မဖျက်အောင် ကာကွယ်ထားပြီ။":"⚠️ ဂိမ်းကို ဒီဖုန်းထဲမှာပဲ သိမ်းထားတယ်။ ဖုန်းက နေရာလွတ်ရန် ဖျက်နိုင်လို့ တစ်လတစ်ခါ Save ဖိုင် ထုတ်သိမ်းထားပါ။"}</small><button onclick="exportSave()">📤 Save ဖိုင် ထုတ်သိမ်းမယ်</button></div>`;
}

function EASY(){return document.documentElement.getAttribute("data-easy")==="1"}

/* ---- effort has consequences: exam, promotion, university & work, family support ---- */
function uniQuitAsk(fn){
  window.__uq=fn;
  sheet(`<b>🎓 တက္ကသိုလ် တက်ဖို့</b><small>အချိန်ပြည့်အလုပ် လုပ်နေရင် တက္ကသိုလ် မတက်နိုင်ပါ။ အလုပ်ထွက်ပြီးမှ တက်လို့ရမယ် (တက်နေစဉ် အချိန်ပိုင်းအလုပ်ကို လျှောက်လို့ရတယ်)။</small><button class="pri" onclick="uniQuitGo()">💼 အလုပ်ထွက်ပြီး တက်မယ်</button>`);
}
function uniQuitGo(){
  let m=document.getElementById("md");if(m)m.remove();
  if(S.job&&!S.job.b){S.lastJob={jIdx:S.job.jIdx,lvl:S.job.lvl||0,title:S.job.n};lg("💼 တက္ကသိုလ်တက်ဖို့ အချိန်ပြည့်အလုပ်ကို ထွက်လိုက်ပြီ။","r");S.job=null;S.co=[]}
  let f=window.__uq;window.__uq=null;if(f)f();
}
function uniWorkGuard(){
  if(S&&S.uni&&S.job&&!S.job.pt&&!S.job.b){
    S.lastJob={jIdx:S.job.jIdx,lvl:S.job.lvl||0,title:S.job.n};
    lg("💼 တက္ကသိုလ်ဝင်ပြီဖြစ်လို့ အချိန်ပြည့်အလုပ်ကို ထွက်ရပြီ။ အချိန်ပိုင်းအလုပ်ကို လျှောက်လို့ရတယ်။","r");S.job=null;S.co=[];
  }
}
function famSupBtn(){
  if(!S||!S.uni)return "";
  if(S.famSup)return `<div class="c"><small>👪 မိသားစုက ကျောင်းလခကို ပံ့ပိုးပေးနေတယ်။</small></div>`;
  let cd=(S.famSupCd||0)>S.y;
  return `<button ${cd?"disabled":""} onclick="askFamSupport()">👪 မိသားစုကို ကျောင်းလခ ပံ့ပိုးပေးဖို့ တောင်းမယ်${cd?`<small class="req">ငြင်းခံထားရတယ် · ${BN(S.famSupCd-S.y)} နှစ်စောင့်ပါ</small>`:""}</button>`;
}
function askFamSupport(){
  if(!S.uni||S.famSup||(S.famSupCd||0)>S.y)return;
  if(S.a>=26)return alert("အသက် ၂၆ ကျော်ပြီဆိုတော့ ကျောင်းလခကို ကိုယ်တိုင်ပဲ ပေးရမယ်။");
  let t=Math.round(520*EM()),ps=(S.par||[]).filter(p=>p.al);
  if(!ps.length)return alert("ကျောင်းလခ ပံ့ပိုးပေးနိုင်မယ့် မိဘ မရှိတော့ပါ။");
  let rel=ps.reduce((a,p)=>a+(p.rel||50),0)/ps.length,wealth=Math.min(1,(S.fw||0)/(t*4));
  let chance=Math.max(5,Math.min(90,8+wealth*50+rel*.25+Math.min(15,(S.ef||0)*.5)+(S.w>=70?6:0)));
  if(R(100)<chance){S.famSup=1;sfx("levelup");lg("👪 မိသားစုက ကျောင်းလခကို ပံ့ပိုးပေးမယ်လို့ လက်ခံတယ်။ ကျောင်းကို စိတ်အေးလက်အေး တက်နိုင်ပြီ။","r");ap({s:4,w:1})}
  else{S.famSupCd=S.y+2;sfx("bad");lg("👪 မိသားစုမှာ ငွေကြေးအခြေအနေ မပေးလို့ ကျောင်းလခ ပံ့ပိုးလို့ မရဘူးလို့ ပြောတယ်။","r");ap({s:-2})}
  view();
}

/* ---- recommended actions (what to do first) ---- */
function actCands(weak){
  let cands=[];
  ACT.forEach((cat,i)=>{
    if(i===7||i===CITY_ACT_CATEGORY||(cat[1].startsWith("NUG")&&!(S.y>=2021&&S.y<=2029)))return;
    cat[2].forEach((x,j)=>{
      if(S.a<x[2]||(x[3]&&S.y<x[3]))return;
      let o=fxMax(x[1]);if(!o||!(o[weak]>0))return;
      if(o.m<0&&S.m<=0)return;
      let sc=o[weak]*3,neg=0;Object.keys(o).forEach(k=>{if(k!==weak&&k!=="m"){o[k]>0?sc+=o[k]:neg+=o[k]}});
      cands.push([sc+neg-(o.m<0?1:0),i,j]);
    });
  });
  return cands.sort((a,b)=>b[0]-a[0]);
}
function recCtx(){
  let b=[],d=S.T<=0?"disabled":"";
  if(S.uni)b.push(`<button onclick="un(0)" ${d}>📖 စာလေ့လာမယ်<small class="fxp"><i class="up">💡↑</i><i class="up">📝 စာမေးပွဲအတွက်</i></small></button>`);
  else if(isStudent()){
    b.push(`<button onclick="quickStudy('study')" ${d}>📖 စာကြိုးစားမယ်<small class="fxp"><i class="up">💡↑</i><i class="up">📝 စာမေးပွဲ ကြိုးစားမှု ↑</i></small></button>`);
    if(S.f>=1)b.push(`<button onclick="quickStudy('tuition')" ${d}>🧑‍🏫 ကျူရှင် တက်မယ်<small class="fxp"><i class="up">💡↑↑</i><i class="up">📝 ကြိုးစားမှု ↑↑</i><i class="dn">💰↓</i></small></button>`);
  }else if(S.job&&!S.job.b)b.push(`<button onclick="jw()" ${d}>💼 အလုပ်မှာ ကြိုးစားမယ်<small class="fxp"><i class="up">💡↑</i><i class="up">📈 ရာထူး/လစာ ကြိုးစားမှု ↑</i></small></button>`);
  return b;
}
function recommendCard(max){
  if(!S||S.a<3||S.ev||S.jail||S.hosp||S.mhosp||S.end)return "";
  if(S.T<=0)return `<div class="c nextup"><b>⭐ ဒီနှစ် လုပ်စရာ ကုန်ပြီ</b><small>အောက်က <b>+၁</b> ကို နှိပ်ပြီး ဆက်သွားပါ။</small></div>`;
  const NM={h:"❤️ ကျန်းမာရေး",s:"😊 စိတ်ခွန်အား",w:"💡 ဉာဏ်ပညာ",l:"✨ ရုပ်ရည်"};
  let status="";
  if(!S.uni&&isStudent()&&!S.mu&&S.a>=9)status=`📝 စာမေးပွဲအတွက် ကြိုးစားမှု ${BN(Math.min(S.ef||0,30))}/၃၀ · ဉာဏ်ပညာ ${BN(Math.round(S.w))}% (နှစ်ခုလုံး မြင့်မှ အောင်မယ်)`;
  else if(S.job&&!S.job.b&&!S.job.pt)status=`💼 ကြိုးစားမှု ${BN(S.job.p||0)} (၂ ရောက်မှ ရာထူးတိုးဖို့ အခွင့်ကောင်းတယ်)`;
  let ctx=recCtx(),order=["h","s","w","l"].sort((a,b)=>(S[a]||0)-(S[b]||0)),picks=[],seen={};
  for(let m of order.slice(0,2)){
    let n=0;for(let c of actCands(m)){let key=c[1]+":"+c[2];if(seen[key])continue;seen[key]=1;picks.push([m,c[1],c[2]]);if(++n>=2)break}
  }
  picks=picks.slice(0,Math.max(0,max-ctx.length));
  let weak=order[0];
  return `<div class="c nextup"><b>⭐ ဒီနှစ် လုပ်သင့်တာ</b><small>${status?status+"<br>":""}${(S[weak]||0)<80?`${NM[weak]} နိမ့်နေတယ် (${BN(Math.round(S[weak]))}%)`:"မီတာအားလုံး ကောင်းနေတယ်"}</small>`
    +ctx.join("")+picks.map(([m,i,j])=>{let x=ACT[i][2][j];return `<button onclick="use(ACT[${i}][2][${j}][1],ACT[${i}][2][${j}][0],false)">${x[0]}${fxPreview(x[1])}</button>`}).join("")+`</div>`;
}

try{fixActEmoji()}catch(e){}

/* ============================================================
   UI add-on (dock, sounds, typewriter). Merged from paper.js.
   ============================================================ */
/* ဘဝမှတ်တမ်း · Soft-Touch Paper Morphism add-on (Steps 2-6).
   Reads/hooks the existing game from outside; game.js is untouched. */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var DIG = "\u1040\u1041\u1042\u1043\u1044\u1045\u1046\u1047\u1048\u1049";
  var toMy = function (n) { return String(n).replace(/\d/g, function (d) { return DIG.charAt(+d); }); };
  var toNum = function (s) { return parseFloat(String(s).replace(/[\u1040-\u1049]/g, function (c) { return c.charCodeAt(0) - 0x1040; }).replace(/[^\d.\-]/g, "")); };
  function gameS() { try { return typeof S !== "undefined" && S; } catch (e) { return null; } }
  var MQ = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");
  function RM() { return !!(MQ && MQ.matches) || document.documentElement.getAttribute("data-motion") === "off"; }
  var ready = function (f) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", f) : f(); };

  /* ================= STEP 5 · SoundEngine (Web Audio, no files) ================= */
  function SoundEngine() {
    this.ctx = null; this.master = null; this.noiseBuf = null; this.lastTick = 0;
    this.muted = false; try { this.muted = localStorage.getItem("pm_mute") === "1"; } catch (e) {}
  }
  SoundEngine.prototype.ac = function () {
    if (!this.ctx) {
      var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
      try {
        this.ctx = new C(); this.master = this.ctx.createGain(); this.master.gain.value = 0.4; this.master.connect(this.ctx.destination);
        var n = this.ctx.sampleRate * 1.5, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0), b0 = 0, b1 = 0, b2 = 0;
        for (var i = 0; i < n; i++) { var w = Math.random() * 2 - 1; b0 = 0.99765 * b0 + w * 0.099; b1 = 0.963 * b1 + w * 0.2965; b2 = 0.57 * b2 + w * 1.0526; d[i] = (b0 + b1 + b2 + w * 0.1848) * 0.2; }
        this.noiseBuf = b;
      } catch (e) { return null; }
    }
    if (this.ctx.state === "suspended") this.ctx.resume();
    return this.ctx;
  };
  SoundEngine.prototype.setMuted = function (m) { this.muted = m; try { localStorage.setItem("pm_mute", m ? "1" : "0"); } catch (e) {} };
  SoundEngine.prototype.tone = function (f, at, dur, type, vol, to) {
    var c = this.ac(); if (!c) return; var o = c.createOscillator(), g = c.createGain(), t = c.currentTime + at;
    o.type = type || "sine"; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur + 0.05);
  };
  SoundEngine.prototype.noise = function (at, dur, f0, f1, vol, q) {
    var c = this.ac(); if (!c) return; var s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at;
    s.buffer = this.noiseBuf; s.loop = true; fl.type = "bandpass"; fl.Q.value = q || 0.8;
    fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.25); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(fl); fl.connect(g); g.connect(this.master); s.start(t); s.stop(t + dur + 0.05);
  };
  var N = { C5: 523.25, E5: 659.25, G5: 783.99, B5: 987.77, D4: 293.66, Eb4: 311.13, G3: 196, Fs3: 185, F3: 174.61 };
  var HAPTIC = { skip: [12, 30, 12], click: 8, page: 6, tab: 6, pop: 5, open: 10, coin: 12, age: 22, good: [18, 40, 18], uhoh: [45, 60, 45], gossip: 20, chime: 14 };
  SoundEngine.prototype.play = function (k) {
    if (this.muted || !this[k]) return; try { this[k](); } catch (e) {}
    try { if (HAPTIC[k] && navigator.vibrate) navigator.vibrate(HAPTIC[k]); } catch (e) {}
  };
  SoundEngine.prototype.tick = function () {                       /* fountain-pen tick, pitched randomly, rate-limited */
    var now = performance.now(); if (now - this.lastTick < 45) return; this.lastTick = now;
    this.noise(0, 0.03, 1800 + Math.random() * 1800, 900, 0.05, 2);
  };
  SoundEngine.prototype.page = function () { this.noise(0, 0.5, 700, 3200, 0.16, 0.6); this.noise(0.12, 0.3, 2400, 900, 0.07, 0.7); };
  SoundEngine.prototype.click = function () { this.tone(1500, 0, 0.025, "square", 0.025, 900); this.tone(110, 0, 0.1, "sine", 0.14, 70); this.noise(0, 0.04, 2500, 1200, 0.04, 1.2); };
  SoundEngine.prototype.good = function () {                       /* marimba/bell C5-E5-G5-B5 */
    var self = this; [N.C5, N.E5, N.G5, N.B5].forEach(function (f, i) { self.tone(f, i * 0.11, 0.6, "sine", 0.1); self.tone(f * 3.9, i * 0.11, 0.12, "sine", 0.03); });
  };
  SoundEngine.prototype.uhoh = function () { this.tone(N.G3, 0, 0.2, "sawtooth", 0.05, N.G3); this.tone(N.Fs3, 0.2, 0.2, "sawtooth", 0.05); this.tone(N.F3, 0.4, 0.45, "sawtooth", 0.05, N.F3 * 0.9); };
  SoundEngine.prototype.gossip = function () { var s = this; [N.D4, N.Eb4, N.D4].forEach(function (f, i) { s.tone(f, i * 0.16, 0.22, "triangle", 0.1); s.tone(f * 2, i * 0.16, 0.06, "square", 0.02); }); };
  SoundEngine.prototype.age = function () { this.page(); var s = this; setTimeout(function () { s.play("chime"); }, 240); };
  SoundEngine.prototype.skip = function () { var s = this; s.noise(0, 0.34, 250, 3400, 0.07, 0.7); s.tone(420, 0, 0.3, "triangle", 0.07, 1500); [0.1, 0.18, 0.26].forEach(function (t, i) { s.tone(1500 + i * 500, t, 0.06, "sine", 0.035); }); };
  SoundEngine.prototype.pop = function () { var now = performance.now(); if (now - (this.lastPop || 0) < 70) return; this.lastPop = now; this.tone(620, 0, 0.09, "sine", 0.09, 1050); this.tone(1320, 0.045, 0.07, "sine", 0.035); };
  SoundEngine.prototype.tab = function () { this.tone(430, 0, 0.08, "triangle", 0.1, 300); this.noise(0, 0.05, 1900, 900, 0.03, 1.5); };
  SoundEngine.prototype.open = function () { this.noise(0, 0.24, 450, 2600, 0.07, 0.8); this.tone(520, 0, 0.14, "sine", 0.06, 780); this.tone(784, 0.08, 0.18, "sine", 0.05); };
  SoundEngine.prototype.coin = function () { this.tone(1318.5, 0, 0.07, "square", 0.025); this.tone(1760, 0.07, 0.34, "sine", 0.1); this.tone(3520, 0.07, 0.14, "sine", 0.03); };
  SoundEngine.prototype.sparkle = function () { var s = this; for (var i = 0; i < 4; i++) s.tone(1700 + Math.random() * 1900, i * 0.055, 0.1, "sine", 0.035); };
  SoundEngine.prototype.chime = function () { var s = this; [784, 1046.5, 1318.5].forEach(function (f, i) { s.tone(f, i * 0.09, 0.7, "sine", 0.08); s.tone(f * 2.76, i * 0.09, 0.2, "sine", 0.02); }); };
  var SE = new SoundEngine(); window.SoundEngine = SoundEngine; window.paperSound = SE;

  /* ================= STEPS 3 + 4 · dock with liquid notch + hero button ================= */
  var dock, busy = false, TABMAP = [[0, "\uD83D\uDCDC", "ဘဝ"], [1, "\uD83D\uDCBC", "အခြေအနေ"], null, [2, "\u26A1", "လှုပ်ရှားမှု"], [3, "\uD83D\uDC65", "မိသားစု"]];
  function buildDock() {
    var app = $("#app"); if (!app || $("#pdock")) return;
    dock = document.createElement("nav"); dock.id = "pdock"; dock.hidden = true; dock.setAttribute("aria-label", "Main navigation");
    var tabs = TABMAP.map(function (t, i) {
      if (!t) return "<div class='pd-hero-slot'><button type='button' class='pd-hero' id='pd-age' aria-label='အသက် +၁ နှစ်'><b>+၁</b><small>နှစ်</small></button></div>";
      return "<button type='button' class='pd-tab' data-t='" + t[0] + "' data-s='" + i + "'><span class='ic'>" + t[1] + "</span><span class='lb'>" + t[2] + "</span></button>";
    }).join("");
    dock.innerHTML = "<div class='pd-strip'><div class='pd-info'><b></b><small></small></div><button type='button' class='pd-chip' id='pd-home' title='နေထိုင်မှု' aria-label='နေထိုင်မှု'>\uD83C\uDFE0</button><button type='button' class='pd-chip' id='pd-quick' title='မြန်မြန်လှုပ်ရှားမယ်' aria-label='မြန်မြန်လှုပ်ရှားမယ်'>\u26A1</button><button type='button' class='pd-chip' id='pd-set' title='ဆက်တင်' aria-label='ဆက်တင်'>\u2699\uFE0F</button></div><div class='pd-bar'>" + tabs + "</div>";
    app.appendChild(dock);
    dock.addEventListener("click", function (e) {
      var t = e.target.closest(".pd-tab, #pd-home, #pd-quick, #pd-set, #pd-age"); if (!t || !gameS()) return;
      if (t.classList.contains("pd-tab")) { SE.play("tab"); window.goTab(+t.dataset.t); }
      else if (t.id === "pd-home") window.goLifestyle();
      else if (t.id === "pd-quick") window.quickActs();
      else if (t.id === "pd-set") window.goTab(4);
      else if (t.id === "pd-age") { if (ff) ffStop("\u23F8\uFE0F ရပ်လိုက်ပြီ"); else ageUp(t); }
    });
    var hero = $("#pd-age");
    ["pointerdown"].forEach(function (ev) { hero.addEventListener(ev, function () { hero.classList.add("pressing"); }); });
    ["pointerup", "pointerleave", "pointercancel"].forEach(function (ev) { hero.addEventListener(ev, function () { hero.classList.remove("pressing"); }); });
  }
  function readAge() { var m = ($("#hd") || {}).textContent; m = m && m.match(/\u1021\u101E\u1000\u103A\s*([\u1040-\u1049\d]+)/); return m ? toNum(m[1]) : null; }
  function ageUp(btn) {
    if (busy || btn.disabled) return; busy = true; btn.disabled = true;
    var old = readAge(), app = $("#app");
    SE.play("click"); SE.play("age"); btn.classList.add("spin"); setTimeout(function () { btn.classList.remove("spin"); }, 700);
    if (!RM() && app) { var f = document.createElement("div"); f.className = "pflip"; app.appendChild(f); setTimeout(function () { f.remove(); }, 700); }
    setTimeout(function () {
      try { window.next(); } catch (e) { console.error(e); }
      var nw = readAge();
      if (!RM() && old !== null && nw !== null && nw !== old) {
        var r = btn.getBoundingClientRect(), roll = document.createElement("div"); roll.className = "age-roll";
        roll.style.left = (r.left + r.width / 2 - 46) + "px"; roll.style.top = (r.top - 110) + "px";
        roll.innerHTML = "<div><span>အသက် " + toMy(old) + "</span><span>အသက် " + toMy(nw) + "</span></div>";
        document.body.appendChild(roll); setTimeout(function () { roll.remove(); }, 1300);
      }
      setTimeout(function () { busy = false; sync(); startSkip(); }, RM() ? 0 : 600);
    }, RM() ? 0 : 330);
  }
  function sync() {
    if (!dock) return;
    var tb = $("#tb"), dk = $("#dk"), kids = tb ? [].slice.call(tb.children) : [];
    if (!kids.length || !gameS()) { dock.hidden = true; return; }
    dock.hidden = false;
    var on = kids.findIndex(function (k) { return k.classList.contains("on"); }); if (on < 0) on = 0;
    var slot = TABMAP.findIndex(function (t) { return t && t[0] === on; });
    [].forEach.call(dock.querySelectorAll(".pd-tab"), function (b) { var a = +b.dataset.s === slot; b.classList.toggle("on", a); b.setAttribute("aria-current", a ? "page" : "false"); });
    var info = dk && $(".dk-info", dk);
    if (info) { $(".pd-info b", dock).textContent = (info.querySelector("b") || {}).textContent || ""; $(".pd-info small", dock).textContent = (info.querySelector("small") || {}).textContent || ""; }
    var ag = dk && $(".ag", dk), hero = $("#pd-age"), G = gameS();
    if (!busy) { hero.disabled = !ag || ag.disabled; }
    hero.classList.toggle("ready", !hero.disabled);
    [].forEach.call(dock.querySelectorAll(".pd-tab"), function (b) { var need = typeof TAB_LOCK !== "undefined" ? TAB_LOCK[+b.dataset.t] : 0; b.classList.toggle("locked", !!(need && G && G.a < need)); });
    var ib = $(".pd-info b", dock), is = $(".pd-info small", dock), hb = hero.querySelector("b"), hs = hero.querySelector("small");
    if (ib) ib.textContent = ib.textContent.replace("လှုပ်ရှားမှု", "လုပ်စရာ");
    var wait = G && (G.ev || document.getElementById("md"));
    if (ff) hero.disabled = false;
    if (hb && hs && !busy) { hb.textContent = ff ? "\u23F8" : (wait ? "\uD83D\uDC46" : "+၁"); hs.textContent = ff ? "ရပ်မယ်" : (wait ? "အရင်ရွေးပါ" : "ကျော်"); }
    if (is && G) is.textContent = G.ev ? "\uD83D\uDC46 ရွေးစရာ ရှိတယ် - အရင်ရွေးပါ" : (ff ? "\u23E9 ဆုံးဖြတ်စရာ မပေါ်မချင်း ကျော်နေတယ် (နှိပ်ရင် ရပ်မယ်)" : (G.T > 0 ? "လုပ်စရာ ကျန်သေးတယ် · +၁ က ဆုံးဖြတ်စရာ မပေါ်မချင်း ကျော်သွားမယ်" : "+၁ နှိပ်ရင် ဆုံးဖြတ်စရာ မပေါ်မချင်း ကျော်သွားမယ်"));

  }
  var syncQ = 0; function qsync() { cancelAnimationFrame(syncQ); syncQ = requestAnimationFrame(sync); }

  /* ================= Paperclip mute button ================= */
  function buildClip() {
    var strip = $("#pdock .pd-strip"); if (!strip) return; var b = document.createElement("button"); b.id = "pclip"; b.type = "button"; b.className = "pd-chip";
    strip.insertBefore(b, $("#pd-set"));
    function st() { b.classList.toggle("off", SE.muted); b.textContent = SE.muted ? "\uD83D\uDD07" : "\uD83D\uDD0A"; b.setAttribute("aria-pressed", SE.muted ? "true" : "false"); b.setAttribute("aria-label", SE.muted ? "အသံ ပိတ်ထား" : "အသံ ဖွင့်ထား"); b.title = SE.muted ? "အသံ ဖွင့်မည်" : "အသံ ပိတ်မည်"; }
    b.addEventListener("click", function () { SE.setMuted(!SE.muted); st(); if (!SE.muted) { SE.ac(); SE.play("click"); } });
    st();
  }

  /* ================= Step 2 · pressed ✓ + click sounds ================= */
  document.addEventListener("pointerdown", function () { SE.ac(); }, true);
  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("#ct button, #md button, #pdock .pd-chip");
    if (!b || b.disabled) return;
    if (b.closest(".decision-actions") || b.closest("#md")) { b.classList.add("pressed"); setTimeout(function () { b.classList && b.classList.remove("pressed"); }, 650); }
    SE.play("click");
  }, true);

  /* ================= Step 6 · grapheme-safe typewriter ================= */
  var seg = null; try { if (window.Intl && Intl.Segmenter) seg = new Intl.Segmenter("my", { granularity: "grapheme" }); } catch (e) {}
  function graphemes(s) { return seg ? Array.from(seg.segment(s), function (x) { return x.segment; }) : Array.from(s); }
  var tw = { running: false, finish: null }, lastKey = "";
  function typeRows(rows) {
    var parts = [];
    rows.forEach(function (el) {
      el.classList.add("hold"); var w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, { acceptNode: function (t) { return t.parentNode.closest && t.parentNode.closest(".chips") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT; } }), n;
      while ((n = w.nextNode())) { if (n.nodeValue.trim()) { var g = graphemes(n.nodeValue); parts.push({ n: n, g: g, full: n.nodeValue }); n.nodeValue = ""; } }
    });
    if (!parts.length) { rows.forEach(function (r) { r.classList.remove("hold"); popChips(r); }); return; }
    var total = parts.reduce(function (a, p) { return a + p.g.length; }, 0), per = Math.max(1, Math.ceil(total / 70));
    var pi = 0, gi = 0, timer = null, ct = $("#ct");
    var last = rows[rows.length - 1]; last.classList.add("tw-cursor"); tw.user = false;
    function userMoved() { tw.user = true; }
    if (ct) { ct.addEventListener("wheel", userMoved, { passive: true, once: true }); ct.addEventListener("touchmove", userMoved, { passive: true, once: true }); }
    function done() {
      clearInterval(timer); rows.forEach(function (r) { r.classList.remove("hold"); popChips(r); }); parts.forEach(function (p) { p.n.nodeValue = p.full; }); last.classList.remove("tw-cursor");
      tw.running = false; tw.finish = null; if (ct) { ct.removeEventListener("click", skip, true); if (!tw.user) ct.scrollTop = ct.scrollHeight; }
    }
    function skip() { done(); }
    tw.running = true; tw.finish = done; if (ct) ct.addEventListener("click", skip, true);
    timer = setInterval(function () {
      for (var k = 0; k < per; k++) {
        var p = parts[pi]; if (!p) return done();
        gi++; p.n.nodeValue = p.g.slice(0, gi).join("");
        if (gi >= p.g.length) { pi++; gi = 0; }
      }
      SE.tick();
      if (!parts[pi]) done(); else if (ct && !tw.user) ct.scrollTop = ct.scrollHeight;
    }, 16);
  }


  /* ================= Step 14 · fun layer: floating deltas, confetti, chip pops ================= */
  function popChips(row) {
    if (RM() || !row || !row.querySelectorAll) return;
    [].forEach.call(row.querySelectorAll(".chip"), function (c, i) {
      c.style.setProperty("--d", i); c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop");
      if (i < 3) setTimeout(function () { SE.play("pop"); }, i * 110 + 120);
    });
  }
  function floatDelta(box, d) {
    if (RM() || !box || Math.abs(d) < 1) return;
    var r = box.getBoundingClientRect(), el = document.createElement("div");
    el.className = "dfloat " + (d > 0 ? "up" : "dn"); el.textContent = (d > 0 ? "+" : "\u2212") + toMy(Math.round(Math.abs(d)));
    el.style.left = (r.right - 52) + "px"; el.style.top = (r.top - 8) + "px"; document.body.appendChild(el); setTimeout(function () { el.remove(); }, 1150);
    box.classList.remove("flash-up", "flash-dn"); void box.offsetWidth; box.classList.add(d > 0 ? "flash-up" : "flash-dn");
    setTimeout(function () { box.classList.remove("flash-up", "flash-dn"); }, 900);
  }
  var lastCf = 0;
  window.confetti = function (x, y, n) {
    if (RM()) return; var now = Date.now(); if (now - lastCf < 1800) return; lastCf = now;
    var E = ["\u2728", "\uD83C\uDF89", "\uD83E\uDEB7", "\u2B50", "\uD83D\uDC9B"]; n = n || 18;
    for (var i = 0; i < n; i++) {
      var e = document.createElement("i"); e.className = "cf"; e.textContent = E[i % E.length];
      e.style.left = x + "px"; e.style.top = y + "px";
      e.style.setProperty("--dx", (Math.random() * 280 - 140) + "px"); e.style.setProperty("--dy", (-70 - Math.random() * 190) + "px"); e.style.setProperty("--r", (Math.random() * 720 - 360) + "deg");
      e.style.animationDelay = (Math.random() * 0.12) + "s"; document.body.appendChild(e);
      (function (el) { setTimeout(function () { el.remove(); }, 1700); })(e);
    }
  };

  /* ================= Step 7 · story cards: icon badge + colour kind + stat chips ================= */
  var KIND = { "\uD83D\uDCF0": "news", "\uD83E\uDDD1": "me", "\uD83D\uDC6A": "fam", "\u279C": "act", "\u26A0": "warn", "\uD83C\uDFE6": "bank", "\uD83D\uDEAC": "bad", "\uD83D\uDE14": "mood", "\uD83C\uDFDB": "era", "\uD83C\uDF92": "me", "\uD83D\uDCBC": "me", "\uD83D\uDE4F": "me", "\uD83D\uDCF1": "news", "\uD83D\uDCFB": "news", "\uD83C\uDFAC": "news", "\uD83C\uDF31": "fam", "\uD83C\uDF89": "fam", "\uD83C\uDF82": "bday", "\u23F3": "cons", "\uD83C\uDFAF": "bday", "\uD83C\uDF0F": "era" };
  var STAT_IC = { "\u1000\u103B\u1014\u103A\u1038\u1019\u102C\u101B\u1031\u1038": "\u2764\uFE0F", "\u1009\u102C\u100F\u103A\u1015\u100A\u102C": "\uD83D\uDCA1", "\u101B\u102F\u1015\u103A\u101B\u100A\u103A": "\u2728", "\u1005\u102D\u1010\u103A\u1001\u103D\u1014\u103A\u1021\u102C\u1038": "\uD83D\uDE0A", "\u1004\u103D\u1031": "\uD83D\uDCB0" };
  var LEAD = /^(\u279C|(?:\p{Extended_Pictographic})(?:\uFE0F|\u200D\p{Extended_Pictographic})*)\s*/u;
  function chipsFrom(txt) {
    var parts = txt.split(/[\u104A,]\s*(?=[^\d\u1040-\u1049])/), out = [];
    for (var i = 0; i < parts.length; i++) {
      var m = parts[i].trim().match(/^(.+?)\s*([+\-\u2212][\d\u1040-\u1049][^]*)$/);
      if (!m) return null;
      var up = m[2].charAt(0) === "+", ic = STAT_IC[m[1].trim()] || "";
      out.push("<span class='chip " + (up ? "up" : "dn") + "'>" + (ic ? ic + " " : "") + m[1].trim() + " <b>" + m[2].trim() + "</b></span>");
    }
    return out.length ? "<span class='chips'>" + out.join("") + "</span>" : null;
  }
  function decorate(ct) {
    [].forEach.call(ct.children, function (row) {
      if (row.tagName !== "DIV" || row.dataset.d) return; row.dataset.d = "1";
      var cl = row.classList, html = row.innerHTML;
      if (cl.contains("c") || cl.contains("subtab-wrap") || cl.contains("act-group") || row.id) return;
      if (cl.contains("y")) {
        var m = row.textContent.match(/^\s*(\u1021\u101E\u1000\u103A\s*[^\s(]+)\s*\(([^)]*)\)\s*[\u00B7\u2022]?\s*(.*)$/);
        if (m) row.classList.add("yh"), row.innerHTML = "<span class='ag'>" + m[1] + "</span><span class='yr'>" + m[2] + (m[3] ? " \u00B7 " + m[3] : "") + "</span>";
        return;
      }
      var lead = html.match(LEAD); if (!lead) return;
      var key = lead[1].charAt(0) === "\u279C" ? "\u279C" : lead[1].replace(/\uFE0F/g, "").slice(0, 2);
      var kind = KIND[key] || KIND[key.charAt(0)] || (cl.contains("r") ? "warn" : "me");
      if (cl.contains("r") && kind === "me") kind = "warn";
      if (!kind) return;
      var body = html.slice(lead[0].length), chips = "", cm = body.match(/\s*\(([^()<>]*)\)\s*$/);
      if (cm) { var c = chipsFrom(cm[1]); if (c) { chips = c; body = body.slice(0, cm.index); } }
      row.dataset.k = kind; cl.add("ev");
      row.innerHTML = "<span class='ek'>" + lead[1] + "</span><div class='eb'>" + body + chips + "</div>";
    });
  }

  /* ================= Step 8 · BitLife-style menus: icon tabs, icon rows, sticky back ================= */
  function famCompact(ct) {
    var boxes = [ct].concat([].slice.call(ct.querySelectorAll(":scope > details.fold")));
    boxes.forEach(function (box) {
      [].slice.call(box.children).forEach(function (card) {
        if (!card.classList || !card.classList.contains("c") || card.dataset.fm || card.classList.contains("nextup") || card.classList.contains("sec")) return;
        var btns = [], n = card.nextElementSibling;
        while (n && n.tagName === "BUTTON") { btns.push(n); n = n.nextElementSibling; }
        if (!btns.length) return; card.dataset.fm = "1";
        var give = btns.filter(function (b) { return /အချိန်ပေး|တွေ့မယ်|ဂရုစိုက်/.test(b.textContent); })[0] || btns[0];
        var rest = btns.filter(function (b) { return b !== give; });
        var row = document.createElement("div"), info = document.createElement("div"); row.className = "fm-row"; info.className = "fm-info";
        while (card.firstChild) info.appendChild(card.firstChild);
        row.appendChild(info); give.classList.add("fm-give"); row.appendChild(give); card.appendChild(row);
        if (rest.length) { var d = document.createElement("details"), s = document.createElement("summary"); d.className = "fm-more"; s.textContent = "⋯ နောက်ထပ် (" + toMy(rest.length) + ")"; d.appendChild(s); rest.forEach(function (b) { d.appendChild(b); }); card.appendChild(d); }
      });
    });
  }
  function menuize(ct) {
    if (typeof TB !== "undefined" && TB === 3) famCompact(ct);
    [].forEach.call(ct.querySelectorAll(".subtabs"), function (t) {
      if (t.dataset.m) return; t.dataset.m = "1"; t.classList.add("tabbed");
      var bs = t.querySelectorAll("button"); t.style.setProperty("--n", bs.length);
      [].forEach.call(bs, function (b) {
        var txt = b.textContent.trim(), m = txt.match(LEAD);
        if (m && !b.children.length) b.innerHTML = "<span class='ti'>" + m[1] + "</span><span class='tl'>" + txt.slice(m[0].length) + "</span>";
      });
    });
    var inStory = typeof TB !== "undefined" && TB === 0; var tabNow = String(typeof TB !== "undefined" ? TB : ""); if (ct.dataset.tab !== tabNow && !RM()) { ct.classList.remove("tabin"); void ct.offsetWidth; ct.classList.add("tabin"); } ct.dataset.tab = tabNow;
    [].forEach.call(ct.querySelectorAll("button"), function (b) {
      if (b.dataset.m || b.closest(".subtabs") || b.closest(".c") || b.closest("#md")) return;
      var p = b.parentNode; if (p !== ct && !p.classList.contains("act-cats") && !p.classList.contains("mode-actions")) return;
      b.dataset.m = "1";
      var html = b.innerHTML.trim();
      if (html.charAt(0) === "\u2039") { b.classList.add("back"); return; }
      if ((inStory && p === ct) || b.matches(".c.n ~ button")) return;
      var m = html.match(LEAD); if (!m) return;
      var rest = html.slice(m[0].length), chev = /\u203A\s*$/.test(rest);
      rest = rest.replace(/\s*\u203A\s*$/, "");
      b.classList.add("mr");
      b.innerHTML = "<span class='ti'>" + m[1] + "</span><span class='tl'>" + rest + "</span>" + (chev ? "<span class='chev'>\u203A</span>" : "");
    });
    if (!inStory || ct.dataset.tab === "0") { var ys = ct.querySelectorAll(":scope > .y.yh"), lastY = ys[ys.length - 1]; [].forEach.call(ct.children, function (r) { var before = lastY && (lastY.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_PRECEDING); if (r.classList) { r.classList.toggle("old", !!(inStory && before && r !== lastY)); r.classList.toggle("latest", !!(inStory && lastY && (r === lastY || !before))); } }); }
    [].forEach.call(ct.children, function (r) {
      if (r.classList && r.classList.contains("c") && r.children.length === 1 && r.firstElementChild.tagName === "B" && r.textContent.trim() === r.firstElementChild.textContent.trim()) r.classList.add("sec");
    });
  }

  /* ================= Step 12 · first-time tutorial (4 cards, shown once, replay from settings) ================= */
  var TUT = [
    ["\uD83E\uDEB7", "ငါ့ဘဝ ကို ကြိုဆိုပါတယ်", "၁၉၂၀ ကနေ စပြီး မင်းရဲ့ ဘဝကို နှစ်စဉ် ရွေးချယ်ကြရမယ်။ အောက်ခြေက အနီရောင် ခလုတ် <b>+၁</b> ကို နှိပ်ရင် ဆုံးဖြတ်စရာ မပေါ်မချင်း နှစ်တွေ ကျော်သွားပြီး ဇာတ်လမ်း ဆက်သွားမယ်။"],
    ["\uD83D\uDCDC", "ဇာတ်လမ်းကဒ်တွေ ဖတ်ပါ", "နှစ်တိုင်း ဖြစ်ရပ်တွေက ကဒ်လေးတွေနဲ့ ပေါ်လာမယ်။ ကဒ်အောက်က အစိမ်း/အနီ အမှတ်လေးတွေက ကျန်းမာရေး၊ စိတ်ခွန်အား စတာတွေ တက်သလား ကျသလား ပြပါတယ်။ ရွေးချယ်စရာ ပေါ်လာရင် အရင်ဆုံး ဆုံးဖြတ်ပါ။"],
    ["\u26A1", "လှုပ်ရှားမှု ၅ ခု", "တစ်နှစ်မှာ လှုပ်ရှားမှု ၅ ကြိမ် လုပ်လို့ရတယ်။ <b>လှုပ်ရှားမှု</b> နဲ့ <b>အခြေအနေ</b> တက်ဘ်တွေမှာ စာဖတ်၊ လေ့ကျင့်ခန်း၊ ပညာသင်၊ အလုပ်လုပ်တာတွေ ရွေးနိုင်တယ်။ မသုံးဘဲ +၁ နှိပ်လည်း ရတယ်။ စာကြိုးစား၊ အလုပ်ကြိုးစားတာတွေက စာမေးပွဲနဲ့ ရာထူးတိုးမှာ အကျိုးပေးတယ်။"],
    ["\uD83D\uDCCA", "မီတာ ၄ ခုကို ကြည့်ပါ", "ကျန်းမာရေး၊ ရုပ်ရည်၊ စိတ်ခွန်အား၊ ဉာဏ်ပညာ ကို <b>၅၀% အောက်</b> မကျအောင် ထိန်းပါ။ မိသားစုကို ဂရုစိုက်ရင် မျိုးဆက်တွေ ဆက်ကစားလို့ ရမယ်။ ပျော်ရွှင်ပါစေ!"]
  ];
  function tutSeen() { try { return localStorage.getItem("ngb_tut") === "1"; } catch (e) { return true; } }
  window.tutDone = function () { var m = document.getElementById("md"); if (m) m.remove(); };
  window.tutStep = function (i) {
    try { localStorage.setItem("ngb_tut", "1"); } catch (e) {}
    var t = TUT[i], last = i === TUT.length - 1, dots = TUT.map(function (_, k) { return "<i class='" + (k === i ? "on" : "") + "'></i>"; }).join("");
    window.sheet("<div class='tut'><div class='tut-ic'>" + t[0] + "</div><h2>" + t[1] + "</h2><p>" + t[2] + "</p><div class='tut-dots'>" + dots + "</div>" +
      "<button class='pri' onclick='" + (last ? "tutDone()" : "tutStep(" + (i + 1) + ")") + "'>" + (last ? "စကစားမယ်" : "နောက်တစ်ခု ›") + "</button></div>");
  };
  window.tutStart = function () { window.tutStep(0); };
  var tutTimer = 0;
  function famBizPrompt() {
    var G = gameS(); if (!G || !G.famBiz || !G.famBiz.pending || G.ev || G.jail || G.hosp || G.mhosp || G.end) return;
    if (document.getElementById("md")) return;
    setTimeout(function () { var H = gameS(); if (H && H.famBiz && H.famBiz.pending && !H.ev && !document.getElementById("md")) { H.famBiz.pending = 0; window.famBizChoice(); } }, 900);
  }
  function maybeTutorial() {
    if (tutSeen() || tutTimer) return;
    tutTimer = setTimeout(function () {
      tutTimer = 0; var d = $("#pdock");
      if (tutSeen() || !d || d.hidden || document.getElementById("md") || document.body.className.indexOf("mode-") > -1) return;
      window.tutStep(0);
    }, 900);
  }

  /* ================= Step 15 · toasts, preferences (themes / text size / contrast / motion), credits ================= */
  var toastTimer = 0;
  function bigToast(cls, icon, title, text, ms) {
    var old = document.getElementById("atoast"); if (old) old.remove();
    var d = document.createElement("div"); d.id = "atoast"; d.className = "atoast " + cls;
    d.innerHTML = "<i>" + icon + "</i><div><b>" + title + "</b><span>" + (text || "") + "</span></div>";
    d.onclick = function () { d.remove(); }; document.body.appendChild(d);
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { d.classList.add("out"); setTimeout(function () { d.remove(); }, 400); }, ms || 3400);
  }
  window.achToast = function (title, label) {
    bigToast("ach", "\uD83C\uDFC6", title, label, 4200); SE.play("good");
    window.confetti(window.innerWidth / 2, window.innerHeight * 0.3, 22);
  };
  var lastWarn = 0;
  window.warnToast = function (msg, kind) {
    var now = Date.now(); if (now - lastWarn < 2500) return; lastWarn = now;
    bigToast(kind === "bad" ? "bad" : "warn", kind === "bad" ? "\uD83D\uDEA8" : "\u26A0\uFE0F", kind === "bad" ? "သတိပေးချက် - အရေးကြီး" : "သတိပေးချက်", msg, 4600);
    SE.play(kind === "bad" ? "uhoh" : "gossip");
  };
  var THEMES = [["ivory", "ကနုတ်ရွှေ", "#E9E5DD"], ["night", "ညအမှောင်", "#1E2127"], ["jade", "ကျောက်စိမ်း", "#E1EBE4"], ["blossom", "ပန်းရောင်", "#F1E6E7"]];
  var SIZES = [["s", "သေး"], ["m", "ပုံမှန်"], ["l", "ကြီး"], ["xl", "အကြီးဆုံး"]];
  var PREF = { theme: "ivory", size: "m", contrast: "0", motion: "on", easy: "0" };
  function prefLoad() { try { Object.keys(PREF).forEach(function (k) { var v = localStorage.getItem("ngb_" + k); if (v) PREF[k] = v; }); } catch (e) {} }
  function prefApply() {
    var d = document.documentElement; d.setAttribute("data-theme", PREF.theme); d.setAttribute("data-size", PREF.size); d.setAttribute("data-contrast", PREF.contrast); d.setAttribute("data-motion", PREF.motion); d.setAttribute("data-easy", PREF.easy);
    var t = THEMES.filter(function (x) { return x[0] === PREF.theme; })[0], m = document.querySelectorAll("meta[name=theme-color]");
    if (t) [].forEach.call(m, function (e) { e.setAttribute("content", t[2]); });
  }
  window.setPref = function (k, v) { PREF[k] = v; try { localStorage.setItem("ngb_" + k, v); } catch (e) {} prefApply(); SE.play("tab"); if (window.view) window.view(); };
  window.prefsUI = function () {
    var th = THEMES.map(function (t) { return "<button class='pf " + (PREF.theme === t[0] ? "on" : "") + "' onclick=\"setPref('theme','" + t[0] + "')\"><span class='sw sw-" + t[0] + "'></span>" + t[1] + "</button>"; }).join("");
    var sz = SIZES.map(function (t) { return "<button class='pf " + (PREF.size === t[0] ? "on" : "") + "' onclick=\"setPref('size','" + t[0] + "')\">" + t[1] + "</button>"; }).join("");
    return "<div class='c prefs'><b>🎨 အရောင်ဒီဇိုင်း</b><div class='pf-row'>" + th + "</div><b>🔠 စာလုံးအရွယ်အစား</b><div class='pf-row pf-4'>" + sz + "</div><b>🌱 ကစားရလွယ်ကူမှု</b>" +
      "<button class='pf wide " + (PREF.easy === "1" ? "on" : "") + "' onclick=\"setPref('easy','" + (PREF.easy === "1" ? "0" : "1") + "')\">🌱 လွယ်ကူမုဒ် (ဆိုးတဲ့ ဖြစ်ရပ် လျှော့မယ်) <em>" + (PREF.easy === "1" ? "ဖွင့်ထား" : "ပိတ်ထား") + "</em></button><b>♿ အသုံးပြုရလွယ်ကူမှု</b>" +
      "<button class='pf wide " + (PREF.contrast === "1" ? "on" : "") + "' onclick=\"setPref('contrast','" + (PREF.contrast === "1" ? "0" : "1") + "')\">◐ အရောင်ခြားနားမှု မြင့်မယ် <em>" + (PREF.contrast === "1" ? "ဖွင့်ထား" : "ပိတ်ထား") + "</em></button>" +
      "<button class='pf wide " + (PREF.motion === "off" ? "on" : "") + "' onclick=\"setPref('motion','" + (PREF.motion === "off" ? "on" : "off") + "')\">🎞️ လှုပ်ရှားမှု (animation) လျှော့မယ် <em>" + (PREF.motion === "off" ? "ဖွင့်ထား" : "ပိတ်ထား") + "</em></button></div>";
  };
  window.aboutUI = function () {
    return "<div class='c about'><b>ℹ️ ဂိမ်းအကြောင်း</b><small>ငါ့ဘဝ - မြန်မာ · ဗားရှင်း ၂.၀<br>ဤဂိမ်းကို မြန်မာပြည်သူတို့၏ မျှော်လင့်ချက်အတွက် <b>Peter</b> က ဖန်တီးထားပါသည်။<br><span class='en'>Developed by Peter, for the hope of Myanmar citizens.</span></small><button onclick='inst()'>📲 ဖုန်းထဲ ထည့်သွင်းမယ် ›</button></div>";
  };
  prefLoad(); prefApply();
  document.addEventListener("click", function (e) { var b = e.target.closest && e.target.closest("#st .b"); if (b) { var s = b.querySelector("span"), m = b.querySelector("em"); if (s && m) window.alert(s.textContent.trim() + " " + m.textContent.trim()); } });
  function checkUnlocks() {
    var G = gameS(); if (!G || G.end || typeof UNLOCKS === "undefined") return;
    if (!G.unl) { G.unl = UNLOCKS.filter(function (u) { return G.a > 2 && u[0] <= G.a; }).map(function (u) { return u[0]; }); return; }
    UNLOCKS.forEach(function (u) { if (G.a >= u[0] && G.unl.indexOf(u[0]) < 0) { G.unl.push(u[0]); bigToast("unl", "\uD83D\uDD13", "ဖွင့်ပြီ - " + u[1], u[2], 5600); SE.play("good"); } });
  }
  /* ================= Step 19 · fast-forward quiet years, easy mode, save protection ================= */
  var ff = 0, ffCount = 0;
  function ffUI(on) { var h = $("#pd-age"); if (h) h.classList.toggle("skipping", !!on); }
  function ffStop(msg) { ff = 0; ffUI(false); if (msg) window.alert(msg); sync(); }
  function ffBlocked() { var G = gameS(); return !G || G.end || G.ev || G.jail || G.hosp || G.mhosp || document.getElementById("md") || (G.famBiz && G.famBiz.pending); }
  function ffStep() {
    if (!ff) return;
    if (ffBlocked()) return ffStop();
    var G = gameS();
    if (["h", "s", "w", "l"].some(function (k) { return (G[k] || 0) < 50; })) return ffStop("\u26A0\uFE0F မီတာတစ်ခု ၅၀% အောက်ရောက်လို့ ရပ်လိုက်တယ် - အရင်ပြုပြင်ပါ");
    if (++ffCount > 40) return ffStop();
    if (tw.finish) tw.finish();
    var u0 = (G.unl || []).length; SE.play("tab"); window.next();
    var H = gameS(); if (H && (H.unl || []).length !== u0) return ffStop();
    setTimeout(ffStep, 480);
  }
  function startSkip() {
    if (ffBlocked()) return;
    ff = 1; ffCount = 0; ffUI(true); SE.play("skip"); sync(); setTimeout(ffStep, 520);
  }
  try { if (navigator.storage && navigator.storage.persist) { navigator.storage.persisted().then(function (p) { window.__persist = p; if (!p) navigator.storage.persist().then(function (r) { window.__persist = r; }); }); } } catch (e) {}
  function onCt() {
    if (tw.finish) tw.finish();
    var ct = $("#ct"); if (ct) { decorate(ct); menuize(ct); maybeTutorial(); famBizPrompt(); checkUnlocks(); sync(); if (String(typeof TB !== "undefined" ? TB : "") === "0") ct.scrollTop = ct.scrollHeight; [].forEach.call(ct.querySelectorAll(":scope > .n"), function (r, i) { r.style.setProperty("--i", i); }); } if (!ct || RM()) return;
    var on = $("#tb .main-tab.on"), tab0 = on && on === $("#tb").children[0];
    if (!tab0) return;
    var rows = [].slice.call(ct.querySelectorAll(":scope > .n")).slice(-5);
    if (!rows.length) return;
    var key = rows.map(function (r) { return r.textContent; }).join("|");
    if (key === lastKey) return; lastKey = key;
    typeRows(rows);
  }

  /* ================= Sitcom cues from the game's own changes ================= */
  var lastAge = null, batch = 0, bt = null;
  function watchHeader() {
    var hd = $("#hd"); if (!hd) return;
    var lastM = null; new MutationObserver(function () { var a = readAge(); if (a !== null) { lastAge = a; } var G = gameS(); if (G && typeof G.m === "number") { if (lastM !== null && G.m > lastM + 0.5) { SE.play("coin"); var mm = $("#hd .m"); if (mm && !RM()) { mm.classList.remove("pop"); void mm.offsetWidth; mm.classList.add("pop"); } } lastM = G.m; } }).observe(hd, { childList: true, subtree: true, characterData: true });
  }
  function watchStats() {
    var st = $("#st"); if (!st) return;
    new MutationObserver(function () {
      [].forEach.call(st.querySelectorAll(".b em"), function (em) {
        var v = toNum(em.textContent); if (isNaN(v)) return;
        if (em.__v === undefined) { em.__v = v; return; }
        var bx = em.closest(".b"); if (bx) { bx.classList.toggle("warn", v < 60 && v >= 50); }
        if (em.__v !== undefined && v < em.__v && bx) { var nm = bx.querySelector("span") ? bx.querySelector("span").textContent.trim() : ""; if (em.__v >= 50 && v < 50) window.warnToast(nm + " " + toMy(Math.round(v)) + "% — ၅၀% အောက် ကျသွားပြီ! အမြန်ပြန်တင်ပါ။", "bad"); else if (em.__v >= 60 && v < 60) window.warnToast(nm + " " + toMy(Math.round(v)) + "% ထိ ကျလာပြီ။ ၅၀% အောက် မကျအောင် ဂရုစိုက်ပါ။", "warn"); }
        if (v !== em.__v) { var dlt = v - em.__v; floatDelta(em.closest(".b"), dlt); batch += dlt; em.__v = v; clearTimeout(bt); bt = setTimeout(function () { var s = batch; batch = 0; if (s >= 6) { SE.play("good"); window.confetti(window.innerWidth / 2, window.innerHeight * 0.58); } else if (s <= -6) { SE.play("uhoh"); var h = $("#hd"); if (h && !RM()) { h.classList.remove("shake"); void h.offsetWidth; h.classList.add("shake"); } } else if (s >= 2) SE.play("sparkle"); }, 220); }
      });
    }).observe(st, { childList: true, subtree: true, characterData: true });
  }
  function watchPopups() {
    new MutationObserver(function (recs) {
      recs.forEach(function (r) { [].forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1 && n.id === "md") SE.play(n.querySelector(".decision-actions") ? "gossip" : "open"); }); });
    }).observe(document.body, { childList: true });
  }

  ready(function () {
    buildDock(); buildClip();
    ["#tb", "#dk"].forEach(function (s) { var el = $(s); if (el) new MutationObserver(qsync).observe(el, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "disabled"] }); });
    var ct = $("#ct"); if (ct) new MutationObserver(onCt).observe(ct, { childList: true });
    watchHeader(); watchStats(); watchPopups(); sync();
  });
})();
