const $=id=>document.getElementById(id);
// name, colour1, colour2, text, accent, decoration, frame
const THEMES=[['Royal Gold','#2b1a05','#6b4a12','#fff3d0','#ffd36b','♛',0],['Romantic Pink','#8e1e55','#ff7eb3','#fff','#ffe0ec','heart',1],['Friendship Purple','#2d0f66','#8a4fff','#fff','#ffd36b','★',2],['Cute Pastel','#ffd9ec','#cdeaff','#4a2a5a','#d63384','✿',1],['Luxury Black and Gold','#000','#1c1608','#f5e6b8','#d4af37','◆',0],['Fireworks Celebration','#050a30','#31135e','#fff','#ff9f43','✺',2],['Floral Wishes','#fdf1e7','#f6c6c6','#4b2e39','#b8456b','❀',3],['Minimal Modern','#f4f4f8','#fff','#161632','#6c4cff','—',3],['Neon Party','#0a0020','#2a0050','#e9fdff','#39ffd0','▲',2],['Galaxy Theme','#020111','#3a2a7a','#fff','#9bd1ff','✦',1],['Family Blessings','#7a2e0e','#e08a3c','#fff8ea','#ffe39b','heart',0],['Elegant White','#fff','#eee8dd','#333','#a8842c','❦',0],['Ocean Dream','#012a4a','#2a9d8f','#fff','#caf0f8','●',1],['Sunrise Hope','#ff7b54','#ffd56f','#3b1d0f','#8a1c4a','✹',2],['Emerald Night','#021f18','#0b6e4f','#f0fff8','#f4d58d','✧',3]];
let theme=0;
function wrap(c,text,y,w,lh){let l='';for(const word of text.split(' ')){if(c.measureText(l+word).width>w&&l){c.fillText(l,540,y);y+=lh;l=''}l+=word+' '}c.fillText(l,540,y);return y+lh}
function heart(c,x,y){c.beginPath();c.moveTo(x,y+16);c.bezierCurveTo(x-34,y-8,x-14,y-34,x,y-14);c.bezierCurveTo(x+14,y-34,x+34,y-8,x,y+16);c.fill()}
function drawCard(to,from,text,cv=$('card'),th=theme){const c=cv.getContext('2d'),[,a,b,fg,ac,deco,fr]=THEMES[th]||THEMES[0];
const g=c.createLinearGradient(0,0,fr%2?1080:0,1350);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,1080,1350);
c.textAlign='center';c.fillStyle=ac;c.strokeStyle=ac;c.lineWidth=6;
if(fr==0){c.strokeRect(40,40,1000,1270);c.lineWidth=2;c.strokeRect(62,62,956,1226)}else if(fr==1){c.beginPath();c.arc(540,270,230,0,7);c.stroke()}else if(fr==3){c.fillRect(0,0,1080,24);c.fillRect(0,1326,1080,24)}
c.font='44px serif';for(let i=0;i<28;i++){const x=i%2?100+(i*137)%120:860+(i*89)%120;{const px=fr==2?(i*263)%1000+40:x,py=110+i*43;deco=='heart'?heart(c,px,py-10):c.fillText(deco,px,py)}}
c.font='bold 70px Georgia';c.fillText('Happy New Year',540,230);c.font='bold 170px Georgia';c.fillText('2027',540,390);
c.fillStyle=fg;c.font='bold 64px Georgia';let y=wrap(c,'Dear '+to+',',580,760,76);c.font='46px Georgia';wrap(c,text,y+30,720,68);
c.fillStyle=ac;c.font='italic 48px Georgia';wrap(c,'With Love, '+from,1150,800,60)}
