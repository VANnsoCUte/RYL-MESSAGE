const env=document.getElementById('env'),letter=document.getElementById('letter'),c=document.getElementById('sky'),x=c.getContext('2d');
let parts=[],started=false;
const openAt=new Date(2027,0,1).getTime(),hint=document.getElementById('hint');
let timer;
function tick(){
  const left=Math.ceil((openAt-Date.now())/1000),locked=left>0;
  env.classList.toggle('locked',locked);env.setAttribute('aria-disabled',locked);
  if(!locked){hint.textContent='Tap the envelope to open';clearInterval(timer);return}
  const d=Math.floor(left/86400),two=n=>String(n).padStart(2,'0');
  hint.textContent=`Opens in ${d?d+'d ':''}${two(Math.floor(left/3600)%24)}h ${two(Math.floor(left/60)%60)}m ${two(left%60)}s`;
}
timer=setInterval(tick,1000);tick();
for(let i=0;i<60;i++){const s=document.createElement('i');s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*78}%;animation-delay:${Math.random()*2.4}s`;document.querySelector('.bg').appendChild(s)}
function size(){c.width=innerWidth;c.height=innerHeight}
size();addEventListener('resize',size);
function burst(){
  const bx=Math.random()*c.width,by=Math.random()*c.height*.6+30,h=Math.random()*360;
  for(let i=0;i<70;i++){const a=i/70*6.283,s=Math.random()*3.5+1;parts.push({x:bx,y:by,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,h})}
}
function draw(){
  x.clearRect(0,0,c.width,c.height);
  parts=parts.filter(p=>p.l>0);
  for(const p of parts){
    x.strokeStyle=`hsla(${p.h},95%,68%,${p.l})`;x.lineWidth=2.5;
    x.beginPath();x.moveTo(p.x,p.y);x.lineTo(p.x-p.vx*3,p.y-p.vy*3);x.stroke();
    p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.985;p.vy*=.985;p.l-=.012;
  }
  requestAnimationFrame(draw);
}
env.onclick=()=>{
  if(env.classList.contains('open')||Date.now()<openAt)return;
  env.classList.add('open');
  if(!started&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    started=true;
    draw();burst();setTimeout(burst,300);setInterval(()=>{if(!document.hidden)burst()},700);
  }
  setTimeout(()=>{document.body.classList.add('done');letter.classList.add('show');letter.focus({preventScroll:true})},1500);
};
document.getElementById('close').onclick=()=>{
  letter.classList.remove('show');document.body.classList.remove('done');scrollTo(0,0);
  setTimeout(()=>{env.classList.remove('open');env.focus({preventScroll:true})},100);
};
