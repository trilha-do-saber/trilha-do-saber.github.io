/* Trilha do Saber · Continuar de onde parou.
   A cada slide, pergunta e resposta, guarda no aparelho (LS 'licaoAndamento') uma foto da lição em andamento:
   a lição, a fase (explicação, prática ou desafio), o slide, as perguntas já sorteadas, os acertos e a sessão.
   Se ela sair (botão ✕, o app fechou, o tablet desligou), ao voltar:
   - a tela inicial mostra "⏸️ Continuar de onde parou" com o ponto exato;
   - abrir a mesma lição (pela trilha, pelo roteiro ou pelo aquecimento) continua dali, sem começar do zero.
   A foto vale por 3 dias e é apagada quando a lição termina ou quando ela escolhe "Começar de novo". */
const CONT_KEY='licaoAndamento',CONT_DIAS=3;
let CONT_RESTAURANDO=false;
function contFoto(){if(!R||!S.session||!R.lesson)return;
  try{LS.set(CONT_KEY,{ts:Date.now(),lessonId:R.lesson.id,titulo:R.lesson.titulo,icone:R.lesson.icone||'',idx:R.idx,subjName:R.subjName,
    lesson:R.lesson,phase:R.phase,slide:R.slide,items:R.items,qi:R.qi,results:R.results,quizOk:R.quizOk,aiUsed:R.aiUsed||0,
    usados:R.usados?[...R.usados]:[],session:S.session,subject:S.subject})}catch(e){console.warn('continuar',e)}}
function contLer(){const f=LS.get(CONT_KEY,null);if(!f||!f.lessonId||Date.now()-f.ts>CONT_DIAS*864e5)return null;return f}
const contApagar=()=>LS.set(CONT_KEY,null);
function contOnde(f){if(f.phase==='learn')return `explicação ${f.slide+1} de ${(f.lesson.slides||[]).length}`;
  const n=(f.items||[]).length,feitas=(f.results||[]).length;return `${f.phase==='practice'?'Praticar':'Desafio'}: pergunta ${Math.min(feitas+1,n)} de ${n}`}
function contRestaurar(f){
  CONT_RESTAURANDO=true;
  try{stopSpeak();if(R&&S.session&&S.session.id!==f.session.id)leaveLesson();
    const base=(typeof LESSONS!=='undefined'&&LESSONS.find(l=>l.id===f.lessonId))||f.lesson;
    R={idx:f.idx,lesson:f.lesson,base,subjName:f.subjName,phase:f.phase,slide:f.slide||0,items:f.items||[],qi:0,q:null,tries:0,qStart:0,
       quizOk:f.quizOk||0,aiUsed:f.aiUsed||0,results:f.results||[],usados:new Set(f.usados||[])};
    S.session={...f.session,end:Date.now()};if(f.subject)S.subject=f.subject;
    if(R.phase==='learn'){R.slide=Math.min(R.slide,(R.lesson.slides||[]).length-1);renderLearn()}
    else{R.qi=R.results.length;
      if(R.qi>=R.items.length){if(R.phase==='practice'&&!R.lesson.treino){R.quizOk=0;beginPhase('quiz')}else finishLesson()}
      else renderQ()}
    toast('Continuando de onde você parou! ▶');
  }finally{CONT_RESTAURANDO=false}}
/* guardar a foto a cada passo */
const _cLearn=renderLearn;renderLearn=function(){const r=_cLearn.apply(this,arguments);contFoto();return r};
const _cQ=renderQ;renderQ=function(){const r=_cQ.apply(this,arguments);contFoto();return r};
const _cAns=handleAnswer;handleAnswer=function(){const r=_cAns.apply(this,arguments);contFoto();return r};
const _cFim=finishLesson;finishLesson=function(){const r=_cFim.apply(this,arguments);contApagar();return r};
/* abrir a mesma lição continua dali */
const _cStart=startLessonObj;startLessonObj=function(l,i,subj,direto){
  const f=contLer();if(!CONT_RESTAURANDO&&f&&l&&f.lessonId===l.id&&!contNovo){contRestaurar(f);return}
  contNovo=false;return _cStart.apply(this,arguments)};
let contNovo=false;
const _cWarm=startWarmup;startWarmup=function(){const f=contLer();if(f&&f.lessonId==='aquecimento'&&!contNovo){contRestaurar(f);return}contNovo=false;return _cWarm.apply(this,arguments)};
/* aviso na tela inicial */
const _cMap=renderMap;renderMap=function(){_cMap.apply(this,arguments);if(S.view!=='map')return;const f=contLer();if(!f)return;
  if(typeof emFerias==='function'&&emFerias()&&f.lesson&&(f.lesson.subject==='Memória'||f.lesson.cc))return;
  const h=`<div class="card" id="cont-card" style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin-bottom:14px;background:linear-gradient(135deg,#FFF4D6,#FFE9F2)">
    <span style="font-size:40px">⏸️</span><span style="flex:1;min-width:180px"><b style="font-size:19px">Continuar de onde parou</b><br><span>${esc(f.icone)} ${esc(f.titulo)}</span><br><small class="muted">${esc(contOnde(f))}</small></span>
    <span class="row" style="gap:8px;flex-wrap:wrap"><button class="btn okb" data-act="contsegue">▶ Continuar</button><button class="btn small ghost" data-act="contnovo">Começar de novo</button></span></div>`;
  const ref=document.getElementById('robo-home')||app.querySelector('.top');if(ref)ref.insertAdjacentHTML('afterend',h);else app.insertAdjacentHTML('afterbegin',h)};
Object.assign(ACT,{
  contsegue(){const f=contLer();if(f)contRestaurar(f);else renderMap()},
  contnovo(){const f=contLer();contApagar();if(!f){renderMap();return}
    const l=typeof LESSONS!=='undefined'&&LESSONS.find(x=>x.id===f.lessonId);contNovo=true;
    if(f.lessonId==='aquecimento')startWarmup();else if(l)startLessonObj(l,f.idx,f.subjName);else{contNovo=false;renderMap()}},
});
