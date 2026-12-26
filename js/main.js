const opt=(el,list)=>{el.innerHTML='';list.forEach(v=>el.add(new Option(v,v)))};
opt($('rel'),Object.keys(RELS));opt($('cat'),Object.keys(CATS));
function fillMsgs(){opt($('msg'),CATS[$('cat').value].map(l=>l+' '+RELS[$('rel').value]))}
const data=()=>({from:$('from').value.trim(),to:$('to').value.trim(),msg:$('msg').value,theme});
const full=d=>`Happy New Year 2027, ${d.to}! ${d.msg} With Love, ${d.from}`;
function update(){const d=data();$('preview').textContent=d.msg;drawCard(d.to||'Friend',d.from||'Me',d.msg)}
['rel','cat'].forEach(i=>$(i).onchange=()=>{fillMsgs();update()});['from','to','msg'].forEach(i=>$(i).oninput=update);
THEMES.forEach((t,i)=>{const b=document.createElement('button');b.textContent=t[0];b.setAttribute('aria-pressed',i==0);b.onclick=()=>{theme=i;[...$('themes').children].forEach(x=>x.setAttribute('aria-pressed',x==b));update()};$('themes').append(b)});
fillMsgs();update();
document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>{const a=b.dataset.act,d=data();
if(a=='again'){const m=$('msg');m.selectedIndex=(m.selectedIndex+1)%10;update();return}
if(!d.from||!d.to){toast('Enter both names first.');return $(d.from?'to':'from').focus()}
if(a=='copy')copy(full(d));
if(a=='download')saveCard($('card'));
if(a=='whatsapp')open('https://wa.me/?text='+encodeURIComponent(full(d)+(location.protocol=='file:'?'':'\n'+greetingLink(d))),'_blank','noopener');
if(a=='share')share(full(d),location.protocol=='file:'?'':greetingLink(d));
if(a=='link'){copy(greetingLink(d));if(location.protocol=='file:')toast('Copied. Deploy the site so others can open this link.')}});
function saveCard(cv){cv.toBlob(blob=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='new-year-2027-card.png';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),10000)},'image/png');
if(matchMedia('(pointer:coarse)').matches){$('saver').querySelector('img').src=cv.toDataURL();$('saver').hidden=false}}
$('saver').querySelector('button').onclick=()=>$('saver').hidden=true;
const q=new URLSearchParams(location.search);
if(q.get('to')&&q.get('from')&&q.get('msg')){const d={from:q.get('from').slice(0,30),to:q.get('to').slice(0,30),msg:q.get('msg').slice(0,300),theme:+q.get('theme')||0};
const t=THEMES[d.theme]||THEMES[0],r=$('recipient');r.hidden=false;r.style.background=`linear-gradient(160deg,${t[1]},${t[2]})`;r.style.color=t[3];
$('rTitle').textContent='Happy New Year 2027, '+d.to+'!';$('rTitle').style.color=t[4];$('rFrom').textContent=d.from+' sent you a greeting';drawCard(d.to,d.from,d.msg,$('rCard'),d.theme);$('rCard').setAttribute('aria-label',full(d));$('rSave').onclick=()=>saveCard($('rCard'));
let n=0;const party=setInterval(()=>{burst();burst();if(++n%8==0)confetti();if(n>30)clearInterval(party)},400);
$('rOpen').onclick=()=>{$('rSurprise').textContent=pick(GIFTS);$('rSurprise').className='pop';setMusic(true);confetti();chime()};$('rShare').onclick=()=>share(full(d),location.href);confetti()}
Object.keys(GAMES).filter(k=>k!='timer').forEach((k,i)=>{const b=document.createElement('button');b.textContent=k;b.setAttribute('aria-pressed',i==0);b.onclick=()=>{clearInterval(GAMES.timer);[...$('tabs').children].forEach(x=>x.setAttribute('aria-pressed',x==b));GAMES[k]()};$('tabs').append(b)});
GAMES['Spin the Wheel']();
for(let i=1;i<=3;i++){const b=document.createElement('button');b.className='box';b.innerHTML='<i class="gift"></i>';b.setAttribute('aria-label','Open gift '+i);b.onclick=()=>{[...$('boxes').children].forEach(x=>x.classList.remove('open'));b.classList.add('open');$('giftOut').textContent=pick(GIFTS);$('giftOut').className='quote pop';confetti();chime()};$('boxes').append(b)}
$('future').onclick=()=>{$('futureOut').textContent=pick(FUTURE);burst()};
$('mute').onclick=()=>{setMusic(!music);if(!music)window.speechSynthesis?.cancel()};
$('enter').onclick=()=>{setMusic(true);welcome();confetti();$('wishes').scrollIntoView()};
// Big year: shows 2026 until the countdown ends, then 2027 (visitor's local time).
const yearNow=()=>Date.now()>=new Date(2027,0,1)?'2027':'2026';
let shownYear;
function rollYear(y){shownYear=y;$('year').setAttribute('aria-label',y);[...$('year').querySelectorAll('.reel')].forEach((r,i)=>r.style.transform=`translateY(-${10+ +y[i]}em)`)}
$('year').innerHTML='<i class="slot"><i class="reel">'.concat([...'01234567890123456789'].map(n=>`<i class="d">${n}</i>`).join(''),'</i></i>').repeat(4);
[...$('year').querySelectorAll('.reel')].forEach((r,i)=>r.style.transitionDelay=i*.15+'s');
setTimeout(()=>{rollYear(yearNow());setTimeout(()=>$('year').querySelectorAll('.reel').forEach(r=>r.style.transitionDelay='0s'),2600)},400);
function tick(){if(shownYear&&shownYear!=yearNow()){rollYear(yearNow());confetti()}let s=Math.floor((new Date(2027,0,1)-Date.now())/1000);if(s<=0){$('count').textContent='2027 is here!';return}$('count').innerHTML=[['Days',s/86400],['Hours',s/3600%24],['Minutes',s/60%60],['Seconds',s%60]].map(([n,v])=>`<div><b>${Math.floor(v)}</b>${n}</div>`).join('')}
tick();setInterval(tick,1000);
