let ac,music;const AC=window.AudioContext||window.webkitAudioContext;
function tone(f,d=.3,v=.06,type='triangle'){if(!AC)return;ac=ac||new AC();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}
const chime=()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>tone(f),i*110));
function setMusic(on){clearInterval(music);music=null;const notes=[523,659,784,659,880,784,659,587,523,587,659,784,1047,784,659,587];let i=0;
if(on){const play=()=>{tone(notes[i%16],.5,.045);if(i%4==0)tone(notes[i%16]/4,1.2,.05,'sine');i++};play();music=setInterval(play,330)}
const b=document.getElementById('mute');$('muteText').textContent=on?'Mute music':'Play music';b.setAttribute('aria-pressed',on)}
function welcome(){if(!window.speechSynthesis)return;speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance("Welcome to 2027! A brand-new year filled with new dreams, endless opportunities, beautiful memories and happiness. Leave behind your worries, believe in yourself and get ready for an amazing journey. Happy New Year!"))}
