/* Trilha do Saber · Tela de entrada com a Lumi.
   1) A Lumi pergunta "Como você está hoje?" (uma vez por dia; a resposta fica só no aparelho).
   2) A "senha" é uma continha sempre diferente, com teclado de números. Depois de 2 erros aparece uma dica com bolinhas.
   3) Segunda opção: "🔑 Senha do papai" = o PIN da área dos pais (S.config.pin); dá para entrar no app ou ir direto à área dos pais.
   A tela volta quando o app é aberto de novo ou depois de 15 minutos fora dele (nunca no meio de uma lição). */
const TRAVA_MIN=15;
let TRAVA={etapa:null,q:null,buf:'',erros:0,pin:'',pinOk:false};
const travaOk=()=>{try{return !!sessionStorage.getItem('travaOk')}catch(e){return true}};
const travaLibera=()=>{try{sessionStorage.setItem('travaOk',String(Date.now()))}catch(e){}};
function travaConta(){
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1));let q;
  do{const t=Math.random();
    if(t<.45){const a=r(2,12),b=r(1,Math.min(9,20-a));q={a,b,op:'+',res:a+b,fala:`${a} mais ${b}`}}
    else if(t<.85){const a=r(5,20),b=r(1,Math.min(9,a-1));q={a,b,op:'−',res:a-b,fala:`${a} menos ${b}`}}
    else{const a=r(2,10);q={a,b:a,op:'+',res:2*a,fala:`${a} mais ${a}`}}
  }while(TRAVA.q&&TRAVA.q.a===q.a&&TRAVA.q.b===q.b&&TRAVA.q.op===q.op);
  return q}
function travaDica(q){const bola=(n,cor)=>`<span style="color:${cor};letter-spacing:2px">${'●'.repeat(n)}</span>`;
  return q.op==='+'?`${bola(q.a,'#7C4DFF')} <b>+</b> ${bola(q.b,'#E91E63')}`
    :`${bola(q.a-q.b,'#7C4DFF')}<span style="color:#bbb;letter-spacing:2px;text-decoration:line-through">${'●'.repeat(q.b)}</span>`}
function travaHTML(){
  const humor=LS.get('lumiHumor:'+today(),null),nome=typeof lumiNome==='function'?lumiNome():'';
  let fala='',corpo='';
  const teclado=(act,ok)=>`<div class="keys" style="max-width:320px;margin:0 auto">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-act="${act}" data-arg="${n}">${n}</button>`).join('')}<button data-act="${act}" data-arg="del" aria-label="Apagar">⌫</button><button data-act="${act}" data-arg="0">0</button>${ok||'<span></span>'}</div>`;
  if(TRAVA.etapa==='humor'){
    fala=lumiSaudacao().replace('!',comNome('@n!'))+' Como você está hoje?';
    corpo=`<div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center">${Object.entries(LUMI_HUMOR).map(([k,[e,t]])=>`<button class="btn" data-act="travahumor" data-arg="${k}" style="font-size:20px">${e} ${t}</button>`).join('')}</div>`}
  else if(TRAVA.etapa==='resposta'){
    fala=comNome(LUMI_HUMOR[humor][2]);corpo=`<button class="btn okb" data-act="travaconta" style="font-size:22px">Continuar ➜</button>`}
  else if(TRAVA.etapa==='conta'){const q=TRAVA.q;
    fala=(TRAVA.erros?'Quase! Tente de novo. ':comNome(humor?'Para entrar@n, resolva a senha:':'Oi@n! Para entrar, resolva a senha:'))+` Quanto é ${q.fala}?`;
    corpo=`<div style="font-size:46px;font-weight:900;margin:4px 0">${q.a} ${q.op} ${q.b} = <span id="trava-buf" style="display:inline-block;min-width:70px;border-bottom:4px solid #F7A8CB;color:#C2185B">${TRAVA.buf||'?'}</span></div>
      ${TRAVA.erros>=2?`<div style="font-size:24px;margin:4px 0 8px">${travaDica(q)}</div><small class="muted">Dica: conte as bolinhas!</small>`:''}
      ${teclado('travak')}`}
  else if(TRAVA.etapa==='pin'){
    fala=TRAVA.pinOk?'Senha do papai certa! Para onde vamos?':'Senha do papai: digite os 4 números.';
    corpo=TRAVA.pinOk?`<div class="row" style="gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn okb" data-act="travaentra">📚 Entrar no app</button><button class="btn" data-act="travapais">👨 Área dos pais</button></div>`
      :`<div class="dots" id="trava-dots" style="justify-content:center">${[0,1,2,3].map(i=>`<i class="${i<TRAVA.pin.length?'f':''}"></i>`).join('')}</div>${teclado('travapk')}`}
  TRAVA.fala=fala;
  return `<div class="card col trava" style="max-width:560px;margin:24px auto;gap:14px;align-items:center;text-align:center;background:linear-gradient(160deg,#F3EEFF,#FFEAF3)">
    <button class="av" data-act="travafala" aria-label="Tocar na ${ROBO_NOME} para ouvir" style="cursor:pointer;padding:6px;border:3px solid #F7A8CB;border-radius:50%;background:rgba(255,255,255,.6);line-height:0;animation:roboBob 2.4s ease-in-out infinite,lumiAnel 2.4s ease-out infinite">${roboImg(130)}</button>
    <div class="balao" style="background:#fff;border-radius:18px;padding:12px 16px;font-size:21px;font-weight:800;color:var(--ink);box-shadow:0 2px 0 rgba(29,40,70,.08)">${esc(fala)}</div>
    ${corpo}
    ${TRAVA.etapa==='pin'?(TRAVA.pinOk?'':`<button class="btn small ghost" data-act="travavolta">⬅ Voltar</button>`)
      :(S.config.pin?`<button class="btn small ghost" data-act="travapin" style="margin-top:6px">🔑 Senha do papai</button>`:'')}
  </div>`}
function renderTrava(falar){S.view='trava';if(!TRAVA.etapa)TRAVA.etapa=LS.get('lumiHumor:'+today(),null)?'conta':'humor';
  if(TRAVA.etapa==='conta'&&!TRAVA.q)TRAVA.q=travaConta();
  app.innerHTML=travaHTML();window.scrollTo(0,0);
  if(falar!==false&&S.config.autoRead!==false)setTimeout(()=>{if(S.view==='trava')roboFala(TRAVA.fala)},500)}
function travaPula(){const av=document.querySelector('.trava .av');if(av){av.classList.remove('pula');void av.offsetWidth;av.classList.add('pula')}}
function travaEntrar(){travaLibera();TRAVA={etapa:null,q:null,buf:'',erros:0,pin:'',pinOk:false};S.view='map';renderMap()}
const _renderMapTrava=renderMap;
renderMap=function(){if(!travaOk()){renderTrava();return}return _renderMapTrava.apply(this,arguments)};
Object.assign(ACT,{
  travafala(){roboFala(TRAVA.fala);travaPula()},
  travahumor(k){if(!LUMI_HUMOR[k])return;LS.set('lumiHumor:'+today(),k);LS.set('roboFalou','humor|'+today());TRAVA.etapa='resposta';renderTrava()},
  travaconta(){TRAVA.etapa='conta';TRAVA.q=travaConta();TRAVA.buf='';TRAVA.erros=0;renderTrava()},
  travak(d){if(TRAVA.etapa!=='conta')return;const q=TRAVA.q,alvo=String(q.res);
    if(d==='del'){TRAVA.buf=TRAVA.buf.slice(0,-1)}else if(TRAVA.buf.length<2)TRAVA.buf+=d;
    const b=document.getElementById('trava-buf');if(b)b.textContent=TRAVA.buf||'?';
    if(TRAVA.buf.length>=alvo.length&&d!=='del'){
      if(TRAVA.buf===alvo){if(typeof bip==='function')try{bip('ok')}catch(e){}
        if(typeof confetti==='function')confetti();roboFala(comNome(`Isso@n! ${q.fala} é ${q.res}. Pode entrar!`));setTimeout(travaEntrar,900)}
      else{TRAVA.erros++;TRAVA.buf='';if(b){b.classList.add('shake');setTimeout(()=>renderTrava(),450)}else renderTrava()}}},
  travapin(){TRAVA.voltar=TRAVA.etapa;TRAVA.etapa='pin';TRAVA.pin='';TRAVA.pinOk=false;renderTrava()},
  travavolta(){TRAVA.etapa=TRAVA.voltar||'conta';if(TRAVA.etapa==='conta'&&!TRAVA.q)TRAVA.q=travaConta();renderTrava(false)},
  travapk(d){if(TRAVA.pinOk)return;if(d==='del')TRAVA.pin=TRAVA.pin.slice(0,-1);else if(TRAVA.pin.length<4)TRAVA.pin+=d;
    document.querySelectorAll('#trava-dots i').forEach((e,i)=>e.classList.toggle('f',i<TRAVA.pin.length));
    if(TRAVA.pin.length===4){if(TRAVA.pin===String(S.config.pin)){TRAVA.pinOk=true;renderTrava()}
      else{const dd=document.getElementById('trava-dots');if(dd)dd.classList.add('shake');setTimeout(()=>{TRAVA.pin='';renderTrava(false)},400)}}},
  travaentra(){travaEntrar()},
  travapais(){travaLibera();TRAVA={etapa:null,q:null,buf:'',erros:0,pin:'',pinOk:false};renderParent();try{sincronizar(true)}catch(e){}},
});
/* volta a pedir a senha depois de 15 minutos fora do app (só fora das lições) */
let travaSaiu=0;
document.addEventListener('visibilitychange',()=>{
  if(document.visibilityState==='hidden'){travaSaiu=Date.now();return}
  if(travaSaiu&&Date.now()-travaSaiu>TRAVA_MIN*60000&&!(R&&S.session)&&S.view!=='parent'&&S.view!=='pin'){
    try{sessionStorage.removeItem('travaOk')}catch(e){}TRAVA={etapa:null,q:null,buf:'',erros:0,pin:'',pinOk:false};
    if(S.view==='map'||(S.view==='jogo'&&typeof JG!=='undefined'&&!JG)||(S.view==='fotos'&&typeof FOTO_ATUAL!=='undefined'&&!FOTO_ATUAL))renderMap()}
  travaSaiu=0});
if(!travaOk()&&!(R&&S.session))renderTrava();
