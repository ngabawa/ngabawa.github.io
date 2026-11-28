const $=i=>document.getElementById(i),R=n=>Math.floor(Math.random()*n),cl=v=>Math.max(0,Math.min(100,v));
const N={w:"ဉာဏ်ပညာ",h:"ကျန်းမာရေး",l:"ရုပ်ရည်",s:"စိတ်ခွန်အား",fm:"ဂုဏ်သတင်း",m:"ငွေ",lang:"ဘာသာစကား"},ST=["w","h","l","s","fm"];
const ETH=["ဗမာ","ရှမ်း","ကရင်","ကချင်","ရခိုင်","မွန်","ချင်း","အခြား"],REL=["ဗုဒ္ဓဘာသာ","ခရစ်ယာန်","အစ္စလာမ်","ဟိန္ဒူ"],FAM=["ဆင်းရဲသော","အလတ်စား","ချမ်းသာသော"],RGN=["မြို့ကြီး","ကျေးလက်","ပဋိပက္ခဒေသ"];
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

function foreignOrg(type, country){
  let p=ABROAD_PLACES[country]||{uni:`${country} National University`,gov:`${country} Civic Services Dept`,biz:`${country} Global Services Ltd.`,sch:`${country} Commercial Group`};
  if(type==="uni")return p.uni;
  if(type==="gov")return p.gov;
  if(type==="sch")return p.sch;
  return p.biz;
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
let S=null,TB=0,AM=-1,LS=-1,SLOT=1;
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

function showInfoPopup(title, bodyHtml, isUrgent){
  let d=document.createElement("div");
  d.id="md";
  d.onclick=e=>{if(e.target==d)d.remove()};
  d.innerHTML=`<div class="sh"><div class="c ${isUrgent?"r":"y"}"><b>${title}</b><br><br>${bodyHtml}</div><button class="pri" onclick="this.closest('#md').remove()">ဆက်သွားမည်</button></div>`;
  document.body.appendChild(d);
}

/* ── Budget, Debt Clamp & Loan System ── */
const EXP_CATS={
  food:"စားနပ်ရိက္ခာ",
  housing:"နေအိမ်",
  clothing:"အဝတ်အစား",
  tuition:"ကျောင်းစရိတ်",
  business:"လုပ်ငန်းရင်းနှီးမြှုပ်နှံမှု",
  child:"ကလေးစရိတ်",
  other:"အခြားအသုံးစရိတ်"
};
const INC_CATS={
  salary:"လစာ",
  bonus:"ဘောနပ်စ်",
  loan:"ချေးငွေ",
  profit:"လုပ်ငန်းအမြတ်",
  other:"အခြားဝင်ငွေ"
};

function emptyLedger(){
  return {
    inc:{salary:0,bonus:0,loan:0,profit:0,other:0},
    exp:{food:0,housing:0,clothing:0,tuition:0,business:0,child:0,other:0},
    tx:[]
  };
}

function classifyTx(label, amount){
  const s=String(label||"");
  if(amount>=0){
    if(s.includes("လုပ်ခလစာ")||s.includes("လစာ")||s.includes("ပြည်ပလုပ်ခ")||s.includes("ထောင်တွင်းအလုပ်"))return ["inc","salary"];
    if(s.includes("ဘောနပ်စ်")||s.includes("ဆု")||s.includes("အမွေ")||s.includes("ထောက်ပံ့")||s.includes("မိသားစုပေးငွေ"))return ["inc","bonus"];
    if(s.includes("ချေးငွေ"))return ["inc","loan"];
    if(s.includes("လုပ်ငန်းအမြတ်")||s.includes("ရောင်းအား"))return ["inc","profit"];
    return ["inc","other"];
  }else{
    if(s.includes("စား")||s.includes("အစား")||s.includes("ထမင်း"))return ["exp","food"];
    if(s.includes("နေအိမ်")||s.includes("အိမ်")||s.includes("နေထိုင်")||s.includes("လူနေစရိတ်"))return ["exp","housing"];
    if(s.includes("အဝတ်")||s.includes("လက်ဝတ်")||s.includes("သနပ်ခါး"))return ["exp","clothing"];
    if(s.includes("ကျောင်း")||s.includes("တက္ကသိုလ်")||s.includes("သင်တန်း")||s.includes("Scholarship"))return ["exp","tuition"];
    if(s.includes("လုပ်ငန်း")||s.includes("ရင်းနှီး")||s.includes("ကုန်ပစ္စည်း")||s.includes("ကြော်ငြာ"))return ["exp","business"];
    if(s.includes("ကလေး")||s.includes("သားသမီး")||s.includes("မွေးဖွား"))return ["exp","child"];
    return ["exp","other"];
  }
}

function ensureBudgetState(){
  if(!S)return;
  S.m=Math.max(0,Number.isFinite(S.m)?S.m:0);
  S.loans=S.loans||[];
  if(!S.yb){
    S.yb={m0:S.m,it:{},led:emptyLedger()};
  }else if(!S.yb.led){
    S.yb.led=emptyLedger();
  }
  S.bh=S.bh||[];
}

function recordTx(label, rawDelta){
  ensureBudgetState();
  let v=Math.round(rawDelta);
  if(!v)return;
  S.yb.it[label]=(S.yb.it[label]||0)+v;
  let [kind,cat]=classifyTx(label,v);
  if(kind==="inc"){
    S.yb.led.inc[cat]=(S.yb.led.inc[cat]||0)+v;
    if(cat==="salary"||cat==="profit")S.yi=(S.yi||0)+v;
  }else{
    S.yb.led.exp[cat]=(S.yb.led.exp[cat]||0)+Math.abs(v);
  }
  S.yb.led.tx.unshift({y:S.y,a:S.a,label,amount:v,kind,cat});
  if(S.yb.led.tx.length>30)S.yb.led.tx.length=30;
}

function mv(v,l){
  ensureBudgetState();
  let amt=Math.round(v);
  if(!amt)return 0;
  if(amt<0){
    let cap=S.m;
    let applied=-Math.min(cap,Math.abs(amt));
    S.m=Math.max(0,S.m+applied);
    if(applied<0)recordTx(l||"အသုံးစရိတ်",applied);
    return applied;
  }else{
    S.m+=amt;
    recordTx(l||"ဝင်ငွေ",amt);
    return amt;
  }
}

function fin(){
  ensureBudgetState();
  let sum=Object.values(S.yb.it).reduce((a,b)=>a+b,0);
  let net=S.m-S.yb.m0;
  let incSum=Object.values(S.yb.led.inc).reduce((a,b)=>a+b,0);
  let expSum=Object.values(S.yb.led.exp).reduce((a,b)=>a+b,0);
  if(S.a>=16){
    S.bh.push({
      a:S.a,y:S.y,it:Object.assign({},S.yb.it),
      led:JSON.parse(JSON.stringify(S.yb.led)),
      incTotal:incSum,expTotal:expSum,
      ot:net-sum,net
    });
    if(S.bh.length>40)S.bh.shift();
  }
  S.yb={m0:S.m,it:{},led:emptyLedger()};
  S.yi=0;
  S.lsy={};
}

function totalDebt(){
  ensureBudgetState();
  return S.loans.reduce((sum,ln)=>sum+(ln.balance||0),0);
}

function loanChance(sourceType, targetIdx){
  let cred=Math.max(5,Math.min(92,Math.round(28+S.w*.35+S.s*.2+(S.job?14:0)+NW(S)/2500-totalDebt()/400)));
  if(sourceType==="bank"){
    return Math.max(10,Math.min(90,cred+(S.house?10:0)));
  }
  if(sourceType==="parent"){
    let p=(S.par||[])[targetIdx];
    if(!p||!p.al)return 0;
    return Math.max(8,Math.min(95,Math.round(20+p.rel*.75)));
  }
  if(sourceType==="spouse"){
    if(!S.mar||!S.pt)return 0;
    return Math.max(10,Math.min(95,Math.round(22+S.sr*.72)));
  }
  return 0;
}

function requestLoan(sourceType, amount, targetIdx){
  ensureBudgetState();
  if(S.a<18)return alert("အသက် ၁၈ နှစ်ပြည့်မှ ကိုယ်တိုင်ချေးငွေ လျှောက်နိုင်ပါမည်။");
  if(S.prisonYears>0)return alert("ထောင်ကျနေစဉ် ချေးငွေ လျှောက်မရနိုင်ပါ။");
  if(totalDebt()>25000)return alert("လက်ရှိကြွေးမြီ များနေသဖြင့် ထပ်မံချေးယူရန် ခက်ခဲနေသည်။");
  let amt=Math.round(amount);
  if(amt<=0)return;

  if(sourceType==="friend"||sourceType==="child"){
    sfx("bad");
    return alert("သူငယ်ချင်းနှင့် သားသမီးများထံမှ ချေးငွေတောင်းခံရန် စနစ်မရှိပါ။ ဘဏ် သို့မဟုတ် မိဘ/အိမ်ထောင်ဖက်ထံမှသာ ချေးယူနိုင်သည်။");
  }

  let chance=loanChance(sourceType,targetIdx);
  let sourceName="ဘဏ်ချေးငွေ";
  let rate=1.12;
  let relTarget=null;

  if(sourceType==="parent"){
    let p=(S.par||[])[targetIdx];
    if(!p||!p.al)return alert("ထိုမိဘမှာ ကွယ်လွန်သွားပါပြီ။");
    sourceName=`${p.r} ${p.n}`;
    rate=1.02;
    relTarget=p;
  }else if(sourceType==="spouse"){
    if(!S.mar||!S.pt)return alert("အိမ်ထောင်ဖက် မရှိပါ။");
    sourceName=`အိမ်ထောင်ဖက် ${S.pt.n}`;
    rate=1.0;
    relTarget="spouse";
  }

  if(R(100)<chance){
    let due=Math.round(amt*rate);
    S.loans.push({
      id:Date.now()+"_"+R(9999),
      type:sourceType,
      name:sourceName,
      principal:amt,
      balance:due,
      dueAge:S.a+3,
      unpaidPenaltyApplied:false,
      relRef:sourceType==="parent"?targetIdx:null
    });
    mv(amt,"ချေးငွေ - "+sourceName);
    if(sourceType==="parent"&&relTarget){
      relTarget.rel=cl(relTarget.rel-4);
    }else if(sourceType==="spouse"){
      S.sr=cl(S.sr-3);
    }
    sfx("cash");
    lg(`🏦 ${sourceName} ထံမှ ချေးငွေ ${K(amt)} ရရှိခဲ့သည်။ (ပြန်ဆပ်ရမည့်ပမာဏ ${K(due)})`,"y");
  }else{
    if(sourceType==="parent"&&relTarget){
      relTarget.rel=cl(relTarget.rel-6);
    }else if(sourceType==="spouse"){
      S.sr=cl(S.sr-5);
    }
    sfx("bad");
    lg(`❌ ${sourceName} ထံမှ ${K(amt)} ချေးငွေ ငြင်းပယ်ခံခဲ့ရသည်။ (ချစ်ခင်မှု အနည်းငယ် လျော့ကျ)`,"r");
  }
  let m=$("md");if(m)m.remove();
  view();
}

function repayLoan(index, fullPay){
  ensureBudgetState();
  let ln=S.loans[index];
  if(!ln)return;
  if(S.m<=0)return alert("ပြန်ဆပ်ရန် လက်ကျန်ငွေ မရှိပါ။");
  let want=fullPay?ln.balance:Math.min(ln.balance,Math.max(200,Math.round(ln.balance*.5)));
  let payAmt=Math.min(S.m,want);
  if(payAmt<=0)return alert("ငွေမလောက်ပါ။");
  mv(-payAmt,"ချေးငွေ ပြန်ဆပ်ခြင်း - "+ln.name);
  ln.balance=Math.max(0,ln.balance-payAmt);
  if(ln.type==="parent"&&ln.relRef!==null&&S.par[ln.relRef]&&S.par[ln.relRef].al){
    S.par[ln.relRef].rel=cl(S.par[ln.relRef].rel+(ln.balance===0?8:4));
  }else if(ln.type==="spouse"&&S.pt){
    S.sr=cl(S.sr+(ln.balance===0?7:3));
  }
  if(ln.balance===0){
    S.loans.splice(index,1);
    sfx("levelup");
    lg(`✅ ${ln.name} ချေးငွေကို အပြည့်အစုံ ပြန်ဆပ်ပြီးသွားပြီ။ ချစ်ခင်မှု ပြန်တက်လာသည်။`,"y");
  }else{
    sfx("cash");
    lg(`💵 ${ln.name} ချေးငွေ ${K(payAmt)} ပြန်ဆပ်လိုက်ပြီ။ လက်ကျန် ${K(ln.balance)}။`);
  }
  let m=$("md");if(m)m.remove();
  view();
}

function processLoansYearly(){
  ensureBudgetState();
  if(!S.loans.length)return;
  S.loans.forEach(ln=>{
    if(ln.balance<=0)return;
    if(S.a>=ln.dueAge){
      ln.balance=Math.round(ln.balance*1.08);
      if(ln.type==="parent"&&ln.relRef!==null&&S.par[ln.relRef]&&S.par[ln.relRef].al){
        S.par[ln.relRef].rel=cl(S.par[ln.relRef].rel-10);
        lg(`⚠️ ${S.par[ln.relRef].r} ${S.par[ln.relRef].n} ချေးငွေ ရက်လွန်နေ၍ ချစ်ခင်မှု -10% ကျသွားသည်။ (လက်ကျန် ${K(ln.balance)})`,"r");
      }else if(ln.type==="spouse"&&S.pt){
        S.sr=cl(S.sr-10);
        lg(`⚠️ အိမ်ထောင်ဖက် ${S.pt.n} ချေးငွေ ရက်လွန်နေ၍ ချစ်ခင်မှု -10% ကျသွားသည်။ (လက်ကျန် ${K(ln.balance)})`,"r");
      }else if(ln.type==="bank"){
        S.fm=S.fm===null?null:cl(S.fm-3);
        if(S.m>0){
          let autoPay=Math.min(S.m,Math.max(150,Math.round(ln.balance*.25)));
          mv(-autoPay,"ဘဏ်ချေးငွေ အတင်းကောက်ခံမှု");
          ln.balance=Math.max(0,ln.balance-autoPay);
          lg(`🏦 ဘဏ်ချေးငွေ ရက်လွန်နေသဖြင့် ${K(autoPay)} ကောက်ခံသွားသည်။ လက်ကျန် ${K(ln.balance)}။`,"r");
        }
      }
    }
  });
  S.loans=S.loans.filter(ln=>ln.balance>0);
}

function openLoanSheet(){
  ensureBudgetState();
  let alivePars=(S.par||[]).map((p,i)=>({p,i})).filter(x=>x.p.al);
  let activeLoanHtml=S.loans.length
    ?`<div class="c"><b>📋 လက်ရှိ ချေးငွေစာရင်း (စုစုပေါင်း ${K(totalDebt())})</b>`
      +S.loans.map((ln,idx)=>`<div class="ledger-row"><span><b>${ln.name}</b><br><small>လက်ကျန် ${K(ln.balance)} · အသက် ${BN(ln.dueAge)} နှစ်</small></span><span><button style="display:inline-block;width:auto;padding:5px 8px;min-height:0;font-size:11.5px;margin:2px" onclick="repayLoan(${idx},false)">တစ်စိတ်တစ်ပိုင်းဆပ်</button><button class="pri" style="display:inline-block;width:auto;padding:5px 8px;min-height:0;font-size:11.5px;margin:2px" onclick="repayLoan(${idx},true)">အကုန်ဆပ်</button></span></div>`).join("")
      +`</div>`
    :`<div class="c"><small>လက်ရှိ ချေးငွေမရှိပါ။</small></div>`;

  let bankCh=loanChance("bank");
  let bankHtml=`<div class="c"><b>🏦 ဘဏ်ချေးငွေ (အတိုး ၁၂% · အောင်မြင်နိုင်ခြေ ~${BN(bankCh)}%)</b><button onclick="requestLoan('bank',1000)">၁၀ သိန်း ချေးမယ်</button><button onclick="requestLoan('bank',3000)">၃၀ သိန်း ချေးမယ်</button><button onclick="requestLoan('bank',6000)">၆၀ သိန်း ချေးမယ်</button></div>`;

  let famLoanBtns="";
  alivePars.forEach(({p,i})=>{
    let chP=loanChance("parent",i);
    famLoanBtns+=`<button onclick="requestLoan('parent',800,${i})">${p.r} ${p.n} ထံမှ ၈ သိန်း ချေးမယ် (~${BN(chP)}% · ❤️${Math.round(p.rel)}%)</button><button onclick="requestLoan('parent',2000,${i})">${p.r} ${p.n} ထံမှ ၂၀ သိန်း ချေးမယ် (~${BN(chP)}% · ❤️${Math.round(p.rel)}%)</button>`;
  });
  if(S.mar&&S.pt){
    let chS=loanChance("spouse");
    famLoanBtns+=`<button onclick="requestLoan('spouse',1000)">အိမ်ထောင်ဖက် ${S.pt.n} ထံမှ ၁၀ သိန်း ချေးမယ် (~${BN(chS)}% · ❤️${Math.round(S.sr)}%)</button><button onclick="requestLoan('spouse',2500)">အိမ်ထောင်ဖက် ${S.pt.n} ထံမှ ၂၅ သိန်း ချေးမယ် (~${BN(chS)}% · ❤️${Math.round(S.sr)}%)</button>`;
  }
  let famHtml=`<div class="c"><b>👪 မိသားစု ချေးငွေ (မိဘ / အိမ်ထောင်ဖက်သာ)</b><br><small>သားသမီးနှင့် သူငယ်ချင်းများထံမှ ချေးခွင့်မရှိပါ။ ချေးယူလျှင် ချစ်ခင်မှု အနည်းငယ်လျော့ပြီး ပြန်မဆပ်ပါက ချစ်ခင်မှု ထပ်ကျမည်။</small>${famLoanBtns||"<br><small>ချေးယူနိုင်သော မိဘ/အိမ်ထောင်ဖက် မရှိပါ။</small>"}</div>`;

  let d=document.createElement("div");
  d.id="md";
  d.onclick=e=>{if(e.target==d)d.remove()};
  d.innerHTML=`<div class="sh"><b>💳 ချေးငွေ စီမံခန့်ခွဲမှု</b>${activeLoanHtml}${bankHtml}${famHtml}<button onclick="this.closest('#md').remove()">ပိတ်မယ်</button></div>`;
  document.body.appendChild(d);
}

/* ── Law Enforcement, Court & Prison System ── */
function ensureLawState(){
  if(!S)return;
  S.prisonYears=Math.max(0,S.prisonYears||0);
  S.prisonSentence=Math.max(0,S.prisonSentence||0);
  S.crimes=S.crimes||[];
  S.wantedLevel=Math.max(0,Math.min(100,S.wantedLevel||0));
}

function commitCrime(crimeType, severity, lootGain, label){
  ensureLawState();
  let sever=severity||1;
  S.c=(S.c||0)+(crimeType==="corruption"?1:0);
  S.k=(S.k||0)+(crimeType==="corruption"?0:1);
  S.badHistory=(S.badHistory||0)+sever;
  S.wantedLevel=cl((S.wantedLevel||0)+sever*26+(crimeType==="corruption"?18:14));
  S.crimes.push({type:crimeType,y:S.y,a:S.a,sever,label});
  if(lootGain&&lootGain>0){
    mv(lootGain,label||"တရားမဝင် ဝင်ငွေ");
  }
  if(S.fm!==null)S.fm=cl(S.fm-sever*6);
  sfx("bad");
  lg(`🚨 <b>${label||"ဥပဒေချိုးဖောက်မှု"}</b> ကျူးလွန်လိုက်မိသည်။ ရဲတပ်ဖွဲ့ ဖမ်းဆီးနိုင်ခြေ တိုးလာပြီ။`,"r");
}

function runCourtAndArrestCheck(){
  ensureLawState();
  if(S.prisonYears>0)return false;
  let risk=Math.min(92,Math.round(
    (S.wantedLevel||0)*0.75 +
    (S.c||0)*16 +
    (S.k||0)*18 -
    (S.w||50)*0.12 -
    ((S.job&&S.job.cid===29)?12:0)
  ));
  let hasActiveCrime=((S.c||0)+(S.k||0)+(S.wantedLevel||0))>0;
  if(!hasActiveCrime||R(100)>=risk)return false;

  let lastCrime=S.crimes[S.crimes.length-1]||{type:"criminal",sever:1,label:"ပြစ်မှု"};
  let courtScore=(S.w||50)*0.45+(S.s||50)*0.2+((S.job&&S.job.cid===29)?25:0)+R(30);
  let acquitted=courtScore>=76&&lastCrime.sever<=1;

  if(acquitted){
    S.wantedLevel=Math.max(0,(S.wantedLevel||0)-20);
    S.c=Math.max(0,(S.c||0)-1);
    S.k=Math.max(0,(S.k||0)-1);
    mv(-Math.min(S.m,300),"တရားရုံး ရှေ့နေနှင့် စရိတ်");
    sfx("good");
    lg(`⚖️ ရဲတပ်ဖွဲ့က ဖမ်းဆီးစစ်ဆေးပြီးနောက် တရားရုံးတွင် အမှုရင်ဆိုင်ရာ၌ <b>အပြစ်မရှိကြောင်း (သက်သေမခိုင်လုံကြောင်း)</b> ဆုံးဖြတ်ခံရပြီး လွတ်မြောက်လာသည်။`,"y");
    return false;
  }

  let years=Math.max(1,Math.min(12,lastCrime.sever*2+R(3)+(lastCrime.type==="corruption"?1:0)));
  S.prisonYears=years;
  S.prisonSentence=years;
  S.wantedLevel=0;
  S.c=0;
  S.k=0;
  if(S.job&&!S.job.b){
    S.lastJob={jIdx:S.job.jIdx,lvl:S.job.lvl||0,title:S.job.n};
    S.job=null;
    S.co=[];
  }
  mv(-Math.min(S.m,500),"တရားရုံး ဒဏ်ငွေနှင့် ကုန်ကျစရိတ်");
  S.s=cl(S.s-15);
  if(S.fm!==null)S.fm=cl(S.fm-18);
  sfx("bad");
  lg(`⛓️ ရဲတပ်ဖွဲ့က ဖမ်းဆီးပြီး တရားရုံးတွင် ရှုံးနိမ့်သဖြင့် <b>${lastCrime.label}</b> ပြစ်မှုဖြင့် <b>ထောင်ဒဏ် ${BN(years)} နှစ်</b> ကျခံရန် အမိန့်ချမှတ်ခံလိုက်ရသည်။`,"r");
  showInfoPopup(
    "⚖️ တရားရုံး အမိန့်နှင့် ထောင်ဒဏ်",
    `<b>${lastCrime.label}</b> ပြစ်မှုနှင့် စပ်လျဉ်း၍ တရားရုံးတွင် အမှုရှုံးနိမ့်ခဲ့ပါသည်။<br><br>• ထောင်ဒဏ်: <b>${BN(years)} နှစ်</b><br>• ထောင်တွင်းတွင် <b>စာဖတ်ခြင်း၊ တရားထိုင်ခြင်း၊ ကိုယ်လက်လှုပ်ရှားခြင်းနှင့် ထောင်တွင်းအလုပ်လုပ်ခြင်း</b> တို့ကိုသာ ဆောင်ရွက်နိုင်ပါမည်။`,
    true
  );
  return true;
}

function prisonActivity(kind){
  ensureLawState();
  if(S.prisonYears<=0)return alert("ထောင်ထဲတွင် မရှိပါ။");
  if(S.T<=0)return noTurns();
  const cellQuirks=[
    "ဘေးခန်းက ဦးဘိုးတုတ်က ကြက်ဥပြုတ်တစ်လုံးနဲ့ ထောင်စည်းကမ်းကို ရှင်းပြနေတယ်။",
    "ထောင်ဝင်းထဲမှာ ခိုတစ်ကောင် ဝင်နားသွားလို့ အကျဉ်းသားတွေ ခဏပြုံးပျော်သွားကြတယ်။",
    "မနက်ခင်း ထောင်ထဲမှာ ကိုယ်လက်လှုပ်ရှားရင်း ကိုယ့်အမှားတွေကို ပြန်ဆင်ခြင်မိတယ်။"
  ];
  let labels={
    read:"ထောင်တွင်း စာဖတ်ခြင်း",
    meditate:"ထောင်တွင်း တရားထိုင်ခြင်း",
    exercise:"ထောင်တွင်း ကိုယ်လက်လှုပ်ရှား လေ့ကျင့်ခန်းလုပ်ခြင်း",
    work:"ထောင်တွင်း အလုပ်လုပ်ခြင်း"
  };
  use(()=>{
    let fx={};
    if(kind==="read"){fx={w:3,s:1};}
    else if(kind==="meditate"){fx={s:4,h:1};}
    else if(kind==="exercise"){fx={h:3,s:2,l:1};}
    else if(kind==="work"){fx={m:140,s:-1,h:-1};}
    if(R(100)<35)lg(`😄 ထောင်တွင်းမှတ်စု - ${cellQuirks[R(cellQuirks.length)]}`);
    return fx;
  },labels[kind]);
}

function prisonUI(){
  ensureLawState();
  return `<div class="c prison-banner n"><b>⛓️ အကျဉ်းထောင်တွင်း ဘဝ</b><br><small>ကျန်ရှိသော ထောင်ဒဏ်: <b>${BN(S.prisonYears)} နှစ်</b> (စုစုပေါင်း ${BN(S.prisonSentence)} နှစ်) · ဒီနှစ် လှုပ်ရှားမှု ${BN(S.T)}/၅</small><p style="margin:6px 0 0;font-size:13px">အပြင်လောကသို့ ထွက်ခွင့်မရှိဘဲ စာဖတ်ခြင်း၊ တရားထိုင်ခြင်း၊ ကိုယ်လက်လှုပ်ရှားခြင်းနှင့် ထောင်တွင်းအလုပ်လုပ်ခြင်း တို့ကိုသာ ဆောင်ရွက်နိုင်သည်။</p></div>`
    +`<button ${S.T<=0?"disabled":""} onclick="prisonActivity('read')">📖 စာဖတ်မယ် (ဉာဏ်ပညာ +3၊ စိတ်ခွန်အား +1)</button>`
    +`<button ${S.T<=0?"disabled":""} onclick="prisonActivity('meditate')">🧘 တရားထိုင်မယ် (စိတ်ခွန်အား +4၊ ကျန်းမာရေး +1)</button>`
    +`<button ${S.T<=0?"disabled":""} onclick="prisonActivity('exercise')">🏃 ကိုယ်လက်လှုပ်ရှား လုပ်မယ် (ကျန်းမာရေး +3၊ စိတ်ခွန်အား +2)</button>`
    +`<button ${S.T<=0?"disabled":""} onclick="prisonActivity('work')">🛠️ ထောင်တွင်းအလုပ် လုပ်မယ် (ဝင်ငွေ +${K(140)} · စိတ်ခွန်အား -1)</button>`;
}

function start(){
  S=null;$("hd").innerHTML="";$("st").innerHTML="";$("st").dataset.k="";$("tb").innerHTML="";$("dk").style.display="none";
  let slots=[1,2,3].map(s=>{try{let r=localStorage.getItem(SAVE_KEY(s))||(s===1?localStorage.getItem("mml5"):null);return r?{s,d:JSON.parse(r)}:null}catch(e){return null}}).filter(Boolean);
  let ct=$("ct");
  ct.innerHTML=`<div class="c hero n">${logo(92)}<h2>ငါ့ဘဝ - မြန်မာ</h2><small>၁၉၂၀ မှ ၂၀၂၆ နှင့် အနာဂတ်ခေတ်များတစ်လျှောက် ဘဝတစ်ခုချင်းစီကို နှစ်စဉ်ရွေးချယ်ပြီး မျိုးဆက်ပေါင်းများစွာ လက်ဆင့်ကမ်းသွားပါ။</small></div>`
    +slots.map(x=>`<button class="pri n" onclick="ld(${x.s})">▶ Slot ${BN(x.s)} ဆက်ကစားမယ် (${dispName(x.d.S.nm,x.d.S)} · အသက် ${BN(x.d.S.a)} · မျိုးဆက် ${BN(x.d.S.gen)})</button>`).join("")
    +`<div class="c n"><small>ဇာတ်ကောင်အမည် (မမွေးဖွားမီ ပြင်နိုင်တယ်)</small><input id="nmIn" maxlength="20" placeholder="အမည်ထည့်ပါ (မထည့်ရင် ကိုယ့်ဟာကိုယ် ရွေးပေးမယ်)"></div>`
    +`<button class="pri n" onclick="init();mus(1)">🪷 ၁၉၂၀ ကနေ ဘဝစမယ်</button>`
    +`<button class="n" onclick="inst()">📲 ဖုန်းထဲ ထည့်သွင်းမယ် (အခမဲ့)</button>`+RULES;
  ct.classList.remove("in");void ct.offsetWidth;ct.classList.add("in");
}

function restartFromBirth(){
  let savedGen=(LIN&&LIN.gen)||1;
  init();
  S.gen=savedGen+1;
  LIN.gen=S.gen;
  sfx("levelup");
  lg(`🌱 မျိုးဆက်သစ် <b>${dispName(S.nm)}</b> အဖြစ် ၁၉၂၀ ခုနှစ်တွင် ပြန်လည်မွေးဖွားလာပြီ။ (မျိုးဆက် ${BN(S.gen)})`,"y");
  TB=0;
  view(1);
}

function init(){
  let g=R(2),e=R(8),r=R(10)<7?0:1+R(3),f=R(3),rg=R(10)<4?0:R(10)<7?1:2,y=1920+R(3),d=(e?1:0)+(r?1:0)+(f==0?1:0)+(rg?1:0);
  S={
    y,y0:y,a:0,g,e,r,f,rg,sys:y<2012?10:12,sk:R(3),d,
    w:50+R(21)-d*3,h:60+R(31),l:30+R(61),s:50+R(21)-d*2,fm:null,m:0,fw:[300,2000,10000][f],
    c:0,k:0,sc:0,dr:0,uni:0,deg:0,mar:0,ma:0,role:"",rgm:"",st:"",mu:0,mk:0,mj:0,uy:0,
    job:null,lastJob:null,lang:0,ex:0,T:5,ev:null,L:[],kids:[],sr:50,ef:0,mf:0,rr:0,vr:0,trips:0,
    hb:{},dt:0,cz:{},lg:LGI(),gold:0,car:0,house:0,rt:0,pp:0,pa:0,ab:null,fr:[],co:[],
    pt:null,inl:null,dy:0,bh:[],yb:null,yi:0,dep:0,cdm:0,gv:0,lsy:{},ins:{},sm:{},
    loans:[],prisonYears:0,prisonSentence:0,crimes:[],wantedLevel:0,
    lf:{h:f?1:0,d:f?1:0,c:f?1:0},
    lfMult:{h:1,d:1,c:1},
    ad:0,ae:0,ct:[],exc:{},pe:0,usedNews:[],ach:[],
    nm:(($("nmIn")&&$("nmIn").value.trim())||pn(g,y,1,e,1)),
    gen:(LIN.gen=1),end:0,badHistory:0
  };
  S.par=[
    {n:"ဦး"+pn(0,y-30,1,0,1),r:"ဖခင်",by:y-22-R(10),rel:70,al:1,g:0},
    {n:"ဒေါ်"+pn(1,y-28,1,0,1),r:"မိခင်",by:y-20-R(8),rel:75,al:1,g:1}
  ];
  S.town=town(e,rg);
  ensureGameplayState();
  lg(`<b>မွေးဖွားတယ်</b> · ${g?"အမျိုးသမီး":"အမျိုးသား"} · ${ETH[e]} · ${REL[r]} · ${FAM[f]}အိမ်ထောင်စု · ${S.town} (${RGN[rg]}) · မွေးနှစ် ${y} · ခက်ခဲမှု ${"⭐".repeat(d+1)} · ${S.sys}တန်းစနစ်`);
  TB=0;view();
}

function lg(t,c){if(S.L.length>200)S.L.shift();S.L.push(`<div class="${c||""}">${t}</div>`)}
function ap(fx, reason){
  fx=typeof fx=="function"?fx():fx;
  if(!fx)return "";
  let o=[],bad=0,good=0;
  for(let k in fx){
    let v=fx[k];
    if(k=="f")k="fm";
    if(k=="fm"&&S.fm===null)continue;
    if(k=="m"&&v){
      if(S.a<16)S.fw=Math.max(0,(S.fw||0)+v);
      else mv(v,reason||"လုပ်ဆောင်ချက်/ဖြစ်ရပ်");
    }else{
      S[k]=(S[k]||0)+v;
      if(ST.includes(k))S[k]=cl(S[k]);
      if((k=="c"||k=="k")&&v>0)S.badHistory=(S.badHistory||0)+v;
    }
    if(v<0)bad++;
    if(v>0)good++;
    if(N[k]&&v)o.push(k=="m"?"ငွေ "+(v>0?"+":"")+K(v):N[k]+(v>0?" +":" ")+v);
  }
  syncDoctorTitle();
  if(bad>=2&&$("app"))$("app").classList.add("shake"),setTimeout(()=>$("app")&&$("app").classList.remove("shake"),360);
  else if(good>=2&&$("hd"))$("hd").classList.add("flash-gold"),setTimeout(()=>$("hd")&&$("hd").classList.remove("flash-gold"),600);
  return o.join("၊ ");
}
window.alert=m=>{let d=document.createElement("div");d.className="ts";d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2200)};
function noTurns(){
  sfx("outofturns");
  if($("dk"))$("dk").classList.add("shake"),setTimeout(()=>$("dk")&&$("dk").classList.remove("shake"),360);
  alert("ဒီနှစ် လှုပ်ရှားမှု ကုန်သွားပြီ");
  return false;
}
const BN=n=>String(n).replace(/\d/g,d=>"၀၁၂၃၄၅၆၇၈၉"[d]);
const K=v=>{let k=Math.round(v*1000),s=k<0?"-":"";k=Math.abs(k);if(k<100000)return s+BN(k.toLocaleString("en-US"))+" ကျပ်";let l=Math.floor(k/100000),t=Math.floor(k%100000/10000);return s+BN(l.toLocaleString("en-US"))+"သိန်း"+(t?" "+BN(t)+"သောင်း":"")};

function sheet(h){let d=document.createElement("div");d.id="md";d.onclick=e=>{if(e.target==d)d.remove()};d.innerHTML=`<div class="sh">${h}<button onclick="this.closest('#md').remove()">ပိတ်မယ်</button></div>`;document.body.appendChild(d)}

function formatBreakdownRows(mapObj, catLabels, isExpense){
  let entries=Object.entries(mapObj||{}).filter(([,v])=>Math.round(v)>0);
  if(!entries.length)return `<small>မှတ်တမ်းမရှိသေးပါ။</small>`;
  return entries.map(([k,v])=>`<div class="ledger-row"><span>${catLabels[k]||k}</span><strong class="${isExpense?"r":"g"}">${isExpense?"−":"+"}${K(v)}</strong></div>`).join("");
}

function bud(){
  ensureBudgetState();
  if(S.a<16)return sheet(`<div class="c">အသက် ၁၆ မပြည့်သေးတော့ ကိုယ့်ဘာသာ ငွေမကိုင်ရသေးဘူး။ မိဘထောက်ပံ့ငွေ <b>${K(S.fw||0)}</b> ရှိတယ်။</div>`);
  let curLed=S.yb.led;
  let curInc=Object.values(curLed.inc).reduce((a,b)=>a+b,0);
  let curExp=Object.values(curLed.exp).reduce((a,b)=>a+b,0);
  let debt=totalDebt();

  let curHtml=`<div class="c"><b>📅 ဒီနှစ် (${BN(S.y)} · အသက် ${BN(S.a)}) ဘတ်ဂျက်စာရင်း</b><br><small class="g">စုစုပေါင်း ဝင်ငွေ: +${K(curInc)}</small><br>${formatBreakdownRows(curLed.inc,INC_CATS,false)}<br><small class="r">စုစုပေါင်း အသုံးစရိတ်: −${K(curExp)}</small><br>${formatBreakdownRows(curLed.exp,EXP_CATS,true)}</div>`;

  let txHtml=`<div class="c"><b>🧾 ငွေလွှဲပြောင်းမှု အသေးစိတ် (ဒီနှစ်)</b><br>`+(curLed.tx.length?curLed.tx.slice(0,12).map(t=>`<div class="ledger-row"><span>${t.label} <small>(${t.amount>=0?(INC_CATS[t.cat]||"ဝင်ငွေ"):(EXP_CATS[t.cat]||"အသုံးစရိတ်")})</small></span><strong class="${t.amount>=0?"g":"r"}">${t.amount>=0?"+":"−"}${K(Math.abs(t.amount))}</strong></div>`).join(""):"<small>ယခုနှစ် ငွေလွှဲပြောင်းမှု မရှိသေးပါ။</small>")+"</div>";

  let histHtml=S.bh.slice().reverse().slice(0,8).map(r=>{
    let incT=r.incTotal!==undefined?r.incTotal:Object.values((r.led&&r.led.inc)||{}).reduce((a,b)=>a+b,0);
    let expT=r.expTotal!==undefined?r.expTotal:Object.values((r.led&&r.led.exp)||{}).reduce((a,b)=>a+b,0);
    return `<div class="c"><b>${BN(r.y)} (အသက် ${BN(r.a)})</b><br><span class="g">ဝင်ငွေ +${K(incT)}</span> · <span class="r">အသုံးစရိတ် −${K(expT)}</span> · <b>အသားတင် ${r.net<0?"−":"+"}${K(Math.abs(r.net))}</b></div>`;
  }).join("");

  sheet(`<b>💰 ငွေစာရင်းနှင့် ဘတ်ဂျက်</b>
    <div class="c">လက်ကျန်ငွေ: <b>${K(S.m)}</b> · လက်ရှိချေးငွေ: <b class="${debt>0?"r":""}">${K(debt)}</b><br>စုစုပေါင်း အသားတင်ပိုင်ဆိုင်မှု: <b>${K(NW(S))}</b></div>
    ${S.a>=18?`<button class="pri" onclick="this.closest('#md').remove();openLoanSheet()">💳 ချေးငွေယူမယ် / ပြန်ဆပ်မယ် (${S.loans.length} ခု)</button>`:""}
    ${curHtml}${txHtml}${histHtml}`);
}

let DP=null;addEventListener("beforeinstallprompt",e=>{e.preventDefault();DP=e});
function inst(){if(DP){DP.prompt();DP=null}else sheet(`<b>📲 ဖုန်းထဲ ထည့်သွင်းနည်း</b><div class="c">iPhone/iPad - Safari ရဲ့ Share ခလုတ် → "Add to Home Screen"<br>Android - Chrome ရဲ့ ⋮ menu → "Install app" (သို့မဟုတ် "Add to Home screen")<br>ကွန်ပျူတာ - လိပ်စာဘားက Install အိုင်ကွန်ကို နှိပ်ပါ</div>`)}
if("serviceWorker" in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));

function cart(z, stObj){
  let st=stObj||S;
  let a=st.a,k=Math.min(1,.5+a/24),old=a>60,m=!st.g,sk=["#f2c9a0","#e0a874","#c98a56"][st.sk||0],hc=old?"#e8e8e8":"#222",ad=a>=18,sd=st.s>60?"M42 58q8 9 16 0":st.s<30?"M43 62q7-6 14 0":"M44 60h12",ck=m?"#f6a8a0":"#f3e9a0";
  let topCol=st.prisonYears>0?"#d97706":(st.job&&st.job.cid===0?"#f8fafc":(m?"#fff":"#e0457b"));
  let body=`<rect x="44" y="64" width="12" height="12" fill="${sk}"/><path d="M22 100q0-26 28-26t28 26z" fill="${topCol}"/><rect x="26" y="88" width="48" height="12" fill="${m?"#2f6f4f":"#8e44ad"}"/>`+[0,1,2,3,4].map(i=>`<rect x="${30+i*9}" y="88" width="2" height="12" fill="${m?"#1e4d8c":"#f1c40f"}"/>`).join("");
  let glasses=(st.w>=72||a>=52)?`<circle cx="42" cy="44" r="6.2" fill="none" stroke="#3b230c" stroke-width="1.3"/><circle cx="58" cy="44" r="6.2" fill="none" stroke="#3b230c" stroke-width="1.3"/><line x1="48.2" y1="44" x2="51.8" y2="44" stroke="#3b230c" stroke-width="1.3"/>`:"";
  let face=`<circle cx="50" cy="46" r="22" fill="${sk}"/><circle cx="29" cy="48" r="4" fill="${sk}"/><circle cx="71" cy="48" r="4" fill="${sk}"/><circle cx="42" cy="44" r="3.2" fill="#222"/><circle cx="58" cy="44" r="3.2" fill="#222"/><circle cx="43" cy="43" r="1" fill="#fff"/><circle cx="59" cy="43" r="1" fill="#fff"/>${glasses}<path d="${sd}" stroke="#a33" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="36" cy="54" r="4.5" fill="${ck}" opacity=".85"/><circle cx="64" cy="54" r="4.5" fill="${ck}" opacity=".85"/>`+(old?'<path d="M38 35q12-5 24 0" stroke="#bbb" stroke-width="2" fill="none"/>':"");
  let hair=m?(ad?`<ellipse cx="50" cy="28" rx="23" ry="11" fill="#f4a6c0"/><circle cx="73" cy="22" r="7" fill="#f4a6c0"/>`:`<path d="M27 40q0-22 23-22t23 22q-8-12-23-12t-23 12z" fill="${hc}"/>`):`<path d="M26 44q-2-26 24-26t24 26q-6-14-24-14t-24 14z" fill="${hc}"/><circle cx="50" cy="14" r="9" fill="${hc}"/><circle cx="58" cy="12" r="4" fill="#ff3b7a"/>`;
  let gradCap=(st.deg&&a>=21&&a<=26)?`<polygon points="50,10 24,20 50,28 76,20" fill="#1e1b18"/><rect x="44" y="22" width="12" height="5" fill="#1e1b18"/><line x1="72" y1="21" x2="72" y2="32" stroke="#eab43c" stroke-width="1.8"/>`:"";
  return `<svg width="${z}" height="${z}" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="48" fill="#ffe3a8" stroke="#c8961e" stroke-width="3" stroke-dasharray="1 5" stroke-linecap="round"/><g transform="translate(50 100) scale(${k}) translate(-50 -100)">${body}${face}${hair}${gradCap}</g></svg>`;
}

const MILESTONES=[
  ["phd_doc","🎖️ ဒေါက်တာဘွဲ့/ဆရာဝန်",()=>hasDoctorTitle(S)],
  ["abroad","🌏 နိုင်ငံခြားအတွေ့အကြုံ",()=>Boolean(S.ab||S.rt)],
  ["schol","🎓 နိုင်ငံတကာ Scholarship",()=>Boolean(S.schol)],
  ["tycoon","💎 သိန်း ၅၀၀+ ကြွယ်ဝမှု",()=>NW(S)>=50000],
  ["polyglot","🗣️ ဘာသာစကား ၂ မျိုး+",()=>Object.values(S.lg||{}).filter(x=>x.lv>=1).length>=2],
  ["legacy3","🪷 မျိုးဆက် ၃ ဆက်+",()=>(S.gen||1)>=3],
  ["clean","⚖️ သမာဓိရှင် (အသက် ၆၀+)",()=>S.a>=60&&!S.c&&!S.k&&!(S.crimes&&S.crimes.length)]
];

function checkMilestones(){
  if(!S)return;
  S.ach=S.ach||[];
  LIN.ach=LIN.ach||[];
  MILESTONES.forEach(([id,label,cond])=>{
    if(!S.ach.includes(id)&&cond()){
      S.ach.push(id);
      if(!LIN.ach.includes(id))LIN.ach.push(id);
      sfx("levelup");
      lg(`🏅 <b>အောင်မြင်မှုမှတ်တိုင်သစ်:</b> ${label}`,"y");
    }
  });
}

function pf(){
  let d=document.createElement("div");d.id="md";d.onclick=e=>{if(e.target==d)d.remove()};
  let ed=S.deg?MJ[S.deg-1].n+" ဘွဲ့ရ":S.uni?MJ[S.mj-1].n+" ကျောင်းသား":S.dr?"ကျောင်းထွက်":S.mu?"အခြေခံပညာအောင်":"ကျောင်းသား/ကလေး";
  let unlocked=MILESTONES.filter(m=>(LIN.ach||[]).includes(m[0])||(S.ach||[]).includes(m[0]));
  let badgeHtml=unlocked.length?`<div class="c"><b>🏅 မျိုးဆက်အောင်မြင်မှုများ</b><div class="badge-grid">${unlocked.map(m=>`<span class="badge-pill">${m[1]}</span>`).join("")}</div></div>`:"";
  let prisonTxt=S.prisonYears>0?`<br>⛓️ ထောင်ဒဏ် ကျန်ရှိနှစ်: <b>${BN(S.prisonYears)} နှစ်</b>`:"";
  d.innerHTML=`<div class="sh"><div style="text-align:center">${cart(146)}<br><b style="font-size:19.5px">${dispName(S.nm)}</b><br><small>မျိုးဆက် ${BN(S.gen)} · အသက် ${BN(S.a)} · ${BN(S.y)}</small></div><div class="c">${S.g?"အမျိုးသမီး":"အမျိုးသား"} · ${ETH[S.e]} · ${REL[S.r]}<br>${FAM[S.f]}အိမ်ထောင်စု · ${S.ab?S.ab.d+" (နိုင်ငံခြား)":(S.town||"")+" ("+RGN[S.rg]+")"}<br>ခက်ခဲမှု ${"⭐".repeat(S.d+1)}${prisonTxt}</div><div class="c">📚 ${ed}<br>💼 ${S.prisonYears>0?"ထောင်တွင်းအကျဉ်းသား":(S.job?S.job.n:"အလုပ်မရှိ")}${S.role?" · "+S.role:""}<br>🗣️ အင်္ဂလိပ် ${S.lg?S.lg.EN.lv:0}<br>💰 ${S.a<16?"မိဘဆီက တောင်းသုံးရတယ်":K(S.m)}<br>💳 ကြွေးမြီ ${K(totalDebt())}<br>🏠 ${S.house?"အိမ်ပိုင်ရှိ":"အိမ်မရှိ"} · 🚗 ${S.car?"ကားရှိ":"ကားမရှိ"} · 🥇 ${K(S.gold||0)}<br>💍 ${S.mar?"အိမ်ထောင်ရှိ":"လူပျို/အပျို"} · 👶 သားသမီး ${BN(S.kids.length)}</div>${badgeHtml}<div class="c"><small>${RG(S.y)}</small></div><button onclick="this.closest('#md').remove()">ပိတ်မယ်</button></div>`;
  document.body.appendChild(d);
}

const RULES=`<div class="c n"><b>📜 ကစားနည်းစည်းမျဉ်း</b><br><small>မီတာ ၄ ခု (ကျန်းမာရေး၊ ရုပ်ရည်၊ စိတ်ခွန်အား၊ ဉာဏ်ပညာ) ကို ၅၀% အောက် မကျအောင် ထိန်းပါ။<br>• အသက် ၆၀ ကျော်လျှင် အလုပ်အများစု ပင်စင်ယူရပြီး ကိုယ်ပိုင်လုပ်ငန်းနှင့် အနုပညာလုပ်ငန်းများသာ လုပ်နိုင်ပါမည်။<br>• ဥပဒေချိုးဖောက်မှု/လာဘ်စားမှုများ ပြုလုပ်ပါက ဖမ်းဆီးခံရပြီး တရားရုံးရှုံးနိမ့်ပါက ထောင်ကျနိုင်ပါသည်။<br>• သားသမီးနဲ့ ချစ်ခင်မှု ၈၀% ကျော်မှ နောက်မျိုးဆက်အဖြစ် ဆက်ကစားလို့ ရမယ်။ မဟုတ်ရင် ၁၉၂၀ ကနေ အစကနေ ပြန်စရမယ်။</small></div>`;
const logo=z=>`<div style="display:inline-flex;align-items:center;justify-content:center;width:${z}px;height:${z}px;border-radius:26%;background:linear-gradient(135deg,#a62c1a 0%,#3b200b 55%,#d49422 100%);border:2px solid var(--gd);font-size:${Math.round(z*.48)}px">🪷</div>`;
function ibar(){try{if(!matchMedia("(display-mode: standalone)").matches&&!navigator.standalone)$("ib").hidden=false}catch(e){}}

function bars(){
  let C={w:"#ff9f0a",h:"#34c759",l:"#af52de",s:"#0a84ff",fm:"#ff375f"},ks=ST.filter(k=>k!="fm"||S.fm!==null),key=ks.join(),st=$("st");
  let statusBadge=S.prisonYears>0?` · ⛓️ ထောင် ${BN(S.prisonYears)}နှစ်`:(S.ab?` · ${S.ab.d}`:"");
  $("hd").innerHTML=`<div class="av" onclick="pf()">${cart(52)}</div><div class="nm"><b>${dispName(S.nm)}</b><small>မျိုးဆက် ${BN(S.gen)} · အသက် ${BN(S.a)} · ${BN(S.y)}${statusBadge}</small><small>${RG(S.y)}</small></div><span class="m" onclick="bud()">${S.a<16?"👪 မိဘပံ့ပိုး":"💰 "+K(S.m)} ›</span>`;
  if(st.dataset.k!=key||st.innerHTML==""){st.dataset.k=key;st.innerHTML=ks.map(k=>`<div class="b" data-k="${k}"><span>${N[k]}</span><i><u style="background:${C[k]};width:0"></u></i><em></em></div>`).join("");void st.offsetWidth}
  ks.forEach(k=>{let r=st.querySelector(`[data-k="${k}"]`),v=Math.round(S[k]);r.querySelector("u").style.width=v+"%";r.querySelector("em").textContent=BN(v)+"%";r.classList.toggle("lo",v<50)});
}

function view(an){
  if(S){ensureGameplayState();ensureBudgetState();ensureLawState();}
  bars();
  const tabs=[["ဘဝ","📜"],["ပညာ/အလုပ်","💼"],["လုပ်ဆောင်ချက်","⚡"],["လူမှုရေး","👥"],["ကျွမ်းကျင်မှု","🎯"],["လုပ်ငန်း","🏪"],["ဆက်တင်","⚙️"]];
  $("tb").style.setProperty("--i",TB);
  $("tb").style.setProperty("--tab-w",(100/tabs.length)+"%");
  $("tb").innerHTML=tabs.map((x,i)=>`<b class="${TB==i?"on":""}" onclick="TB=${i};AM=-1;LS=-1;TV='';ED='';view(1)"><span>${x[1]}</span>${x[0]}</b>`).join("");
  let ct=$("ct");
  if(TB===2&&S&&S.prisonYears>0){
    ct.innerHTML=prisonUI();
  }else{
    ct.innerHTML=[feed,t3,acts,fam,stage3SkillsUI,stage3BusinessUI,sett][TB]();
  }
  if(an){ct.scrollTop=0;ct.classList.remove("in");void ct.offsetWidth;ct.classList.add("in")}
  $("dk").style.display=TB==0?"flex":"none";dock();
  if(TB==0)ct.scrollTop=ct.scrollHeight;
  sv();
}

function dock(){
  let hint=S.ev?"ဖြစ်လာတဲ့ကိစ္စကို အရင်ဆုံးဖြတ်ပါ"
    :S.end?"ဘဝ ပြီးဆုံးသွားပြီ"
    :S.prisonYears>0?`ထောင်ဒဏ် ${BN(S.prisonYears)} နှစ် ကျန်သေးသည် · + အသက် နှိပ်ပါ`
    :"အသက် +၁ နှိပ်ပြီး နောက်တစ်နှစ်သွားမယ်";
  $("dk").innerHTML=`<div class="bs"><b>ဒီနှစ် လှုပ်ရှားမှု ${BN(S.T)}/၅</b><br><small>${hint}</small></div><button class="ag" ${S.ev||S.end?"disabled":""} onclick="next()">+<small>အသက်</small></button>`;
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
    S=d.S;ensureGameplayState();ensureBudgetState();ensureLawState();LIN=d.LIN||LIN;
    if(d.BGM_STYLE!==undefined)BGM_STYLE=d.BGM_STYLE;
    if(d.MO!==undefined)MO=d.MO;
    if(d.MV!==undefined)MV=d.MV;
    if(d.SO!==undefined)SO=d.SO;
    S.lf=S.lf||{h:1,d:1,c:1};
    S.lfMult=S.lfMult||{h:1,d:1,c:1};
    S.usedNews=S.usedNews||[];
    S.ach=S.ach||[];
    syncDoctorTitle();
    S.eo=null;TB=0;AM=-1;LS=-1;if(MO)mus(1);view();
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
  if(S.mar&&S.pt)lifeSummary.push(`အိမ်ထောင်ဖက် ${S.pt.n} နှင့် ဘဝကို မျှဝေဖြတ်သန်းခဲ့ပြီး သားသမီး ${BN(S.kids.length)} ဦး ထွန်းကားခဲ့သည်။`);
  else lifeSummary.push(`သားသမီး ${BN(S.kids.length)} ဦး ရှိခဲ့ပြီး မိသားစုနှင့် ပတ်ဝန်းကျင်အပေါ် စေတနာထားခဲ့သည်။`);
  if(S.c>0||S.k>0||(S.crimes&&S.crimes.length))lifeSummary.push(`ဘဝလမ်းခရီးတွင် အမှားအယွင်းနှင့် ဥပဒေ/သိက္ခာဆိုင်ရာ စိန်ခေါ်မှုအချို့လည်း ကြုံတွေ့ခဲ့ရသည်။`);
  else lifeSummary.push(`သမာဓိနှင့် ကြိုးစားအားထုတ်မှုတို့ဖြင့် ဘဝကို ရပ်တည်ခဲ့သူတစ်ဦး ဖြစ်သည်။`);
  return {
    name:dispName(S.nm),
    age:BN(S.a),
    years:`${BN(S.y0)} – ${BN(S.y)}`,
    gen:BN(S.gen),
    endedByCitizenship,
    deathCause:S.deathCause||"",
    bio:lifeSummary.join(" ")
  };
}

function obituaryCard(){
  let o=buildObituaryData();
  return `<div class="funeral-card n">
    <div class="funeral-badge">${o.endedByCitizenship?"🌏 ဘဝအခန်းကဏ္ဍသစ်":"🕊️ အသုဘဖိတ်စာ · ဘဝမှတ်တမ်း"}</div>
    <div style="margin:6px auto">${cart(92)}</div>
    <div class="funeral-title">${o.name}</div>
    <div class="funeral-sub">အသက် (${o.age}) နှစ် · ${o.years} · မျိုးဆက် (${o.gen})</div>
    <div class="funeral-bio">${o.bio}</div>
    <div class="funeral-quote">“ကောင်းမွန်သော အမှတ်တရများနှင့် မျိုးဆက်သစ်များ၏ ခြေလှမ်းများထဲတွင် ဆက်လက်ရှင်သန်နေပါစေ။”</div>
  </div>`;
}

function feed(){
  let L=S.L.slice(-60),b=S.L.length-L.length,h=L.map((x,i)=>b+i>=(S.rn||0)?x.replace('<div class="','<div class="n '):x).join("");S.rn=S.L.length;
  if(S.prisonYears>0&&!S.end){
    h+=`<div class="c prison-banner n"><b>⛓️ ထောင်ဒဏ် ကျခံနေရဆဲ (${BN(S.prisonYears)} နှစ်ကျန်)</b><br><small>လုပ်ဆောင်ချက် တဘ်ထဲတွင် စာဖတ်၊ တရားထိုင်၊ လေ့ကျင့်ခန်းလုပ် သို့မဟုတ် ထောင်တွင်းအလုပ် လုပ်နိုင်သည်။</small></div>`;
  }
  if(S.end){
    h+=obituaryCard();
    let ok=S.kids.map((k,i)=>[k,i]).filter(x=>x[0].rel>80);
    h+=ok.length
      ?ok.map(x=>`<button class="pri" onclick="hr(${x[1]})">▶ ဆက်ခံသူ - ${x[0].n} အဖြစ် ဆက်ကစားမယ် (အသက် ${BN(S.y-x[0].by)} · ❤️${Math.round(x[0].rel)}%)</button>`).join("")
      :'<button class="pri" onclick="restartFromBirth()">↺ ဆက်ခံသူမရှိပါ · မွေးဖွားချိန် (၁၉၂၀) မှ ပြန်စမယ်</button>';
  }else if(S.ev){
    h+=`<div class="c n"><b>${S.ev.t}</b></div>`+S.ev.o.map((x,i)=>`<button onclick="pk(${i})">${x[0]}</button>`).join("");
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

const CITY_MINIGAMES=[
  {id:"market",minAge:10,icon:"🧺",art:"🏪",customer:"🧑‍🌾",skill:"trade",name:"ဈေးထဲ အလျင်အမြန်ရွေး",desc:"ဈေးတန်ပစ္စည်းတွေကို ဖောက်သည်နဲ့ ကိုက်အောင် ရွေးပေးပါ။",rounds:[
    {q:"မိုးရွာတော့မယ်။ ဘာကို အရင်ကမ်းလှမ်းမလဲ?",icons:["☂️","🕶️","💐"],o:[["ရေစိုခံ ထီး",2],["နေရောင်ကာမျက်မှန်",0],["ပွဲတော်ပန်းစည်း",1]]},
    {q:"လက်ကျန်ငွေနည်းတဲ့ ကျောင်းသားက စာအုပ်လိုတယ်။",icons:["📚","📕","🎮"],o:[["အခြေအနေကောင်းတဲ့ တစ်ပတ်ရစ်စာအုပ်",2],["ဈေးအကြီးဆုံးအသစ်",0],["ဖတ်စရာမလိုဘူးလို့ ပြောမယ်",0]]},
    {q:"ဈေးသည်က အမြတ်နည်းပေမယ့် ဒေသထွက်သီးနှံ ကမ်းလှမ်းတယ်။",icons:["🍊","🥭","🍍"],o:[["လတ်ဆတ်မှုနဲ့ အရသာကို ပြောပြမယ်",2],["မကြည့်ဘဲ ဈေးလျှော့ခိုင်းမယ်",0],["အနည်းငယ်စမ်းမြည်းပြီး ဆုံးဖြတ်မယ်",1]]}
  ]},
  {id:"tea",minAge:12,icon:"☕",art:"🫖",customer:"👵",skill:"care",name:"လက်ဖက်ရည်ဆိုင် အော်ဒါပွဲ",desc:"ဆိုင်လူစည်ချိန်မှာ မှန်ကန်ပြီး ယဉ်ကျေးတဲ့ ဝန်ဆောင်မှုပေးပါ။",rounds:[
    {q:"အဘွားတစ်ယောက်က လက်ဖက်ရည် မချိုဘဲ မှာတယ်။",icons:["🍵","🧋","☕"],o:[["မချိုဘဲ သေချာမှာပေးမယ်",2],["ပုံမှန်အတိုင်းပဲ ပေးမယ်",0],["အချိုနည်းနည်းနဲ့ အတည်ပြုမေးမယ်",1]]},
    {q:"စားပွဲတစ်ခုမှာ ကလေးက ရေခွက်လဲကျသွားတယ်။",icons:["🧹","🙈","🫗"],o:[["အရင်ဆုံး လုံခြုံအောင် ရှင်းပြီး ရေအသစ်ပေးမယ်",2],["မမြင်ချင်ယောင်ဆောင်မယ်",0],["အခြားအော်ဒါတွေပြီးမှ ပြန်လာမယ်",1]]},
    {q:"မိတ်ဆွေနှစ်ယောက် အော်ဒါတစ်ခု နောက်ကျလို့ စောင့်နေကြတယ်။",icons:["🗣️","⏳","🍵"],o:[["နောက်ကျတာကို ပြောပြပြီး ချက်ချင်း
