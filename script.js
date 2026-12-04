const $=s=>document.querySelector(s);
const flower=(c,n=8)=>`<svg viewBox="-50 -50 100 100">${Array.from({length:n},(_,i)=>`<ellipse rx="11" ry="25" cy="-24" transform="rotate(${i*360/n})" fill="${c}" fill-opacity=".92"/>`).join('')}<circle r="12" fill="#f0bd4f"/><circle r="5" fill="#9b5a00"/></svg>`;

const photos=[
 {f:"photo1.png",c:"Lights on, hair flip",a:"Shristi flipping her hair in front of fairy lights"},
 {f:"photo2.png",c:"Black and gold night",a:"Shristi at her birthday setup with balloons and cake"},
 {f:"photo4.png",c:"Queen of the cocoon",a:"Shristi sitting in a woven pod chair"},
 {f:"photo3.png",c:"A rose for the birthday girl",a:"Shristi smiling and holding a red rose"},
 {f:"photo6.png",c:"Blue hour",a:"Shristi in a blue dress with fairy lights"},
 {f:"photo5.png",c:"Looking up",a:"Shristi in a maroon top against a grey wall"}];
const wishes=["May this year be as bright as the lights you stand under.","May every plan you make turn out better than you pictured.","May you laugh so much your cheeks hurt.","May the people you love always be a call away.","May your big dreams find the right doors.","And may there always be cake."];

/* name letters */
$('#name').innerHTML=[..."Shristi"].map((c,i)=>`<span style="--i:${i}" aria-hidden="true">${c}</span>`).join('');

/* polaroids */
let cur=0;const lb=$('#lb');
function show(i){cur=(i+photos.length)%photos.length;$('#lbi').src='images/'+photos[cur].f;$('#lbi').alt=photos[cur].a;$('#lbc').innerHTML=photos[cur].c+'<br><small style="font-family:var(--sans);font-size:.95rem;color:var(--cream);opacity:.8">'+wishes[cur]+'</small>'}
$('#story').innerHTML=photos.map((p,i)=>`<article class="row${i%2?' rev':''}"><button class="ph s${i%3}" data-i="${i}" aria-label="Open photo: ${p.c}"><img src="images/${p.f}" alt="${p.a}"><i class="fl">${flower(['#ff8fb1','#f0bd4f','#ffd1df'][i%3],8)}</i></button><div class="tx"><h3>${p.c}</h3><p>${wishes[i]}</p></div></article>`).join('');
const ci=[[0,'big'],[1,''],[3,'wide'],[2,''],[4,'big'],[5,'']];
$('#mos').innerHTML=ci.map(([i,k])=>`<figure class="${k}" data-i="${i}"><img src="images/${photos[i].f}" alt="${photos[i].a}"><figcaption>${photos[i].c}</figcaption></figure>`).join('');
const rz=[[2,'Your smile','It lights up every room.'],[3,'Your grace','Even a rose looks lucky near you.'],[5,'Your style','Blue hour never looked better.'],[4,'Your joy','Always the happiest in the pod.']];
$('#rs').innerHTML=rz.map(([i,h,t])=>`<div class="rc"><img src="images/${photos[i].f}" alt="${photos[i].a}"><div><b>${h}</b><p>${t}</p></div></div>`).join('');
document.querySelectorAll('.mos figure').forEach(f=>f.onclick=()=>{show(+f.dataset.i);lb.classList.add('on');$('#lb .x').focus()});
document.querySelectorAll('.ph').forEach(b=>b.onclick=()=>{show(+b.dataset.i);lb.classList.add('on');$('#lb .x').focus()});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.25});
document.querySelectorAll('.row').forEach(r=>io.observe(r));
$('#lb .x').onclick=()=>lb.classList.remove('on');$('#lb .p').onclick=()=>show(cur-1);$('#lb .nx').onclick=()=>show(cur+1);
lb.onclick=e=>{if(e.target===lb)lb.classList.remove('on')};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')lb.classList.remove('on');if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1)});

/* spotlight + hero parallax */
addEventListener('pointermove',e=>{document.body.style.setProperty('--mx',e.clientX+'px');document.body.style.setProperty('--my',e.clientY+'px');
  $('.collage').style.transform=`translate(${(e.clientX/innerWidth-.5)*-14}px,${(e.clientY/innerHeight-.5)*-10}px)`});

/* confetti */
const cv=$('#cf'),cx=cv.getContext('2d');let parts=[],on=false;
const fit=()=>{cv.width=innerWidth;cv.height=innerHeight};fit();addEventListener('resize',fit);
function burst(x=innerWidth/2,y=innerHeight*.45,n=140,cols=['#ff8fb1','#ffd1df','#fff4dc','#f0bd4f','#e0457b']){
  for(let i=0;i<n;i++)parts.push({x,y,vx:(Math.random()-.5)*14,vy:-Math.random()*13-2,s:Math.random()*7+4,r:Math.random()*6,c:cols[i%cols.length]});
  if(!on){on=true;loop()}}
function loop(){cx.clearRect(0,0,cv.width,cv.height);
  parts.forEach(p=>{p.vy+=.28;p.x+=p.vx;p.y+=p.vy;p.r+=.2;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.beginPath();cx.ellipse(0,0,p.s*.9,p.s*.45,0,0,7);cx.fill();cx.restore()});
  parts=parts.filter(p=>p.y<cv.height+20);parts.length?requestAnimationFrame(loop):(on=false,cx.clearRect(0,0,cv.width,cv.height))}

/* falling petals + spinning flowers around the hero */
const pc=['#ff8fb1','#ffd1df','#e0457b','#fff4dc'];
$('#petals').innerHTML=Array.from({length:22},()=>`<i style="left:${Math.random()*100}%;background:${pc[Math.random()*4|0]};--d:${9+Math.random()*9}s;--dl:${-Math.random()*14}s;--sw:${Math.random()*160-80}px"></i>`).join('');

/* candle + lantern */
const cake=$('#cake');
cake.querySelector('button').onclick=()=>{if(cake.classList.contains('out'))return;cake.classList.add('out');burst();
  $('#hint').textContent='Wish made! May it all come true. ✨';
  ['Happy Birthday','Shristi','Make it magic','Keep shining','Cake time!'].forEach((t,i)=>setTimeout(()=>{const l=document.createElement('div');l.className='lan';l.textContent=t;l.style.left=(8+i*17)+'%';l.style.setProperty('--sw',(Math.random()*80-40)+'px');document.body.appendChild(l);setTimeout(()=>l.remove(),11500)},i*500))};

/* loader */
const bc=['#ff8fb1','#f0bd4f','#e0457b','#fff4dc','#7a5cff','#ffd1df'];
$('#lbal').innerHTML=Array.from({length:16},(_,i)=>`<i class="lbal" style="left:${3+i*6}%;background:${bc[i%6]};--d:${6+Math.random()*5}s;--dl:${-Math.random()*8}s;--sw:${Math.random()*50-25}px"></i>`).join('');
const msgs=["Blowing up balloons…","Hanging the lights…","Lighting the candles…","Almost time…"];
const imgs=[...document.images];let loaded=0,shown=0;const tick=()=>loaded++;
imgs.forEach(i=>{i.loading='eager';i.complete?tick():(i.onload=tick,i.onerror=tick)});
const t0=Date.now();
const iv=setInterval(()=>{
  const target=Math.min(loaded/imgs.length,Math.min((Date.now()-t0)/3400,1))*100;
  shown+=(target-shown)*.2;const p=Math.min(100,Math.round(shown+(target>=99.5?1:0)));
  $('#n').textContent=p+'%';$('#bar').style.width=p+'%';
  $('#msg').textContent=msgs[Math.min(3,Math.floor(p/26))];
  if(p>=100){clearInterval(iv);$('#msg').textContent="Let's party! 🎉";
    setTimeout(()=>{$('#loader').classList.add('open');document.body.classList.remove('loading');setTimeout(burst,900);startMusic()},800)}
},60);

/* music: put your song next to index.html and name it a.mp3 */
const bgm=$('#bgm'),mb=$('#music');
const ui=()=>{mb.textContent=bgm.paused?'🔇':'🎵';mb.classList.toggle('on',!bgm.paused);mb.setAttribute('aria-label',bgm.paused?'Play music':'Pause music')};
bgm.addEventListener('canplay',()=>{mb.hidden=false;ui()});
bgm.addEventListener('play',ui);bgm.addEventListener('pause',ui);
mb.onclick=()=>{bgm.paused?bgm.play().catch(()=>{}):bgm.pause()};
function startMusic(){bgm.play().catch(()=>addEventListener('pointerdown',()=>bgm.play().catch(()=>{}),{once:true}))}
