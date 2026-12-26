function toast(m){const t=$('toast');t.textContent=m;t.style.display='block';clearTimeout(t.h);t.h=setTimeout(()=>t.style.display='none',3500)}
async function copy(text){try{await navigator.clipboard.writeText(text)}catch{const a=document.createElement('textarea');a.value=text;document.body.append(a);a.select();document.execCommand('copy');a.remove()}toast('Copied!')}
const greetingLink=d=>location.href.split(/[?#]/)[0]+'?'+new URLSearchParams(d);
async function share(text,url){if(navigator.share){try{await navigator.share(url?{text,url}:{text})}catch{}}else copy(url?text+'\n'+url:text)}
