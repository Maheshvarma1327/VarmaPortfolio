const hero=document.querySelector('main'),draw=document.getElementById('draw');
const motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(!location.hash)hero.classList.add('ready');
draw.onclick=()=>{
 draw.disabled=true;draw.classList.add('drawing');
 setTimeout(()=>{hero.className='opened';hero.querySelector('.primary').focus({preventScroll:true})},motion?1250:0)
};
let start=null;
draw.onpointerdown=e=>{if(draw.disabled)return;start=e.clientX;draw.setPointerCapture(e.pointerId)};
draw.onpointermove=e=>{if(start===null)return;let dx=Math.abs(e.clientX-start);draw.classList.add('drag');draw.style.setProperty('--pull',Math.min(95,dx/draw.offsetWidth*160)+'%')};
draw.onpointerup=e=>{if(start!==null&&Math.abs(e.clientX-start)>24)draw.click();draw.onpointercancel()};draw.onpointercancel=()=>{start=null;draw.classList.remove('drag')};
if(motion){
const bg=document.createElement('div'),canvas=document.createElement('canvas'),pause=document.createElement('button'),c=canvas.getContext('2d');
bg.className='scenery';hero.prepend(bg);canvas.id='wind';canvas.setAttribute('aria-hidden','true');document.body.append(canvas);pause.id='pause';pause.textContent='Pause FX';hero.querySelector('.bottom').insertBefore(pause,hero.querySelector('.bottom div'));
let w,h,t=0,last=0,x=0,y=0,px=0,py=0,playing=true;
function size(){w=innerWidth;h=innerHeight;const d=Math.min(devicePixelRatio,1.5);canvas.width=w*d;canvas.height=h*d;c.setTransform(d,0,0,d,0,0)}
size();addEventListener('resize',size);
const petals=Array.from({length:65},()=>[Math.random(),Math.random(),Math.random(),Math.random()*6]);
const projects=document.querySelector('#projects'),rows=[...document.querySelectorAll('details')],portrait=document.querySelector('#about img');
const clamp=a=>Math.min(1,Math.max(0,a));
addEventListener('pointermove',e=>{x=e.clientX/w-.5;y=e.clientY/h-.5});
function scrollArt(){
let top=projects.getBoundingClientRect().top;
projects.style.setProperty('--stroke',clamp((h-top)/(.65*h)));
projects.style.setProperty('--offset',Math.max(-65,Math.min(65,top*.12))+'px');
rows.forEach((row,i)=>{let a=clamp((h-row.getBoundingClientRect().top)/(.3*h));row.style.transform='translateX('+((i%2?1:-1)*(1-a)*80)+'px)';row.style.opacity=.3+.7*a});
let p=clamp((h-portrait.getBoundingClientRect().top)/(.65*h));portrait.style.clipPath='inset(0 0 '+(100-p*100)+'% 0)';
}
addEventListener('scroll',scrollArt,{passive:true});scrollArt();
function frame(now){
if(!playing)return;
t+=Math.min(50,now-last)/1000;last=now;px+=(x-px)*.045;py+=(y-py)*.045;
c.clearRect(0,0,w,h);
let sy=scrollY;
if(sy<hero.offsetHeight){
bg.style.transform='translate('+(-px*24)+'px,'+(sy*.08-py*16)+'px) scale('+(1.09+.035*Math.sin(t*.42)+sy/h*.13)+')';
c.save();c.translate(0,-sy);
for(let i=0;i<6;i++){
c.save();c.translate(w*((i*.32+t*.034)%1.6-.3),h*(.55+.056*i));c.scale(w*.44,h*.085);let g=c.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,'#fff8e2a1');g.addColorStop(1,'#fff8e200');c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore()}
for(let i=0;i<8;i++){
let bx=w*(1.22-(t*.067)%1.65)+i*24,by=h*.28+Math.abs(i-4)*11+Math.sin(t*1.7+i)*8;
let wing=Math.sin(t*5+i*1.8)*7;c.strokeStyle='#251c19bb';c.lineWidth=1.6;c.beginPath();c.moveTo(bx-9,by-wing);c.quadraticCurveTo(bx-3,by-3,bx,by);c.quadraticCurveTo(bx+4,by-4,bx+9,by-wing);c.stroke()}
c.restore()}
for(let [a,b,z,f] of petals){
let X=(a+t*(.046+.05*z))%1*(w+100)-50+Math.sin(t*2+f)*25,Y=(b+t*(.053+.04*z))%1*(h+80)-40+Math.sin(t+f)*17;
c.save();c.translate(X,Y);c.rotate(f+t*(1+z));c.scale((.4+z)*(.5+w/2600),.3+Math.abs(Math.cos(t*2+f))*.65);c.globalAlpha=(sy>h*.6?.28:.8)*(.5+z*.5);c.fillStyle=z>.6?'#ba3023':'#e78272';c.beginPath();c.moveTo(-10,0);c.bezierCurveTo(-4,-7,5,-6,9,-2);c.lineTo(6,0);c.lineTo(9,1);c.bezierCurveTo(6,6,-5,5,-10,0);c.fill();c.restore()}
requestAnimationFrame(frame)}
pause.onclick=()=>{playing=!playing;pause.textContent=playing?'Pause FX':'Play FX';if(playing)requestAnimationFrame(frame);else c.clearRect(0,0,w,h)};
requestAnimationFrame(frame)
}
