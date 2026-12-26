const sky=document.getElementById('sky'),sx=sky.getContext('2d'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
let parts=[],stars=[];
function sizeSky(){sky.width=innerWidth;sky.height=innerHeight;stars=Array.from({length:90},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.6+.3}))}
addEventListener('resize',sizeSky);sizeSky();
function burst(x=Math.random()*sky.width,y=Math.random()*sky.height*.6){if(calm)return;const h=[45,320,265,190][Math.random()*4|0];for(let i=0;i<60;i++){const a=Math.random()*7,s=Math.random()*4+1;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:70,c:`hsl(${h},100%,68%)`})}}
const confetti=()=>{if(!calm)for(let i=0;i<70;i++){const e=document.createElement("i");e.className="confetti";e.style.cssText=`left:${Math.random()*100}%;background:hsl(${Math.random()*360},100%,68%);animation-delay:${Math.random()*1.5}s`;document.body.append(e);setTimeout(()=>e.remove(),6000)}for(let i=0;i<4;i++)setTimeout(()=>burst(),i*180)};
function frame(t){sx.clearRect(0,0,sky.width,sky.height);
stars.forEach((s,i)=>{if(!calm){s.y-=s.r*.08;if(s.y<0)s.y=sky.height}sx.globalAlpha=calm?.6:.4+.5*Math.abs(Math.sin(t/900+i));sx.fillStyle=i%4?'#fff':'#ffd36b';sx.beginPath();sx.arc(s.x,s.y,s.r,0,7);sx.fill()});
parts=parts.filter(p=>p.life-->0);parts.forEach(p=>{p.x+=p.vx;p.y+=p.vy;p.vy+=.04;sx.globalAlpha=p.life/70;sx.fillStyle=p.c;sx.fillRect(p.x,p.y,3,3)});
if(!calm)requestAnimationFrame(frame)}
requestAnimationFrame(frame);setInterval(()=>{if(!document.hidden)burst()},1600);
