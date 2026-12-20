/* Trilha do Saber · Escrita no caderno.
   O app orienta (instruções faladas, modelo, ditado pela voz e checklist), ela escreve à mão no caderno,
   toca em "Terminei! Chamar o papai" e o papai confere e aprova (ou pede para refazer) na área dos pais.
   Atividades em ESCRITA (conteudo.js), uma por vez, na ordem; a próxima abre no dia seguinte à aprovação.
   Registro na aba Diario: id escrita-<id da atividade>, tipo 'escrita', ref, status ('entregue' | 'ok' | 'refazer'), obs, entregueEm, okEm. */
const escLista=()=>typeof ESCRITA!=='undefined'?ESCRITA:[];
const escReg=id=>store.diario().find(r=>r.tipo==='escrita'&&r.ref===id)||null;
const escDia=ts=>ts?today(new Date(ts)):'';
function escAtual(){const L=escLista();let ultOk=null;
  for(let i=0;i<L.length;i++){const r=escReg(L[i].id);
    if(r&&r.status==='ok'){ultOk={e:L[i],r};continue}
    const espera=!r&&ultOk&&escDia(ultOk.r.okEm)===today();   // uma nova por dia: a próxima abre amanhã
    return {e:L[i],r,espera,ultOk,i}}
  return {fim:true,ultOk,i:L.length}}
function escMiniHTML(){const L=escLista();if(!L.length)return '';const a=escAtual();
  let sub,bt='';
  if(a.fim)sub='✅ Todas as atividades feitas! Logo chegam mais.';
  else if(a.espera)sub=`✅ O papai aprovou "${esc(a.ultOk.e.titulo)}"! Amanhã tem mais.`;
  else if(a.r&&a.r.status==='entregue')sub=`⏳ ${esc(a.e.titulo)}: esperando o papai conferir.`;
  else if(a.r&&a.r.status==='refazer')sub=`🔁 O papai pediu para refazer: ${esc(a.e.titulo)}${a.r.obs?' · '+esc(a.r.obs):''}`;
  else sub=`Hoje: ${esc(a.e.icone)} ${esc(a.e.titulo)}`;
  if(!a.fim&&!a.espera)bt=`<button class="btn small okb" data-act="escabrir" data-arg="${a.e.id}" style="align-self:center">Abrir</button>`;
  const feitas=L.filter(e=>(escReg(e.id)||{}).status==='ok').length;
  return `<div class="mini" id="esc-mini"><span class="ic">✍️</span><span style="flex:1"><b>Escrita no caderno</b><small>${sub}</small><small class="muted">${feitas} de ${L.length} aprovadas pelo papai</small></span>${bt}</div>`}
const _renderMapEsc=renderMap;
renderMap=function(){_renderMapEsc.apply(this,arguments);if(S.view!=='map')return;
  if(typeof emFerias==='function'&&emFerias())return;
  const c=app.querySelector('.cards2'),h=escMiniHTML();if(!c||!h)return;c.insertAdjacentHTML('afterbegin',h)};

/* ---- tela da atividade ---- */
function escFalaTxt(e){return e.pede+' '+e.passos.map((p,i)=>`Passo ${i+1}: ${p}`).join(' ')}
function renderEscrita(id){const e=escLista().find(x=>x.id===id);if(!e)return renderMap();S.view='escrita';
  const r=escReg(id),chk=LS.get('escChk:'+id,[]),st=r&&r.status;
  const modelo=e.tipo==='copia'?`<div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center">${e.modelo.map(w=>`<span style="font-size:30px;font-weight:800;background:#fff;border:2px dashed #D5DDEE;border-radius:12px;padding:6px 14px">${esc(w)}</span>`).join('')}</div>`
    :e.tipo==='ditado'?`<div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center">${e.ditado.map((_,i)=>`<button class="btn" data-act="escdit" data-arg="${i}" style="font-size:22px">🔊 ${e.ditado[0].includes(' ')?'Frase':'Palavra'} ${i+1}</button>`).join('')}</div><p class="muted" style="text-align:center;margin:4px 0 0">Toque para ouvir. Pode ouvir quantas vezes quiser!</p>`
    :e.modelo?`<div><b>Um exemplo:</b><div style="white-space:pre-line;background:#FFFDF2;border:2px dashed #F2D27A;border-radius:12px;padding:10px 14px;font-size:20px;margin-top:6px;font-family:inherit">${esc(e.modelo)}</div></div>`:'';
  app.innerHTML=`<div class="top"><button class="btn ghost small" data-act="home">⬅ Início</button><h1 class="hello" style="font-size:26px">✍️ Escrita no caderno</h1><div class="spacer"></div></div>
  <div class="card col" style="gap:14px;margin-top:10px">
    <div class="row" style="gap:10px;align-items:center"><span style="font-size:44px">${e.icone}</span><h2 style="margin:0;flex:1">${esc(e.titulo)}</h2><button class="speak" data-act="escfala" data-arg="${id}" aria-label="Ouvir as instruções">🔊</button></div>
    <p style="font-size:22px;font-weight:800;margin:0">${esc(e.pede)}</p>
    ${modelo}
    <div><b>Como fazer:</b><ol style="margin:6px 0 0;padding-left:24px;font-size:19px">${e.passos.map(p=>`<li style="margin:4px 0">${esc(p)}</li>`).join('')}</ol></div>
    <div><b>Antes de chamar o papai, confira:</b><div class="col" style="gap:6px;margin-top:6px">${e.confira.map((c,i)=>`<button class="mini" data-act="escchk" data-arg="${i}" style="text-align:left;padding:10px 12px"><span class="ic">${chk.includes(i)?'✅':'⬜'}</span><span>${esc(c)}</span></button>`).join('')}</div></div>
    ${st==='refazer'?`<div class="note" style="background:#FFF3E0;color:var(--ink)">🔁 O papai pediu para refazer${r.obs?': <b>'+esc(r.obs)+'</b>':'.'}</div>`:''}
    ${st==='entregue'?`<div class="note" style="background:#E8F5E9;color:var(--ink)">⏳ Você terminou! Agora mostre o caderno para o papai conferir.</div>`
      :st==='ok'?`<div class="note" style="background:#E8F5E9;color:var(--ink)">✅ O papai aprovou esta atividade!</div>`
      :`<button class="btn okb" data-act="escentregar" data-arg="${id}" style="font-size:22px">✅ Terminei! Chamar o papai</button>`}
  </div>`;window.scrollTo(0,0)}
let ESC_ID=null;

/* ---- área dos pais ---- */
function escParentHTML(){const L=escLista();if(!L.length)return '';const a=escAtual();
  const regs=L.map(e=>({e,r:escReg(e.id)})),feitas=regs.filter(x=>x.r&&x.r.status==='ok'),entregues=regs.filter(x=>x.r&&x.r.status==='entregue');
  const gab=e=>e.tipo==='ditado'?`<div><b>Gabarito do ditado:</b> ${e.ditado.map((w,i)=>`${i+1}. ${esc(w)}`).join(' · ')}</div>`:e.tipo==='copia'?`<div><b>Palavras:</b> ${e.modelo.map(esc).join(', ')}</div>`:'';
  const bloco=(e,r,titulo)=>`<div class="card col" style="gap:6px;background:#FAFBFF">
      <div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><b style="flex:1">${e.icone} ${esc(e.titulo)}</b><span class="pill mid">${esc(e.bncc)}</span>${titulo}</div>
      <small>${esc(e.pede)}</small>${gab(e)}<small><b>Confira:</b> ${e.confira.map(esc).join(' · ')}</small>
      <label for="esc-obs-${e.id}" class="muted" style="font-size:14px">Recado para ela (opcional)<input id="esc-obs-${e.id}" maxlength="120" placeholder="Ex.: capriche na letra B" value="${esc((r&&r.status==='refazer'&&r.obs)||'')}"></label>
      <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn small okb" data-act="escok" data-arg="${e.id}">✅ Aprovar</button><button class="btn small ghost" data-act="escrefazer" data-arg="${e.id}">🔁 Pedir para refazer</button></div></div>`;
  return `<div class="sec" id="escsec"><h2>✍️ Escrita no caderno</h2><div class="card col" style="gap:10px">
    <p style="margin:0">${feitas.length} de ${L.length} atividades aprovadas. ${entregues.length?`<b>${entregues.length} esperando você conferir.</b>`:'Nenhuma esperando conferência.'}</p>
    ${entregues.map(({e,r})=>bloco(e,r,`<span class="pill">entregue ${r.entregueEm?new Date(r.entregueEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):''}</span>`)).join('')}
    ${!a.fim&&!a.espera&&!(a.r&&a.r.status==='entregue')?`<details><summary style="cursor:pointer;font-weight:800">Atividade atual (ainda não entregue): ${esc(a.e.titulo)}</summary>${bloco(a.e,a.r,a.r&&a.r.status==='refazer'?'<span class="pill">refazendo</span>':'')}</details>`:''}
    ${a.espera?`<p class="muted" style="margin:0">A próxima (${esc(a.e.titulo)}) abre para ela amanhã.</p>`:''}
    ${feitas.length?`<details><summary style="cursor:pointer;font-weight:800">Aprovadas (${feitas.length})</summary><ul style="margin:6px 0 0;padding-left:20px">${feitas.slice().sort((x,y)=>(y.r.okEm||0)-(x.r.okEm||0)).map(({e,r})=>`<li>${e.icone} ${esc(e.titulo)} <span class="muted">· ${r.okEm?new Date(r.okEm).toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'}):''}</span></li>`).join('')}</ul></details>`:''}
    <p class="muted" style="font-size:14px;margin:0">Ela escreve no caderno seguindo a orientação do app. Aprove quando estiver bom; se pedir para refazer, o recado aparece para ela.</p>
  </div></div>`}
const _renderParentEsc=renderParent;
renderParent=function(){_renderParentEsc.apply(this,arguments);if(S.view!=='parent')return;
  const h=escParentHTML();if(!h)return;const ref=document.getElementById('progano')||app.querySelector('.pgrid');
  if(ref)ref.insertAdjacentHTML('afterend',h);else app.insertAdjacentHTML('beforeend',h)};

const escSalvar=(id,campos)=>{const r=escReg(id)||{};store.setDiario({...r,id:'escrita-'+id,tipo:'escrita',ref:id,data:today(),ts:Date.now(),...campos})};
const escRedrawParent=()=>{const y=window.scrollY;renderParent();window.scrollTo(0,y)};
Object.assign(ACT,{
  escabrir(id){ESC_ID=id;renderEscrita(id);const e=escLista().find(x=>x.id===id);if(e&&S.config.autoRead!==false)setTimeout(()=>{if(S.view==='escrita')speak(escFalaTxt(e))},400)},
  escfala(id){const e=escLista().find(x=>x.id===id);if(e)speak(escFalaTxt(e))},
  escdit(i){const e=escLista().find(x=>x.id===ESC_ID);if(!e)return;const w=e.ditado[Number(i)];if(!w)return;
    speak(w.includes(' ')?`Frase ${Number(i)+1}. ${w} ... ${w}`:`Palavra ${Number(i)+1}. ${w} ... ${w}`)},
  escchk(i){if(!ESC_ID)return;const k='escChk:'+ESC_ID,l=LS.get(k,[]),n=Number(i),j=l.indexOf(n);if(j<0)l.push(n);else l.splice(j,1);LS.set(k,l);renderEscrita(ESC_ID)},
  escentregar(id){escSalvar(id,{status:'entregue',entregueEm:Date.now()});if(typeof confetti==='function')confetti();
    speak(typeof comNome==='function'?comNome('Muito bem@n! Agora mostre o caderno para o papai conferir.'):'Muito bem! Agora mostre o caderno para o papai conferir.');renderEscrita(id)},
  escok(id){const o=document.getElementById('esc-obs-'+id);escSalvar(id,{status:'ok',okEm:Date.now(),obs:o?o.value.trim():''});toast('Escrita aprovada! ✅');escRedrawParent()},
  escrefazer(id){const o=document.getElementById('esc-obs-'+id);escSalvar(id,{status:'refazer',obs:o?o.value.trim():'',okEm:null});LS.set('escChk:'+id,[]);toast('Pedido para refazer enviado.');escRedrawParent()},
});
if(S.view==='map'&&!R&&typeof travaOk==='function'&&travaOk())renderMap();
