{
const G={ai:['AI 資本密集','#C2185B'],tr:['傳產勞力密集','#1E6FA8'],eu:['歐盟工業','#2E8B57'],sa:['南美農牧','#C9711F'],lg:['物流基建','#6A4C93']};
const TEAM=['#F2C14E','#5FD3C4','#FF8A73','#B6A6FF'];
const P=(n,g,p,m,q,o,a,e)=>({k:'p',n,g,p,r:Math.round(p/5),m,q,o,a,e});
const T=[
{k:'go',n:'出口起點'},
P('晶圓代工','ai',220,'Rybczynski 定理','在商品價格不變下，若台灣的資本大增，資本密集的晶片產量會怎樣？',['增加','不變','減少'],0,'資本增加 → 密集使用資本的財貨產量增加，勞力密集財貨產量反而減少，生產可能線偏向資本密集財外移。'),
{k:'card',n:'時事快訊'},
P('AI 伺服器','ai',240,'李嘉圖比較利益','台灣不必每樣東西都做得比別國好，也能靠出口 AI 伺服器獲利，關鍵是什麼？',['絕對利益','比較利益','規模經濟'],1,'比較利益看的是相對機會成本。只要台灣做 AI 伺服器的機會成本相對低，專業化再交換，消費點就能跑到生產可能線之外。'),
P('散熱模組','ai',180,'特定要素模型','AI 價格上漲後，可在部門間移動的勞工，實質工資會怎樣？',['一定上升','一定下降','說不準'],2,'名目工資上升，但漲幅小於 AI 價格：w/Px 下降、w/Py 上升，變好或變壞取決於他的消費籃。'),
{k:'tax',n:'進口關稅',a:100},
{k:'jail',n:'海關扣留'},
P('傳產機台','tr',120,'特定要素模型','AI 價格上漲，傳產部門的特定資本（舊機台、廠房）實質報酬會怎樣？',['上升','下降','不變'],1,'勞工被吸往 AI 部門，傳產特定要素能配合的勞動變少，邊際產值下降，是這波 AI 熱潮的輸家。'),
{k:'card',n:'政策卡'},
P('紡織成衣','tr',120,'Rybczynski 定理','資本大量增加時，勞力密集的紡織成衣產量會怎樣？',['增加','減少','不變'],1,'資本密集部門擴張需要從勞力密集部門挖勞工，所以在價格不變下，勞力密集財產量絕對減少。'),
P('觀光餐旅','tr',140,'K 型經濟時事','2025 年上市櫃半導體業平均年薪，約是觀光餐旅業的幾倍？',['1.5 倍','2.5 倍','4.75 倍'],2,'約 258 萬元對 54.3 萬元，相差 4.75 倍。特定要素模型解釋了為何整體變好，分配卻不平均。'),
P('貨櫃航運','lg',200,'出口時事','財政部公布，台灣 2026 年 11 月出口約多少？',['640.5 億美元','927.3 億美元','1,200 億美元'],1,'11 月出口 927.3 億美元，年增 44.8%，是歷年單月第二高（最高為 10 月的 967.6 億美元）。'),
{k:'ftz',n:'自由貿易區'},
P('歐盟汽車','eu',200,'H-O 模型','歐盟出口汽車、機械到南美，依 H-O 模型，是因為歐盟相對豐富的要素是？',['土地','資本','非技術勞動'],1,'一國出口密集使用其相對豐富要素的財貨。歐盟資本、技術相對豐富，所以出口資本密集的工業品。'),
P('歐盟機械','eu',200,'H-O 模型','H-O 模型預測一國會出口哪一種財貨？',['密集使用其相對豐富要素的財貨','國內價格最高的財貨','政府補貼最多的財貨'],0,'要素相對豐富 → 要素價格相對便宜 → 密集使用它的財貨成本相對低，形成比較利益。'),
{k:'card',n:'時事快訊'},
P('歐盟藥品','eu',220,'貿易利得','「就算不改變生產，光是用國際價格交換就變好」，這部分叫做？',['交換利得','專業化利得','規模利得'],0,'貿易利得 = 交換利得（C0 → C0′）＋ 專業化利得（C0′ → C1）。'),
{k:'tax',n:'反傾銷稅',a:80},
{k:'go2j',n:'301 調查'},
P('南美牛肉','sa',160,'H-O 模型','南方共同市場出口牛肉、黃豆，依 H-O 模型，是因為它相對豐富的要素是？',['資本','土地','技術'],1,'土地相對豐富 → 出口土地密集的農牧產品。協定中設配額的敏感項目，幾乎就是 H-O 的預測清單。'),
P('南美黃豆','sa',160,'歐盟–南美協定時事','協定暫時適用的前 5 個月，歐盟新鮮牛肉低關稅配額大約用了多少？',['約一成','約一半','超過配額'],1,'3,038 / 6,050 公噸，約 50%。歐盟執委會首份監測報告認為未造成嚴重負面影響。'),
{k:'card',n:'政策卡'},
P('禽肉配額','sa',180,'特定要素模型','衝擊不大，歐盟農民卻仍強烈抗議，最貼切的解釋是？',['協定讓歐盟整體變差','損失集中在農業特定要素，利益則分散','農民不懂經濟學'],1,'農地與畜牧技能短期轉不了行，損失集中；出口商與消費者的利益分散，所以上街的總是受損的少數。'),
P('海底電纜','lg',220,'貿易利得','美國若對台灣課 301 關稅，依貿易利得圖，台灣的消費點 C1 會怎樣？',['往 C0 方向退回','往外移得更遠','完全不變'],0,'關稅讓國際價格對台灣變得不利，交換利得與專業化利得都縮小。據報導伺服器可能豁免，傷害因此較小。')
];
const ICON={
go:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 20h26M22 10l10 10-10 10"/></svg>',
jail:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><rect x="6" y="6" width="28" height="28" rx="3"/><path d="M15 6v28M25 6v28"/></svg>',
ftz:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="20" cy="8" r="4"/><path d="M20 12v24M8 22c0 8 6 13 12 13s12-5 12-13M12 18h16"/></svg>',
go2j:'<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" aria-hidden="true"><circle cx="17" cy="17" r="10"/><path d="M25 25l9 9"/></svg>'};

/* ---------- 音效（Web Audio 即時合成） ---------- */
let AC=null,NB=null;
const ac=()=>{if(!(S.view?.snd??1))return null;try{if(!AC)AC=new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){return null}return AC};
function tone(f,t0,dur,type='sine',vol=.2,f2){const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.05)}
function noise(t0,dur,freq,vol=.3,q=1){const a=ac();if(!a)return;if(!NB){NB=a.createBuffer(1,a.sampleRate*.5,a.sampleRate);const d=NB.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=a.createBufferSource(),bp=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime+t0;s.buffer=NB;bp.type='bandpass';bp.frequency.value=freq;bp.Q.value=q;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(bp);bp.connect(g);g.connect(a.destination);s.start(t);s.stop(t+dur+.02)}
const SFX={
  dice:()=>{for(let i=0;i<10;i++)noise(i*.075+Math.random()*.03,.05,1200+Math.random()*2800,.35,4);tone(180,.7,.12,'sine',.25,90)},
  tick:()=>tone(720,0,.07,'triangle',.07,900),
  thud:()=>{tone(140,0,.22,'sine',.35,55);noise(0,.08,400,.15,1)},
  coin:()=>{tone(988,0,.08,'square',.06);tone(1319,.08,.3,'square',.06)},
  pay:()=>{tone(523,0,.12,'triangle',.16);tone(392,.12,.28,'triangle',.16)},
  good:()=>[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.22,'triangle',.16)),
  bad:()=>{tone(233,0,.2,'sawtooth',.07);tone(175,.2,.35,'sawtooth',.07)},
  card:()=>{noise(0,.3,2600,.25,.6);tone(880,.12,.12,'sine',.08,1320)},
  build:()=>{tone(300,0,.08,'square',.06,600);noise(.12,.12,900,.3,2);tone(120,.12,.2,'sine',.25,70)},
  jail:()=>{tone(320,0,.5,'sawtooth',.06,110);tone(330,0,.5,'sawtooth',.04,115)},
  win:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,i*.13,.3,'square',.06)),
  click:()=>tone(1200,0,.03,'sine',.05)
};

const each=(p,g,amt)=>{const n=T.filter((t,i)=>t.g===g&&S.own[i]===S.players.indexOf(p)).length;if(!n)return{txt:`你沒有${G[g][0]}產業，不受影響。`};add(p,n*amt);return{txt:`你持有 ${n} 塊${G[g][0]}產業，${amt>0?'獲得':'損失'} ${Math.abs(n*amt)}。`}};
const C=[
{t:'AI 需求爆發',d:'全球搶 AI 伺服器，AI 產品價格 Px 上升。',m:'特定要素模型：價格上漲部門的特定要素是贏家。',f:p=>each(p,'ai',60)},
{t:'傳產被排擠',d:'人才與資金流向 AI，傳產成本上升。',m:'特定要素模型：另一部門的特定要素是輸家。',f:p=>each(p,'tr',-40)},
{t:'資本大舉投入',d:'晶圓廠與伺服器產線大舉擴產。',m:'Rybczynski 定理：資本密集財擴張，勞力密集財萎縮。',f:p=>({txt:each(p,'ai',50).txt+' '+each(p,'tr',-30).txt})},
{t:'出口連 37 紅',d:'台灣出口連續 37 個月正成長。',m:'貿易利得：專業化加上交換。',f:()=>{S.players.forEach(q=>!q.out&&add(q,50));return{txt:'所有隊伍各獲得 50。'}}},
{t:'美國 301 關稅提案',d:'USTR 提議對台灣最高課 15%，據報導伺服器可能豁免。',m:'關稅縮小貿易利得。',f:p=>owns(p,3)?{txt:'你持有 AI 伺服器，豁免！'}:pay(p,100)},
{t:'歐盟監測報告出爐',d:'協定前 5 個月未對歐盟生產者造成嚴重衝擊，配額只用了約一半。',m:'H-O 模型：南美出口土地密集的農牧產品。',f:p=>each(p,'sa',40)},
{t:'情境：防衛條款啟動',d:'假設農民抗議成功，歐盟暫停南美農產品的關稅優惠。',m:'特定要素模型：保護損失集中的少數。',f:p=>each(p,'sa',-40)},
{t:'交換利得',d:'用國際價格交換，大家都想跟你做生意。',m:'交換利得：C0 → C0′。',f:p=>{let s=0;S.players.forEach(q=>{if(q!==p&&!q.out){add(q,-20);s+=20}});add(p,s);return{txt:`其他隊伍各付你 20，共 ${s}。`}}},
{t:'專業化利得',d:'把資源集中到具比較利益的產業。',m:'李嘉圖模型：生產點移到 N。',f:p=>{const pass=p.pos>3;return{txt:`前往 AI 伺服器${pass?'，經過起點領 200':''}。`,then:()=>{close();p.pos=3;if(pass)add(p,200);render();setTimeout(()=>land(3),650)}}}},
{t:'AI 外溢到傳產',d:'傳產製造業職缺平均薪資上漲約 9%。',m:'長期來看，傳產也能成為 AI 供應鏈的一環。',f:p=>each(p,'tr',30)},
{t:'被 301 調查',d:'貨物在海關被扣留。',m:'貿易摩擦是專業化的代價。',f:p=>({txt:'前往海關扣留，暫停一回合。',then:()=>{close();jail(p);SFX.jail();render();setTimeout(end,700)}})},
{t:'航道受阻、運價飆漲',d:'全球航道受阻，運費上升。',m:'運輸成本像關稅一樣，會縮小貿易利得。',f:p=>owns(p,11)?(add(p,100),{txt:'你持有貨櫃航運，運價上漲反而賺 100！'}):pay(p,60)}
];
let S={phase:'setup',view:{d3:1,rz:0,snd:1}},busy=0,setupN=2,spin=0;
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const cur=()=>S.players[S.turn];
const owns=(p,i)=>S.own[i]===S.players.indexOf(p);
const add=(p,a)=>{if(!a)return;p.cash+=a;float(p.pos,(a>0?'+':'−')+Math.abs(a),a>0?'#1E9A5A':'#D2402A')};
const pay=(p,a)=>{add(p,-a);S.pot+=a;return{txt:`支付 ${a}，存入公庫。`}};
const jail=p=>{p.pos=6;p.jail=1};
const log=t=>{S.log.unshift(t);S.log=S.log.slice(0,40)};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rc=i=>i<=6?[1,i+1]:i<=12?[i-5,7]:i<=18?[7,19-i]:[25-i,1];
const pawnf=k=>`<span class="pawnf" style="--c:${TEAM[k]}">${k+1}</span>`;
const pegSVG=k=>`<svg viewBox="0 0 40 62" aria-label="第 ${k+1} 隊棋子"><defs><linearGradient id="g${k}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient><radialGradient id="h${k}" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient></defs><path d="M10 62q0-5 4-8l2-26h8l2 26q4 3 4 8z" fill="${TEAM[k]}"/><path d="M10 62q0-5 4-8l2-26h8l2 26q4 3 4 8z" fill="url(#g${k})"/><circle cx="20" cy="16" r="12" fill="${TEAM[k]}"/><circle cx="20" cy="16" r="12" fill="url(#h${k})"/><text x="20" y="21" text-anchor="middle" font-size="14" font-weight="900" fill="#1B2226" font-family="Arial">${k+1}</text></svg>`;
const PIPS={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]};
const face=n=>`<div class="face f${n}">${[...Array(9)].map((_,i)=>`<i class="${PIPS[n].includes(i)?'v':''}"></i>`).join('')}</div>`;
const ROT={1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]};
const full=(o,g)=>T.every((t,i)=>t.g!==g||S.own[i]===o);
const worth=(p,k)=>p.cash+T.reduce((s,t,i)=>s+(S.own[i]===k?t.p:0),0);
const fast=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;

function applyView(){
  const v=S.view||(S.view={d3:1,rz:0,snd:1});
  document.body.classList.toggle('flat',!v.d3);
  document.documentElement.style.setProperty('--rz',v.rz+'deg');
  document.documentElement.style.setProperty('--tilt',(v.tilt??46)+'deg');
  $('vbtn').textContent=v.d3?'切換成平面':'切換成 3D';
  $('vbtn').setAttribute('aria-pressed',v.d3?'true':'false');
  $('sbtn').textContent=(v.snd??1)?'音效：開':'音效：關';
  $('sbtn').setAttribute('aria-pressed',(v.snd??1)?'true':'false');
}
function center(i){const el=$('t'+i);return el?[el.offsetLeft+el.offsetWidth/2,el.offsetTop+el.offsetHeight*.78]:[0,0]}
function float(i,txt,col){
  const L=$('fx');if(!L||fast())return;
  const [x,y]=center(i),el=document.createElement('div');
  el.className='fl';el.style.left=x+'px';el.style.top=(y-30)+'px';
  el.innerHTML=`<div class="bb"><span class="ft" style="background:${col}">${txt}</span></div>`;
  L.appendChild(el);setTimeout(()=>el.remove(),1700);
}
function ripple(i){const L=$('fx'),t=$('t'+i);if(!L||!t||fast())return;const el=document.createElement('div');el.className='fl';el.style.left=(t.offsetLeft+t.offsetWidth/2)+'px';el.style.top=(t.offsetTop+t.offsetHeight/2)+'px';el.innerHTML='<span class="rp"></span>';L.appendChild(el);setTimeout(()=>el.remove(),900)}
function intro(){
  const v=S.view,H=document.documentElement;if(!v.d3||fast())return;
  H.classList.add('drag');H.style.setProperty('--tilt','6deg');H.style.setProperty('--rz',(v.rz-120)+'deg');getComputedStyle(document.body).getPropertyValue('--rz');
  setTimeout(()=>{H.classList.remove('drag');H.classList.add('intro');applyView();setTimeout(()=>H.classList.remove('intro'),1900)},40);
}
function build(){
  const tiles=T.map((t,i)=>{const [r,c]=rc(i),k=t.k==='p';
    return `<div class="tile${k?'':' c'}" id="t${i}" style="grid-area:${r}/${c}" title="${t.n}">${k?`<span class="band" style="background:${G[t.g][1]}"></span>`:ICON[t.k]||''}<span class="nm">${t.n}</span>${k?`<span class="pr"></span>`:t.a?`<span class="pr">付 ${t.a}</span>`:''}<span class="bd"></span><span class="sk"><i class="s0"></i><i class="s1"></i><i class="s2"></i><i class="s3"></i></span></div>`}).join('');
  const deco=`<svg class="deco" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-10 300 C 80 220, 160 340, 250 260 S 380 180, 420 230" fill="none" stroke="#9FD8D2" stroke-opacity=".35" stroke-width="3" stroke-dasharray="8 10"/><path d="M-10 110 C 90 160, 200 40, 300 110 S 400 90, 420 60" fill="none" stroke="#9FD8D2" stroke-opacity=".25" stroke-width="3" stroke-dasharray="8 10"/>${fast()?'':'<g class="ship"><path d="M-14 0h28l-5 7h-18z"/><rect x="-10" y="-7" width="7" height="6"/><rect x="-2" y="-7" width="7" height="6"/><animateMotion dur="26s" repeatCount="indefinite" rotate="auto" path="M-10 300 C 80 220, 160 340, 250 260 S 380 180, 420 230"/></g><g class="ship"><path d="M-12 0h24l-4 6h-16z"/><rect x="-8" y="-6" width="6" height="5"/><rect x="0" y="-6" width="6" height="5"/><animateMotion dur="34s" begin="-12s" repeatCount="indefinite" rotate="auto" path="M420 60 C 400 90, 350 80, 300 110 S 90 160, -10 110"/></g>'}<g transform="translate(286 300)" fill="#F4EFE3" fill-opacity=".22"><path d="M0 14h70l-10 14H8z"/><rect x="10" y="0" width="14" height="12"/><rect x="26" y="0" width="14" height="12"/><rect x="42" y="2" width="14" height="10"/></g><g transform="translate(36 70)" fill="#F4EFE3" fill-opacity=".18"><path d="M0 12h56l-8 11H6z"/><rect x="8" y="0" width="12" height="10"/><rect x="22" y="0" width="12" height="10"/></g></svg>`;
  const dice=[0,1].map(i=>`<div class="dw bb"><div class="ts"><div class="cube" id="cube${i}">${[1,2,3,4,5,6].map(face).join('')}</div></div></div>`).join('');
  $('board').innerHTML=`<span class="ed e0"></span><span class="ed e1"></span><span class="ed e2"></span><span class="ed e3"></span>${tiles}<div class="mid">${deco}<h1>貿易風雲</h1><p class="sub">國貿模型桌遊 · 2026 時事版</p><div class="now" id="now"></div><div class="dice" aria-label="骰子" id="dice">${dice}</div><button class="btn" id="roll" data-act="roll">擲骰子</button><p class="msg" id="msg" aria-live="polite"></p><span class="pot" id="pot"></span></div><div class="layer" id="pawns">${S.players.map((q,j)=>`<div class="pw" id="pw${j}" style="--c:${TEAM[j]}"><div class="hp"><div class="pk">${[0,1,2,3,4].map(n=>`<i style="--n:${n}"></i>`).join('')}</div><div class="bb">${pegSVG(j)}</div></div></div>`).join('')}</div><div class="layer" id="fx"></div>`;
  setDice(S.dice[0],S.dice[1]);
}
function setDice(a,b){
  [a,b].forEach((n,i)=>{const [x,y]=ROT[n],c=$('cube'+i);if(c)c.style.transform=`rotateX(${x+(i?360:720)*spin}deg) rotateY(${y+(i?720:360)*spin}deg) rotateZ(${spin*(i?90:-90)}deg)`});
  const d=$('dice');if(d)d.setAttribute('aria-label',`骰子：${a} 點與 ${b} 點`);
}
function placePawns(){
  const groups={};S.players.forEach((q,j)=>{if(!q.out)(groups[q.pos]??=[]).push(j)});
  const w=$('pw0')?.offsetWidth||30;
  S.players.forEach((q,j)=>{
    const el=$('pw'+j);if(!el)return;
    el.style.display=q.out?'none':'';
    el.classList.toggle('cur',j===S.turn&&S.phase==='play');
    if(q.out)return;
    const g=groups[q.pos],k=g.indexOf(j),[x,y]=center(q.pos);
    el.style.left=(x+(k-(g.length-1)/2)*w*.75)+'px';el.style.top=(y+(k%2)*4)+'px';
  });
}
function render(){
  applyView();
  if(S.phase==='setup'){$('board').innerHTML='';$('players').innerHTML='';$('log').innerHTML='';return}
  if(!$('t0'))build();
  const p=cur();
  T.forEach((t,i)=>{
    const el=$('t'+i),o=S.own[i];
    el.classList.toggle('on',o!=null);el.style.setProperty('--o',o!=null?TEAM[o]:'');
    if(t.k==='p'){
      el.querySelector('.pr').textContent=o!=null?S.players[o].n:'$'+t.p;
      const bd=el.querySelector('.bd');
      const key=o==null?'':o+(full(o,t.g)?'f':''),box=c=>`<span class="ctr${c}" style="--o:${TEAM[o]}"><i class="b"></i><i class="l"></i><i class="r"></i><i class="f"></i><i class="t"></i></span>`;
      if(bd.dataset.o!==key){if(o==null)bd.innerHTML='';else if(key.endsWith('f')&&bd.dataset.o===String(o))bd.insertAdjacentHTML('beforeend',box(' up'));else bd.innerHTML=box('')+(key.endsWith('f')?box(' up'):'')}
      bd.dataset.o=key;
    }
  });
  placePawns();
  $('now').innerHTML=`${pawnf(S.turn)}輪到 ${esc(p.n)}`;
  $('roll').disabled=!!busy||S.phase!=='play';
  $('msg').textContent=S.log[0]||'';
  $('pot').textContent=`公庫：$${S.pot}`;
  $('players').innerHTML=S.players.map((q,j)=>`<div class="pl${j===S.turn?' cur':''}${q.out?' out':''}">${pawnf(j)}<b>${esc(q.n)}${q.jail?'（扣留中）':''}${q.out?'（破產）':''}</b><span class="cash">$${q.cash}</span><span class="chips">${T.map((t,i)=>S.own[i]===j?`<span class="chip" style="--g:${G[t.g][1]}">${t.n}</span>`:'').join('')}</span></div>`).join('');
  $('log').innerHTML=S.log.map(l=>`<li>${esc(l)}</li>`).join('');
}

function modal({band='#E8553A',kick='',title,html='',opts,acts}){
  const d=$('dlg');
  d.innerHTML=`<span class="band" style="background:${band}"></span>${kick?`<p class="kick">${kick}</p>`:''}<h2 id="dlgt">${title}</h2>${html}${opts?`<div class="opts">${opts.map((o,i)=>`<button class="opt" data-i="${i}">${String.fromCharCode(65+i)}. ${o.t}</button>`).join('')}</div>`:''}${acts?`<div class="acts">${acts.map((a,i)=>`<button class="btn${a.ghost?' ghost':''}" data-a="${i}">${a.t}</button>`).join('')}</div>`:''}`;
  d._o=opts;d._a=acts;d._used=0;$('ov').hidden=false;
  (d.querySelector('.opt,.btn,input')||d).focus();
}
function close(){$('ov').hidden=true}
function hop(j){const h=$('pw'+j)?.querySelector('.hp');if(!h)return;h.classList.remove('go');void h.offsetWidth;h.classList.add('go');h.onanimationend=()=>h.classList.remove('go')}

function roll(){
  if(busy||S.phase!=='play')return;
  const p=cur(),me=S.turn;
  if(p.jail){p.jail=0;log(`${p.n} 被海關扣留，這回合暫停。`);SFX.jail();next();return}
  const a=1+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*6);
  S.dice=[a,b];busy=1;spin++;
  const dc=$('dice');dc.classList.remove('toss');void dc.offsetWidth;dc.classList.add('toss');
  setDice(a,b);SFX.dice();render();
  let k=0;const pw=$('pw'+me);
  setTimeout(()=>{
    pw.classList.add('fast');
    const iv=setInterval(()=>{
      p.pos=(p.pos+1)%24;SFX.tick();hop(me);
      if(p.pos===0){add(p,200);SFX.coin();log(`${p.n} 經過出口起點，出口收入 +200。`)}
      render();
      if(++k===a+b){clearInterval(iv);
        setTimeout(()=>{pw.classList.remove('fast');SFX.thud();const el=$('t'+p.pos);el.classList.remove('hit');void el.offsetWidth;el.classList.add('hit');ripple(p.pos);setTimeout(()=>land(p.pos),fast()?0:450)},180);
      }
    },fast()?30:190);
  },fast()?0:1000);
}

function land(i){
  const p=cur(),t=T[i],me=S.turn;
  render();
  if(t.k==='p'){
    const o=S.own[i];
    if(o==null){SFX.card();return quiz(i)}
    if(o===me){log(`${p.n} 回到自己的「${t.n}」。`);return end()}
    const q=S.players[o],r=t.r*(full(o,t.g)?2:1);
    add(p,-r);add(q,r);SFX.pay();log(`${p.n} 付給 ${q.n} 過路費 ${r}（${t.n}）。`);render();
    return modal({band:G[t.g][1],kick:`${G[t.g][0]} · ${esc(q.n)} 的地盤`,title:`支付過路費 $${r}`,html:`<p>${full(o,t.g)?'對方持有整組同色產業，過路費加倍。':'這塊是別隊的產業。'}</p><p><span class="model">${t.m}</span></p><p>${t.e}</p>`,acts:[{t:'繼續',fn:end}]});
  }
  if(t.k==='card'){
    if(S.di>=S.deck.length){S.deck=shuffle([...C.keys()]);S.di=0}
    const c=C[S.deck[S.di++]],before=p.cash,res=c.f(p);
    SFX.card();setTimeout(()=>{if(p.cash>before)SFX.coin();else if(p.cash<before)SFX.pay()},350);
    log(`${p.n} 抽到「${c.t}」：${res.txt}`);render();
    return modal({kick:t.n,title:c.t,html:`<p>${c.d}</p><p><span class="model">${c.m}</span></p><p class="res">${res.txt}</p>`,acts:[{t:'繼續',fn:res.then||end}]});
  }
  if(t.k==='tax'){pay(p,t.a);SFX.pay();log(`${p.n} 繳納${t.n} ${t.a}，存入公庫。`);render();return modal({kick:'繳稅格',title:`${t.n} $${t.a}`,html:`<p>關稅與罰款進入公庫，停在「自由貿易區」的隊伍可以領走。</p><p><span class="model">貿易利得</span></p><p>關稅讓國內價格偏離國際價格，交換利得因此縮小。</p>`,acts:[{t:'繼續',fn:end}]})}
  if(t.k==='ftz'){const g=S.pot;add(p,g);S.pot=0;if(g)SFX.coin();log(`${p.n} 停在自由貿易區，領走公庫 ${g}。`);render();return modal({kick:'角落格',title:'自由貿易區',html:`<p>零關稅！你領走公庫裡累積的 $${g}。</p>`,acts:[{t:'繼續',fn:end}]})}
  if(t.k==='go2j'){log(`${p.n} 遭 301 調查，前往海關扣留。`);return modal({kick:'角落格',title:'遭到 301 調查',html:'<p>你的貨物被送往海關扣留，下回合暫停一次。</p><p>美國 USTR 在 2026 年 11 月提議，以「結構性產能過剩」為由對 14 個經濟體課 301 關稅，台灣也在名單上。</p>',acts:[{t:'前往海關',fn:()=>{close();jail(p);SFX.jail();render();setTimeout(end,700)}}]})}
  log(t.k==='jail'?`${p.n} 路過海關，只是參觀。`:`${p.n} 停在出口起點。`);
  end();
}

function quiz(i){
  const t=T[i];
  modal({band:G[t.g][1],kick:`${G[t.g][0]} · 售價 $${t.p} · 過路費 $${t.r}`,title:t.n,html:`<p><span class="model">${t.m}</span></p><p class="q">答對才能買下這塊產業：${t.q}</p>`,opts:t.o.map((o,j)=>({t:o,fn:()=>answer(i,j)}))});
}
function answer(i,j){
  const t=T[i],p=cur(),ok=j===t.a,can=ok&&p.cash>=t.p;
  (ok?SFX.good:SFX.bad)();
  log(`${p.n} ${ok?'答對':'答錯'}「${t.n}」的題目。`);
  const buy=()=>{close();add(p,-t.p);S.own[i]=S.turn;SFX.build();log(`${p.n} 以 ${t.p} 買下「${t.n}」。`);render();setTimeout(end,700)};
  modal({band:G[t.g][1],kick:t.n,title:ok?'答對了！':'可惜答錯了',html:`<p class="res ${ok?'good':'bad'}">正確答案：${t.o[t.a]}</p><p>${t.e}</p>${ok&&!can?'<p class="bad">現金不足，這次買不起。</p>':''}${!ok?'<p>這回合不能購買，下次再來挑戰。</p>':''}`,acts:can?[{t:`買下（$${t.p}）`,fn:buy},{t:'先不買',ghost:1,fn:end}]:[{t:'繼續',fn:end}]});
}

function end(){
  close();
  S.players.forEach((q,j)=>{if(!q.out&&q.cash<0){q.out=1;T.forEach((t,i)=>{if(S.own[i]===j)delete S.own[i]});log(`${q.n} 資金不足，宣告破產！產業釋出。`)}});
  if(S.players.filter(q=>!q.out).length<=1)return over();
  next();
}
function next(){
  do{S.turn=(S.turn+1)%S.players.length}while(S.players[S.turn].out);
  busy=0;render();$('roll')?.focus({preventScroll:true});
}
function over(){
  S.phase='over';busy=0;render();SFX.win();
  const r=S.players.map((q,k)=>({q,k,w:q.out?-1:worth(q,k)})).sort((a,b)=>b.w-a.w);
  modal({kick:'遊戲結束',title:`${esc(r[0].q.n)} 獲勝！`,html:`<p>以「現金＋持有產業售價」計算總資產：</p><ol class="rank">${r.map(x=>`<li>${pawnf(x.k)}${esc(x.q.n)}<span class="cash">${x.w<0?'破產':'$'+x.w}</span></li>`).join('')}</ol><p>回顧：貿易的總量通常是正的，但分配才是新聞裡吵架的地方。</p>`,acts:[{t:'再玩一局',fn:setup},{t:'看棋盤',ghost:1,fn:close}]});
}

function setup(){
  S={phase:'setup',view:S.view||{d3:1,rz:0,snd:1}};busy=0;render();
  const names=['第一隊','第二隊','第三隊','第四隊'];
  const draw=()=>modal({kick:'國貿模型桌遊 · 2026 時事版',title:'貿易風雲',html:`<p>擲骰繞行世界貿易航線，答對國貿模型題目才能買下產業，抽時事卡看看 AI、關稅與自由貿易協定如何改變你的資金。</p><p><b>幾隊一起玩？</b></p><div class="cnt">${[2,3,4].map(n=>`<button data-n="${n}" class="${n===setupN?'sel':''}" aria-pressed="${n===setupN}">${n} 隊</button>`).join('')}</div><div class="names">${[...Array(setupN)].map((_,i)=>`<label>${pawnf(i)}<input id="nm${i}" maxlength="12" value="${esc($('nm'+i)?.value||names[i])}" aria-label="第 ${i+1} 隊名稱"></label>`).join('')}</div>`,acts:[{t:'開始遊戲',fn:start}]});
  $('dlg').onclick=e=>{const b=e.target.closest('[data-n]');if(b){setupN=+b.dataset.n;SFX.click();draw()}};
  draw();
}
function start(){
  const ps=[...Array(setupN)].map((_,i)=>({n:($('nm'+i).value.trim()||`第 ${i+1} 隊`).slice(0,12),cash:1500,pos:0,jail:0,out:0}));
  $('dlg').onclick=null;
  S={phase:'play',view:S.view,players:ps,own:{},turn:0,pot:0,log:['遊戲開始！每隊起始資金 1500。'],deck:shuffle([...C.keys()]),di:0,dice:[3,4]};
  close();$('board').innerHTML='';render();intro();SFX.good();$('roll')?.focus({preventScroll:true});
}

$('dlg').addEventListener('click',e=>{
  const d=$('dlg'),o=e.target.closest('.opt'),a=e.target.closest('[data-a]');
  if((o||a)&&d._used)return;
  if(o&&d._o){d._used=1;d._o[+o.dataset.i].fn()}
  else if(a&&d._a){d._used=1;d._a[+a.dataset.a].fn()}
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b)return;
  const v=S.view||(S.view={d3:1,rz:0,snd:1});
  if(b.dataset.act==='roll')roll();
  if(b.dataset.act==='view'){v.d3=v.d3?0:1;applyView();SFX.click();setTimeout(placePawns,950)}
  if(b.dataset.act==='rot'){v.rz-=90;applyView();SFX.click()}
  if(b.dataset.act==='reset'){v.rz=0;v.tilt=46;if(!v.d3){v.d3=1;setTimeout(placePawns,950)}applyView();SFX.click()}
  if(b.dataset.act==='snd'){v.snd=(v.snd??1)?0:1;applyView();SFX.click()}
  if(b.dataset.act==='end'&&S.phase==='play'&&!busy&&$('ov').hidden)over();
  if(b.dataset.act==='setup'&&!busy)setup();
});
document.addEventListener('keydown',e=>{if(e.key===' '&&$('ov').hidden&&S.phase==='play'&&e.target.tagName!=='BUTTON'){e.preventDefault();roll()}});
let drag=null;const stg=document.querySelector('.stage');
stg.addEventListener('pointerdown',e=>{const v=S.view;if(!v||!v.d3||e.button||e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,rz:v.rz,tl:v.tilt??46,id:e.pointerId,m:0}});
addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
  if(!drag.m){if(Math.hypot(dx,dy)<5)return;drag.m=1;document.documentElement.classList.add('drag');try{stg.setPointerCapture(e.pointerId)}catch{}}
  S.view.rz=Math.round(drag.rz+dx*.35);S.view.tilt=Math.round(Math.max(12,Math.min(68,drag.tl-dy*.25)));applyView()});
const endDrag=()=>{if(!drag)return;drag=null;document.documentElement.classList.remove('drag')};
addEventListener('pointerup',endDrag);addEventListener('pointercancel',endDrag);
const ro=new ResizeObserver(()=>{if(S.phase!=='setup')placePawns()});
ro.observe($('board'));

window.claude?.hot?.snapshot?.(()=>S);
const boot=d=>{if(d&&d.phase==='play'&&d.players){S=d;S.view=S.view||{d3:1,rz:0,snd:1};busy=0;render()}else setup()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
}
