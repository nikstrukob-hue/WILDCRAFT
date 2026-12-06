/* WILDCRAFT shop: data, rules and UI. Prices are examples; the project owner sets the real ones. */
(()=>{
'use strict';
let TEST=/[?&]testpay=1/.test(location.search),fl='all',q='',msg='';
const SD={
ru:{shop:'Магазин',all:'Все',free:'Бесплатные',c:'За Wild Coins',g:'За Wild Gems',sp:'Специальные предложения',r:'Редкие',l:'Легендарные',q:'Поиск',buy:'Купить',own:'Куплено',nw:'Сначала создайте мир',low:'Не хватает',soon:'Оплата не подключена',test:'ТЕСТОВЫЙ РЕЖИМ: деньги не списываются',once:'один раз на сохранение',ok:'Готово! Предметы выданы',bonus:'бонус',rar:['Обычный','Необычный','Редкий','Эпический','Легендарный']},
en:{shop:'Shop',all:'All',free:'Free',c:'For Wild Coins',g:'For Wild Gems',sp:'Special offers',r:'Rare',l:'Legendary',q:'Search',buy:'Buy',own:'Owned',nw:'Create a world first',low:'Not enough',soon:'Payment not connected',test:'TEST MODE: no money is charged',once:'once per save',ok:'Done! Items added',bonus:'bonus',rar:['Common','Uncommon','Rare','Epic','Legendary']}};
for(const c in LOC){const f=LOC[c].s.split('|');SD[c]=Object.fromEntries(KEY_S.map((k,i)=>[k,f[i]]));SD[c].rar=f.slice(KEY_S.length)}
const L=`Стартовый|Starter|🎒|wsb
Новичка|Beginner|🌱|wsfa
Выживания|Survival|🏕|bmeh
Лесной|Forest|🌲|wbhl
Каменный|Stone|⛰|spl
Следопыта|Pathfinder|🧭|bmfp
Строителя|Builder|🔨|wsl
Охотника|Hunter|🏹|mhdb
Шахтёра|Miner|⛏|sipe
Костровой|Campfire|🔥|wse
Лагерный|Camp|⛺|wble
Пустынный|Desert|🏜|fbsp
Снежный|Snow|❄|hmre
Джунглей|Jungle|🌴|wfbm
Воина|Warrior|⚔|dihr
Кожевника|Tanner|🦌|hfmr
Кузнеца|Smith|⚒|siap
Сокровищ|Treasure|💰|cisb
Болотный|Swamp|🐸|fbhm
Вулканический|Volcanic|🌋|sipc
Кристальный|Crystal|🔷|csie
Разведчика|Scout|🔭|bmpe
Редкий|Rare|🟦|cisd
Тёмного леса|Dark Forest|🌑|whmr
Руин|Ruins|🏛|sicp
Большой охоты|Big Hunt|🦅|mhdr
Лесоруба|Lumberjack|🪓|wafl
Алхимика|Alchemist|⚗|bfmc
Крепости|Fortress|🏰|swlr
Рыцаря|Knight|🛡|ckr
Горный|Mountain|🏔|sipa
Странника|Wanderer|🗺|bmhe
Мастера|Master|🎓|ipdr
Эпический|Epic|🟪|ckri
Теней|Shadow|🌘|dhrc
Королевский|Royal|👑|ckrd
Древний|Ancient|🗿|cipr
Драконий|Dragon|🐉|ckdi
Огненный|Blaze|☄|ckrp
Громовой|Thunder|⚡|cdri
Лунный|Moon|🌙|ckhr
Звёздный|Star|⭐|ckpi
Штормовой|Storm|🌪|cdrp
Морской|Ocean|🌊|cbfr
Легендарный|Legendary|🟨|ckrd
Мифический|Mythic|🔮|ckri
Бессмертных|Immortal|♾|ckrh
Титана|Titan|🗡|ckdp
Феникса|Phoenix|🦚|ckrb
Лесного бога|Forest God|🧚|ckrw
Короля пещер|Cave King|🦇|ckrs
Хранителя|Guardian|🐺|ckrm
Императорский|Imperial|🏯|ckrf
Вселенский|Cosmic|🌌|ckre
Ультимативный|Ultimate|🏆|ckrdpia`.split('\n').map(s=>s.split('|'));
const IM={w:'wood',s:'stone',i:'iron',f:'fiber',c:'crys',b:'berry',m:'meat',h:'hide',a:'axe',p:'pick',d:'sword',k:'csw',r:'arm',l:'wall',e:'fire'};
const qty=(c,r)=>'apdkr'.includes(c)?1:c=='l'?6+3*r:c=='e'?1+r:c=='c'?2+2*r:8+8*r;
const PK=L.map(([ru,en,ic,cd],k)=>{const r=k/11|0;return{k,ru,en,ic,r,cur:k<33?'c':'g',once:!k||k%5==4,
price:k<11?(k?15+k*10:0):k<22?150+(k-11)*25:k<33?400+(k-22)*50:k<44?25+(k-33)*10:150+(k-44)*40,it:[...cd].map(c=>[IM[c],qty(c,r)])}});
const GP=[['Small','Малый',80,0,.99],['Starter','Стартовый',220,20,2.99],['Medium','Средний',480,60,5.99],['Large','Большой',1000,150,11.99],['Mega','Мега',2200,400,24.99],['Ultimate','Максимальный',5000,1200,49.99],['Special','Особый',1000,500,9.99,1]]
.map(([en,ru,n,b,usd,o],j)=>({k:'g'+j,gem:1,ic:'💠',en,ru,n,b,usd,r:3,once:!!o}));
const ALL=[...PK,...GP],s2=k=>SD[lang][k]||SD.en[k]||k;
function info(p){const own=p.once&&PR.own[p.k];
if(p.gem)return{nm:lang=='ru'?'Wild Gems: '+p.ru:p.en+' Gems Pack',ct:p.n+' Wild Gems'+(p.b?' + '+p.b+' '+s2('bonus'):''),pr:'$'+p.usd,lb:own?s2('own'):TEST?s2('buy'):s2('soon'),dis:own||!TEST};
const w=p.cur=='c'?PR.coins:PR.gems;
return{nm:lang=='ru'?'Набор: '+p.ru:p.en+' Pack',ct:p.it.map(([k,n])=>(EMO[k]||'')+' '+t(k)+' ×'+n).join(', '),pr:p.price?p.price+(p.cur=='c'?' 🪙':' 💎'):s2('free'),lb:own?s2('own'):w<p.price?s2('low'):s2('buy'),dis:own||w<p.price}}
const vis=p=>(fl=='all'||(p.gem?fl=='sp'&&p.once:fl=='free'&&!p.price||fl=='c'&&p.cur=='c'&&p.price>0||fl=='g'&&p.cur=='g'||fl=='sp'&&p.once||fl=='r'&&(p.r==2||p.r==3)||fl=='l'&&p.r==4))&&(info(p).nm+info(p).ct).toLowerCase().includes(q);
const card=p=>{const x=info(p);return'<div class="cd r'+p.r+'"><div class="ic">'+p.ic+'</div><b>'+x.nm+'</b>'+(p.gem?'':'<small>'+s2('rar')[p.r]+'</small>')+'<p>'+x.ct+(p.once?' · '+s2('once'):'')+'</p><div>'+x.pr+'</div><button data-k="'+p.k+'"'+(x.dis?' disabled':'')+'>'+x.lb+'</button></div>'};
function rg(){$('sg').innerHTML=ALL.filter(vis).map(card).join('');$('sw').textContent='🪙 '+PR.coins+'  💎 '+PR.gems+(msg?' · '+msg:'')}
function buy(k){const p=ALL.find(x=>x.k==k);if(!p||p.once&&PR.own[p.k])return;msg='';
if(p.gem){if(!TEST)return;PR.gems+=p.n+p.b;PR.ord=(PR.ord||[]).concat({id:p.k,t:Date.now(),test:1}).slice(-50)}
else if(!P)msg=s2('nw');
else{const c=p.cur=='c'?'coins':'gems';if(PR[c]<p.price)return;PR[c]-=p.price;p.it.forEach(([a,n])=>add(a,n))}
if(!msg){if(p.once)PR.own[p.k]=1;msg=s2('ok');sv();snd(660,.2,'triangle')}rg()}
function open(){let o=document.getElementById('sh');
if(!o){o=document.createElement('div');o.id='sh';o.className='ov';o.innerHTML='<div id="sb"><button id="sx">✕</button><b id="st"></b><select id="sf"></select><input id="sq"><span id="sw"></span></div><div id="ss"></div><div id="sg"></div>';document.body.appendChild(o);
$('sx').onclick=()=>o.classList.add('h');$('sf').onchange=e=>{fl=e.target.value;rg()};$('sq').oninput=e=>{q=e.target.value.toLowerCase();rg()};$('sg').onclick=e=>{const b=e.target.closest('button[data-k]');if(b)buy(b.dataset.k)}}
o.classList.remove('h');$('st').textContent=s2('shop');$('sq').placeholder=s2('q');
$('sf').innerHTML=['all','free','c','g','sp','r','l'].map(k=>'<option value="'+k+'"'+(k==fl?' selected':'')+'>'+s2(k)+'</option>').join('');$('ss').textContent=TEST?s2('test'):'';msg='';rg()}
document.head.appendChild(Object.assign(document.createElement('style'),{textContent:'#sh{justify-content:flex-start;overflow:auto;z-index:6;align-items:stretch;text-align:left}#sb{display:flex;gap:8px;flex-wrap:wrap;align-items:center;position:sticky;top:0;background:#07110bf2;padding:8px;z-index:1}#ss{color:#ffb347;padding:0 8px}#sg{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;padding:8px}.cd{background:#1b140e;border:2px solid #6b5a3a;border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:4px}.cd button,#sx{min-width:0}.r1{border-color:#4fae5a}.r2{border-color:#3a8fd2}.r3{border-color:#a45ad8}.r4{border-color:#f0b23a}.ic{font-size:34px}#sh select,#sh input{font:inherit;padding:6px;border-radius:8px}'}));
$('bs').onclick=()=>{aud();open()};
window.SHOP={open,buy,ALL,setTest:v=>{TEST=v}};
})();
