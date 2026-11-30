/* Trilha do Saber · Animações que ensinam.
   1) Slides animados: no conteúdo, um slide com v:'<div class="anim" data-anim="..."></div>' vira uma animação.
      data-anim: 'cubos10' (10 cubinhos viram uma dezena), 'centena' (cubinhos → dezena → 10 dezenas → placa de 100),
      'sapo' (data-a = início, data-b = quantos pulos, negativo volta), 'relogio' (data-seq="3:00,3:30,7:15").
      Toca sozinha, sem voz, quando o slide aparece; o botão "▶ Ver e ouvir" repete com a voz contando.
   2) "🔢 Contar comigo": nos slides com 3 a 15 figuras iguais, conta uma a uma com a voz.
   3) As figuras das perguntas aparecem uma depois da outra, e cada acerto solta estrelinhas. */
const ANI_NUM=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze'];
const aniWait=ms=>new Promise(r=>setTimeout(r,ms));
let ANI_TOKEN=0;   // cancela a animação anterior quando a tela muda
const aniVivo=(el,tk)=>tk===ANI_TOKEN&&el.isConnected;
if(!document.getElementById('anima-css'))document.head.insertAdjacentHTML('beforeend',`<style id="anima-css">
.anim{display:flex;flex-direction:column;align-items:center;gap:10px;width:min(580px,86vw);margin:0 auto}
.anim .palco{min-height:150px;width:100%;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px;position:relative}
.anim .lbl{font-size:30px;font-weight:900;margin-left:12px}
.anim .cubo{width:18px;height:18px;background:var(--one,#FFB020);border-radius:4px;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
.anim .bar{display:flex;flex-direction:column;gap:2px;padding:3px;background:var(--ten);border-radius:6px;transition:transform .6s ease,opacity .4s}
.anim .bar i{display:block;width:16px;height:11px;background:var(--ten-cell);border-radius:2px}
.anim .placa{width:110px;height:110px;border:4px solid var(--ten);border-radius:8px;background-color:var(--ten-cell);background-image:linear-gradient(var(--ten) 1px,transparent 1px),linear-gradient(90deg,var(--ten) 1px,transparent 1px);background-size:10.2px 10.2px;background-position:-1px -1px}
.anim .reta{position:relative;height:140px;width:min(560px,84vw)}
.anim .reta .linha{position:absolute;left:4%;right:4%;bottom:34px;height:4px;background:var(--ink);border-radius:2px}
.anim .reta .n{position:absolute;bottom:0;transform:translateX(-50%);font-weight:900;font-size:18px;width:34px;text-align:center}
.anim .reta .n::before{content:'';position:absolute;left:50%;top:-14px;width:3px;height:12px;background:var(--ink);transform:translateX(-50%)}
.anim .reta .n.on{color:var(--pri)}
.anim .sapo{position:absolute;bottom:40px;width:54px;height:54px;transform:translateX(-50%);transition:left .55s ease}
.anim .sapo.pula{animation:aniHop .55s ease}
.anim .rel{width:180px;height:180px}.anim .ptr{transition:transform 1.4s cubic-bezier(.5,0,.3,1);transform-origin:100px 100px}
.anim .hora{font-size:40px;font-weight:900;margin-left:14px}
.aniPop{animation:aniPop .45s cubic-bezier(.3,1.6,.5,1) both}
.visual img.fig3d.cont{outline:3px solid var(--pri);outline-offset:2px;border-radius:8px}
.aniBurst{position:fixed;width:34px;height:34px;pointer-events:none;z-index:50;animation:aniBurst .9s ease-out forwards}
@keyframes aniPop{0%{transform:scale(0)}100%{transform:scale(1)}}
@keyframes aniHop{0%,100%{margin-bottom:0}50%{margin-bottom:44px}}
@keyframes aniBurst{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--dx),var(--dy)) scale(1);opacity:0}}
@media (prefers-reduced-motion:reduce){.aniPop,.anim .sapo.pula,.aniBurst{animation:none!important}.anim .ptr,.anim .sapo{transition:none!important}}
</style>`);
const aniFala=(t,voz)=>{if(voz)speak(t)};
const aniBtn=(el,f)=>{let b=el.querySelector(':scope>.aniRep');if(!b){b=document.createElement('button');b.className='btn small ghost aniRep';b.type='button';b.textContent='▶ Ver e ouvir';el.appendChild(b)}b.onclick=()=>f(true)};
/* --- cubinhos, dezena e centena --- */
async function aniCubos(el,voz,ate100){const tk=++ANI_TOKEN,p=el.querySelector('.palco');p.innerHTML='';
  const col=document.createElement('div');col.style.cssText='display:flex;gap:6px;flex-wrap:wrap;justify-content:center;max-width:300px';p.appendChild(col);
  for(let i=0;i<10;i++){if(!aniVivo(el,tk))return;const c=document.createElement('div');c.className='cubo aniPop';col.appendChild(c);aniFala(ANI_NUM[i+1],voz);await aniWait(voz?650:220)}
  await aniWait(300);if(!aniVivo(el,tk))return;col.className='bar aniPop';col.style.cssText='';col.innerHTML='<i></i>'.repeat(10);
  p.insertAdjacentHTML('beforeend','<span class="lbl">= 10</span>');aniFala('Dez cubinhos formam uma dezena!',voz);await aniWait(voz?2400:1300);
  if(!ate100||!aniVivo(el,tk))return;p.innerHTML='';const row=document.createElement('div');row.style.cssText='display:flex;gap:6px;align-items:flex-end';p.appendChild(row);
  for(let i=0;i<10;i++){if(!aniVivo(el,tk))return;const b=document.createElement('div');b.className='bar aniPop';b.innerHTML='<i></i>'.repeat(10);row.appendChild(b);aniFala(['dez','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa','cem'][i],voz);await aniWait(voz?650:170)}
  await aniWait(500);if(!aniVivo(el,tk))return;row.querySelectorAll('.bar').forEach((b,i)=>{b.style.transform=`translateX(${(4.5-i)*22}px)`;b.style.opacity='0'});await aniWait(650);
  if(!aniVivo(el,tk))return;p.innerHTML='<div class="placa aniPop"></div><span class="lbl">= 100</span>';aniFala('Dez dezenas formam uma centena: cem!',voz)}
/* --- sapinho na reta --- */
async function aniSapo(el,voz){const tk=++ANI_TOKEN,a=Number(el.dataset.a||4),b=Number(el.dataset.b||3),fim=a+b,lo=Math.max(0,Math.min(a,fim)-2),hi=lo+10,pos=i=>4+(i-lo)*(92/10);
  const p=el.querySelector('.palco');p.innerHTML=`<div class="reta"><div class="linha"></div>${Array.from({length:11},(_,k)=>`<span class="n" data-n="${lo+k}" style="left:${pos(lo+k)}%">${lo+k}</span>`).join('')}<img class="sapo" src="${typeof FIG_DIR!=='undefined'?FIG_DIR:'img/emoji/'}1f438.webp" alt="sapinho" style="left:${pos(a)}%"></div>`;
  const s=p.querySelector('.sapo'),marca=n=>{const e=p.querySelector(`.n[data-n="${n}"]`);if(e)e.classList.add('on')};marca(a);aniFala(`Começa no ${a}.`,voz);await aniWait(voz?1500:600);
  const passo=b>=0?1:-1;for(let k=1;k<=Math.abs(b);k++){if(!aniVivo(el,tk))return;s.classList.remove('pula');void s.offsetWidth;s.classList.add('pula');s.style.left=pos(a+passo*k)+'%';aniFala(ANI_NUM[k]||String(k),voz);await aniWait(voz?850:600);marca(a+passo*k)}
  if(aniVivo(el,tk))aniFala(b>=0?`${a} mais ${b} é ${fim}!`:`${a} menos ${-b} é ${fim}!`,voz)}
/* --- relógio --- */
async function aniRelogio(el,voz){const tk=++ANI_TOKEN,seq=String(el.dataset.seq||'3:00,3:30').split(',').map(x=>x.trim().split(':').map(Number));const p=el.querySelector('.palco');
  p.innerHTML=`<svg class="rel" viewBox="0 0 200 200" role="img" aria-label="Relógio"><circle cx="100" cy="100" r="92" fill="#fff" stroke="var(--ten)" stroke-width="8"/>${Array.from({length:12},(_,k)=>{const h=k+1,a=h*Math.PI/6;return `<text x="${100+72*Math.sin(a)}" y="${100-72*Math.cos(a)+7}" text-anchor="middle" font-size="20" font-weight="900" fill="#1D2846">${h}</text>`}).join('')}
    <line class="ptr ph" x1="100" y1="100" x2="100" y2="55" stroke="#1D2846" stroke-width="9" stroke-linecap="round"/><line class="ptr pm" x1="100" y1="100" x2="100" y2="28" stroke="#E91E63" stroke-width="6" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="#1D2846"/></svg><span class="hora">12:00</span>`;
  let volta=0;for(const [h,m] of seq){if(!aniVivo(el,tk))return;volta+=360;p.querySelector('.hora').textContent='…';p.querySelector('.pm').style.transform=`rotate(${volta+m*6}deg)`;p.querySelector('.ph').style.transform=`rotate(${h*30+m*.5}deg)`;
    await aniWait(1450);if(!aniVivo(el,tk))return;p.querySelector('.hora').textContent=`${h}:${String(m).padStart(2,'0')}`;
    aniFala(m===0?`${h} ${h===1?'hora':'horas'}: o ponteiro grande está no 12.`:m===30?`${h} e meia: o ponteiro grande está no 6.`:`${h} e ${m}.`,voz);await aniWait(voz?2600:1300)}}
const ANIMS={cubos10:(el,v)=>aniCubos(el,v,false),centena:(el,v)=>aniCubos(el,v,true),sapo:aniSapo,relogio:aniRelogio};
function aniIniciar(raiz){(raiz||document).querySelectorAll('.anim[data-anim]:not([data-ok])').forEach(el=>{const f=ANIMS[el.dataset.anim];if(!f)return;el.dataset.ok='1';
  el.innerHTML='<div class="palco"></div>';const roda=v=>f(el,v);aniBtn(el,roda);setTimeout(()=>{if(el.isConnected)roda(false)},350)})}
/* --- contar comigo (slides) --- */
async function aniContar(btn){const imgs=[...document.querySelectorAll('.qcard .visual img.fig3d')].filter(i=>i.alt===btn.dataset.alt);if(!imgs.length)return;const tk=++ANI_TOKEN;
  for(let i=0;i<imgs.length;i++){if(tk!==ANI_TOKEN||!imgs[i].isConnected)return;imgs[i].classList.add('cont');imgs[i].classList.remove('aniPop');void imgs[i].offsetWidth;imgs[i].classList.add('aniPop');speak(ANI_NUM[i+1]||String(i+1));await aniWait(800)}
  if(tk===ANI_TOKEN)speak(`São ${ANI_NUM[imgs.length]||imgs.length}!`);await aniWait(1500);imgs.forEach(i=>i.classList.remove('cont'))}
function aniPosRender(learn){requestAnimationFrame(()=>requestAnimationFrame(()=>{const v=document.querySelector('.qcard .visual');if(!v)return;aniIniciar(v);
  const imgs=[...v.querySelectorAll('img.fig3d')];if(imgs.length&&imgs.length<=20)imgs.forEach((im,i)=>{im.style.animationDelay=(i*70)+'ms';im.classList.add('aniPop')});
  if(!learn||v.querySelector('.anim'))return;const cont={};imgs.forEach(i=>cont[i.alt]=(cont[i.alt]||0)+1);const [alt,n]=Object.entries(cont).sort((a,b)=>b[1]-a[1])[0]||[];
  if(n>=3&&n<=15&&!document.querySelector('.aniContar')){const row=document.querySelector('.qcard .row:last-child');const b=document.createElement('button');b.className='btn ghost aniContar';b.type='button';b.dataset.alt=alt;b.textContent='🔢 Contar comigo';b.onclick=()=>aniContar(b);if(row)row.prepend(b)}}))}
const _renderLearnAni=renderLearn;renderLearn=function(){ANI_TOKEN++;_renderLearnAni.apply(this,arguments);aniPosRender(true)};
const _renderQAni=renderQ;renderQ=function(){ANI_TOKEN++;_renderQAni.apply(this,arguments);aniPosRender(false)};
/* --- estrelinhas a cada acerto --- */
function aniEstrelas(x,y){const pasta=typeof FIG_DIR!=='undefined'?FIG_DIR:'img/emoji/';for(let i=0;i<8;i++){const s=document.createElement('img');s.src=pasta+(i%2?'2b50':'2728')+'.webp';s.className='aniBurst';s.alt='';
  s.style.left=(x-17)+'px';s.style.top=(y-17)+'px';const a=Math.random()*Math.PI*2,r=60+Math.random()*60;s.style.setProperty('--dx',Math.cos(a)*r+'px');s.style.setProperty('--dy',Math.sin(a)*r+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),950)}}
const _handleAnswerAni=handleAnswer;handleAnswer=function(ok,given,type,optEl){_handleAnswerAni.apply(this,arguments);if(!ok)return;
  try{const el=optEl||document.querySelector('.numbox,.num-show,#fb')||document.querySelector('.qcard');const r=el.getBoundingClientRect();aniEstrelas(r.left+r.width/2,r.top+Math.min(r.height/2,60))}catch(e){}};
/* --- área dos pais: ligar/desligar as figuras 3D --- */
const _renderParentAni=renderParent;renderParent=function(){_renderParentAni.apply(this,arguments);if(S.view!=='parent')return;
  const on=LS.get('figuras3d',true)!==false,ref=document.getElementById('escsec')||document.getElementById('progano');
  const h=`<div class="sec"><h2>🎨 Visual</h2><div class="card row" style="gap:10px;align-items:center;flex-wrap:wrap"><span style="flex:1">Figuras 3D no lugar dos emojis (neste aparelho): <b>${on?'ligadas':'desligadas'}</b></span><button class="btn small ${on?'ghost':'okb'}" data-act="figtroca">${on?'Desligar':'Ligar'}</button></div></div>`;
  if(ref)ref.insertAdjacentHTML('afterend',h);else app.insertAdjacentHTML('beforeend',h)};
Object.assign(ACT,{figtroca(){LS.set('figuras3d',LS.get('figuras3d',true)===false);location.reload()}});
