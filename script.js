
function drawLines(){
const svg=document.getElementById('connections');
svg.innerHTML='';

const heart=document.querySelector('.heart-center').getBoundingClientRect();
const cx=heart.left+heart.width/2;
const cy=heart.top+heart.height/2;

document.querySelectorAll('.photo').forEach(p=>{
 const r=p.getBoundingClientRect();
 const px=r.left+r.width/2;
 const py=r.top+r.height/2;

 const line=document.createElementNS('http://www.w3.org/2000/svg','line');
 line.setAttribute('x1',cx);
 line.setAttribute('y1',cy);
 line.setAttribute('x2',px);
 line.setAttribute('y2',py);
 line.setAttribute('stroke','#FFD54F');
 line.setAttribute('stroke-width','3');
 svg.appendChild(line);
});
}

function particles(){
const box=document.getElementById('particles');
setInterval(()=>{
 const p=document.createElement('div');
 p.className='particle';
 p.innerHTML='✨';
 p.style.left=Math.random()*100+'vw';
 p.style.bottom='0';
 p.style.animationDuration=(3+Math.random()*4)+'s';
 box.appendChild(p);
 setTimeout(()=>p.remove(),7000);
},250);
}

window.addEventListener('load',()=>{
 drawLines();
 particles();
});
window.addEventListener('resize',drawLines);
