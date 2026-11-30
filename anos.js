/* Trilha do Saber · Progresso do ano (área dos pais) e etiqueta "3º ano" nas lições.
   O plano vem do próprio PLANO.md do site (seções "## Nº ano" → "### Matéria" → itens "- [x]" publicados / "- [ ]" a fazer).
   Lições de um ano seguinte levam o campo ano (ex.: ano:3) em conteudo.js; sem o campo, valem como 2º ano. */
const ANO_BASE=2;
let PLANO_TXT=LS.get('planoTxt','');
async function planoCarregar(){try{const r=await fetch('PLANO.md',{cache:'no-cache'});if(r.ok){const t=await r.text();if(t&&t!==PLANO_TXT){PLANO_TXT=t;LS.set('planoTxt',t);return true}}}catch(e){}return false}
function planoLer(){const anos={};let ano=null,mat=null;
  String(PLANO_TXT||'').split('\n').forEach(l=>{let m;
    if((m=l.match(/^##\s+(\d+)º ano/))){ano=Number(m[1]);mat=null;anos[ano]=anos[ano]||{};return}
    if(/^##\s/.test(l)){ano=null;mat=null;return}
    if(ano&&(m=l.match(/^###\s+(.+)/))){mat=m[1].trim();if(/^Memória/i.test(mat)){mat=null;return}anos[ano][mat]=anos[ano][mat]||{feitas:[],faltam:[]};return}
    if(ano&&mat&&(m=l.match(/^-\s*\[( |x)\]\s*(.+)/i))){const t=m[2].replace(/\s*·\s*lote.*$/i,'').trim();(m[1].toLowerCase()==='x'?anos[ano][mat].feitas:anos[ano][mat].faltam).push(t)}});
  return anos}
const anoDe=l=>Number((l&&l.ano)||ANO_BASE);
function planoSubj(nome){const n=nome.toLowerCase();return SUBJECTS.find(s=>n.startsWith(s.nome.toLowerCase()))||null}
function progressoAnoHTML(){
  const anos=planoLer(),plano=anos[ANO_BASE]||{},prox=anos[ANO_BASE+1]||{};
  const l3=LESSONS.filter(l=>anoDe(l)>ANO_BASE),feitasProx=Object.values(prox).flatMap(x=>x.feitas);
  const comecou=l3.length>0||feitasProx.length>0;
  const linhas=Object.entries(plano).map(([mat,v])=>{const tot=v.feitas.length+v.faltam.length;if(!tot)return '';
    const sb=planoSubj(mat),ls=sb?(sb.lessons||[]).filter(l=>anoDe(l)===ANO_BASE):[],conc=ls.filter(l=>((S.progress[l.id]||{}).stars||0)>=1).length;
    const pct=Math.round(v.feitas.length/tot*100);
    return `<tr><td>${sb?sb.ic+' ':''}${esc(mat.replace(/\s*\(.*\)$/,''))}</td>
      <td><div style="display:flex;align-items:center;gap:8px"><span class="bar" style="height:10px;flex:1;min-width:60px"><i style="width:${pct}%"></i></span><b style="white-space:nowrap">${v.feitas.length} de ${tot}</b></div>${v.faltam.length?`<small class="muted">Falta: ${esc(v.faltam.slice(0,2).join(' · '))}${v.faltam.length>2?` e mais ${v.faltam.length-2}`:''}</small>`:'<small style="color:var(--ok,#2e7d32);font-weight:800">✅ completo</small>'}</td>
      <td class="n">${ls.length?`${conc} de ${ls.length}`:'—'}</td></tr>`}).join('');
  const tot=Object.values(plano).reduce((a,v)=>a+v.feitas.length+v.faltam.length,0),pub=Object.values(plano).reduce((a,v)=>a+v.feitas.length,0);
  return `<div class="sec" id="progano"><h2>🎓 Progresso do ano</h2><div class="card col" style="gap:10px">
    ${comecou?`<div class="note" style="background:#E8F5E9;color:var(--ink)"><b>🎓 O ${ANO_BASE+1}º ano começou!</b> ${l3.length?`${l3.length} lição${l3.length>1?'ões':''} do ${ANO_BASE+1}º ano já publicada${l3.length>1?'s':''}, com a etiqueta "${ANO_BASE+1}º ano" na trilha dela.`:`Primeira lição: ${esc(feitasProx[0])}.`}</div>`
      :`<p style="margin:0">Ela está no conteúdo do <b>${ANO_BASE}º ano</b>${tot?`: ${pub} de ${tot} lições do plano já publicadas (${Math.round(pub/tot*100)}%)`:''}. Quando o ${ANO_BASE}º ano estiver quase completo, a rotina de domingo começa o ${ANO_BASE+1}º ano e este quadro avisa.</p>`}
    ${linhas?`<div class="tbl"><table><thead><tr><th>Matéria</th><th>Plano do ${ANO_BASE}º ano (publicadas)</th><th class="n">Ela concluiu</th></tr></thead><tbody>${linhas}</tbody></table></div>
      <p class="muted" style="font-size:14px;margin:0">"Publicadas" = lições do plano que já estão no app. "Ela concluiu" = lições do ${ANO_BASE}º ano com pelo menos 1 estrela. O plano segue a BNCC e é atualizado pela rotina de domingo.</p>`
      :'<p class="muted" style="margin:0">Carregando o plano…</p>'}
  </div></div>`}
/* quadro na área dos pais, logo depois dos números do topo */
const _renderParentAnos=renderParent;
renderParent=function(){_renderParentAnos.apply(this,arguments);if(S.view!=='parent')return;
  const pg=app.querySelector('.pgrid'),d=document.createElement('div');d.innerHTML=progressoAnoHTML();
  const el=d.firstElementChild;if(pg)pg.insertAdjacentElement('afterend',el);else app.appendChild(el);
  planoCarregar().then(mudou=>{if(mudou&&S.view==='parent'){const o=document.getElementById('progano');if(o){const t=document.createElement('div');t.innerHTML=progressoAnoHTML();o.replaceWith(t.firstElementChild)}}})};
/* etiqueta "3º ano" nas lições do ano seguinte, na trilha dela */
const _renderMapAnos=renderMap;
renderMap=function(){_renderMapAnos.apply(this,arguments);if(S.view!=='map')return;
  try{const ls=curLessons();document.querySelectorAll('.path .node').forEach(n=>{const l=ls[Number(n.dataset.arg)];if(l&&anoDe(l)>ANO_BASE){const h=n.querySelector('h3');if(h&&!h.querySelector('.tag-ano'))h.insertAdjacentHTML('beforeend',` <span class="pill tag-ano" style="font-size:12px;background:#E8F5E9;color:#2E7D32;vertical-align:middle">${anoDe(l)}º ano</span>`)}})}catch(e){}};
planoCarregar();
if(S.view==='map'&&!R&&typeof travaOk==='function'&&travaOk())renderMap();
