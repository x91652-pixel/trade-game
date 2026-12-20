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
P('歐盟汽車','eu',200,'李嘉圖比較利益','歐盟出口汽車到南美、進口牛肉。依比較利益，這代表歐盟生產汽車的什麼相對較低？',['工資','機會成本','運輸成本'],1,'比較利益看的是機會成本：歐盟多生產一輛汽車所放棄的牛肉，比南美少。'),
P('歐盟機械','eu',200,'生產可能線','李嘉圖模型的生產可能線（PPF）為什麼是直線？',['機會成本固定','機會成本遞增','兩國技術相同'],0,'只有勞動一種要素，且每位勞工的產量固定，所以每多生產一單位 X，放棄的 Y 都一樣多。'),
{k:'card',n:'時事快訊'},
P('歐盟藥品','eu',220,'貿易利得','「就算不改變生產，光是用國際價格交換就變好」，這部分叫做？',['交換利得','專業化利得','規模利得'],0,'貿易利得 = 交換利得（C0 → C0′）＋ 專業化利得（C0′ → C1）。'),
{k:'tax',n:'反傾銷稅',a:80},
{k:'go2j',n:'301 調查'},
P('南美牛肉','sa',160,'李嘉圖比較利益','假設多生產 1 噸牛肉，南美要少做 0.1 輛汽車，歐盟要少做 0.3 輛。誰在牛肉有比較利益？',['歐盟','南美','兩邊都沒有'],1,'南美生產牛肉的機會成本較低（0.1 輛比 0.3 輛少），所以南美出口牛肉。數字為假設，方便計算。'),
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
{t:'歐盟監測報告出爐',d:'協定前 5 個月未對歐盟生產者造成嚴重衝擊，配額只用了約一半。',m:'比較利益：南美出口機會成本較低的農牧產品。',f:p=>each(p,'sa',40)},
{t:'情境：防衛條款啟動',d:'假設農民抗議成功，歐盟暫停南美農產品的關稅優惠。',m:'特定要素模型：保護損失集中的少數。',f:p=>each(p,'sa',-40)},
{t:'交換利得',d:'用國際價格交換，大家都想跟你做生意。',m:'交換利得：C0 → C0′。',f:p=>{let s=0;S.players.forEach(q=>{if(q!==p&&!q.out){add(q,-20);s+=20}});add(p,s);return{txt:`其他隊伍各付你 20，共 ${s}。`}}},
{t:'專業化利得',d:'把資源集中到具比較利益的產業。',m:'李嘉圖模型：生產點移到 N。',f:p=>{const pass=p.pos>3;return{txt:`前往 AI 伺服器${pass?'，經過起點領 200':''}。`,then:()=>{close();p.pos=3;if(pass)add(p,200);render();setTimeout(()=>land(3),650)}}}},
{t:'AI 外溢到傳產',d:'傳產製造業職缺平均薪資上漲約 9%。',m:'長期來看，傳產也能成為 AI 供應鏈的一環。',f:p=>each(p,'tr',30)},
{t:'被 301 調查',d:'貨物在海關被扣留。',m:'貿易摩擦是專業化的代價。',f:p=>({txt:'前往海關扣留，暫停一回合。',then:()=>{close();jail(p);SFX.jail();render();setTimeout(end,700)}})},
{t:'「台灣病」論戰',d:'《經濟學人》稱新台幣被低估約 55%，央行反駁大麥克指數不適合衡量匯率。',m:'匯率與分配：幣值偏低時，出口商受惠，消費者吃虧。',f:p=>each(p,'ai',40)},
{t:'航道受阻、運價飆漲',d:'全球航道受阻，運費上升。',m:'運輸成本像關稅一樣，會縮小貿易利得。',f:p=>owns(p,11)?(add(p,100),{txt:'你持有貨櫃航運，運價上漲反而賺 100！'}):pay(p,60)}
];
let S={phase:'setup',view:{d3:1,rz:0,snd:1}},busy=0,setupN=2,setupM=20,spin=0;
/* 額外題庫：{格子編號:[{m,q,o,a,e}]}，每次踩到會輪流出題 */
const X={
1:[ // 晶圓代工
{f:"箱型圖",m:"Rybczynski 定理",q:"Rybczynski 定理討論「某要素增加」的影響時，假設什麼固定不變？",o:["商品相對價格", "各產業產量", "勞動與資本的總量"],a:0,e:"定理是在商品價格不變下，看要素稟賦改變如何影響產量。"},
{m:"Rybczynski 定理",q:"資本增加 10%，商品價格不變且兩財都生產。資本密集財的產量會增加多少？",o:["超過 10%", "剛好 10%", "不到 10%"],a:0,e:"這是放大效果。資本密集財增加的比例大於資本增加的比例，勞力密集財則減產。"}],
3:[ // AI 伺服器
{m:"李嘉圖比較利益",q:"台灣生產 1 台伺服器要放棄 2 單位成衣，他國要放棄 5 單位。誰在伺服器有比較利益？",o:["台灣", "他國", "兩國都沒有"],a:0,e:"台灣的機會成本較低（2 單位比 5 單位少），所以在伺服器有比較利益。"},
{m:"李嘉圖比較利益",q:"1 台伺服器的機會成本，台灣是 2 單位成衣，他國是 5 單位。兩國都能從貿易獲利時，1 台伺服器的國際價格應落在哪裡？",o:["2 到 5 單位成衣之間", "低於 2 單位成衣", "高於 5 單位成衣"],a:0,e:"國際相對價格介於兩國的機會成本之間，雙方才都能獲利。"},
{f:"絕對利益",m:"絕對利益",q:"假設每小時台灣可做 6 片晶片或 3 件成衣，越南可做 1 片晶片或 2 件成衣。誰有絕對利益？",o:["台灣兩樣都有", "越南兩樣都有", "台灣只有晶片有"],a:0,e:"絕對利益比的是生產力：晶片 6 > 1，成衣 3 > 2，台灣兩樣都比較強。"},
{f:"絕對利益",m:"李嘉圖比較利益",q:"假設每小時台灣可做 6 片晶片或 3 件成衣，越南可做 1 片晶片或 2 件成衣。越南在哪一項有比較利益？",o:["成衣", "晶片", "兩樣都沒有"],a:0,e:"1 件成衣的機會成本，台灣是 2 片晶片，越南只有 0.5 片。越南沒有絕對利益，仍有比較利益。"}],
4:[ // 散熱模組
{m:"特定要素模型",q:"AI 產品價格上漲後，AI 部門特定資本的實質報酬會怎樣？",o:["上升", "下降", "不變"],a:0,e:"更多勞工流入 AI 部門，使該部門特定資本的邊際產量提高，成為明確的贏家。"},
{m:"特定要素模型",q:"AI 產品價格上漲 10%，傳產品價格不變，名目工資通常會怎樣？",o:["上升，但不到 10%", "上升超過 10%", "下降"],a:0,e:"勞動需求增加使工資上升，但勞工從傳產移入，工資漲幅會小於 AI 產品價格漲幅。"},
{m:"特定要素模型",q:"AI 產品漲價 10%，工資上漲 4%，傳產品價格不變。只買傳產品的勞工，實質工資會怎樣？",o:["上升", "下降", "不變"],a:0,e:"工資漲、傳產品沒漲，買得到的傳產品變多（w/Py 上升）。只買 AI 產品的勞工則相反（w/Px 下降）。"}],
7:[ // 傳產機台
{m:"特定要素模型",q:"下列哪一項最符合短期的「特定要素」？",o:["只能用來織布的機台", "可以轉行的一般勞工", "各部門都能用的資金"],a:0,e:"特定要素短期內無法移到其他部門使用。"},
{m:"特定要素模型",q:"勞工從傳產移到 AI 部門後，留在傳產的勞工，邊際產量會怎樣？",o:["上升", "下降", "不變"],a:0,e:"傳產的機台不變、勞工變少，依邊際報酬遞減，每位勞工的邊際產量反而上升。"},
{m:"特定要素模型",q:"特定要素模型中，勞工在兩部門間移動，到什麼時候才會停？",o:["兩部門的勞動邊際產值（VMPL）相等", "兩部門的勞工人數相等", "兩部門的產量相等"],a:0,e:"VMPL 等於工資。哪邊工資高，勞工就往哪邊移，直到兩邊相等，也就是圖上兩條線的交點。"},
{m:"荷蘭病",q:"「荷蘭病」原本是指什麼現象？",o:["天然資源出口暴增，反而使製造業萎縮", "央行壓低匯率來幫助出口", "人口老化使消費減少"],a:0,e:"資源部門吸走勞工，加上貨幣升值，打擊原本的製造業。「台灣病」批評的是幣值偏低，兩者不同。台灣有沒有類似的排擠，學者和央行看法不一。"}],
9:[ // 紡織成衣
{f:"勞動增加",m:"Rybczynski 定理",q:"若增加的是勞動而不是資本，商品價格不變，勞力密集的成衣產量會怎樣？",o:["增加", "減少", "不變"],a:0,e:"勞動增加使勞力密集財增產，資本密集財減產。"},
{f:"箱型圖",m:"Rybczynski 定理",q:"Edgeworth 箱型圖中，勞動增加、商品價格不變，X 的原點到均衡點的距離變長（OxE′ > OxE）。這代表什麼？",o:["X 財產量增加", "X 財產量減少", "Y 財產量增加"],a:0,e:"從原點沿射線走得越遠，產量越高。OxE′ > OxE 表示勞力密集的 X 增產，Oy′E′ < OyE 表示 Y 減產。"},
{m:"台灣病",q:"其他條件不變，新台幣貶值，台灣成衣換算成美元的價格會怎樣？",o:["變便宜", "變貴", "不變"],a:0,e:"同樣的台幣價格換成較少美元，有利出口；但進口的原料和能源會變貴。"}],
10:[ // 觀光餐旅
{m:"貿易與所得分配",q:"自由貿易使一國整體獲利，代表什麼？",o:["贏家的獲利足以補償輸家，但不一定真的補償", "每個人都變好", "所有產業都會擴張"],a:0,e:"整體利得為正，不代表分配平均，所以仍需要補償或轉型政策。"},
{m:"不可貿易財",q:"下列哪一項最接近「不可貿易財」？",o:["在地理髮服務", "晶片", "冷凍牛肉"],a:0,e:"理髮通常必須在當地消費，難以運到國外銷售。"},
{m:"特定要素模型",q:"特定要素模型中，勞動邊際產值（VMPL）怎麼算？",o:["商品價格 × 勞動邊際產量", "商品價格 × 總產量", "工資 × 勞工人數"],a:0,e:"VMPL = P × MPL。所以商品漲價時，整條 VMPL 線會往上移。"},
{m:"台灣病",q:"如果新台幣真的被低估，下列哪一方最可能受惠？",o:["出口商", "出國旅遊的民眾", "買進口貨的消費者"],a:0,e:"幣值偏低讓出口品較便宜，出口商受惠；民眾買進口貨和出國則變貴。這也是貿易利益分配不均的問題。"}],
11:[ // 貨櫃航運
{m:"運輸成本",q:"運輸成本上升時，同一商品在出口國與進口國的價差會怎樣？",o:["擴大", "縮小", "一定變成零"],a:0,e:"在競爭市場且仍有貿易時，兩地價差反映運輸成本，運費越高價差越大。"},
{m:"引力模型",q:"依引力模型，其他條件相同時，哪兩國的貿易量通常最大？",o:["經濟規模大且距離近", "經濟規模小且距離遠", "經濟規模小但距離近"],a:0,e:"貿易量通常與經濟規模正相關，與距離負相關。"},
{m:"台灣病",q:"《經濟學人》2025 年 11 月的文章提到「台灣病」，主要在批評什麼？",o:["新台幣長期被低估", "晶片產量太少", "進口關稅太高"],a:0,e:"該文用大麥克指數估計新台幣低估約 55%，認為傷害民眾購買力並推升房價。央行反駁：大麥克指數不適合衡量匯率，也否認刻意壓低匯率。"}],
13:[ // 歐盟汽車
{m:"李嘉圖比較利益",q:"假設歐盟生產汽車和牛肉的效率都比南美高，兩邊還能從貿易獲利嗎？",o:["可以，只要兩邊的機會成本不同", "不行，歐盟應該全部自己生產", "只有南美能獲利"],a:0,e:"決定貿易型態的是比較利益，不是絕對利益。機會成本不同，專業化後交換對雙方都有利。"},
{m:"產業內貿易",q:"德國與法國互相出口汽車，最適合用哪個概念解釋？",o:["產品差異化與規模經濟", "絕對利益", "Rybczynski 定理"],a:0,e:"同一產業雙向貿易，多來自消費者喜好多樣化與規模經濟。"},
{f:"絕對利益",m:"絕對利益",q:"「絕對利益」和「比較利益」差在哪裡？",o:["前者比生產力，後者比機會成本", "前者比價格，後者比工資", "兩者意思相同"],a:0,e:"生產力高就有絕對利益，但決定誰出口什麼的是比較利益，也就是誰的機會成本較低。"}],
14:[ // 歐盟機械
{f:"機會成本遞增",m:"生產可能線",q:"生產可能線往外凸，代表 X 生產得越多，多生產一單位 X 的機會成本會怎樣？",o:["越來越高", "固定不變", "越來越低"],a:0,e:"越往 X 方向移動，PPF 越陡，每多一單位 X 要放棄的 Y 越多。"},
{m:"要素密集度",q:"在相同要素價格下，機械每位勞工使用的資本多於成衣，表示機械是？",o:["資本密集財", "勞力密集財", "土地密集財"],a:0,e:"要素密集度比較的是資本與勞動的「比例」，不是總用量。"}],
16:[ // 歐盟藥品
{m:"貿易利得",q:"開放貿易後，一國的消費點可以落在哪裡？",o:["生產可能線之外", "只能在生產可能線上", "只能在生產可能線之內"],a:0,e:"透過國際價格交換，消費可以超出自己的生產能力。"},
{m:"貿易利得",q:"「專業化利得」來自哪裡？",o:["把生產轉向具比較利益的商品", "生產不變，只用國際價格交換", "政府收取關稅"],a:0,e:"生產不變的部分是交換利得；調整生產後再增加的部分是專業化利得。"},
{f:"絕對利益",m:"李嘉圖比較利益",q:"兩國、兩種商品的模型裡，一國可以在兩種商品都有比較利益嗎？",o:["不可能", "可以，只要生產力都較高", "可以，只要工資較低"],a:0,e:"兩種商品的機會成本互為倒數，一種較低，另一種就一定較高。兩樣都有的只可能是絕對利益。"}],
19:[ // 南美牛肉
{m:"李嘉圖比較利益",q:"假設 1 噸牛肉的機會成本，南美是 0.1 輛汽車，歐盟是 0.3 輛。哪個國際價格能讓雙方都獲利？",o:["1 噸牛肉換 0.2 輛汽車", "1 噸牛肉換 0.05 輛汽車", "1 噸牛肉換 0.5 輛汽車"],a:0,e:"國際價格要落在兩邊的機會成本 0.1 到 0.3 之間，雙方才都比自己生產划算。"},
{f:"禽肉配額",m:"特定要素模型",q:"南美牛肉進口使歐盟牛肉價格下跌，短期內歐盟哪一方的損失最明確？",o:["牧場地主", "可以轉行的一般勞工", "汽車業的特定資本"],a:0,e:"牧場是牛肉部門的特定要素，短期內移不走，實質報酬下降。勞工可以轉行，影響不一定。"}],
20:[ // 南美黃豆
{m:"貿易條件",q:"一國的「貿易條件」是指什麼？",o:["出口價格相對於進口價格", "出口量減進口量", "關稅占進口額的比例"],a:0,e:"貿易條件 = 出口價格 ÷ 進口價格；出口量值減進口量值談的是貿易餘額。"},
{m:"貿易條件",q:"黃豆出口國遇到黃豆國際價格上漲，其他價格不變，貿易條件會怎樣？",o:["改善", "惡化", "不變"],a:0,e:"出口品價格相對進口品價格上升，同樣的出口可以換到更多進口品。"}],
22:[ // 禽肉配額
{m:"進口配額",q:"具約束力的進口配額，會使進口國的國內價格怎樣？",o:["上升", "下降", "不變"],a:0,e:"進口數量受限，國內供給減少，使國內價格高於自由貿易時。"},
{m:"進口配額",q:"配額與關稅最主要的差別是什麼？",o:["配額租可能歸進口商或外國出口商，不一定是政府收入", "配額不會影響國內價格", "配額不會造成無謂損失"],a:0,e:"關稅收入歸政府；配額租歸誰，取決於許可證如何分配。"},
{m:"特定要素模型",q:"到了長期，原本的「特定要素」會怎樣？",o:["可以在部門間移動，不再是特定要素", "永遠無法移動", "數量一定會減少"],a:0,e:"短期內機台、廠房轉不了用途；時間夠長，資本可以重新投資到別的部門。"}],
23:[ // 海底電纜
{m:"關稅效果",q:"小國對進口品課關稅，國內消費者剩餘會怎樣？",o:["減少", "增加", "不變"],a:0,e:"國內價格上升、消費量下降，所以消費者剩餘減少。"},
{m:"關稅效果",q:"小國課進口關稅造成的無謂損失，來自哪裡？",o:["生產扭曲與消費扭曲", "政府的關稅收入", "國內生產者剩餘增加"],a:0,e:"關稅收入與生產者剩餘是國內移轉，兩塊扭曲三角形才是淨損失。"}]
};
const KEY='trade-game-save';
let saved=null;
const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch{}};
const save=()=>{saved=JSON.parse(JSON.stringify(S));store()};
const loadSave=()=>{try{const d=JSON.parse(localStorage.getItem(KEY));return d&&d.phase==='play'&&Array.isArray(d.players)?d:null}catch{return null}};
const clock=()=>{const c=$('clk'),on=S.phase==='play'&&S.left!=null;c.textContent=!on?'':S.left>0?`剩 ${Math.floor(S.left/60)}:${String(S.left%60).padStart(2,'0')}`:'最後一輪';c.classList.toggle('low',on&&S.left<=60)};
setInterval(()=>{if(S.phase!=='play'||!(S.left>0)||document.hidden)return;S.left--;if(!S.left){log('時間到！打完這一輪就結算。');SFX.card()}clock();if(saved&&S.left%5===0){saved.left=S.left;store()}},1000);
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
  applyView();clock();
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
const confirmDo=(title,txt,yes,fn)=>modal({title,html:`<p>${txt}</p>`,acts:[{t:'取消',fn:close},{t:yes,ghost:1,fn}]});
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

/* ---------- 經濟模型圖（座標由公式算出） ---------- */
const FIG={'絕對利益':'abs','荷蘭病':'sf','Rybczynski 定理':'ryb','李嘉圖比較利益':'gain','貿易利得':'gain','出口時事':'gain','特定要素模型':'sf','K 型經濟時事':'sf','生產可能線':'gain','機會成本遞增':'ppf','歐盟–南美協定時事':'gain',
'運輸成本':'tar','貿易與所得分配':'sf','關稅效果':'sd','進口配額':'sd','勞動增加':'rybl','箱型圖':'box',
'海底電纜':'tar','禽肉配額':'agri',
'AI 需求爆發':'sf','傳產被排擠':'sf','資本大舉投入':'ryb','出口連 37 紅':'gain','美國 301 關稅提案':'tar','歐盟監測報告出爐':'gain','情境：防衛條款啟動':'agri','交換利得':'gain','專業化利得':'gain','航道受阻、運價飆漲':'tar'};
function fig(...names){
  const k=FIG[names.find(n=>FIG[n])];if(!k)return'';
  let sx=1,s='',cap='',ax=['X','Y'];
  const X=x=>+(42+x*sx).toFixed(1),Y=y=>+(192-y).toFixed(1);
  const path=(ps,c)=>{s+=`<path class="${c}"${c.includes('new')?' pathLength="1"':''} d="M${ps.map(([x,y])=>X(x)+' '+Y(y)).join('L')}"/>`};
  const tx=(x,y,t,c='',dx=0,dy=0,a='start')=>{s+=`<text class="${c}" x="${X(x)+dx}" y="${Y(y)+dy}" text-anchor="${a}">${t}</text>`};
  const dot=(x,y,t,c='',dx=7,dy=-6,a='start')=>{s+=`<circle class="${c}" cx="${X(x)}" cy="${Y(y)}" r="4.5"/>`;tx(x,y,t,c,dx,dy,a)};
  const arrow=(a,b,m='ah')=>{s+=`<line class="arr" marker-end="url(#${m})" x1="${X(a[0])}" y1="${Y(a[1])}" x2="${X(b[0])}" y2="${Y(b[1])}"/>`};
  const ppf=(a,b)=>[...Array(41)].map((_,i)=>{const r=i*Math.PI/80;return[a*Math.sin(r),b*Math.cos(r)]});
  const tan=(a,b,p)=>{const D=Math.hypot(a*p,b);return[a*a*p/D,b*b/D]};
  if(k==='gain'||k==='tar'){
    sx=1.8;ax=['出口財 X','進口財 Y'];
    const N=130,H=110,p=1.25,y0=x=>H-H/N*x,w=x=>p*(N-x),c0=[56,y0(56)],c1=[38,w(38)];
    path([[0,H],[N,0]],'ppf');
    if(k==='gain'){
      const c=[26,c0[1]+p*30];
      path([[6,c0[1]+p*50],[c0[0]+c0[1]/p,0]],'old');path([[0,w(0)],[N,0]],'new');
      arrow(c0,c);arrow(c,c1);
      dot(...c0,'C₀','',8,-4);dot(...c,'C₀′','',-8,12,'end');dot(...c1,'C₁','hi');dot(N,0,'N','hi');
      tx(0,w(0),'國際價格線','hi',14,10);tx(88,y0(88),'PPF','',-34,14);
      cap='C₀→C₀′ 是交換利得：產量不變，用國際價格交換。C₀′→C₁ 是專業化利得：生產點移到 N，專心生產 X。';
    }else{
      const q=1.03,c=[44,q*(N-44)];
      path([[0,w(0)],[N,0]],'old');path([[0,q*N],[N,0]],'new');
      dot(...c0,'C₀','',-8,14,'end');dot(...c1,'C₁');dot(...c,'C₁′','hi',9,4);dot(N,0,'N');
      tx(0,w(0),'原本的國際價格線','',14,10);tx(88,y0(88),'PPF','',-34,14);
      cap='出口被課關稅或運費上漲時，X 賣到國外的實得價格下降，價格線變平，消費點從 C₁ 退回 C₁′，離 C₀ 更近。';
    }
  }
  if(k==='ryb'||k==='rybl'){
    sx=1.2;ax=['勞力密集財 X','資本密集財 Y'];
    const lb=k==='rybl',n=lb?[180,130]:[102,165],a=tan(100,120,1),b=tan(...n,1),ln=([x,y],l,r)=>[[x-l,y+l],[x+r,y-r]],e=[b[0]+(b[0]-a[0])*.3,b[1]+(b[1]-a[1])*.3];
    path(ppf(100,120),'ppf');path(ppf(...n),'new');path(ln(a,48,52),'old');path(ln(b,lb?48:28,48),'old');arrow(a,e,"ah2");
    dot(...a,'E','',-7,15,'end');dot(...b,'E′','hi',lb?-4:-9,lb?18:4,'end');
    tx(...e,'Rybczynski 線','',lb?-8:8,lb?-8:-2);
    tx(...(lb?[b[0]-48,b[1]+48]:[b[0]+48,b[1]-48]),'價格線斜率不變','',lb?4:8,lb?-4:4);
    cap=lb?'勞動增加，PPF 往 X 方向外移較多。商品價格不變，均衡點 E→E′：勞力密集的 X 增加，資本密集的 Y 減少。'
          :'資本增加，PPF 往 Y 方向外移較多。商品價格不變，均衡點 E→E′：資本密集的 Y 增加，勞力密集的 X 減少。';
  }
  if(k==='abs'){
    sx=38;ax=['晶片（每小時）','成衣（每小時）'];
    path([[0,150],[6,0]],'new');path([[0,100],[1,0]],'alt');
    dot(6,0,'6','hi',-2,-9,'middle');dot(0,150,'3','hi',9,-3);dot(1,0,'1','al',9,-7);dot(0,100,'2','al',9,12);
    tx(3,75,'台灣','hi',10,-4);tx(.5,50,'越南','al',8,4);
    cap='假設數字。台灣的線整條在外側，代表兩樣都有絕對利益。但斜率不同：台灣 1 片晶片 = 0.5 件成衣，越南 = 2 件成衣，所以台灣專做晶片，越南專做成衣。';
  }
  if(k==='box'){
    sx=1.45;ax=['勞動 L','資本 K'];
    const K=135,kx=.5,ky=1.6,pt=L=>{const x=(ky*L-K)/(ky-kx);return[x,kx*x]},L0=122,L1=154,a=pt(L0),b=pt(L1);
    const iso=(q,d)=>[...Array(21)].map((_,i)=>{const t=(i-10)*2.4;return[q[0]+.67*t+d*.014*t*t*.74,q[1]-.74*t+d*.014*t*t*.67]});
    path([[0,K],[L1,K],[L1,0]],'axis');path([[L0,0],[L0,K]],'drop');
    path([[0,0],a,[L0,K]],'ppf');path([a,b,[L1,K]],'new');
    [a,b].forEach((q,i)=>{path([[q[0]-20,q[1]+22],[q[0]+20,q[1]-22]],'old');path(iso(q,1),i?'hi2':'thin');path(iso(q,-1),i?'hi2':'thin')});
    dot(...a,'E','',-3,19,'end');dot(...b,'E′','hi',-3,19,'end');
    tx(0,0,'Ox','',-5,4,'end');tx(L0,K,'Oy','',0,-5,'middle');tx(L1,K,'Oy′','hi',0,-5,'middle');
    tx(14,0,'kx','',20,-3);tx(L0-9,K,'ky','',-4,14,'end');tx((L0+L1)/2,0,'ΔL','hi',0,14,'middle');
    cap='勞動增加 ΔL，箱子變寬。商品價格不變，工資與租金比不變，所以 kx、ky 不變，射線平行移動。OxE′ 變長，X 增產；Oy′E′ 變短，Y 減產。';
  }
  if(k==='sd'){
    sx=1.5;ax=['數量 Q','價格 P'];
    const S_=q=>20+.8*q,D_=q=>170-.8*q,qs=p=>(p-20)/.8,qd=p=>(170-p)/.8,w=45,t=70;
    [[[qs(w),w],[qs(t),w],[qs(t),t]],[[qd(t),w],[qd(w),w],[qd(t),t]]].forEach(a=>path([...a,a[0]],'dwl'));
    path([[0,S_(0)],[165,S_(165)]],'ppf');path([[0,D_(0)],[165,D_(165)]],'ppf');path([[0,w],[172,w]],'old');path([[0,t],[172,t]],'new');
    [qs(w),qd(w)].forEach(q=>path([[q,0],[q,w]],'drop'));[qs(t),qd(t)].forEach(q=>path([[q,0],[q,t]],'drop'));
    tx(0,w,'Pw','',-5,4,'end');tx(0,t,'Pt','hi',-5,4,'end');tx(165,S_(165),'國內供給','',-8,0,'end');tx(0,D_(0),'國內需求','',16,8);
    tx((qs(t)+qd(t))/2,w,'進口量縮小','',0,30,'middle');
    cap='小國課關稅（或設同等的進口配額）後，國內價格由 Pw 升到 Pt，國內多生產、少消費，進口量縮小。兩塊紅色三角形是生產扭曲與消費扭曲造成的無謂損失。';
  }
  if(k==='ppf'){
    sx=1.3;const a=tan(160,150,.4),b=tan(160,150,2.2);
    path(ppf(160,150),'ppf');
    [[a,.4,52],[b,2.2,26]].forEach(([q,p,d],i)=>path([[q[0]-d,q[1]+p*d],[q[0]+d,q[1]-p*d]],i?'new':'old'));
    dot(...a,'A：少量 X，放棄的 Y 少','',2,-12);dot(...b,'B：大量 X，放棄的 Y 多','hi',-10,12,'end');tx(0,150,'PPF','',8,16);
    cap='切線斜率（取絕對值）就是 X 的機會成本。從 A 移到 B，切線變陡，多生產一單位 X 要放棄更多 Y，所以 PPF 往外凸。';
  }
  if(k==='sf'||k==='agri'){
    sx=1.08;const L=220,ag=k==='agri',r=ag?.7:1.3;
    ax=ag?['工業勞動 →','工資 w']:['AI 部門勞動 →','工資 w'];
    const vx=l=>(140-.6*l)*.85,vy=l=>(20+.5*l)*.85,fx=l=>vx(l)*(ag?1:r),fy=l=>vy(l)*(ag?r:1);
    const eq=(m,n)=>{const d0=m(0)-n(0),d1=m(L)-n(L),l=L*d0/(d0-d1);return[l,m(l)]},a=eq(vx,vy),b=eq(fx,fy),ln=f=>[[0,f(0)],[L,f(L)]];
    path([[L,0],[L,165]],'axis');path(ln(vx),ag?'ppf':'old');path(ln(vy),ag?'old':'ppf');path(ln(ag?fy:fx),'new');
    [a,b].forEach((q,i)=>{path([[q[0],0],q],'drop');path([[0,q[1]],q],'drop');tx(0,q[1],i?'w₁':'w₀',i?'hi':'',-5,(i^ag)?1:11,'end')});
    dot(...a,'E₀','',ag?0:-2,ag?-10:18,'middle');dot(...b,'E₁','hi',ag?3:2,ag?20:-10,'middle');
    tx(0,vx(0),ag?'工業 VMPL':'AI 的 VMPL','',ag?10:8,ag?-2:30);tx(L,vy(L),ag?'農業 VMPL':'傳產 VMPL','',-6,ag?-8:-8,'end');
    tx(L,0,ag?'← 農業勞動':'← 傳產勞動','',0,16,'end');
    if(!ag)tx(0,fx(0),'Px 上漲後','hi',22,10);else tx(L,fy(L),'價格下跌後','hi',-6,36,'end');
    cap=ag?'農產品價格下跌，農業 VMPL 下移，勞動流向工業（E₀→E₁）。農地、畜牧技能帶不走，所以損失集中在農民。'
          :'Px 上漲，AI 的 VMPL 上移，勞動從傳產流向 AI（E₀→E₁）。工資 w 上升，但漲幅小於 Px。AI 特定資本得利，傳產特定資本受損。';
  }
  return`<figure class="fig"><svg viewBox="0 0 320 222" role="img" aria-label="${cap}"><defs><marker id="ah" viewBox="0 0 8 8" refX="14" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0l8 4-8 4z"/></marker><marker id="ah2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0l8 4-8 4z"/></marker></defs><path class="axis" d="M42 14V192H${k==='sf'||k==='agri'?280:312}"/>${s}<text x="42" y="10">${ax[1]}</text><text x="${/sf|agri|box/.test(k)?42:312}" y="208" text-anchor="${/sf|agri|box/.test(k)?'start':'end'}">${ax[0]}</text></svg><figcaption>${cap}</figcaption></figure>`;
}
console.assert(T.every(t=>t.k!=='p'||fig(t.n,t.m)),'每塊產業都要有模型圖');

function land(i){
  const p=cur(),t=T[i],me=S.turn;
  render();
  if(t.k==='p'){
    const o=S.own[i];
    if(o==null){SFX.card();return quiz(i)}
    if(o===me){log(`${p.n} 回到自己的「${t.n}」。`);return end()}
    const r=t.r*(full(o,t.g)?2:1);
    SFX.card();return quiz(i,{o,r});
  }
  if(t.k==='card'){
    if(S.di>=S.deck.length){S.deck=shuffle([...C.keys()]);S.di=0}
    const c=C[S.deck[S.di++]],before=p.cash,res=c.f(p);
    SFX.card();setTimeout(()=>{if(p.cash>before)SFX.coin();else if(p.cash<before)SFX.pay()},350);
    log(`${p.n} 抽到「${c.t}」：${res.txt}`);render();
    return modal({kick:t.n,title:c.t,html:`<p>${c.d}</p><p><span class="model">${c.m}</span></p><p class="res">${res.txt}</p>${fig(c.t)}`,acts:[{t:'繼續',fn:res.then||end}]});
  }
  if(t.k==='tax'){pay(p,t.a);SFX.pay();log(`${p.n} 繳納${t.n} ${t.a}，存入公庫。`);render();return modal({kick:'繳稅格',title:`${t.n} $${t.a}`,html:`<p>關稅與罰款進入公庫，停在「自由貿易區」的隊伍可以領走。</p><p><span class="model">貿易利得</span></p><p>關稅讓國內價格偏離國際價格，交換利得因此縮小。</p>${fig('關稅效果')}`,acts:[{t:'繼續',fn:end}]})}
  if(t.k==='ftz'){const g=S.pot;add(p,g);S.pot=0;if(g)SFX.coin();log(`${p.n} 停在自由貿易區，領走公庫 ${g}。`);render();return modal({kick:'角落格',title:'自由貿易區',html:`<p>零關稅！你領走公庫裡累積的 $${g}。</p>`,acts:[{t:'繼續',fn:end}]})}
  if(t.k==='go2j'){log(`${p.n} 遭 301 調查，前往海關扣留。`);return modal({kick:'角落格',title:'遭到 301 調查',html:'<p>你的貨物被送往海關扣留，下回合暫停一次。</p><p>美國 USTR 在 2026 年 11 月提議，以「結構性產能過剩」為由對 14 個經濟體課 301 關稅，台灣也在名單上。</p>',acts:[{t:'前往海關',fn:()=>{close();jail(p);SFX.jail();render();setTimeout(end,700)}}]})}
  log(t.k==='jail'?`${p.n} 路過海關，只是參觀。`:`${p.n} 停在出口起點。`);
  end();
}

/* 出題：同一格的題目輪流出，選項每次打亂；rent 有值代表踩到別隊的產業 */
function quiz(i,rent){
  const t=T[i],pool=[t,...(X[i]||[])],n=S.qi[i]??Math.floor(Math.random()*pool.length),x=pool[n%pool.length];
  S.qi[i]=n+1;
  const ord=shuffle(x.o.map((_,j)=>j));
  if(!rent)return buzz(i,x,ord);
  const kick=`${G[t.g][0]} · ${esc(S.players[rent.o].n)} 的地盤${full(rent.o,t.g)?' · 整組同色，過路費加倍':''}`;
  modal({band:G[t.g][1],kick,title:t.n,html:`<p><span class="model">${x.m}</span></p><p class="q">過路費 $${rent.r}，答對減半：${x.q}</p>`,opts:ord.map(j=>({t:x.o[j],fn:()=>answerRent(i,x,j,rent)}))});
}
const solve=x=>`<p class="res good">正確答案：${x.o[x.a]}</p><p>${x.e}</p>${fig(x.n,x.f,x.m)}`;
function answerRent(i,x,j,{o,r}){
  const t=T[i],p=cur(),q=S.players[o],ok=j===x.a,fee=ok?Math.ceil(r/2):r;
  (ok?SFX.good:SFX.bad)();setTimeout(SFX.pay,450);
  add(p,-fee);add(q,fee);log(`${p.n} ${ok?'答對，過路費減半，':'答錯，'}付給 ${q.n} ${fee}（${t.n}）。`);render();
  modal({band:G[t.g][1],kick:`付給 ${esc(q.n)}`,title:ok?`答對了！只付 $${fee}`:`答錯了，付 $${fee}`,html:solve(x),acts:[{t:'繼續',fn:end}]});
}
/* 搶答：由主持人點選最先舉手的隊伍。left 是還沒被答錯的選項，tried 是答過的隊伍 */
function buzz(i,x,left,tried=[],wrong){
  const t=T[i],band=G[t.g][1],can=S.players.map((q,k)=>k).filter(k=>!S.players[k].out&&!tried.includes(k)&&k!==S.cool),rest=S.players[S.cool];
  const none=()=>{S.cool=null;modal({band,kick:t.n,title:'公布答案',html:(wrong?`<p class="bad">「${wrong}」不是正確答案。</p>`:'')+solve(x)+'<p>這塊產業還沒有人買下。</p>',acts:[{t:'繼續',fn:end}]})};
  if(!can.length||left.length<2)return none();
  modal({band,kick:`${G[t.g][0]} · 售價 $${t.p} · 過路費 $${t.r}`,title:wrong?'答錯了，繼續搶！':`搶答：${t.n}`,
    html:`${wrong?`<p class="bad">「${wrong}」不是正確答案。</p>`:''}<p><span class="model">${x.m}</span></p><p class="q">${x.q}</p><ul class="pick">${left.map(j=>`<li>${x.o[j]}</li>`).join('')}</ul><p>最先舉手的是哪一隊？搶對可以買下，搶錯扣 50。${rest&&!rest.out?`<br>${esc(rest.n)} 上一題剛搶對，這題休息。`:''}</p>`,
    acts:[...can.map(k=>({t:pawnf(k)+esc(S.players[k].n),fn:()=>pick(i,x,left,tried,k)})),{t:'沒人搶答',ghost:1,fn:none}]});
  $('dlgt').tabIndex=-1;$('dlgt').focus(); // 焦點不放在任何一隊，避免誤按空白鍵替第一隊搶答
}
function pick(i,x,left,tried,k){
  const t=T[i],q=S.players[k],band=G[t.g][1];
  modal({band,kick:`${esc(q.n)} 搶答 · 答對可買下，答錯 −50`,title:t.n,html:`<p><span class="model">${x.m}</span></p><p class="q">${x.q}</p>`,opts:left.map(j=>({t:x.o[j],fn:()=>{
    const ok=j===x.a;(ok?SFX.good:SFX.bad)();
    if(!ok){add(q,-50);log(`${q.n} 搶答失敗 −50（${t.n}）。`);render();return buzz(i,x,left.filter(n=>n!==j),[...tried,k],x.o[j])}
    S.cool=k;log(`${q.n} 搶答成功（${t.n}）。`);
    const can=q.cash>=t.p,buy=()=>{close();add(q,-t.p);S.own[i]=k;SFX.build();log(`${q.n} 以 ${t.p} 買下「${t.n}」。`);render();setTimeout(end,700)};
    modal({band,kick:t.n,title:`${esc(q.n)} 答對了！`,html:solve(x)+(can?'':'<p class="bad">現金不足，這次買不起。</p>'),acts:can?[{t:`買下（$${t.p}）`,fn:buy},{t:'先不買',ghost:1,fn:end}]:[{t:'繼續',fn:end}]});
  }}))});
}

function end(){
  close();
  S.players.forEach((q,j)=>{if(!q.out&&q.cash<0){q.out=1;T.forEach((t,i)=>{if(S.own[i]===j)delete S.own[i]});log(`${q.n} 資金不足，宣告破產！產業釋出。`)}});
  if(S.players.filter(q=>!q.out).length<=1)return over();
  next();
}
function next(){
  S.fresh=0; // fresh：新一輪剛開始，各隊走的次數相同
  do{S.turn=(S.turn+1)%S.players.length;if(S.turn===(S.first??0))S.fresh=1}while(S.players[S.turn].out);
  if(S.left===0&&S.fresh)return over();
  busy=0;render();save();$('roll')?.focus({preventScroll:true});
}
function over(){
  S.phase='over';busy=0;saved=null;store();render();SFX.win();
  const r=S.players.map((q,k)=>({q,k,w:q.out?-1:worth(q,k)})).sort((a,b)=>b.w-a.w);
  modal({kick:'遊戲結束',title:`${esc(r[0].q.n)} 獲勝！`,html:`<p>以「現金＋持有產業售價」計算總資產：</p><ol class="rank">${r.map(x=>`<li>${pawnf(x.k)}${esc(x.q.n)}<span class="cash">${x.w<0?'破產':'$'+x.w}</span></li>`).join('')}</ol><p>回顧：貿易的總量通常是正的，但分配才是新聞裡吵架的地方。</p>`,acts:[{t:'再玩一局',fn:setup},{t:'看棋盤',ghost:1,fn:close}]});
}

function setup(){
  S={phase:'setup',view:S.view||{d3:1,rz:0,snd:1}};busy=0;render();
  const old=loadSave();
  const names=['第一隊','第二隊','第三隊','第四隊'];
  const draw=()=>modal({kick:'國貿模型桌遊 · 2026 時事版',title:'貿易風雲',html:`<p>擲骰繞行世界貿易航線，搶答國貿模型題目，答對才能買下產業，抽時事卡看看 AI、關稅與自由貿易協定如何改變你的資金。</p><p><b>幾隊一起玩？</b></p><div class="cnt">${[2,3,4].map(n=>`<button data-n="${n}" class="${n===setupN?'sel':''}" aria-pressed="${n===setupN}">${n} 隊</button>`).join('')}</div><p><b>玩多久？</b></p><div class="cnt">${[15,20,30,0].map(m=>`<button data-m="${m}" class="${m===setupM?'sel':''}" aria-pressed="${m===setupM}">${m?m+' 分鐘':'不限時'}</button>`).join('')}</div><div class="names">${[...Array(setupN)].map((_,i)=>`<label>${pawnf(i)}<input id="nm${i}" maxlength="12" value="${esc($('nm'+i)?.value||names[i])}" aria-label="第 ${i+1} 隊名稱"></label>`).join('')}</div>`,acts:[{t:'開始遊戲',fn:start},...(old?[{t:'繼續上一局',ghost:1,fn:()=>resume(old)}]:[])]});
  $('dlg').onclick=e=>{const b=e.target.closest('[data-n]');if(b){setupN=+b.dataset.n;SFX.click();draw()}const m=e.target.closest('[data-m]');if(m){setupM=+m.dataset.m;SFX.click();draw()}};
  draw();
}
function resume(d){
  $('dlg').onclick=null;S={...d,view:d.view||S.view,qi:d.qi||{}};busy=0;
  close();$('board').innerHTML='';render();save();$('roll')?.focus({preventScroll:true});
}
function start(){
  const ps=[...Array(setupN)].map((_,i)=>({n:($('nm'+i).value.trim()||`第 ${i+1} 隊`).slice(0,12),cash:1500,pos:0,jail:0,out:0}));
  $('dlg').onclick=null;
  const first=Math.floor(Math.random()*ps.length);
  S={phase:'play',view:S.view,players:ps,own:{},turn:first,first,fresh:1,cool:null,pot:0,log:[`遊戲開始！抽籤由 ${ps[first].n} 先走。每隊起始資金 1500。`],deck:shuffle([...C.keys()]),di:0,dice:[3,4],qi:{},left:setupM?setupM*60:null};
  close();$('board').innerHTML='';render();save();intro();SFX.good();$('roll')?.focus({preventScroll:true});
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
  const idle=!busy&&$('ov').hidden;
  if(b.dataset.act==='end'&&S.phase==='play'&&idle)S.fresh||S.left===0?confirmDo('現在結算排名？',S.fresh?'每隊走的次數相同，可以直接結算。這一局會結束，無法再繼續。':'這一輪還沒打完，前面的隊伍會多走一次。確定要立刻結算？','結算',over):confirmDo('打完這一輪就結算？','等每一隊都走過相同次數，再自動公布排名。','最後一輪',()=>{S.left=0;log('最後一輪！打完就結算。');close();render();save()});
  if(b.dataset.act==='setup'&&idle)S.phase==='play'?confirmDo('確定要重新開始？','目前這一局的資金和產業都會清掉。','重新開始',()=>{saved=null;store();setup()}):setup();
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
const boot=d=>{if(d&&d.phase==='play'&&d.players){S=d;S.view=S.view||{d3:1,rz:0,snd:1};S.qi=S.qi||{};busy=0;render()}else setup()};
window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{});
}
