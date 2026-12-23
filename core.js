/* 拜拜萬年曆核心：農曆換算、節日規則、倒數與通知內容。
   頁面和每天的通知排程共用這一份，所以兩邊算出來一定一樣。日期一律用「第幾天」整數。 */
(function(root){
const LUNAR='1400ad50u816d21d007521200ea50s5164a1a0064b0y00a9b0o41556170056a0w00b590l2175214007520t61b251c00b251000a4b0p514ab18002ad0x0056b0m20b691500da90v71d921e00e921200d250r51a4d1a00a560z002b60n415b517006d40w00ea90m21e921400e920t60d261b0052b1000a570p512b61800b5a0y006d40n30ec915007490u716931d00a93120052b0q60a5b1900aad0z0056a0o41b551700ba40w00b490l21a931400a950s7152d1b005361000aad0q515aa18005b20x00da50n31d4a1600d4a0u80a951c00a9712005560r60ab51900ad50z006d20o40ea51700ea50w0064a0k30c971300a9b0t7155a1b0056a1000b690q517521900b520x00b250m4164b1500a4b0u814ab1c002ad110056d0r60b691a00da90z00d920o41d251700d250wa1a4d1e00a5613002b60s605b51b006d51000ea90q51e921900e920y00d260m30a561400a570u814d61d0035a11006d50r516c91a007490z006930n4152b160052b0v00a5b0l2155a130056a0s71b551c00ba41100b490p51a931800a950x0052d0m40aad1400ab50u915aa1d005d21200da50r61d4a1a00d4a0z00c950o4152e16005560v00ab50l215b214006d20s60ea51b00725100064b0p50c971700cab0x0055a0m30ad61500b690ub17521d00b521200b250r61a4b1900a4b0y004ab0n5055b16005ad0v00b6a0l21b521400d920t71d251b00d251000a550p514ad18004b60w005b50m30daa1500ec90v81e921d00e921200d260r60a561900a570y004d60n406d516007550w007490k30e9313006930s7152b1b0052b0z00a5b0p5155a180056a0x00b650m4174a1500b4a0u81a951d00a95110052d0q60aad1900ab50z005aa0n40ba51600da50w00d4a0l31c951300c960s7194e1b005561000ab50p515b218006d20x00ea50n40e4a140068b0t80c971c004ab110055b0q60ad61900b6a0z007520o417251600b450v00a8b0k2149b13004ab'; // 1899-2100，每年 7 碼：正月初一位移、閏月、大小月
const JQ='6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m7m8o8o8o9o8n8n6l5k7m6l7m7m8o9o9o9o8n8n7l5k6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m6m8o8o8o9o8n8n6l5k7m6l7m7m8o9o9o9o8n8n7l5k6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m6m8o8o8o9o8n8n6l5k7m6l7m7m8o9o9o9o8n8n7l5k6l5k6l6m7n8n8n9o8m7m6k4j6l5l6m6m8n8o8n9o8n8m6l4j6l5l6m6m8o8o8o9o8n8n6l5k6m6l6m7m8o8o9o9o8n8n6l5k6l5k6l6m7n8n8n8o8m7m6k4j6l5l6l6m8n8o8n9o8n8m6l4j6l5l6m6m8o8o8o9o8n8m6l5k6m6l6m7m8o8o9o9o8n8n6l5k6l5k6l6m7n8n8n8o8m7m6k4j6l5k6l6m8n8o8n9o8n7m6l4j6l5l6m6m8o8o8o9o8n8m6l5j6l6l6m7m8o8o9o9o8n8n6l5k6l5k6l6m7n8n8n8o8m7m6k4j6l5k6l6m8n8o8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m7m8o8o9o9o8n8n6l5k6l5k6l6m7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m7m8o8o8o9o8n8n6l5k6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m6m8o8o8o9o8n8n6l5k6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m6m8o8o8o9o8n8n6l5k6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j6l6l6m6m8o8o8o9o8n8n6l5k6l5k5l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n8o8m7m6k4j6l5l6m6m8n8o8n9o8n8m6l4j6l5l6m6m8o8o8o9o8n8n6l5k5l5k5l6l7n7n8n8n7m7m5k4j6l5k6l6m7n8n8n8o8m7m6k4j6l5k6l6m8n8o8n9o8n8m6l4j6l5l6m6m8o8o8o9o8n8n6l5k5l5k5l6l7n7n8n8n7m7m5k4j6l5k6l6m7n8n8n8o8m7m6k4j6l5k6l6m8n8o8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5k5k5k5l6l7n7n8n8n7m7m5k4j6l5k6l6m7n8n8n8o8m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j5k5k5l6l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j5k5k5l6l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j5k5k5l5l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8o9o8n8m6l5j5k5k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j6l5l6m6m8n8o8n9o8n8m6l5j5k4k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j6l5k6l6m7n8n8n8o8n7m6k4j6l5l6l6m8n8o8n9o8n8m6l5j5k4k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j6l5k6l6m7n8n8n8o8m7m6k4j6l5k6l6m8n8o8n9o8n8m6l4j5k4k5l5l7m7n7n8n7m7m5k4j5l5k5l6l7n7n8n8n7m7m5k4j6l5k6l6m7n8n8n8o8m7m6k4j6l5k6l6m7n8o8n9o8n7m6l4j5k4k5l5l7m7n7n8n7m7l5k4j5k5k5l6l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8o8m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l6l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j6l5k6l6m7n8n8n9o8n7m6l4j5k4k5l5l7m7n7m8n7m7l5k4i5k4k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j6l5k6l6m7n8n8n8o8n7m6l4j5k4k5k5l7m7n7m8n7m7l5k4i5k4k5l5l7m7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j6l5k6l6m7n8n8n8o8m7m6k4j5k4j5k5l7m7n7m8n7m7l5k3i5k4k5l5l7m7n7n8n7m7m5k4j5l5k5l6l7n7n8n8n7m7m5k4j6l5k6l6l7n8n8n8o8m7m6k4j5k4j5k5l6m7m7m8n7m7l5k3i5k4k5l5l7m7n7n8n7m7l5k4j5k5k5l6l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8o8m7m6k4j5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j6l5k6l6l7n8n8n8n7m7m6k4j5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j5k4j5k5l6m7m7m8n7m6l5k3i5k4k5k5l7m7n7m8n7m7l5k4i5k4k5l5l7n7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j5k4j5k5l6m7m7m7n7m6l5k3i5k4j5k5l7m7n7m8n7m7l5k4i5k4k5l5l7m7n7n8n7m7m5k4j6l5k5l6l7n7n8n8n7m7m6k4j5k4j5k5k6m7m7m7n7l6l5j3i5k4j5k5l6m7m7m8n7m7l5k3i5k4k5l5l7m7n7n8n7m7m5k4j5k5k5l6l7n7n7n8n7m7m5k4j5k4j5k5k6m7m7m7n7l6l5j3i5k4j5k5l6m7m7m8n7m7l5k3i5k4k5l5l7m7n7n8n7m7m5k4j5k5k5l5l7n7n7n8n7m7m5k4j5k4j5k5k6m7m7m7n7l6l5j3i5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4j5k5k5l5l7n7n7n8n7m7m5k4j5k4j5k5k6m7m7m7m6l6l5j3i5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j5k4j5k5k6m7m7m7m6l6l5j3i5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j5k4j4k5k6m6m7m7m6l6l5j3i5k4j5k5l6m7m7m8n7m6l5k3i5k4k5k5l7m7n7m8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m5k4j5k4j4k5k6m6m7m7m6l6l5j3i5k4j5k5l6m7m7m7n7m6l5k3i5k4k5k5l7m7n7m8n7m7l5k4i5k4k5l5l7m7n7n8n7m7m5k4j5k4j4k5k6m6m7m7m6l6l5j3i5k4j5k5l6m7m7m7n7m6l5k3i5k4j5k5l6m7n7m8n7m7l5k4i5k4k5l5l7m7n7n8n7m7m5k4j5k4j4k5k6m6m7m7m6l6l5j3i5k4j5k5k6m7m7m7n7l6l5k3i5k4j5k5l6m7m7m8n7m7l5k3i5k4k5l5l7m7n7n8n7m7m5k4j4j4j4k5k6m6m6m7m6l6l4j3i5k4j5k5k6m7m7m7n7l6l5j3i5k4j5k5l6m7m7m8n7m7l5k3i5k4k5l5l7m7n7n8n7m7m5k4j4j4j4k4k6m6m6m7m6l6l4j3i5k4j5k5k6m7m7m7n7l6l5j3i5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4j4j4j4k4k6m6m6m7m6l6l4j3i5k4j5k5k6m7m7m7m6l6l5j3i5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i4j4j4k4k6m6m6m7m6l6l4j3i5k4j5k5k6m6m7m7m6l6l5j3i5k4j5k5l6m7m7m8n7m6l5k3i5k4k5l5l7m7n7n8n7m7l5k4i5k5k5l5l7n7n7n8n7m7m';    // 1900-2100，每月兩個節氣的日期（36 進位）
const JQN='小寒 大寒 立春 雨水 驚蟄 春分 清明 穀雨 立夏 小滿 芒種 夏至 小暑 大暑 立秋 處暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至'.split(' ');
const G='甲乙丙丁戊己庚辛壬癸',Z='子丑寅卯辰巳午未申酉戌亥',A='鼠牛虎兔龍蛇馬羊猴雞狗豬';
const W='日一二三四五六',N='一二三四五六七八九十';
const LM=['','正月','二月','三月','四月','五月','六月','七月','八月','九月','十月','十一月','十二月'];
const LD=d=>d===10?'初十':d===20?'二十':d===30?'三十':(d<10?'初':d<20?'十':'廿')+N[d%10-1];
const dn=(y,m,d)=>Math.round(Date.UTC(y,m-1,d)/864e5);
const ymd=n=>{const t=new Date(n*864e5);return{y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),w:t.getUTCDay()}};
const today=()=>{const t=new Date();return dn(t.getFullYear(),t.getMonth()+1,t.getDate())};
const MIN=dn(1900,1,1),MAX=dn(2100,12,31),years={},memo=new Map();
function yr(y){
  if(years[y])return years[y];
  const s=LUNAR.substr((y-1899)*7,7),leap=parseInt(s[2],16),bits=parseInt(s.slice(3),16),ms=[];
  let n=dn(y,1,1)+parseInt(s.slice(0,2),36);const start=n;
  for(let i=0;i<(leap?13:12);i++){
    const len=bits>>i&1?30:29,isLeap=leap&&i===leap,m=leap&&i>=leap?i:i+1;
    ms.push({n,len,m,leap:!!isLeap});n+=len;
  }
  return years[y]={start,ms};
}
function info(n){
  if(memo.has(n))return memo.get(n);
  const s=ymd(n);let ly=s.y;if(n<yr(ly).start)ly--;
  const ms=yr(ly).ms;let k=ms.length-1;while(ms[k].n>n)k--;
  const M=ms[k],q=JQ.substr(((s.y-1900)*12+s.m-1)*2,2),i=q?[parseInt(q[0],36),parseInt(q[1],36)].indexOf(s.d):-1;
  const g=((n+17)%60+60)%60,a=((ly-4)%60+60)%60;
  const r={n,...s,ly,lm:M.m,leap:M.leap,ld:n-M.n+1,llen:M.len,jq:i<0?'':JQN[(s.m-1)*2+i],
    gz:G[g%10]+Z[g%12],ygz:G[a%10]+Z[a%12],animal:A[a%12],slen:new Date(Date.UTC(s.y,s.m,0)).getUTCDate()};
  r.lmText=(r.leap?'閏':'')+LM[r.lm];r.ldText=LD(r.ld);r.lunar=r.lmText+r.ldText;
  if(memo.size>6000)memo.clear();memo.set(n,r);return r;
}
/* 規則：判斷某一天是否符合。遇到沒有三十（或 31 日、2/29）的月份，改算該月最後一天。 */
function hit(r,i){
  const endL=(d)=>i.ld===Math.min(d,i.llen),endS=(d)=>i.d===Math.min(d,i.slen);
  switch(r.k){
    case'once':return i.y===r.y&&i.m===r.m&&i.d===r.d;
    case'sy':return i.m===r.m&&endS(r.d);
    case'sm':return endS(r.d);
    case'ly':return !i.leap&&i.lm===r.m&&endL(r.d);
    case'lm':return endL(r.d);
    case'wk':return i.w===r.w;
    case'ev':return i.n>=r.from&&(i.n-r.from)%r.n===0;
    case'jq':return i.jq===r.q;
    case'nth':return i.m===r.m&&i.w===r.w&&Math.ceil(i.d/7)===r.n;
  }
  return false;
}
function ruleText(r){
  switch(r.k){
    case'once':return `${r.y} 年 ${r.m} 月 ${r.d} 日，只有一次`;
    case'sy':return `每年國曆 ${r.m} 月 ${r.d} 日`;
    case'sm':return `每月國曆 ${r.d} 日`;
    case'ly':return `每年農曆${LM[r.m]}${LD(r.d)}`;
    case'lm':return `每月農曆${LD(r.d)}`;
    case'wk':return `每週${W[r.w]}`;
    case'ev':return `每隔 ${r.n} 天`;
    case'jq':return `每年${r.q}`;
    case'nth':return `每年 ${r.m} 月第 ${r.n} 個星期${W[r.w]}`;
  }
  return '';
}
const CATS=[
  ['fest','年節祭祖'],['god','神明聖誕'],['moon','初一、十五'],['ya','初二、十六作牙'],
  ['mine','自己加的提醒'],['day','國曆節日'],['jq','二十四節氣']];
const ev=[];
const add=(c,k,a,name,s,tip)=>ev.push({id:c+'-'+k+(Array.isArray(a)?a.join('.'):a),cat:c,name,s:s||'',tip:tip||'',
  rule:k==='ly'||k==='sy'?{k,m:a[0],d:a[1]}:k==='lm'?{k,d:a}:k==='jq'?{k,q:a}:{k,m:a[0],n:a[1],w:a[2]}});
const F=(m,d,...x)=>add('fest','ly',[m,d],...x),D=(m,d,...x)=>add('god','ly',[m,d],...x),H=(m,d,...x)=>add('day','sy',[m,d],...x);
F(1,1,'春節（大年初一）','春節','早上拜神明和祖先：清茶、鮮花、水果、年糕、發糕、糖果。');
F(1,4,'接神日','接神','迎接灶神和眾神回家，下午拜即可：牲禮、水果、甜料。');
F(1,5,'迎財神、開工拜拜','迎財神','公司行號開工祭拜：水果、糖果、餅乾、飲料。');
F(1,15,'元宵節、天官大帝聖誕','元宵','拜三官大帝和祖先：湯圓、水果、鮮花。');
F(2,2,'頭牙、土地公生','頭牙','拜土地公：牲禮、水果、麻糬、花生糖、清茶。');
F(5,5,'端午節','端午','拜神明和祖先：粽子、水果、鮮花；門口掛艾草、菖蒲。');
F(7,1,'開鬼門','開鬼門','傍晚在門口拜好兄弟：飯菜、餅乾、飲料、水果。');
F(7,7,'七夕、七娘媽生','七夕','拜七娘媽和床母：油飯、麻油雞、鮮花、胭脂水粉。');
F(7,15,'中元節、地官大帝聖誕','中元','拜地官、祖先和好兄弟：三牲、飯菜、泡麵、罐頭、飲料、水果。');
F(7,30,'關鬼門、地藏王菩薩聖誕','關鬼門','拜好兄弟和地藏王菩薩；拜菩薩用素果、鮮花。');
F(8,15,'中秋節、太陰星君聖誕','中秋','拜月娘、土地公和祖先：月餅、柚子、水果。');
F(9,9,'重陽節、三太子聖誕','重陽','拜祖先和中壇元帥：麻糬、重陽糕、水果、糖果。');
F(10,15,'下元節、水官大帝聖誕','下元','拜三官大帝：水果、鮮花、清茶。');
F(12,8,'臘八節、佛祖成道日','臘八','拜佛祖用臘八粥、素果、鮮花。');
F(12,16,'尾牙','尾牙','拜土地公和地基主：牲禮、水果、刈包、潤餅。');
F(12,24,'送神日','送神','送灶神上天，一早拜：湯圓、麥芽糖等甜食、水果。');
F(12,30,'除夕','除夕','下午拜祖先和地基主：年菜、發糕、年糕、春飯、水果。');
add('fest','jq','清明','清明節','清明','掃墓祭祖：潤餅、水果、鮮花、牲禮、紙錢。');
add('fest','jq','冬至','冬至','冬至','拜祖先和神明：湯圓、水果、牲禮。');
D(1,1,'彌勒佛聖誕','彌勒佛');D(1,6,'清水祖師聖誕','祖師公');
D(1,9,'玉皇上帝聖誕（天公生）','天公生','初八晚上 11 點到初九清晨拜：清茶、五果、六齋、紅龜粿；要準備在前一晚。');
D(1,13,'關聖帝君飛昇','關公');D(1,15,'臨水夫人聖誕','臨水夫人');
D(2,3,'文昌帝君聖誕','文昌','求考運：蔥、芹菜、蒜、包子、粽子、准考證影本。');
D(2,15,'太上老君、九天玄女聖誕','老君');D(2,16,'開漳聖王聖誕','聖王公');
D(2,19,'觀世音菩薩聖誕','觀音生','素果、鮮花、清茶，不拜葷食。');D(2,21,'普賢菩薩聖誕','普賢');D(2,25,'三山國王聖誕','三山國王');
D(3,3,'玄天上帝聖誕','上帝公');D(3,15,'保生大帝、財神趙公明聖誕','保生大帝');D(3,19,'太陽星君聖誕','太陽星君');
D(3,20,'註生娘娘聖誕','註生娘娘','求子、保佑孩子：鮮花、水果、麻油雞、胭脂。');
D(3,23,'天上聖母聖誕（媽祖生）','媽祖生','鮮花、水果、壽桃、麵線、紅龜粿。');
D(4,4,'文殊菩薩聖誕','文殊');D(4,8,'釋迦牟尼佛聖誕（浴佛節）','浴佛節','素果、鮮花、清茶。');
D(4,14,'孚佑帝君（呂洞賓）聖誕','呂洞賓');D(4,18,'華佗仙師聖誕','華佗');D(4,25,'武安尊王聖誕','武安尊王');D(4,26,'神農大帝、李府千歲聖誕','神農');D(4,27,'范府千歲聖誕','范王爺');
D(5,13,'霞海城隍聖誕','城隍');D(6,6,'虎爺聖誕','虎爺','生雞蛋、生豬肉、花生糖。');D(6,18,'池府千歲聖誕','池王爺');
D(6,19,'觀世音菩薩得道日','觀音','素果、鮮花、清茶，不拜葷食。');D(6,24,'關聖帝君聖誕','關公生','牲禮、水果、鮮花、清酒。');
D(7,13,'大勢至菩薩聖誕','大勢至');D(7,18,'瑤池金母聖誕','王母娘娘');
D(8,3,'司命灶君聖誕','灶君');D(8,15,'朱府千歲、月老聖誕','月老');D(8,22,'廣澤尊王聖誕','聖王公');
D(9,9,'天上聖母飛昇日','媽祖');D(9,15,'吳府千歲聖誕','吳王爺');D(9,19,'觀世音菩薩出家日','觀音','素果、鮮花、清茶，不拜葷食。');D(9,30,'藥師佛聖誕','藥師佛');
D(10,5,'達摩祖師聖誕','達摩');D(10,22,'青山王（靈安尊王）聖誕','青山王');
D(11,11,'太乙救苦天尊聖誕','太乙');D(11,17,'阿彌陀佛聖誕','阿彌陀佛','素果、鮮花、清茶，不拜葷食。');
add('moon','lm',1,'初一拜拜','初一','家中神明、祖先：鮮花、水果、清茶。');
add('moon','lm',15,'十五拜拜','十五','家中神明、祖先：鮮花、水果、清茶。');
add('ya','lm',2,'初二作牙','作牙','做生意拜土地公、門口拜地基主：水果、餅乾、飲料。');
add('ya','lm',16,'十六作牙','作牙','做生意拜土地公、門口拜地基主：水果、餅乾、飲料。');
H(1,1,'元旦','元旦');H(2,14,'西洋情人節','情人節');H(2,28,'和平紀念日','228');H(4,4,'兒童節','兒童節');H(5,1,'勞動節','勞動節');
add('day','nth',[5,2,0],'母親節','母親節');H(8,8,'父親節','父親節');H(9,28,'教師節','教師節');H(10,10,'國慶日','國慶');H(10,25,'臺灣光復節','光復節');H(12,25,'行憲紀念日、聖誕節','聖誕節');
JQN.forEach(q=>q==='清明'||q==='冬至'||add('jq','jq',q,q,q));

const DEF={leads:[3,1,0],cats:{},off:[]};
const conf=s=>({leads:Array.isArray(s&&s.leads)?s.leads:DEF.leads,cats:(s&&s.cats)||{},off:(s&&s.off)||[]});
const order=c=>CATS.findIndex(x=>x[0]===c);
/* 某一天的所有項目；all=true 時連關掉的類別也列出 */
function on(n,set,mine,all){
  if(n<MIN||n>MAX)return[];
  const c=conf(set),i=info(n);
  return ev.concat((mine||[]).map(e=>({...e,cat:'mine'})))
    .filter(e=>hit(e.rule,i)&&(all||(c.cats[e.cat]!==false&&!c.off.includes(e.id))))
    .sort((a,b)=>order(a.cat)-order(b.cat));
}
const left=k=>k===0?'今天':k===1?'剩 1 天（明天）':`剩 ${k} 天`;
/* 今天該通知的項目 */
function due(n,set,mine){
  const c=conf(set),ks=new Set(c.leads);(mine||[]).forEach(e=>(e.leads||[]).forEach(k=>ks.add(k)));
  const out=[];
  [...ks].sort((a,b)=>a-b).forEach(k=>{
    const items=on(n+k,set,mine).filter(e=>(e.leads&&e.leads.length?e.leads:c.leads).includes(k));
    if(items.length)out.push({k,n:n+k,items});
  });
  return out;
}
function message(n,set,mine){
  return due(n,set,mine).map(g=>{const i=info(g.n);
    return `${left(g.k)}｜${g.items.map(e=>e.name).join('、')}（${i.m}/${i.d} 週${W[i.w]}，農曆${i.lunar}）${g.k===1&&g.items.some(e=>e.s==='天公生')?'今晚 11 點就可以開始拜天公':''}`});
}
root.BaiBai={info,ymd,dn,today,on,hit,due,message,left,ruleText,conf,CATS,JQN,LM,LD,W,MIN,MAX,events:ev};
})(typeof module!=='undefined'?module.exports:self);
