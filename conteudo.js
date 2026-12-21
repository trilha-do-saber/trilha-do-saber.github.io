/* Trilha do Saber · CONTEÚDO DAS LIÇÕES
   Para criar lições novas, edite este arquivo. */
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rep=(e,n)=>Array(Math.max(0,n)).fill(e).join('');
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);

function blocksHTML(t,u){
  let h='<div class="blocks">';
  for(let i=0;i<t;i++) h+='<div class="ten">'+rep('<i></i>',10)+'</div>';
  if(u>0) h+='<div class="ones">'+rep('<i></i>',u)+'</div>';
  return h+'</div>';
}
function numline(arr,hiIdx){return '<div class="numline">'+arr.map((v,i)=>`<b class="${v==='?'?'q':(i===hiIdx?'hi':'')}">${v}</b>`).join('')+'</div>'}
function cols(a,b,op,res){return `<div class="conta"><div>${a}</div><div><span class="op">${op}</span>${b}</div><div class="linha"></div><div>${res==null?'?':res}</div></div>`}

function opts(ans,cands){
  const m=new Map([[ans,null]]);
  const lim=ans>100?1000:100;   // números até 1000 nas lições de centenas
  for(const c of cands){ if(m.size>=3)break; if(Number.isInteger(c.v)&&c.v>=0&&c.v<=lim&&!m.has(c.v)) m.set(c.v,c.type); }
  let g=0; while(m.size<3&&g++<60){const v=ans+pick(lim>100?[-100,100,-10,10,-1,1]:[-3,-2,2,3,11,-11]); if(v>=0&&v<=lim&&!m.has(v)) m.set(v,'outro erro');}
  return shuffle([...m].map(([v,type])=>({v,label:String(v),type,ok:v===ans})));
}
const NOMES=['a Bia','o Léo','a Duda','o Theo','a Malu','o Davi','a Lara','o Gui'];
const COISAS=[['figurinhas'],['bolinhas de gude'],['adesivos'],['lápis de cor'],['balas']];
function twoNums(){
  let a,b;
  if(Math.random()<.4){const t=rnd(1,9);a=t*10+rnd(0,9);do{b=t*10+rnd(0,9)}while(b===a)}
  else{do{a=rnd(10,99);b=rnd(10,99)}while(a===b||Math.floor(a/10)===Math.floor(b/10))}
  return [a,b];
}
function compareQ(kind){
  const [a,b]=twoNums(),M=Math.max(a,b),m=Math.min(a,b),target=kind==='maior'?M:m,other=kind==='maior'?m:M;
  const sameT=Math.floor(a/10)===Math.floor(b/10);
  const wt=(!sameT&&(other%10>target%10)===(kind==='maior'))?'olhou a unidade antes da dezena':(kind==='maior'?'escolheu o menor':'escolheu o maior');
  return {skill:'Comparar números',text:kind==='maior'?'Qual é o número MAIOR?':'Qual é o número MENOR?',visual:'',desc:`${kind} entre ${a} e ${b}`,
    options:[a,b].map(v=>({v,label:String(v),ok:v===target,type:v===target?null:wt})),
    hint:'Olhe primeiro as dezenas. Se forem iguais, olhe as unidades.',
    explain:sameT?`As dezenas são iguais, então olhamos as unidades: ${target%10} contra ${other%10}. O ${kind} é ${target}.`
                 :`${Math.floor(target/10)} dezenas contra ${Math.floor(other/10)} dezenas. O ${kind} é ${target}.`};
}
const GEN={
  blocks(){const t=rnd(1,8),u=rnd(0,9),n=t*10+u;return{skill:'Ler números com blocos',text:'Que número os blocos mostram?',visual:blocksHTML(t,u),desc:`${t} dezenas e ${u} unidades`,
    options:opts(n,[{v:u*10+t,type:'trocou dezena com unidade'},{v:n+10,type:'contou dezenas errado'},{v:n-1,type:'contou unidades errado'},{v:n+1,type:'contou unidades errado'}]),
    hint:'Conte as barras de 10 em 10. Depois continue contando os cubinhos soltos.',explain:`São ${t} dezenas, que dão ${t*10}, e mais ${u} unidades. ${t*10} mais ${u} é ${n}.`}},
  quantasDez(){const n=rnd(12,98),t=Math.floor(n/10),u=n%10;return{skill:'Dezenas e unidades',text:`Quantas dezenas tem o número ${n}?`,visual:`<div class="big"><span class="cd">${t}</span><span class="cu">${u}</span></div>`,desc:`dezenas de ${n}`,
    options:opts(t,[{v:u,type:'confundiu dezena com unidade'},{v:t+1,type:'errou por 1'},{v:t-1,type:'errou por 1'}]),
    hint:'As dezenas ficam no primeiro algarismo, o da esquerda.',explain:`No ${n}, o ${t} está no lugar das dezenas. São ${t} dezenas.`}},
  quantasUni(){const n=rnd(12,98),t=Math.floor(n/10),u=n%10;return{skill:'Dezenas e unidades',text:`Quantas unidades soltas tem o número ${n}?`,visual:`<div class="big"><span class="cd">${t}</span><span class="cu">${u}</span></div>`,desc:`unidades de ${n}`,
    options:opts(u,[{v:t,type:'confundiu dezena com unidade'},{v:u+1,type:'errou por 1'},{v:u+2,type:'errou por 2'}]),
    hint:'As unidades ficam no último algarismo, o da direita.',explain:`No ${n}, o ${u} está no lugar das unidades. São ${u} unidades.`}},
  build(){const t=rnd(1,6),u=rnd(1,9),n=t*10+u;return{kind:'build',skill:'Montar números',target:n,t,u,text:`Monte o número ${n}`,desc:`montar ${n}`,
    hint:`O ${n} tem ${t} dezenas e ${u} unidades.`,explain:`Para o ${n} usamos ${t} barras de dez e ${u} cubinhos.`}},
  depois(){const n=Math.random()<.4?rnd(1,9)*10-1:rnd(5,98),a=n+1;return{skill:'Antes e depois',text:`Qual número vem logo depois do ${n}?`,visual:numline([n,'?']),desc:`depois de ${n}`,
    options:opts(a,[{v:n-1,type:'confundiu antes com depois'},{v:n+10,type:'pulou uma dezena'},{v:n+2,type:'errou por 1'}]),
    hint:'Depois é um a mais. Conte mais um.',explain:n%10===9?`Depois do ${n} a dezena muda: vem o ${a}.`:`Um a mais que ${n} é ${a}.`}},
  antes(){const n=Math.random()<.4?rnd(1,9)*10:rnd(6,99),a=n-1;return{skill:'Antes e depois',text:`Qual número vem logo antes do ${n}?`,visual:numline(['?',n]),desc:`antes de ${n}`,
    options:opts(a,[{v:n+1,type:'confundiu antes com depois'},{v:n-10,type:'pulou uma dezena'},{v:n-2,type:'errou por 1'}]),
    hint:'Antes é um a menos. Conte para trás.',explain:n%10===0?`Antes do ${n} vem o ${a}: a dezena anterior termina no 9.`:`Um a menos que ${n} é ${a}.`}},
  seq(){const a=rnd(1,94),r=a+3;return{skill:'Antes e depois',text:'Qual número completa a fila?',visual:numline([a,a+1,a+2,'?']),desc:`sequência ${a}, ${a+1}, ${a+2}, ?`,
    options:opts(r,[{v:a+2,type:'repetiu o último'},{v:a+4,type:'errou por 1'},{v:a+13,type:'pulou uma dezena'}]),
    hint:'Cada número é um a mais que o anterior.',explain:`Depois do ${a+2} vem o ${r}.`}},
  maior(){return compareQ('maior')},
  menor(){return compareQ('menor')},
  somaPequena(){const a=rnd(1,6),b=rnd(1,4),s=a+b;return{skill:'Somar',text:`Quantas maçãs ao todo?`,visual:`<div class="emo">${rep('🍎',a)}<span class="op">+</span>${rep('🍎',b)}</div>`,desc:`${a} + ${b}`,
    options:opts(s,[{v:s+1,type:'errou a contagem'},{v:s-1,type:'errou a contagem'},{v:a,type:'não juntou os grupos'}]),
    hint:'Junte os dois grupos e conte todas.',explain:`${a} mais ${b} dá ${s}.`}},
  soma2(){const a1=rnd(1,7),b1=rnd(1,8-a1),a0=rnd(0,8),b0=rnd(0,9-a0),a=a1*10+a0,b=b1*10+b0,s=a+b;return{skill:'Somar dezenas e unidades',text:`Quanto é ${a} mais ${b}?`,visual:cols(a,b,'+'),desc:`${a} + ${b}`,
    options:opts(s,[{v:s+10,type:'errou nas dezenas'},{v:s-10,type:'errou nas dezenas'},{v:s+1,type:'errou nas unidades'},{v:a-b,type:'subtraiu em vez de somar'}]),
    hint:'Some primeiro as unidades. Depois some as dezenas.',explain:`Unidades: ${a0} mais ${b0} dá ${a0+b0}. Dezenas: ${a1} mais ${b1} dá ${a1+b1}. Resultado: ${s}.`}},
  somaHist(){const n=pick(NOMES),c=pick(COISAS)[0],a0=rnd(0,6),a=rnd(1,4)*10+a0,b=rnd(1,9-a0),s=a+b;return{skill:'Problemas de somar',text:`${cap1(n)} tinha ${a} ${c} e ganhou mais ${b}. Com quantas ficou?`,visual:cols(a,b,'+'),desc:`${a} + ${b} (história)`,
    options:opts(s,[{v:a-b,type:'subtraiu em vez de somar'},{v:s+1,type:'errou nas unidades'},{v:s+10,type:'errou nas dezenas'}]),
    hint:'Ganhou mais quer dizer juntar: é uma conta de mais.',explain:`${a} mais ${b} dá ${s}.`}},
  subPequena(){const a=rnd(4,9),b=rnd(1,a-1),r=a-b;return{skill:'Subtrair',text:`Tinha ${a} balões e ${b} voaram. Quantos ficaram?`,visual:`<div class="emo">${rep('🎈',r)}<span class="fly">${rep('🎈',b)}</span></div>`,desc:`${a} − ${b}`,
    options:opts(r,[{v:a+b,type:'somou em vez de subtrair'},{v:r+1,type:'errou a contagem'},{v:b,type:'respondeu os que voaram'}]),
    hint:'Comece com todos e tire os que voaram.',explain:`${a} menos ${b} dá ${r}.`}},
  sub2(){const a1=rnd(2,9),b1=rnd(1,a1-1),a0=rnd(1,9),b0=rnd(0,a0),a=a1*10+a0,b=b1*10+b0,r=a-b;return{skill:'Subtrair dezenas e unidades',text:`Quanto é ${a} menos ${b}?`,visual:cols(a,b,'−'),desc:`${a} − ${b}`,
    options:opts(r,[{v:a+b,type:'somou em vez de subtrair'},{v:r+10,type:'errou nas dezenas'},{v:r-1,type:'errou nas unidades'},{v:r+1,type:'errou nas unidades'}]),
    hint:'Tire primeiro as unidades. Depois tire as dezenas.',explain:`Unidades: ${a0} menos ${b0} dá ${a0-b0}. Dezenas: ${a1} menos ${b1} dá ${a1-b1}. Resultado: ${r}.`}},
  subHist(){const n=pick(NOMES),c=pick(COISAS)[0],a0=rnd(3,9),a=rnd(1,5)*10+a0,b=rnd(1,a0),r=a-b;return{skill:'Problemas de subtrair',text:`${cap1(n)} tinha ${a} ${c} e deu ${b} para um amigo. Com quantas ficou?`,visual:cols(a,b,'−'),desc:`${a} − ${b} (história)`,
    options:opts(r,[{v:a+b,type:'somou em vez de subtrair'},{v:r+1,type:'errou nas unidades'},{v:r-10,type:'errou nas dezenas'}]),
    hint:'Deu para alguém quer dizer tirar: é uma conta de menos.',explain:`${a} menos ${b} dá ${r}.`}},
};

const SUBJECTS=[
  {id:'mat',nome:'Matemática',ic:'🔢',ano:'2º ano',ready:true},
  {id:'por',nome:'Português',ic:'📖',ano:'em breve'},
  {id:'cie',nome:'Ciências',ic:'🌱',ano:'em breve'},
  {id:'his',nome:'História',ic:'🏛️',ano:'em breve'},
  {id:'geo',nome:'Geografia',ic:'🗺️',ano:'em breve'},
  {id:'mem',nome:'Memória',ic:'🎵',ano:'em breve'},
];
const MAT_LESSONS=[
  {id:'dez-uni',titulo:'Dezenas e unidades',icone:'🧱',bncc:'EF02MA01',
   slides:[
    {t:'Quando temos muitas coisas para contar, juntamos de 10 em 10. Um grupo de 10 se chama dezena.',v:blocksHTML(1,0)+'<div class="cap">1 dezena = 10 unidades</div>'},
    {t:'Cada pecinha solta se chama unidade. Aqui temos 4 unidades.',v:blocksHTML(0,4)},
    {t:'Juntando 2 dezenas e 3 unidades, formamos o número 23. O 2 conta as dezenas e o 3 conta as unidades.',v:blocksHTML(2,3)+'<div><span class="cd">2</span><span class="cu">3</span></div>'}],
   practice:['build','blocks','quantasDez','build','quantasUni','blocks'],
   quiz:['blocks','quantasDez','quantasUni','blocks','quantasDez']},
  {id:'vizinhos',titulo:'Antes e depois',icone:'👣',bncc:'EF02MA01',
   slides:[
    {t:'Os números andam em fila. O número que vem logo depois é sempre um a mais.',v:numline([14,15,16],1)},
    {t:'O número que vem logo antes é sempre um a menos. Antes do 30 vem o 29.',v:numline([29,30],0)},
    {t:'Atenção! Depois do 39 vem o 40. Quando as unidades chegam no 9, começa a próxima dezena.',v:numline([38,39,40],2)}],
   practice:['depois','antes','seq','depois','antes','seq'],
   quiz:['depois','antes','seq','depois','antes']},
  {id:'comparar',titulo:'Maior ou menor',icone:'⚖️',bncc:'EF02MA01',
   slides:[
    {t:'Para saber qual número é maior, olhe primeiro as dezenas. 42 tem 4 dezenas e 38 tem só 3. Então 42 é maior.',v:`<div class="vs"><div>${blocksHTML(4,2)}<b>42</b></div><div>${blocksHTML(3,8)}<b>38</b></div></div>`},
    {t:'Se as dezenas forem iguais, olhe as unidades. 56 e 53 têm 5 dezenas, mas 6 é mais que 3. Então 56 é maior.',v:'<div class="big">56 &gt; 53</div>'}],
   practice:['maior','menor','maior','menor','maior','menor'],
   quiz:['maior','menor','maior','menor','maior']},
  {id:'soma',titulo:'Somar sem reserva',icone:'➕',bncc:'EF02MA06',
   slides:[
    {t:'Somar é juntar. 3 maçãs mais 2 maçãs dá 5 maçãs.',v:'<div class="emo">🍎🍎🍎<span class="op">+</span>🍎🍎</div><div class="big">= 5</div>'},
    {t:'Com números maiores, juntamos unidades com unidades e dezenas com dezenas. 23 mais 14: 3 mais 4 dá 7, e 2 mais 1 dá 3. O resultado é 37.',v:cols(23,14,'+',37)}],
   practice:['somaPequena','somaPequena','soma2','soma2','somaHist','soma2'],
   quiz:['soma2','somaHist','soma2','somaPequena','soma2']},
  {id:'sub',titulo:'Subtrair sem reserva',icone:'➖',bncc:'EF02MA06',
   slides:[
    {t:'Subtrair é tirar. Tinha 5 balões e 2 voaram. Ficaram 3.',v:'<div class="emo">🎈🎈🎈<span class="fly">🎈🎈</span></div><div class="big">5 − 2 = 3</div>'},
    {t:'Com números maiores, tiramos unidades das unidades e dezenas das dezenas. 38 menos 15: 8 menos 5 dá 3, e 3 menos 1 dá 2. O resultado é 23.',v:cols(38,15,'−',23)}],
   practice:['subPequena','subPequena','sub2','sub2','subHist','sub2'],
   quiz:['sub2','subHist','sub2','subPequena','sub2']},
];

/* ---------------- PORTUGUÊS · 2º ano ---------------- */
const PALAVRAS=[ // palavra separada em sílabas + figura
  ['GA-TO','🐱'],['BO-LA','⚽'],['CA-SA','🏠'],['SA-PA-TO','👞'],['PA-TO','🦆'],['MA-CA-CO','🐒'],['JA-NE-LA','🪟'],
  ['PEI-XE','🐟'],['E-LE-FAN-TE','🐘'],['BA-NA-NA','🍌'],['TO-MA-TE','🍅'],['CA-VA-LO','🐴'],['BOR-BO-LE-TA','🦋'],
  ['A-BA-CA-XI','🍍'],['SA-PO','🐸'],['VA-CA','🐮'],['DA-DO','🎲'],['LU-A','🌙'],['SOL','☀️'],['FLOR','🌸'],
  ['PÃO','🍞'],['MAR','🌊'],['CO-RA-ÇÃO','❤️'],['BO-LO','🎂'],['U-VA','🍇'],['CE-NOU-RA','🥕'],['TAR-TA-RU-GA','🐢'],
  ['CHO-CO-LA-TE','🍫'],['O-VO','🥚'],['MA-ÇÃ','🍎'],['CA-MI-SA','👕'],['BA-LÃO','🎈']
];
const RIMAS=[['MÃO','PÃO'],['GATO','PATO'],['BOLA','COLA'],['JANELA','PANELA'],['CADEIRA','BANDEIRA'],['DEDO','MEDO'],
  ['FLOR','COR'],['CHAPÉU','CÉU'],['ANEL','PAPEL'],['LIMÃO','FEIJÃO'],['CANECA','BONECA'],['RATO','SAPATO'],['PENTE','DENTE'],
  ['VELA','PANELA'],['BALÃO','AVIÃO'],['MEIA','AREIA']];
const FRASES=[ // [quem, faz, o quê]
  ['O gato','bebe','leite'],['A menina','come','uma maçã'],['O menino','chuta','a bola'],['A vovó','faz','um bolo'],
  ['O cachorro','pega','o osso'],['O papai','lava','o carro'],['A professora','lê','um livro'],['O passarinho','come','alpiste'],
  ['A mamãe','rega','as flores'],['O coelho','come','cenoura'],['A Bia','desenha','uma casa'],['O Léo','pinta','um sol']];
const NOMES_P=['Ana','Pedro','Lucas','Maria','Sofia','Davi','Laura','Miguel'];
const sylOf=w=>w.split('-'),wordOf=w=>w.replace(/-/g,'');
function wordOpts(ans,pool){const set=new Set([ans]);let g=0;while(set.size<3&&g++<80){const w=pick(pool);if(w!==ans)set.add(w)}return shuffle([...set].map(v=>({v,label:v,ok:v===ans,type:null})))}
Object.assign(GEN,{
  contaSil(){const [w,e]=pick(PALAVRAS),n=sylOf(w).length;return{skill:'Contar sílabas',text:`Quantas sílabas tem a palavra ${wordOf(w)}?`,visual:`<div class="emo" style="font-size:64px">${e}</div><div class="big" style="font-size:48px">${wordOf(w)}</div>`,desc:wordOf(w),
    options:shuffle([1,2,3,4].filter(x=>x!==n)).slice(0,2).concat(n).sort((x,y)=>x-y).map(v=>({v,label:String(v),ok:v===n,type:v<n?'contou sílabas a menos':'contou sílabas a mais'})),
    hint:'Fale a palavra devagar e bata uma palma em cada pedacinho.',explain:`${wordOf(w)} se fala assim: ${sylOf(w).join(' - ')}. São ${n} sílaba${n>1?'s':''}.`}},
  primSil(){const pool=PALAVRAS.filter(p=>sylOf(p[0]).length>=2),[w,e]=pick(pool),sy=sylOf(w),first=sy[0];
    const others=shuffle(PALAVRAS.map(p=>sylOf(p[0])[0]).filter(x=>x!==first&&x[0]!==first[0]));const cand=[first,...new Set(others)].slice(0,3);
    if(sy[1]&&!cand.includes(sy[1]))cand[2]=sy[1];
    return{skill:'Primeira sílaba',text:`Com qual sílaba começa a palavra ${wordOf(w)}?`,visual:`<div class="emo" style="font-size:64px">${e}</div>`,desc:wordOf(w),
    options:shuffle(cand.map(v=>({v,label:v,ok:v===first,type:v===sy[1]?'escolheu a segunda sílaba':'confundiu o som inicial'}))),
    hint:'Fale a palavra e preste atenção no primeiro pedacinho.',explain:`${wordOf(w)} começa com ${first}: ${sy.join(' - ')}.`}},
  monta(){const [w,e]=pick(PALAVRAS.filter(p=>sylOf(p[0]).length>=2)),sy=sylOf(w);return{kind:'syll',skill:'Formar palavras',parts:sy,word:wordOf(w),text:'Toque nas sílabas na ordem certa para formar a palavra.',speak:`Forme a palavra: ${wordOf(w).toLowerCase()}`,
    visual:`<div class="emo" style="font-size:72px">${e}</div>`,desc:`formar ${wordOf(w)}`,hint:`Fale ${wordOf(w).toLowerCase()} devagar: qual pedacinho vem primeiro?`,explain:`A palavra é ${wordOf(w)}: ${sy.join(' - ')}.`}},
  rima(){const [a,b]=pick(RIMAS),pool=RIMAS.flat().filter(x=>x.slice(-2)!==a.slice(-2));return{skill:'Rimas',text:`Qual palavra rima com ${a}?`,visual:`<div class="big" style="font-size:48px">${a}</div>`,desc:`rima com ${a}`,
    options:wordOpts(b,pool).map(o=>({...o,type:o.ok?null:'não percebeu o som final'})),hint:'Palavras que rimam terminam com o mesmo som.',explain:`${a} e ${b} terminam com o mesmo som. Por isso rimam.`}},
  frasecerta(){const [q,f,o]=pick(FRASES),ok=`${q} ${f} ${o}.`,low=ok.charAt(0).toLowerCase()+ok.slice(1),nop=ok.slice(0,-1);
    return{skill:'Maiúscula e ponto final',text:'Qual frase está escrita do jeito certo?',speak:'Qual frase está escrita do jeito certo? Lembre da letra grande no começo e do ponto no final.',visual:'',desc:ok,optClass:'sent',
    options:shuffle([{v:ok,label:ok,ok:true,type:null},{v:low,label:low,ok:false,type:'esqueceu a letra maiúscula'},{v:nop,label:nop,ok:false,type:'esqueceu o ponto final'}]),
    hint:'A frase começa com letra maiúscula e termina com ponto.',explain:`O certo é: ${ok} Começa com letra maiúscula e termina com ponto.`}},
  nomecerto(){const n=pick(NOMES_P);return{skill:'Maiúscula e ponto final',text:'Qual nome está escrito do jeito certo?',visual:'',desc:n,optClass:'txt',
    options:shuffle([{v:n,label:n,ok:true,type:null},{v:n.toLowerCase(),label:n.toLowerCase(),ok:false,type:'esqueceu a maiúscula no nome'},{v:n.toUpperCase().charAt(0)+n.slice(1,-1)+n.slice(-1).toUpperCase(),label:n.charAt(0)+n.slice(1,-1)+n.slice(-1).toUpperCase(),ok:false,type:'usou maiúscula no lugar errado'}]),
    hint:'Nome de pessoa começa com letra maiúscula.',explain:`Nome de pessoa começa com letra maiúscula: ${n}.`}},
  quem(){const [q,f,o]=pick(FRASES),fr=`${q} ${f} ${o}.`,opsPool=FRASES.map(x=>x[0]);return{skill:'Ler e entender frases',text:`${fr} Quem ${f} ${o}?`,speak:`Leia a frase e responda: quem ${f} ${o}?`,visual:'',desc:fr,optClass:'txt',
    options:wordOpts(q,opsPool).map(x=>({...x,type:x.ok?null:'não encontrou quem faz a ação'})),hint:'Leia a frase de novo. Quem aparece no começo?',explain:`Na frase "${fr}" quem ${f} é: ${q.toLowerCase()}.`}},
  oque(){const [q,f,o]=pick(FRASES),fr=`${q} ${f} ${o}.`,pool=FRASES.map(x=>x[2]);return{skill:'Ler e entender frases',text:`${fr} O que ${q.toLowerCase()} ${f}?`,speak:`Leia a frase e responda: o que ${q.toLowerCase()} ${f}?`,visual:'',desc:fr,optClass:'txt',
    options:wordOpts(o,pool).map(x=>({...x,type:x.ok?null:'não encontrou o que é feito'})),hint:'Leia a frase de novo. O que vem depois da ação?',explain:`Na frase "${fr}" a resposta é: ${o}.`}},
});
const POR_LESSONS=[
  {id:'silabas',titulo:'Sílabas',icone:'👏',bncc:'EF02LP02',
   slides:[
    {t:'As palavras são feitas de pedacinhos. Cada pedacinho que a gente fala de uma vez se chama sílaba.',v:'<div class="big" style="font-size:52px">BO · LA</div><div class="cap">BO-LA tem 2 sílabas</div>'},
    {t:'Para contar as sílabas, fale a palavra devagar e bata uma palma em cada pedacinho. SA, PA, TO: três palmas, três sílabas.',v:'<div class="emo" style="font-size:64px">👞</div><div class="big" style="font-size:52px">SA · PA · TO</div><div class="emo">👏👏👏</div>'}],
   practice:['contaSil','primSil','contaSil','primSil','contaSil','primSil'],
   quiz:['contaSil','primSil','contaSil','primSil','contaSil']},
  {id:'formar',titulo:'Formar palavras',icone:'🧩',bncc:'EF02LP02',
   slides:[
    {t:'Juntando sílabas na ordem certa, formamos palavras. GA mais TO forma GATO.',v:'<div class="emo" style="font-size:64px">🐱</div><div class="big" style="font-size:52px">GA + TO = GATO</div>'},
    {t:'Se trocar a ordem, a palavra muda ou não faz sentido. TO mais GA forma TOGA, que é outra coisa. Por isso, preste atenção na ordem.',v:'<div class="big" style="font-size:44px">GA·TO ✔️ &nbsp; TO·GA ✖️</div>'}],
   practice:['monta','monta','monta','monta','monta','monta'],
   quiz:['monta','monta','monta','monta','monta']},
  {id:'rimas',titulo:'Rimas',icone:'🎶',bncc:'EF02LP01',
   slides:[
    {t:'Rima é quando duas palavras terminam com o mesmo som. MÃO rima com PÃO.',v:'<div class="big" style="font-size:52px">M<b style="color:var(--pri)">ÃO</b> · P<b style="color:var(--pri)">ÃO</b></div>'},
    {t:'GATO rima com PATO. Os dois terminam com ATO. Escute o final das palavras!',v:'<div class="emo" style="font-size:56px">🐱 🦆</div><div class="big" style="font-size:44px">G<b style="color:var(--pri)">ATO</b> · P<b style="color:var(--pri)">ATO</b></div>'}],
   practice:['rima','rima','rima','rima','rima','rima'],
   quiz:['rima','rima','rima','rima','rima']},
  {id:'maiuscula',titulo:'Letra maiúscula e ponto',icone:'✏️',bncc:'EF02LP03',
   slides:[
    {t:'Toda frase começa com letra maiúscula, que é a letra grande. E termina com um ponto.',v:'<div class="big" style="font-size:40px"><b style="color:var(--pri)">O</b> gato dorme<b style="color:var(--bad)">.</b></div>'},
    {t:'Nome de pessoa também começa com letra maiúscula: Ana, Pedro, Maria.',v:'<div class="big" style="font-size:44px"><b style="color:var(--pri)">A</b>na · <b style="color:var(--pri)">P</b>edro</div>'}],
   practice:['frasecerta','nomecerto','frasecerta','nomecerto','frasecerta','frasecerta'],
   quiz:['frasecerta','nomecerto','frasecerta','frasecerta','nomecerto']},
  {id:'leitura',titulo:'Ler e entender',icone:'📖',bncc:'EF12LP02',
   slides:[
    {t:'Quando lemos uma frase, descobrimos quem faz alguma coisa e o que faz. O gato bebe leite: quem bebe é o gato.',v:'<div class="emo" style="font-size:56px">🐱🥛</div><div class="big" style="font-size:36px">O gato bebe leite.</div>'},
    {t:'Se não souber a resposta, leia a frase de novo, com calma. A resposta está escrita nela!',v:'<div class="emo" style="font-size:56px">🔍📖</div>'}],
   practice:['quem','oque','quem','oque','quem','oque'],
   quiz:['quem','oque','quem','oque','quem']},
];

/* ================= LOTE 1 · 17/11/2026 ================= */
/* ---- Matemática: reserva e contagem pulando ---- */
Object.assign(GEN,{
  somaReserva(){const a1=rnd(1,7),b1=rnd(1,8-a1),a0=rnd(2,9),b0=rnd(10-a0,9),a=a1*10+a0,b=b1*10+b0,s=a+b,u=a0+b0;
    return{skill:'Somar com reserva',text:`Quanto é ${a} mais ${b}?`,visual:cols(a,b,'+'),desc:`${a} + ${b}`,
    options:opts(s,[{v:s-10,type:'esqueceu o vai um'},{v:s+10,type:'errou nas dezenas'},{v:s-1,type:'errou nas unidades'},{v:s+1,type:'errou nas unidades'}]),
    hint:'Some as unidades primeiro. Se passar de 9, guarde 1 dezena para somar junto com as dezenas.',
    explain:`Unidades: ${a0} mais ${b0} dá ${u}. Fica ${u-10} e vai 1 dezena. Dezenas: ${a1} mais ${b1} mais 1 dá ${a1+b1+1}. Resultado: ${s}.`}},
  somaReservaHist(){const n=pick(NOMES),c=pick(COISAS)[0],a0=rnd(4,9),a=rnd(1,5)*10+a0,b=rnd(10-a0,9),s=a+b;
    return{skill:'Somar com reserva',text:`${cap1(n)} tinha ${a} ${c} e ganhou mais ${b}. Com quantas ficou?`,visual:cols(a,b,'+'),desc:`${a} + ${b} (história)`,
    options:opts(s,[{v:s-10,type:'esqueceu o vai um'},{v:a-b,type:'subtraiu em vez de somar'},{v:s+1,type:'errou nas unidades'}]),
    hint:'Ganhou mais é conta de mais. Cuidado com o vai um!',explain:`${a0} mais ${b} dá ${a0+b}: fica ${a0+b-10} e vai 1. Resultado: ${s}.`}},
  subReserva(){const a1=rnd(2,9),b1=rnd(1,a1-1),a0=rnd(0,8),b0=rnd(a0+1,9),a=a1*10+a0,b=b1*10+b0,r=a-b;
    return{skill:'Subtrair com reserva',text:`Quanto é ${a} menos ${b}?`,visual:cols(a,b,'−'),desc:`${a} − ${b}`,
    options:opts(r,[{v:(a1-b1)*10+(b0-a0),type:'tirou o menor do maior na unidade'},{v:r+10,type:'esqueceu de tirar a dezena emprestada'},{v:r-1,type:'errou nas unidades'},{v:r+1,type:'errou nas unidades'}]),
    hint:'Se a unidade de cima for menor, pegue 1 dezena emprestada: ela vira 10 unidades.',
    explain:`${a0} é menor que ${b0}, então pegamos 1 dezena emprestada: ${a0} vira ${a0+10}. ${a0+10} menos ${b0} dá ${a0+10-b0}. Dezenas: ${a1} menos 1 menos ${b1} dá ${a1-1-b1}. Resultado: ${r}.`}},
  subReservaHist(){const n=pick(NOMES),c=pick(COISAS)[0],a0=rnd(0,5),a=rnd(2,6)*10+a0,b=rnd(a0+1,9),r=a-b;
    return{skill:'Subtrair com reserva',text:`${cap1(n)} tinha ${a} ${c} e deu ${b} para um amigo. Com quantas ficou?`,visual:cols(a,b,'−'),desc:`${a} − ${b} (história)`,
    options:opts(r,[{v:a+b,type:'somou em vez de subtrair'},{v:r+10,type:'esqueceu de tirar a dezena emprestada'},{v:Math.floor(a/10)*10+(b-a0),type:'tirou o menor do maior na unidade'}]),
    hint:'Deu para alguém é conta de menos. Precisa pegar emprestado?',explain:`${a} menos ${b}: pegamos 1 dezena emprestada. Resultado: ${r}.`}},
  pular(){const st=pick([2,2,5,10]),a=st*rnd(0,5),seq=[a,a+st,a+2*st],r=a+3*st;
    return{skill:'Contar pulando',text:`Contando de ${st} em ${st}, qual número vem depois?`,visual:numline([...seq,'?']),desc:`de ${st} em ${st}: ${seq.join(', ')}, ?`,
    options:opts(r,[{v:a+2*st+1,type:'contou de 1 em 1'},{v:r+st,type:'pulou um número'},{v:r-1,type:'errou a soma do pulo'}]),
    hint:`Some ${st} ao último número.`,explain:`${a+2*st} mais ${st} dá ${r}.`}},
  pularFalta(){const st=pick([2,5,10]),a=st*rnd(1,5),r=a+st;
    return{skill:'Contar pulando',text:`Qual número está faltando na fila?`,visual:numline([a-st,a,'?',a+2*st]),desc:`de ${st} em ${st}: ${a-st}, ${a}, ?, ${a+2*st}`,
    options:opts(r,[{v:a+1,type:'contou de 1 em 1'},{v:a+2*st,type:'repetiu o próximo'},{v:r+1,type:'errou a soma do pulo'}]),
    hint:'Descubra de quanto em quanto a fila pula.',explain:`A fila pula de ${st} em ${st}. Depois do ${a} vem ${r}.`}},
});
MAT_LESSONS.push(
  {id:'soma-reserva',titulo:'Somar com reserva',icone:'🎒',bncc:'EF02MA06',
   slides:[
    {t:'Às vezes, ao somar as unidades, o resultado passa de 9. Por exemplo: 7 mais 5 dá 12.',v:'<div class="big">7 + 5 = 12</div>'},
    {t:'12 unidades são 1 dezena e 2 unidades. O 2 fica nas unidades e a dezena vai para a coluna das dezenas. É o famoso vai um!',v:blocksHTML(1,2)},
    {t:'27 mais 15: 7 mais 5 dá 12. Fica 2 e vai 1. Depois, 2 mais 1 mais 1 dá 4. O resultado é 42.',v:'<div class="cap" style="color:var(--bad);font-family:var(--display);font-size:28px">1</div>'+cols(27,15,'+',42)}],
   practice:['somaReserva','somaReserva','somaReservaHist','somaReserva','somaReserva','somaReservaHist'],
   quiz:['somaReserva','somaReservaHist','somaReserva','somaReserva','somaReservaHist']},
  {id:'sub-reserva',titulo:'Subtrair com reserva',icone:'🔄',bncc:'EF02MA06',
   slides:[
    {t:'Em 42 menos 17, as unidades são 2 menos 7. Não dá para tirar 7 de 2!',v:cols(42,17,'−')},
    {t:'Então pegamos 1 dezena emprestada. O 4 vira 3, e o 2 vira 12.',v:blocksHTML(3,12)+'<div class="cap">12 unidades soltas</div>'},
    {t:'Agora sim: 12 menos 7 dá 5. E 3 menos 1 dá 2. O resultado é 25.',v:cols(42,17,'−',25)}],
   practice:['subReserva','subReserva','subReservaHist','subReserva','subReserva','subReservaHist'],
   quiz:['subReserva','subReservaHist','subReserva','subReserva','subReservaHist']},
  {id:'pular',titulo:'Contar pulando',icone:'🐸',bncc:'EF02MA09',
   slides:[
    {t:'Podemos contar pulando números. De 2 em 2: 2, 4, 6, 8, 10.',v:numline([2,4,6,8,10])},
    {t:'De 5 em 5: 5, 10, 15, 20, 25. Repare que sempre termina em 5 ou em 0.',v:numline([5,10,15,20,25])},
    {t:'De 10 em 10: 10, 20, 30, 40, 50. Só a dezena muda!',v:numline([10,20,30,40,50])}],
   practice:['pular','pular','pularFalta','pular','pularFalta','pular'],
   quiz:['pular','pularFalta','pular','pularFalta','pular']}
);

/* ---- Português: NH, LH, CH e ordem alfabética ---- */
const DIGRAFOS=[['GALINHA','🐔','NH'],['NINHO','🪺','NH'],['UNHA','💅','NH'],['ARANHA','🕷️','NH'],['MINHOCA','🪱','NH'],['PINHÃO','🌰','NH'],
  ['FOLHA','🍃','LH'],['ABELHA','🐝','LH'],['COELHO','🐰','LH'],['ORELHA','👂','LH'],['TELHADO','🏠','LH'],['OVELHA','🐑','LH'],
  ['CHAVE','🔑','CH'],['CHUVA','🌧️','CH'],['CHAPÉU','👒','CH'],['BICHO','🐛','CH'],['CHINELO','🩴','CH'],['CHOCOLATE','🍫','CH']];
const ALFABETO='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
Object.assign(GEN,{
  digrafo(){const [w,e,d]=pick(DIGRAFOS),blank=w.replace(d,'__');
    return{skill:'NH, LH e CH',text:`Complete a palavra: ${blank}`,speak:`Complete a palavra ${w.toLowerCase()}.`,visual:`<div class="emo" style="font-size:72px">${e}</div><div class="big" style="font-size:48px">${blank}</div>`,desc:w,optClass:'txt',
    options:shuffle(['NH','LH','CH'].map(v=>({v,label:v,ok:v===d,type:v===d?null:`trocou ${d} por ${v}`}))),
    hint:'Fale a palavra devagar e preste atenção no som do meio.',explain:`${w} se escreve com ${d}.`}},
  temDigrafo(){const d=pick(['NH','LH','CH']),cert=pick(DIGRAFOS.filter(x=>x[2]===d)),outros=shuffle(DIGRAFOS.filter(x=>x[2]!==d)).filter((x,i,arr)=>arr.findIndex(y=>y[2]===x[2])===i).slice(0,2);
    return{skill:'NH, LH e CH',text:`Qual palavra tem ${d}?`,visual:'',desc:`palavra com ${d}: ${[cert,...outros].map(x=>x[0]).sort().join(', ')}`,optClass:'txt',
    options:shuffle([cert,...outros].map(x=>({v:x[0],label:`${x[1]} ${x[0]}`,ok:x[2]===d,type:x[2]===d?null:`confundiu ${d} com ${x[2]}`}))),
    hint:`Procure as letras ${d.split('').join(' e ')} juntinhas.`,explain:`${cert[0]} tem ${d}.`}},
  letraDepois(){const i=rnd(0,24),l=ALFABETO[i],r=ALFABETO[i+1];
    return{skill:'Ordem alfabética',text:`Qual letra vem logo depois do ${l}?`,speak:`Qual letra vem logo depois do ${l.toLowerCase()}?`,visual:`<div class="big">${l} → ?</div>`,desc:`depois de ${l}`,optClass:'txt',
    options:shuffle([r,...[ALFABETO[i+2],ALFABETO[i-1],ALFABETO[i+3],ALFABETO[i-2]].filter(x=>x&&x!==r).slice(0,2)].map(v=>({v,label:v,ok:v===r,type:v===r?null:(v===ALFABETO[i-1]?'confundiu antes com depois':'errou a sequência do alfabeto')}))),
    hint:'Cante o alfabeto baixinho até chegar nessa letra.',explain:`No alfabeto, depois do ${l} vem o ${r}.`}},
  primeiraAlf(){const pool=shuffle(PALAVRAS.map(p=>wordOf(p[0]))),ws=[];for(const w of pool){if(!ws.some(x=>x[0]===w[0]))ws.push(w);if(ws.length===3)break}
    const first=[...ws].sort((a,b)=>ALFABETO.indexOf(a[0])-ALFABETO.indexOf(b[0]))[0];
    return{skill:'Ordem alfabética',text:'Qual palavra vem primeiro na ordem alfabética?',visual:'',desc:ws.join(', '),optClass:'txt',
    options:shuffle(ws.map(v=>({v,label:v,ok:v===first,type:v===first?null:'não comparou a primeira letra'}))),
    hint:'Olhe só a primeira letra de cada palavra. Qual vem antes no alfabeto?',explain:`${first} começa com ${first[0]}, que vem antes das outras letras no alfabeto.`}},
});
POR_LESSONS.push(
  {id:'digrafos',titulo:'NH, LH e CH',icone:'🐔',bncc:'EF02LP04',
   slides:[
    {t:'Algumas letras se juntam para fazer um som novo. N e H juntos fazem NH, como em GALINHA.',v:'<div class="emo" style="font-size:64px">🐔</div><div class="big" style="font-size:48px">GALI<b style="color:var(--pri)">NH</b>A</div>'},
    {t:'L e H fazem LH, como em FOLHA. C e H fazem CH, como em CHUVA.',v:'<div class="big" style="font-size:44px">FO<b style="color:var(--pri)">LH</b>A · <b style="color:var(--pri)">CH</b>UVA</div><div class="emo">🍃 🌧️</div>'}],
   practice:['digrafo','digrafo','temDigrafo','digrafo','temDigrafo','digrafo'],
   quiz:['digrafo','temDigrafo','digrafo','digrafo','temDigrafo']},
  {id:'alfabeto',titulo:'Ordem alfabética',icone:'🔤',bncc:'EF02LP07',
   slides:[
    {t:'O alfabeto tem 26 letras, sempre na mesma ordem: A, B, C, D, E, F, G...',v:'<div class="big" style="font-size:36px;letter-spacing:4px">ABCDEFG<br>HIJKLMN<br>OPQRSTU<br>VWXYZ</div>'},
    {t:'Para colocar palavras em ordem alfabética, olhamos a primeira letra. BOLA vem antes de GATO, porque B vem antes de G.',v:'<div class="big" style="font-size:40px"><b style="color:var(--pri)">B</b>OLA → <b style="color:var(--pri)">G</b>ATO</div>'}],
   practice:['letraDepois','primeiraAlf','letraDepois','primeiraAlf','letraDepois','primeiraAlf'],
   quiz:['letraDepois','primeiraAlf','primeiraAlf','letraDepois','primeiraAlf']}
);

/* ---- Ciências: banco de perguntas ---- */
function bankGen(skill,bank){let fila=[];const f=function(){if(!fila.length)fila=shuffle(bank.slice());const it=fila.pop();
  const ops=shuffle([{v:it.a,label:it.a,ok:true,type:null},...it.w.map(x=>({v:x,label:x,ok:false,type:it.erro||'confundiu o conceito'}))]);
  return{skill,text:it.q,visual:it.e?`<div class="emo" style="font-size:72px">${it.e}</div>`:'',desc:it.q,optClass:ops.some(o=>o.label.length>12)?'sent':'txt',options:ops,hint:it.h||'Pense no que você faz no dia a dia.',explain:it.x}};f.banco=bank;return f}
Object.assign(GEN,{
  corpo:bankGen('Corpo humano e higiene',[
    {q:'Para que servem os olhos?',a:'Para ver',w:['Para ouvir','Para sentir cheiro'],e:'👀',x:'Os olhos servem para ver.'},
    {q:'Qual parte do corpo usamos para ouvir?',a:'As orelhas',w:['O nariz','Os joelhos'],e:'👂',x:'Ouvimos com as orelhas.'},
    {q:'Com o nariz nós sentimos o...',a:'Cheiro',w:['Som','Frio da água'],e:'👃',x:'O nariz sente o cheiro das coisas.'},
    {q:'Com a língua nós sentimos o...',a:'Gosto',w:['Cheiro','Barulho'],e:'👅',x:'A língua sente o gosto da comida: doce, salgado, azedo.'},
    {q:'Quando devemos lavar as mãos?',a:'Antes de comer e depois de usar o banheiro',w:['Só no fim de semana','Só quando pintar com tinta'],e:'🧼',x:'Lavamos as mãos antes de comer e depois do banheiro para tirar os germes.'},
    {q:'Quando devemos escovar os dentes?',a:'Depois das refeições',w:['Uma vez por semana','Só quando o dente doer'],e:'🪥',x:'Escovamos os dentes depois de comer para não ter cáries.'},
    {q:'O que ajuda o corpo a crescer forte?',a:'Comer frutas e verduras',w:['Comer só doces','Ficar sem dormir'],e:'🥦',x:'Frutas, verduras e uma boa noite de sono ajudam o corpo a crescer.'},
    {q:'Por que tomamos banho?',a:'Para tirar a sujeira e os germes',w:['Para ficar com fome','Para crescer mais rápido'],e:'🛁',x:'O banho limpa a sujeira e os germes do corpo.'},
    {q:'O que devemos fazer ao espirrar?',a:'Cobrir com o braço',w:['Espirrar no amigo','Espirrar na comida'],e:'🤧',x:'Cobrimos o espirro com o braço para não espalhar germes.'},
    {q:'Com qual sentido percebemos se algo é áspero ou macio?',a:'Tato',w:['Visão','Audição'],e:'✋',x:'O tato, pela pele, sente se algo é macio, áspero, quente ou frio.'}]),
  animais:bankGen('Animais',[
    {q:'Onde vive o peixe?',a:'Na água',w:['Na árvore','No deserto'],e:'🐟',x:'O peixe vive na água e respira por brânquias.'},
    {q:'Qual destes animais tem penas?',a:'Galinha',w:['Cachorro','Peixe'],e:'🪶',x:'As aves, como a galinha, têm o corpo coberto de penas.'},
    {q:'O que a vaca come?',a:'Capim',w:['Carne','Peixe'],e:'🐮',x:'A vaca é herbívora: come capim e outras plantas.'},
    {q:'Qual destes animais nasce de um ovo?',a:'Tartaruga',w:['Gato','Cavalo'],e:'🥚',x:'A tartaruga nasce de um ovo. Gato e cavalo nascem da barriga da mãe.'},
    {q:'Qual destes animais tem o corpo coberto de pelos?',a:'Cachorro',w:['Cobra','Peixe'],e:'🐶',x:'O cachorro é um mamífero e tem pelos.'},
    {q:'Como o passarinho se locomove?',a:'Voando',w:['Só nadando','Rastejando'],e:'🐦',x:'O passarinho voa com as asas.'},
    {q:'Qual destes animais vive na fazenda?',a:'Cavalo',w:['Tubarão','Pinguim'],e:'🐴',x:'O cavalo vive na fazenda. Tubarão vive no mar e pinguim no gelo.'},
    {q:'Qual destes animais come carne?',a:'Leão',w:['Coelho','Vaca'],e:'🦁',x:'O leão é carnívoro: come carne.'},
    {q:'Antes de virar borboleta, ela era uma...',a:'Lagarta',w:['Abelha','Formiga'],e:'🦋',x:'A borboleta nasce como lagarta, vira casulo e depois borboleta.'},
    {q:'Como a cobra se locomove?',a:'Rastejando',w:['Voando','Pulando'],e:'🐍',x:'A cobra não tem pernas: ela rasteja.'}]),
});
const CIE_LESSONS=[
  {id:'corpo',titulo:'Corpo e higiene',icone:'🧼',bncc:'EF02CI',
   slides:[
    {t:'Nosso corpo tem cinco sentidos: visão com os olhos, audição com as orelhas, olfato com o nariz, paladar com a língua e tato com a pele.',v:'<div class="emo" style="font-size:56px">👀 👂 👃 👅 ✋</div>'},
    {t:'Para cuidar do corpo: lavar as mãos, tomar banho, escovar os dentes, comer bem e dormir cedo.',v:'<div class="emo" style="font-size:56px">🧼 🛁 🪥 🥦 😴</div>'}],
   practice:['corpo','corpo','corpo','corpo','corpo','corpo'],quiz:['corpo','corpo','corpo','corpo','corpo']},
  {id:'animais',titulo:'Animais',icone:'🐾',bncc:'EF02CI04',
   slides:[
    {t:'Os animais vivem em lugares diferentes: na água, na terra, nas árvores e até no gelo.',v:'<div class="emo" style="font-size:56px">🐟 🐴 🐒 🐧</div>'},
    {t:'Alguns têm pelos, outros penas, escamas ou casco. Alguns nascem de ovos e outros da barriga da mãe.',v:'<div class="emo" style="font-size:56px">🐶 🐔 🐍 🐢</div>'},
    {t:'Eles também comem coisas diferentes: alguns comem plantas, outros comem carne.',v:'<div class="emo" style="font-size:56px">🐮🌿 &nbsp; 🦁🍖</div>'}],
   practice:['animais','animais','animais','animais','animais','animais'],quiz:['animais','animais','animais','animais','animais']},
];


/* ================= LOTE 2 · 17/11/2026 ================= */
/* ---- Dinheiro (educação financeira) ---- */
const COR_NOTA={2:'#6FA8DC',5:'#B58BD9',10:'#E06666',20:'#F6C342',50:'#E69138'};
function dinheiroHTML(vals){return '<div class="dinheiro">'+vals.map(v=>v===1?'<span class="moeda">R$ 1</span>':`<span class="nota" style="background:${COR_NOTA[v]||'#9BC59D'}">R$ ${v}</span>`).join('')+'</div>'}
function trocoEm(v){const r=[];for(const n of [10,5,2,1])while(v>=n){r.push(n);v-=n}return r}
const ITENS_LOJA=[['🧸','um ursinho'],['⚽','uma bola'],['🪁','uma pipa'],['🖍️','um giz de cera'],['🧃','um suco'],['🍦','um sorvete'],['📒','um caderno'],['🎈','um balão'],['🍫','um chocolate'],['🪀','um ioiô']];
Object.assign(GEN,{
  contarDinheiro(){let vals,t;do{vals=Array.from({length:rnd(2,4)},()=>pick([1,1,2,2,5,10])).sort((a,b)=>b-a);t=vals.reduce((a,b)=>a+b,0)}while(t>30);
    return{skill:'Contar dinheiro',text:'Quanto dinheiro tem aqui, em reais?',visual:dinheiroHTML(vals),desc:vals.map(v=>'R$ '+v).join(' + '),
    options:opts(t,[{v:vals.length,type:'contou as notas em vez dos valores'},{v:t+1,type:'errou a soma'},{v:t-1,type:'errou a soma'}]),
    hint:'Comece pela nota maior e vá somando as outras.',explain:`${vals.join(' + ')} = ${t}. São ${t} reais.`}},
  podeComprar(){const tenho=rnd(4,15),its=shuffle(ITENS_LOJA.slice()).slice(0,3),precos=[rnd(1,tenho),rnd(tenho+1,tenho+8),rnd(tenho+1,tenho+8)];
    return{skill:'Comprar com o que tem',text:`Você tem R$ ${tenho}. O que dá para comprar?`,speak:`Você tem ${tenho} reais. O que dá para comprar?`,visual:dinheiroHTML(trocoEm(tenho)),desc:`tem R$ ${tenho}`,optClass:'txt',
    options:shuffle(its.map((it,i)=>({v:it[1],label:`${it[0]} R$ ${precos[i]}`,ok:i===0,type:i===0?null:'escolheu algo mais caro que o dinheiro'}))),
    hint:'Compare o preço com o dinheiro que você tem. O preço precisa ser igual ou menor.',explain:`${cap1(its[0][1])} custa R$ ${precos[0]}, e você tem R$ ${tenho}. Dá para comprar! Os outros custam mais do que você tem.`}},
  troco(){const pago=pick([5,10,10,20]),preco=rnd(1,pago-1),r=pago-preco,it=pick(ITENS_LOJA);
    return{skill:'Troco',text:`${cap1(it[1])} custa R$ ${preco}. Você pagou com R$ ${pago}. Quanto recebe de troco?`,speak:`${it[1]} custa ${preco} reais. Você pagou com ${pago} reais. Quanto recebe de troco?`,visual:`<div class="emo" style="font-size:56px">${it[0]}</div>`+dinheiroHTML([pago]),desc:`${pago} − ${preco}`,
    options:opts(r,[{v:preco,type:'respondeu o preço'},{v:pago+preco,type:'somou em vez de subtrair'},{v:r+1,type:'errou a conta'}]),
    hint:'Troco é o que sobra: o dinheiro que você deu menos o preço.',explain:`${pago} menos ${preco} dá ${r}. O troco é R$ ${r}.`}},
  guardarMeta(){const g=pick([1,2,5]),k=rnd(2,6),m=g*k,it=pick(ITENS_LOJA);
    return{skill:'Guardar para um objetivo',text:`Você guarda R$ ${g} por semana. Em quantas semanas junta R$ ${m} para comprar ${it[1]}?`,speak:`Você guarda ${g} reais por semana. Em quantas semanas junta ${m} reais?`,visual:`<div class="emo" style="font-size:56px">🐷 → ${it[0]}</div>`,desc:`${m} ÷ ${g}`,
    options:opts(k,[{v:m,type:'respondeu o preço'},{v:k+1,type:'contou uma semana a mais'},{v:k-1,type:'contou uma semana a menos'}]),
    hint:`Conte de ${g} em ${g} até chegar em ${m}. Quantos pulos?`,explain:`Contando de ${g} em ${g}: ${Array.from({length:k},(_,i)=>g*(i+1)).join(', ')}. São ${k} semanas.`}},
  precisarQuerer:(()=>{const P=[['🍞','Comida para o almoço'],['💊','Remédio quando está doente'],['🪥','Escova de dentes'],['🧥','Casaco no frio'],['✏️','Lápis para a escola'],['👟','Sapato que serve no pé'],['💧','Água para beber']],
      Q=[['🧸','Um brinquedo novo'],['🍬','Bala na saída da escola'],['🎮','Videogame'],['🃏','Mais figurinhas'],['🍦','Sorvete'],['✨','Tênis que acende luz'],['🎀','Mais um laço de cabelo']];
    const f=()=>{const pr=Math.random()<.5,it=pick(pr?P:Q),c=pr?'Precisar':'Querer';
      return{skill:'Precisar ou querer',text:`${it[1]}: é precisar ou querer?`,visual:`<div class="emo" style="font-size:72px">${it[0]}</div>`,desc:it[1],optClass:'txt',
      options:['Precisar','Querer'].map(v=>({v,label:v==='Precisar'?'✅ Precisar':'💭 Querer',ok:v===c,type:v===c?null:'confundiu precisar com querer'})),
      hint:'Precisar é o que faz falta para viver bem e com saúde. Querer é o que seria legal ter, mas dá para esperar.',
      explain:pr?`${it[1]} é precisar: faz falta para a saúde e o dia a dia.`:`${it[1]} é querer: é legal, mas dá para viver sem e esperar.`}};f.P=P;f.Q=Q;return f})(),   /* f.P e f.Q: listas ampliáveis nos lotes */
});
const FIN_LESSONS=[
  {id:'dinheiro',titulo:'Moedas e cédulas',icone:'🪙',bncc:'EF02MA20',
   slides:[
    {t:'No Brasil, o nosso dinheiro se chama real. Tem moedas e tem notas, que também se chamam cédulas.',v:dinheiroHTML([1,2,5,10,20])},
    {t:'Para saber quanto dinheiro temos, somamos o valor de cada nota e moeda. Uma nota de 5 e uma de 2 dão 7 reais.',v:dinheiroHTML([5,2])+'<div class="big">= R$ 7</div>'}],
   practice:['contarDinheiro','contarDinheiro','podeComprar','contarDinheiro','podeComprar','contarDinheiro'],quiz:['contarDinheiro','podeComprar','contarDinheiro','podeComprar','contarDinheiro']},
  {id:'troco',titulo:'Comprar e troco',icone:'🛒',bncc:'EF02MA20',
   slides:[
    {t:'Quando pagamos com mais dinheiro do que o preço, recebemos troco. Troco é o que sobra.',v:'<div class="emo" style="font-size:56px">🧃</div>'+dinheiroHTML([10])},
    {t:'O suco custa 3 reais e você pagou com 10. 10 menos 3 dá 7. O troco é 7 reais.',v:'<div class="big">10 − 3 = 7</div>'}],
   practice:['troco','troco','podeComprar','troco','troco','podeComprar'],quiz:['troco','troco','podeComprar','troco','troco']},
  {id:'precisar',titulo:'Precisar, querer e guardar',icone:'🐷',bncc:'Ed. financeira',
   slides:[
    {t:'Algumas coisas a gente precisa, como comida e remédio. Outras a gente quer, como um brinquedo novo. O que a gente quer pode esperar.',v:'<div class="emo" style="font-size:56px">🍞 💊 &nbsp;|&nbsp; 🧸 🎮</div>'},
    {t:'Para comprar algo que queremos, podemos guardar um pouco de dinheiro toda semana no cofrinho até juntar.',v:'<div class="emo" style="font-size:64px">🐷💰</div>'},
    {t:'Uma boa ideia é ter três potes: um para gastar agora, um para guardar para uma meta e um para investir.',v:'<div class="potes"><span>🛍️<b>Gastar</b></span><span>🐷<b>Guardar</b></span><span>📈<b>Investir</b></span></div>'},
    {t:'Investir é deixar o dinheiro quietinho para ele crescer com o tempo. O dinheiro do pote Investir não é para gastar: ele vai ganhando um pouquinho a mais todo mês.',v:'<div class="emo" style="font-size:56px">🌱 → 🌿 → 🌳</div>'}],
   practice:['precisarQuerer','precisarQuerer','guardarMeta','precisarQuerer','guardarMeta','precisarQuerer'],quiz:['precisarQuerer','guardarMeta','precisarQuerer','guardarMeta','precisarQuerer']},
];

/* ---- Lógica ---- */
const SIMBOLOS=[['🔴','🔵','🟡'],['🍎','🍌','🍇'],['⭐','🌙','☀️'],['🐶','🐱','🐭'],['🟥','🟩','🟦']];
const PADROES={AB:[0,1],AAB:[0,0,1],ABB:[0,1,1],ABC:[0,1,2],AABB:[0,0,1,1]};
const SETAS={'⬆️':[0,-1],'➡️':[1,0],'⬇️':[0,1],'⬅️':[-1,0]};
Object.assign(GEN,{
  padrao(){const sim=pick(SIMBOLOS),[nome,pp]=pick(Object.entries(PADROES)),len=pp.length*2+rnd(0,pp.length-1),seq=Array.from({length:len},(_,i)=>sim[pp[i%pp.length]]),r=sim[pp[len%pp.length]];
    return{skill:'Padrões',text:'Qual vem depois na sequência?',visual:`<div class="emo" style="font-size:40px;letter-spacing:6px">${seq.join('')}❓</div>`,desc:`padrão ${nome}: ${seq.join('')}`,optClass:'txt',
    options:shuffle(sim.map(v=>({v,label:v,ok:v===r,type:v===r?null:'não percebeu a repetição'}))),
    hint:'Procure o pedaço que se repete e continue a repetição.',explain:`O pedaço que se repete é ${pp.map(i=>sim[i]).join('')}. Depois vem ${r}.`}},
  setas(){const N=4;let x,y,cam,ex,ey;
    for(;;){x=rnd(0,N-1);y=rnd(0,N-1);cam=[];let cx=x,cy=y;const n=rnd(2,4);
      for(let i=0;i<n;i++){const ops=Object.entries(SETAS).filter(([k,[dx,dy]])=>cx+dx>=0&&cx+dx<N&&cy+dy>=0&&cy+dy<N);const [k,[dx,dy]]=pick(ops);cam.push(k);cx+=dx;cy+=dy}
      if(cx!==x||cy!==y){ex=cx;ey=cy;break}}
    const livres=[];for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(!(i===ex&&j===ey)&&!(i===x&&j===y))livres.push([i,j]);
    const [o1,o2]=shuffle(livres),obj={[`${ex},${ey}`]:'🍎',[`${o1[0]},${o1[1]}`]:'⭐',[`${o2[0]},${o2[1]}`]:'🏠'};
    let g='<div class="grade">';for(let j=0;j<N;j++)for(let i=0;i<N;i++)g+=`<span>${i===x&&j===y?'🤖':(obj[`${i},${j}`]||'')}</span>`;g+='</div>';
    return{skill:'Seguir comandos',text:'O robô segue as setas. Onde ele chega?',visual:g+`<div class="emo" style="font-size:36px">${cam.join(' ')}</div>`,desc:`${cam.join(' ')} a partir de ${x},${y}`,optClass:'txt',
    options:shuffle(['🍎','⭐','🏠'].map(v=>({v,label:v,ok:v==='🍎',type:v==='🍎'?null:'errou a direção de uma seta'}))),
    hint:'Coloque o dedo no robô e ande um quadradinho para cada seta, na ordem.',explain:`Seguindo ${cam.join(' ')} a partir do robô, ele chega na 🍎.`}},
  passos:bankGen('Passo a passo',[
    {q:'Para escovar os dentes, o que fazemos primeiro?',a:'Colocar pasta na escova',w:['Enxaguar a boca','Guardar a escova'],e:'🪥',x:'Primeiro a pasta na escova, depois escovar, depois enxaguar.'},
    {q:'Para plantar uma semente, o que vem primeiro?',a:'Fazer um buraquinho na terra',w:['Regar a planta grande','Colher a flor'],e:'🌱',x:'Primeiro o buraquinho, depois a semente, terra por cima e água.'},
    {q:'Para tomar banho, o que fazemos por último?',a:'Secar com a toalha',w:['Abrir o chuveiro','Passar sabonete'],e:'🛁',x:'O último passo é secar com a toalha.'},
    {q:'Para fazer um sanduíche, o que vem primeiro?',a:'Pegar o pão',w:['Comer o sanduíche','Lavar o prato'],e:'🥪',x:'Primeiro o pão, depois o recheio, e só então comer.'},
    {q:'Para atravessar a rua, o que fazemos primeiro?',a:'Parar e olhar para os dois lados',w:['Correr','Fechar os olhos'],e:'🚦',x:'Primeiro paramos e olhamos para os dois lados, de mãos dadas com um adulto.'},
    {q:'Para calçar o tênis, o que vem antes?',a:'Colocar a meia',w:['Amarrar o cadarço','Sair para brincar'],e:'👟',x:'A meia vem antes do tênis, e o cadarço depois.'},
    {q:'Para fazer um desenho colorido, o que vem primeiro?',a:'Desenhar o contorno',w:['Mostrar para a mamãe','Guardar os lápis'],e:'🎨',x:'Primeiro desenhamos, depois pintamos e por fim guardamos o material.'},
    {q:'De manhã, o que fazemos antes de ir para a escola?',a:'Tomar café da manhã',w:['Jantar','Dormir'],e:'🌅',x:'De manhã tomamos café antes de ir para a escola.'},
    {q:'Para lavar as mãos, o que vem depois de molhar?',a:'Passar sabonete',w:['Secar','Abrir a torneira'],e:'🧼',x:'Molhar, ensaboar, esfregar, enxaguar e secar.'},
    {q:'Para ler um livro, o que fazemos primeiro?',a:'Abrir na primeira página',w:['Ler a última página','Fechar o livro'],e:'📖',x:'Começamos pela primeira página e seguimos em ordem.'}]),
});
const LOG_LESSONS=[
  {id:'padroes',titulo:'Padrões e sequências',icone:'🔁',bncc:'EF02MA10',
   slides:[{t:'Um padrão é algo que se repete sempre do mesmo jeito. Vermelho, azul, vermelho, azul...',v:'<div class="emo" style="font-size:44px">🔴🔵🔴🔵🔴🔵</div>'},
    {t:'Para descobrir o que vem depois, ache o pedaço que se repete e continue.',v:'<div class="emo" style="font-size:44px">🍎🍎🍌 🍎🍎🍌 🍎🍎❓</div>'}],
   practice:['padrao','padrao','padrao','padrao','padrao','padrao'],quiz:['padrao','padrao','padrao','padrao','padrao']},
  {id:'robo',titulo:'Programe o robô',icone:'🤖',bncc:'Computação',
   slides:[{t:'O robô só faz o que as setas mandam. Cada seta é um passo de um quadradinho.',v:'<div class="emo" style="font-size:44px">⬆️ ➡️ ⬇️ ⬅️</div>'},
    {t:'Ele segue as setas na ordem, uma de cada vez. Use o dedo para ajudar!',v:'<div class="emo" style="font-size:44px">🤖 ➡️ ➡️ 🍎</div>'}],
   practice:['setas','setas','setas','setas','setas','setas'],quiz:['setas','setas','setas','setas','setas']},
  {id:'passos',titulo:'Passo a passo',icone:'🪜',bncc:'Computação',
   slides:[{t:'Quase tudo que fazemos tem uma ordem de passos. Se trocar a ordem, não dá certo!',v:'<div class="emo" style="font-size:48px">1️⃣ 2️⃣ 3️⃣</div>'},
    {t:'Calçar o tênis antes da meia não funciona. Primeiro a meia, depois o tênis.',v:'<div class="emo" style="font-size:56px">🧦 → 👟</div>'}],
   practice:['passos','passos','passos','passos','passos','passos'],quiz:['passos','passos','passos','passos','passos']},
];

/* ---- Contas com resposta digitada (evita chute) ---- */
['somaPequena','soma2','somaHist','subPequena','sub2','subHist','somaReserva','somaReservaHist','subReserva','subReservaHist','pular','pularFalta','depois','antes','seq','contarDinheiro','troco','guardarMeta'].forEach(k=>{
  const g=GEN[k];GEN[k]=()=>{const q=g();q.num=true;q.answer=q.options.find(o=>o.ok).v;return q}});

/* ---- Missões fora da tela (uma por semana) ---- */
const MISSOES=[
  {icone:'✏️',materia:'Português',texto:'Copie no caderno, com letra caprichada, uma frase do livro que vocês leram esta semana.'},
  {icone:'🗣️',materia:'Leitura',texto:'Depois de uma leitura, conte a história para alguém da família com as suas palavras.'},
  {icone:'📏',materia:'Matemática',texto:'Com uma régua ou fita métrica, meça 3 objetos da casa e anote quantos centímetros cada um tem.'},
  {icone:'🐷',materia:'Dinheiro',texto:'Separe três potes: Gastar, Guardar e Investir. Divida o dinheirinho da semana entre eles.'},
  {icone:'🛒',materia:'Dinheiro',texto:'No mercado, ajude a encontrar o mais barato entre dois produtos iguais.'},
  {icone:'🌱',materia:'Ciências',texto:'Plante um feijão no algodão molhado e desenhe como ele está a cada 2 dias.'},
  {icone:'🧩',materia:'Lógica',texto:'Monte um caminho no chão e dê comandos (frente, vira à direita) para alguém chegar até o final.'},
  {icone:'🔢',materia:'Matemática',texto:'Conte de 2 em 2 usando tampinhas ou feijões até chegar em 30.'},
  {icone:'🎨',materia:'Inglês',texto:'Ache em casa um objeto de cada cor e diga a cor em inglês: red, blue, yellow, green.'},
  {icone:'🗺️',materia:'Geografia',texto:'Desenhe o caminho da sua casa até a escola, com as coisas que você vê no meio.'},
  {icone:'🏛️',materia:'História',texto:'Pergunte a um avô ou avó do que eles brincavam quando eram crianças e faça um desenho.'},
  {icone:'🧼',materia:'Ciências',texto:'Ensine para a família o jeito certo de lavar as mãos, contando até 20.'},
  {icone:'🕐',materia:'Matemática',texto:'Olhe o relógio na hora do almoço e do jantar e desenhe onde estavam os ponteiros.'},
  {icone:'📚',materia:'Leitura',texto:'Escolha um livro novo na biblioteca ou na estante de casa e leiam juntos.'},
  {icone:'👋',materia:'Inglês',texto:'Durante uma semana, dê bom-dia em inglês para a família: Good morning!'},
  {icone:'🔤',materia:'Português',texto:'Encontre em casa 5 coisas que começam com a letra B e escreva os nomes.'},
];
const LEIT_PERGUNTAS=['O que você acha que vai acontecer agora?','Como o personagem está se sentindo? Por quê?','O que você faria no lugar dele?','Qual foi a parte mais legal até agora?','Tem alguma palavra que você não conhecia?','Onde e quando essa história acontece?','Quem é o personagem principal?','Por que você acha que ele fez isso?','Essa história parece com algo que já aconteceu com você?','Como você acha que a história vai terminar?','Se pudesse mudar o final, como seria?','O que o desenho dessa página mostra?','Qual personagem você mais gostou? Por quê?','O que aconteceu primeiro, depois e por último?','Você daria outro nome para o livro? Qual?'];

/* ================= LOTE 3 · 17/11/2026 · mais variedade, níveis e reforços ================= */
/* Níveis de dificuldade: o app calcula NIVEL[habilidade] (1 a 3) pelo desempenho dela. */
const NIVEL={};const nv=sk=>NIVEL[sk]||1;const LIM={1:30,2:60,3:99,4:999};   // nível 4 (até 1000) só depois da lição de centenas (calcNiveis)
const comoNum=g=>()=>{const q=g();q.num=true;q.answer=q.options.find(o=>o.ok).v;return q};
function addBanco(k,itens,erro){const b=GEN[k].banco;itens.forEach(([q,a,w,e,x])=>b.push({q,a,w,e,x,erro}))}
Object.assign(GEN,{
  depois:comoNum(()=>{const L=LIM[nv('Antes e depois')],n=Math.random()<.4?rnd(1,Math.floor(L/10))*10-1:rnd(1,L-1),a=n+1;return{skill:'Antes e depois',text:`Qual número vem logo depois do ${n}?`,visual:numline([n,'?']),desc:`depois de ${n}`,
    options:opts(a,[{v:n-1,type:'confundiu antes com depois'},{v:n+10,type:'pulou uma dezena'},{v:n+2,type:'errou por 1'}]),hint:'Depois é um a mais. Conte mais um.',explain:n%10===9?`Depois do ${n} a dezena muda: vem o ${a}.`:`Um a mais que ${n} é ${a}.`}}),
  antes:comoNum(()=>{const L=LIM[nv('Antes e depois')],n=Math.random()<.4?rnd(1,Math.floor(L/10))*10:rnd(2,L),a=n-1;return{skill:'Antes e depois',text:`Qual número vem logo antes do ${n}?`,visual:numline(['?',n]),desc:`antes de ${n}`,
    options:opts(a,[{v:n+1,type:'confundiu antes com depois'},{v:n-10,type:'pulou uma dezena'},{v:n-2,type:'errou por 1'}]),hint:'Antes é um a menos. Conte para trás.',explain:n%10===0?`Antes do ${n} vem o ${a}: a dezena anterior termina no 9.`:`Um a menos que ${n} é ${a}.`}}),
  seq:comoNum(()=>{const L=LIM[nv('Antes e depois')],a=rnd(1,L-3),r=a+3;return{skill:'Antes e depois',text:'Qual número completa a fila?',visual:numline([a,a+1,a+2,'?']),desc:`sequência ${a}, ${a+1}, ${a+2}, ?`,
    options:opts(r,[{v:a+2,type:'repetiu o último'},{v:a+4,type:'errou por 1'},{v:a+13,type:'pulou uma dezena'}]),hint:'Cada número é um a mais que o anterior.',explain:`Depois do ${a+2} vem o ${r}.`}}),
  retaFalta:comoNum(()=>{const L=LIM[nv('Reta numérica')],a=rnd(0,L-4),pos=rnd(1,4),arr=[a,a+1,a+2,a+3,a+4],r=arr[pos];arr[pos]='?';return{skill:'Reta numérica',text:'Qual número está escondido na reta?',visual:numline(arr),desc:`reta ${a} a ${a+4}, falta ${r}`,
    options:opts(r,[{v:r+1,type:'contou um a mais'},{v:r-1,type:'contou um a menos'},{v:r+10,type:'confundiu a dezena'}]),hint:'Os números da reta crescem de 1 em 1. Olhe o vizinho da esquerda e some 1.',explain:`O vizinho da esquerda é ${r-1}. Um a mais dá ${r}.`}}),
  vizinhos(){const L=LIM[nv('Reta numérica')],n=rnd(2,L-1);return{skill:'Reta numérica',text:`Quem são os vizinhos do ${n}?`,visual:numline(['?',n,'?'],1),desc:`vizinhos de ${n}`,optClass:'txt',
    options:shuffle([{v:'ok',label:`${n-1} e ${n+1}`,ok:true,type:null},{v:'a',label:`${n} e ${n+2}`,ok:false,type:'errou o vizinho de trás'},{v:'b',label:`${n-10} e ${n+10}`,ok:false,type:'confundiu vizinho com dezena'}]),
    hint:'O vizinho de trás é um a menos. O da frente é um a mais.',explain:`Um a menos que ${n} é ${n-1}. Um a mais é ${n+1}.`}},
  pular:comoNum(()=>{const l=nv('Contar pulando'),st=l===1?pick([10,2]):pick([2,5,10]),max=l===1?(st===10?50:20):l===2?60:100,a=st*rnd(0,Math.max(0,Math.floor(max/st)-3)),seq=[a,a+st,a+2*st],r=a+3*st;
    return{skill:'Contar pulando',text:`Contando de ${st} em ${st}, qual número vem depois?`,visual:numline([...seq,'?']),desc:`de ${st} em ${st}: ${seq.join(', ')}, ?`,
    options:opts(r,[{v:a+2*st+1,type:'contou de 1 em 1'},{v:r+st,type:'pulou um número'},{v:r-1,type:'errou a soma do pulo'}]),hint:`Some ${st} ao último número. Pode usar os dedos!`,explain:`${a+2*st} mais ${st} dá ${r}.`}}),
  pularFalta:comoNum(()=>{const l=nv('Contar pulando'),st=l===1?pick([10,2]):pick([2,5,10]),max=l===1?(st===10?50:20):l===2?60:100,a=st*rnd(1,Math.max(1,Math.floor(max/st)-2)),r=a+st;
    return{skill:'Contar pulando',text:'Qual número está faltando na fila?',visual:numline([a-st,a,'?',a+2*st]),desc:`de ${st} em ${st}: ${a-st}, ${a}, ?, ${a+2*st}`,
    options:opts(r,[{v:a+1,type:'contou de 1 em 1'},{v:a+2*st,type:'repetiu o próximo'},{v:r+1,type:'errou a soma do pulo'}]),hint:'Descubra de quanto em quanto a fila pula.',explain:`A fila pula de ${st} em ${st}. Depois do ${a} vem ${r}.`}}),
  soma2:comoNum(()=>{const l=nv('Somar dezenas e unidades');let a1,b1,a0,b0;if(l===1){a1=rnd(1,3);b1=0;a0=rnd(0,7);b0=rnd(1,9-a0)}else if(l===2){a1=rnd(1,5);b1=rnd(1,8-a1>4?4:8-a1);a0=rnd(0,8);b0=rnd(0,9-a0)}else{a1=rnd(1,7);b1=rnd(1,8-a1);a0=rnd(0,8);b0=rnd(0,9-a0)}
    const a=a1*10+a0,b=b1*10+b0,s=a+b;return{skill:'Somar dezenas e unidades',text:`Quanto é ${a} mais ${b}?`,visual:cols(a,b,'+'),desc:`${a} + ${b}`,
    options:opts(s,[{v:s+10,type:'errou nas dezenas'},{v:s-10,type:'errou nas dezenas'},{v:s+1,type:'errou nas unidades'},{v:a-b,type:'subtraiu em vez de somar'}]),
    hint:'Some primeiro as unidades. Depois some as dezenas.',explain:`Unidades: ${a0} mais ${b0} dá ${a0+b0}. Dezenas: ${a1} mais ${b1} dá ${a1+b1}. Resultado: ${s}.`}}),
  sub2:comoNum(()=>{const l=nv('Subtrair dezenas e unidades');let a1,b1,a0,b0;if(l===1){a1=rnd(1,3);b1=0;a0=rnd(2,9);b0=rnd(1,a0)}else if(l===2){a1=rnd(2,5);b1=rnd(1,a1-1);a0=rnd(1,9);b0=rnd(0,a0)}else{a1=rnd(2,9);b1=rnd(1,a1-1);a0=rnd(1,9);b0=rnd(0,a0)}
    const a=a1*10+a0,b=b1*10+b0,r=a-b;return{skill:'Subtrair dezenas e unidades',text:`Quanto é ${a} menos ${b}?`,visual:cols(a,b,'−'),desc:`${a} − ${b}`,
    options:opts(r,[{v:a+b,type:'somou em vez de subtrair'},{v:r+10,type:'errou nas dezenas'},{v:r-1,type:'errou nas unidades'},{v:r+1,type:'errou nas unidades'}]),
    hint:'Tire primeiro as unidades. Depois tire as dezenas.',explain:`Unidades: ${a0} menos ${b0} dá ${a0-b0}. Dezenas: ${a1} menos ${b1} dá ${a1-b1}. Resultado: ${r}.`}}),
  blocks(){const L=LIM[nv('Ler números com blocos')],t=rnd(1,Math.min(8,Math.floor(L/10))),u=rnd(0,9),n=t*10+u;return{skill:'Ler números com blocos',text:'Que número os blocos mostram?',visual:blocksHTML(t,u),desc:`${t} dezenas e ${u} unidades`,
    options:opts(n,[{v:u*10+t,type:'trocou dezena com unidade'},{v:n+10,type:'contou dezenas errado'},{v:n-1,type:'contou unidades errado'},{v:n+1,type:'contou unidades errado'}]),
    hint:'Conte as barras de 10 em 10. Depois continue contando os cubinhos soltos.',explain:`São ${t} dezenas, que dão ${t*10}, e mais ${u} unidades. ${t*10} mais ${u} é ${n}.`}},
  letraAntes(){const i=rnd(1,25),l=ALFABETO[i],r=ALFABETO[i-1],c=[ALFABETO[i+1],ALFABETO[i-2],ALFABETO[i+2]].filter(x=>x&&x!==r).slice(0,2);
    return{skill:'Ordem alfabética',text:`Qual letra vem logo antes do ${l}?`,speak:`Qual letra vem logo antes do ${l.toLowerCase()}?`,visual:`<div class="big">? → ${l}</div>`,desc:`antes de ${l}`,optClass:'txt',
    options:shuffle([r,...c].map(v=>({v,label:v,ok:v===r,type:v===r?null:(v===ALFABETO[i+1]?'confundiu antes com depois':'errou a sequência do alfabeto')}))),hint:'Cante o alfabeto até chegar nessa letra. Qual cantou logo antes?',explain:`No alfabeto, antes do ${l} vem o ${r}.`}},
  alfaApoio(){const pool=shuffle(PALAVRAS.map(p=>wordOf(p[0]))),ws=[];for(const w of pool){if(!ws.some(x=>x[0]===w[0]))ws.push(w);if(ws.length===3)break}
    const first=[...ws].sort((a,b)=>ALFABETO.indexOf(a[0])-ALFABETO.indexOf(b[0]))[0],ini=ws.map(w=>w[0]);
    return{skill:'Ordem alfabética',text:'Qual palavra vem primeiro na ordem alfabética? Use o alfabeto para ajudar!',speak:'Qual palavra vem primeiro na ordem alfabética? Olhe a primeira letra de cada uma no alfabeto.',
    visual:`<div class="alfa">${ALFABETO.split('').map(c=>`<span class="${ini.includes(c)?'hi':''}">${c}</span>`).join('')}</div>`,desc:ws.join(', ')+' (com apoio)',optClass:'txt',
    options:shuffle(ws.map(v=>({v,label:v,ok:v===first,type:v===first?null:'não comparou a primeira letra'}))),hint:'As letras amarelas são as primeiras de cada palavra. Qual amarela aparece primeiro no alfabeto?',explain:`${first} começa com ${first[0]}, que aparece antes no alfabeto.`}},
});
/* mais palavras para os geradores de Português */
PALAVRAS.push(['PI-PO-CA','🍿'],['LÁ-PIS','✏️'],['BO-NÉ','🧢'],['CA-DEI-RA','🪑'],['GI-RA-FA','🦒'],['ZE-BRA','🦓'],['LE-ÃO','🦁'],['BA-LEI-A','🐋'],['FO-GUE-TE','🚀'],
  ['TE-LE-FO-NE','📞'],['RE-LÓ-GIO','⏰'],['CA-NE-TA','🖊️'],['LI-VRO','📖'],['ES-CO-VA','🪥'],['PEN-TE','🪮'],['CO-E-LHO','🐰'],['CA-CHOR-RO','🐶'],['MO-RAN-GO','🍓'],
  ['LA-RAN-JA','🍊'],['PIZ-ZA','🍕'],['QUEI-JO','🧀'],['SOR-VE-TE','🍦'],['BI-CI-CLE-TA','🚲'],['Ô-NI-BUS','🚌'],['A-VI-ÃO','✈️'],['NA-VI-O','🚢'],['ES-TRE-LA','⭐'],
  ['NU-VEM','☁️'],['TREM','🚆'],['JA-CA-RÉ','🐊'],['CA-RAN-GUE-JO','🦀'],['Ó-CU-LOS','👓'],['CO-RU-JA','🦉']);
RIMAS.push(['CAMA','LAMA'],['FOCA','BOCA'],['SAPO','TRAPO'],['BALEIA','SEREIA'],['LEÃO','FEIJÃO'],['COELHO','JOELHO'],['GALINHA','FARINHA'],['MARTELO','CHINELO'],
  ['NAVIO','RIO'],['PIPOCA','MINHOCA'],['BOLO','COLO'],['GIRAFA','GARRAFA'],['SORVETE','FOGUETE'],['QUEIJO','BEIJO'],['LUA','RUA'],['FITA','BONITA']);
FRASES.push(['A gata','bebe','água'],['O vovô','planta','uma árvore'],['A menina','pula','corda'],['O menino','come','uma banana'],['A Duda','lê','um gibi'],['O Theo','monta','um quebra-cabeça'],
  ['A abelha','faz','o mel'],['A professora','escreve','uma frase'],['A mamãe','prepara','o almoço'],['O cavalo','come','capim'],['A Malu','desenha','uma flor'],['O macaco','pega','a banana'],
  ['O Davi','empina','uma pipa'],['A vaca','dá','leite'],['O bombeiro','apaga','o fogo'],['O vovô','lê','o jornal'],['A Lara','pinta','um quadro'],['O padeiro','faz','o pão']);
DIGRAFOS.push(['BANHO','🛁','NH'],['SONHO','💭','NH'],['GOLFINHO','🐬','NH'],['CAMINHÃO','🚚','NH'],['PINHEIRO','🌲','NH'],['RAINHA','👑','NH'],
  ['MILHO','🌽','LH'],['PALHAÇO','🤡','LH'],['ESPELHO','🪞','LH'],['AGULHA','🪡','LH'],['GALHO','🌳','LH'],['FILHOTE','🐣','LH'],
  ['CHÁ','🍵','CH'],['CACHORRO','🐶','CH'],['MOCHILA','🎒','CH'],['BOLACHA','🍪','CH'],['FLECHA','🏹','CH'],['CHAMA','🔥','CH']);
/* bancos maiores */
addBanco('corpo',[
 ['Qual órgão bombeia o sangue pelo corpo?','O coração',['O pulmão','O estômago'],'❤️','O coração bate e empurra o sangue para o corpo todo.'],
 ['Com qual parte do corpo respiramos o ar?','Os pulmões',['O estômago','O coração'],'🫁','O ar entra pelo nariz e vai para os pulmões.'],
 ['Para onde vai a comida que engolimos?','Para o estômago',['Para os pulmões','Para o coração'],'🍽️','A comida desce até o estômago, onde é digerida.'],
 ['O que protege o nosso cérebro?','Os ossos da cabeça',['O cabelo','As orelhas'],'🧠','O crânio, os ossos da cabeça, protege o cérebro.'],
 ['Quantos sentidos nós temos?','5',['3','7'],'🖐️','Visão, audição, olfato, paladar e tato: 5 sentidos.'],
 ['O que acontece quando corremos muito?','O coração bate mais rápido',['O coração para','Ficamos mais baixos'],'🏃','Correndo, o corpo precisa de mais sangue, e o coração acelera.'],
 ['Por que devemos beber água?','O corpo precisa de água para funcionar',['Para ficar com sono','Só para matar a fome'],'💧','Quase tudo no nosso corpo precisa de água.'],
 ['Qual destes lanches é mais saudável?','Uma fruta',['Um refrigerante','Um pacote de balas'],'🍎','A fruta tem vitaminas e faz bem ao corpo.'],
 ['Quanto tempo devemos esfregar as mãos ao lavar?','Uns 20 segundos',['1 segundo','Só molhar e pronto'],'🧼','Esfregar bem, por uns 20 segundos, tira os germes.'],
 ['Por que dormimos à noite?','Para o corpo descansar e crescer',['Para ficar com fome','Porque o sol manda'],'😴','Dormindo, o corpo descansa e cresce.'],
 ['O que segura o nosso corpo em pé?','Os ossos e os músculos',['A pele','O cabelo'],'🦴','Os ossos são a estrutura, e os músculos fazem o corpo se mexer.'],
 ['Qual sentido usamos para ouvir uma música?','Audição',['Paladar','Olfato'],'🎵','Ouvimos com a audição, pelas orelhas.'],
 ['Qual sentido nos avisa que uma panela está quente?','Tato',['Audição','Paladar'],'♨️','O tato, pela pele, sente o quente e o frio. Cuidado com o fogão!'],
 ['Para que servem os dentes?','Para mastigar a comida',['Para ouvir','Para respirar'],'🦷','Os dentes cortam e mastigam a comida.'],
 ['Por que usamos protetor solar?','Para proteger a pele do sol',['Para ficar com frio','Para crescer o cabelo'],'🧴','O sol forte pode queimar a pele.'],
 ['Quando estamos doentes, o que é certo?','Avisar um adulto e descansar',['Esconder de todo mundo','Tomar remédio sozinha'],'🤒','Remédio, só com um adulto. Avisar e descansar ajuda a sarar.'],
 ['Onde fica o joelho?','Na perna',['No braço','Na cabeça'],'🦵','O joelho fica no meio da perna e deixa a perna dobrar.'],
 ['O que ajuda os dentes a não terem cárie?','Escovar e comer pouco doce',['Comer muito doce','Escovar só no domingo'],'🪥','Escovar sempre e comer menos doce protege os dentes.'],
 ['Qual parte do corpo nos ajuda a pegar as coisas?','As mãos',['Os joelhos','As orelhas'],'✋','Pegamos as coisas com as mãos.'],
 ['Por que devemos cortar as unhas?','Para não juntar sujeira e germes',['Para crescerem mais rápido','Para ouvir melhor'],'💅','Unha grande junta sujeira e germes.']],'confundiu o conceito');
addBanco('animais',[
 ['Qual destes animais vive no mar?','Polvo',['Coelho','Galinha'],'🐙','O polvo vive no mar e tem oito braços.'],
 ['Quantas patas tem uma aranha?','8',['4','6'],'🕷️','A aranha tem 8 patas. Os insetos têm 6.'],
 ['Quantas patas tem um inseto, como a formiga?','6',['4','8'],'🐜','Todo inseto tem 6 patas.'],
 ['Qual animal faz o mel?','Abelha',['Formiga','Borboleta'],'🍯','A abelha faz o mel com o néctar das flores.'],
 ['Qual destes é um mamífero, que mama quando é filhote?','Gato',['Galinha','Sapo'],'🐱','O gatinho mama o leite da mãe: é mamífero.'],
 ['Onde o passarinho coloca seus ovos?','No ninho',['Na água','No formigueiro'],'🪺','Os pássaros fazem ninhos para os ovos.'],
 ['O sapo começa a vida como...','Girino, na água',['Ovo de galinha','Lagarta'],'🐸','O sapo nasce como girino, que vive na água e depois vira sapo.'],
 ['Qual animal muda de cor para se esconder?','Camaleão',['Cachorro','Vaca'],'🦎','O camaleão muda de cor para se camuflar.'],
 ['Qual destes animais só come plantas?','Girafa',['Leão','Tubarão'],'🦒','A girafa é herbívora: come folhas das árvores.'],
 ['O que a baleia faz para respirar?','Sobe até a superfície',['Respira debaixo d’água como o peixe','Fica na areia'],'🐋','A baleia é mamífero e respira ar, por isso sobe à superfície.'],
 ['Qual animal tem um casco duro nas costas?','Tartaruga',['Coelho','Pato'],'🐢','A tartaruga tem um casco que a protege.'],
 ['Por que o urso polar tem pelo grosso?','Para aguentar o frio',['Para nadar mais rápido','Para enxergar melhor'],'🐻‍❄️','O pelo grosso aquece o urso no gelo.'],
 ['Qual animal vive no formigueiro?','Formiga',['Abelha','Minhoca'],'🐜','As formigas vivem juntas no formigueiro.'],
 ['Qual animal anda devagar e carrega a casa nas costas?','Caracol',['Coelho','Cavalo'],'🐌','O caracol carrega a concha, sua casinha.'],
 ['O pinguim vive onde é...','Muito frio',['Muito quente','Seco como o deserto'],'🐧','O pinguim vive em lugares gelados.'],
 ['Qual destes animais voa e é mamífero?','Morcego',['Galinha','Borboleta'],'🦇','O morcego voa, mas mama quando é filhote: é mamífero.'],
 ['Qual animal tem tromba?','Elefante',['Girafa','Zebra'],'🐘','O elefante usa a tromba para pegar comida e água.'],
 ['O que a minhoca faz pela terra?','Deixa a terra fofa e boa para as plantas',['Deixa a terra seca','Come as flores'],'🪱','A minhoca cava túneis e deixa a terra boa.'],
 ['Qual animal tem listras pretas e brancas?','Zebra',['Leão','Girafa'],'🦓','A zebra tem listras pretas e brancas.'],
 ['Como o peixe respira?','Pelas brânquias',['Pelo nariz, como nós','Ele não respira'],'🐠','O peixe respira pelas brânquias, que tiram o ar da água.']],'confundiu o conceito');
addBanco('passos',[
 ['Para fazer um bolo, o que vem primeiro?','Misturar os ingredientes',['Comer o bolo','Tirar do forno'],'🎂','Primeiro mistura, depois assa, e só então come.'],
 ['Depois de colocar a semente na terra, o que fazemos?','Cobrir com terra e regar',['Colher a fruta','Cavar o buraco'],'🌱','O buraco vem antes. Depois da semente, cobrimos e regamos.'],
 ['Para mandar uma carta, o que fazemos por último?','Colocar no correio',['Escrever','Fechar o envelope'],'✉️','Escrever, fechar o envelope e por último colocar no correio.'],
 ['Para lavar a louça, o que vem primeiro?','Tirar os restos de comida',['Secar o prato','Guardar no armário'],'🍽️','Primeiro tiramos os restos, depois lavamos, secamos e guardamos.'],
 ['O que fazemos antes de sair para a escola?','Arrumar a mochila',['Voltar para casa','Assistir à aula'],'🎒','A mochila é arrumada antes de sair.'],
 ['Para fazer suco, o que vem depois de cortar as laranjas?','Espremer',['Beber','Comprar as laranjas'],'🍊','Comprar, cortar, espremer e só então beber.'],
 ['Para montar um quebra-cabeça, o que é bom fazer primeiro?','Montar a borda',['Guardar a caixa','Mostrar pronto'],'🧩','Começar pela borda ajuda a montar o resto.'],
 ['O robô anda 1 passo para frente, 3 vezes. Quantos passos ele andou?','3',['1','6'],'🤖','Repetir 3 vezes 1 passo dá 3 passos.'],
 ['Repita 2 vezes: bater palma. Quantas palmas?','2',['1','4'],'👏','Repetir 2 vezes uma palma dá 2 palmas.'],
 ['Repita 3 vezes: pular. Quantos pulos?','3',['2','6'],'🦘','Repetir 3 vezes um pulo dá 3 pulos.'],
 ['Se chover, levo guarda-chuva. Está chovendo. O que levo?','Guarda-chuva',['Óculos de sol','Boia'],'☔','A condição aconteceu: está chovendo, então levo o guarda-chuva.'],
 ['Se a luz estiver vermelha, paramos. A luz está vermelha. O que fazemos?','Paramos',['Atravessamos correndo','Fechamos os olhos'],'🚦','Luz vermelha: paramos.'],
 ['Se estiver frio, vista o casaco. Está calor. Precisa do casaco?','Não',['Sim','Dois casacos'],'🧥','Só vestimos o casaco se estiver frio. Está calor, então não.'],
 ['Se a terra estiver seca, regue. A terra está molhada. Precisa regar?','Não, já está molhada',['Sim, regue muito','Regue com suco'],'🪴','Só regamos se estiver seca.'],
 ['Para tomar sopa quente, o que fazemos antes?','Esperar esfriar um pouco',['Lavar o prato','Guardar a colher'],'🥣','Esperar esfriar evita queimar a boca.'],
 ['Para escrever no caderno, o que vem primeiro?','Abrir o caderno',['Fechar o caderno','Guardar o lápis'],'📓','Primeiro abrimos o caderno.'],
 ['Para pintar com tinta, o que fazemos no final?','Lavar o pincel',['Molhar o pincel na tinta','Pintar o desenho'],'🖌️','No final, lavamos o pincel.'],
 ['Para ver um filme no cinema, o que vem primeiro?','Comprar o ingresso',['Sair da sala','Ver o final do filme'],'🎬','Primeiro o ingresso, depois o filme.'],
 ['Para andar de bicicleta com segurança, o que vem primeiro?','Colocar o capacete',['Pedalar rápido','Guardar a bicicleta'],'🚲','O capacete vem antes de pedalar.'],
 ['Para guardar os brinquedos, o que fazemos por último?','Fechar a caixa',['Pegar os brinquedos do chão','Colocar na caixa'],'🧸','Pegar, colocar na caixa e por último fechar.']],'errou a ordem dos passos');
/* lições de reforço */
MAT_LESSONS.splice(MAT_LESSONS.findIndex(l=>l.id==='vizinhos')+1,0,
  {id:'reta',titulo:'Reta numérica',icone:'📏',bncc:'EF02MA01',
   slides:[{t:'Na reta numérica, os números andam em fila, de 1 em 1. Cada número é um a mais que o da esquerda.',v:numline([20,21,22,23,24],2)},
    {t:'Todo número tem dois vizinhos: o de trás, que é um a menos, e o da frente, que é um a mais. Os vizinhos do 35 são 34 e 36.',v:numline([34,35,36],1)},
    {t:'Quando chega no 9, a dezena muda: 28, 29, 30, 31. Depois do 29 vem o 30!',v:numline([28,29,30,31],2)}],
   practice:['retaFalta','vizinhos','retaFalta','depois','retaFalta','antes'],quiz:['retaFalta','vizinhos','depois','antes','retaFalta']});
POR_LESSONS.splice(POR_LESSONS.findIndex(l=>l.id==='alfabeto')+1,0,
  {id:'alfabeto-treino',titulo:'Ordem alfabética: treino',icone:'🔡',bncc:'EF02LP07',
   slides:[{t:'Para saber qual palavra vem primeiro, olhe só a primeira letra de cada uma e procure no alfabeto.',v:`<div class="alfa">${ALFABETO.split('').map(c=>`<span class="${'BG'.includes(c)?'hi':''}">${c}</span>`).join('')}</div><div class="big" style="font-size:36px"><b style="color:var(--pri)">B</b>OLA → <b style="color:var(--pri)">G</b>ATO</div>`},
    {t:'O B aparece antes do G no alfabeto. Por isso BOLA vem antes de GATO.',v:'<div class="emo" style="font-size:56px">⚽ → 🐱</div>'}],
   practice:['alfaApoio','letraAntes','alfaApoio','letraDepois','alfaApoio','letraAntes'],quiz:['alfaApoio','primeiraAlf','letraAntes','primeiraAlf','alfaApoio']});

/* ================= LOTE 4 · 17/11/2026 · problemas, horas, formas, medidas, gráficos, textos, História e Geografia ================= */
const bk=(skill,erro,itens)=>bankGen(skill,itens.map(([q,a,w,e,x])=>({q,a,w,e,x,erro})));
const pad2=n=>String(n).padStart(2,'0');
/* ---- Problemas do dia a dia (EF02MA06) ---- */
const PCOISAS=[['figurinhas','f'],['bolinhas de gude','f'],['adesivos','m'],['lápis de cor','m'],['balas','f'],['carrinhos','m'],['conchinhas','f'],['livros','m']];
const qt=g=>g==='f'?'quantas':'quantos';
function probNum(tipo){
  const sk={juntar:'Problemas de somar',tirar:'Problemas de subtrair',comparar:'Problemas de comparar',falta:'Problemas: quanto falta'}[tipo],L=LIM[nv(sk)];
  const n=pick(NOMES),[n1,n2]=shuffle(NOMES.slice()).slice(0,2),[c,g]=pick(PCOISAS);let a,b,r,t,cands,dica,expl;
  if(tipo==='juntar'){a=rnd(2,L-2);b=rnd(2,Math.min(L-a,a>3?a-1:L-a));r=a+b;
    t=pick([`${cap1(n)} tinha ${a} ${c} e ganhou mais ${b}. ${cap1(qt(g))} ${c} tem agora?`,`Numa sala há ${a} meninas e ${b} meninos. Quantas crianças há na sala?`,
      `No ônibus havia ${a} pessoas. No ponto, subiram mais ${b}. Quantas pessoas estão no ônibus agora?`,`${cap1(n)} leu ${a} páginas ontem e ${b} páginas hoje. Quantas páginas leu ao todo?`,
      `Na fruteira há ${a} laranjas e ${b} bananas. Quantas frutas há ao todo?`]);
    cands=[{v:a-b,type:'subtraiu em vez de somar'},{v:r+1,type:'errou a conta'},{v:r-10,type:'errou nas dezenas'}];dica='Juntar, ganhar ou chegar mais: é conta de mais.';expl=`Juntamos: ${a} + ${b} = ${r}.`}
  if(tipo==='tirar'){a=rnd(5,L);b=rnd(1,a-1);r=a-b;
    t=pick([`${cap1(n)} tinha ${a} ${c} e deu ${b} para a irmã. ${cap1(qt(g))} ${c} sobraram?`,`Havia ${a} passarinhos na árvore. ${b} voaram. Quantos ficaram?`,
      `${cap1(n)} tinha ${a} reais e gastou ${b} reais. Quantos reais sobraram?`,`Uma caixa tinha ${a} ovos. ${b} quebraram. Quantos ovos ficaram inteiros?`,
      `O livro tem ${a} páginas. ${cap1(n)} já leu ${b}. Quantas páginas faltam para terminar?`]);
    cands=[{v:a+b,type:'somou em vez de subtrair'},{v:r+1,type:'errou a conta'},{v:b,type:'respondeu a parte que saiu'}];dica='Dar, gastar, perder ou sair: é conta de menos.';expl=`Tiramos: ${a} − ${b} = ${r}.`}
  if(tipo==='comparar'){a=rnd(4,L);b=rnd(1,a-1);r=a-b;
    t=pick([`${cap1(n1)} tem ${a} ${c}. ${cap1(n2)} tem ${b}. ${cap1(qt(g))} ${c} ${n1} tem a mais?`,`O prédio azul tem ${a} andares e o verde tem ${b}. Quantos andares o azul tem a mais?`,
      `Na corrida, ${n1} deu ${a} voltas e ${n2} deu ${b}. Quantas voltas ${n2} deu a menos?`,`Uma caneta custa ${a} reais e um lápis custa ${b} reais. Quantos reais a caneta custa a mais?`]);
    cands=[{v:a+b,type:'somou em vez de comparar'},{v:a,type:'respondeu o número maior'},{v:r+1,type:'errou a conta'}];dica='Para saber quanto um tem a mais, tire o menor do maior.';expl=`Comparamos tirando o menor do maior: ${a} − ${b} = ${r}.`}
  if(tipo==='falta'){b=rnd(5,L);a=rnd(1,b-1);r=b-a;
    t=pick([`${cap1(n)} quer juntar ${b} ${c}. Já tem ${a}. ${cap1(qt(g))} faltam?`,`O álbum tem ${b} figurinhas. ${cap1(n)} já colou ${a}. Quantas faltam para completar?`,
      `${cap1(n)} quer comprar um jogo de ${b} reais. Já tem ${a} reais. Quantos reais faltam?`,`A turma precisa de ${b} cadeiras. Já tem ${a}. Quantas cadeiras faltam?`]);
    cands=[{v:a+b,type:'somou em vez de subtrair'},{v:b,type:'respondeu o total'},{v:r+1,type:'errou a conta'}];dica='Quanto falta: comece no que já tem e conte até o total, ou faça total menos o que já tem.';expl=`O total é ${b} e já tem ${a}: ${b} − ${a} = ${r}.`}
  return{skill:sk,text:t,visual:'',desc:t,options:opts(r,cands),hint:dica,explain:expl,_a:a,_b:b,_r:r,_tipo:tipo};
}
Object.assign(GEN,{
  probJuntar:comoNum(()=>probNum('juntar')),probTirar:comoNum(()=>probNum('tirar')),
  probComparar:comoNum(()=>probNum('comparar')),probFalta:comoNum(()=>probNum('falta')),
  probConta(){const tipo=pick(['juntar','tirar','comparar','falta']),p=probNum(tipo),{_a:a,_b:b}=p;
    const certo=tipo==='juntar'?`${a} + ${b}`:tipo==='falta'?`${b} − ${a}`:`${a} − ${b}`,
      outros=tipo==='juntar'?[[`${a} − ${b}`,'escolheu menos em vez de mais']]:
        [[`${a} + ${b}`,'escolheu mais em vez de menos'],[tipo==='falta'?`${a} − ${b}`:`${b} − ${a}`,'inverteu a ordem da conta']];
    const ops=shuffle([{v:certo,label:certo,ok:true,type:null},...outros.filter(o=>o[0]!==certo).map(([v,type])=>({v,label:v,ok:false,type}))]);
    return{skill:'Escolher a conta',text:p.text+' Qual conta resolve?',speak:p.text+' Qual conta resolve?',visual:'',desc:'conta: '+p.text,optClass:'txt',options:ops,hint:p.hint,explain:p.explain}},
});
/* ---- Dobro, metade e grupos iguais (EF02MA07/08) ---- */
const GRUPOS=[['🍓','pratos','morangos','em cada prato','m'],['🥚','caixas','ovos','em cada caixa','m'],['🐞','folhas','joaninhas','em cada folha','f'],['🍪','pacotes','biscoitos','em cada pacote','m'],['⚽','sacolas','bolas','em cada sacola','f'],['🐟','aquários','peixes','em cada aquário','m'],['🌸','vasos','flores','em cada vaso','f']];
const gruposHTML=(g,k,e)=>`<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${Array(g).fill(`<span style="border:3px dashed var(--pri);border-radius:14px;padding:6px 8px;font-size:26px;max-width:160px;line-height:1.3">${rep(e,k)}</span>`).join('')}</div>`;
function grupoBase(){const l=nv('Grupos iguais'),g=rnd(2,l===1?5:6),k=rnd(2,l===1?5:l===2?6:10),ctx=pick(GRUPOS);return{g,k,ctx}}
Object.assign(GEN,{
  grupos:comoNum(()=>{const{g,k,ctx:[e,pl,it,emc,gen]}=grupoBase(),r=g*k;
    return{skill:'Grupos iguais',text:`São ${g} ${pl} com ${k} ${it} ${emc}. ${cap1(qt(gen))} ${it} ao todo?`,visual:gruposHTML(g,k,e),desc:`${g} grupos de ${k} ${it}`,
      options:opts(r,[{v:g+k,type:'somou os grupos com os itens'},{v:r-k,type:'contou um grupo a menos'},{v:r+k,type:'contou um grupo a mais'}]),
      hint:`Conte de ${k} em ${k}, um grupo de cada vez.`,explain:`${Array(g).fill(k).join(' + ')} = ${r}. ${g} grupos de ${k} dão ${r}.`}}),
  somaRepetida(){const{g,k,ctx:[e,pl,it]}=grupoBase(),certo=Array(g).fill(k).join(' + ');
    const cand=[[`${g} + ${k}`,'somou os grupos com os itens'],[Array(g+1).fill(k).join(' + '),'contou um grupo a mais'],[Array(k).fill(g).join(' + '),'trocou grupos e itens']];
    const ops=[{v:certo,label:certo,ok:true,type:null}];for(const [v,type] of cand)if(ops.length<3&&!ops.some(o=>o.label===v))ops.push({v,label:v,ok:false,type});
    return{skill:'Grupos iguais',text:`Qual conta mostra ${g} ${pl} com ${k} ${it} cada?`,visual:gruposHTML(g,k,e),desc:`conta de ${g} grupos de ${k} ${it}`,optClass:'txt',options:shuffle(ops),
      hint:'Cada grupo vira um número na conta. Quantos grupos? Quantos em cada um?',explain:`São ${g} grupos, e cada um tem ${k}: ${certo}.`}},
  dobro:comoNum(()=>{const l=nv('Dobro e metade'),n=rnd(1,l===1?12:l===2?25:45),r=2*n;
    return{skill:'Dobro e metade',text:`Qual é o dobro de ${n}?`,visual:n<=10?`<div class="emo">${rep('🔵',n)}<span class="op">+</span>${rep('🔵',n)}</div>`:'',desc:`dobro de ${n}`,
      options:opts(r,[{v:n+2,type:'somou 2 em vez de dobrar'},{v:n,type:'respondeu o próprio número'},{v:r+1,type:'errou a conta'}]),
      hint:'Dobro é duas vezes o número: some o número com ele mesmo.',explain:`O dobro de ${n} é ${n} + ${n} = ${r}.`}}),
  metade:comoNum(()=>{const l=nv('Dobro e metade'),r=rnd(1,l===1?10:l===2?25:45),m=2*r;
    return{skill:'Dobro e metade',text:`Qual é a metade de ${m}?`,visual:m<=20?`<div class="emo">${rep('🍬',r)} │ ${rep('🍬',r)}</div>`:'',desc:`metade de ${m}`,
      options:opts(r,[{v:m-2,type:'tirou 2 em vez de dividir'},{v:m*2<=100?m*2:m+1,type:m*2<=100?'dobrou em vez de dividir':'errou a conta'},{v:r+1,type:'dividiu em partes diferentes'}]),
      hint:'Metade é dividir em duas partes iguais. Que número somado com ele mesmo dá esse?',explain:`${r} + ${r} = ${m}. Então a metade de ${m} é ${r}.`}}),
});
/* ---- Horas e calendário (EF02MA18/19) ---- */
function relogioSVG(h,m){const ah=((h%12)+m/60)*30*Math.PI/180,am=m*6*Math.PI/180,P=(a,r)=>[(100+r*Math.sin(a)).toFixed(1),(100-r*Math.cos(a)).toFixed(1)];
  let s=`<svg viewBox="0 0 200 200" style="width:200px;max-width:70vw"><circle cx="100" cy="100" r="92" fill="#fff" stroke="#1D2846" stroke-width="5"/>`;
  for(let i=1;i<=12;i++){const [x,y]=P(i*Math.PI/6,72);s+=`<text x="${x}" y="${(+y+7).toFixed(1)}" text-anchor="middle" font-size="20" font-weight="700" fill="#1D2846">${i}</text>`}
  const [hx,hy]=P(ah,46),[mx,my]=P(am,74);
  return s+`<line x1="100" y1="100" x2="${mx}" y2="${my}" stroke="#3557E8" stroke-width="5" stroke-linecap="round"/><line x1="100" y1="100" x2="${hx}" y2="${hy}" stroke="#E5484D" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="100" r="6" fill="#1D2846"/></svg>`}
const DIAS=['domingo','segunda-feira','terça-feira','quarta-feira','quinta-feira','sexta-feira','sábado'],MESES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const CAL_FATOS=[['Quantos dias tem uma semana?','7 dias',['5 dias','10 dias'],'Uma semana tem 7 dias: de domingo a sábado.'],['Quantos meses tem um ano?','12 meses',['7 meses','10 meses'],'Um ano tem 12 meses: de janeiro a dezembro.'],
  ['Quais dias são o fim de semana?','Sábado e domingo',['Segunda e terça','Quarta e quinta'],'Sábado e domingo formam o fim de semana.'],['Qual é o primeiro mês do ano?','Janeiro',['Dezembro','Março'],'O ano começa em janeiro.'],
  ['Qual é o último mês do ano?','Dezembro',['Janeiro','Novembro'],'O ano termina em dezembro.'],['Em que mês é o Natal?','Dezembro',['Junho','Abril'],'O Natal é no dia 25 de dezembro.'],
  ['Quantas vezes por ano fazemos aniversário?','Uma vez',['Todo mês','Toda semana'],'O aniversário acontece uma vez por ano, sempre no mesmo dia.'],['O que usamos para ver os dias e os meses?','Calendário',['Relógio','Régua'],'O calendário mostra os dias, as semanas e os meses.']];
Object.assign(GEN,{
  relogio(){const l=nv('Horas no relógio'),h=rnd(1,12),m=l===1?0:l===2?pick([0,30]):pick([0,30,15,45]),lab=(hh,mm)=>`${hh}:${pad2(mm)}`,prox=h%12+1;
    const cand=m===0?[[lab(prox,0),'leu o número vizinho'],[lab(h,30),'confundiu hora cheia com meia hora'],...(h!==12?[[lab(12,h*5),'trocou os ponteiros']]:[])]
      :[[lab(h,m/5),'leu o número sem contar de 5 em 5'],[lab(h,0),'ignorou o ponteiro grande'],[lab(m>=30?prox:(h===1?12:h-1),m),'leu a hora errada']];
    const ops=[{v:lab(h,m),label:lab(h,m),ok:true,type:null}];for(const [v,type] of shuffle(cand))if(ops.length<3&&!ops.some(o=>o.label===v))ops.push({v,label:v,ok:false,type});
    return{skill:'Horas no relógio',text:'Que horas o relógio está mostrando?',visual:relogioSVG(h,m),desc:`relógio ${lab(h,m)}`,options:shuffle(ops),
      hint:'O ponteiro pequeno e vermelho mostra a hora. O grande e azul mostra os minutos: cada número vale 5 minutos.',
      explain:m===0?`O ponteiro grande está no 12 e o pequeno no ${h}: são ${h} horas em ponto, ${lab(h,0)}.`:`O ponteiro pequeno já passou do ${h} e o grande está no ${m/5}. Contando de 5 em 5 até o ${m/5}: ${m} minutos. São ${lab(h,m)}.`}},
  duracao:comoNum(()=>{const[ev,art]=pick([['a aula','A aula'],['o passeio','O passeio'],['o filme','O filme'],['a festa','A festa'],['a viagem','A viagem'],['o jogo','O jogo']]),h=rnd(1,8),d=rnd(1,4),f=h+d;
    return{skill:'Duração do tempo',text:`${art} começou ${h===1?'à 1 hora':`às ${h} horas`} e terminou às ${f} horas. Quantas horas durou?`,visual:`<div style="display:flex;gap:16px;justify-content:center;align-items:center">${relogioSVG(h,0).replace('width:200px','width:120px')}<b style="font-size:32px">→</b>${relogioSVG(f,0).replace('width:200px','width:120px')}</div>`,desc:`${ev} das ${h} às ${f}`,
      options:opts(d,[{v:f,type:'respondeu a hora do fim'},{v:d+1,type:'contou a hora do começo também'},{v:h,type:'respondeu a hora do começo'}]),
      hint:`Comece no ${h} e conte as horas até chegar no ${f}.`,explain:`Do ${h} até o ${f}: ${Array.from({length:d},(_,i)=>h+i+1).join(', ')}. Durou ${d} ${d===1?'hora':'horas'}.`}}),
  calendario(){const t=pick(['diaDepois','ontem','amanha','mesDepois','mesAntes','fato']),C=cap1;let q,a,w,x;
    if(t==='fato'){const f=pick(CAL_FATOS);q=f[0];a=f[1];w=f[2].map(v=>[v,'não lembrou do calendário']);x=f[3]}
    else if(t.startsWith('mes')){const i=rnd(0,11),M=MESES,dep=t==='mesDepois';q=dep?`Que mês vem depois de ${M[i]}?`:`Que mês vem antes de ${M[i]}?`;a=C(M[(i+(dep?1:11))%12]);
      w=[[C(M[(i+(dep?11:1))%12]),'confundiu antes com depois'],[C(M[(i+(dep?2:10))%12]),'pulou um mês']];x=`Na ordem dos meses: ${C(M[(i+11)%12])}, ${M[i]}, ${M[(i+1)%12]}.`}
    else{const i=rnd(0,6),D=DIAS,dep=t!=='ontem';q=t==='diaDepois'?`Que dia da semana vem depois de ${D[i]}?`:t==='ontem'?`Se hoje é ${D[i]}, que dia foi ontem?`:`Se hoje é ${D[i]}, que dia será amanhã?`;
      a=C(D[(i+(dep?1:6))%7]);w=[[C(D[(i+(dep?6:1))%7]),t==='diaDepois'?'confundiu antes com depois':'confundiu ontem com amanhã'],[C(D[(i+(dep?2:5))%7]),'pulou um dia']];x=`Na ordem da semana: ${C(D[(i+6)%7])}, ${D[i]}, ${D[(i+1)%7]}.`}
    const ops=shuffle([{v:a,label:a,ok:true,type:null},...w.map(([v,type])=>({v,label:v,ok:false,type}))]);
    return{skill:'Calendário',text:q,visual:'<div class="emo" style="font-size:56px">📅</div>',desc:q,optClass:'txt',options:ops,hint:'Fale os dias da semana ou os meses em ordem, bem devagar.',explain:x}},
});
/* ---- Formas (EF02MA14/15) ---- */
const FORMAS={circulo:['Círculo',0,0,'<circle cx="80" cy="60" r="48"/>'],quadrado:['Quadrado',4,4,'<rect x="32" y="12" width="96" height="96"/>'],retangulo:['Retângulo',4,4,'<rect x="8" y="27" width="144" height="66"/>'],triangulo:['Triângulo',3,3,'<polygon points="80,8 148,112 12,112"/>']};
const CORES_F=['#E06666','#6FA8DC','#F6C342','#93C47D'];
Object.assign(GEN,{
  formaPlana(){const k=pick(Object.keys(FORMAS)),[nome,lados,vert,svg]=FORMAS[k],ci=rnd(0,3),rot=k==='circulo'?0:pick([0,0,15,30]),t=pick(['nome','nome','lados','vertices']);
    const vis=`<svg viewBox="0 0 160 120" style="width:220px;max-width:70vw"><g fill="${CORES_F[ci]}" stroke="#1D2846" stroke-width="3" transform="rotate(${rot} 80 60)">${svg}</g></svg>`;let ops,text,expl;
    if(t==='nome'){const outros=shuffle(Object.keys(FORMAS).filter(x=>x!==k)).slice(0,2);if(k==='quadrado'&&!outros.includes('retangulo'))outros[0]='retangulo';if(k==='retangulo'&&!outros.includes('quadrado'))outros[0]='quadrado';
      ops=[{v:nome,label:nome,ok:true,type:null},...outros.map(o=>({v:FORMAS[o][0],label:FORMAS[o][0],ok:false,type:(k+o).includes('quadrado')&&(k+o).includes('retangulo')?'confundiu quadrado com retângulo':'confundiu as formas'}))];
      text='Qual é o nome desta forma?';expl=k==='quadrado'?'O quadrado tem 4 lados do mesmo tamanho.':k==='retangulo'?'O retângulo tem 4 lados: dois compridos e dois curtos.':k==='circulo'?'O círculo é redondo e não tem lados retos nem cantos.':'O triângulo tem 3 lados e 3 cantos.'}
    else{const certo=t==='lados'?lados:vert,lb=v=>v===0?'Nenhum':String(v);
      ops=['Nenhum','3','4'].map(v=>({v,label:v,ok:v===lb(certo),type:v===lb(certo)?null:t==='lados'?'contou os lados errado':'contou os cantos errado'}));
      text=t==='lados'?'Quantos lados retos tem esta forma?':'Quantos cantos (vértices) tem esta forma?';expl=k==='circulo'?'O círculo é todo curvo: não tem lados retos nem cantos.':`O ${nome.toLowerCase()} tem ${lados} lados e ${vert} cantos.`}
    return{skill:'Formas planas',text,visual:vis,desc:`${t} ${k} cor${ci} giro${rot}`,optClass:'txt',options:shuffle(ops),hint:'Passe o dedo pela borda da forma e conte os lados e as pontas.',explain:expl}},
  solidos:bk('Sólidos geométricos','confundiu os sólidos',[
    ['Uma bola de futebol parece com qual forma?','Esfera',['Cubo','Cone'],'⚽','A bola é redonda por todos os lados: é uma esfera.'],
    ['Um dado parece com qual forma?','Cubo',['Esfera','Cilindro'],'🎲','O dado tem 6 faces quadradas: é um cubo.'],
    ['Uma lata de milho parece com qual forma?','Cilindro',['Cubo','Cone'],'🥫','A lata tem duas bases redondas e um lado que rola: é um cilindro.'],
    ['Uma casquinha de sorvete parece com qual forma?','Cone',['Esfera','Cubo'],'🍦','A casquinha tem uma base redonda e uma ponta: é um cone.'],
    ['Uma caixa de sapato parece com qual forma?','Bloco retangular',['Esfera','Cone'],'📦','A caixa tem faces retangulares: é um bloco retangular.'],
    ['Uma laranja parece com qual forma?','Esfera',['Cilindro','Cubo'],'🍊','A laranja é redonda como uma bola: parece uma esfera.'],
    ['Um chapéu de festa parece com qual forma?','Cone',['Cubo','Cilindro'],'🥳','O chapéu de festa tem uma ponta e uma base redonda: é um cone.'],
    ['Uma vela comprida parece com qual forma?','Cilindro',['Esfera','Cone'],'🕯️','A vela é comprida e redonda dos lados: é um cilindro.'],
    ['Qual destas formas rola com facilidade?','Esfera',['Cubo','Bloco retangular'],'🛝','A esfera não tem cantos, então rola para todo lado.'],
    ['Qual forma tem todas as faces quadradas?','Cubo',['Esfera','Cone'],'🧊','O cubo tem 6 faces, e todas são quadrados iguais.'],
    ['Qual forma não tem nenhuma ponta?','Esfera',['Cubo','Pirâmide'],'🔮','A esfera é toda redonda: não tem pontas.'],
    ['Um tijolo parece com qual forma?','Bloco retangular',['Cone','Esfera'],'🧱','O tijolo tem faces retangulares: é um bloco retangular.'],
    ['As pirâmides do Egito têm a forma de...','Pirâmide',['Esfera','Cilindro'],'🏜️','Elas têm a base no chão e os lados que se encontram numa ponta lá em cima.'],
    ['Qual destas é uma figura plana, achatada como um desenho?','Círculo',['Esfera','Cubo'],'✏️','O círculo é plano, como um desenho no papel. A esfera é a bola, que tem volume.'],
    ['Um globo terrestre parece com qual forma?','Esfera',['Cubo','Cone'],'🌍','O globo é redondo como uma bola: é uma esfera.']]),
});
/* ---- Medidas (EF02MA16/17) ---- */
function reguaSVG(s,n){let t='';for(let i=0;i<=15;i++){const x=20+i*20;t+=`<line x1="${x}" y1="58" x2="${x}" y2="${i%5===0?78:70}" stroke="#1D2846" stroke-width="2"/><text x="${x}" y="96" text-anchor="middle" font-size="13" fill="#1D2846">${i}</text>`}
  return`<svg viewBox="0 0 340 105" style="width:440px;max-width:92vw"><rect x="${20+s*20}" y="20" width="${n*20}" height="26" rx="8" fill="#F6C342" stroke="#1D2846" stroke-width="2"/><polygon points="${20+(s+n)*20},20 ${20+(s+n)*20+0},46 ${20+(s+n)*20},33" fill="#1D2846"/><rect x="10" y="56" width="320" height="46" rx="6" fill="#FFF3D1" stroke="#1D2846" stroke-width="2"/>${t}</svg>`}
Object.assign(GEN,{
  regua:comoNum(()=>{const l=nv('Medir com régua'),s=l===1?0:rnd(1,5),n=rnd(2,15-s),f=s+n;
    return{skill:'Medir com régua',text:'Quantos centímetros mede a barra amarela?',visual:reguaSVG(s,n),desc:`régua de ${s} a ${f}`,
      options:opts(n,[...(s>0?[{v:f,type:'leu só o número do fim'}]:[]),{v:n+1,type:'contou os riscos em vez dos espaços'},{v:n-1,type:'errou a contagem'}]),
      hint:s?'A barra não começa no 0. Faça o número do fim menos o número do começo.':'Veja em que número a barra termina. Ela começa no 0.',
      explain:s?`A barra vai do ${s} até o ${f}. ${f} − ${s} = ${n} centímetros.`:`A barra começa no 0 e termina no ${n}: mede ${n} centímetros.`}}),
  medidas:bk('Medidas','confundiu as medidas',[
    ['Para medir o comprimento da mesa, usamos...','Fita métrica',['Balança','Copo'],'📏','A fita métrica mede o comprimento.'],
    ['Para saber quanto pesa uma melancia, usamos...','Balança',['Régua','Relógio'],'⚖️','A balança mede o peso (a massa).'],
    ['Uma garrafa grande de suco tem 2...','Litros',['Metros','Quilos'],'🧃','Líquidos são medidos em litros.'],
    ['Um saco de arroz pesa 5...','Quilos',['Litros','Metros'],'🍚','O peso é medido em quilos (quilogramas).'],
    ['O que é mais pesado?','Uma melancia',['Uma uva','Uma pena'],'🍉','A melancia é bem mais pesada que a uva e a pena.'],
    ['O que é mais leve?','Uma pena',['Um tijolo','Uma melancia'],'🪶','A pena é levinha.'],
    ['O que é mais comprido?','Um ônibus',['Um lápis','Uma formiga'],'🚌','O ônibus é muito mais comprido.'],
    ['Em qual cabe mais água?','Um balde',['Uma xícara','Uma colher'],'🪣','O balde tem a maior capacidade: cabe mais água.'],
    ['Para medir um lápis, usamos...','Centímetros',['Quilos','Litros'],'✏️','Coisas pequenas medimos em centímetros, com a régua.'],
    ['Para medir a altura de uma pessoa, usamos...','Metros e centímetros',['Litros','Quilos'],'🧍','Altura é comprimento: metros e centímetros.'],
    ['O leite da caixinha vem em 1...','Litro',['Metro','Quilo'],'🥛','Leite é líquido: medimos em litros.'],
    ['Para medir a febre, usamos...','Termômetro',['Régua','Balança'],'🌡️','O termômetro mede a temperatura do corpo.'],
    ['Ana mediu a mesa e contou 8 palmos. O papai contou 5. Por que deu diferente?','O palmo do papai é maior',['A mesa mudou de tamanho','A Ana contou errado'],'✋','Mãos de tamanhos diferentes dão medidas diferentes. Por isso usamos a régua!'],
    ['Quantos centímetros tem 1 metro?','100',['10','1000'],'📐','Um metro tem 100 centímetros.'],
    ['Qual tem menos capacidade?','Uma colher',['Um balde','Uma panela'],'🥄','Na colher cabe pouca coisa.']]),
});
/* ---- Gráficos e tabelas (EF02MA22/23) ---- */
const FRUTAS=[['🍎','maçã'],['🍌','banana'],['🍇','uva'],['🍓','morango'],['🍉','melancia'],['🍊','laranja'],['🍍','abacaxi']];
Object.assign(GEN,{
  grafico(){const k=rnd(3,4),cats=shuffle(FRUTAS.slice()).slice(0,k),vals=shuffle([1,2,3,4,5,6,7,8]).slice(0,k),mx=vals.indexOf(Math.max(...vals)),mn=vals.indexOf(Math.min(...vals));
    const vis=`<div style="display:inline-block;text-align:left;background:#fff;border-radius:14px;padding:10px 14px"><b>Fruta preferida da turma</b>${cats.map((c,i)=>`<div style="display:flex;align-items:center;gap:8px;margin-top:6px"><span style="font-size:30px;width:38px">${c[0]}</span>${'<i style="display:inline-block;width:22px;height:22px;background:#3557E8;border-radius:5px"></i>'.repeat(vals[i])}</div>`).join('')}<div class="muted" style="font-size:14px;margin-top:6px">Cada quadradinho = 1 criança</div></div>`;
    const t=pick(['mais','menos','quantos','quantos','diferenca','total']),nm=i=>`${cats[i][0]} ${cap1(cats[i][1])}`;let text,ops,expl;
    if(t==='mais'||t==='menos'){const ok=t==='mais'?mx:mn;text=`Qual fruta teve ${t==='mais'?'MAIS':'MENOS'} votos?`;
      ops=cats.map((c,i)=>({v:c[1],label:nm(i),ok:i===ok,type:i===ok?null:(i===(t==='mais'?mn:mx)?'confundiu mais com menos':'leu o gráfico errado')}));expl=`A barra ${t==='mais'?'mais comprida':'mais curta'} é a de ${cats[ok][1]}, com ${vals[ok]}.`}
    else if(t==='quantos'){const i=rnd(0,k-1),o=vals.find((v,j)=>j!==i);text=`Quantas crianças escolheram ${cats[i][1]}?`;ops=opts(vals[i],[{v:o,type:'olhou a linha errada'},{v:vals[i]+1,type:'contou um a mais'},{v:vals[i]-1,type:'contou um a menos'}]);expl=`Na linha da ${cats[i][1]} há ${vals[i]} quadradinhos.`}
    else if(t==='diferenca'){const j=mx===0?1:0,r=vals[mx]-vals[j];text=`Quantas crianças a mais escolheram ${cats[mx][1]} do que ${cats[j][1]}?`;
      ops=opts(r,[{v:vals[mx]+vals[j],type:'somou em vez de comparar'},{v:vals[mx],type:'respondeu só o maior'},{v:r+1,type:'errou a conta'}]);expl=`${vals[mx]} − ${vals[j]} = ${r}.`}
    else{const s=vals.reduce((a,b)=>a+b,0);text='Quantas crianças votaram ao todo?';ops=opts(s,[{v:k,type:'contou as frutas em vez dos votos'},{v:s+1,type:'errou a soma'},{v:s-1,type:'errou a soma'}]);expl=`${vals.join(' + ')} = ${s}.`}
    return{skill:'Ler gráficos',text,visual:vis,desc:`${t} ${cats.map(c=>c[1]).join(',')} ${vals.join(',')}`,optClass:t==='mais'||t==='menos'?'txt':'',options:t==='mais'||t==='menos'?shuffle(ops):ops,hint:'Cada quadradinho vale 1. Conte os quadradinhos de cada linha.',explain:expl}},
});
MAT_LESSONS.push(
  {id:'problemas',titulo:'Problemas do dia a dia',icone:'🧠',bncc:'EF02MA06',
   slides:[{t:'Num problema, leia com calma e descubra o que está acontecendo: alguém ganhou, perdeu, comparou ou falta alguma coisa?',v:'<div class="emo" style="font-size:56px">📖 🤔 ➕➖</div>'},
    {t:'Ganhar, juntar ou chegar mais: conta de MAIS. Dar, gastar, perder ou sair: conta de MENOS.',v:'<div class="big" style="font-size:30px">🎁 ganhou → <b style="color:var(--ok)">+</b><br>🎈 voou → <b style="color:var(--bad)">−</b></div>'},
    {t:'Para saber quanto um tem a mais, ou quanto falta, também usamos a conta de menos: o maior menos o menor.',v:'<div class="big" style="font-size:30px">12 − 8 = 4</div>'}],
   practice:['probConta','probJuntar','probTirar','probConta','probComparar','probFalta'],quiz:['probJuntar','probTirar','probComparar','probFalta','probConta']},
  {id:'dobro-metade',titulo:'Dobro e metade',icone:'✌️',bncc:'EF02MA08',
   slides:[{t:'O dobro é duas vezes o mesmo número. O dobro de 4 é 4 + 4, que dá 8.',v:'<div class="emo">🔵🔵🔵🔵<span class="op">+</span>🔵🔵🔵🔵</div>'},
    {t:'A metade é dividir em duas partes iguais. A metade de 8 é 4, porque 4 + 4 = 8.',v:'<div class="emo">🍬🍬🍬🍬 │ 🍬🍬🍬🍬</div>'}],
   practice:['dobro','dobro','metade','dobro','metade','metade'],quiz:['dobro','metade','dobro','metade','dobro']},
  {id:'grupos',titulo:'Grupos iguais',icone:'🍓',bncc:'EF02MA07',
   slides:[{t:'Quando temos grupos com a mesma quantidade, podemos contar pulando. 3 pratos com 2 morangos: 2, 4, 6.',v:gruposHTML(3,2,'🍓')},
    {t:'Também dá para somar o mesmo número várias vezes: 2 + 2 + 2 = 6. Isso é o começo da multiplicação!',v:'<div class="big" style="font-size:34px">2 + 2 + 2 = 6</div>'}],
   practice:['grupos','somaRepetida','grupos','grupos','somaRepetida','grupos'],quiz:['grupos','somaRepetida','grupos','grupos','somaRepetida']},
  {id:'relogio',titulo:'Horas no relógio',icone:'🕐',bncc:'EF02MA19',
   slides:[{t:'O relógio tem dois ponteiros. O pequeno e vermelho mostra a HORA. O grande e azul mostra os MINUTOS.',v:relogioSVG(3,0)},
    {t:'Quando o ponteiro grande está no 12, é hora em ponto. Aqui são 3 horas: 3:00.',v:relogioSVG(3,0)},
    {t:'Quando o ponteiro grande está no 6, é meia hora: 30 minutos. Aqui são 3 e meia: 3:30.',v:relogioSVG(3,30)}],
   practice:['relogio','relogio','duracao','relogio','duracao','relogio'],quiz:['relogio','duracao','relogio','relogio','duracao']},
  {id:'calendario',titulo:'Dias, semanas e meses',icone:'📅',bncc:'EF02MA18',
   slides:[{t:'A semana tem 7 dias: domingo, segunda, terça, quarta, quinta, sexta e sábado.',v:'<div class="emo" style="font-size:44px">📅 7</div>'},
    {t:'O ano tem 12 meses. Começa em janeiro e termina em dezembro.',v:'<div class="emo" style="font-size:44px">🎆 janeiro … dezembro 🎄</div>'},
    {t:'Ontem já passou. Hoje é agora. Amanhã ainda vai chegar.',v:'<div class="emo" style="font-size:44px">⬅️ ontem · hoje · amanhã ➡️</div>'}],
   practice:['calendario','calendario','calendario','calendario','calendario','calendario'],quiz:['calendario','calendario','calendario','calendario','calendario']},
  {id:'formas',titulo:'Formas e sólidos',icone:'🔺',bncc:'EF02MA14/15',
   slides:[{t:'Formas planas são achatadas, como um desenho: círculo, quadrado, retângulo e triângulo.',v:`<svg viewBox="0 0 330 80" style="width:330px;max-width:90vw"><circle cx="40" cy="40" r="32" fill="#E06666"/><rect x="95" y="8" width="64" height="64" fill="#6FA8DC"/><rect x="180" y="20" width="70" height="40" fill="#F6C342"/><polygon points="295,6 328,74 262,74" fill="#93C47D"/></svg>`},
    {t:'O quadrado tem 4 lados iguais. O retângulo tem 4 lados, dois compridos e dois curtos. O triângulo tem 3 lados.',v:'<div class="emo" style="font-size:44px">🟦 ▬ 🔺</div>'},
    {t:'Sólidos têm volume e dá para pegar: a bola é uma esfera, o dado é um cubo, a lata é um cilindro e a casquinha é um cone.',v:'<div class="emo" style="font-size:48px">⚽ 🎲 🥫 🍦</div>'}],
   practice:['formaPlana','formaPlana','solidos','formaPlana','solidos','solidos'],quiz:['formaPlana','solidos','formaPlana','solidos','formaPlana']},
  {id:'medidas',titulo:'Medidas',icone:'📏',bncc:'EF02MA16/17',
   slides:[{t:'Para medir o comprimento usamos a régua ou a fita métrica, em centímetros e metros.',v:reguaSVG(0,6)},
    {t:'Na régua, comece sempre no 0. Se a coisa começa em outro número, faça o fim menos o começo.',v:reguaSVG(2,5)},
    {t:'O peso medimos em quilos, na balança. Os líquidos medimos em litros.',v:'<div class="emo" style="font-size:48px">⚖️ 🍚 &nbsp; 🥛 1 L</div>'}],
   practice:['regua','regua','medidas','regua','medidas','medidas'],quiz:['regua','medidas','regua','medidas','regua']},
  {id:'graficos',titulo:'Gráficos',icone:'📊',bncc:'EF02MA22/23',
   slides:[{t:'Um gráfico mostra quantidades com desenhos ou barras. Aqui, cada quadradinho é uma criança que votou.',v:'<div class="emo" style="font-size:40px">🍎 🟦🟦🟦<br>🍌 🟦🟦</div>'},
    {t:'A linha mais comprida tem MAIS votos. A mais curta tem MENOS. Para saber quantos a mais, faça o maior menos o menor.',v:'<div class="big" style="font-size:30px">3 − 2 = 1</div>'}],
   practice:['grafico','grafico','grafico','grafico','grafico','grafico'],quiz:['grafico','grafico','grafico','grafico','grafico']},
);

/* ---- Português: ler e entender textos curtos (EF12LP01/EF02LP12/EF12LP04) ---- */
const TEXTOS=[
 ['A pipa de Caio','Caio fez uma pipa amarela com o avô. No sábado, eles foram ao campo. O vento estava forte e a pipa subiu bem alto. Caio deu um grito de alegria.',[
   ['Quem ajudou Caio a fazer a pipa?','O avô',['A mãe','O professor']],['De que cor era a pipa?','Amarela',['Azul','Vermelha']],
   ['Por que a pipa subiu alto?','Porque o vento estava forte',['Porque era sábado','Porque era amarela'],'i'],['Como Caio se sentiu?','Feliz',['Triste','Com medo'],'i']]],
 ['O gato Pingo','Pingo é um gato branco com uma mancha preta no olho. Ele dorme o dia todo no sofá. À noite, ele acorda e brinca com uma bolinha de lã.',[
   ['Como é o Pingo?','Branco com uma mancha preta',['Todo preto','Laranja com listras']],['Onde o Pingo dorme?','No sofá',['Na cama','No telhado']],
   ['Quando o Pingo brinca?','À noite',['De manhã','Na hora do almoço']],['Com o que ele brinca?','Uma bolinha de lã',['Um carrinho','Uma bola de futebol']]]],
 ['A horta da escola','A turma da professora Rosa plantou alface e cenoura. Todo dia, uma criança regava a horta. Depois de dois meses, eles colheram as verduras e fizeram uma salada.',[
   ['O que a turma plantou?','Alface e cenoura',['Milho e feijão','Tomate e batata']],['O que as crianças faziam todo dia?','Regavam a horta',['Colhiam as verduras','Faziam salada']],
   ['O que fizeram com as verduras?','Uma salada',['Um bolo','Um suco']],['Por que regavam a horta todo dia?','Porque as plantas precisam de água',['Porque gostavam de se molhar','Porque a professora mandou brincar'],'i']]],
 ['Dia de chuva','Choveu a manhã toda. Lia queria brincar no parque, mas não pôde sair. Então ela e o irmão montaram uma cabana com lençóis na sala.',[
   ['Por que Lia não foi ao parque?','Porque estava chovendo',['Porque estava doente','Porque o parque fechou'],'i'],['Com quem Lia brincou?','Com o irmão',['Com a vizinha','Sozinha']],
   ['O que eles montaram?','Uma cabana de lençóis',['Um quebra-cabeça','Um castelo de areia']],['Onde fizeram a cabana?','Na sala',['No parque','No quintal']]]],
 ['As abelhas','As abelhas vivem em grupo, numa casa chamada colmeia. Elas visitam as flores para pegar o néctar. Com o néctar, elas fazem o mel.',[
   ['Como se chama a casa das abelhas?','Colmeia',['Ninho','Toca']],['O que as abelhas pegam nas flores?','Néctar',['Folhas','Terra']],
   ['O que as abelhas fazem com o néctar?','Mel',['Leite','Suco']],['Para que serve esse texto?','Para ensinar sobre as abelhas',['Para contar uma piada','Para ensinar uma receita'],'g']]],
 ['O bilhete','Mamãe, fui à casa da vovó com o papai. Voltamos às 6 horas. Tem bolo na geladeira. Beijos, Nina.',[
   ['Quem escreveu o bilhete?','Nina',['A mamãe','A vovó']],['Para quem é o bilhete?','Para a mamãe',['Para a vovó','Para o papai']],
   ['Aonde Nina foi?','À casa da vovó',['À escola','Ao mercado']],['A que horas eles voltam?','Às 6 horas',['Às 2 horas','Às 10 horas']]]],
 ['O piquenique','No domingo, a família de Beto fez um piquenique no parque. Levaram sanduíche, frutas e suco. Uma formiga subiu na toalha e Beto riu muito.',[
   ['Quando foi o piquenique?','No domingo',['Na segunda-feira','No sábado']],['Onde foi o piquenique?','No parque',['Na praia','Na escola']],
   ['O que subiu na toalha?','Uma formiga',['Um cachorro','Um passarinho']],['O que eles levaram para beber?','Suco',['Leite','Água de coco']]]],
 ['A semente de feijão','Téo colocou um feijão no algodão molhado. Depois de três dias, saiu uma raiz branquinha. Uma semana depois, apareceram as primeiras folhas verdes.',[
   ['Onde Téo colocou o feijão?','No algodão molhado',['Na geladeira','Na areia seca']],['O que apareceu primeiro?','A raiz',['As folhas','A flor'],'o'],
   ['Depois de quantos dias saiu a raiz?','Três dias',['Um dia','Dez dias']],['O que apareceu por último?','As folhas verdes',['A raiz','O algodão'],'o']]],
 ['O aniversário de Juca','Juca fez sete anos. A turma cantou parabéns e ele soprou as velas do bolo de chocolate. Ele ganhou um livro de dinossauros e ficou muito feliz.',[
   ['Quantos anos Juca fez?','Sete',['Seis','Oito']],['De que era o bolo?','De chocolate',['De morango','De cenoura']],
   ['O que Juca ganhou?','Um livro de dinossauros',['Uma bola','Um jogo de tabuleiro']],['Por que Juca soprou velas?','Porque era o aniversário dele',['Porque estava com calor','Porque a luz acabou'],'i']]],
 ['A tartaruga','A tartaruga anda bem devagar. Quando sente perigo, ela esconde a cabeça e as patas dentro do casco. O casco é duro e protege o corpo dela.',[
   ['Como a tartaruga anda?','Bem devagar',['Muito rápido','Pulando']],['O que ela faz quando sente perigo?','Esconde a cabeça e as patas no casco',['Sai voando','Corre para a água']],
   ['Para que serve o casco?','Para proteger o corpo',['Para nadar mais rápido','Para guardar comida']],['Que tipo de texto é esse?','Um texto que ensina sobre um animal',['Uma receita','Um bilhete'],'g']]],
 ['Suco de laranja','Você vai precisar de 3 laranjas e 1 copo de água. Corte as laranjas com a ajuda de um adulto. Esprema, misture com a água e sirva.',[
   ['Quantas laranjas são necessárias?','Três',['Uma','Cinco']],['Quem deve ajudar a cortar as laranjas?','Um adulto',['Um amigo','Ninguém']],
   ['O que se mistura com o suco?','Água',['Leite','Café']],['Para que serve esse texto?','Para ensinar a fazer suco',['Para contar uma história','Para convidar para uma festa'],'g']]],
 ['O convite','Venha para a festa junina da escola! Dia: sábado, 20 de junho. Hora: 3 da tarde. Venha com roupa caipira!',[
   ['Que festa é essa?','Festa junina',['Festa de Natal','Festa de aniversário']],['Em que dia da semana é a festa?','Sábado',['Domingo','Segunda-feira']],
   ['Que roupa usar?','Roupa caipira',['Fantasia de pirata','Pijama']],['A que horas começa?','3 da tarde',['8 da manhã','9 da noite']]]],
];
const TIPO_ERRO_TXT={i:'não entendeu o porquê',g:'não reconheceu o tipo de texto',o:'confundiu a ordem dos fatos'};
function textoGen(ini,fim){return()=>{const [tit,txt,qs]=pick(TEXTOS.slice(ini,fim)),[q,a,w,tp]=pick(qs);
  const ops=shuffle([{v:a,label:a,ok:true,type:null},...w.map(x=>({v:x,label:x,ok:false,type:TIPO_ERRO_TXT[tp]||'não achou a informação no texto'}))]);
  return{skill:tp==='i'?'Entender o texto':tp==='g'?'Tipos de texto':'Achar informação no texto',text:q,
    visual:`<div style="text-align:left;background:#fff;border-radius:14px;padding:12px 16px;font-size:21px;line-height:1.55;max-width:560px;margin:0 auto"><b style="color:var(--pri)">${tit}</b><br>${txt}</div>`,
    desc:`${tit}: ${q}`,optClass:ops.some(o=>o.label.length>12)?'sent':'txt',options:ops,hint:'Leia o texto de novo, devagar, e procure a parte que fala disso.',
    explain:tp==='i'?`O texto não diz com essas palavras, mas dá para entender. Resposta: ${a}.`:tp==='g'?`Resposta: ${a}.`:`Está escrito no texto. Resposta: ${a}.`}}}
Object.assign(GEN,{textoA:textoGen(0,6),textoB:textoGen(6,12)});
POR_LESSONS.push(
  {id:'textos1',titulo:'Ler e entender textos',icone:'📰',bncc:'EF12LP01',
   slides:[{t:'Antes de responder, leia o texto inteiro com calma. Depois leia a pergunta.',v:'<div class="emo" style="font-size:56px">📖 ➡️ ❓</div>'},
    {t:'A resposta quase sempre está escrita no texto. Volte e procure a parte que fala daquilo.',v:'<div class="emo" style="font-size:56px">🔍📄</div>'},
    {t:'Às vezes, a resposta não está escrita, mas dá para descobrir pensando: por que aconteceu? Como o personagem se sentiu?',v:'<div class="emo" style="font-size:56px">🤔💡</div>'}],
   practice:['textoA','textoA','textoA','textoA','textoA','textoA'],quiz:['textoA','textoA','textoA','textoA','textoA']},
  {id:'textos2',titulo:'Bilhetes, convites e receitas',icone:'💌',bncc:'EF02LP12',
   slides:[{t:'Existem textos de vários tipos. A história conta o que aconteceu. A receita ensina a fazer. O convite chama para uma festa. O bilhete dá um recado.',v:'<div class="emo" style="font-size:48px">📚 🍳 🎉 📝</div>'},
    {t:'Num convite, procure: que festa é, o dia, a hora e o lugar. Numa história: quem, onde, quando e o que aconteceu.',v:'<div class="emo" style="font-size:48px">❓ quem · onde · quando</div>'}],
   practice:['textoB','textoB','textoB','textoB','textoB','textoB'],quiz:['textoB','textoB','textoB','textoB','textoB']},
);

/* ---- Ciências: plantas e o Sol (EF02CI05/06/07/08) ---- */
Object.assign(GEN,{
  plantas:bk('Plantas','confundiu as partes da planta',[
    ['Do que a planta precisa para viver?','Água, luz e ar',['Só escuridão','Só doce'],'🌱','A planta precisa de água, luz do Sol, ar e de um solo bom.'],
    ['Qual parte da planta fica embaixo da terra?','A raiz',['A flor','A folha'],'🥕','A raiz fica embaixo da terra.'],
    ['Para que serve a raiz?','Para pegar água e segurar a planta',['Para enfeitar','Para fazer barulho'],'🌳','A raiz puxa a água da terra e segura a planta no chão.'],
    ['Para que serve o caule?','Para sustentar a planta e levar a água',['Para guardar ovos','Para fazer a planta dormir'],'🌿','O caule segura a planta em pé e leva a água até as folhas.'],
    ['Qual parte da planta vira fruto?','A flor',['A raiz','O caule'],'🌸','Depois de visitada pelas abelhas, a flor se transforma em fruto.'],
    ['Onde ficam as sementes?','Dentro do fruto',['Na raiz','Nas folhas'],'🍉','As sementes ficam dentro do fruto, como na melancia.'],
    ['O que acontece com uma planta sem água?','Ela murcha',['Ela cresce mais','Ela vira flor'],'🥀','Sem água, a planta murcha e pode morrer.'],
    ['Uma planta ficou dias num armário escuro. Como ela fica?','Fraca e amarelada',['Mais verde','Cheia de flores'],'🌑','Sem luz a planta não consegue fazer seu alimento e fica fraca.'],
    ['De onde nasce uma nova planta?','De uma semente',['De uma pedra','Do vento'],'🌰','A semente plantada na terra úmida germina e vira planta.'],
    ['Qual destes alimentos é uma raiz?','Cenoura',['Banana','Alface'],'🥕','A cenoura é a raiz da planta.'],
    ['Qual destes alimentos é uma folha?','Alface',['Feijão','Laranja'],'🥬','A alface é feita de folhas.'],
    ['Qual destes alimentos é um fruto?','Maçã',['Alface','Cenoura'],'🍎','A maçã é um fruto e tem sementes dentro.'],
    ['Que animal ajuda as flores a virarem frutos?','A abelha',['O peixe','A minhoca'],'🐝','A abelha leva o pólen de flor em flor.'],
    ['O tronco da árvore é um tipo de...','Caule',['Raiz','Folha'],'🌲','O tronco é o caule grosso das árvores.'],
    ['Na maioria das plantas, as folhas são de que cor?','Verdes',['Azuis','Pretas'],'🍃','As folhas costumam ser verdes.']]),
  sol:bk('Sol, luz e sombra','confundiu dia, noite e sombra',[
    ['O que ilumina o dia?','O Sol',['A Lua','As nuvens'],'☀️','O Sol ilumina e esquenta a Terra durante o dia.'],
    ['O que costumamos ver no céu à noite?','A Lua e as estrelas',['O arco-íris','O Sol forte'],'🌙','À noite vemos a Lua e as estrelas.'],
    ['Quando o Sol aparece no céu, começa o...','Dia',['Noite','Inverno'],'🌅','O Sol nascendo marca o começo do dia.'],
    ['A sombra aparece quando algo bloqueia a...','Luz',['Água','Comida'],'🌳','O corpo para a luz, e atrás dele fica a sombra.'],
    ['Ao meio-dia, com o Sol bem em cima, a sombra fica...','Bem curtinha',['Bem comprida','Colorida'],'🕛','Com o Sol lá no alto, a sombra fica pequena.'],
    ['No fim da tarde, com o Sol baixinho, a sombra fica...','Comprida',['Sumida','Quadrada'],'🌇','Quando o Sol está baixo, a sombra fica longa.'],
    ['Para que serve o protetor solar?','Para proteger a pele do Sol',['Para ficar cheiroso','Para matar a fome'],'🧴','O protetor evita queimaduras na pele.'],
    ['Qual horário tem o Sol mais forte?','Perto do meio-dia',['De manhã cedinho','À noite'],'🕛','Perto do meio-dia o Sol está mais forte: é melhor ficar na sombra.'],
    ['O que acontece com uma poça de água no sol?','Ela seca',['Ela congela','Ela fica maior'],'💧','O calor do Sol faz a água evaporar.'],
    ['Num dia de sol, qual lugar fica mais quente?','A calçada no sol',['A sombra da árvore','Dentro da geladeira'],'🔥','O que fica no sol esquenta mais.'],
    ['Qual camiseta esquenta mais no sol?','A preta',['A branca','A amarela clara'],'👕','Cores escuras esquentam mais no sol.'],
    ['Nunca devemos olhar direto para o...','Sol',['Livro','Desenho'],'😎','Olhar para o Sol machuca os olhos.'],
    ['Para fazer sombra com a mão, precisamos de...','Uma luz, como a lanterna',['Água','Silêncio'],'🔦','Sem luz não tem sombra.'],
    ['Quantas vezes o Sol nasce em um dia?','Uma vez',['Duas vezes','Nenhuma'],'🌄','O Sol nasce uma vez por dia, de manhã.'],
    ['O que fazemos normalmente à noite?','Dormir e descansar',['Tomar sol','Secar roupa no varal'],'😴','A noite é hora de descansar.']]),
});
CIE_LESSONS.push(
  {id:'plantas',titulo:'Plantas',icone:'🌻',bncc:'EF02CI05/06',
   slides:[{t:'A planta tem partes: a raiz embaixo da terra, o caule, as folhas, as flores e os frutos com as sementes.',v:'<div class="emo" style="font-size:44px">🌸 flor<br>🍃 folha<br>🌿 caule<br>🥕 raiz</div>'},
    {t:'Para viver, a planta precisa de água, luz do Sol, ar e terra boa.',v:'<div class="emo" style="font-size:56px">💧 ☀️ 🌬️ 🟫</div>'}],
   practice:['plantas','plantas','plantas','plantas','plantas','plantas'],quiz:['plantas','plantas','plantas','plantas','plantas']},
  {id:'sol',titulo:'Sol, dia e noite, sombra',icone:'☀️',bncc:'EF02CI07/08',
   slides:[{t:'De dia, o Sol ilumina e esquenta tudo. À noite, vemos a Lua e as estrelas.',v:'<div class="emo" style="font-size:56px">☀️ 🌍 🌙</div>'},
    {t:'A sombra aparece quando algo fica na frente da luz. Ela muda de tamanho conforme o Sol anda no céu.',v:'<div class="emo" style="font-size:56px">🔦 🧍 ⬛</div>'},
    {t:'O Sol é forte: use protetor, boné e beba água. E nunca olhe direto para ele!',v:'<div class="emo" style="font-size:56px">🧴 🧢 💧</div>'}],
   practice:['sol','sol','sol','sol','sol','sol'],quiz:['sol','sol','sol','sol','sol']},
);

/* ---- História (EF02HI01/04/06/07) ---- */
Object.assign(GEN,{
  tempo:bk('Passado, presente e futuro','confundiu passado, presente e futuro',[
    ['Ontem já passou. Ontem é...','Passado',['Presente','Futuro'],'⏪','O que já aconteceu é passado.'],
    ['Amanhã ainda vai chegar. Amanhã é...','Futuro',['Passado','Presente'],'⏩','O que ainda vai acontecer é futuro.'],
    ['O que está acontecendo agora é o...','Presente',['Passado','Futuro'],'⏺️','Agora é o presente.'],
    ['Quando você era bebê, isso foi no...','Passado',['Futuro','Presente'],'👶','Você já foi bebê: é passado.'],
    ['Quando você crescer e for adulto, isso será no...','Futuro',['Passado','Presente'],'🧑','Ser adulto ainda vai acontecer: é futuro.'],
    ['O que usamos para saber o dia, o mês e o ano?','Calendário',['Régua','Balança'],'📅','O calendário marca os dias, os meses e o ano.'],
    ['O que usamos para ver as horas?','Relógio',['Termômetro','Calendário'],'⏰','O relógio mostra as horas.'],
    ['O que aconteceu primeiro na sua vida?','Aprender a andar',['Aprender a ler','Ir para o 2º ano'],'🚶','Primeiro aprendemos a andar, bem pequenos. Ler vem depois.'],
    ['Qual vem primeiro na vida?','Ser bebê',['Ser criança','Ser adulto'],'🍼','Primeiro bebê, depois criança, depois adulto.'],
    ['Uma foto de quando você tinha 2 anos mostra o seu...','Passado',['Futuro','Presente'],'🖼️','A foto mostra algo que já aconteceu.'],
    ['Onde ficam guardadas as lembranças da família?','Em fotos, objetos e histórias dos avós',['Só na televisão','Em lugar nenhum'],'📷','Fotos, objetos e as histórias contadas guardam o passado da família.'],
    ['Qual documento tem seu nome e o dia em que você nasceu?','Certidão de nascimento',['Conta de luz','Receita de bolo'],'📄','A certidão de nascimento registra o nome e a data em que nascemos.'],
    ['Manhã, tarde e...','Noite',['Semana','Ano'],'🌙','O dia tem manhã, tarde e noite.'],
    ['Uma linha do tempo mostra...','Os acontecimentos em ordem',['As cores do arco-íris','Os animais da fazenda'],'➡️','A linha do tempo coloca os fatos na ordem em que aconteceram.'],
    ['Seu aniversário é a cada...','Ano',['Dia','Semana'],'🎂','Fazemos aniversário uma vez por ano.']]),
  antigamente:bk('Antigamente e hoje','confundiu antigamente com hoje',[
    ['Antigamente, sem celular, como as pessoas mandavam notícias para longe?','Por carta',['Por mensagem no celular','Por e-mail'],'✉️','Antes do celular, as notícias iam por carta, pelo correio.'],
    ['Qual destas brincadeiras é bem antiga e brincada até hoje?','Amarelinha',['Jogo no tablet','Videogame'],'🦶','A amarelinha é brincada há muito tempo.'],
    ['Antes da luz elétrica, as casas eram iluminadas com...','Velas e lampiões',['Lâmpadas de LED','Lanterna de celular'],'🕯️','Sem luz elétrica, usavam velas e lampiões.'],
    ['Antes da máquina de lavar, a roupa era lavada...','À mão, no tanque ou no rio',['Por um robô','Pelo celular'],'🧺','Lavavam a roupa à mão.'],
    ['Como era o telefone antigo?','Preso na parede ou na mesa, com fio',['Pequeno e no bolso','No relógio de pulso'],'☎️','O telefone antigo tinha fio e ficava num lugar só.'],
    ['Qual destes objetos é o mais antigo?','Máquina de escrever',['Computador','Tablet'],'⌨️','A máquina de escrever veio muito antes do computador.'],
    ['A peteca é uma brincadeira que veio dos...','Povos indígenas',['Robôs','Astronautas'],'🏸','A peteca foi criada pelos povos indígenas do Brasil.'],
    ['Para saber do que os avós brincavam, o melhor é...','Perguntar para eles',['Adivinhar','Ver um desenho animado'],'👵','Os avós contam as histórias do tempo deles.'],
    ['Qual é uma brincadeira de roda bem antiga?','Ciranda',['Videogame','Desenho no tablet'],'⭕','A ciranda é uma roda cantada muito antiga.'],
    ['Antes da geladeira, como se guardava a carne?','Com sal, secando ao sol',['No freezer','No micro-ondas'],'🥩','Salgar e secar a carne fazia ela durar mais.'],
    ['O que muda com o passar do tempo?','Os objetos e os costumes',['Nada muda','Só o tamanho do Sol'],'🔄','Os objetos e o jeito de viver mudam com o tempo.'],
    ['O que continua igual de antigamente até hoje?','As crianças gostam de brincar',['As crianças não brincam mais','Ninguém usa brinquedos'],'🧒','Em todas as épocas, as crianças brincam.'],
    ['Que brinquedo dá para fazer com duas latas e um barbante?','Telefone de lata',['Tablet','Videogame'],'🥫','Com latas e barbante se faz um telefone de brinquedo.'],
    ['Bolinha de gude, pião e pipa são brinquedos...','Antigos que ainda existem',['Que só existem no celular','Inventados ontem'],'🪀','São brinquedos antigos que as crianças ainda adoram.'],
    ['Antigamente, como se ouvia música em casa?','No rádio ou na vitrola',['No celular','No tablet'],'📻','Antes do celular, a música vinha do rádio e dos discos na vitrola.']]),
});
const HIS_LESSONS=[
  {id:'tempo',titulo:'Eu e o tempo',icone:'⏳',bncc:'EF02HI01/06/07',
   slides:[{t:'Passado é o que já aconteceu. Presente é agora. Futuro é o que ainda vai acontecer.',v:'<div class="emo" style="font-size:48px">⏪ ontem · ⏺️ hoje · ⏩ amanhã</div>'},
    {t:'Nossa vida também tem uma ordem: primeiro bebê, depois criança, depois adulto.',v:'<div class="emo" style="font-size:56px">👶 ➡️ 🧒 ➡️ 🧑</div>'},
    {t:'Usamos o relógio para as horas e o calendário para os dias, os meses e os anos.',v:'<div class="emo" style="font-size:56px">⏰ 📅</div>'}],
   practice:['tempo','tempo','tempo','tempo','tempo','tempo'],quiz:['tempo','tempo','tempo','tempo','tempo']},
  {id:'antigamente',titulo:'Antigamente e hoje',icone:'📻',bncc:'EF02HI04',
   slides:[{t:'Antigamente, muitas coisas eram diferentes: não tinha celular, e a luz era de vela.',v:'<div class="emo" style="font-size:56px">🕯️ ✉️ ☎️</div>'},
    {t:'Algumas coisas continuam: as crianças sempre brincaram de pipa, pião, amarelinha e ciranda.',v:'<div class="emo" style="font-size:56px">🪁 🪀 🦶</div>'},
    {t:'Para conhecer o passado, pergunte aos avós e veja fotos antigas da família.',v:'<div class="emo" style="font-size:56px">👴👵 📷</div>'}],
   practice:['antigamente','antigamente','antigamente','antigamente','antigamente','antigamente'],quiz:['antigamente','antigamente','antigamente','antigamente','antigamente']},
];

/* ---- Geografia (EF02GE01/03/04/10) ---- */
const LUG=[['🐶','o','cachorro'],['🐱','o','gato'],['🌳','a','árvore'],['🏠','a','casa'],['🚗','o','carro'],['⚽','a','bola'],['🐦','o','passarinho'],['🌻','a','flor'],['🚲','a','bicicleta'],['🐰','o','coelho']];
Object.assign(GEN,{
  lado(){const row=shuffle(LUG.slice()).slice(0,4),t=pick(['direita','esquerda','direita','esquerda','ponta']),nm=r=>`${r[0]} ${cap1(r[2])}`,de=r=>(r[1]==='o'?'do ':'da ')+r[2];let i,ans,text,expl;
    if(t==='ponta'){const lado=pick(['esquerda','direita']);ans=lado==='esquerda'?0:3;text=`Quem está na ponta da ${lado}?`;expl=`Na ponta da ${lado} está ${row[ans][1]} ${row[ans][2]}.`}
    else{i=t==='direita'?rnd(0,2):rnd(1,3);ans=t==='direita'?i+1:i-1;text=`Quem está logo à ${t} ${de(row[i])}?`;expl=`Logo à ${t} ${de(row[i])} está ${row[ans][1]} ${row[ans][2]}.`}
    const oposto=t==='ponta'?3-ans:(t==='direita'?i-1:i+1);
    const ops=row.map((r,j)=>({j,r})).filter(x=>x.j!==i).map(({j,r})=>({v:r[2],label:nm(r),ok:j===ans,type:j===ans?null:j===oposto?'confundiu direita com esquerda':'não olhou o vizinho do lado'}));
    return{skill:'Direita e esquerda',text,visual:`<div class="emo" style="font-size:52px;letter-spacing:10px">${row.map(r=>r[0]).join(' ')}</div><div style="display:flex;justify-content:space-between;gap:40px;font-weight:700;color:var(--muted);width:340px;max-width:90vw;margin:6px auto 0"><span>⬅️ esquerda</span><span>direita ➡️</span></div>`,
      desc:`${t} ${row.map(r=>r[2]).join(',')} ${i??ans}`,optClass:'txt',options:shuffle(ops),hint:'A esquerda fica do lado da seta ⬅️. A direita, do lado da seta ➡️.',explain:expl}},
  transportes:bk('Transportes e comunicação','confundiu os meios de transporte',[
    ['Qual meio de transporte anda nos trilhos?','Trem',['Barco','Avião'],'🚆','O trem anda sobre trilhos.'],
    ['Qual meio de transporte anda na água?','Barco',['Ônibus','Bicicleta'],'⛵','O barco é um transporte aquático.'],
    ['Qual meio de transporte voa?','Avião',['Carro','Trem'],'✈️','O avião é um transporte aéreo.'],
    ['Qual transporte não solta fumaça e ainda faz exercício?','Bicicleta',['Carro','Moto'],'🚲','A bicicleta não polui e faz bem para a saúde.'],
    ['Qual transporte leva muitas pessoas pela cidade?','Ônibus',['Bicicleta','Patinete'],'🚌','O ônibus leva muitas pessoas de uma vez.'],
    ['Onde é mais seguro atravessar a rua?','Na faixa de pedestres',['No meio dos carros','Correndo sem olhar'],'🚸','Atravesse na faixa, olhando para os dois lados e de mão dada com um adulto.'],
    ['O sinal vermelho para os carros quer dizer...','Parar',['Acelerar','Buzinar'],'🚦','Vermelho é parar.'],
    ['Qual destes é um meio de comunicação?','Telefone',['Bicicleta','Panela'],'📞','O telefone serve para conversar com quem está longe.'],
    ['Para mandar uma carta, usamos o...','Correio',['Mercado','Hospital'],'📮','O correio leva as cartas.'],
    ['Para saber as notícias, usamos...','Televisão, rádio ou internet',['Geladeira','Fogão'],'📺','TV, rádio e internet trazem as notícias.'],
    ['Qual destes é um transporte terrestre?','Carro',['Navio','Helicóptero'],'🚗','O carro anda na terra, pelas ruas.'],
    ['Quando devemos usar o cinto de segurança?','Sempre que andar de carro',['Só em viagem longa','Nunca'],'🔒','O cinto protege em qualquer viagem, curta ou longa.'],
    ['Onde a criança deve ir no carro?','No banco de trás, na cadeirinha ou no assento',['No colo do motorista','No banco da frente sem cinto'],'💺','Criança vai atrás, presa na cadeirinha ou no assento.'],
    ['Qual transporte é puxado por cavalos?','Carroça',['Metrô','Avião'],'🐴','A carroça é puxada por cavalos.'],
    ['Qual meio de comunicação existe há mais tempo?','Carta',['Celular','Internet'],'✉️','As cartas existem há muito mais tempo que o celular.']]),
  lugares:bk('Lugares e paisagens','confundiu os lugares',[
    ['Onde as crianças estudam?','Na escola',['No hospital','Na padaria'],'🏫','A escola é o lugar de aprender.'],
    ['Onde compramos pão?','Na padaria',['Na farmácia','No correio'],'🥖','O pão é vendido na padaria.'],
    ['Onde cuidamos da saúde?','No posto de saúde ou hospital',['No supermercado','Na praça'],'🏥','Médicos e enfermeiros trabalham no posto e no hospital.'],
    ['Onde pegamos livros emprestados?','Na biblioteca',['Na padaria','No banco'],'📚','A biblioteca empresta livros.'],
    ['Quem apaga incêndios?','Os bombeiros',['Os padeiros','Os carteiros'],'🚒','Os bombeiros apagam o fogo e salvam pessoas.'],
    ['Qual paisagem foi pouco mudada pelas pessoas?','Uma mata',['Uma rua com prédios','Um shopping'],'🌳','A mata é uma paisagem natural.'],
    ['Qual paisagem foi construída pelas pessoas?','Uma cidade com prédios e ruas',['Uma floresta','Uma cachoeira na mata'],'🏙️','Prédios e ruas foram feitos pelas pessoas: é uma paisagem modificada.'],
    ['As casas e ruas perto da sua casa formam o...','Bairro',['Planeta','Oceano'],'🏘️','O bairro é a parte da cidade onde moramos.'],
    ['Londrina fica em qual estado?','Paraná',['São Paulo','Bahia'],'📍','Londrina é uma cidade do Paraná.'],
    ['Qual é a capital do Paraná?','Curitiba',['Londrina','Rio de Janeiro'],'🏛️','A capital do Paraná é Curitiba.'],
    ['Em qual país nós moramos?','Brasil',['Portugal','Japão'],'🇧🇷','Nós moramos no Brasil.'],
    ['Onde deve ir o lixo?','Na lixeira',['Na rua','No rio'],'🗑️','Lixo na lixeira deixa o bairro limpo e o rio saudável.'],
    ['Um mapa mostra os lugares vistos de...','Cima',['Baixo','Dentro'],'🗺️','O mapa desenha os lugares como um passarinho vê lá de cima.'],
    ['Qual destes é um lugar de brincar no bairro?','A praça',['O posto de gasolina','A farmácia'],'🛝','A praça é um lugar de lazer.'],
    ['No campo, o que é comum ter?','Plantações e animais de criação',['Muitos prédios altos','Metrô'],'🐄','O campo tem plantações, sítios e fazendas.']]),
});
const GEO_LESSONS=[
  {id:'lado',titulo:'Direita e esquerda',icone:'↔️',bncc:'EF02GE10',
   slides:[{t:'Levante a mão que você usa para escrever. Agora olhe as setas: ⬅️ é a esquerda e ➡️ é a direita.',v:'<div class="emo" style="font-size:56px">⬅️ ✋ ➡️</div>'},
    {t:'Numa fila, o vizinho da direita é quem está logo do lado da seta ➡️. O da esquerda, do lado da seta ⬅️.',v:'<div class="emo" style="font-size:52px;letter-spacing:10px">🐶 🐱 🌳</div><div class="muted">O gato está à direita do cachorro.</div>'}],
   practice:['lado','lado','lado','lado','lado','lado'],quiz:['lado','lado','lado','lado','lado']},
  {id:'lugares',titulo:'Meu bairro e minha cidade',icone:'🏘️',bncc:'EF02GE01/04',
   slides:[{t:'No bairro tem casas, escola, padaria, posto de saúde e praça. Cada lugar tem uma função.',v:'<div class="emo" style="font-size:52px">🏠 🏫 🥖 🏥 🛝</div>'},
    {t:'Algumas paisagens são naturais, como a mata. Outras foram construídas pelas pessoas, como a cidade.',v:'<div class="emo" style="font-size:52px">🌳🏞️ &nbsp; 🏙️🛣️</div>'},
    {t:'Nós moramos em Londrina, uma cidade do estado do Paraná, no Brasil.',v:'<div class="emo" style="font-size:52px">🏘️ ➡️ 📍 ➡️ 🇧🇷</div>'}],
   practice:['lugares','lugares','lugares','lugares','lugares','lugares'],quiz:['lugares','lugares','lugares','lugares','lugares']},
  {id:'transportes',titulo:'Transportes e comunicação',icone:'🚌',bncc:'EF02GE03',
   slides:[{t:'Os transportes podem andar na terra, na água ou no ar.',v:'<div class="emo" style="font-size:52px">🚗 🚆 &nbsp; ⛵ &nbsp; ✈️</div>'},
    {t:'Os meios de comunicação levam mensagens: carta, telefone, rádio, televisão e internet.',v:'<div class="emo" style="font-size:52px">✉️ 📞 📻 📺</div>'},
    {t:'No trânsito: cinto sempre, criança no banco de trás e atravessar na faixa de mão dada.',v:'<div class="emo" style="font-size:52px">🔒 💺 🚸</div>'}],
   practice:['transportes','transportes','transportes','transportes','transportes','transportes'],quiz:['transportes','transportes','transportes','transportes','transportes']},
];
MISSOES.push(
  {icone:'🕐',materia:'Matemática',texto:'Durante um dia, olhe o relógio 3 vezes e diga a hora em voz alta para alguém conferir.'},
  {icone:'📊',materia:'Matemática',texto:'Pergunte a 5 pessoas qual a fruta preferida delas e desenhe um gráfico com quadradinhos.'},
  {icone:'↔️',materia:'Geografia',texto:'Brinque de "siga o mestre" com direita e esquerda: alguém dá os comandos e você obedece.'},
);

/* ================= LOTE 5 · 18/11/2026 · palavras dos jogos do tempo livre ================= */
/* Temas do caça-palavras e do jogo da memória (jogos.js). Palavras SEM acento e sem Ç, de 3 a 8 letras.
   Para ampliar: JOGO_TEMAS.novoTema={nome:'…',ic:'…',palavras:[['PALAVRA','emoji'],…]} com pelo menos 8 palavras. */
const JOGO_TEMAS={
  animais:{nome:'Animais',ic:'🐾',palavras:[['GATO','🐱'],['PATO','🦆'],['VACA','🐄'],['SAPO','🐸'],['COBRA','🐍'],['URSO','🐻'],['PEIXE','🐟'],['ZEBRA','🦓'],['MACACO','🐒'],['CAVALO','🐴'],['GALINHA','🐔'],['TIGRE','🐯'],['RATO','🐭'],['POLVO','🐙'],['CORUJA','🦉'],['OVELHA','🐑']]},
  frutas:{nome:'Frutas',ic:'🍓',palavras:[['UVA','🍇'],['BANANA','🍌'],['MANGA','🥭'],['PERA','🍐'],['KIWI','🥝'],['MELANCIA','🍉'],['LARANJA','🍊'],['CEREJA','🍒'],['COCO','🥥'],['MORANGO','🍓'],['ABACAXI','🍍']]},
  cores:{nome:'Cores',ic:'🎨',palavras:[['AZUL','🔵'],['VERDE','🟢'],['ROSA','🌸'],['PRETO','⚫'],['BRANCO','⚪'],['ROXO','🟣'],['CINZA','🩶'],['AMARELO','🟡'],['VERMELHO','🔴'],['MARROM','🟤']]},
  escola:{nome:'Escola',ic:'🏫',palavras:[['LIVRO','📘'],['MOCHILA','🎒'],['CADERNO','📓'],['COLA','🧴'],['TESOURA','✂️'],['ESTOJO','👝'],['QUADRO','🖼️'],['GIZ','🖍️'],['MESA','🪑'],['PROVA','📝'],['RECREIO','⚽']]},
  corpo:{nome:'Corpo',ic:'🧍',palavras:[['BOCA','👄'],['NARIZ','👃'],['OLHO','👁️'],['DEDO','☝️'],['PERNA','🦵'],['CABELO','💇'],['ORELHA','👂'],['DENTE','🦷'],['JOELHO','🦿']]},
  casa:{nome:'Casa',ic:'🏠',palavras:[['CAMA','🛏️'],['PORTA','🚪'],['JANELA','🪟'],['CADEIRA','🪑'],['PANELA','🍳'],['COPO','🥤'],['PRATO','🍽️'],['GARFO','🍴'],['ESPELHO','🪞'],['CHUVEIRO','🚿']]},
};

/* Bancos ampliados para as lições mais longas (tamanho médio: até 17 perguntas da mesma habilidade). */
addBanco('plantas',[
  ['Qual destes alimentos é uma semente?','Feijão',['Alface','Cenoura'],'🫘','O feijão é a semente da planta. Se plantar, nasce um pé de feijão!'],
  ['Qual parte da planta é a batata que comemos?','Uma parte que cresce embaixo da terra',['A flor','A folha'],'🥔','A batata cresce embaixo da terra, guardando alimento para a planta.'],
  ['O que a planta solta no ar e nós respiramos?','Oxigênio',['Fumaça','Areia'],'🌬️','As plantas soltam oxigênio, o ar que respiramos.'],
  ['Para que servem as folhas?','Para pegar a luz do Sol e fazer o alimento da planta',['Para segurar a planta na terra','Para guardar as sementes'],'🍃','As folhas usam a luz do Sol para fazer o alimento da planta.'],
  ['Qual planta tem espinhos para se proteger?','Cacto',['Alface','Grama'],'🌵','O cacto tem espinhos e guarda água no caule.'],
  ['Onde a planta de vaso deve ficar?','Perto de uma janela com luz',['Dentro do armário','Embaixo da cama'],'🪴','A planta precisa de luz para crescer.'],
  ['O que acontece quando uma semente germina?','Ela começa a brotar',['Ela vira pedra','Ela some'],'🌱','Germinar é a semente começar a brotar: sai a raiz e depois o broto.']],'confundiu as partes da planta');
addBanco('sol',[
  ['De onde vem a luz da Lua?','Do Sol, que ilumina a Lua',['Da própria Lua, que tem luz','Das lâmpadas da cidade'],'🌕','A Lua não tem luz própria: ela reflete a luz do Sol.'],
  ['O Sol é uma...','Estrela',['Planeta','Nuvem'],'⭐','O Sol é uma estrela, a mais perto da Terra.'],
  ['Por que é bom brincar na sombra ao meio-dia?','Porque o Sol está muito forte',['Porque a sombra é colorida','Porque faz frio no sol'],'🌳','Ao meio-dia o Sol queima mais, então a sombra protege.'],
  ['O que usamos para proteger os olhos do Sol?','Óculos escuros e boné',['Luvas','Cachecol'],'🕶️','Óculos escuros e boné protegem os olhos.'],
  ['Quando a lanterna fica perto do boneco, a sombra fica...','Maior',['Menor','Invisível'],'🔦','Com a luz perto, a sombra cresce.'],
  ['De noite, por que fica escuro?','Porque o nosso lado da Terra não recebe a luz do Sol',['Porque o Sol apaga','Porque as nuvens comem o Sol'],'🌍','A Terra gira: o lado virado para longe do Sol fica de noite.'],
  ['Qual destes precisa de água para não ter sede no calor?','Nós e os animais',['As pedras','Os brinquedos'],'💧','No calor, pessoas e animais precisam beber mais água.']],'confundiu dia, noite e sombra');
addBanco('tempo',[
  ['Que dia vem depois de hoje?','Amanhã',['Ontem','Agora'],'📆','Depois de hoje vem amanhã.'],
  ['Que dia veio antes de hoje?','Ontem',['Amanhã','Depois'],'📆','Antes de hoje foi ontem.'],
  ['O que é mais antigo: a foto do seu avô criança ou a sua foto de hoje?','A foto do avô criança',['A sua foto de hoje','As duas são de hoje'],'👴','O avô foi criança há muitos anos: essa foto é mais antiga.'],
  ['Quantos meses tem um ano?','12',['7','30'],'🗓️','Um ano tem 12 meses.'],
  ['Na história da família, quem nasceu primeiro?','Os avós',['Os netos','Os bebês da família'],'👵','Os avós nasceram antes dos pais, e os pais antes dos filhos.'],
  ['O que você vai fazer no ano que vem é...','Futuro',['Passado','Presente'],'🚀','O que ainda vai acontecer é futuro.'],
  ['Qual é a ordem certa?','Semente, broto, árvore',['Árvore, semente, broto','Broto, árvore, semente'],'🌳','Primeiro a semente, depois o broto, depois a árvore.']],'confundiu passado, presente e futuro');
addBanco('antigamente',[
  ['Antigamente, como as pessoas viam as horas sem celular?','No relógio de parede ou de bolso',['No tablet','Na televisão'],'🕰️','Usavam relógios de parede, de pulso ou de bolso.'],
  ['Antes do carro, como as pessoas viajavam?','A cavalo, de carroça ou a pé',['De avião','De metrô'],'🐎','Antes do carro, usavam cavalos, carroças ou iam a pé.'],
  ['Antigamente, onde as pessoas guardavam as fotos?','Em álbuns de papel',['Na nuvem da internet','No celular'],'📔','As fotos eram reveladas em papel e guardadas em álbuns.'],
  ['Qual brinquedo era feito em casa, com pano e linha?','Boneca de pano',['Robô com bateria','Jogo de tablet'],'🧸','As bonecas de pano eram costuradas em casa.'],
  ['Antes da televisão, as famílias à noite...','Contavam histórias e ouviam rádio',['Assistiam vídeos no celular','Jogavam videogame'],'📻','As famílias conversavam, contavam histórias e ouviam rádio.'],
  ['O que é um museu?','Um lugar que guarda objetos antigos para conhecermos',['Um lugar de comprar pão','Um lugar de jogar bola'],'🏛️','No museu vemos objetos de antigamente.'],
  ['Antigamente, para pegar água em casa, muitas famílias usavam...','Um poço',['A torneira da pia','Um filtro elétrico'],'🪣','Muitas casas pegavam água do poço com balde.']],'confundiu antigamente com hoje');
addBanco('lugares',[
  ['Onde vemos médicos e enfermeiros cuidando de doentes?','No hospital',['Na escola','No parque'],'🏥','No hospital cuidam das pessoas doentes.'],
  ['Onde compramos remédio?','Na farmácia',['Na padaria','No correio'],'💊','O remédio é vendido na farmácia.'],
  ['Onde compramos arroz, feijão e frutas?','No mercado',['Na biblioteca','No hospital'],'🛒','No mercado compramos comida.'],
  ['Quem entrega as cartas?','O carteiro',['O bombeiro','O dentista'],'📬','O carteiro entrega cartas e encomendas.'],
  ['O que é uma rua?','Um caminho para pessoas e carros',['Um tipo de rio','Uma montanha'],'🛣️','As ruas ligam as casas e os lugares da cidade.'],
  ['Um rio, um morro e uma floresta são...','Elementos da natureza',['Coisas construídas pelas pessoas','Prédios'],'🏞️','Rio, morro e floresta são da natureza.'],
  ['Uma ponte, um prédio e uma estrada são...','Coisas construídas pelas pessoas',['Elementos da natureza','Animais'],'🌉','Pontes, prédios e estradas foram construídos pelas pessoas.']],'confundiu os lugares');
addBanco('transportes',[
  ['Qual transporte anda embaixo da terra em cidades grandes?','Metrô',['Barco','Carroça'],'🚇','O metrô anda em túneis embaixo da cidade.'],
  ['Qual transporte leva doentes com urgência?','Ambulância',['Caminhão de lixo','Ônibus escolar'],'🚑','A ambulância leva doentes ao hospital rápido.'],
  ['Qual transporte leva muitas coisas pesadas pela estrada?','Caminhão',['Bicicleta','Patinete'],'🚚','O caminhão carrega cargas pesadas.'],
  ['O sinal verde para os carros quer dizer...','Pode seguir',['Pare','Buzine'],'🟢','Verde quer dizer que pode seguir, com cuidado.'],
  ['Ao andar de bicicleta, devemos usar...','Capacete',['Chinelo','Óculos de natação'],'⛑️','O capacete protege a cabeça.'],
  ['Qual destes serve para mandar mensagem escrita na hora?','Celular',['Carta','Jornal'],'📱','No celular a mensagem chega na hora.'],
  ['Qual transporte anda na água e é bem grande?','Navio',['Trem','Moto'],'🚢','O navio é um barco bem grande.']],'confundiu os meios de transporte');

/* ================= LOTE 6 · 18/11/2026 · gramática do 2º ano: ortografia, pontuação, sinônimos, aumentativo, plural e feminino ================= */
/* Completar a palavra: cada item = [antes, parte que falta, depois, emoji, palavra falada] */
function lacunaGen(skill,lista,opcoes,erro,regra){return()=>{const [pre,alvo,pos,e,fala]=pick(lista),pal=(pre+alvo+pos).toUpperCase();
  return{skill,text:'Complete a palavra:',speak:`Complete a palavra ${fala}.`,
    visual:`<div class="emo" style="font-size:64px">${e}</div><div class="big" style="font-size:44px;letter-spacing:3px">${pre.toUpperCase()}<span style="color:var(--pri);border-bottom:4px solid var(--pri);padding:0 8px">?</span>${pos.toUpperCase()}</div>`,
    desc:`${skill}: ${fala}`,optClass:'txt',options:shuffle(opcoes.map(o=>({v:o,label:o,ok:o===alvo.toUpperCase(),type:o===alvo.toUpperCase()?null:erro}))),
    hint:'Fale a palavra em voz alta e preste atenção no som.',explain:`Escreve-se ${pal}. ${regra(alvo.toUpperCase(),pre,pos)}`,respFala:pal.toLowerCase()}}}
const L_RRR=[['ca','rr','o','🚗','carro'],['cacho','rr','o','🐶','cachorro'],['te','rr','a','🌍','terra'],['go','rr','o','🧢','gorro'],['to','rr','e','🗼','torre'],['se','rr','ote','🪚','serrote'],['ma','rr','om','🟤','marrom'],['ga','rr','afa','🍾','garrafa'],['a','rr','oz','🍚','arroz'],['co','rr','ida','🏃','corrida'],['to','rr','ada','🍞','torrada'],['bo','rr','acha','🧽','borracha'],['ca','rr','oça','🐴','carroça'],['ba','rr','iga','🍽️','barriga'],['bu','rr','o','🫏','burro'],['ja','rr','a','🏺','jarra'],
  ['pi','r','ulito','🍭','pirulito'],['gi','r','afa','🦒','girafa'],['a','r','ara','🦜','arara'],['co','r','uja','🦉','coruja'],['teso','r','a','✂️','tesoura'],['ceno','r','a','🥕','cenoura'],['pe','r','a','🍐','pera'],['ba','r','ata','🪳','barata'],['jaca','r','é','🐊','jacaré'],['co','r','ação','❤️','coração'],['pe','r','u','🦃','peru'],['ma','r','iposa','🦋','mariposa'],['espe','r','ança','🦗','esperança'],['ope','r','ário','👷','operário'],['fa','r','ol','🚨','farol']];
const L_SSS=[['pá','ss','aro','🐦','pássaro'],['o','ss','o','🦴','osso'],['ma','ss','a','🍝','massa'],['to','ss','e','😷','tosse'],['va','ss','oura','🧹','vassoura'],['pê','ss','ego','🍑','pêssego'],['a','ss','obio','😗','assobio'],['pa','ss','eio','🚶','passeio'],['a','ss','ado','🍗','assado'],['gro','ss','o','📚','grosso'],['pa','ss','o','👣','passo'],['a','ss','ustado','😱','assustado'],['so','ss','ego','😌','sossego'],['ave','ss','o','🙃','avesso'],['mi','ss','ão','🚀','missão'],['po','ss','o','✋','posso'],
  ['ca','s','a','🏠','casa'],['me','s','a','🪑','mesa'],['ro','s','a','🌹','rosa'],['va','s','o','🏺','vaso'],['cami','s','a','👕','camisa'],['a','s','a','🪽','asa'],['mú','s','ica','🎵','música'],['pre','s','ente','🎁','presente'],['coi','s','a','📦','coisa'],['be','s','ouro','🪲','besouro'],['rapo','s','a','🦊','raposa'],['ca','s','aco','🧥','casaco'],['bri','s','a','🌬️','brisa'],['blu','s','a','👚','blusa'],['me','s','ada','💵','mesada']];
const L_MN=[['ca','m','po','🌾','campo'],['bo','m','bom','🍬','bombom'],['so','m','bra','🌳','sombra'],['ta','m','pa','🫙','tampa'],['lâ','m','pada','💡','lâmpada'],['e','m','pada','🥟','empada'],['ba','m','bu','🎋','bambu'],['po','m','ba','🕊️','pomba'],['ta','m','bor','🥁','tambor'],['se','m','pre','♾️','sempre'],['u','m','bigo','👶','umbigo'],['li','m','po','✨','limpo'],['co','m','prar','🛒','comprar'],['te','m','po','⏰','tempo'],['ca','m','balhota','🤸','cambalhota'],
  ['ca','n','to','🎶','canto'],['ba','n','da','🎺','banda'],['po','n','te','🌉','ponte'],['de','n','te','🦷','dente'],['ma','n','ga','🥭','manga'],['ci','n','to','🥋','cinto'],['pe','n','te','🪮','pente'],['mu','n','do','🌍','mundo'],['o','n','da','🌊','onda'],['a','n','jo','👼','anjo'],['lara','n','ja','🍊','laranja'],['ve','n','to','🌬️','vento'],['ve','n','tilador','🪭','ventilador']];
Object.assign(GEN,{
  rRR:lacunaGen('R ou RR',L_RRR,['R','RR'],'confundiu R com RR',a=>a==='RR'?'Entre duas vogais, o som forte do R (como em RATO) se escreve com RR.':'Entre duas vogais, um R só tem som fraquinho, como em ARARA.'),
  sSS:lacunaGen('S ou SS',L_SSS,['S','SS'],'confundiu S com SS',a=>a==='SS'?'Entre duas vogais, para ter o som de S (como em SAPO), usamos SS.':'Entre duas vogais, um S só tem som de Z, como em CASA.'),
  mN:lacunaGen('M antes de P e B',L_MN,['M','N'],'esqueceu da regra do M antes de P e B',a=>a==='M'?'Antes de P e de B, sempre usamos M.':'Antes das outras consoantes, usamos N.'),
});

/* Pontuação: ponto final, interrogação e exclamação */
const FRASES_PONT=[['Você quer brincar comigo','?'],['Que horas são','?'],['Onde está o meu sapato','?'],['Qual é o seu nome','?'],['Quantos anos você tem','?'],['Posso tomar sorvete','?'],['Quem comeu o bolo','?'],['Você gosta de gatos','?'],
  ['Que bolo gostoso','!'],['Socorro','!'],['Que susto','!'],['Parabéns','!'],['Oba, vamos à praia','!'],['Que lindo presente','!'],['Cuidado com o fogo','!'],['Viva, ganhamos o jogo','!'],
  ['Eu gosto de maçã','.'],['O gato dorme no sofá','.'],['Hoje está chovendo','.'],['A escola fica perto da minha casa','.'],['Meu irmão tem cinco anos','.'],['O sol nasce de manhã','.'],['Nós fomos ao parque','.'],['A girafa tem o pescoço comprido','.']];
const NOME_PONT={'?':'Interrogação ( ? )','!':'Exclamação ( ! )','.':'Ponto final ( . )'},PORQUE_PONT={'?':'é uma pergunta: usamos o ponto de interrogação.','!':'mostra emoção, susto ou alegria: usamos o ponto de exclamação.','.':'conta uma informação: termina com ponto final.'};
Object.assign(GEN,{
  pontuacao(){const [f,s]=pick(FRASES_PONT);
    return{skill:'Pontuação',text:'Que sinal termina esta frase?',speak:`Que sinal termina esta frase? ${f}`,visual:`<div class="big" style="font-size:30px;line-height:1.4">${f} <span style="color:var(--pri);border-bottom:4px solid var(--pri);padding:0 10px">?</span></div>`,
      desc:'pontuação: '+f,optClass:'sent',options:shuffle(['.','?','!'].map(x=>({v:x,label:NOME_PONT[x],ok:x===s,type:x===s?null:(x==='.'?'esqueceu da emoção ou da pergunta':s==='.'?'colocou emoção onde era só informação':'confundiu pergunta com exclamação')}))),
      hint:'Leia a frase com a voz. Ela pergunta? Ela mostra emoção? Ou só conta algo?',explain:`"${f}${s}" ${PORQUE_PONT[s]}`}},
});

/* Sinônimos e antônimos */
const SINON=[['alegre','feliz'],['bonito','lindo'],['grande','enorme'],['rápido','veloz'],['começar','iniciar'],['falar','dizer'],['carro','automóvel'],['menino','garoto'],['contente','alegre'],['pequeno','miúdo'],['casa','lar'],['bravo','zangado'],['ganhar','vencer'],['cheiroso','perfumado'],['acabar','terminar']];
const ANTON=[['alto','baixo'],['quente','frio'],['cheio','vazio'],['dia','noite'],['abrir','fechar'],['feliz','infeliz'],['possível','impossível'],['paciente','impaciente'],['limpo','sujo'],['rápido','devagar'],['claro','escuro'],['perto','longe'],['entrar','sair'],['grande','pequeno'],['forte','fraco'],['subir','descer'],['novo','velho'],['molhado','seco'],['certo','errado'],['ligar','desligar']];
Object.assign(GEN,{
  sinonimo(){const sin=Math.random()<.45,[a,b]=pick(sin?SINON:ANTON),ida=Math.random()<.5,[w,r]=ida?[a,b]:[b,a];
    const outroS=pick(SINON.filter(p=>!p.includes(w)&&!p.includes(r)))[0],outroA=pick(ANTON.filter(p=>!p.includes(w)&&!p.includes(r)))[1];
    const par=sin?pick(ANTON.filter(p=>p[0]===w||p[1]===w))||null:pick(SINON.filter(p=>p[0]===w||p[1]===w))||null,cruz=par?(par[0]===w?par[1]:par[0]):null;
    const cands=[{v:r,ok:true}];const add=(v,type)=>{if(v&&!cands.some(c=>c.v===v)&&v!==w)cands.push({v,type})};
    add(cruz,sin?'escolheu o contrário em vez do parecido':'escolheu o parecido em vez do contrário');add(sin?outroA:outroS,'escolheu uma palavra que não combina');add(sin?outroS:outroA,'escolheu uma palavra que não combina');
    const ops=shuffle(cands.slice(0,3).map(c=>({v:c.v,label:c.v,ok:!!c.ok,type:c.ok?null:c.type})));
    return{skill:sin?'Sinônimos':'Antônimos',text:sin?`Qual palavra quer dizer o mesmo que "${w}"?`:`Qual é o contrário de "${w}"?`,visual:`<div class="emo" style="font-size:48px">${sin?'🟰':'↔️'}</div>`,
      desc:`${sin?'sin':'ant'} ${w}`,optClass:'txt',options:ops,hint:sin?'Sinônimo é palavra que quer dizer quase a mesma coisa.':'Antônimo é a palavra de sentido contrário.',
      explain:sin?`"${w}" e "${r}" querem dizer quase a mesma coisa: são sinônimos.`:`"${w}" e "${r}" têm sentidos contrários: são antônimos.${/^i[nm]/.test(r)&&r.slice(2)===w?` Colocar ${r.slice(0,2).toUpperCase()} no começo faz o contrário.`:''}`}},
});

/* Aumentativo e diminutivo */
const AUMDIM=[['gato','gatinho','gatão','gatos','🐱'],['bola','bolinha','bolão','bolas','⚽'],['carro','carrinho','carrão','carros','🚗'],['livro','livrinho','livrão','livros','📘'],['copo','copinho','copão','copos','🥤'],['cachorro','cachorrinho','cachorrão','cachorros','🐶'],
  ['peixe','peixinho','peixão','peixes','🐟'],['dente','dentinho','dentão','dentes','🦷'],['bolo','bolinho','bolão','bolos','🎂'],['pé','pezinho','pezão','pés','🦶'],['boca','boquinha','bocão','bocas','👄'],['casa','casinha','casarão','casas','🏠'],['nariz','narizinho','narigão','narizes','👃'],['chapéu','chapeuzinho','chapelão','chapéus','👒'],['amigo','amiguinho','amigão','amigos','🤝'],['urso','ursinho','ursão','ursos','🐻']];
Object.assign(GEN,{
  aumDim(){const [w,d,a,pl,e]=pick(AUMDIM),t=pick(['dim','aum','qual','qual']);let text,ops,expl,certo;
    if(t==='dim'||t==='aum'){certo=t==='dim'?d:a;text=`Qual é o ${t==='dim'?'diminutivo (pequeno)':'aumentativo (grande)'} de "${w}"?`;
      ops=[{v:certo,ok:true},{v:t==='dim'?a:d,type:'confundiu aumentativo com diminutivo'},{v:pl,type:'confundiu com plural'}];expl=`${t==='dim'?d:a} é ${t==='dim'?'um '+w+' pequeno: diminutivo':'um '+w+' grande: aumentativo'}.`}
    else{const forma=pick([d,a]),dim=forma===d;certo=dim?'Diminutivo':'Aumentativo';text=`"${cap1(forma)}" é aumentativo ou diminutivo?`;
      ops=[{v:'Diminutivo',ok:dim},{v:'Aumentativo',ok:!dim},{v:'Plural',type:'confundiu com plural'}].map(o=>({...o,type:o.ok?null:(o.type||'confundiu aumentativo com diminutivo')}));expl=dim?`Terminar em -INHO ou -INHA indica tamanho pequeno: ${forma} é diminutivo.`:`Terminar em -ÃO indica tamanho grande: ${forma} é aumentativo.`}
    return{skill:'Aumentativo e diminutivo',text,visual:`<div class="emo"><span style="font-size:30px">${e}</span> <span style="font-size:52px">${e}</span> <span style="font-size:80px">${e}</span></div>`,desc:`aumdim ${t} ${w}${t==='qual'?' '+text:''}`,optClass:'txt',
      options:shuffle(ops.map(o=>({v:o.v,label:o.v,ok:!!o.ok,type:o.ok?null:o.type}))),hint:'-INHO e -INHA: pequeno. -ÃO: grande.',explain:expl}},
});

/* Singular e plural, masculino e feminino */
const PLURAL=[['gato','gatos','gatoes','m'],['flor','flores','flors','f'],['mar','mares','mars','m'],['colher','colheres','colhers','f'],['mão','mãos','mães','f'],['avião','aviões','aviãos','m'],['balão','balões','balãos','m'],['leão','leões','leãos','m'],['bola','bolas','bolaes','f'],['casa','casas','casaes','f'],['professor','professores','professors','m'],['lápis','lápis','lápises','m'],['ônibus','ônibus','ônibuses','m'],['pão','pães','pãos','m'],['cão','cães','cãos','m'],['mulher','mulheres','mulhers','f'],['dente','dentes','dentees','m'],['botão','botões','botãos','m']];
const FEMIN=[['menino','menina','menine'],['gato','gata','gatoa'],['leão','leoa','leã'],['professor','professora','professoa'],['pai','mãe','paia'],['rei','rainha','reia'],['galo','galinha','gala'],['boi','vaca','boia'],['homem','mulher','homa'],['avô','avó','avoa'],['tio','tia','tioa'],['cavalo','égua','cavala'],['ator','atriz','atora'],['príncipe','princesa','príncipa'],['padrinho','madrinha','padrinha'],['irmão','irmã','irmona'],['cachorro','cachorra','cachorrona'],['moço','moça','moçoa']];
Object.assign(GEN,{
  plural(){const [sg,p,e,g]=pick(PLURAL),igual=sg===p,um=g==='f'?'uma':'um',dois=g==='f'?'duas':'dois';
    const ops=[{v:p,label:p,ok:true,type:null},{v:e,label:e,ok:false,type:'errou a terminação do plural'}];
    if(!igual)ops.push({v:sg,label:sg,ok:false,type:'esqueceu de fazer o plural'});else ops.push({v:sg+'s',label:sg+'s',ok:false,type:'errou a terminação do plural'});
    return{skill:'Singular e plural',text:`${cap1(um)} ${sg}, ${dois}...`,speak:`${cap1(um)} ${sg}, ${dois}. Como fica no plural?`,visual:`<div class="big" style="font-size:30px">1 ${sg} → 2 <span style="color:var(--pri)">?</span></div>`,desc:'plural '+sg,optClass:'txt',options:shuffle(ops),
      hint:'Plural é mais de um. Fale "dois..." ou "duas..." e escute como fica.',explain:igual?`${cap1(sg)} não muda no plural: ${um} ${sg}, ${dois} ${p}.`:/r$/.test(sg)?`Palavras que terminam em R ganham -ES: ${p}.`:/ão$/.test(sg)?`O plural de ${sg} é ${p}. Palavras com -ÃO podem virar -ÕES, -ÃES ou -ÃOS: é bom decorar.`:`No plural fica ${p}.`}},
  feminino(){const [m,f,e]=pick(FEMIN),irr=!f.startsWith(m.slice(0,2));
    return{skill:'Masculino e feminino',text:`Qual é o feminino de "${m}"?`,visual:'<div class="emo" style="font-size:48px">👦 → 👧</div>',desc:'feminino '+m,optClass:'txt',
      options:shuffle([{v:f,label:f,ok:true,type:null},{v:e,label:e,ok:false,type:'trocou só a última letra'},{v:pick(FEMIN.filter(x=>x[0]!==m))[1],label:'',ok:false,type:'escolheu outra palavra'}].map(o=>o.label?o:{...o,label:o.v}).filter((o,i,a)=>a.findIndex(x=>x.label===o.label)===i)),
      hint:'Feminino é a forma usada para meninas e fêmeas.',explain:irr?`${cap1(m)} e ${f} são palavras diferentes: o feminino de ${m} é ${f}.`:`O feminino de ${m} é ${f}.`}},
});

POR_LESSONS.push(
  {id:'r-rr',titulo:'R ou RR',icone:'🚗',bncc:'EF02LP03',
   slides:[{t:'No começo da palavra, o R tem som forte: RATO, RUA, RODA.',v:'<div class="emo" style="font-size:56px">🐭 RATO</div>'},
    {t:'Entre duas vogais, o R sozinho tem som fraquinho: ARARA, PERA, GIRAFA.',v:'<div class="emo" style="font-size:56px">🦜 ARARA</div>'},
    {t:'Para ter som forte entre vogais, usamos RR: CARRO, TERRA, CACHORRO.',v:'<div class="emo" style="font-size:56px">🚗 CA<b style="color:var(--pri)">RR</b>O</div>'}],
   practice:['rRR','rRR','rRR','rRR','rRR','rRR'],quiz:['rRR','rRR','rRR','rRR','rRR']},
  {id:'s-ss',titulo:'S ou SS',icone:'🐦',bncc:'EF02LP03',
   slides:[{t:'No começo da palavra, o S tem som de S: SAPO, SOL, SUCO.',v:'<div class="emo" style="font-size:56px">🐸 SAPO</div>'},
    {t:'Entre duas vogais, o S sozinho tem som de Z: CASA, MESA, ROSA.',v:'<div class="emo" style="font-size:56px">🏠 CA<b style="color:var(--pri)">S</b>A</div>'},
    {t:'Para ter som de S entre vogais, usamos SS: PÁSSARO, OSSO, MASSA.',v:'<div class="emo" style="font-size:56px">🐦 PÁ<b style="color:var(--pri)">SS</b>ARO</div>'}],
   practice:['sSS','sSS','sSS','sSS','sSS','sSS'],quiz:['sSS','sSS','sSS','sSS','sSS']},
  {id:'m-pb',titulo:'M antes de P e B',icone:'🍬',bncc:'EF02LP03',
   slides:[{t:'Antes de P e de B, sempre usamos M: CAMPO, BOMBOM, SOMBRA.',v:'<div class="emo" style="font-size:52px">🍬 BO<b style="color:var(--pri)">M</b>BOM</div>'},
    {t:'Antes das outras letras, usamos N: PONTE, DENTE, LARANJA.',v:'<div class="emo" style="font-size:52px">🦷 DE<b style="color:var(--pri)">N</b>TE</div>'}],
   practice:['mN','mN','mN','mN','mN','mN'],quiz:['mN','mN','mN','mN','mN']},
  {id:'pontuacao',titulo:'Ponto, pergunta e exclamação',icone:'❓',bncc:'EF02LP09',
   slides:[{t:'O ponto final ( . ) termina uma frase que conta algo: O gato dorme.',v:'<div class="big" style="font-size:32px">O gato dorme<b style="color:var(--pri)">.</b></div>'},
    {t:'O ponto de interrogação ( ? ) termina uma pergunta: Você quer brincar?',v:'<div class="big" style="font-size:32px">Você quer brincar<b style="color:var(--pri)">?</b></div>'},
    {t:'O ponto de exclamação ( ! ) mostra emoção, susto ou alegria: Que bolo gostoso!',v:'<div class="big" style="font-size:32px">Que bolo gostoso<b style="color:var(--pri)">!</b></div>'}],
   practice:['pontuacao','pontuacao','pontuacao','pontuacao','pontuacao','pontuacao'],quiz:['pontuacao','pontuacao','pontuacao','pontuacao','pontuacao']},
  {id:'sinonimos',titulo:'Sinônimos e antônimos',icone:'🔁',bncc:'EF02LP10',
   slides:[{t:'Sinônimos são palavras que querem dizer quase a mesma coisa: alegre e feliz.',v:'<div class="emo" style="font-size:44px">😄 alegre 🟰 feliz</div>'},
    {t:'Antônimos são palavras de sentido contrário: quente e frio, cheio e vazio.',v:'<div class="emo" style="font-size:44px">🔥 quente ↔️ frio 🧊</div>'},
    {t:'Às vezes, colocar IN ou IM no começo faz o contrário: feliz e infeliz, possível e impossível.',v:'<div class="emo" style="font-size:40px">feliz ↔️ <b style="color:var(--pri)">IN</b>feliz</div>'}],
   practice:['sinonimo','sinonimo','sinonimo','sinonimo','sinonimo','sinonimo'],quiz:['sinonimo','sinonimo','sinonimo','sinonimo','sinonimo']},
  {id:'aum-dim',titulo:'Aumentativo e diminutivo',icone:'🐘',bncc:'EF02LP11',
   slides:[{t:'O diminutivo mostra algo pequeno ou carinhoso. Muitas vezes termina em -INHO ou -INHA: gatinho, casinha.',v:'<div class="emo"><span style="font-size:30px">🐱</span> gat<b style="color:var(--pri)">inho</b></div>'},
    {t:'O aumentativo mostra algo grande. Muitas vezes termina em -ÃO: gatão, bolão.',v:'<div class="emo"><span style="font-size:80px">🐱</span> gat<b style="color:var(--pri)">ão</b></div>'}],
   practice:['aumDim','aumDim','aumDim','aumDim','aumDim','aumDim'],quiz:['aumDim','aumDim','aumDim','aumDim','aumDim']},
  {id:'plural-feminino',titulo:'Plural e feminino',icone:'👫',bncc:'EF02LP08',
   slides:[{t:'Singular é um só. Plural é mais de um: um gato, dois gatos. Quem termina em R ganha -ES: flor, flores.',v:'<div class="emo" style="font-size:44px">🐱 → 🐱🐱</div>'},
    {t:'Masculino e feminino: menino e menina, gato e gata. Algumas palavras mudam todinhas: pai e mãe, boi e vaca.',v:'<div class="emo" style="font-size:44px">👦 menino · 👧 menina</div>'}],
   practice:['plural','feminino','plural','feminino','plural','feminino'],quiz:['plural','feminino','plural','feminino','plural']},
);
MISSOES.push(
  {icone:'📝',materia:'Português',texto:'Escreva 3 frases num papel: uma que conta algo ( . ), uma pergunta ( ? ) e uma com emoção ( ! ).'},
  {icone:'🔁',materia:'Português',texto:'Brinque de "contrário" com alguém: um fala uma palavra (quente) e o outro responde o contrário (frio).'},
);

/* ================= LOTE 7 · 18/11/2026 · Aprofunde a semana do CC (ciclo 1, semanas 1 a 3) =================
   Lições ORIGINAIS que explicam os assuntos da semana do CC com palavras próprias, para entender o que ela memoriza.
   Nunca copiam frases do livro. Cada lição tem cc:'ciclo|semana' e só aparece na trilha Memória CC quando essa semana é liberada.
   Para semanas novas: CC_APROF.push({id:'cc-c1-s4-…',cc:'1|4',…}) num lote novo. */
const CC_APROF=[];
/* tabuada: f × n, com grupos desenhados até 6 grupos */
function tabGen(fat){return comoNum(()=>{const f=pick(fat),n=rnd(1,10),r=f*n,t=pick(['conta','conta','pular']);
  if(t==='pular'&&n>=3){const seq=Array.from({length:n-1},(_,i)=>f*(i+1)).slice(-3);
    return{skill:`Tabuada do ${fat.join(' e do ')}`,text:`Conte de ${f} em ${f}: ${seq.join(', ')}, ...`,visual:'',desc:`pular ${f} até ${r}`,
      options:opts(r,[{v:r+1,type:'somou 1 em vez de pular'},{v:r-1,type:'errou o pulo'},{v:r+f,type:'pulou duas vezes'}]),hint:`Some ${f} ao último número.`,explain:`${seq[seq.length-1]} + ${f} = ${r}.`}}
  return{skill:`Tabuada do ${fat.join(' e do ')}`,text:`Quanto é ${f} × ${n}?`,visual:n<=6&&f<=6?gruposHTML(n,f,'🔵'):'',desc:`${f}x${n}`,
    options:opts(r,[{v:f+n,type:'somou em vez de multiplicar'},{v:r+f,type:'contou um grupo a mais'},{v:r-f,type:'contou um grupo a menos'}]),
    hint:`${f} × ${n} é o mesmo que ${n} grupos de ${f}. Conte de ${f} em ${f}.`,explain:`${n} grupos de ${f}: ${Array(Math.min(n,6)).fill(f).join(' + ')}${n>6?' + …':''} = ${r}.`}})}
/* mapa com pontos numerados: [nome, x, y, explicação] */
const mapaSVG=(fundo,pontos)=>`<svg viewBox="0 0 300 200" style="width:min(360px,90vw);border-radius:16px;border:3px solid #D5DDEE;background:#F3E9C9">${fundo}${pontos.map(([,x,y],j)=>`<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#1D2846" stroke-width="2.5"/><text x="${x}" y="${y+5}" text-anchor="middle" font-size="14" font-weight="800" fill="#1D2846">${j+1}</text>`).join('')}</svg>`;
function mapaGen(skill,fundo,pontos){return()=>{const i=rnd(0,pontos.length-1),[nome,,,exp]=pontos[i],outros=shuffle(pontos.map((_,j)=>j).filter(j=>j!==i)).slice(0,2),svg=mapaSVG(fundo,pontos);
  if(Math.random()<.5)return{skill,text:`No mapa, o que é o número ${i+1}?`,visual:svg,desc:`mapa inverso ${skill} ${nome}`,optClass:'sent',
    options:shuffle([i,...outros].map(j=>({v:j,label:cap1(pontos[j][0]),ok:j===i,type:j===i?null:'confundiu os lugares do mapa'}))),hint:'Rios são linhas azuis; mares e lagos são manchas azuis.',explain:`O número ${i+1} é ${pontos[i][0]}. ${exp}`};
  return{skill,text:`No mapa, qual número mostra ${nome}?`,visual:svg,desc:`mapa ${skill} ${nome}`,optClass:'txt',
    options:shuffle([i,...outros].map(j=>({v:j+1,label:`Número ${j+1}`,ok:j===i,type:j===i?null:'confundiu os lugares do mapa'}))),hint:'Leia as dicas: rios são linhas azuis, mares são manchas azuis.',explain:`${cap1(nome)} é o número ${i+1}. ${exp}`}}}
const AGUA='#7FB8E6',RIO='#3E8ED0';
/* ---- Ciclo 1 · Semana 1 ---- */
const FUNDO_C1S1=`<path d="M0 0 H70 C80 40 60 80 75 120 C85 160 60 185 70 200 H0 Z" fill="${AGUA}"/><path d="M230 200 C235 170 255 150 300 140 V200 Z" fill="${AGUA}"/>
  <path d="M120 15 C150 50 160 90 190 120 C210 140 230 160 245 175" stroke="${RIO}" stroke-width="4" fill="none"/><path d="M175 10 C190 50 215 90 230 120 C238 140 242 160 247 175" stroke="${RIO}" stroke-width="4" fill="none"/>
  <path d="M90 60 C140 20 200 20 260 60" stroke="#93C47D" stroke-width="18" fill="none" opacity=".45" stroke-linecap="round"/>`;
const CLASSIF=['Domínio','Reino','Filo','Classe','Ordem','Família','Gênero','Espécie'];
Object.assign(GEN,{
  cc1s1Tab:tabGen([1,2]),
  cc1s1Mapa:mapaGen('Mapa do Crescente Fértil',FUNDO_C1S1,[['o Mar Mediterrâneo',35,100,'É o grande mar a oeste, à esquerda do mapa.'],['o Rio Eufrates',150,60,'O Eufrates é o rio da esquerda (oeste).'],['o Rio Tigre',212,85,'O Tigre é o rio da direita (leste).'],['a Mesopotâmia',190,95,'Mesopotâmia quer dizer "terra entre rios": fica entre o Tigre e o Eufrates.'],['a Suméria',238,160,'A Suméria ficava no sul, perto de onde os rios chegam ao mar.']]),
  cc1s1Classif(){const i=rnd(0,CLASSIF.length-2),dep=Math.random()<.5,j=dep?i+1:i,base=dep?CLASSIF[i]:CLASSIF[i+1],cert=dep?CLASSIF[i+1]:CLASSIF[i];
    const outros=shuffle(CLASSIF.filter(x=>x!==cert&&x!==base)).slice(0,2);
    return{skill:'Grupos dos seres vivos',text:dep?`Na ordem dos grupos dos seres vivos, o que vem logo DEPOIS de ${base}?`:`O que vem logo ANTES de ${base}?`,visual:`<div class="emo" style="font-size:44px">🗄️</div>`,desc:`classif ${dep?'dep':'ant'} ${base}`,optClass:'txt',
      options:shuffle([{v:cert,label:cert,ok:true,type:null},...outros.map(o=>({v:o,label:o,ok:false,type:'errou a ordem dos grupos'}))]),hint:'Do maior para o menor: Domínio, Reino, Filo, Classe, Ordem, Família, Gênero, Espécie.',explain:`A ordem é: ${CLASSIF.join(', ')}. ${dep?`Depois de ${base} vem ${cert}.`:`Antes de ${base} vem ${cert}.`}`}},
  cc1s1Fatos:bk('Primeiras civilizações','confundiu as civilizações',[
    ['O que quer dizer "Mesopotâmia"?','Terra entre rios',['Terra do gelo','Terra das montanhas'],'🏞️','Mesopotâmia é a região entre os rios Tigre e Eufrates.'],
    ['Por que a região se chama "Crescente Fértil"?','Tem forma de lua crescente e terra boa para plantar',['Porque a lua nasce lá','Porque lá só tem deserto'],'🌙','No mapa a região faz uma curva como a lua crescente, e a terra perto dos rios é boa para plantar.'],
    ['Por que os povos antigos moravam perto dos rios?','Para ter água para beber e plantar',['Para fugir da água','Porque lá não chovia nunca'],'💧','Rio é água para beber, plantar, pescar e viajar.'],
    ['Os sumérios criaram uma das primeiras formas de...','Escrita',['Avião','Internet'],'✍️','Os sumérios escreviam marcando tabuinhas de barro.'],
    ['Os egípcios viviam perto de qual rio?','Rio Nilo',['Rio Amazonas','Rio Tigre'],'🐊','O Egito antigo cresceu às margens do Rio Nilo.'],
    ['Que construções famosas os egípcios fizeram?','As pirâmides',['Os arranha-céus','As pontes de ferro'],'🔺','As pirâmides do Egito existem até hoje.'],
    ['A civilização do Vale do Indo ficava perto de qual rio?','Rio Indo',['Rio Nilo','Rio Jordão'],'🏺','O nome vem do Rio Indo, na Ásia.'],
    ['Os minoicos viviam em uma...','Ilha, chamada Creta',['Floresta gelada','Montanha sem mar'],'🏝️','Os minoicos viviam na ilha de Creta, no Mar Mediterrâneo.'],
    ['Os grupos dos seres vivos são organizados do...','Maior para o menor',['Mais bonito para o mais feio','Mais novo para o mais velho'],'🗄️','Como gavetas: Domínio é a maior e Espécie é a menor.'],
    ['Qual é o grupo mais pequeno, que junta seres bem parecidos?','Espécie',['Domínio','Reino'],'🐕','Todos os cachorros são da mesma espécie.'],
    ['Qual é o grupo maior de todos?','Domínio',['Espécie','Gênero'],'🌍','O Domínio é a gaveta maior, que junta muitos seres vivos.'],
    ['Para que os cientistas separam os seres vivos em grupos?','Para estudar e organizar melhor',['Para brigar','Para esconder os animais'],'🔬','Organizar em grupos ajuda a estudar e a encontrar parecidos.']]),
});
CC_APROF.push(
  {id:'cc-c1-s1-tab',cc:'1|1',titulo:'Aprofunde: tabuada do 1 e do 2',icone:'✖️',bncc:'CC + EF02MA07',
   slides:[{t:'Tabuada é contar grupos iguais. 2 × 3 quer dizer 3 grupos de 2: 2 + 2 + 2 = 6.',v:gruposHTML(3,2,'🔵')},{t:'Na tabuada do 1, a resposta é sempre o próprio número: 1 × 7 = 7. Na do 2, é o dobro: 2 × 7 = 14.',v:'<div class="big" style="font-size:34px">1 × 7 = 7 · 2 × 7 = 14</div>'}],
   practice:['cc1s1Tab','cc1s1Tab','cc1s1Tab','cc1s1Tab','cc1s1Tab','cc1s1Tab'],quiz:['cc1s1Tab','cc1s1Tab','cc1s1Tab','cc1s1Tab','cc1s1Tab']},
  {id:'cc-c1-s1-mundo',cc:'1|1',titulo:'Aprofunde: rios, povos e seres vivos',icone:'🗺️',bncc:'CC',
   slides:[{t:'Há muito tempo, os povos moravam perto dos rios. Entre os rios Tigre e Eufrates ficava a Mesopotâmia, a "terra entre rios".',v:mapaSVG(FUNDO_C1S1,[])},
    {t:'Os cientistas organizam os seres vivos em grupos, como gavetas dentro de gavetas: da maior, o Domínio, até a menor, a Espécie.',v:'<div class="emo" style="font-size:44px">🗄️ ➡️ 🐕</div>'}],
   practice:['cc1s1Mapa','cc1s1Fatos','cc1s1Classif','cc1s1Fatos','cc1s1Classif','cc1s1Mapa'],quiz:['cc1s1Fatos','cc1s1Classif','cc1s1Mapa','cc1s1Fatos','cc1s1Classif']},
);
/* ---- Ciclo 1 · Semana 2 ---- */
const FUNDO_C1S2=`<path d="M20 0 H130 C125 30 90 45 60 40 C35 36 20 20 20 0 Z" fill="${AGUA}"/><path d="M215 10 C245 0 270 20 262 60 C258 85 235 90 225 70 C215 50 205 25 215 10 Z" fill="${AGUA}"/>
  <path d="M40 120 L70 120 L120 200 L95 200 Z" fill="${AGUA}"/><path d="M215 150 C240 140 275 150 300 175 V200 H235 Z" fill="${AGUA}"/>
  <path d="M120 60 C150 90 175 120 210 150" stroke="${RIO}" stroke-width="3.5" fill="none"/><path d="M155 50 C175 85 200 115 215 150" stroke="${RIO}" stroke-width="3.5" fill="none"/>`;
Object.assign(GEN,{
  cc1s2Tab:tabGen([3,4]),
  cc1s2Mapa:mapaGen('Mapa do Império Assírio',FUNDO_C1S2,[['o Mar Negro',75,20,'O Mar Negro fica no norte, à esquerda.'],['o Mar Cáspio',240,45,'O Mar Cáspio fica no norte, à direita.'],['o Mar Vermelho',80,165,'O Mar Vermelho é comprido e fica no sudoeste.'],['o Golfo Pérsico',262,180,'O Golfo Pérsico fica no sudeste, onde os rios chegam.'],['a Babilônia',178,118,'A Babilônia era uma grande cidade às margens do Rio Eufrates.']]),
  cc1s2Reinos:bk('Reinos dos seres vivos','confundiu os reinos',[
    ['O cachorro pertence a qual reino?','Animais (Animalia)',['Plantas (Plantae)','Fungos (Fungi)'],'🐶','O cachorro se move e come outros seres: é um animal.'],
    ['O ser humano pertence a qual reino?','Animais (Animalia)',['Fungos (Fungi)','Bactérias'],'🧍','Nós, seres humanos, somos do reino dos animais.'],
    ['A árvore pertence a qual reino?','Plantas (Plantae)',['Animais (Animalia)','Fungos (Fungi)'],'🌳','As plantas fazem o próprio alimento com a luz do Sol.'],
    ['O cogumelo pertence a qual reino?','Fungos (Fungi)',['Plantas (Plantae)','Animais (Animalia)'],'🍄','O cogumelo parece planta, mas é um fungo: ele não usa a luz do Sol para fazer alimento.'],
    ['O bolor que aparece no pão velho é um...','Fungo',['Animal','Planta'],'🍞','O bolor é um fungo. Por isso não se come pão mofado.'],
    ['O fermento que faz o pão crescer é um...','Fungo',['Animal','Planta'],'🥖','O fermento de pão é feito de fungos bem pequenininhos.'],
    ['As bactérias são...','Bem pequenas, de uma célula só',['Do tamanho de um gato','Plantas grandes'],'🦠','As bactérias só aparecem no microscópio.'],
    ['Qual reino faz o próprio alimento com a luz do Sol?','Plantas (Plantae)',['Animais (Animalia)','Fungos (Fungi)'],'☀️','As plantas usam luz, água e ar para fazer alimento.'],
    ['A samambaia pertence a qual reino?','Plantas (Plantae)',['Fungos (Fungi)','Animais (Animalia)'],'🌿','A samambaia é uma planta.'],
    ['A ameba, um ser de uma célula só que vive na água, é um...','Protista',['Animal grande','Fungo de pão'],'💧','A ameba é um protista: um ser bem simples que vive na água.'],
    ['Quantos reinos de seres vivos aparecem na lista da semana?','Seis',['Dois','Dez'],'6️⃣','São seis: animais, plantas, fungos, protistas, arqueas e bactérias.'],
    ['O peixe pertence a qual reino?','Animais (Animalia)',['Plantas (Plantae)','Protistas'],'🐟','O peixe é um animal.']]),
  cc1s2Fatos:bk('Povos antigos','confundiu os povos antigos',[
    ['Qual das Sete Maravilhas do Mundo Antigo ainda existe hoje?','As Pirâmides de Gizé, no Egito',['Os Jardins Suspensos da Babilônia','O Farol de Alexandria'],'🔺','Das sete maravilhas, só as pirâmides continuam de pé.'],
    ['Os Jardins Suspensos ficavam em qual cidade?','Babilônia',['Roma','Londrina'],'🌿','Conta-se que eram jardins em terraços, na Babilônia.'],
    ['Os babilônios ficaram famosos por escrever...','Leis para todos seguirem',['Livros de receitas de bolo','Jornais diários'],'📜','O rei Hamurabi mandou escrever leis em uma grande pedra.'],
    ['A capital dos assírios era...','Nínive',['Paris','Brasília'],'🏛️','Nínive ficava às margens do Rio Tigre.'],
    ['O reino de Cuxe ficava em qual continente?','África, ao sul do Egito',['América','Europa'],'🌍','Cuxe ficava na África, rio Nilo acima.'],
    ['Os hititas eram conhecidos por trabalhar com...','Ferro',['Plástico','Vidro de celular'],'⚒️','Os hititas foram dos primeiros a fazer objetos de ferro.'],
    ['A dinastia Shang foi uma das primeiras famílias de reis da...','China',['Itália','Argentina'],'🐉','A dinastia Shang governou a China antiga e fazia objetos de bronze.'],
    ['O Mar Vermelho fica entre a África e a...','Ásia',['Oceania','Antártida'],'🌊','O Mar Vermelho separa a África da Península Arábica, na Ásia.'],
    ['Babilônia ficava perto de qual rio?','Rio Eufrates',['Rio Nilo','Rio Amazonas'],'🏞️','A Babilônia foi construída às margens do Rio Eufrates.'],
    ['O Mar Cáspio é tão grande que parece um mar, mas é um...','Lago enorme',['Rio pequeno','Deserto'],'💧','O Mar Cáspio é o maior lago do mundo.']]),
});
CC_APROF.push(
  {id:'cc-c1-s2-tab',cc:'1|2',titulo:'Aprofunde: tabuada do 3 e do 4',icone:'✖️',bncc:'CC + EF02MA07',
   slides:[{t:'3 × 4 quer dizer 4 grupos de 3: 3, 6, 9, 12.',v:gruposHTML(4,3,'🔵')},{t:'A tabuada do 4 é o dobro da do 2: 2 × 5 = 10, então 4 × 5 = 20.',v:'<div class="big" style="font-size:34px">2 × 5 = 10 → 4 × 5 = 20</div>'}],
   practice:['cc1s2Tab','cc1s2Tab','cc1s2Tab','cc1s2Tab','cc1s2Tab','cc1s2Tab'],quiz:['cc1s2Tab','cc1s2Tab','cc1s2Tab','cc1s2Tab','cc1s2Tab']},
  {id:'cc-c1-s2-mundo',cc:'1|2',titulo:'Aprofunde: reinos e povos antigos',icone:'🍄',bncc:'CC',
   slides:[{t:'Os seres vivos estão em reinos: animais, plantas, fungos (como o cogumelo), protistas e os bem pequeninos, como as bactérias.',v:'<div class="emo" style="font-size:48px">🐶 🌳 🍄 🦠</div>'},
    {t:'O Império Assírio ficava entre vários mares. A Babilônia era uma cidade famosa, perto do Rio Eufrates.',v:mapaSVG(FUNDO_C1S2,[])}],
   practice:['cc1s2Reinos','cc1s2Mapa','cc1s2Fatos','cc1s2Reinos','cc1s2Mapa','cc1s2Fatos'],quiz:['cc1s2Reinos','cc1s2Mapa','cc1s2Fatos','cc1s2Reinos','cc1s2Fatos']},
);
/* ---- Ciclo 1 · Semana 3 ---- */
const FUNDO_C1S3=`<path d="M0 0 H95 C88 40 80 80 70 120 C62 150 58 175 55 200 H0 Z" fill="${AGUA}"/>
  <ellipse cx="185" cy="45" rx="14" ry="20" fill="${AGUA}"/><path d="M185 65 C190 90 180 110 188 130" stroke="${RIO}" stroke-width="4" fill="none"/><ellipse cx="190" cy="160" rx="16" ry="32" fill="${AGUA}"/>
  <path d="M85 122 H250" stroke="#B08850" stroke-width="2" stroke-dasharray="6 5"/>`;
const DEUSES=[['Zeus','Júpiter','rei dos deuses, do céu e dos raios','⚡'],['Hera','Juno','rainha dos deuses','👑'],['Ares','Marte','guerra','🛡️'],['Afrodite','Vênus','amor e beleza','🌹'],['Hermes','Mercúrio','mensageiro, com sandálias de asas','🪽'],['Atena','Minerva','sabedoria; seu símbolo é a coruja','🦉'],['Poseidon','Netuno','mar; carrega um tridente','🔱']];
const PREPOS=[['Vou ao parque ___ minha irmã.','com',['contra','entre']],['O gato está ___ as duas caixas.','entre',['com','após']],['Eu moro ___ Londrina.','em',['contra','após']],['Estou acordada ___ cedinho.','desde',['entre','contra']],
  ['Quero um copo ___ suco.','de',['contra','entre']],['O time verde jogou ___ o time azul.','contra',['desde','de']],['Vamos brincar ___ o almoço.','após',['entre','contra']],['Ela andou ___ a esquina.','até',['entre','de']],
  ['Comi bolo ___ chocolate.','de',['contra','entre']],['Fui para a escola ___ pé.','a',['entre','contra']],['O livro está ___ cima da mesa.','em',['contra','após']],['Estudo inglês ___ o ano passado.','desde',['com','entre']],
  ['A escola fica ___ a praça e a igreja.','entre',['com','desde']],['Vou viajar ___ meus avós.','com',['contra','entre']],['A festa vai ___ a noite.','até',['de','contra']],['Estou brincando ___ meus primos.','com',['contra','desde']],['O sapo pulou ___ as pedras.','entre',['desde','com']],['O suco é ___ uva.','de',['contra','entre']]];
Object.assign(GEN,{
  cc1s3Tab:tabGen([5,6]),
  cc1s3Mapa:mapaGen('Mapa da terra dos hebreus',FUNDO_C1S3,[['o Mar Mediterrâneo',40,110,'O Mar Mediterrâneo fica a oeste, à esquerda.'],['a Fenícia',112,30,'A Fenícia ficava no norte, na beira do mar.'],['o Mar da Galileia',185,45,'O Mar da Galileia é um lago de água doce, no norte.'],['o Rio Jordão',186,98,'O Rio Jordão desce do Mar da Galileia até o Mar Morto.'],['o Mar Morto',190,160,'O Mar Morto fica no sul e é muito salgado.'],['Judá',125,160,'Judá era o reino do sul, onde ficava Jerusalém.'],['Israel',135,90,'Israel era o reino do norte.']]),
  cc1s3Celula:bk('Célula animal','confundiu as partes da célula',[
    ['Do que são feitos todos os seres vivos?','De células',['De plástico','De pedras'],'🔬','Todo ser vivo é feito de células, pecinhas tão pequenas que só vemos no microscópio.'],
    ['Para ver uma célula, usamos...','Um microscópio',['Um binóculo','Um espelho'],'🔬','A célula é pequena demais para ver só com os olhos.'],
    ['Qual parte comanda a célula, como um chefe?','O núcleo',['O vacúolo','A membrana'],'🧠','O núcleo guarda as informações e comanda a célula.'],
    ['Qual parte envolve a célula, como uma pele?','A membrana celular',['O núcleo','A mitocôndria'],'🫧','A membrana envolve a célula e escolhe o que entra e o que sai.'],
    ['Qual parte produz energia para a célula?','A mitocôndria',['O vacúolo','A membrana'],'⚡','A mitocôndria é como a usina de energia da célula.'],
    ['Como se chama o "gel" onde ficam as partes da célula?','Citoplasma',['Núcleo','Golgi'],'🟡','O citoplasma é um líquido grosso, como gelatina, que preenche a célula.'],
    ['Qual parte guarda água e outras substâncias?','O vacúolo',['A mitocôndria','O núcleo'],'💧','O vacúolo é como um saquinho de guardar.'],
    ['Qual parte empacota e envia substâncias, como um correio?','O complexo de Golgi',['O núcleo','A membrana'],'📦','O complexo de Golgi prepara e despacha substâncias.'],
    ['Nosso corpo tem...','Muitíssimas células',['Uma célula só','Nenhuma célula'],'🧍','O corpo humano tem trilhões de células.'],
    ['A mitocôndria seria qual parte de uma cidade?','A usina de energia',['A biblioteca','O parque'],'🏭','Ela produz a energia que a célula usa.'],
    ['O núcleo seria qual parte de uma escola?','A diretoria, que comanda',['O recreio','A cantina'],'🏫','O núcleo comanda, como a diretoria.'],
    ['A membrana seria qual parte de uma casa?','As paredes e a porta',['A geladeira','O telhado de vidro'],'🏠','A membrana protege e controla quem entra e sai.'],
    ['O que faz o núcleo?','Comanda a célula',['Faz a energia','Guarda água'],'🧠','O núcleo comanda e guarda as informações da célula.'],
    ['O que faz a mitocôndria?','Produz energia',['Comanda a célula','Envolve a célula'],'⚡','A mitocôndria transforma o alimento em energia.'],
    ['O que faz a membrana celular?','Envolve e protege a célula',['Produz energia','Empacota substâncias'],'🫧','A membrana é a "pele" da célula.'],
    ['O que faz o vacúolo?','Guarda água e substâncias',['Comanda a célula','Produz energia'],'💧','O vacúolo é o saquinho que guarda coisas.'],
    ['O que faz o complexo de Golgi?','Empacota e envia substâncias',['Comanda a célula','Guarda água'],'📦','O Golgi é o "correio" da célula.'],
    ['O citoplasma é parecido com...','Uma gelatina',['Uma pedra','Um fio de cabelo'],'🟡','O citoplasma é um líquido grosso, como gelatina.']]),
  cc1s3Deuses(){const d=pick(DEUSES),t=pick(['gr','rom','faz']);let q,a,w,x;
    if(t==='faz'){q=`Nas histórias antigas, ${d[0]} (ou ${d[1]}, para os romanos) era o deus ou a deusa do quê?`;a=d[2];w=shuffle(DEUSES.filter(e=>e!==d)).slice(0,2).map(e=>e[2]);x=`${d[0]}/${d[1]}: ${d[2]}.`}
    else{const gr=t==='gr';q=gr?`Os romanos chamavam ${d[0]} de...`:`Os gregos chamavam ${d[1]} de...`;a=gr?d[1]:d[0];w=shuffle(DEUSES.filter(e=>e!==d)).slice(0,2).map(e=>gr?e[1]:e[0]);x=`${d[0]} (grego) e ${d[1]} (romano) são o mesmo personagem: ${d[2]}.`+(['Júpiter','Marte','Vênus','Mercúrio','Netuno'].includes(d[1])?` Um planeta tem o nome ${d[1]}!`:'')}
    return{skill:'Mitos gregos e romanos',text:q,visual:`<div class="emo" style="font-size:52px">${d[3]}</div>`,desc:`deus ${t} ${d[0]}`,optClass:'sent',
      options:shuffle([{v:a,label:cap1(a),ok:true,type:null},...w.map(v=>({v,label:cap1(v),ok:false,type:'confundiu os nomes gregos e romanos'}))]),hint:'Os gregos e os romanos contavam as mesmas histórias, com nomes diferentes.',explain:x}},
  cc1s3Prep(){const [f,a,w]=pick(PREPOS);
    return{skill:'Preposições',text:'Que palavrinha completa a frase?',speak:'Que palavrinha completa a frase? '+f.replace('___','…'),visual:`<div class="big" style="font-size:28px;line-height:1.5">${f.replace('___','<span style="color:var(--pri);border-bottom:4px solid var(--pri);padding:0 14px">?</span>')}</div>`,
      desc:'prep '+f,optClass:'txt',options:shuffle([{v:a,label:a,ok:true,type:null},...w.map(v=>({v,label:v,ok:false,type:'escolheu a preposição errada'}))]),hint:'Preposição é a palavrinha que liga duas partes da frase. Leia com cada opção.',explain:`"${f.replace('___',a)}" A preposição "${a}" liga as palavras da frase.`}},
  cc1s3Fatos:bk('Povos do Mediterrâneo','confundiu os povos antigos',[
    ['Os fenícios eram ótimos...','Navegadores e comerciantes',['Astronautas','Pilotos de avião'],'⛵','Os fenícios viajavam de barco pelo Mar Mediterrâneo para comprar e vender.'],
    ['Os fenícios criaram um alfabeto que deu origem ao...','Nosso alfabeto',['Desenho animado','Código do computador'],'🔤','O alfabeto fenício passou para os gregos e os romanos, e chegou até nós.'],
    ['Os olmecas viviam onde hoje fica o...','México',['Japão','Egito'],'🗿','Os olmecas viveram na América, no México antigo.'],
    ['Os olmecas são famosos por esculpir...','Cabeças gigantes de pedra',['Estátuas de gelo','Bonecos de neve'],'🗿','Eles fizeram cabeças de pedra enormes, mais altas que um adulto.'],
    ['Por que o Mar Morto tem esse nome?','Porque é tão salgado que quase nada vive nele',['Porque é muito frio','Porque não tem água'],'🧂','A água do Mar Morto é salgadíssima. As pessoas até boiam sem esforço!'],
    ['O Rio Jordão corre do Mar da Galileia até o...','Mar Morto',['Mar Mediterrâneo','Rio Nilo'],'🏞️','O Jordão desce do norte (Galileia) até o sul (Mar Morto).'],
    ['O Mar da Galileia é de água...','Doce',['Salgada como o oceano','Gasosa'],'🐟','Ele é um lago de água doce, com muitos peixes.'],
    ['Judá era o reino do...','Sul',['Norte','Oeste'],'🧭','Judá ficava no sul, e Israel no norte.'],
    ['O Hinduísmo é uma religião muito antiga da...','Índia',['Grécia','Brasil'],'🇮🇳','O Hinduísmo surgiu na Índia, há muito tempo.'],
    ['Na Idade das Trevas da Grécia, o povo...','Esqueceu a escrita por um tempo',['Inventou a luz elétrica','Morava no escuro de verdade'],'📜','Nessa época os gregos pararam de escrever, e por isso sabemos pouco sobre ela.'],
    ['Os planetas Marte, Vênus e Júpiter têm nomes de...','Personagens dos mitos romanos',['Jogadores de futebol','Cidades do Brasil'],'🪐','Os planetas ganharam nomes dos deuses das histórias romanas.'],
    ['Mitos são...','Histórias antigas que os povos contavam',['Notícias de jornal','Receitas de bolo'],'📖','Os gregos e romanos contavam mitos para explicar o mundo.']]),
});
CC_APROF.push(
  {id:'cc-c1-s3-tab',cc:'1|3',titulo:'Aprofunde: tabuada do 5 e do 6',icone:'✖️',bncc:'CC + EF02MA07',
   slides:[{t:'Na tabuada do 5, as respostas terminam em 0 ou em 5: 5, 10, 15, 20…',v:'<div class="big" style="font-size:32px">5 · 10 · 15 · 20 · 25 · 30</div>'},{t:'6 × 3 quer dizer 3 grupos de 6. Dica: 6 × 3 é 5 × 3 mais 3: 15 + 3 = 18.',v:gruposHTML(3,6,'🔵')}],
   practice:['cc1s3Tab','cc1s3Tab','cc1s3Tab','cc1s3Tab','cc1s3Tab','cc1s3Tab'],quiz:['cc1s3Tab','cc1s3Tab','cc1s3Tab','cc1s3Tab','cc1s3Tab']},
  {id:'cc-c1-s3-celula',cc:'1|3',titulo:'Aprofunde: a célula animal',icone:'🔬',bncc:'CC',
   slides:[{t:'Todo ser vivo é feito de células, pecinhas tão pequenas que só vemos no microscópio.',v:'<div class="emo" style="font-size:56px">🔬 🦠</div>'},
    {t:'A célula é como uma cidade: o núcleo comanda, a membrana protege, a mitocôndria faz energia, o vacúolo guarda e o Golgi entrega pacotes. Tudo boia no citoplasma.',v:'<svg viewBox="0 0 220 150" style="width:min(320px,85vw)"><ellipse cx="110" cy="75" rx="100" ry="65" fill="#FFE9B3" stroke="#E5A100" stroke-width="5"/><circle cx="105" cy="72" r="24" fill="#B39DDB" stroke="#5E35B1" stroke-width="3"/><ellipse cx="160" cy="50" rx="18" ry="9" fill="#EF9A9A" stroke="#C62828" stroke-width="2"/><ellipse cx="55" cy="100" rx="14" ry="10" fill="#90CAF9"/><path d="M150 100 q10 -8 20 0 q-10 8 -20 0 M150 110 q10 -8 20 0" stroke="#43A047" stroke-width="3" fill="none"/><text x="105" y="77" text-anchor="middle" font-size="10" font-weight="800">núcleo</text></svg>'}],
   practice:['cc1s3Celula','cc1s3Celula','cc1s3Celula','cc1s3Celula','cc1s3Celula','cc1s3Celula'],quiz:['cc1s3Celula','cc1s3Celula','cc1s3Celula','cc1s3Celula','cc1s3Celula']},
  {id:'cc-c1-s3-mundo',cc:'1|3',titulo:'Aprofunde: mitos, mapa e povos antigos',icone:'🏛️',bncc:'CC',
   slides:[{t:'Os gregos e os romanos contavam histórias, os mitos, com os mesmos personagens e nomes diferentes: Zeus para os gregos é Júpiter para os romanos.',v:'<div class="emo" style="font-size:52px">⚡ 🔱 🦉</div>'},
    {t:'Na terra dos hebreus, o Rio Jordão desce do Mar da Galileia até o Mar Morto, que é salgadíssimo. Os fenícios moravam no norte, na beira do mar.',v:mapaSVG(FUNDO_C1S3,[])}],
   practice:['cc1s3Deuses','cc1s3Mapa','cc1s3Fatos','cc1s3Deuses','cc1s3Mapa','cc1s3Fatos'],quiz:['cc1s3Deuses','cc1s3Mapa','cc1s3Fatos','cc1s3Deuses','cc1s3Fatos']},
  {id:'cc-c1-s3-prep',cc:'1|3',titulo:'Aprofunde: preposições',icone:'🔗',bncc:'CC + EF02LP',
   slides:[{t:'Preposições são palavrinhas que ligam as palavras da frase: de, em, com, entre, até, desde, contra, após…',v:'<div class="big" style="font-size:30px">copo <b style="color:var(--pri)">de</b> suco</div>'},
    {t:'Experimente as opções lendo a frase em voz alta: a certa faz a frase ficar com sentido.',v:'<div class="big" style="font-size:28px">O gato está <b style="color:var(--pri)">entre</b> as caixas.</div>'}],
   practice:['cc1s3Prep','cc1s3Prep','cc1s3Prep','cc1s3Prep','cc1s3Prep','cc1s3Prep'],quiz:['cc1s3Prep','cc1s3Prep','cc1s3Prep','cc1s3Prep','cc1s3Prep']},
);

/* ================= LOTE 8 · 18/11/2026 · Aprofunde bíblico do CC (ciclo 1, semanas 1 a 3) =================
   A família é cristã: as histórias bíblicas são contadas como a Bíblia conta, com palavras simples e próprias (sem copiar o livro do CC nem traduções da Bíblia). */
const MANDAMENTOS={1:'Amar a Deus acima de tudo, sem outros deuses',2:'Não fazer ídolos para adorar',3:'Não usar o nome de Deus à toa',4:'Separar um dia para descansar e adorar a Deus',5:'Honrar o pai e a mãe',
  6:'Não matar: respeitar e cuidar da vida',7:'Ser fiel no casamento',8:'Não roubar',9:'Não mentir contra os outros',10:'Não cobiçar: ficar contente com o que tem'};
function mandGen(nums,situacoes){return()=>{const t=pick(['num','qual','sit','sit']);let q,certo,outros,x;
  if(t==='sit'){const[s,n]=pick(situacoes);q=`"${s}" Que mandamento ensina isso?`;certo=n;x=`O ${n}º mandamento é: ${MANDAMENTOS[n].toLowerCase()}.`}
  else{certo=pick(nums);q=t==='num'?`O que ensina o ${certo}º mandamento?`:`"${MANDAMENTOS[certo]}" é o mandamento número…`;x=`O ${certo}º mandamento é: ${MANDAMENTOS[certo].toLowerCase()}.`}
  outros=shuffle(nums.filter(n=>n!==certo)).slice(0,2);
  const lab=n=>t==='qual'?`${n}º`:MANDAMENTOS[n];
  return{skill:'Dez Mandamentos',text:q,visual:'<div class="emo" style="font-size:48px">📜</div>',desc:`mand ${t} ${t==='sit'?q:certo}`,optClass:t==='qual'?'txt':'sent',
    options:shuffle([certo,...outros].map(n=>({v:n,label:lab(n),ok:n===certo,type:n===certo?null:'confundiu os mandamentos'}))),hint:'Os Dez Mandamentos ensinam a amar a Deus e a amar as pessoas.',explain:x}}}
Object.assign(GEN,{
  cc1s1Mand:mandGen([1,2,3,4,5],[['Amar a Deus mais do que tudo, mais do que os brinquedos.',1],['Não adorar uma estátua como se fosse Deus.',2],['Falar o nome de Deus com respeito e carinho.',3],
    ['A família separa um dia da semana para descansar e adorar a Deus.',4],['A mamãe pediu para arrumar a cama, e a filha obedeceu com alegria.',5],['Responder ao papai com educação, sem gritar.',5]]),
  cc1s1Biblia:bk('Histórias da Bíblia','confundiu as histórias da Bíblia',[
    ['Segundo a Bíblia, quem criou o céu, a terra e tudo o que existe?','Deus',['Os homens','Os animais'],'🌍','A Bíblia começa contando que Deus criou todas as coisas.'],
    ['Em quantos dias Deus fez a criação, segundo a Bíblia?','Seis dias, e no sétimo descansou',['Um dia só','Cem dias'],'🌅','Deus criou tudo em seis dias e descansou no sétimo.'],
    ['Quem foram o primeiro homem e a primeira mulher?','Adão e Eva',['Noé e Sara','Abraão e Raquel'],'👫','Deus criou Adão e Eva.'],
    ['Onde Adão e Eva moravam?','No Jardim do Éden',['No Egito','Numa arca'],'🌳','Eles moravam num jardim lindo chamado Éden.'],
    ['O que aconteceu quando Adão e Eva desobedeceram a Deus?','Tiveram que sair do jardim',['Ganharam um presente','Viraram anjos'],'🍎','A desobediência trouxe tristeza. Mas Deus continuou cuidando deles e prometeu um Salvador.'],
    ['Quem construiu a arca?','Noé',['Moisés','Davi'],'🚢','Deus pediu e Noé obedeceu, construindo uma arca enorme.'],
    ['Por que Noé construiu a arca?','Deus avisou que viria um grande dilúvio',['Para pescar','Para morar no mar para sempre'],'🌧️','Noé confiou em Deus e se preparou para o dilúvio.'],
    ['Como os animais entraram na arca?','Em casais: macho e fêmea',['Um de cada vez, só os pequenos','Nenhum animal entrou'],'🦒','Os animais entraram em casais, para as famílias continuarem depois do dilúvio.'],
    ['Que ave voltou para a arca com um raminho de oliveira?','A pomba',['O papagaio','A coruja'],'🕊️','O raminho mostrou que a terra estava secando.'],
    ['Que sinal Deus colocou no céu depois do dilúvio?','O arco-íris',['Um cometa','Uma nuvem preta'],'🌈','O arco-íris lembra a promessa de Deus de nunca mais destruir a terra com um dilúvio.'],
    ['Na Torre de Babel, o que Deus fez?','Confundiu as línguas, e o povo se espalhou',['Construiu a torre mais alta','Mandou chover'],'🗼','As pessoas queriam ser maiores que Deus. Ele confundiu as línguas e elas se espalharam pela terra.'],
    ['Quantos são os mandamentos que Deus deu?','Dez',['Cinco','Cem'],'🔟','São os Dez Mandamentos.']]),
  cc1s2Mand:mandGen([6,7,8,9,10],[['Devolver o lápis que pegou do colega.',8],['Contar a verdade, mesmo quando foi você que quebrou o vaso.',9],['Ficar feliz pelo amigo que ganhou um brinquedo novo, sem inveja.',10],
    ['Cuidar das pessoas e nunca machucar ninguém.',6],['O papai e a mamãe são fiéis um ao outro.',7],['Não inventar uma história falsa sobre um colega.',9],['Pedir antes de pegar a bola do irmão.',8]]),
  cc1s2Patri:bk('Patriarcas da Bíblia','confundiu os patriarcas',[
    ['Deus prometeu a Abraão uma família tão grande quanto...','As estrelas do céu',['As folhas de uma árvore só','Os dedos da mão'],'✨','Deus pediu que Abraão olhasse o céu: sua família seria incontável como as estrelas.'],
    ['Qual era o nome da esposa de Abraão?','Sara',['Eva','Maria'],'👵','Sara era a esposa de Abraão.'],
    ['Qual foi o filho que Deus deu a Abraão e Sara já bem velhinhos?','Isaque',['José','Moisés'],'👶','Isaque nasceu quando Abraão e Sara já eram bem velhinhos. Deus cumpriu a promessa!'],
    ['Os filhos gêmeos de Isaque se chamavam...','Jacó e Esaú',['Caim e Abel','Davi e Golias'],'👬','Isaque foi pai dos gêmeos Jacó e Esaú.'],
    ['Deus deu a Jacó um nome novo. Qual?','Israel',['Egito','Babel'],'🏷️','Jacó passou a se chamar Israel, e seus filhos formaram o povo de Israel.'],
    ['Quantos filhos Jacó teve?','Doze',['Dois','Cem'],'1️⃣2️⃣','Os doze filhos de Jacó deram origem às doze tribos de Israel.'],
    ['Que presente especial José ganhou do pai?','Uma túnica colorida',['Um cavalo branco','Uma coroa de ouro'],'🧥','Jacó deu a José uma túnica muito bonita, e os irmãos ficaram com ciúme.'],
    ['O que os irmãos de José fizeram com ele?','Venderam José, que foi levado para o Egito',['Deram uma festa para ele','Fizeram uma arca'],'😢','Por ciúme, os irmãos venderam José.'],
    ['No Egito, José chegou a ser...','Governador, ajudando o faraó',['Pescador no mar','Rei de Babel'],'👑','Deus estava com José, e ele ajudou o Egito a guardar comida.'],
    ['Quando os irmãos foram ao Egito pedir comida, José...','Perdoou os irmãos',['Prendeu todos para sempre','Fugiu'],'🤗','José perdoou os irmãos, e a família ficou junta de novo.'],
    ['Abraão, Isaque e Jacó são chamados de...','Patriarcas, os pais do povo de Israel',['Faraós do Egito','Reis da Grécia'],'🌳','Eles são os pais do povo de Israel.'],
    ['O que aprendemos com a história de José?','A perdoar e a confiar em Deus',['A ter ciúme','A mentir'],'💛','Mesmo sofrendo, José confiou em Deus e perdoou.']]),
  cc1s3Biblia:bk('Histórias da Bíblia','confundiu as histórias da Bíblia',[
    ['Quando Moisés era bebê, a mãe dele o colocou...','Num cesto, no rio Nilo',['Numa arca no mar','Numa torre alta'],'🧺','A mãe de Moisés o escondeu num cesto no rio para protegê-lo.'],
    ['Quem encontrou o bebê Moisés no rio?','A filha do faraó',['Noé','José'],'👸','A filha do faraó achou o cesto e criou Moisés.'],
    ['Como Deus chamou Moisés no deserto?','Por uma sarça (arbusto) que pegava fogo e não queimava',['Por um bilhete','Por um passarinho'],'🔥','Deus falou com Moisés da sarça que ardia sem se queimar.'],
    ['O que Moisés pediu ao faraó, a mando de Deus?','Que deixasse o povo de Israel sair do Egito',['Uma coroa','Um palácio'],'🗣️','O povo de Israel era escravo no Egito, e Deus queria libertá-lo.'],
    ['Quantas pragas vieram sobre o Egito?','Dez',['Duas','Cem'],'🐸','Foram dez pragas, até o faraó deixar o povo ir.'],
    ['Como o povo atravessou o Mar Vermelho?','Deus abriu o mar e eles passaram pelo chão seco',['Nadando','De avião'],'🌊','Deus abriu o caminho no meio do mar.'],
    ['Que alimento Deus mandava do céu no deserto?','O maná',['Pizza','Sorvete'],'🍞','Toda manhã o maná aparecia no chão, e o povo tinha o que comer.'],
    ['Quantos anos o povo andou pelo deserto?','Quarenta anos',['Quatro dias','Mil anos'],'🏜️','O povo andou quarenta anos pelo deserto.'],
    ['Onde Deus deu os Dez Mandamentos a Moisés?','No monte Sinai',['No rio Jordão','Na torre de Babel'],'⛰️','No monte Sinai, Deus deu os mandamentos escritos em tábuas de pedra.'],
    ['Quem liderou o povo depois de Moisés, entrando na terra prometida?','Josué',['Faraó','Golias'],'🚶','Josué levou o povo para a terra que Deus tinha prometido.'],
    ['O que aconteceu com as muralhas de Jericó?','Caíram depois que o povo marchou e tocou as trombetas',['Ficaram mais altas','Viraram ouro'],'🎺','O povo obedeceu a Deus, marchou ao redor da cidade, e as muralhas caíram.'],
    ['Quem eram os juízes de Israel?','Líderes que Deus levantava para ajudar o povo',['Jogadores de futebol','Reis do Egito'],'⚖️','Gideão, Débora e Sansão foram alguns dos juízes.'],
    ['Quem foi o primeiro rei de Israel?','Saul',['Davi','Salomão'],'👑','Saul foi o primeiro rei.'],
    ['Davi, quando menino, venceu o gigante...','Golias',['Faraó','Sansão'],'🪨','Davi confiou em Deus e venceu Golias com uma funda e uma pedrinha.'],
    ['Antes de ser rei, Davi trabalhava como...','Pastor de ovelhas',['Pescador','Carpinteiro'],'🐑','Davi cuidava das ovelhas do pai.'],
    ['Que rei pediu sabedoria a Deus?','Salomão',['Saul','Faraó'],'🦉','Salomão pediu sabedoria para governar bem, e Deus deu.'],
    ['Que construção Salomão fez em Jerusalém?','O templo para adorar a Deus',['Uma pirâmide','Uma arca'],'🏛️','Salomão construiu o templo de Jerusalém.'],
    ['Davi escreveu muitos cânticos de louvor a Deus, chamados...','Salmos',['Mandamentos','Pragas'],'🎶','Muitos salmos da Bíblia foram escritos por Davi.']]),
});
CC_APROF.push(
  {id:'cc-c1-s1-biblia',cc:'1|1',titulo:'Aprofunde: a Criação, Noé e os Mandamentos 1 a 5',icone:'📖',bncc:'CC · Ensino religioso',
   slides:[{t:'A Bíblia começa contando que Deus criou o céu, a terra, os animais e as pessoas. Adão e Eva moravam no Jardim do Éden.',v:'<div class="emo" style="font-size:52px">🌍 🌳 👫</div>'},
    {t:'Noé obedeceu a Deus e construiu uma arca. Depois do dilúvio, o arco-íris lembrou a promessa de Deus.',v:'<div class="emo" style="font-size:52px">🚢 🦒 🕊️ 🌈</div>'},
    {t:'Deus deu Dez Mandamentos. Os cinco primeiros ensinam a amar a Deus e a honrar o pai e a mãe.',v:'<div class="emo" style="font-size:52px">📜 ❤️</div>'}],
   practice:['cc1s1Biblia','cc1s1Mand','cc1s1Biblia','cc1s1Mand','cc1s1Biblia','cc1s1Mand'],quiz:['cc1s1Mand','cc1s1Biblia','cc1s1Mand','cc1s1Biblia','cc1s1Mand']},
  {id:'cc-c1-s2-biblia',cc:'1|2',titulo:'Aprofunde: os patriarcas e os Mandamentos 6 a 10',icone:'📖',bncc:'CC · Ensino religioso',
   slides:[{t:'Deus prometeu a Abraão uma família tão grande quanto as estrelas. Depois vieram Isaque, Jacó e os doze filhos de Jacó.',v:'<div class="emo" style="font-size:52px">👴 ✨ 👶</div>'},
    {t:'José foi vendido pelos irmãos, mas Deus estava com ele. No Egito, José perdoou a família.',v:'<div class="emo" style="font-size:52px">🧥 🇪🇬 🤗</div>'},
    {t:'Os Mandamentos 6 a 10 ensinam a amar as pessoas: cuidar da vida, ser fiel, não roubar, não mentir e ficar contente com o que temos.',v:'<div class="emo" style="font-size:52px">📜 🤝</div>'}],
   practice:['cc1s2Patri','cc1s2Mand','cc1s2Patri','cc1s2Mand','cc1s2Patri','cc1s2Mand'],quiz:['cc1s2Mand','cc1s2Patri','cc1s2Mand','cc1s2Patri','cc1s2Mand']},
  {id:'cc-c1-s3-biblia',cc:'1|3',titulo:'Aprofunde: Moisés, o deserto e os reis de Israel',icone:'📖',bncc:'CC · Ensino religioso',
   slides:[{t:'Deus usou Moisés para tirar o povo de Israel do Egito. O mar se abriu e o povo passou pelo chão seco.',v:'<div class="emo" style="font-size:52px">🧺 🔥 🌊</div>'},
    {t:'No deserto, Deus mandou o maná e deu os Dez Mandamentos no monte Sinai. Depois, Josué levou o povo para a terra prometida.',v:'<div class="emo" style="font-size:52px">🍞 ⛰️ 📜</div>'},
    {t:'Mais tarde Israel teve reis: Saul, Davi (que venceu Golias) e o sábio Salomão, que construiu o templo.',v:'<div class="emo" style="font-size:52px">👑 🪨 🏛️</div>'}],
   practice:['cc1s3Biblia','cc1s3Biblia','cc1s3Biblia','cc1s3Biblia','cc1s3Biblia','cc1s3Biblia'],quiz:['cc1s3Biblia','cc1s3Biblia','cc1s3Biblia','cc1s3Biblia','cc1s3Biblia']},
);

/* ================= LOTE 9 · 18/11/2026 · Experimentos de ciências das semanas do CC =================
   A página do CC cita experimentos de um material que a família não tem. Aqui ficam experimentos ORIGINAIS, simples e seguros,
   sobre o assunto que o nome sugere. Aparecem na tela dela quando a semana é liberada (cc:'ciclo|semana').
   Para semanas novas: o Pedro escreve os nomes no campo "Experimentos de ciências" da Mãos na massa; a rotina cria CC_EXPER.push({...}). */
const CC_EXPER=[
  {id:'exp-c1-s3-sumico',cc:'1|3',titulo:'O sumiço do sal',pergunta:'Para onde vai o sal quando a gente mistura na água?',
   materiais:['1 copo com água morna','1 colher de sal','1 pires ou prato pequeno escuro'],
   passos:['Coloque uma colher de sal no copo de água e mexa até o sal "sumir".','Prove uma gotinha com a ponta do dedo: o sal ainda está lá?','Com um adulto, coloque um pouquinho dessa água no pires.','Deixe o pires no sol ou perto da janela por 1 ou 2 dias e observe.'],
   explica:'O sal não sumiu: ele se dissolveu e ficou misturado com a água, em pedacinhos tão pequenos que não dá para ver. Por isso a água ficou salgada. No pires, a água evaporou com o calor e o sal apareceu de novo!'},
  {id:'exp-c1-s3-solo',cc:'1|3',titulo:'O chão quente e o chão frio',pergunta:'A terra no sol e a terra na sombra têm a mesma temperatura?',
   materiais:['2 potinhos com terra (ou dois cantinhos do quintal)','1 termômetro (ou a sua mão)','Papel e lápis'],
   passos:['Deixe um potinho de terra no sol e outro na sombra por 1 hora.','Coloque o termômetro (ou encoste a mão) na terra do sol.','Agora faça o mesmo na terra da sombra.','Anote ou desenhe: qual estava mais quente?'],
   explica:'A terra no sol fica mais quente, porque o Sol esquenta o chão. Na sombra, a luz do Sol não chega direto, e a terra fica mais fresquinha. É por isso que as plantas e os bichinhos procuram sombra nos dias quentes.'},
];
Object.assign(GEN,{
  cc1s3Exper:bk('Experimentos de ciências','confundiu o que aconteceu no experimento',[
    ['Quando mexemos o sal na água, ele...','Se dissolve e fica misturado na água',['Desaparece para sempre','Vira açúcar'],'🧂','O sal fica em pedacinhos tão pequenos que não dá para ver.'],
    ['Como sabemos que o sal ainda está na água?','A água fica salgada',['A água fica azul','A água congela'],'👅','O gosto salgado mostra que o sal continua ali.'],
    ['O que acontece com a água do pires deixado no sol?','Ela evapora',['Ela vira gelo','Ela fica maior'],'☀️','O calor faz a água virar vapor e subir para o ar.'],
    ['Depois que a água do pires evapora, o que aparece?','O sal',['Areia','Nada'],'✨','A água foi embora, mas o sal ficou no pires.'],
    ['Qual destas coisas também se dissolve na água?','Açúcar',['Pedra','Moeda'],'🍬','O açúcar também se dissolve, por isso o suco fica doce.'],
    ['Água morna ou gelada: em qual o sal se dissolve mais rápido?','Água morna',['Água gelada','É sempre igual'],'♨️','Na água morna as coisas se dissolvem mais rápido.'],
    ['A terra que ficou no sol está...','Mais quente',['Mais fria','Igual à da sombra'],'🌞','O Sol esquenta o chão.'],
    ['A terra que ficou na sombra está...','Mais fresca',['Mais quente','Pegando fogo'],'🌳','Na sombra a luz do Sol não bate direto.'],
    ['O que usamos para medir se algo está quente ou frio?','Termômetro',['Régua','Balança'],'🌡️','O termômetro mede a temperatura.'],
    ['Por que os bichinhos procuram sombra no calor?','Porque a sombra é mais fresca',['Porque a sombra é colorida','Porque a sombra tem comida'],'🐕','Na sombra o chão e o ar ficam mais frescos.'],
    ['Num experimento, o que devemos fazer no final?','Observar e anotar o que aconteceu',['Jogar tudo fora sem olhar','Adivinhar sem testar'],'📝','Cientistas observam e anotam os resultados.'],
    ['Antes de provar ou mexer em algo num experimento, devemos...','Pedir ajuda a um adulto',['Fazer escondido','Colocar tudo na boca'],'🧑‍🔬','Experimento seguro é com a ajuda de um adulto.'],
    ['Por que a água do mar é salgada?','Porque tem sal dissolvido nela',['Porque os peixes choram','Porque é azul'],'🌊','A água do mar tem muito sal dissolvido.'],
    ['Quando a roupa seca no varal, a água da roupa...','Evapora',['Vira sal','Entra na terra pelo varal'],'👕','O sol e o vento fazem a água evaporar.'],
    ['De manhã cedinho, o chão costuma estar...','Mais fresco que à tarde',['Pegando fogo','Mais quente que ao meio-dia'],'🌅','Durante o dia o Sol vai esquentando o chão.'],
    ['Qual chão esquenta mais no sol?','A calçada escura',['A grama na sombra','A terra molhada na sombra'],'🔥','Superfícies escuras no sol esquentam muito.'],
    ['Um cientista que testa uma ideia está fazendo um...','Experimento',['Desenho animado','Piquenique'],'🔬','Experimento é testar para descobrir.']]),
});
CC_APROF.push({id:'cc-c1-s3-exper',cc:'1|3',titulo:'Aprofunde: experimentos de ciências',icone:'🧪',bncc:'CC + EF02CI07',
  slides:[{t:'Quando misturamos sal na água, ele parece sumir. Mas ele está lá, dissolvido! Se a água evaporar, o sal aparece de novo.',v:'<div class="emo" style="font-size:52px">🧂 ➡️ 💧 ➡️ ☀️ ➡️ ✨</div>'},
    {t:'O Sol esquenta o chão. A terra no sol fica mais quente, e a terra na sombra fica mais fresca.',v:'<div class="emo" style="font-size:52px">🌞 🟫🔥 &nbsp; 🌳 🟫❄️</div>'}],
  practice:['cc1s3Exper','cc1s3Exper','cc1s3Exper','cc1s3Exper','cc1s3Exper','cc1s3Exper'],quiz:['cc1s3Exper','cc1s3Exper','cc1s3Exper','cc1s3Exper','cc1s3Exper']});

/* ================= LOTE 10 · 18/11/2026 · Aprofunde e experimentos do CC (ciclo 1, semanas 4 e 5) ================= */
const FUNDO_C1S4=`<path d="M40 0 H240 C230 25 160 35 100 30 C70 28 45 15 40 0 Z" fill="${AGUA}"/><path d="M0 110 C40 100 80 115 120 112 C150 110 165 120 170 140 C172 160 150 175 140 200 H0 Z" fill="${AGUA}"/>
  <ellipse cx="110" cy="137" rx="16" ry="6" fill="#F3E9C9" stroke="#B08850"/><path d="M190 130 H300 V200 H170 C180 170 185 150 190 130 Z" fill="#E9CF8F"/>`;
const FUNDO_C1S5=`<path d="M0 0 H300 V25 C220 35 180 30 150 32 C110 34 60 30 0 28 Z" fill="${AGUA}"/><polygon points="108,30 172,30 140,78" fill="#A8D08D"/>
  <path d="M140 78 L120 32 M140 78 L160 32 M140 78 C135 100 145 125 135 150 C130 170 140 185 135 200" stroke="${RIO}" stroke-width="4" fill="none"/><path d="M215 45 L235 40 L285 190 L262 200 Z" fill="${AGUA}"/>
  <path d="M60 110 H200" stroke="#B08850" stroke-width="2" stroke-dasharray="6 5"/>`;
const PREPOS2=[['Este presente é ___ você.','para',['sem','sob']],['Vou ___ casa depois da aula.','para',['sob','sem']],['Obrigado ___ me ajudar.','por',['sob','trás']],['Ela estuda ___ aprender.','para',['sob','trás']],
  ['Troquei o lápis ___ uma borracha.','por',['sob','trás']],['Passei ___ aqui ontem.','por',['sob','sem']],['O menino falou ___ toda a turma.','perante',['sem','trás']],['Comprei flores ___ a mamãe.','para',['sob','trás']],
  ['Saí de casa ___ guarda-chuva e me molhei.','sem',['sobre','perante']],['O livro está ___ a mesa, em cima dela.','sobre',['sem','por']],['O cachorro se escondeu ___ a cama, embaixo dela.','sob',['sem','para']],
  ['A minhoca vive ___ a terra, lá embaixo.','sob',['sem','para']],['Olhe para ___!','trás',['sob','sem']],['Li uma história ___ dinossauros.','sobre',['sem','sob']],['Quero suco ___ gelo.','sem',['sob','trás']],
  ['O avião voou ___ as nuvens, por cima delas.','sobre',['sem','por']],['Fiz o dever ___ ajuda de ninguém.','sem',['sob','sobre']],['Ficou um pedaço de bolo para ___.','trás',['sob','sem']]];
Object.assign(GEN,{
  cc1s4Tab:tabGen([7,8]),
  cc1s5Tab:tabGen([9,10]),
  cc1s4Prep(){const [f,a,w]=pick(PREPOS2);
    return{skill:'Preposições',text:'Que palavrinha completa a frase?',speak:'Que palavrinha completa a frase? '+f.replace('___','…'),visual:`<div class="big" style="font-size:28px;line-height:1.5">${f.replace('___','<span style="color:var(--pri);border-bottom:4px solid var(--pri);padding:0 14px">?</span>')}</div>`,
      desc:'prep2 '+f,optClass:'txt',options:shuffle([{v:a,label:a,ok:true,type:null},...w.map(v=>({v,label:v,ok:false,type:'escolheu a preposição errada'}))]),hint:'Leia a frase com cada opção. A certa faz a frase ter sentido.',explain:`"${f.replace('___',a)}" A preposição "${a}" liga as palavras da frase.`}},
  cc1s4Mapa:mapaGen('Mapa do Império Hitita',FUNDO_C1S4,[['a Ásia Menor',95,72,'A Ásia Menor é a grande península entre o Mar Negro e o Mar Mediterrâneo, onde hoje fica a Turquia.'],['Hattusa',140,58,'Hattusa era a capital dos hititas, no meio da Ásia Menor.'],['Chipre',110,137,'Chipre é uma ilha no Mar Mediterrâneo.'],['o Deserto da Arábia',245,168,'O Deserto da Arábia fica no sudeste, com muita areia.'],['o Mar Mediterrâneo',45,155,'O Mar Mediterrâneo fica no sul e no oeste do mapa.'],['o Mar Negro',140,14,'O Mar Negro fica no norte.']]),
  cc1s5Mapa:mapaGen('Mapa do Egito',FUNDO_C1S5,[['o Mar Mediterrâneo',230,14,'O Mar Mediterrâneo fica no norte, no alto do mapa.'],['o Delta do Nilo',140,50,'O delta é onde o Nilo se abre em vários braços antes de chegar ao mar.'],['o Rio Nilo',138,130,'O Nilo corre do sul para o norte, até o Mar Mediterrâneo.'],['o Baixo Egito',85,75,'O Baixo Egito fica no norte, perto do mar e do delta.'],['o Alto Egito',90,165,'O Alto Egito fica no sul, rio acima. Parece trocado, mas é assim: "alto" é de onde o rio vem.'],['o Mar Vermelho',250,120,'O Mar Vermelho fica a leste do Egito.']]),
  cc1s4Celula:bk('Célula vegetal','confundiu as partes da célula vegetal',[
    ['As plantas também são feitas de células?','Sim, de células vegetais',['Não, de plástico','Só as árvores grandes'],'🌿','Toda planta é feita de células vegetais.'],
    ['Que parte a célula vegetal tem e a animal não tem?','Parede celular',['Núcleo','Citoplasma'],'🧱','A parede celular é uma "casca" firme que deixa a planta em pé.'],
    ['Para que serve a parede celular?','Para deixar a célula firme e protegida',['Para produzir som','Para guardar ossos'],'🧱','A parede é dura e dá forma à célula da planta.'],
    ['Qual parte faz o alimento da planta usando a luz do Sol?','O cloroplasto',['O núcleo','A parede celular'],'☀️','O cloroplasto usa a luz do Sol para fazer alimento.'],
    ['Por que as folhas são verdes?','Por causa dos cloroplastos',['Porque são pintadas','Por causa da chuva'],'🍃','Os cloroplastos têm uma substância verde.'],
    ['Na célula vegetal, o vacúolo costuma ser...','Bem grande, cheio de água',['Invisível','Feito de pedra'],'💧','O vacúolo grande guarda água e ajuda a planta a ficar firme.'],
    ['Qual parte comanda a célula da planta?','O núcleo',['O cloroplasto','A parede'],'🧠','Nas plantas, o núcleo também é o "chefe".'],
    ['Qual parte produz energia na célula da planta?','A mitocôndria',['A parede celular','O vacúolo'],'⚡','A mitocôndria existe na célula animal e na vegetal.'],
    ['O que fica logo dentro da parede celular?','A membrana celular',['O cloroplasto sozinho','A raiz'],'🫧','Primeiro vem a parede, depois a membrana.'],
    ['O cloroplasto seria qual parte de uma cidade?','A cozinha que faz comida com o Sol',['A prefeitura','A escola'],'🍳','O cloroplasto "cozinha" o alimento da planta.'],
    ['Qual célula tem cloroplasto?','A célula vegetal',['A célula animal','Nenhuma'],'🌱','Só as plantas (e algas) têm cloroplastos.'],
    ['Uma planta sem água murcha porque...','O vacúolo fica vazio',['A parede vira papel','O núcleo foge'],'🥀','Sem água, o vacúolo esvazia e a planta perde a firmeza.'],
    ['O que as células animal e vegetal têm em comum?','Núcleo, citoplasma e membrana',['Parede celular e cloroplasto','Nada'],'🔬','Essas partes aparecem nas duas.']]),
  cc1s4Fatos:bk('Povos antigos','confundiu os povos antigos',[
    ['Qual das Sete Maravilhas do Mundo Antigo ainda existe?','A Pirâmide de Gizé',['O Colosso de Rodes','O Farol de Alexandria'],'🔺','Só a pirâmide de Gizé continua de pé.'],
    ['O Farol de Alexandria ajudava...','Os barcos a acharem o caminho à noite',['As pessoas a dormir','Os peixes a nadar'],'🗼','A luz do farol guiava os navegantes.'],
    ['O Colosso de Rodes era...','Uma estátua gigante',['Um rio','Um bolo'],'🗿','Era uma estátua enorme na ilha de Rodes.'],
    ['Os Jardins Suspensos ficavam em qual cidade?','Babilônia',['Roma','Atenas'],'🌿','Conta-se que eram jardins em terraços, na Babilônia.'],
    ['Segundo uma lenda, Roma foi fundada por dois irmãos gêmeos. Quem?','Rômulo e Remo',['Jacó e Esaú','Zeus e Hera'],'🐺','A lenda diz que os gêmeos foram cuidados por uma loba.'],
    ['Homero foi um poeta da...','Grécia antiga',['China','América'],'📜','Homero contou histórias famosas de heróis gregos.'],
    ['Confúcio foi um sábio da...','China',['Grécia','Egito'],'🏮','Confúcio ensinava a respeitar a família e ser justo.'],
    ['Os nativos americanos são os povos que já viviam...','Na América antes dos europeus chegarem',['Na Lua','Só na Europa'],'🪶','Muitos povos viviam na América há muito tempo.'],
    ['A capital dos hititas era...','Hattusa',['Roma','Brasília'],'🏛️','Hattusa ficava na Ásia Menor.'],
    ['Chipre é...','Uma ilha',['Um deserto','Um rio'],'🏝️','Chipre é uma ilha no Mar Mediterrâneo.'],
    ['O Templo de Ártemis ficava em...','Éfeso',['Londrina','Pequim'],'🏛️','Era um templo enorme na cidade de Éfeso.'],
    ['O Deserto da Arábia tem muita...','Areia',['Neve','Floresta'],'🏜️','É um deserto grande e quente.']]),
  cc1s4Biblia:bk('Histórias da Bíblia','confundiu as histórias da Bíblia',[
    ['Depois do rei Salomão, o reino de Israel...','Se dividiu em dois reinos',['Ficou maior que o Egito','Acabou na hora'],'✂️','O reino se dividiu: Israel ao norte e Judá ao sul.'],
    ['Qual era o reino do sul, onde ficava Jerusalém?','Judá',['Israel','Egito'],'🧭','Judá era o reino do sul.'],
    ['Que profeta foi levado ao céu num carro de fogo?','Elias',['Jonas','Noé'],'🔥','A Bíblia conta que Elias foi levado ao céu num redemoinho, com um carro de fogo.'],
    ['Que profeta foi engolido por um grande peixe?','Jonas',['Moisés','Davi'],'🐋','Jonas fugiu de Deus, foi engolido por um grande peixe e depois obedeceu.'],
    ['Deus mandou Jonas pregar em qual cidade?','Nínive',['Jericó','Belém'],'🏙️','Nínive era a capital da Assíria. O povo se arrependeu e Deus perdoou.'],
    ['O reino do norte, Israel, foi conquistado por qual povo?','Os assírios',['Os egípcios','Os romanos'],'🛡️','A Assíria conquistou o reino do norte.'],
    ['O que os profetas faziam?','Levavam a mensagem de Deus ao povo',['Construíam pirâmides','Vendiam peixe'],'📣','Os profetas lembravam o povo de obedecer a Deus.'],
    ['O que aprendemos com Jonas?','Que devemos obedecer a Deus e que Ele perdoa',['Que é bom fugir','Que peixes falam'],'💛','Jonas aprendeu a obedecer, e Nínive recebeu o perdão de Deus.'],
    ['Quem foi a mulher que chamou o povo para lutar, sendo juíza de Israel?','Débora',['Eva','Sara'],'⚖️','Débora foi uma juíza corajosa.'],
    ['Depois que a Assíria conquistou Israel, qual povo venceu a Assíria?','Os babilônios',['Os chineses','Os gregos'],'🏛️','A Babilônia ficou mais forte e venceu a Assíria.'],
    ['A cidade de Nínive ficava às margens do rio...','Tigre',['Nilo','Jordão'],'🏞️','Nínive ficava junto ao Rio Tigre.'],
    ['Por que o reino de Israel se dividiu?','O povo brigou e não ficou unido',['Por causa de um terremoto','Porque o rio secou'],'💔','Houve briga e o reino ficou dividido.']]),
  cc1s5Invert:bk('Invertebrados','confundiu os grupos de animais',[
    ['O que é um animal invertebrado?','Um animal sem ossos na coluna',['Um animal muito grande','Um animal que voa'],'🐛','Invertebrado não tem coluna vertebral (espinha).'],
    ['A minhoca é de qual grupo?','Anelídeos, com o corpo em anéis',['Moluscos','Artrópodes'],'🪱','O corpo da minhoca é feito de anéis.'],
    ['O caracol é de qual grupo?','Moluscos',['Anelídeos','Poríferos'],'🐌','Os moluscos têm corpo mole, muitos com concha.'],
    ['O polvo é de qual grupo?','Moluscos',['Artrópodes','Cnidários'],'🐙','O polvo é um molusco sem concha.'],
    ['A estrela-do-mar é de qual grupo?','Equinodermos',['Moluscos','Anelídeos'],'⭐','Equinodermos têm a pele com espinhos, como a estrela-do-mar e o ouriço.'],
    ['A água-viva é de qual grupo?','Cnidários',['Artrópodes','Moluscos'],'🪼','As águas-vivas são cnidários e podem queimar a pele.'],
    ['A esponja-do-mar é de qual grupo?','Poríferos',['Moluscos','Anelídeos'],'🧽','Poríferos têm o corpo cheio de furinhos.'],
    ['A formiga é de qual grupo?','Artrópodes',['Moluscos','Equinodermos'],'🐜','Artrópodes têm patas com articulações: insetos, aranhas e caranguejos.'],
    ['A aranha é de qual grupo?','Artrópodes',['Anelídeos','Cnidários'],'🕷️','A aranha tem oito patas com dobrinhas: é um artrópode.'],
    ['O caranguejo é de qual grupo?','Artrópodes',['Moluscos','Poríferos'],'🦀','O caranguejo tem patas articuladas e casca dura.'],
    ['Qual é o maior grupo de animais do mundo?','Artrópodes',['Poríferos','Cnidários'],'🦋','Existem muitíssimas espécies de insetos!'],
    ['Os platelmintos são vermes...','Achatados, como uma fita',['Com asas','Com concha'],'🎗️','"Plato" quer dizer achatado.'],
    ['Os nematódeos são vermes...','Redondinhos e compridos',['Achatados','Com oito patas'],'➰','Os nematódeos têm o corpo cilíndrico, como um fio.'],
    ['Por que devemos lavar as mãos e as frutas?','Para evitar vermes e outros germes',['Para deixar a fruta azul','Não precisa lavar'],'🧼','Alguns vermes passam pela sujeira. Higiene protege!']]),
  cc1s5Fatos:bk('Roma, Grécia e Egito','confundiu a história antiga',[
    ['Quem foi o primeiro imperador de Roma?','Augusto',['Alexandre','Homero'],'👑','Augusto foi coroado imperador e Roma virou um império.'],
    ['Antes de ser império, Roma era uma...','República',['Ilha','Pirâmide'],'🏛️','Na república, os romanos escolhiam seus governantes.'],
    ['Pax Romana quer dizer...','Paz romana, um longo tempo sem grandes guerras',['Pão romano','Pá de jardim'],'🕊️','Foi um tempo de paz no Império Romano.'],
    ['Em quantas partes o Império Romano foi dividido?','Duas: Ocidental e Oriental',['Dez','Nenhuma'],'✂️','O império ficou dividido em ocidente e oriente.'],
    ['Quem derrotou o Império Romano do Ocidente?','Povos germânicos, chamados bárbaros',['Os egípcios','Os chineses'],'⚔️','Os povos germânicos venceram o Império do Ocidente.'],
    ['Alexandre, o Grande, era de onde?','Macedônia, perto da Grécia',['Brasil','Japão'],'🐎','Alexandre conquistou um império enorme, até a Pérsia.'],
    ['A Guerra do Peloponeso foi entre quais cidades gregas?','Atenas e Esparta',['Roma e Londrina','Cairo e Pequim'],'⚔️','Atenas e Esparta lutaram por muitos anos.'],
    ['Na Era Dourada da Grécia, Atenas construiu o...','Partenon, um templo famoso',['Coliseu','Muro da China'],'🏛️','O Partenon fica no alto de um morro em Atenas.'],
    ['O Rio Nilo corre para qual direção?','Do sul para o norte',['Do norte para o sul','Em círculos'],'🧭','O Nilo nasce no sul e deságua no Mar Mediterrâneo, no norte.'],
    ['Onde fica o Alto Egito?','No sul, rio acima',['No norte, perto do mar','No meio do mar'],'⬇️','"Alto" é de onde o rio vem: o sul.'],
    ['O que é o delta do Nilo?','O lugar onde o rio se abre em braços antes do mar',['Uma montanha','Uma pirâmide'],'🔺','O delta tem forma de triângulo, como a letra grega delta.'],
    ['Por que o Nilo era tão importante?','Suas cheias deixavam a terra boa para plantar',['Porque era gelado','Porque não tinha água'],'🌾','Depois das cheias, a terra ficava fértil.']]),
  cc1s5Biblia:bk('Histórias da Bíblia','confundiu as histórias da Bíblia',[
    ['O povo de Judá foi levado para qual cidade?','Babilônia',['Roma','Nínive'],'🏙️','Os babilônios levaram o povo de Judá para a Babilônia.'],
    ['Que menino foi levado para a Babilônia e continuou orando a Deus?','Daniel',['Golias','Faraó'],'🙏','Daniel orava a Deus todos os dias, mesmo longe de casa.'],
    ['Por que Daniel foi jogado na cova dos leões?','Porque continuou orando a Deus',['Porque roubou','Porque mentiu'],'🦁','Daniel foi fiel, e Deus fechou a boca dos leões.'],
    ['Os três amigos de Daniel foram jogados numa fornalha. O que aconteceu?','Deus os protegeu e eles não se queimaram',['Viraram cinza','Fugiram nadando'],'🔥','Sadraque, Mesaque e Abede-Nego confiaram em Deus.'],
    ['Que rei da Pérsia deixou o povo voltar para Jerusalém?','Ciro',['Faraó','Herodes'],'👑','Ciro deixou o povo voltar e reconstruir o templo.'],
    ['Quem liderou a reconstrução dos muros de Jerusalém?','Neemias',['Jonas','Noé'],'🧱','Neemias organizou o povo para reconstruir os muros.'],
    ['Que moça judia virou rainha da Pérsia e ajudou seu povo?','Ester',['Eva','Débora'],'👸','A rainha Ester foi corajosa e salvou o povo.'],
    ['O que aconteceu com o templo de Jerusalém quando a Babilônia venceu?','Foi destruído',['Virou um palácio de ouro','Foi levado inteiro'],'🏚️','O templo foi destruído, e mais tarde reconstruído.'],
    ['Depois de voltar da Babilônia, o povo...','Reconstruiu o templo',['Foi morar no Egito','Esqueceu de Deus'],'🏛️','Com alegria, o povo reconstruiu o templo.'],
    ['O que aprendemos com Daniel?','A ser fiel a Deus sempre',['A ter medo de tudo','A desistir'],'💛','Daniel confiou em Deus mesmo no perigo.'],
    ['A Pérsia venceu qual império?','O Império Babilônico',['O Império Romano','O Egito de Moisés'],'🛡️','A Pérsia venceu a Babilônia.'],
    ['Esdras ensinava ao povo...','A Palavra de Deus',['A fazer pirâmides','A navegar'],'📖','Esdras lia e ensinava a lei de Deus ao povo.']]),
  cc1s5Exper:bk('Experimentos de ciências','confundiu o que aconteceu no experimento',[
    ['O que acontece com a casca do ovo no vinagre?','Ela se dissolve devagar',['Ela fica mais dura','Ela vira ouro'],'🥚','O vinagre é um ácido e dissolve a casca.'],
    ['Que bolhinhas aparecem no ovo dentro do vinagre?','Bolhas de gás',['Bolhas de sabão','Pérolas'],'🫧','O vinagre reage com a casca e solta gás.'],
    ['Depois de alguns dias no vinagre, o ovo fica...','Sem casca, só com uma pele fininha',['Cozido','Quadrado'],'🥚','Fica só a membrana, uma pele que segura o ovo.'],
    ['A pele fininha que sobra no ovo sem casca se chama...','Membrana',['Concha','Gema dura'],'🫧','A membrana fica por dentro da casca.'],
    ['De que é feita a casca do ovo?','De cálcio, como os nossos ossos',['De plástico','De madeira'],'🦴','A casca tem cálcio, que o vinagre dissolve.'],
    ['O ovo sem casca colocado em água com muito açúcar...','Encolhe',['Explode','Vira pinto'],'🍯','A água sai do ovo e vai para a água açucarada.'],
    ['Se depois colocarmos o ovo murcho em água pura, ele...','Incha de novo',['Some','Fica azul'],'💧','A água entra de volta pela membrana.'],
    ['Por onde a água entra e sai do ovo sem casca?','Pela membrana',['Por um buraquinho de agulha','Pela gema'],'🔍','A membrana deixa a água passar.'],
    ['O vinagre é...','Um ácido',['Um metal','Um gás'],'🧪','O vinagre tem ácido, por isso o gosto azedinho.'],
    ['Antes de mexer no ovo cru, é importante...','Lavar as mãos depois e ter um adulto junto',['Comer o ovo cru','Jogar o ovo na parede'],'🧼','Ovo cru pode ter germes: lave bem as mãos.'],
    ['Quanto tempo a casca leva para sumir no vinagre?','Uns 2 ou 3 dias',['1 segundo','1 ano'],'⏳','A casca vai sumindo aos poucos.'],
    ['O ovo sem casca pode ser apertado com cuidado porque...','A membrana é elástica',['Ele é de borracha','Ele está cozido'],'👆','A membrana estica um pouco, mas pode estourar!'],
    ['Por que uma planta sem água murcha?','Porque a água sai das células',['Porque fica cansada','Porque perdeu a cor'],'🥀','Como no ovo, sem água as células murcham.'],
    ['Num experimento, por que anotamos o que vemos a cada dia?','Para comparar e entender o que mudou',['Para gastar papel','Não precisa anotar'],'📝','Anotar ajuda a ver as mudanças.'],
    ['O vinagre também pode tirar o calcário de...','Chaleiras e torneiras',['Livros','Roupas de lã'],'🫖','O vinagre dissolve o calcário, como dissolve a casca.'],
    ['O que é mais parecido com a casca do ovo?','Uma concha do mar',['Uma folha','Um pedaço de pão'],'🐚','Conchas também têm cálcio.'],
    ['Um cientista que pergunta "o que acontece se…" e testa está fazendo…','Um experimento',['Uma receita de bolo','Um desenho'],'🔬','Perguntar e testar é o jeito do cientista.']]),
});
CC_EXPER.push(
  {id:'exp-c1-s5-ovo-sem-casca',cc:'1|5',titulo:'O ovo sem casca',pergunta:'O que acontece com a casca do ovo dentro do vinagre?',
   materiais:['1 ovo cru','1 copo ou pote de vidro','Vinagre (o suficiente para cobrir o ovo)'],
   passos:['Com um adulto, coloque o ovo cru no copo, com cuidado.','Cubra o ovo com vinagre e observe as bolhinhas.','Deixe 2 ou 3 dias em um lugar seguro, olhando todo dia.','Com um adulto, tire o ovo, lave com água e toque bem de leve. Depois lave as mãos.'],
   explica:'A casca do ovo é feita de cálcio. O vinagre é um ácido e vai dissolvendo a casca, soltando bolhinhas de gás. No fim sobra só a membrana, uma pele fininha e elástica que segura o ovo.'},
  {id:'exp-c1-s5-ovo-encolhe',cc:'1|5',titulo:'O ovo que encolhe e incha',pergunta:'O ovo sem casca muda de tamanho na água com açúcar?',
   materiais:['O ovo sem casca (do outro experimento)','1 copo com água e bastante açúcar (ou xarope)','1 copo com água pura'],
   passos:['Com um adulto, coloque o ovo sem casca no copo com água bem açucarada.','Espere 1 dia e veja: ele está maior ou menor?','Agora passe o ovo para o copo com água pura.','Espere mais 1 dia e compare de novo. Desenhe o que viu.'],
   explica:'A membrana do ovo deixa a água passar. Na água com muito açúcar, a água sai de dentro do ovo e ele encolhe. Na água pura, a água entra de volta e ele incha. As células das plantas fazem parecido: sem água, elas murcham.'},
);
CC_APROF.push(
  {id:'cc-c1-s4-tab',cc:'1|4',titulo:'Aprofunde: tabuada do 7 e do 8',icone:'✖️',bncc:'CC + EF02MA07',
   slides:[{t:'7 × 3 quer dizer 3 grupos de 7: 7, 14, 21.',v:gruposHTML(3,7,'🔵')},{t:'A tabuada do 8 é o dobro da do 4: 4 × 6 = 24, então 8 × 6 = 48.',v:'<div class="big" style="font-size:32px">4 × 6 = 24 → 8 × 6 = 48</div>'}],
   practice:['cc1s4Tab','cc1s4Tab','cc1s4Tab','cc1s4Tab','cc1s4Tab','cc1s4Tab'],quiz:['cc1s4Tab','cc1s4Tab','cc1s4Tab','cc1s4Tab','cc1s4Tab']},
  {id:'cc-c1-s4-celula',cc:'1|4',titulo:'Aprofunde: a célula vegetal',icone:'🌿',bncc:'CC',
   slides:[{t:'As plantas também são feitas de células. A célula vegetal tem duas partes que a animal não tem: a parede celular e os cloroplastos.',v:'<div class="emo" style="font-size:52px">🌿 🔬 🧱 ☀️</div>'},
    {t:'A parede celular deixa a planta firme. O cloroplasto usa a luz do Sol para fazer alimento, e é por causa dele que as folhas são verdes.',v:'<svg viewBox="0 0 220 150" style="width:min(320px,85vw)"><rect x="12" y="12" width="196" height="126" rx="14" fill="#C8E6C9" stroke="#2E7D32" stroke-width="7"/><rect x="22" y="22" width="176" height="106" rx="10" fill="#F1F8E9" stroke="#81C784" stroke-width="2"/><rect x="85" y="40" width="80" height="70" rx="20" fill="#B3E5FC"/><circle cx="55" cy="60" r="16" fill="#B39DDB" stroke="#5E35B1" stroke-width="2"/><ellipse cx="50" cy="105" rx="14" ry="7" fill="#43A047"/><ellipse cx="180" cy="40" rx="12" ry="6" fill="#43A047"/><text x="125" y="80" text-anchor="middle" font-size="10" font-weight="800">vacúolo</text></svg>'}],
   practice:['cc1s4Celula','cc1s3Celula','cc1s4Celula','cc1s3Celula','cc1s4Celula','cc1s3Celula'],quiz:['cc1s4Celula','cc1s3Celula','cc1s4Celula','cc1s3Celula','cc1s4Celula']},
  {id:'cc-c1-s4-mundo',cc:'1|4',titulo:'Aprofunde: hititas e maravilhas do mundo',icone:'🗺️',bncc:'CC',
   slides:[{t:'Os hititas viviam na Ásia Menor, uma grande península entre o Mar Negro e o Mar Mediterrâneo. A capital deles era Hattusa.',v:mapaSVG(FUNDO_C1S4,[])},
    {t:'As Sete Maravilhas eram construções incríveis do mundo antigo. Só a Pirâmide de Gizé existe até hoje.',v:'<div class="emo" style="font-size:52px">🔺 🌿 🗼 🗿</div>'}],
   practice:['cc1s4Mapa','cc1s4Fatos','cc1s4Mapa','cc1s4Fatos','cc1s4Mapa','cc1s4Fatos'],quiz:['cc1s4Fatos','cc1s4Mapa','cc1s4Fatos','cc1s4Mapa','cc1s4Fatos']},
  {id:'cc-c1-s4-biblia',cc:'1|4',titulo:'Aprofunde: o reino dividido e os profetas',icone:'📖',bncc:'CC · Ensino religioso',
   slides:[{t:'Depois do rei Salomão, o reino se dividiu em dois: Israel, no norte, e Judá, no sul.',v:'<div class="emo" style="font-size:52px">👑 ✂️ 🧭</div>'},
    {t:'Deus mandou profetas para lembrar o povo de obedecer. Jonas foi engolido por um grande peixe, depois obedeceu e pregou em Nínive.',v:'<div class="emo" style="font-size:52px">📣 🐋 🏙️</div>'}],
   practice:['cc1s4Biblia','cc1s3Biblia','cc1s4Biblia','cc1s3Biblia','cc1s4Biblia','cc1s3Biblia'],quiz:['cc1s4Biblia','cc1s3Biblia','cc1s4Biblia','cc1s3Biblia','cc1s4Biblia']},
  {id:'cc-c1-s4-prep',cc:'1|4',titulo:'Aprofunde: para, por e perante',icone:'🔗',bncc:'CC + EF02LP',
   slides:[{t:'"Para" mostra para onde ou para quem: Este presente é para você. "Por" pode mostrar o motivo: Obrigado por me ajudar.',v:'<div class="big" style="font-size:28px">presente <b style="color:var(--pri)">para</b> você</div>'},
    {t:'"Perante" quer dizer "na frente de": Ele falou perante a turma.',v:'<div class="big" style="font-size:28px"><b style="color:var(--pri)">perante</b> a turma</div>'}],
   practice:['cc1s4Prep','cc1s3Prep','cc1s4Prep','cc1s3Prep','cc1s4Prep','cc1s3Prep'],quiz:['cc1s4Prep','cc1s3Prep','cc1s4Prep','cc1s3Prep','cc1s4Prep']},
  {id:'cc-c1-s5-tab',cc:'1|5',titulo:'Aprofunde: tabuada do 9 e do 10',icone:'✖️',bncc:'CC + EF02MA07',
   slides:[{t:'Na tabuada do 10, é só colocar um zero no final: 10 × 4 = 40.',v:'<div class="big" style="font-size:32px">10 × 4 = 4<b style="color:var(--pri)">0</b></div>'},{t:'Truque do 9: 9 × 4 é 10 × 4 menos 4: 40 − 4 = 36.',v:'<div class="big" style="font-size:32px">9 × 4 = 40 − 4 = 36</div>'}],
   practice:['cc1s5Tab','cc1s5Tab','cc1s5Tab','cc1s5Tab','cc1s5Tab','cc1s5Tab'],quiz:['cc1s5Tab','cc1s5Tab','cc1s5Tab','cc1s5Tab','cc1s5Tab']},
  {id:'cc-c1-s5-invert',cc:'1|5',titulo:'Aprofunde: os invertebrados',icone:'🐌',bncc:'CC + EF02CI04',
   slides:[{t:'Invertebrados são animais sem coluna vertebral, sem a "espinha" nas costas. Eles são a grande maioria dos animais!',v:'<div class="emo" style="font-size:52px">🐛 🐌 🦀 ⭐</div>'},
    {t:'Minhoca: anelídeo. Caracol e polvo: moluscos. Estrela-do-mar: equinodermo. Água-viva: cnidário. Esponja: porífero. Insetos, aranhas e caranguejos: artrópodes.',v:'<div class="emo" style="font-size:44px">🪱 🐙 ⭐ 🪼 🧽 🐜</div>'}],
   practice:['cc1s5Invert','cc1s2Reinos','cc1s5Invert','cc1s2Reinos','cc1s5Invert','cc1s2Reinos'],quiz:['cc1s5Invert','cc1s2Reinos','cc1s5Invert','cc1s2Reinos','cc1s5Invert']},
  {id:'cc-c1-s5-mundo',cc:'1|5',titulo:'Aprofunde: Egito, Roma e Grécia',icone:'🏛️',bncc:'CC',
   slides:[{t:'O Rio Nilo corre do sul para o norte e se abre num delta antes do mar. O Alto Egito fica no sul, e o Baixo Egito, no norte.',v:mapaSVG(FUNDO_C1S5,[])},
    {t:'Roma foi uma república e depois virou império, com o imperador Augusto. Na Grécia, Atenas construiu o Partenon.',v:'<div class="emo" style="font-size:52px">🏛️ 👑 🕊️</div>'}],
   practice:['cc1s5Mapa','cc1s5Fatos','cc1s5Mapa','cc1s5Fatos','cc1s5Mapa','cc1s5Fatos'],quiz:['cc1s5Fatos','cc1s5Mapa','cc1s5Fatos','cc1s5Mapa','cc1s5Fatos']},
  {id:'cc-c1-s5-biblia',cc:'1|5',titulo:'Aprofunde: Daniel, Ester e a volta para Jerusalém',icone:'📖',bncc:'CC · Ensino religioso',
   slides:[{t:'O povo de Judá foi levado para a Babilônia. Lá, Daniel continuou orando, e Deus o protegeu na cova dos leões.',v:'<div class="emo" style="font-size:52px">🙏 🦁 💛</div>'},
    {t:'Depois, o rei Ciro, da Pérsia, deixou o povo voltar. Eles reconstruíram o templo, e Neemias reconstruiu os muros de Jerusalém.',v:'<div class="emo" style="font-size:52px">👑 🧱 🏛️</div>'}],
   practice:['cc1s5Biblia','cc1s4Biblia','cc1s5Biblia','cc1s4Biblia','cc1s5Biblia','cc1s4Biblia'],quiz:['cc1s5Biblia','cc1s4Biblia','cc1s5Biblia','cc1s4Biblia','cc1s5Biblia']},
  {id:'cc-c1-s5-prep',cc:'1|5',titulo:'Aprofunde: sem, sob, sobre e trás',icone:'🔗',bncc:'CC + EF02LP',
   slides:[{t:'"Sobre" é em cima (ou "a respeito de"). "Sob" é embaixo. "Sem" é quando falta algo. "Trás" é a parte de trás.',v:'<div class="emo" style="font-size:44px">📚⬆️ sobre · 🛏️⬇️ sob</div>'},
    {t:'Exemplos: O livro está sobre a mesa. O gato está sob a cama. Quero suco sem gelo. Olhe para trás!',v:'<div class="big" style="font-size:26px">suco <b style="color:var(--pri)">sem</b> gelo</div>'}],
   practice:['cc1s4Prep','cc1s4Prep','cc1s4Prep','cc1s4Prep','cc1s4Prep','cc1s4Prep'],quiz:['cc1s4Prep','cc1s4Prep','cc1s4Prep','cc1s4Prep','cc1s4Prep']},
  {id:'cc-c1-s5-exper',cc:'1|5',titulo:'Aprofunde: experimentos com ovo',icone:'🥚',bncc:'CC + EF02CI',
   slides:[{t:'A casca do ovo é feita de cálcio. O vinagre dissolve a casca, e sobra só a membrana, uma pele fininha.',v:'<div class="emo" style="font-size:52px">🥚 + 🧪 ➡️ 🫧</div>'},
    {t:'A membrana deixa a água passar: na água com açúcar o ovo encolhe, e na água pura ele incha.',v:'<div class="emo" style="font-size:52px">🍯 🥚⬇️ &nbsp; 💧 🥚⬆️</div>'}],
   practice:['cc1s5Exper','cc1s5Exper','cc1s5Exper','cc1s5Exper','cc1s5Exper','cc1s5Exper'],quiz:['cc1s5Exper','cc1s5Exper','cc1s5Exper','cc1s5Exper','cc1s5Exper']},
);

/* ================= MEMÓRIA CC (dinâmica) =================
   As frases vêm da aba privada "MemoriaCC" da planilha da família (material do Classical Conversations
   que eles possuem). NADA desse texto fica no repositório: aqui só está o código que monta as atividades. */
const MEM_STOP=new Set(['a','o','as','os','e','é','de','do','da','dos','das','em','no','na','nos','nas','um','uma','uns','umas','que','com','por','para','pra','se','ao','aos','à','às','foi','são','era','eu','ele','ela','seu','sua','the','of','and','in','to','is']);
const memClean=w=>w.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'');
const memWords=t=>String(t).split(/\s+/).filter(Boolean);
function buildMemoria(rows){
  rows=(rows||[]).filter(r=>r&&r.texto&&String(r.texto).trim()).map(r=>({ciclo:String(r.ciclo||'').trim()||'1',semana:Number(r.semana)||0,materia:String(r.materia||'Memória').trim(),texto:String(r.texto).trim()}));
  if(!rows.length)return [];
  const vocab=[...new Set(rows.flatMap(r=>memWords(r.texto).map(memClean)).filter(w=>w.length>=3&&!MEM_STOP.has(w.toLowerCase())))];
  const skillOf=r=>'Memória · '+r.materia;
  function orderQ(r){
    const ws=memWords(r.texto);if(ws.length<2)return clozeQ(r,true);
    const n=Math.min(4,Math.max(2,Math.ceil(ws.length/3))),size=Math.ceil(ws.length/n),parts=[];
    for(let i=0;i<ws.length;i+=size)parts.push(ws.slice(i,i+size).join(' '));
    const ps=parts.map((x,i)=>x+(i<parts.length-1?' ':''));
    return{kind:'syll',small:true,skill:skillOf(r),parts:ps,word:ps.join(''),text:'Toque nos pedaços na ordem certa para montar a frase.',speak:'Monte a frase na ordem certa.',
      visual:`<span class="pill mid">${esc(r.materia)} · semana ${r.semana}</span>`,desc:`${r.materia}, semana ${r.semana} (ordem)`,hint:'Comece pelo pedaço que abre a frase. Cante a música baixinho!',explain:`A frase é: ${r.texto}`};
  }
  function clozeQ(r,noFallback){
    const ws=memWords(r.texto),cand=ws.map((w,i)=>({w:memClean(w),i})).filter(x=>x.w.length>=3&&!MEM_STOP.has(x.w.toLowerCase()));
    if(!cand.length)return noFallback?null:orderQ(r);
    const pickc=cand.sort((a,b)=>b.w.length-a.w.length).slice(0,Math.max(1,Math.ceil(cand.length/2)));const {w:ans,i}=pick(pickc);
    const fmt=x=>/^[A-ZÀ-Ú]/.test(ans)?x.charAt(0).toUpperCase()+x.slice(1):x.charAt(0).toLowerCase()+x.slice(1);
    const naFrase=new Set(ws.map(x=>memClean(x).toLowerCase()));let ds=shuffle(vocab.filter(v=>!naFrase.has(v.toLowerCase()))).map(fmt).filter((v,k,a)=>a.indexOf(v)===k&&v!==ans).slice(0,2);
    if(ds.length<2){if(/^\d+$/.test(ans)){const n=+ans;ds=[String(n+1),String(n+10)]}else return noFallback?null:orderQ(r)}
    const shown=ws.map((w,k)=>k===i?w.replace(memClean(w),'_____'):w).join(' ');
    return{skill:skillOf(r),text:'Complete a frase:',speak:'Complete a frase.',optClass:'txt',
      visual:`<span class="pill mid">${esc(r.materia)} · semana ${r.semana}</span><div class="cap" style="font-size:24px;color:var(--ink);max-width:620px;line-height:1.4">${esc(shown)}</div>`,
      desc:`${r.materia}, semana ${r.semana} (completar: ${ans})`,options:shuffle([{v:ans,label:ans,ok:true,type:null},...ds.map(d=>({v:d,label:d,ok:false,type:'trocou a palavra da memória'}))]),
      hint:'Leia a frase inteira e lembre da música.',explain:`A frase completa é: ${r.texto}`};
  }
  const anyQ=(pool,pCloze)=>()=>{const r=pick(pool);return (Math.random()<pCloze?clozeQ(r):orderQ(r))||orderQ(r)};
  const lessons=[],grupos={};
  rows.forEach(r=>{const k=r.ciclo+'|'+r.semana;(grupos[k]=grupos[k]||[]).push(r)});
  Object.keys(grupos).sort((a,b)=>{const [ca,sa]=a.split('|'),[cb,sb]=b.split('|');return ca===cb?sa-sb:ca.localeCompare(cb)}).forEach(k=>{
    const cur=grupos[k],[ciclo,sem]=k.split('|'),s=+sem;
    const prev=rows.filter(r=>r.ciclo===ciclo&&r.semana<s&&r.semana>=s-6);
    const kp=`mem_${ciclo}_${s}_p`,kq=`mem_${ciclo}_${s}_q`;
    GEN[kp]=anyQ(cur,.5);
    GEN[kq]=()=>{const pool=prev.length&&Math.random()<.4?prev:cur;return anyQ(pool,.6)()};
    lessons.push({id:`mem-c${ciclo}-s${s}`,titulo:`Ciclo ${ciclo} · Semana ${s}`,icone:'🎵',bncc:'CC',subject:'Memória',
      slides:[{t:`Semana ${s}. Antes de começar, ouça as músicas desta semana no app do CC. Depois, vamos ler as frases juntos.`,v:'<div class="emo" style="font-size:64px">🎵📖</div>'},
        ...cur.map(r=>({t:`${r.materia}. ${r.texto}`,v:`<span class="pill mid">${esc(r.materia)}</span><div class="cap" style="font-size:26px;color:var(--ink);max-width:640px;line-height:1.4">${esc(r.texto)}</div>`}))],
      practice:Array(6).fill(kp),quiz:Array(prev.length?6:5).fill(kq)});
  });
  if(lessons.length>=2){GEN.mem_mestre=anyQ(rows,.6);
    lessons.push({id:'mem-mestre',titulo:'Mestre da Memória',icone:'🏆',bncc:'CC',subject:'Memória',
      slides:[{t:'Revisão geral! Aqui aparecem frases de todas as semanas que você já estudou.',v:'<div class="emo" style="font-size:64px">🏆</div>'}],
      practice:Array(6).fill('mem_mestre'),quiz:Array(10).fill('mem_mestre')});}
  return lessons;
}

/* ================= LOTE 4 · 18/11/2026 · Inglês (substitui Emoções) =================
   Palavras em inglês entre chaves nos campos de fala (speak, fala, acerto, explainFala, respFala)
   são lidas pela voz em inglês do aparelho. Nos textos que aparecem na tela, sem chaves. */
function vocabGen(skill,lista){
  return function(){const it=pick(lista),[en,pt,e]=it,forma=rnd(1,3);
    const outros=shuffle(lista.filter(x=>x!==it)).slice(0,2);
    const base={skill,acerto:`{${en}} é ${pt}.`,explain:`${cap1(pt)} em inglês é ${en}.`,explainFala:`${cap1(pt)} em inglês é {${en}}.`};
    if(forma===1){const ops=shuffle([{v:en,label:en,ok:true,type:null},...outros.map(x=>({v:x[0],label:x[0],ok:false,type:'trocou a palavra em inglês'}))]);
      return{...base,text:`Como se diz "${pt}" em inglês?`,visual:`<div class="emo" style="font-size:72px">${e}</div>`,desc:`pt>en ${en}`,optClass:'txt',options:ops,respFala:`{${en}}`,
        hint:'Lembre da lição. Fale as palavras das opções em voz alta.'}}
    if(forma===2){const ops=shuffle([{v:pt,label:pt,ok:true,type:null},...outros.map(x=>({v:x[1],label:x[1],ok:false,type:'não reconheceu a palavra em inglês'}))]);
      return{...base,text:`O que quer dizer "${en}"?`,speak:`O que quer dizer {${en}}?`,visual:`<div class="big" style="font-size:52px">${en}</div>`,desc:`en>pt ${en}`,optClass:'txt',options:ops,
        hint:'Toque no 🔊 para ouvir a palavra de novo.'}}
    const ops=shuffle([{v:e,label:e,ok:true,type:null},...outros.map(x=>({v:x[2],label:x[2],ok:false,type:'não entendeu ouvindo'}))]);
    return{...base,text:'Ouça a palavra em inglês e toque na figura certa.',speak:`Ouça e toque na figura certa: {${en}}.`,visual:'<div class="emo" style="font-size:64px">👂🔊</div>',desc:`ouvir ${en}`,options:ops,respFala:`${pt}, {${en}}`,
      hint:'Toque no 🔊 para ouvir de novo, com calma.'}};
}
const ING_NUM=['one','two','three','four','five','six','seven','eight','nine','ten'];
const ING_VOC={
  ola:[['Hello','olá','👋'],['Good morning','bom dia','🌅'],['Good afternoon','boa tarde','☀️'],['Good night','boa noite','🌙'],['Goodbye','tchau','🙋'],
    ['Thank you','obrigada','🙏'],['Please','por favor','🤲'],['Sorry','desculpa','😔'],['Yes','sim','👍'],['No','não','👎'],['I love you','eu te amo','❤️'],['Welcome','bem-vinda','🚪']],
  cores:[['red','vermelho','🔴'],['blue','azul','🔵'],['yellow','amarelo','🟡'],['green','verde','🟢'],['orange','laranja','🟠'],['purple','roxo','🟣'],
    ['black','preto','⚫'],['white','branco','⚪'],['brown','marrom','🟤'],['pink','rosa','💗']],
  animais:[['dog','cachorro','🐶'],['cat','gato','🐱'],['bird','pássaro','🐦'],['fish','peixe','🐟'],['cow','vaca','🐮'],['horse','cavalo','🐴'],
    ['pig','porco','🐷'],['duck','pato','🦆'],['lion','leão','🦁'],['monkey','macaco','🐵'],['rabbit','coelho','🐰'],['frog','sapo','🐸']],
  comida:[['apple','maçã','🍎'],['grape','uva','🍇'],['strawberry','morango','🍓'],['watermelon','melancia','🍉'],['bread','pão','🍞'],['milk','leite','🥛'],
    ['water','água','💧'],['egg','ovo','🥚'],['cake','bolo','🎂'],['cheese','queijo','🧀'],['juice','suco','🧃'],['banana','banana','🍌']],
  corpo:[['eye','olho','👁️'],['ear','orelha','👂'],['nose','nariz','👃'],['mouth','boca','👄'],['hand','mão','✋'],['foot','pé','🦶'],
    ['leg','perna','🦵'],['tooth','dente','🦷'],['hair','cabelo','💇'],['arm','braço','💪']],
  escola:[['pencil','lápis','✏️'],['book','livro','📕'],['bag','mochila','🎒'],['ruler','régua','📏'],['scissors','tesoura','✂️'],['crayon','giz de cera','🖍️'],
    ['notebook','caderno','📓'],['teacher','professora','👩‍🏫'],['school','escola','🏫'],['pen','caneta','🖊️'],['chair','cadeira','🪑'],['clock','relógio','🕐']],
  familia:[['mother','mãe','👩'],['father','pai','👨'],['sister','irmã','👧'],['brother','irmão','👦'],['baby','bebê','👶'],['grandma','avó','👵'],
    ['grandpa','avô','👴'],['family','família','👨‍👩‍👧'],['house','casa','🏠'],['bed','cama','🛏️'],['door','porta','🚪'],['friend','amigo','🤝']],
};
Object.assign(GEN,{
  ingOla:vocabGen('Inglês · cumprimentos',ING_VOC.ola),
  ingCores:vocabGen('Inglês · cores',ING_VOC.cores),
  ingAnimais:vocabGen('Inglês · animais',ING_VOC.animais),
  ingComida:vocabGen('Inglês · comidas',ING_VOC.comida),
  ingCorpo:vocabGen('Inglês · corpo',ING_VOC.corpo),
  ingEscola:vocabGen('Inglês · escola',ING_VOC.escola),
  ingFamilia:vocabGen('Inglês · família e casa',ING_VOC.familia),
  ingNum(){const n=rnd(1,10),en=ING_NUM[n-1],forma=rnd(1,4),err=[n-1,n+1,n+2,n-2].filter(x=>x>=1&&x<=10);const w=shuffle(err).slice(0,2);
    const base={skill:'Inglês · números',acerto:`{${en}} é ${n}.`,explain:`${n} em inglês é ${en}.`,explainFala:`${n} em inglês é {${en}}.`};
    const opsEn=()=>shuffle([{v:en,label:en,ok:true,type:null},...w.map(x=>({v:ING_NUM[x-1],label:ING_NUM[x-1],ok:false,type:'trocou o número em inglês'}))]);
    const opsN=t=>shuffle([{v:n,label:String(n),ok:true,type:null},...w.map(x=>({v:x,label:String(x),ok:false,type:t}))]);
    if(forma===1)return{...base,text:'Quantas estrelas? Responda em inglês.',visual:`<div class="emo">${rep('⭐',n)}</div>`,desc:`contar ${n}`,optClass:'txt',options:opsEn(),respFala:`{${en}}`,hint:'Conte as estrelas em português e depois pense no nome em inglês.'};
    if(forma===2)return{...base,text:`Como se diz ${n} em inglês?`,visual:`<div class="big">${n}</div>`,desc:`num>en ${n}`,optClass:'txt',options:opsEn(),respFala:`{${en}}`,hint:'Conte em inglês desde o começo: one, two, three...'};
    if(forma===3)return{...base,text:`Que número é "${en}"?`,speak:`Que número é {${en}}?`,visual:`<div class="big" style="font-size:52px">${en}</div>`,desc:`en>num ${n}`,options:opsN('não reconheceu o número em inglês'),hint:'Conte em inglês nos dedos até chegar nessa palavra.'};
    return{...base,text:'Ouça o número em inglês e toque nele.',speak:`Ouça o número: {${en}}.`,visual:'<div class="emo" style="font-size:64px">👂🔊</div>',desc:`ouvir ${n}`,options:opsN('não entendeu ouvindo'),hint:'Toque no 🔊 para ouvir de novo.'}},
});
const ingSlide=(t,v)=>({t:t.replace(/[{}]/g,''),fala:t,v:`<div class="emo" style="font-size:52px">${v}</div>`});
const ingLic=(id,titulo,icone,k,s1,v1,s2,v2)=>({id,titulo,icone,bncc:'Inglês',slides:[ingSlide(s1,v1),ingSlide(s2,v2)],practice:Array(6).fill(k),quiz:Array(5).fill(k)});
const ING_LESSONS=[
  ingLic('ing-ola','Hello! Cumprimentos','👋','ingOla',
    'Inglês é a língua falada nos Estados Unidos, na Inglaterra e em muitos outros países. Para dizer olá, falamos {Hello}!','👋 🌎',
    'De manhã dizemos {Good morning}, que é bom dia. Para agradecer, {Thank you}. Para se despedir, {Goodbye}!','🌅 🙏 🙋'),
  ingLic('ing-cores','Colors: as cores','🎨','ingCores',
    'As cores em inglês: {red} é vermelho, {blue} é azul, {yellow} é amarelo e {green} é verde.','🔴 🔵 🟡 🟢',
    'Mais cores: {orange} é laranja, {purple} é roxo, {pink} é rosa, {black} é preto, {white} é branco e {brown} é marrom.','🟠 🟣 💗 ⚫ ⚪ 🟤'),
  ingLic('ing-numeros','Numbers: de 1 a 10','🔢','ingNum',
    'Vamos contar em inglês: {one}, {two}, {three}, {four}, {five}.','1️⃣ 2️⃣ 3️⃣ 4️⃣ 5️⃣',
    'E continua: {six}, {seven}, {eight}, {nine}, {ten}! Conte nos dedos junto.','6️⃣ 7️⃣ 8️⃣ 9️⃣ 🔟'),
  ingLic('ing-animais','Animals: os animais','🐶','ingAnimais',
    'Os animais em inglês: {dog} é cachorro, {cat} é gato, {bird} é pássaro e {fish} é peixe.','🐶 🐱 🐦 🐟',
    'Na fazenda tem {cow}, a vaca, {pig}, o porco, e {horse}, o cavalo. Na floresta tem {lion}, o leão, e {monkey}, o macaco.','🐮 🐷 🐴 🦁 🐵'),
  ingLic('ing-comida','Food: frutas e comidas','🍎','ingComida',
    'As frutas em inglês: {apple} é maçã, {grape} é uva e {strawberry} é morango. {Banana} é igual em português!','🍎 🍇 🍓 🍌',
    'No café da manhã: {bread} é pão, {milk} é leite, {egg} é ovo e {juice} é suco.','🍞 🥛 🥚 🧃'),
  ingLic('ing-corpo','My body: o corpo','✋','ingCorpo',
    'As partes do rosto em inglês: {eye} é olho, {ear} é orelha, {nose} é nariz e {mouth} é boca.','👁️ 👂 👃 👄',
    'E o resto do corpo: {hand} é mão, {foot} é pé, {arm} é braço e {leg} é perna.','✋ 🦶 💪 🦵'),
  ingLic('ing-escola','School: na escola','🎒','ingEscola',
    'Na escola em inglês: {school} é escola, {teacher} é professora e {bag} é mochila.','🏫 👩‍🏫 🎒',
    'No estojo: {pencil} é lápis, {pen} é caneta, {ruler} é régua e {scissors} é tesoura.','✏️ 🖊️ 📏 ✂️'),
  ingLic('ing-familia','Family: a família','👨‍👩‍👧','ingFamilia',
    'A família em inglês: {mother} é mãe, {father} é pai, {sister} é irmã e {brother} é irmão.','👩 👨 👧 👦',
    'Também tem {grandma}, a avó, {grandpa}, o avô, e o {baby}, o bebê. A família mora na {house}, a casa.','👵 👴 👶 🏠'),
];

/* ================= LOTE 11 · 19/11/2026 · Falas da Lumi (curiosidade do dia, adivinhas, reações) =================
   Usadas por robo.js. Curiosidades verdadeiras e simples; adivinhas tradicionais (domínio público). */
const LUMI_CURIOSIDADES=[
  'O polvo tem três corações!','O beija-flor consegue voar para trás.','O bicho-preguiça desce da árvore mais ou menos uma vez por semana, só para fazer cocô.',
  'A baleia-azul é o maior animal que já viveu na Terra. É maior que qualquer dinossauro!','O cavalo-marinho é diferente: quem carrega os ovos na barriga é o papai.',
  'O pinguim é uma ave, mas não voa. Em compensação, ele nada muito bem!','O avestruz é a maior ave do mundo e bota o maior ovo de todos.',
  'O guepardo é o animal mais rápido da terra. Ele corre mais rápido que um carro na cidade!','A capivara é o maior roedor do mundo e vive aqui na América do Sul.',
  'Os flamingos ficam cor-de-rosa por causa do que comem.','A estrela-do-mar não tem cérebro, mas consegue andar pelo fundo do mar.',
  'A cobra usa a língua para sentir cheiros.','O elefante usa a tromba para beber água, pegar comida e até fazer carinho.',
  'A coruja consegue virar a cabeça quase até as costas.','Os golfinhos dormem com metade do cérebro de cada vez.',
  'O sapo bebe água pela pele.','O camaleão consegue mudar de cor.','As formigas carregam coisas muito mais pesadas do que elas.',
  'A lagarta vira borboleta dentro de um casulo.','O morcego é um mamífero que voa, como se tivesse braços com asas.',
  'As abelhas fazem o mel com o néctar das flores.','O mel quase não estraga, mesmo guardado por muitos e muitos anos.',
  'A girafa tem uma língua bem comprida e escura, que ajuda a pegar as folhas lá no alto.','Os gatos passam mais da metade do dia dormindo.',
  'O seu coração bate mais de cem mil vezes por dia, sem parar!','O corpo de uma pessoa grande tem 206 ossos.',
  'O bebê nasce com mais ossos que o adulto. Alguns vão se juntando enquanto a criança cresce.','A pele é o maior órgão do nosso corpo.',
  'As crianças têm 20 dentes de leite. Eles caem para dar lugar aos dentes novos.','Quando a gente espirra, os olhos se fecham sozinhos.',
  'A gente pisca milhares de vezes por dia, e nem percebe!','O Sol é uma estrela. É a estrela mais perto da Terra.',
  'A Lua não tem luz própria. Ela brilha porque reflete a luz do Sol.','A Terra gira em volta dela mesma. É por isso que existe o dia e a noite.',
  'A Terra leva um ano inteiro para dar uma volta em volta do Sol.','Júpiter é o maior planeta do Sistema Solar. Caberiam mais de mil Terras dentro dele!',
  'O chão de Marte é avermelhado porque tem ferrugem.','O arco-íris aparece quando a luz do Sol passa pelas gotinhas de chuva.',
  'A água pode ser gelo, água líquida ou vapor. É a mesma água!','O gelo boia na água.','O ímã puxa coisas de ferro, como clipes e pregos.',
  'O som anda mais rápido dentro da água do que no ar.','As plantas fazem o próprio alimento usando a luz do Sol.',
  'A maior parte da Floresta Amazônica, a maior floresta tropical do mundo, fica no Brasil.','O rio Amazonas é o rio com mais água do mundo.',
  'Os dinossauros viveram muito, muito tempo antes de existirem pessoas.','As tartarugas-marinhas voltam para a praia onde nasceram para botar seus ovos.',
  'O polvo pode soltar uma tinta escura para fugir dos perigos.','A vaca tem um estômago dividido em quatro partes.',
];
const LUMI_ADIVINHAS=[
  ['O que é, o que é? Cai em pé e corre deitado.','A chuva!'],['O que é, o que é? Tem dentes, mas não morde.','O pente!'],
  ['O que é, o que é? Quanto mais se tira, maior fica.','O buraco!'],['O que é, o que é? Tem pescoço, mas não tem cabeça.','A garrafa!'],
  ['O que é, o que é? Quanto mais seca, mais molhada fica.','A toalha!'],['O que é, o que é? Passa na frente do Sol e não faz sombra.','O vento!'],
  ['O que é, o que é? Tem cabeça e tem dente, não é bicho nem é gente.','O alho!'],['O que é, o que é? Nasce grande e vai ficando pequeno.','O lápis!'],
  ['O que é, o que é? Tem um olho só, mas não enxerga.','A agulha!'],['O que é, o que é? Sobe quando a chuva desce.','O guarda-chuva!'],
  ['O que é, o que é? Tem coroa, mas não é rei. Tem escamas, mas não é peixe.','O abacaxi!'],['O que é, o que é? Está no meio do ovo.','A letra V! O-V-O.'],
  ['O que é, o que é? Dá muitas voltas e não sai do lugar.','O relógio!'],['O que é, o que é? Foi feita para andar, mas não anda.','A rua!'],
  ['O que é, o que é? Tem chapéu, mas não tem cabeça. Tem pé, mas não tem sapato.','O cogumelo!'],['O que é, o que é? Tem asa, mas não voa. Tem bico, mas não bica.','O bule!'],
  ['O que é, o que é? Anda com os pés na cabeça.','O piolho!'],['O que é, o que é? Tem folhas, mas não é árvore.','O livro!'],
  ['O que é, o que é? Quanto mais cresce, menos a gente vê.','A escuridão!'],['O que é, o que é? Tem rabo, mas não é bicho. Voa, mas não é ave.','A pipa!'],
];
/* "@n" vira ", <nome dela>", que vem das Configurações (nunca escreva o nome aqui) */
const LUMI_REACOES=['Hihi, faz cócegas@n! 😆','Oba@n! Vamos aprender juntas? 💖','Eu acredito em você@n! ⭐','Toca de novo, toca! 🤭','Você sabia que eu adoro números? 🔢',
  'Bip bop! Minha antena está brilhando de alegria! ✨','Errar faz parte de aprender. Eu também erro! 💪','Você é muito curiosa@n. Isso é ótimo! 🔎',
  'Que tal beber um copo de água? Cérebro gosta de água! 💧','Eu adoro quando você estuda comigo@n! 🥰'];
/* ================= LOTE 12 · 20/11/2026 · Experimentos de ciências do CC (ciclo 1, semanas 1, 2 e 4) =================
   Experimentos ORIGINAIS, simples e seguros, sobre o assunto que cada nome sugere, mais uma lição Aprofunde por semana. */
CC_EXPER.push(
  {id:'exp-c1-s1-feijao',cc:'1|1',titulo:'O feijão que acorda',pergunta:'O que um feijão precisa para começar a crescer?',
   materiais:['2 copinhos (de plástico ou vidro)','Algodão','4 grãos de feijão cru','Um pouco de água'],
   passos:['Forre os dois copinhos com algodão e coloque 2 feijões em cada um.','Molhe o algodão de UM copinho. Deixe o outro sequinho.','Deixe os dois perto da janela e molhe só o primeiro um pouquinho todo dia.','Olhe todo dia por uma semana e desenhe o que mudou em cada copinho.'],
   explica:'A semente tem uma plantinha dormindo lá dentro, com comida guardada. Com água, ar e calor, ela acorda: primeiro sai a raiz, que vai para baixo, e depois o caule e as folhas, que vão para cima. No copinho seco, o feijão continua dormindo.'},
  {id:'exp-c1-s2-telegrafo',cc:'1|2',titulo:'Mensagem de piscadas',pergunta:'Dá para mandar um recado sem falar nenhuma palavra?',
   materiais:['1 lanterna (ou a lanterna do celular, com um adulto)','Papel e lápis','Um ajudante da família'],
   passos:['Inventem juntos um código: 1 piscada curta = SIM, 2 piscadas = NÃO, 1 piscada bem longa = VEM AQUI.','Escrevam o código no papel para não esquecer.','Fiquem em cantos diferentes da sala e mandem recados piscando a lanterna.','Agora troquem a lanterna por batidinhas na mesa: o código ainda funciona?'],
   explica:'Antes do telefone, as pessoas mandavam recados de longe pelo telégrafo: um aparelho que mandava sinais curtos e longos por um fio, usando eletricidade. Cada grupo de sinais queria dizer uma letra. Quem recebia precisava conhecer o código para entender, igual a vocês com a lanterna.'},
  {id:'exp-c1-s2-joao-teimoso',cc:'1|2',titulo:'O boneco que não fica deitado',pergunta:'Por que alguns brinquedos sempre voltam a ficar em pé?',
   materiais:['1 ovinho de plástico de brinquedo (ou meia bolinha de isopor)','1 bolinha de massinha','Canetinhas para desenhar um rosto'],
   passos:['Com um adulto, grude a massinha bem no fundo, do lado de dentro do ovinho (ou embaixo da meia bolinha).','Feche o ovinho e desenhe um rostinho na parte de cima.','Deite o boneco de barriga para cima e solte. O que acontece?','Agora tire a massinha e teste de novo. Ele ainda levanta?'],
   explica:'A massinha deixa a parte de baixo mais pesada. Quando o boneco é deitado, o peso puxa a base para baixo e ele balança até ficar em pé de novo. Sem o peso embaixo, ele fica deitado. Alguns bichos, como a tartaruga e o besouro, quando ficam de barriga para cima, precisam fazer força com as patas ou o pescoço para se virar.'},
  {id:'exp-c1-s4-poluicao',cc:'1|4',titulo:'A água suja e o filtro',pergunta:'Depois que a água fica suja, é fácil deixá-la limpa de novo?',
   materiais:['1 pote com água','1 colher de terra','Pedacinhos de papel','1 gota de óleo de cozinha','1 filtro de papel de café e outro pote'],
   passos:['Coloque a terra, os papeizinhos e a gota de óleo na água e mexa. Essa é a "água poluída".','Com um adulto, coloque o filtro de café em cima do outro pote.','Despeje a água suja devagar pelo filtro.','Compare: a água passou limpinha? O que ficou no filtro? Não beba essa água!'],
   explica:'O filtro segura a terra e o papel, mas a água ainda não fica limpa de verdade: ela continua com cor, pode ter óleo e coisas invisíveis que fazem mal. Poluição é a sujeira que estraga a água, o ar e a terra. Limpar dá muito trabalho, por isso o melhor é não sujar: lixo no lixo e nada de jogar óleo na pia.'},
);
Object.assign(GEN,{
  cc1s1Exper:bk('Experimentos de ciências','confundiu o que aconteceu no experimento',[
    ['O que tem dentro de um grão de feijão?','Uma plantinha dormindo, com comida guardada',['Areia','Nada, é vazio'],'🫘','A semente guarda uma plantinha e a comida dela.'],
    ['Qual feijão começou a crescer?','O do algodão molhado',['O do algodão seco','Nenhum dos dois'],'💧','Sem água a semente não acorda.'],
    ['O que sai primeiro do feijão quando ele começa a crescer?','A raiz',['A flor','A vagem'],'🌱','Primeiro sai a raiz, depois o caule e as folhas.'],
    ['Para onde a raiz cresce?','Para baixo',['Para cima','Para o lado da janela'],'⬇️','A raiz vai para baixo, procurando água e firmeza.'],
    ['Para onde o caule e as folhas crescem?','Para cima',['Para baixo','Para dentro do algodão'],'⬆️','O caule sobe em direção à luz.'],
    ['Quando a semente começa a crescer, dizemos que ela...','Germinou',['Derreteu','Evaporou'],'🌿','Germinar é a semente começar a crescer.'],
    ['Para que serve o algodão no copinho?','Para guardar a água perto do feijão',['Para deixar o feijão quentinho como cobertor de dormir','Para dar cor à planta'],'☁️','O algodão segura a água como uma esponja.'],
    ['Do que a plantinha precisa para continuar crescendo depois que nascem as folhas?','Luz, água e ar',['Só escuro','Só açúcar'],'☀️','As folhas usam a luz do Sol para fazer o alimento da planta.'],
    ['O feijão é um ser vivo?','Sim, ele nasce, cresce e se reproduz',['Não, é uma pedrinha','Só quando está cozido'],'🌱','A semente tem vida: com água ela cresce.'],
    ['O feijão cozido do almoço consegue germinar?','Não, o cozimento estragou a plantinha',['Sim, cresce mais rápido','Sim, se tiver sal'],'🍲','O calor do fogo acaba com a plantinha de dentro.'],
    ['Por que desenhamos o feijão todo dia?','Para ver como ele muda',['Para gastar lápis','Porque ele foge'],'📝','Anotar todo dia mostra as mudanças.'],
    ['Quanto tempo o feijão leva, mais ou menos, para mostrar a raiz?','Uns poucos dias',['Um minuto','Um ano inteiro'],'📅','Em poucos dias a raiz aparece.'],
    ['Se a plantinha ficar sem água por muitos dias, ela...','Murcha',['Fica mais forte','Vira flor'],'🥀','Sem água a planta murcha e pode morrer.'],
    ['Que outra semente podemos plantar no algodão?','Milho de pipoca cru',['Uma bolinha de gude','Um botão'],'🌽','Milho cru também é uma semente.'],
    ['Onde ficam as sementes de uma laranja?','Dentro da fruta',['Nas folhas','Na raiz'],'🍊','As sementes ficam dentro dos frutos.'],
    ['Num experimento, por que deixamos um copinho seco?','Para comparar com o molhado',['Porque esquecemos','Para o feijão descansar'],'⚖️','Comparando, descobrimos que a água faz a diferença.'],
    ['Quem ajuda a mexer com água e copinhos de vidro?','Um adulto',['Ninguém','O cachorro'],'🧑‍🔬','Experimento seguro é com a ajuda de um adulto.']]),
  cc1s2Exper:bk('Experimentos de ciências','confundiu o que aconteceu no experimento',[
    ['Para que servia o telégrafo?','Para mandar recados de longe',['Para fazer comida','Para ver as estrelas'],'📡','O telégrafo mandava mensagens por um fio.'],
    ['Como o telégrafo mandava os recados?','Com sinais curtos e longos por um fio',['Com cartas voando','Com fumaça colorida'],'⚡','Os sinais iam pelo fio usando eletricidade.'],
    ['O que o telégrafo usava para mandar os sinais pelo fio?','Eletricidade',['Água','Vento'],'🔌','A eletricidade levava os sinais pelo fio.'],
    ['Para entender uma mensagem em código, é preciso...','Conhecer o código',['Gritar bem alto','Fechar os olhos'],'🔐','Quem recebe precisa saber o que cada sinal quer dizer.'],
    ['No nosso código, 2 piscadas querem dizer...','NÃO',['SIM','VEM AQUI'],'🔦','Combinamos: 2 piscadas = NÃO.'],
    ['No nosso código, 1 piscada curta quer dizer...','SIM',['NÃO','TCHAU'],'🔦','Combinamos: 1 piscada curta = SIM.'],
    ['Trocando a lanterna por batidinhas na mesa, o código...','Continua funcionando',['Para de funcionar','Vira música'],'✊','O código vale com luz ou com som.'],
    ['O que veio depois do telégrafo e deixa a gente ouvir a voz de longe?','O telefone',['A carroça','A vela'],'☎️','O telefone leva a voz, não só sinais.'],
    ['No telégrafo, cada grupo de sinais curtos e longos queria dizer...','Uma letra',['Um desenho','Uma cor'],'🔤','Juntando as letras, formava as palavras.'],
    ['No boneco que não fica deitado, onde colocamos a massinha?','Bem no fundo, embaixo',['No alto da cabeça','Fora do boneco'],'⚫','O peso precisa ficar embaixo.'],
    ['Quando deitamos o boneco de barriga para cima, ele...','Balança e fica em pé de novo',['Fica deitado para sempre','Sai voando'],'🥚','O peso embaixo puxa a base para baixo.'],
    ['Sem a massinha, o boneco...','Fica deitado',['Levanta mais rápido','Fica mais pesado'],'😴','Sem peso embaixo, nada puxa ele para ficar em pé.'],
    ['Por que o boneco volta a ficar em pé?','Porque a parte de baixo é mais pesada',['Porque ele tem pilha','Porque ele está com medo'],'⚖️','O lado mais pesado vai sempre para baixo.'],
    ['Uma tartaruga de barriga para cima precisa...','Fazer força com as patas e o pescoço para se virar',['Esperar virar pedra','Bater as asas'],'🐢','Ela usa o pescoço e as patas para voltar.'],
    ['Um besouro de barriga para cima tenta se virar usando...','As patas',['As antenas para nadar','O casco como roda'],'🪲','O besouro balança as patas para se virar.'],
    ['Um barco fica mais firme na água com o peso...','Embaixo',['Lá no alto do mastro','Pendurado fora do barco'],'⛵','Peso embaixo deixa as coisas mais firmes.'],
    ['Qual destes fica mais firme e cai menos?','Um copo largo e com água no fundo',['Um lápis em pé na ponta','Uma bola em cima de outra bola'],'🥛','Base larga e peso embaixo deixam firme.'],
    ['Antes de testar uma ideia, o cientista faz uma...','Pergunta',['Bagunça','Festa'],'❓','Todo experimento começa com uma pergunta.']]),
  cc1s4Exper:bk('Experimentos de ciências','confundiu o que aconteceu no experimento',[
    ['O que é poluição?','Sujeira que estraga a água, o ar ou a terra',['Uma chuva bem forte','Um tipo de fruta'],'🏭','Poluição faz mal às pessoas, aos bichos e às plantas.'],
    ['O que o filtro de café segurou?','A terra e os pedacinhos de papel',['Toda a sujeira, até a invisível','Nada'],'☕','O filtro segura os pedaços maiores.'],
    ['Depois do filtro, a água ficou boa para beber?','Não, ainda pode ter sujeira que não vemos',['Sim, ficou perfeita','Sim, se estiver gelada'],'🚫','Coisas invisíveis que fazem mal passam pelo filtro.'],
    ['Onde fica o óleo quando cai na água?','Por cima, boiando',['No fundo, junto com a terra','Ele vira água'],'🛢️','O óleo é mais leve e não se mistura com a água.'],
    ['O que é mais fácil?','Não sujar a água',['Limpar a água depois de suja','Os dois são igualmente fáceis'],'💡','Limpar dá muito trabalho; melhor não poluir.'],
    ['Onde devemos jogar o lixo?','Na lixeira',['No rio','Na rua'],'🗑️','Lixo no chão vai parar nos rios e no mar.'],
    ['O óleo de cozinha usado não deve ir...','Para a pia',['Para uma garrafa bem fechada','Para o ponto de coleta'],'🚰','O óleo na pia polui muita água.'],
    ['A fumaça preta dos carros e das fábricas polui...','O ar',['Só a areia da praia','A lua'],'💨','Fumaça suja o ar que respiramos.'],
    ['Um peixe num rio poluído...','Pode ficar doente',['Fica mais feliz','Cresce mais rápido'],'🐟','A sujeira na água faz mal aos bichos.'],
    ['Reciclar é...','Transformar coisas usadas em coisas novas',['Jogar tudo no rio','Queimar o lixo'],'♻️','Reciclar diminui o lixo.'],
    ['Qual atitude ajuda a diminuir a poluição?','Separar o lixo para reciclar',['Jogar papel pela janela do carro','Deixar a torneira aberta'],'♻️','Separar o lixo ajuda a reciclar.'],
    ['Uma garrafa plástica jogada no mar...','Fica lá muitos e muitos anos',['Some no dia seguinte','Vira peixe'],'🧴','O plástico demora muito para se desfazer.'],
    ['Plantar árvores ajuda o ar porque elas...','Deixam o ar mais limpo e fresco',['Fazem fumaça','Comem o lixo'],'🌳','As árvores ajudam a limpar o ar.'],
    ['Na nossa água poluída, o que deixou a água escura?','A terra',['O filtro','A colher'],'🟫','A terra misturada deixou a água turva.'],
    ['Por que não bebemos a água do experimento?','Porque ela está poluída',['Porque está fria demais','Porque é azul'],'⚠️','Água suja pode fazer mal.'],
    ['Um saquinho plástico no mar pode machucar...','As tartarugas',['As nuvens','As pedras'],'🐢','A tartaruga pode confundir o saquinho com comida.'],
    ['Quem cuida do planeta?','Todos nós',['Só os cientistas','Ninguém'],'🌎','Cada um ajuda com pequenas atitudes.']]),
});
CC_APROF.push(
  {id:'cc-c1-s1-exper',cc:'1|1',titulo:'Aprofunde: o feijão que acorda',icone:'🫘',bncc:'CC + EF02CI05',
   slides:[{t:'Dentro do feijão tem uma plantinha dormindo. Com água, ar e calor, ela acorda: a semente germina!',v:'<div class="emo" style="font-size:52px">🫘 + 💧 ➡️ 🌱</div>'},
    {t:'Primeiro sai a raiz, que vai para baixo. Depois o caule e as folhas, que vão para cima, buscando a luz.',v:'<div class="emo" style="font-size:52px">⬆️🌿 &nbsp; ⬇️🫚</div>'}],
   practice:['cc1s1Exper','cc1s1Exper','cc1s1Exper','cc1s1Exper','cc1s1Exper','cc1s1Exper'],quiz:['cc1s1Exper','cc1s1Exper','cc1s1Exper','cc1s1Exper','cc1s1Exper']},
  {id:'cc-c1-s2-exper',cc:'1|2',titulo:'Aprofunde: código secreto e boneco teimoso',icone:'🔦',bncc:'CC + EF02CI',
   slides:[{t:'O telégrafo mandava recados de longe com sinais curtos e longos por um fio. Para entender, era preciso conhecer o código.',v:'<div class="emo" style="font-size:52px">📡 · — · ➡️ 🔤</div>'},
    {t:'Com um peso embaixo, o boneco deitado de barriga para cima sempre volta a ficar em pé.',v:'<div class="emo" style="font-size:52px">🥚 + ⚫ ➡️ 🙂⬆️</div>'}],
   practice:['cc1s2Exper','cc1s2Exper','cc1s2Exper','cc1s2Exper','cc1s2Exper','cc1s2Exper'],quiz:['cc1s2Exper','cc1s2Exper','cc1s2Exper','cc1s2Exper','cc1s2Exper']},
  {id:'cc-c1-s4-exper',cc:'1|4',titulo:'Aprofunde: poluição e o filtro',icone:'🌊',bncc:'CC + EF02CI',
   slides:[{t:'Poluição é a sujeira que estraga a água, o ar e a terra. Ela faz mal às pessoas, aos bichos e às plantas.',v:'<div class="emo" style="font-size:52px">🏭💨 &nbsp; 🛢️🌊</div>'},
    {t:'O filtro segura a terra, mas a água ainda não fica boa para beber. Limpar é difícil: o melhor é não sujar!',v:'<div class="emo" style="font-size:52px">🟫💧 ➡️ ☕ ➡️ 🚫🥤</div>'}],
   practice:['cc1s4Exper','cc1s4Exper','cc1s4Exper','cc1s4Exper','cc1s4Exper','cc1s4Exper'],quiz:['cc1s4Exper','cc1s4Exper','cc1s4Exper','cc1s4Exper','cc1s4Exper']},
);

/* ================= LOTE 13 · 22/11/2026 · reforço de antes e depois, bancos ampliados, cumprimentos em inglês ================= */
Object.assign(GEN,{
  antesOuDepois(){const L=LIM[nv('Antes e depois')],y=rnd(2,L-1),x=Math.random()<.5?y-1:y+1,r=x<y?'Antes':'Depois';
    return{skill:'Antes e depois',text:`O ${x} vem ANTES ou DEPOIS do ${y}?`,visual:numline([Math.min(x,y),Math.max(x,y)],x<y?0:1),desc:`${x} antes ou depois de ${y}`,optClass:'txt',
    options:shuffle(['Antes','Depois'].map(v=>({v,label:v,ok:v===r,type:v===r?null:'confundiu antes com depois'}))),
    hint:'Na fila de números, quem é menor vem antes. Quem é maior vem depois.',explain:x<y?`${x} é um a menos que ${y}, então vem ANTES.`:`${x} é um a mais que ${y}, então vem DEPOIS.`}},
  sapoPula:comoNum(()=>{const L=LIM[nv('Antes e depois')],fr=Math.random()<.5,n=fr?rnd(1,L-1):rnd(2,L),r=fr?n+1:n-1;
    return{skill:'Antes e depois',text:`O sapinho está no ${n}. Ele pula 1 casa para ${fr?'a FRENTE':'TRÁS'}. Em que número ele para?`,visual:`<div class="emo" style="font-size:44px">🐸${fr?'➡️':'⬅️'}</div>`+numline([n-1,n,n+1],1),desc:`sapo no ${n} ${fr?'frente':'trás'}`,
    options:opts(r,[{v:fr?n-1:n+1,type:'confundiu antes com depois'},{v:n,type:'repetiu o último'},{v:fr?n+2:n-2,type:'errou por 1'}]),
    hint:fr?'Para a frente é o número DEPOIS: um a mais.':'Para trás é o número ANTES: um a menos.',explain:fr?`Pular para a frente é ir para o número depois: ${n} mais 1 dá ${r}.`:`Pular para trás é ir para o número antes: ${n} menos 1 dá ${r}.`}}),
  viradaDezena:comoNum(()=>{const max=nv('Antes e depois')===1?50:90,dep=Math.random()<.5;
    if(dep){const n=rnd(0,max/10-1)*10+9,r=n+1;return{skill:'Antes e depois',text:`Qual número vem logo depois do ${n}?`,visual:numline([n-1,n,'?']),desc:`virada depois de ${n}`,
      options:opts(r,[{v:n-1,type:'confundiu antes com depois'},{v:n+11,type:'pulou uma dezena'},{v:n+2,type:'errou por 1'}]),
      hint:'Quando as unidades chegam no 9, a dezena muda.',explain:`Depois do ${n} as unidades acabam. Juntamos 10 e a dezena sobe: vem o ${r}.`}}
    const n=rnd(1,max/10)*10,r=n-1;return{skill:'Antes e depois',text:`Qual número vem logo antes do ${n}?`,visual:numline(['?',n,n+1]),desc:`virada antes de ${n}`,
      options:opts(r,[{v:n+1,type:'confundiu antes com depois'},{v:n-11,type:'pulou uma dezena'},{v:n-2,type:'errou por 1'}]),
      hint:'Antes de um número redondo vem um número que termina em 9.',explain:`Antes do ${n} vem o ${r}: a dezena anterior termina no 9.`}}),
  entreNum:comoNum(()=>{const L=LIM[nv('Antes e depois')],a=rnd(1,L-2),r=a+1;
    return{skill:'Antes e depois',text:`Qual número fica entre o ${a} e o ${a+2}?`,visual:numline([a,'?',a+2]),desc:`entre ${a} e ${a+2}`,
    options:opts(r,[{v:a-1,type:'contou um a menos'},{v:a+3,type:'contou um a mais'},{v:r+10,type:'confundiu vizinho com dezena'}]),
    hint:'É o número depois do primeiro e antes do último.',explain:`Depois do ${a} vem o ${r}, e depois do ${r} vem o ${a+2}. O do meio é ${r}.`}}),
});
MAT_LESSONS.splice(MAT_LESSONS.findIndex(l=>l.id==='vizinhos')+1,0,
  {id:'antes-depois-sapo',titulo:'Antes e depois: a trilha do sapo',icone:'🐸',bncc:'EF02MA01',
   slides:[{t:'Imagine uma trilha de números no chão. Pular para a FRENTE é ir para o número DEPOIS: um a mais.',v:'<div class="emo" style="font-size:44px">🐸➡️</div>'+numline([12,13,14,15,16],3)},
    {t:'Pular para TRÁS é ir para o número ANTES: um a menos. Antes do 14 vem o 13.',v:'<div class="emo" style="font-size:44px">⬅️🐸</div>'+numline([12,13,14,15,16],1)},
    {t:'Atenção no 9! Depois do 29 as unidades acabam e a dezena muda: vem o 30. E antes do 40 vem o 39.',v:numline([28,29,30,31],2)}],
   practice:['antesOuDepois','sapoPula','antesOuDepois','sapoPula','entreNum','viradaDezena'],quiz:['sapoPula','entreNum','viradaDezena','depois','antes']});
/* bancos ampliados (ela já viu metade ou mais) */
addBanco('corpo',[
 ['Qual sentido usamos para sentir o cheiro de uma flor?','Olfato',['Audição','Paladar'],'🌸','Sentimos o cheiro com o nariz. Esse sentido se chama olfato.'],
 ['Qual sentido usamos para ver as cores?','Visão',['Tato','Olfato'],'🌈','Vemos as cores com os olhos. Esse sentido é a visão.'],
 ['Qual sentido nos diz se a comida é doce ou salgada?','Paladar',['Audição','Visão'],'🍬','A língua sente o gosto. Esse sentido é o paladar.'],
 ['Onde fica o cotovelo?','No braço',['Na perna','No pé'],'💪','O cotovelo é a dobra do meio do braço.'],
 ['O que a pele faz pelo nosso corpo?','Cobre e protege o corpo',['Faz a gente ouvir','Bombeia o sangue'],'🖐️','A pele cobre o corpo todo e protege o que está dentro.'],
 ['Por que cada pessoa deve usar a sua própria escova de dentes?','Para não passar germes de uma pessoa para outra',['Porque a dos outros é feia','Para a escova durar menos'],'🪥','Cada um usa a sua escova para não trocar germes.'],
 ['Antes de comer uma fruta, o que devemos fazer com ela?','Lavar bem',['Jogar no chão','Guardar no bolso'],'🍎','Lavamos a fruta para tirar a sujeira e os germes.'],
 ['O que os músculos nos ajudam a fazer?','Mexer o corpo',['Ver as cores','Sentir cheiro'],'🏃','Os músculos puxam os ossos, e assim mexemos o corpo.'],
 ['Qual destes é um bom hábito para a saúde?','Brincar ao ar livre e se mexer',['Ficar o dia todo sentado na tela','Dormir muito tarde todo dia'],'⚽','Mexer o corpo e brincar ao ar livre deixa o corpo forte.'],
 ['Quando tossimos, devemos cobrir a boca com...','O braço',['A mão do amigo','Nada'],'🤧','Cobrir com o braço segura os germes e não suja as mãos.'],
 ['Onde ficam as costelas?','No peito, protegendo o coração e os pulmões',['Nos pés','Nas orelhas'],'🫁','As costelas são ossos do peito. Elas protegem o coração e os pulmões.'],
 ['Quantos dedos temos nas duas mãos juntas?','10',['5','20'],'🙌','São 5 dedos em cada mão. 5 mais 5 dá 10.']],'confundiu o conceito');
addBanco('plantas',[
 ['Qual destes alimentos é um caule?','Cana-de-açúcar',['Cenoura','Tomate'],'🎋','A cana-de-açúcar é o caule da planta. É dela que vem o açúcar.'],
 ['Qual destes alimentos é feito de flores?','Brócolis',['Batata','Laranja'],'🥦','O brócolis que comemos é um monte de florzinhas fechadas.'],
 ['O que a semente precisa para começar a brotar?','Água e calor',['Frio e escuridão total','Açúcar'],'🌱','Com água e um pouco de calor, a semente acorda e brota.'],
 ['Para que servem as cores e o cheiro das flores?','Para atrair abelhas e borboletas',['Para assustar a chuva','Para fazer sombra'],'🌺','Cores e cheiros chamam os insetos, que levam o pólen de flor em flor.'],
 ['Qual destes animais espalha sementes quando come frutas?','Os pássaros',['O tubarão','A baleia'],'🐦','Os pássaros comem frutas e soltam as sementes em outros lugares. Assim nascem plantas novas.'],
 ['Uma planta no vaso cresce virando para...','O lado da luz',['O lado escuro','O chão'],'🪴','A planta cresce na direção da luz, porque precisa dela para fazer o seu alimento.'],
 ['O que acontece se regarmos uma planta com água demais, todo dia?','A raiz pode apodrecer',['Ela vira árvore na hora','Ela dá chocolate'],'💧','Água demais encharca a terra e a raiz pode estragar. Cada planta precisa da água certa.'],
 ['Qual destas é uma árvore que dá frutos?','Mangueira',['Grama','Samambaia'],'🥭','A mangueira é uma árvore e dá manga.'],
 ['As plantas são seres vivos porque...','Nascem, crescem, se reproduzem e morrem',['Ficam paradas','São verdes'],'🌳','Todo ser vivo nasce, cresce, se reproduz e morre. As plantas também.'],
 ['O que segura a árvore firme no chão quando venta?','As raízes',['As flores','Os frutos'],'🌬️','As raízes se espalham embaixo da terra e seguram a árvore firme.'],
 ['O que é adubo?','Alimento para a terra, que ajuda a planta',['Um tipo de inseto','Uma flor azul'],'🧺','O adubo deixa a terra mais rica, e a planta cresce mais forte.']],'confundiu as partes da planta');
addBanco('sol',[
 ['Onde o Sol aparece de manhã cedinho?','Baixinho, perto do horizonte',['Bem no alto do céu','Embaixo da terra'],'🌅','De manhã o Sol aparece baixinho, perto do horizonte, e vai subindo.'],
 ['A sombra fica do mesmo lado da luz ou do outro lado?','Do outro lado',['Do mesmo lado da luz','Em cima do objeto'],'🔦','A luz bate no objeto e a sombra aparece atrás dele, do lado oposto.'],
 ['Uma janela de vidro deixa a luz passar. Ela faz uma sombra bem escura?','Não, a luz atravessa o vidro',['Sim, bem preta','Sim, mais escura que a de uma parede'],'🪟','O vidro transparente deixa a luz passar. Por isso quase não faz sombra.'],
 ['Qual destes faz sombra no chão?','Uma árvore no sol',['O ar','A luz da lanterna'],'🌳','A árvore bloqueia a luz do Sol e faz sombra no chão.'],
 ['O que acontece com a sombra quando uma nuvem tapa o Sol?','Ela fica fraquinha ou some',['Ela fica mais escura','Ela vira água'],'☁️','Sem a luz forte do Sol, a sombra quase desaparece.'],
 ['O Sol esquenta a Terra e nos dá...','Luz e calor',['Chuva e neve','Frio e escuro'],'☀️','O Sol é uma estrela que dá luz e calor para a Terra.'],
 ['Quando é noite no Brasil, o Sol...','Está iluminando o outro lado da Terra',['Apagou','Caiu no mar'],'🌍','A Terra gira. Quando o nosso lado fica longe do Sol, é noite aqui e dia do outro lado.'],
 ['Quanto tempo a Terra leva para dar uma volta nela mesma?','Um dia',['Uma semana','Um minuto'],'🔄','A Terra dá uma volta inteira em um dia. Por isso temos dia e noite.'],
 ['Por que as plantas precisam do Sol?','Para fazer o seu alimento',['Para dormir','Para ficar com frio'],'🌻','Com a luz do Sol, as plantas fazem o próprio alimento nas folhas.'],
 ['Para fazer a sombra de um boneco com a lanterna, o boneco fica...','Entre a lanterna e a parede',['Atrás da parede','Dentro da lanterna'],'🧸','O boneco precisa ficar no caminho da luz, entre a lanterna e a parede.'],
 ['Qual destes também dá luz, como o Sol?','Uma lâmpada acesa',['Uma pedra','Um livro'],'💡','A lâmpada acesa produz luz. A pedra e o livro não.']],'confundiu dia, noite e sombra');
addBanco('tempo',[
 ['A festa do seu próximo aniversário está no...','Futuro',['Passado','Presente'],'🎂','Ainda não aconteceu, então está no futuro.'],
 ['O café da manhã que você tomou hoje cedo já está no...','Passado',['Futuro','Presente'],'🥣','Já aconteceu, então é passado.'],
 ['Agora você está respondendo esta pergunta. Isso é o...','Presente',['Passado','Futuro'],'📱','O que acontece agora é o presente.'],
 ['Quantos dias tem uma semana?','7',['5','10'],'📅','A semana tem 7 dias, de domingo a sábado.'],
 ['Depois da noite vem a...','Manhã',['Tarde','Noite de novo'],'🌄','Depois da noite o Sol nasce e começa a manhã.'],
 ['O que mostra que uma pessoa cresceu?','Fotos de quando ela era menor',['Um copo de água','Uma bola nova'],'📷','Comparando fotos antigas e novas, vemos como a pessoa cresceu.'],
 ['Qual é a ordem certa da vida de uma pessoa?','Bebê, criança, adulto, idoso',['Adulto, bebê, idoso, criança','Idoso, criança, bebê, adulto'],'👶','Primeiro somos bebês, depois crianças, adultos e, por fim, idosos.'],
 ['Quantos anos tem uma década?','10',['2','100'],'🔟','Uma década são 10 anos.'],
 ['Qual destes conta a história da família?','O álbum de fotos dos avós',['A lista do mercado','O controle da TV'],'📔','O álbum guarda fotos e lembranças de muitos anos da família.'],
 ['O ano em que você nasceu é passado ou futuro?','Passado',['Futuro','Presente'],'🍼','Você já nasceu, então esse ano já passou.'],
 ['Antes do 2º ano, a criança estuda no...','1º ano',['3º ano','5º ano'],'🏫','O 1º ano vem antes do 2º ano.']],'confundiu passado, presente e futuro');
addBanco('antigamente',[
 ['Antes do avião, como as pessoas cruzavam o oceano?','De navio',['De carro','De bicicleta'],'⛵','Antigamente as viagens longas pelo mar eram de navio e demoravam muitos dias.'],
 ['Antigamente, para escrever, muitas pessoas usavam...','Pena com tinta',['Tablet','Teclado de computador'],'🪶','Molhavam a pena na tinta para escrever no papel.'],
 ['Antes do fogão a gás, muitas casas cozinhavam no...','Fogão a lenha',['Micro-ondas','Forno elétrico'],'🔥','O fogão a lenha queimava madeira para cozinhar.'],
 ['Qual destas é uma brincadeira antiga de pular?','Pular corda',['Jogo de celular','Videogame de dança'],'🪢','Pular corda é brincadeira antiga, brincada até hoje.'],
 ['Como as crianças faziam pipa antigamente?','Com papel, varetas e linha',['Comprando pela internet','Imprimindo numa máquina'],'🪁','A pipa era feita em casa com papel, varetas e linha.'],
 ['O que é mais novo?','O celular',['O rádio','A carta'],'📱','O celular foi inventado bem depois do rádio e da carta.'],
 ['Antigamente, como as pessoas tiravam fotos?','Com máquina de filme, que precisava revelar',['Com o celular','Com o tablet'],'📷','A foto ficava num filme e precisava ser revelada para virar papel.'],
 ['Esconde-esconde e pega-pega são brincadeiras...','Antigas, que ainda brincamos hoje',['Que só existem no tablet','Que ninguém conhece'],'🙈','Essas brincadeiras passam dos avós para os pais e para os filhos.'],
 ['Antes do ônibus e do carro, quem puxava as carroças?','Cavalos e bois',['Motores elétricos','Aviões'],'🐴','Animais fortes puxavam as carroças.'],
 ['Antes da internet, onde as pessoas procuravam informações?','Em livros e enciclopédias',['No celular','No tablet'],'📚','Elas consultavam livros grandes chamados enciclopédias.'],
 ['Antigamente, o que muitas crianças levavam para escrever na escola?','Uma lousinha e giz',['Um tablet','Um notebook'],'📝','Antigamente muitas crianças escreviam numa lousinha com giz.']],'confundiu antigamente com hoje');
addBanco('transportes',[
 ['Qual transporte voa e tem uma hélice grande em cima?','Helicóptero',['Navio','Trem'],'🚁','O helicóptero voa com a hélice que gira em cima dele.'],
 ['Qual transporte leva as crianças até a escola?','Ônibus escolar',['Avião','Navio'],'🚌','O ônibus escolar leva as crianças para a escola.'],
 ['Qual destes é um meio de transporte aquático?','Canoa',['Moto','Patinete'],'🛶','A canoa anda na água. É transporte aquático.'],
 ['Qual destes é um meio de transporte aéreo?','Balão de ar quente',['Metrô','Carroça'],'🎈','O balão voa pelo ar. É transporte aéreo.'],
 ['Para falar com a vovó que mora longe e ver o rosto dela, usamos...','Chamada de vídeo',['Carta','Bilhete'],'📹','Na chamada de vídeo dá para ver e ouvir a pessoa na hora.'],
 ['O que o sinal amarelo quer dizer para os carros?','Atenção, vai fechar',['Acelerar bem rápido','Pode estacionar'],'🚦','O amarelo avisa que logo vai ficar vermelho.'],
 ['O jornal é um meio de...','Comunicação',['Transporte','Alimentação'],'📰','O jornal leva notícias para as pessoas. É um meio de comunicação.'],
 ['Qual transporte não precisa de combustível?','Bicicleta',['Caminhão','Avião'],'🚲','A bicicleta anda com a força das pernas.'],
 ['O que devemos fazer dentro do ônibus andando?','Ficar sentado ou segurar firme',['Correr pelo corredor','Pendurar na janela'],'🚍','Sentar ou segurar firme evita quedas.'],
 ['Qual destes leva pessoas e carros de um lado do rio para o outro?','Balsa',['Bicicleta','Patinete'],'⛴️','A balsa atravessa o rio levando pessoas e carros.'],
 ['Para chamar os bombeiros pelo telefone, ligamos para o...','193',['100','555'],'🚒','No Brasil, o número dos bombeiros é 193.']],'confundiu os meios de transporte');
addBanco('lugares',[
 ['Onde as pessoas guardam dinheiro com segurança?','No banco',['Na padaria','Na praça'],'🏦','O banco guarda o dinheiro das pessoas com segurança.'],
 ['Onde levamos um cachorro doente?','No veterinário',['Na escola','No correio'],'🐶','O veterinário é o médico dos animais.'],
 ['Onde o carro enche o tanque de combustível?','No posto de gasolina',['Na biblioteca','Na farmácia'],'⛽','O carro abastece no posto de gasolina.'],
 ['Qual lugar da cidade tem muitas árvores, trilhas e espaço para brincar?','O parque',['O estacionamento','O banco'],'🌳','O parque tem árvores e espaço para brincar e passear.'],
 ['O Paraná fica em qual região do Brasil?','Sul',['Norte','Nordeste'],'🧭','O Paraná fica na Região Sul, junto com Santa Catarina e Rio Grande do Sul.'],
 ['Qual oceano banha o litoral do Brasil?','Oceano Atlântico',['Oceano Pacífico','Oceano Índico'],'🌊','O Brasil fica de frente para o Oceano Atlântico.'],
 ['O que a cidade tem mais do que o campo?','Prédios, ruas e carros',['Plantações e vacas','Florestas fechadas'],'🏙️','Na cidade há mais construções, ruas e carros. No campo, mais plantações.'],
 ['Onde assistimos a um filme numa tela bem grande?','No cinema',['No hospital','No posto de saúde'],'🎬','O cinema tem uma tela grande para ver filmes.'],
 ['Quem cuida da segurança nas ruas?','A polícia',['O padeiro','O carteiro'],'👮','Os policiais ajudam a manter as pessoas seguras.'],
 ['Qual destes é um elemento da natureza?','Uma cachoeira',['Um semáforo','Uma ponte'],'💧','A cachoeira é feita pela natureza. O semáforo e a ponte foram construídos pelas pessoas.'],
 ['Onde as pessoas se reúnem para orar e louvar a Deus?','Na igreja',['No supermercado','No posto de gasolina'],'⛪','A igreja é o lugar onde as pessoas se reúnem para orar e louvar a Deus.']],'confundiu os lugares');
addBanco('cc1s1Biblia',[
 ['O que Deus criou no primeiro dia, segundo a Bíblia?','A luz',['Os peixes','As pessoas'],'💡','No primeiro dia Deus disse: haja luz. E a luz apareceu.'],
 ['No sexto dia da criação, Deus fez os animais da terra e...','O homem e a mulher',['O Sol e a Lua','Os peixes'],'👫','No sexto dia Deus fez os animais da terra e as pessoas.'],
 ['O que Deus fez no sétimo dia?','Descansou',['Criou o mar','Fez a arca'],'😌','No sétimo dia Deus descansou de tudo o que tinha feito.'],
 ['Quem foram os dois primeiros filhos de Adão e Eva?','Caim e Abel',['Davi e Golias','Moisés e Arão'],'👦','Adão e Eva tiveram os filhos Caim e Abel.'],
 ['Quanto tempo choveu no dilúvio?','40 dias e 40 noites',['3 dias','100 anos'],'🌧️','A Bíblia conta que choveu 40 dias e 40 noites.'],
 ['Quem entrou na arca com Noé?','A família dele e os animais',['Só os peixes','Ninguém'],'🚢','Noé entrou na arca com a esposa, os filhos, as noras e os animais.'],
 ['O que o arco-íris lembra, segundo a Bíblia?','A promessa de Deus de não mandar outro dilúvio',['Que vai chover chocolate','Que o Sol está bravo'],'🌈','Deus prometeu que não mandaria outro dilúvio, e o arco-íris é o sinal dessa promessa.'],
 ['De que Deus formou Adão, segundo a Bíblia?','Do pó da terra',['De ouro','De nuvem'],'🌍','A Bíblia conta que Deus formou o homem do pó da terra e soprou nele a vida.'],
 ['Na criação, o que Deus achou de tudo o que fez?','Que era muito bom',['Que estava feio','Que precisava jogar fora'],'✨','A Bíblia diz que Deus viu tudo o que tinha feito, e era muito bom.'],
 ['Por que as pessoas quiseram construir a Torre de Babel?','Para ficarem famosas e chegarem até o céu',['Para guardar comida','Para os animais morarem'],'🗼','Elas queriam fama e uma torre até o céu, mas Deus confundiu as línguas.']],'confundiu as histórias da Bíblia');
addBanco('cc1s1Exper',[
 ['Se o copinho ficar num armário escuro, a plantinha fica...','Amarelada e fraca',['Mais verde','Cheia de flores na hora'],'🌑','Sem luz a planta não consegue fazer o seu alimento e fica amarelada.'],
 ['O que o cientista faz enquanto espera o experimento?','Observa e anota',['Esquece dele','Mexe em tudo toda hora'],'📝','Observar e anotar ajuda a descobrir o que mudou.'],
 ['A casca do feijão serve para...','Proteger a plantinha lá dentro',['Dar cheiro','Fazer barulho'],'🫘','A casca é como uma capa que protege a plantinha.'],
 ['Antes de brotar, o feijão no algodão molhado fica...','Maior e inchado',['Menor e seco','Azul'],'💧','O feijão bebe água e incha antes de brotar.'],
 ['Quando aparecem as folhas, de que cor elas são?','Verdes',['Pretas','Transparentes'],'🍃','As folhas são verdes, prontas para pegar a luz do Sol.'],
 ['Antes do experimento, o nosso palpite sobre o que vai acontecer se chama...','Hipótese',['Bagunça','Lanche'],'🤔','A hipótese é o nosso palpite. Depois o experimento mostra se acertamos.'],
 ['Depois que cresce bastante, a plantinha de feijão precisa ir para...','Um vaso com terra',['A geladeira','Uma gaveta'],'🪴','No vaso com terra, as raízes acham água e alimento para crescer.'],
 ['Os feijões novos que a planta faz nascem dentro da...','Vagem',['Raiz','Folha'],'🫛','A planta de feijão dá flores, e delas nascem as vagens com feijões dentro.'],
 ['Algodão cheio de água, como uma piscina, pode...','Estragar o feijão',['Fazer o feijão voar','Fazer o feijão virar flor na hora'],'🌊','Água demais tira o ar, e o feijão pode apodrecer. O algodão só precisa ficar úmido.'],
 ['Por que deixamos o copinho perto da janela?','Para a plantinha receber luz',['Para o feijão ver a rua','Para esfriar o algodão'],'🪟','Depois que as folhas nascem, a planta precisa de luz.']],'confundiu o que aconteceu no experimento');
/* cumprimentos em inglês: ela já viu quase todas as perguntas */
ING_VOC.ola.push(['Hi','oi','🙂'],['Good evening','boa noite (chegando)','🌆'],['How are you?','como vai você?','🤗'],['I am fine','eu estou bem','😊'],
  ['Nice to meet you','prazer em conhecer','🤝'],['See you later','até mais tarde','⏰'],['Excuse me','com licença','🙇'],['My name is','meu nome é','📛']);
MISSOES.push(
  {icone:'🐸',materia:'Matemática',texto:'Faça uma trilha de números de 1 a 30 com papeizinhos no chão. Pule para a frente e para trás e diga em voz alta: depois do 19 vem…, antes do 30 vem…'},
  {icone:'🔦',materia:'Ciências',texto:'À noite, com uma lanterna, faça a sombra de um brinquedo na parede ficar grande e depois pequena. Conte para a família como conseguiu.'});

/* ================= LOTE 14 · 29/11/2026 · materiais e segurança, os 3 potes, o robô que repete, família e comunidade, reforço da tabuada do 3 e do 4, bancos ampliados ================= */
/* ---- Ciências: materiais e segurança em casa ---- */
const OBJ_MATERIAL=[ // [objeto, emoji, material]
  ['a lâmpada','💡','Vidro'],['a janela','🪟','Vidro'],['o pote de geleia','🫙','Vidro'],['o espelho','🪞','Vidro'],
  ['o palito de sorvete','🍦','Madeira'],['o lápis','✏️','Madeira'],['a porta','🚪','Madeira'],
  ['a panela','🍳','Metal'],['a chave','🔑','Metal'],['a moeda','🪙','Metal'],['o garfo','🍴','Metal'],
  ['a escova de dentes','🪥','Plástico'],['o canudinho','🥤','Plástico'],['a sacolinha do mercado','🛍️','Plástico'],['o balde de praia','🪣','Plástico'],
  ['o caderno','📓','Papel'],['o livro','📖','Papel'],['a caixa de sapato','📦','Papel'],['o jornal','📰','Papel'],
  ['a camiseta','👕','Tecido'],['a meia','🧦','Tecido'],['o boné','🧢','Tecido'],
  ['o pneu','🛞','Borracha'],['o balão de festa','🎈','Borracha']];
const MATERIAIS=[...new Set(OBJ_MATERIAL.map(o=>o[2]))];
Object.assign(GEN,{
  matObj(){const it=pick(OBJ_MATERIAL),[obj,e,mat]=it,fe=o=>o.startsWith('a ')?'feita':'feito';
    if(Math.random()<.5){const outros=shuffle(MATERIAIS.filter(m=>m!==mat)).slice(0,2);
      return{skill:'Materiais',text:`De que material é ${fe(obj)} ${obj}?`,visual:`<div class="emo" style="font-size:72px">${e}</div>`,desc:`material de ${obj}`,optClass:'txt',
        options:shuffle([mat,...outros].map(v=>({v,label:v,ok:v===mat,type:v===mat?null:'confundiu os materiais'}))),
        hint:'Pense: ele é duro ou mole? Transparente? Brilha? Vem da árvore?',explain:`${cap1(obj)} é ${fe(obj)} de ${mat.toLowerCase()}.`}}
    const outros=shuffle(OBJ_MATERIAL.filter(o=>o[2]!==mat)).filter((o,i,a)=>a.findIndex(x=>x[2]===o[2])===i).slice(0,2);
    return{skill:'Materiais',text:`Qual destes é feito de ${mat.toUpperCase()}?`,visual:'',desc:`feito de ${mat}: ${obj}`,optClass:'sent',
      options:shuffle([it,...outros].map(o=>({v:o[0],label:`${o[1]} ${cap1(o[0])}`,ok:o===it,type:o===it?null:'confundiu os materiais'}))),
      hint:'Imagine cada objeto na sua mão. Do que ele é feito?',explain:`${cap1(obj)} é ${fe(obj)} de ${mat.toLowerCase()}. ${outros.map(o=>`${cap1(o[0])} é de ${o[2].toLowerCase()}`).join('; ')}.`}},
  matProp:bk('Materiais','confundiu os materiais',[
    ['Qual material deixa a luz passar, e a gente vê através dele?','Vidro',['Madeira','Papelão'],'🪟','O vidro é transparente: a luz passa e dá para ver o outro lado.'],
    ['Qual destes estica quando puxamos e depois volta?','O elástico de borracha',['O lápis de madeira','A colher de metal'],'🎈','A borracha é elástica: estica e depois volta ao normal.'],
    ['Por que a panela é feita de metal?','Porque aguenta o fogo e esquenta a comida',['Porque é transparente','Porque é macia'],'🍳','O metal aguenta o calor do fogo e passa o calor para a comida.'],
    ['Por que o cabo da panela costuma ser de plástico duro ou de madeira?','Para não queimar a mão',['Para a panela flutuar','Para a comida ficar doce'],'🫕','Madeira e plástico esquentam bem menos que o metal. Assim a mão não queima.'],
    ['O que pode acontecer se um copo de vidro cair no chão?','Ele pode quebrar',['Ele quica como uma bola','Ele estica'],'💥','O vidro é frágil: quebra fácil, e os cacos cortam.'],
    ['Qual material vem do tronco das árvores?','Madeira',['Vidro','Metal'],'🌳','A madeira vem do tronco das árvores.'],
    ['Do que é feito o papel?','Da madeira das árvores',['Da areia da praia','Do leite'],'📄','O papel é feito com a madeira das árvores, bem moída e amassada.'],
    ['Qual roupa é mais quentinha para o frio?','Um casaco de lã',['Uma camiseta fina','Uma regata'],'🧥','A lã segura o calor do corpo.'],
    ['Qual material não deixa a água passar e é bom para capa de chuva?','Plástico',['Papel','Algodão'],'☔','O plástico é impermeável: a água não atravessa.'],
    ['O que acontece com o papel quando ele molha?','Fica mole e rasga fácil',['Fica duro como pedra','Vira vidro'],'💧','O papel chupa a água, amolece e rasga.'],
    ['Por que separamos o lixo em papel, plástico, vidro e metal?','Para que possam ser reciclados',['Para o lixo ficar mais pesado','Para esconder o lixo'],'♻️','Separando, esses materiais podem virar coisas novas. Isso é reciclar.'],
    ['Qual destes é puxado por um ímã?','Um clipe de metal',['Uma folha de papel','Uma rolha de madeira'],'🧲','O ímã puxa alguns metais, como o ferro do clipe.']]),
  segCasa:bk('Segurança em casa','não percebeu o perigo',[
    ['Na tomada, nós...','Nunca colocamos o dedo nem objetos',['Colocamos o dedo para testar','Enfiamos um garfo'],'🔌','A tomada tem eletricidade, que dá choque e machuca muito.'],
    ['O fogão está ligado. O que você faz?','Fica longe e chama um adulto',['Mexe na panela sozinha','Encosta a mão para ver se está quente'],'🔥','Fogão ligado queima. Cozinhar, só junto com um adulto.'],
    ['Você achou um remédio em cima da mesa. O que fazer?','Não tomar e avisar um adulto',['Tomar, porque parece bala','Dar para o irmão'],'💊','Remédio só com um adulto dando a quantidade certa. Remédio errado faz mal.'],
    ['Produtos de limpeza, como a água sanitária, são...','Perigosos: não podemos beber nem cheirar',['Sucos coloridos','Brinquedos de banho'],'🧴','Eles limpam a casa, mas fazem muito mal se a gente beber ou cheirar.'],
    ['Faca e tesoura de ponta devem ser usadas...','Só com um adulto',['Para brincar de espada','Correndo pela casa'],'🔪','Objetos que cortam machucam. Use só com ajuda de um adulto.'],
    ['Por que não devemos subir na janela?','Porque podemos cair',['Porque a janela fica triste','Porque o vidro é mole'],'🪟','Janelas e sacadas altas são perigosas. Nunca suba nelas.'],
    ['Fósforo e isqueiro são...','Coisas de adulto, que podem causar incêndio',['Brinquedos de luz','Lápis de cor'],'🔥','O fogo se espalha muito rápido. Criança não mexe em fósforo.'],
    ['Caiu água no chão do banheiro. O que pode acontecer?','Alguém pode escorregar',['O chão fica mais seguro','O chão fica mais quente'],'🚿','Chão molhado escorrega. Avise um adulto para secar.'],
    ['Um copo quebrou no chão. O que você faz?','Não pega os cacos e chama um adulto',['Junta os cacos com a mão','Anda descalça por cima'],'🥛','Cacos de vidro cortam. Um adulto limpa com a vassoura.'],
    ['Qual desenho no rótulo avisa que um produto é perigoso?','Uma caveira ☠️',['Uma estrela ⭐','Um coração ❤️'],'⚠️','A caveira no rótulo quer dizer: perigo, não mexa!'],
    ['Para brincar perto da piscina, a criança precisa...','De um adulto olhando',['Pular sozinha no fundo','Correr na borda'],'🏊','Perto da água, sempre com um adulto olhando.'],
    ['O ferro de passar roupa ligado...','Queima: não podemos encostar',['É gelado','É um brinquedo'],'👕','O ferro fica muito quente. Encostar queima a pele.']]),
});
CIE_LESSONS.push(
  {id:'materiais',titulo:'Materiais e segurança em casa',icone:'🪑',bncc:'EF02CI01/03',
   slides:[{t:'Tudo é feito de algum material. O copo pode ser de vidro, a cadeira de madeira e a panela de metal.',v:'<div class="emo" style="font-size:56px">🥛 🪑 🍳</div><div class="cap">vidro · madeira · metal</div>'},
    {t:'Cada material tem um jeito. O vidro é transparente, mas quebra. A borracha estica. O metal é duro e esquenta rápido no fogo.',v:'<div class="emo" style="font-size:56px">🪟 🎈 🔑</div>'},
    {t:'Em casa, algumas coisas são perigosas: tomada, fogão, faca, remédio e produtos de limpeza. Com elas, só junto com um adulto.',v:'<div class="emo" style="font-size:48px">🔌 🔥 🔪 💊 🧴</div>'}],
   practice:['matObj','matProp','segCasa','matObj','segCasa','matProp'],quiz:['matObj','segCasa','matProp','segCasa','matObj']});

/* ---- Dinheiro: os 3 potes ---- */
Object.assign(GEN,{
  poteQual:bk('Os 3 potes','confundiu os potes',[
    ['Você quer comprar uma figurinha hoje. Usa o dinheiro de qual pote?','Gastar',['Guardar','Investir'],'🛍️','O pote Gastar é para as coisinhas de agora.'],
    ['Você está juntando dinheiro para uma bicicleta. Que pote é esse?','Guardar',['Gastar','Investir'],'🚲','Guardar é juntar para uma meta que demora um pouco.'],
    ['Qual pote é para o dinheiro crescer com o tempo?','Investir',['Gastar','Guardar'],'📈','No pote Investir o dinheiro fica quietinho e rende um pouco todo mês.'],
    ['Podemos usar o dinheiro do pote Investir para comprar doce?','Não, ele fica lá para crescer',['Sim, todo dia','Só se for sorvete'],'🌱','O Investir não é para gastar: ele vai crescendo devagar.'],
    ['Para que serve ter uma meta no pote Guardar?','Para saber o que queremos e quanto falta',['Para gastar tudo hoje','Para esquecer do dinheiro'],'🎯','A meta mostra o objetivo e ajuda a contar quanto ainda falta.'],
    ['Rendimento é...','O dinheirinho a mais que o pote Investir ganha',['Uma conta para pagar','Uma moeda rasgada'],'🪙','Todo mês, o pote Investir ganha um pouquinho a mais. Isso é o rendimento.'],
    ['Se você gastar tudo assim que ganha, o que acontece?','Não sobra nada para a meta',['O dinheiro dobra sozinho','Você ganha mais'],'💸','Gastando tudo, o pote Guardar fica vazio e a meta não chega.'],
    ['Você ganhou R$ 2 da vovó. Qual é uma boa ideia?','Dividir um pouco em cada pote',['Gastar tudo na hora','Jogar fora'],'👵','Dividindo, tem dinheiro para agora, para a meta e para crescer.'],
    ['Comprar um lanche na cantina hoje sai de qual pote?','Gastar',['Investir','Guardar'],'🥪','É uma compra de agora: pote Gastar.'],
    ['Juntar para dar um presente de Natal daqui a algumas semanas é...','Guardar',['Investir','Gastar'],'🎁','Juntar para uma meta é o pote Guardar.'],
    ['Quando o pote Guardar chega na meta, o que fazemos?','Compramos o que planejamos',['Jogamos o pote fora','Esquecemos a meta'],'🎉','Chegou na meta: é hora de comprar o que planejamos!'],
    ['Por que é bom ter três potes, e não só um?','Para ter dinheiro para agora, para depois e para crescer',['Para o dinheiro ficar mais bonito','Para gastar três vezes mais'],'🫙','Cada pote tem um trabalho: agora, depois e crescer.']]),
  potesConta:comoNum(()=>{const l=nv('Dividir nos potes'),L=l===1?10:l===2?20:30,f=rnd(1,3);
    if(f===1){const T=rnd(4,L),g=rnd(1,T-2),s=rnd(1,T-g-1),r=T-g-s;
      return{skill:'Dividir nos potes',text:`Você ganhou R$ ${T}. Pôs R$ ${g} no Gastar e R$ ${s} no Guardar. Quanto vai para o Investir?`,visual:'<div class="potes"><span>🛍️<b>R$ '+g+'</b></span><span>🐷<b>R$ '+s+'</b></span><span>📈<b>?</b></span></div>',desc:`potes ${T}-${g}-${s}`,
        options:opts(r,[{v:T-g,type:'esqueceu um dos potes'},{v:T,type:'respondeu o total'},{v:g+s,type:'errou a conta'},{v:r+1,type:'errou a conta'}]),
        hint:'Do total, tire o que foi para o Gastar e depois o que foi para o Guardar.',explain:`${T} menos ${g} dá ${T-g}. ${T-g} menos ${s} dá ${r}. Vão R$ ${r} para o Investir.`}}
    if(f===2){const a=rnd(2,L),rd=rnd(1,3),r=a+rd;
      return{skill:'Dividir nos potes',text:`O pote Investir tinha R$ ${a}. Neste mês ele rendeu R$ ${rd}. Quanto tem agora?`,visual:`<div class="emo" style="font-size:48px">📈 + 🪙</div>`,desc:`rendeu ${a}+${rd}`,
        options:opts(r,[{v:a,type:'esqueceu o rendimento'},{v:a-rd,type:'subtraiu em vez de somar'},{v:r+1,type:'errou a conta'}]),
        hint:'Rendeu quer dizer que ganhou mais: é conta de mais.',explain:`${a} mais ${rd} dá ${r}. O pote cresceu!`}}
    const M=rnd(5,L),g=rnd(1,M-1),r=M-g;
    return{skill:'Dividir nos potes',text:`A meta do pote Guardar é R$ ${M}. Já tem R$ ${g}. Quanto falta?`,visual:`<div class="emo" style="font-size:48px">🐷 🎯</div>`,desc:`meta ${M} tem ${g}`,
      options:opts(r,[{v:M+g,type:'somou em vez de subtrair'},{v:g,type:'respondeu o que já tem'},{v:r+1,type:'errou a conta'}]),
      hint:'Quanto falta é a meta menos o que já tem.',explain:`${M} menos ${g} dá ${r}. Faltam R$ ${r}.`}}),
});
FIN_LESSONS.push(
  {id:'potes',titulo:'Os 3 potes: gastar, guardar e investir',icone:'🫙',bncc:'Ed. financeira',
   slides:[{t:'Quando ganhamos dinheiro, podemos dividir em três potes: Gastar, Guardar e Investir.',v:'<div class="potes"><span>🛍️<b>Gastar</b></span><span>🐷<b>Guardar</b></span><span>📈<b>Investir</b></span></div>'},
    {t:'Gastar é para agora, como um picolé. Guardar é para uma meta, como um brinquedo maior. Investir é para o dinheiro crescer com o tempo.',v:'<div class="emo" style="font-size:52px">🍦 · 🧸 · 🌱</div>'},
    {t:'Exemplo: ganhei 10 reais. Pus 4 no Gastar, 4 no Guardar e 2 no Investir. 4 mais 4 mais 2 dá 10.',v:'<div class="potes"><span>🛍️<b>R$ 4</b></span><span>🐷<b>R$ 4</b></span><span>📈<b>R$ 2</b></span></div>'}],
   practice:['poteQual','potesConta','poteQual','potesConta','poteQual','potesConta'],quiz:['potesConta','poteQual','potesConta','poteQual','potesConta']});

/* ---- Lógica: o robô que repete ---- */
const progTxt=p=>p.map(([s,k])=>k>1?`🔁${k} ${s}`:s).join('  ');
function andaProg(x,y,p){for(const [s,k] of p){const [dx,dy]=SETAS[s];x+=dx*k;y+=dy*k;if(x<0||x>3||y<0||y>3)return null}return [x,y]}
Object.assign(GEN,{
  repRobo(){let x,y,p,fim;
    for(;;){x=rnd(0,3);y=rnd(0,3);const a=pick(Object.keys(SETAS)),b=pick(Object.keys(SETAS).filter(s=>SETAS[s][0]!==-SETAS[a][0]||SETAS[s][1]!==-SETAS[a][1]));
      p=Math.random()<.5?[[a,rnd(2,3)]]:[[a,rnd(2,3)],[b,rnd(1,2)]];if(p.length===2&&p[1][0]===a)continue;fim=andaProg(x,y,p);if(fim&&(fim[0]!==x||fim[1]!==y))break}
    const um=andaProg(x,y,p.map(([s])=>[s,1])),livres=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if(!(i===fim[0]&&j===fim[1])&&!(i===x&&j===y))livres.push([i,j]);
    const o1=um&&!(um[0]===fim[0]&&um[1]===fim[1])&&!(um[0]===x&&um[1]===y)?um:pick(livres),o2=pick(livres.filter(c=>c[0]!==o1[0]||c[1]!==o1[1]));
    const obj={[`${fim[0]},${fim[1]}`]:'🍎',[`${o1[0]},${o1[1]}`]:'⭐',[`${o2[0]},${o2[1]}`]:'🏠'};
    let g='<div class="grade">';for(let j=0;j<4;j++)for(let i=0;i<4;i++)g+=`<span>${i===x&&j===y?'🤖':(obj[`${i},${j}`]||'')}</span>`;g+='</div>';
    return{skill:'Repetição',text:'O robô segue o programa. Onde ele chega?',visual:g+`<div class="emo" style="font-size:34px">${progTxt(p)}</div>`,desc:`rep ${progTxt(p)} de ${x},${y}`,optClass:'txt',
      options:shuffle(['🍎','⭐','🏠'].map(v=>({v,label:v,ok:v==='🍎',type:v==='🍎'?null:v==='⭐'&&o1===um?'esqueceu de repetir a seta':'errou a direção de uma seta'}))),
      hint:'🔁3 quer dizer: faça 3 vezes. Ande com o dedo um quadradinho de cada vez.',explain:`O programa ${progTxt(p)} manda andar ${p.map(([s,k])=>`${k} vez${k>1?'es':''} ${s}`).join(' e depois ')}. O robô chega na 🍎.`}},
  repIgual(){const ks=Object.keys(SETAS),a=pick(ks),k=rnd(2,5),dois=Math.random()<.4,b=pick(ks.filter(s=>s!==a)),k2=rnd(2,4);
    const certo=dois?[[a,k],[b,k2]]:[[a,k]],seq=certo.map(([s,n])=>rep(s,n)).join('');
    const errA=dois?[[a,k],[b,k2+1]]:[[a,k+(k>2&&Math.random()<.5?-1:1)]],errB=dois?[[b,k],[a,k2]]:[[b,k]];
    const ops=[[certo,null],[errA,'contou uma seta a mais ou a menos'],[errB,'trocou a direção da seta']];
    return{skill:'Repetição',text:'Qual programa faz o robô andar igualzinho a este?',visual:`<div class="emo" style="font-size:34px;letter-spacing:4px">${seq}</div>`,desc:`igual ${seq}`,optClass:'txt',
      options:shuffle(ops.map(([pp,t])=>({v:progTxt(pp),label:progTxt(pp),ok:t===null,type:t}))),
      hint:'Conte quantas setas iguais aparecem juntas. Esse é o número do 🔁.',explain:`${certo.map(([s,n])=>`${n} setas ${s}`).join(' e depois ')}: o programa é ${progTxt(certo)}.`}},
  repPassos:comoNum(()=>{const ks=Object.keys(SETAS),n=rnd(1,3),p=[];for(let i=0;i<n;i++){let s;do{s=pick(ks)}while(p.length&&(p[p.length-1][0]===s||SETAS[s][0]+SETAS[p[p.length-1][0]][0]===0&&SETAS[s][1]+SETAS[p[p.length-1][0]][1]===0));p.push([s,rnd(1,5)])}
    if(p.every(([,k])=>k===1))p[0][1]=rnd(2,5);const r=p.reduce((t,[,k])=>t+k,0);
    return{skill:'Repetição',text:'Quantos passos o robô anda ao todo com este programa?',visual:`<div class="emo" style="font-size:34px">${progTxt(p)}</div>`,desc:`passos ${progTxt(p)}`,
      options:opts(r,[{v:p.length,type:'esqueceu de repetir a seta'},{v:r+1,type:'errou a conta'},{v:r-1,type:'errou a conta'}]),
      hint:'Cada 🔁 diz quantos passos. Seta sozinha é 1 passo. Some tudo.',explain:`${p.map(([,k])=>k).join(' + ')} = ${r} passos.`}}),
});
LOG_LESSONS.push(
  {id:'repita',titulo:'Repetição: o robô que repete',icone:'🔁',bncc:'Computação',
   slides:[{t:'O robô precisa andar 3 vezes para a direita. Podemos escrever ➡️ ➡️ ➡️.',v:'<div class="emo" style="font-size:44px">🤖 ➡️ ➡️ ➡️ 🍎</div>'},
    {t:'Ou podemos usar o bloco de repetir: 🔁3 ➡️ quer dizer "faça 3 vezes: ande para a direita". Fica bem mais curto!',v:'<div class="emo" style="font-size:40px">➡️➡️➡️ = 🔁3 ➡️</div>'},
    {t:'Depois de repetir, o robô passa para o próximo bloco. 🔁2 ⬇️ ➡️ quer dizer: desce 2 vezes e depois anda 1 para a direita.',v:'<div class="emo" style="font-size:40px">🔁2 ⬇️ &nbsp; ➡️</div>'}],
   practice:['repIgual','repRobo','repPassos','repIgual','repRobo','repRobo'],quiz:['repRobo','repIgual','repPassos','repRobo','repRobo']});

/* ---- História: família e comunidade ---- */
Object.assign(GEN,{
  famBank:bk('Família','confundiu os papéis na família',[
    ['O pai do seu pai ou da sua mãe é o seu...','Avô',['Tio','Primo'],'👴','O pai do papai ou da mamãe é o avô.'],
    ['O irmão da sua mãe é o seu...','Tio',['Avô','Primo'],'👨','O irmão do papai ou da mamãe é o tio.'],
    ['O filho do seu tio é o seu...','Primo',['Irmão','Avô'],'🧒','Os filhos dos tios são os primos.'],
    ['As famílias são todas iguais?','Não, cada família é de um jeito',['Sim, todas têm o mesmo tamanho','Sim, todas moram na mesma casa'],'🏡','Tem família grande e pequena, com avós em casa ou não. Cada uma tem o seu jeito.'],
    ['Como podemos ajudar em casa?','Guardando os brinquedos e arrumando a cama',['Deixando tudo bagunçado','Brigando com o irmão'],'🧸','Se cada um ajuda um pouquinho, a casa fica em ordem.'],
    ['A irmã da sua mãe é a sua...','Tia',['Avó','Prima'],'👩','A irmã do papai ou da mamãe é a tia.'],
    ['A mãe do seu pai é a sua...','Avó',['Tia','Irmã'],'👵','A mãe do papai ou da mamãe é a avó.'],
    ['Onde podemos aprender a história da nossa família?','Conversando com os avós e vendo fotos',['No jornal de hoje','No desenho da TV'],'📸','Os avós e as fotos antigas guardam as histórias da família.'],
    ['Uma regra boa para a família conviver bem é...','Respeitar e ouvir uns aos outros',['Gritar para ser ouvido','Pegar as coisas sem pedir'],'🤝','Com respeito e conversa, todos convivem melhor.'],
    ['Os pais da sua mãe são os seus...','Avós',['Primos','Tios'],'👵','Os pais do papai e da mamãe são os avós.'],
    ['Quando alguém da família está triste, podemos...','Dar um abraço e ajudar',['Rir dele','Fingir que não viu'],'🤗','Na família, um cuida do outro.'],
    ['Uma árvore genealógica mostra...','Quem é quem na família: avós, pais e filhos',['Os tipos de frutas','O caminho da escola'],'🌳','É um desenho da família, como uma árvore: os avós, os pais e os filhos.']]),
  comBank:bk('Comunidade','confundiu os trabalhos da comunidade',[
    ['O que é uma comunidade?','Um grupo de pessoas que vive e convive no mesmo lugar',['Um tipo de animal','Uma brincadeira de roda'],'🏘️','Comunidade é um grupo de pessoas que convive: no bairro, na escola, na igreja.'],
    ['Quem entrega cartas e encomendas?','O carteiro',['O dentista','O padeiro'],'📬','O carteiro leva cartas e pacotes até as casas.'],
    ['Quem cuida da saúde dos nossos dentes?','O dentista',['O carteiro','O pedreiro'],'🦷','O dentista cuida dos dentes.'],
    ['Quem constrói casas e muros?','O pedreiro',['O médico','O professor'],'🧱','O pedreiro levanta paredes e muros.'],
    ['Quem recolhe o lixo das ruas?','O coletor de lixo',['O bombeiro','O piloto de avião'],'🚛','O coletor de lixo passa recolhendo os sacos de lixo.'],
    ['Na escola, quem ensina as crianças?','A professora ou o professor',['O motorista','O carteiro'],'👩‍🏫','Os professores ensinam as crianças a ler, escrever e muito mais.'],
    ['Quem planta e colhe os alimentos no campo?','O agricultor',['O carteiro','O policial'],'👨‍🌾','O agricultor trabalha no campo plantando e colhendo.'],
    ['Para que serve uma praça na comunidade?','Para as pessoas passearem, brincarem e se encontrarem',['Para guardar carros quebrados','Para jogar lixo'],'🌳','A praça é um lugar de todos, para passear e brincar.'],
    ['Uma atitude boa para a comunidade é...','Jogar o lixo no lixo',['Riscar as paredes','Arrancar as flores da praça'],'🗑️','Cuidar dos lugares de todos deixa a comunidade bonita.'],
    ['Por que existem regras na escola?','Para todos conviverem bem e com segurança',['Para deixar todos tristes','Para ninguém brincar'],'📋','As regras ajudam todos a conviver bem.'],
    ['Quem dirige o ônibus que leva as pessoas?','O motorista',['O padeiro','O dentista'],'🚌','O motorista dirige o ônibus com cuidado.'],
    ['Vizinhos que se ajudam deixam a comunidade...','Mais unida',['Mais bagunçada','Mais vazia'],'🤝','Quando um ajuda o outro, a comunidade fica unida.']]),
});
HIS_LESSONS.push(
  {id:'familia-comunidade',titulo:'Família e comunidade',icone:'🏘️',bncc:'EF02HI02/03',
   slides:[{t:'A família é o nosso primeiro grupo. Tem pais, avós, tios, primos... e cada família é de um jeito.',v:'<div class="emo" style="font-size:52px">👨‍👩‍👧 👵👴</div>'},
    {t:'Também fazemos parte de outros grupos: a turma da escola, a igreja, os vizinhos do bairro. Isso é comunidade.',v:'<div class="emo" style="font-size:52px">🏫 ⛪ 🏘️</div>'},
    {t:'Na comunidade, cada pessoa ajuda de um jeito: o carteiro, a professora, o agricultor, o médico. E todos seguem regras para conviver bem.',v:'<div class="emo" style="font-size:48px">📬 👩‍🏫 👨‍🌾 🩺</div>'}],
   practice:['famBank','comBank','famBank','comBank','famBank','comBank'],quiz:['comBank','famBank','comBank','famBank','comBank']});

/* ---- Reforço: tabuada do 3 e do 4 (57% na semana; errou mais o "contar pulando" e o 3 × 6) ---- */
Object.assign(GEN,{
  t34Grupos:comoNum(()=>{const f=pick([3,4]),n=rnd(1,6),r=f*n;
    return{skill:'Tabuada do 3 e do 4',text:`São ${n} grupo${n>1?'s':''} de ${f}. Quantas bolinhas ao todo?`,visual:gruposHTML(n,f,'🔵'),desc:`grupos ${n} de ${f}`,
      options:opts(r,[{v:r+f,type:'contou um grupo a mais'},{v:r-f,type:'contou um grupo a menos'},{v:f+n,type:'somou em vez de multiplicar'}]),
      hint:`Conte de ${f} em ${f}, um grupo de cada vez.`,explain:`Contando de ${f} em ${f}: ${Array.from({length:n},(_,i)=>f*(i+1)).join(', ')}. São ${r}. Por isso ${f} × ${n} = ${r}.`}}),
  t34Soma:comoNum(()=>{const f=pick([3,4]),n=rnd(2,7),r=f*n;
    return{skill:'Tabuada do 3 e do 4',text:`Quanto é ${Array(n).fill(f).join(' + ')}?`,visual:'',desc:`soma ${n} vezes ${f}`,
      options:opts(r,[{v:r+f,type:'contou um grupo a mais'},{v:r-f,type:'contou um grupo a menos'},{v:r+1,type:'errou a conta'}]),
      hint:`Some de ${f} em ${f}, apontando cada número com o dedo.`,explain:`${Array.from({length:n},(_,i)=>f*(i+1)).join(', ')}: dá ${r}. Somar o ${f}, ${n} vezes, é o mesmo que ${f} × ${n}.`}}),
  t34Reta:comoNum(()=>{const f=pick([3,4]),k=rnd(2,8),r=f*k,mostra=Array.from({length:k},(_,i)=>f*i).slice(-4);
    return{skill:'Tabuada do 3 e do 4',text:`O sapo pula de ${f} em ${f}. Em que número ele cai agora?`,visual:'<div class="emo" style="font-size:36px">🐸</div>'+numline([...mostra,'?']),desc:`reta de ${f} até ${r}`,
      options:opts(r,[{v:r+f,type:'errou o pulo'},{v:r-f+1,type:'somou 1 em vez de pular'},{v:r+1,type:'errou o pulo'}]),
      hint:`Pegue o último número e some ${f}. Pode contar ${f} nos dedos.`,explain:`O último número é ${r-f}. ${r-f} mais ${f} dá ${r}.`}}),
  t34Dobro:comoNum(()=>{const n=rnd(1,10),d=2*n,r=4*n;
    return{skill:'Tabuada do 3 e do 4',text:`2 × ${n} = ${d}. A tabuada do 4 é o dobro da do 2. Quanto é 4 × ${n}?`,visual:`<div class="big" style="font-size:32px">${d} + ${d} = ?</div>`,desc:`dobro 4x${n}`,
      options:opts(r,[{v:d,type:'esqueceu de dobrar'},{v:r+4,type:'contou um grupo a mais'},{v:r-4,type:'contou um grupo a menos'}]),
      hint:`Dobrar é somar o número com ele mesmo: ${d} + ${d}.`,explain:`${d} mais ${d} dá ${r}. Então 4 × ${n} = ${r}.`}}),
});
CC_APROF.splice(CC_APROF.findIndex(l=>l.id==='cc-c1-s2-tab')+1,0,
  {id:'cc-c1-s2-tab-reforco',cc:'1|2',titulo:'Aprofunde: tabuada do 3 e do 4, passo a passo',icone:'🐸',bncc:'CC + EF02MA07',
   slides:[{t:'Vamos devagar. 3 × 4 quer dizer 4 grupos de 3. Conte um grupo de cada vez: 3, 6, 9, 12.',v:gruposHTML(4,3,'🔵')+'<div class="cap">3 · 6 · 9 · 12</div>'},
    {t:'O sapo da tabuada do 3 pula sempre 3 casas: 0, 3, 6, 9, 12, 15, 18. Cada pulo é do mesmo tamanho! O sapo do 4 pula 4: 0, 4, 8, 12, 16, 20.',v:'<div class="emo" style="font-size:36px">🐸</div>'+numline([0,3,6,9,12,15,18])},
    {t:'Truque do 4: é o dobro do 2. Se 2 × 6 = 12, então 4 × 6 = 12 + 12 = 24.',v:'<div class="big" style="font-size:32px">2 × 6 = 12 → 4 × 6 = 24</div>'}],
   practice:['t34Grupos','t34Soma','t34Reta','t34Grupos','t34Soma','t34Reta'],quiz:['t34Dobro','t34Reta','t34Grupos','cc1s2Tab','t34Dobro']});

/* ---- bancos ampliados (ela já viu metade ou mais) ---- */
addBanco('animais',[
 ['Qual animal tem o pescoço bem comprido?','Girafa',['Porco','Galinha'],'🦒','A girafa tem o pescoço comprido para alcançar as folhas lá no alto.'],
 ['Qual destes animais pula de galho em galho na floresta?','Macaco',['Peixe','Vaca'],'🐒','O macaco usa os braços e o rabo para se pendurar nos galhos.'],
 ['O que o pássaro tem para voar?','Asas e penas',['Escamas','Barbatanas'],'🪶','As aves têm asas cobertas de penas.'],
 ['Qual destes animais tem o corpo coberto de escamas?','Peixe',['Gato','Galinha'],'🐟','O corpo do peixe é coberto de escamas.'],
 ['De qual animal vem a lã para fazer roupas?','Ovelha',['Cachorro','Pato'],'🐑','A lã é o pelo da ovelha, cortado com cuidado.'],
 ['O filhote da vaca se chama...','Bezerro',['Potro','Pintinho'],'🐄','O filhote da vaca é o bezerro.'],
 ['O filhote da galinha se chama...','Pintinho',['Cabrito','Leitão'],'🐣','O pintinho nasce do ovo da galinha.'],
 ['Qual ave enxerga bem à noite e caça ratos?','Coruja',['Galinha','Pombo'],'🦉','A coruja tem olhos grandes e caça à noite.'],
 ['Qual destes animais vive nos rios e lagoas do Brasil?','Jacaré',['Pinguim','Urso polar'],'🐊','O jacaré vive nos rios e lagoas do Brasil, como no Pantanal.'],
 ['O que o camelo guarda na corcova?','Gordura, uma reserva de energia',['Água gelada','Os filhotes'],'🐫','A corcova guarda gordura. Ela ajuda o camelo a passar muitos dias no deserto.'],
 ['Qual é o maior animal do mar?','Baleia-azul',['Sardinha','Cavalo-marinho'],'🐋','A baleia-azul é o maior animal do mundo.'],
 ['O tamanduá usa a língua comprida para comer...','Formigas e cupins',['Capim','Peixes'],'🐜','O tamanduá pega formigas e cupins com a língua comprida e grudenta.']],'confundiu o conceito');
addBanco('sol',[
 ['Quando o Sol se põe, no fim do dia, começa a...','Noite',['Manhã','Hora do almoço'],'🌇','Depois que o Sol se põe, chega a noite.'],
 ['A sombra de uma pessoa tem o formato...','Parecido com o da pessoa',['De um quadrado, sempre','De uma estrela'],'🧍','A sombra copia o contorno de quem bloqueia a luz.'],
 ['Se eu me mexo, a minha sombra...','Se mexe junto comigo',['Fica parada','Vai embora para sempre'],'🏃','A sombra acompanha os movimentos de quem a forma.'],
 ['Uma bola de vidro e uma bola de madeira no sol: qual faz a sombra mais escura?','A bola de madeira',['A bola de vidro','As duas iguais'],'⚽','A madeira não deixa a luz passar, então faz sombra escura. O vidro deixa passar quase toda a luz.'],
 ['A Lua aparece no céu...','À noite, e às vezes até de dia',['Só ao meio-dia','Nunca'],'🌙','Muitas vezes dá para ver a Lua de dia também!'],
 ['O Sol nasce de um lado do céu e se põe...','Do outro lado',['No mesmo lugar','Embaixo da cama'],'🌄','O Sol parece andar pelo céu: nasce de um lado e se põe do outro.'],
 ['Por que o Sol parece pequeno no céu?','Porque está muito, muito longe',['Porque é do tamanho de uma bola','Porque está cansado'],'☀️','O Sol é enorme, bem maior que a Terra, mas está muito longe.'],
 ['Qual destes animais costuma sair só à noite?','Morcego',['Galinha','Borboleta'],'🦇','O morcego dorme de dia e sai à noite para comer.'],
 ['O que é o horizonte?','A linha onde o céu parece encostar na terra ou no mar',['Uma estrela','Uma nuvem de chuva'],'🌅','O horizonte é onde o céu parece tocar a terra. É ali que vemos o Sol nascer e se pôr.'],
 ['Quando é dia no Brasil, do outro lado da Terra, no Japão, é...','Noite',['Dia também','Sempre meio-dia'],'🌏','Enquanto o nosso lado está virado para o Sol, o outro lado está no escuro.'],
 ['Se a lanterna fica bem longe do boneco, a sombra fica...','Menor',['Maior','Colorida'],'🔦','Com a luz mais longe, a sombra diminui.']],'confundiu dia, noite e sombra');
addBanco('tempo',[
 ['Quantas horas tem um dia inteiro, com dia e noite?','24',['12','7'],'🕛','Um dia inteiro, contando o dia e a noite, tem 24 horas.'],
 ['Qual mês vem depois de dezembro?','Janeiro',['Novembro','Março'],'🎆','Depois de dezembro o ano acaba e começa janeiro.'],
 ['Hoje é domingo. Amanhã será...','Segunda-feira',['Sábado','Sexta-feira'],'📅','Depois do domingo vem a segunda-feira.'],
 ['Quantos anos tem um século?','100',['10','12'],'💯','Um século são 100 anos.'],
 ['Os brinquedos de quando você era bebê ajudam a contar a sua...','História',['Previsão do tempo','Receita de bolo'],'🧸','Objetos antigos ajudam a lembrar a nossa história.'],
 ['Ontem foi sábado. Hoje é...','Domingo',['Sexta-feira','Segunda-feira'],'📆','Depois do sábado vem o domingo.'],
 ['Qual estação do ano costuma ser a mais quente?','Verão',['Inverno','Outono'],'🏖️','O verão é a estação mais quente do ano.'],
 ['O que costuma mudar quando uma pessoa envelhece?','O cabelo pode ficar branco',['Ela fica menor que um bebê','Ela volta a ser criança'],'👵','Com os anos, o cabelo pode ficar branco e a pele ganha ruguinhas.'],
 ['Uma semana tem 7 dias. Duas semanas têm...','14 dias',['7 dias','10 dias'],'🗓️','7 mais 7 dá 14 dias.'],
 ['A palavra "antigamente" fala do...','Passado',['Futuro','Presente'],'⏳','Antigamente quer dizer muito tempo atrás: é o passado.'],
 ['Quantas estações tem o ano?','4',['2','12'],'🍂','São 4: primavera, verão, outono e inverno.']],'confundiu passado, presente e futuro');
addBanco('cc1s2Reinos',[
 ['A minhoca pertence a qual reino?','Animais (Animalia)',['Plantas (Plantae)','Fungos (Fungi)'],'🪱','A minhoca se move e se alimenta: é um animal.'],
 ['O pé de alface pertence a qual reino?','Plantas (Plantae)',['Animais (Animalia)','Fungos (Fungi)'],'🥬','A alface é uma planta: faz o próprio alimento com a luz do Sol.'],
 ['A borboleta pertence a qual reino?','Animais (Animalia)',['Plantas (Plantae)','Protistas'],'🦋','A borboleta é um inseto, e inseto é animal.'],
 ['A grama do jardim pertence a qual reino?','Plantas (Plantae)',['Fungos (Fungi)','Animais (Animalia)'],'🌱','A grama é uma planta.'],
 ['O champignon da pizza é um...','Fungo',['Animal','Planta'],'🍕','O champignon é um cogumelo, e cogumelo é fungo.'],
 ['Qual destes seres só conseguimos ver com o microscópio?','Bactéria',['Elefante','Girassol'],'🔬','As bactérias são tão pequenas que só aparecem no microscópio.'],
 ['Os fungos fazem o próprio alimento com a luz do Sol?','Não, eles tiram alimento de outras coisas',['Sim, igual às plantas','Sim, mas só à noite'],'🍄','Os fungos não usam a luz do Sol. Eles se alimentam de coisas como folhas caídas e pão velho.'],
 ['Por que o cachorro não é uma planta?','Porque ele se move e come outros seres',['Porque ele é marrom','Porque ele tem nome'],'🐕','Animais se movem e comem outros seres. Plantas fazem o próprio alimento.'],
 ['O jacaré pertence a qual reino?','Animais (Animalia)',['Plantas (Plantae)','Fungos (Fungi)'],'🐊','O jacaré é um animal.'],
 ['O pinheiro pertence a qual reino?','Plantas (Plantae)',['Animais (Animalia)','Protistas'],'🌲','O pinheiro é uma árvore, e árvore é planta.'],
 ['Algumas bactérias boas ajudam a fazer...','Iogurte',['Vidro','Plástico'],'🥛','Bactérias boas transformam o leite em iogurte.']],'confundiu os reinos');
addBanco('cc1s2Fatos',[
 ['Os egípcios antigos escreviam com desenhos chamados...','Hieróglifos',['Emojis','Números romanos'],'📜','Os hieróglifos eram desenhos que funcionavam como letras e palavras.'],
 ['Os sumérios escreviam em tabuinhas de...','Barro',['Plástico','Papel de caderno'],'🧱','Eles marcavam o barro mole com um pauzinho e depois deixavam secar.'],
 ['Os faraós eram os reis do...','Egito',['Brasil','Japão'],'👑','Faraó era o nome dado ao rei do Egito antigo.'],
 ['Hamurabi foi um rei da...','Babilônia',['China','Grécia'],'📜','Hamurabi foi o rei da Babilônia que mandou escrever leis numa pedra.'],
 ['Nínive, a cidade dos assírios, ficava perto de qual rio?','Rio Tigre',['Rio Nilo','Rio Paraná'],'🏞️','Nínive ficava às margens do Rio Tigre.'],
 ['Os assírios eram conhecidos por terem um exército...','Muito forte',['Sem nenhum soldado','De robôs'],'🛡️','Os assírios tinham um exército forte e conquistaram muitos lugares.'],
 ['Na China antiga, a dinastia Shang fazia objetos bonitos de...','Bronze',['Plástico','Isopor'],'🔔','O bronze é um metal. Os Shang faziam vasos e sinos de bronze.'],
 ['O Rio Nilo passa por qual continente?','África',['Europa','América'],'🌍','O Nilo é um grande rio da África e passa pelo Egito.'],
 ['Para que serviam as pirâmides do Egito?','Eram túmulos dos faraós',['Eram escolas','Eram mercados'],'🔺','As pirâmides foram construídas como túmulos para os faraós.'],
 ['Por que a Babilônia foi construída perto de um rio?','Para ter água para beber e plantar',['Para nadar no inverno','Porque não existia terra'],'💧','Os povos antigos moravam perto dos rios por causa da água.'],
 ['No mapa do Império Assírio, o Mar Negro fica ao norte ou ao sul?','Ao norte, lá em cima',['Ao sul, lá embaixo','Bem no meio dos rios'],'🧭','No mapa, o norte fica em cima. O Mar Negro está lá no alto.']],'confundiu os povos antigos');
addBanco('cc1s2Exper',[
 ['O telégrafo foi inventado antes ou depois do celular?','Antes',['Depois','No mesmo dia'],'📡','O telégrafo é bem mais antigo que o telefone e o celular.'],
 ['No nosso código, 1 piscada bem longa quer dizer...','VEM AQUI',['SIM','NÃO'],'🔦','Combinamos: 1 piscada bem longa = VEM AQUI.'],
 ['Por que escrevemos o código no papel?','Para não esquecer o que cada sinal quer dizer',['Para enfeitar a parede','Para a lanterna ler'],'📝','Com o código escrito, ninguém esquece o combinado.'],
 ['Além da lanterna, que outro jeito usamos para mandar o código?','Batidinhas na mesa',['Cheiro de flor','Gosto de bala'],'✊','O código funciona com luz e também com som.'],
 ['Se só uma pessoa conhece o código, a outra...','Não entende a mensagem',['Entende tudo','Sai voando'],'🤷','Os dois precisam conhecer o código para conversar.'],
 ['Qual brinquedo também tem peso embaixo para voltar a ficar em pé?','O joão-bobo',['A pipa','O balão de festa'],'🥊','O joão-bobo tem um peso no fundo. Empurrado, ele balança e volta a ficar em pé.'],
 ['O ovinho sem a massinha fica mais leve ou mais pesado?','Mais leve',['Mais pesado','Pesado como uma pedra'],'🪶','Tirando a massinha, ele perde o peso de baixo e fica mais leve.'],
 ['O que mostrou que o peso faz diferença no boneco?','Com a massinha ele levanta, sem ela fica deitado',['Ele mudou de cor','Ele começou a falar'],'🔬','Testamos com e sem a massinha. Só mudou uma coisa, e o resultado mudou.'],
 ['Na mensagem de piscadas, quantas pessoas precisam brincar?','Pelo menos duas',['Só uma','Nenhuma'],'👥','Uma pessoa manda o recado e a outra recebe.'],
 ['O que é um código secreto?','Sinais combinados que só quem sabe entende',['Um tipo de bolo','Uma música alta'],'🔐','Um código são sinais combinados antes, com um significado para cada um.']],'confundiu o que aconteceu no experimento');
/* cores em inglês: o banco é pequeno e ela já viu metade */
ING_VOC.cores.push(['gray','cinza','🩶'],['gold','dourado','🥇'],['silver','prateado','🥈'],['light blue','azul-claro','🩵']);
/* textos de Português: perguntas novas sobre os mesmos textos */
[[['Em que dia eles foram ao campo?','No sábado',['No domingo','Na segunda-feira']],['Aonde Caio e o avô foram?','Ao campo',['À praia','Ao mercado']]],
 [['De que cor é a mancha do Pingo?','Preta',['Branca','Amarela']],['Onde fica a mancha do Pingo?','No olho',['No rabo','Na pata']]],
 [['Como se chama a professora?','Rosa',['Lia','Nina']],['Quanto tempo esperaram para colher?','Dois meses',['Dois dias','Um ano']]],
 [['Quanto tempo choveu?','A manhã toda',['Só um minuto','A semana inteira']],['Com o que eles fizeram a cabana?','Com lençóis',['Com tijolos','Com folhas']]],
 [['As abelhas vivem sozinhas ou em grupo?','Em grupo',['Sozinhas','Cada uma numa casa']],['Onde as abelhas buscam o néctar?','Nas flores',['Na água do rio','Nas pedras']]],
 [['Com quem Nina foi à casa da vovó?','Com o papai',['Com o irmão','Com a professora']],['O que tem na geladeira?','Bolo',['Pizza','Sorvete']]],
 [['De quem era a família do piquenique?','De Beto',['De Caio','De Nina']],['O que Beto fez quando viu a formiga?','Riu muito',['Chorou','Saiu correndo']]],
 [['De que cor era a raiz?','Branquinha',['Azul','Vermelha']],['Quando apareceram as folhas?','Uma semana depois da raiz',['No mesmo dia','Um ano depois']]],
 [['Quem cantou parabéns para Juca?','A turma',['O cachorro','Ninguém']],['O livro que Juca ganhou era sobre...','Dinossauros',['Carros','Planetas']]],
 [['O que a tartaruga esconde no casco?','A cabeça e as patas',['A comida','Os ovos']],['Como é o casco da tartaruga?','Duro',['Mole','Transparente']]],
 [['Quantos copos de água vão no suco?','1',['3','5']],['Depois de cortar, o que fazemos com as laranjas?','Espremer',['Congelar','Jogar fora']]],
 [['Onde vai ser a festa?','Na escola',['Na praia','No hospital']],['Em que mês é a festa?','Junho',['Dezembro','Março']]]
].forEach((qs,i)=>TEXTOS[i][2].push(...qs));
MISSOES.push(
  {icone:'🔎',materia:'Ciências',texto:'Faça uma caça aos materiais pela casa: ache 2 coisas de vidro, 2 de madeira, 2 de metal e 2 de plástico. Desenhe e escreva o nome de cada uma.'},
  {icone:'✖️',materia:'Matemática',texto:'Com feijões ou tampinhas, monte grupos de 3 e de 4. Conte de 3 em 3 até 30 e de 4 em 4 até 40, falando em voz alta.'});

/* ================= LOTE 15 · 30/11/2026 · Mais curiosidades da Lumi (verdadeiras e simples) ================= */
LUMI_CURIOSIDADES.push(
  'O urso-polar tem a pele preta. O pelo dele nem é branco: é transparente e só parece branco!','A tartaruga não consegue sair do casco: ele faz parte do corpo dela.',
  'A minhoca não tem olhos, mas sente a luz pela pele.','O caracol tem milhares de dentinhos bem pequenininhos.',
  'O filhote de canguru nasce do tamanho de uma jujuba e cresce dentro da bolsa da mãe.','A maioria dos peixes dorme de olho aberto, porque eles não têm pálpebras.',
  'Na Lua não tem vento. Por isso as pegadas dos astronautas continuam lá até hoje!','O Sol é tão grande que caberia mais de um milhão de Terras dentro dele.',
  'Vênus é o planeta mais quente do Sistema Solar, mesmo não sendo o mais perto do Sol.','Os anéis de Saturno são feitos de pedaços de gelo e de pedra.',
  'Uma nuvem grande de chuva pode pesar mais que muitos elefantes juntos.','O raio é mais quente que a superfície do Sol!',
  'A gente vê o relâmpago antes de ouvir o trovão porque a luz é mais rápida que o som.','As unhas e o cabelo crescem o tempo todo, até quando a gente dorme.',
  'O menor osso do nosso corpo fica bem lá dentro da orelha.','O ipê-amarelo fica todo florido no fim do inverno, quando quase não tem folhas.',
  'O Brasil é o país com mais tipos de plantas e de bichos do mundo.','O tamanduá-bandeira não tem dentes. Ele come formigas com a língua comprida e grudenta.',
  'A arara-azul é a maior arara do mundo e vive aqui no Brasil.','As Cataratas do Iguaçu, aqui no Paraná, têm mais de 200 quedas de água!',
  'O beija-flor bate as asas tão rápido que a gente quase não consegue ver.','As abelhas dançam para contar às amigas onde estão as flores.',
);
/* ================= LOTE 16 · 30/11/2026 · Números até 1000 (centenas) · EF02MA01/04/05/06/09 =================
   Níveis próprios destas habilidades: 1 = até 300, 2 = até 600, 3 = até 1000 (LIM3). */
const LIM3={1:300,2:600,3:999};
const PLACA='<div style="width:58px;height:58px;border:3px solid var(--ten);border-radius:5px;background-color:var(--ten-cell);background-image:linear-gradient(var(--ten) 1px,transparent 1px),linear-gradient(90deg,var(--ten) 1px,transparent 1px);background-size:5.2px 5.2px;background-position:-1px -1px"></div>';
function centenasHTML(c,t,u){const b=blocksHTML(t,u).replace('<div class="blocks">','');return '<div class="blocks" style="align-items:flex-end">'+rep(PLACA,c)+b}
const UN_EXT=['zero','um','dois','três','quatro','cinco','seis','sete','oito','nove','dez','onze','doze','treze','catorze','quinze','dezesseis','dezessete','dezoito','dezenove'];
const DZ_EXT=['','','vinte','trinta','quarenta','cinquenta','sessenta','setenta','oitenta','noventa'];
const CT_EXT=['','cento','duzentos','trezentos','quatrocentos','quinhentos','seiscentos','setecentos','oitocentos','novecentos'];
function extenso(n){if(n===100)return 'cem';if(n===1000)return 'mil';const c=Math.floor(n/100),r=n%100,p=[];if(c)p.push(CT_EXT[c]);
  if(r)p.push(r<20?UN_EXT[r]:DZ_EXT[Math.floor(r/10)]+(r%10?' e '+UN_EXT[r%10]:''));return p.join(' e ')||'zero'}
function num3(sk,minC){const L=LIM3[nv(sk)],c=rnd(minC||1,Math.floor(L/100)),t=rnd(0,9),u=rnd(0,9);return {c,t,u,n:c*100+t*10+u}}
function txtOpts(certa,erradas){const vs=new Set([certa]);const o=[{v:'ok',label:certa,ok:true,type:null}];erradas.forEach(([l,ty],i)=>{if(!vs.has(l)&&o.length<3){vs.add(l);o.push({v:'e'+i,label:l,ok:false,type:ty})}});return shuffle(o)}
const PROB3=[['A escola tem {a} livros e ganhou mais {b}. Quantos livros tem agora?','+','livros'],['Um álbum tem {a} figurinhas. Chegaram mais {b}. Quantas figurinhas ficaram?','+','figurinhas'],
  ['Na festa havia {a} balões e {b} estouraram. Quantos balões sobraram?','-','balões'],['Uma fazenda tinha {a} galinhas e vendeu {b}. Quantas galinhas ficaram?','-','galinhas'],
  ['Um trem levava {a} pessoas e entraram mais {b}. Quantas pessoas estão no trem?','+','pessoas'],['Uma padaria fez {a} pães e vendeu {b}. Quantos pães sobraram?','-','pães'],
  ['O livro tem {a} páginas. Já li {b}. Quantas páginas faltam?','-','páginas'],['No sábado vieram {a} visitantes ao parque e no domingo {b}. Quantos vieram nos dois dias?','+','visitantes']];
Object.assign(GEN,{
  /* Centenas, dezenas e unidades */
  cenBlocos:comoNum(()=>{const {c,t,u,n}=num3('Centenas, dezenas e unidades');return{skill:'Centenas, dezenas e unidades',text:'Que número as peças mostram?',visual:centenasHTML(c,t,u),desc:`blocos ${c}c ${t}d ${u}u`,
    options:opts(n,[{v:c*100+u*10+t,type:'trocou dezena com unidade'},{v:n+100,type:'contou centenas errado'},{v:n-10,type:'contou dezenas errado'},{v:n+1,type:'contou unidades errado'}]),
    hint:'Cada placa vale 100. Conte as placas de 100 em 100, depois as barras de 10 em 10 e por fim os cubinhos.',explain:`São ${c} placas (${c*100}), ${t} barras (${t*10}) e ${u} cubinhos (${u}). Juntando: ${n}.`}}),
  cenValor(){const L=LIM3[nv('Centenas, dezenas e unidades')];let c,t,u;do{c=rnd(1,Math.floor(L/100));t=rnd(1,9);u=rnd(1,9)}while(c===t||t===u||c===u);
    const n=c*100+t*10+u,pos=pick(['c','t','u']),d={c,t,u}[pos],val={c:100,t:10,u:1}[pos]*d,nome={c:'centenas',t:'dezenas',u:'unidades'}[pos];
    const ops=shuffle([d*100,d*10,d].map(v=>({v,label:String(v),ok:v===val,type:v===val?null:(v===d?'confundiu o valor com o algarismo':v>val?'confundiu dezena com centena':'confundiu centena com dezena')})));
    return{skill:'Centenas, dezenas e unidades',text:`No número ${n}, quanto vale o algarismo ${d}?`,visual:`<div class="big" style="font-size:52px;letter-spacing:6px">${String(n).split('').map(x=>x===String(d)?`<b style="color:var(--pri)">${x}</b>`:x).join('')}</div>`,desc:`valor do ${d} em ${n}`,
    options:ops,hint:'Olhe a casa do algarismo: da direita para a esquerda vêm unidades, dezenas e centenas.',explain:`O ${d} está na casa das ${nome}, então vale ${val}.`}},
  cenQuantas(){const {c,t,u,n}=num3('Centenas, dezenas e unidades');const casa=pick(['centenas','dezenas']),r=casa==='centenas'?c:t;
    const ops=new Map([[r,null]]);[[casa==='centenas'?t:c,'confundiu centena com dezena'],[u,'confundiu com as unidades'],[casa==='centenas'?c*10+t:t+1,casa==='centenas'?'contou as dezenas':'errou por 1'],[r+1,'errou por 1']].forEach(([v,ty])=>{if(ops.size<3&&!ops.has(v))ops.set(v,ty)});
    let k=0;while(ops.size<3&&k++<20){const v=rnd(0,9);if(!ops.has(v))ops.set(v,'outro erro')}
    return{skill:'Centenas, dezenas e unidades',text:`Quantas ${casa} tem o número ${n}?`,visual:`<div class="big" style="font-size:52px;letter-spacing:6px">${n}</div><div class="muted" style="font-weight:800">C · D · U</div>`,desc:`quantas ${casa} em ${n}`,
    options:shuffle([...ops].map(([v,type])=>({v,label:String(v),type,ok:v===r}))),hint:'Leia o número da esquerda para a direita: centenas, dezenas, unidades.',explain:`${n} tem ${c} centena${c>1?'s':''}, ${t} dezena${t===1?'':'s'} e ${u} unidade${u===1?'':'s'}. Então são ${r} ${casa}.`}},
  cenEscrita(){const {c,t,u,n}=num3('Centenas, dezenas e unidades');const r=String(n),e1=String(c*100)+String(t*10+u),e2=String(c)+String(u)+String(t),e3=String(c*100+u*10+t);
    return{skill:'Centenas, dezenas e unidades',text:`Como se escreve "${extenso(n)}" com algarismos?`,speak:`Como se escreve ${extenso(n)} com algarismos?`,visual:`<div class="big" style="font-size:30px">✏️ ${extenso(n)}</div>`,desc:`escrever ${n}`,optClass:'txt',
    options:txtOpts(r,[[e1,'escreveu cada parte separada'],[e3,'trocou dezena com unidade'],[e2,'trocou a ordem'],[String(n+100),'errou a centena']]),hint:'Pense: quantas centenas? Quantas dezenas? Quantas unidades? Escreva um algarismo em cada casa.',explain:`${extenso(n)} = ${c} centena${c>1?'s':''}, ${t} dezena${t===1?'':'s'} e ${u} unidade${u===1?'':'s'}: ${n}.`}},
  /* Compor e decompor */
  decSoma:comoNum(()=>{const {c,t,u,n}=num3('Compor e decompor');const parts=[c*100,t*10,u].filter(Boolean);return{skill:'Compor e decompor',text:`Quanto é ${parts.join(' + ')}?`,visual:`<div class="big" style="font-size:38px">${parts.join(' + ')} = ?</div>`,desc:`compor ${parts.join('+')}`,
    options:opts(n,[{v:c+t+u,type:'somou só os algarismos'},{v:c*100+u*10+t,type:'trocou dezena com unidade'},{v:n+100,type:'errou a centena'}]),hint:'As centenas ficam na frente, depois as dezenas, depois as unidades.',explain:`${c*100} + ${t*10} + ${u} = ${n}.`}}),
  decEscolhe(){let {c,t,u,n}=num3('Compor e decompor');if(!t)t=rnd(1,9);if(!u)u=rnd(1,9);n=c*100+t*10+u;
    return{skill:'Compor e decompor',text:`Qual é a decomposição de ${n}?`,visual:`<div class="big" style="font-size:52px">${n}</div>`,desc:`decompor ${n}`,optClass:'txt',
    options:txtOpts(`${c*100} + ${t*10} + ${u}`,[[`${c*10} + ${t*10} + ${u}`,'errou a centena'],[`${c} + ${t} + ${u}`,'somou só os algarismos'],[`${c*100} + ${t} + ${u}`,'usou o algarismo em vez do valor']]),
    hint:'Cada algarismo vale conforme a casa: centenas valem 100, dezenas valem 10.',explain:`${n} tem ${c} centenas (${c*100}), ${t} dezenas (${t*10}) e ${u} unidades: ${c*100} + ${t*10} + ${u}.`}},
  decFalta:comoNum(()=>{let {c,t,u,n}=num3('Compor e decompor');if(!t)t=rnd(1,9);if(!u)u=rnd(1,9);n=c*100+t*10+u;const falta=pick(['c','t']),r=falta==='c'?c*100:t*10,txt=falta==='c'?`? + ${t*10} + ${u} = ${n}`:`${c*100} + ? + ${u} = ${n}`;
    return{skill:'Compor e decompor',text:'Qual número está faltando?',visual:`<div class="big" style="font-size:36px">${txt}</div>`,desc:`falta em ${txt}`,
    options:opts(r,[{v:falta==='c'?c:t,type:'usou o algarismo em vez do valor'},{v:falta==='c'?c*10:t*100,type:'errou a casa'},{v:r+10,type:'outro erro'}]),hint:'Olhe o número inteiro e descubra que parte não apareceu.',explain:`Em ${n}, o ${falta==='c'?c:t} vale ${r}.`}}),
  /* Comparar até 1000 */
  cmp3Maior(){const L=LIM3[nv('Comparar até 1000')],C=Math.floor(L/100);const caso=rnd(1,3);let a,b,ty;
    if(caso===1){const c1=rnd(1,C-1>0?C-1:1),c2=Math.min(C,c1+rnd(1,2));a=c2*100+rnd(0,3)*10+rnd(0,3);b=c1*100+rnd(6,9)*10+rnd(6,9);ty='olhou a dezena antes da centena'}
    else if(caso===2){const c=rnd(1,C),t1=rnd(1,8);a=c*100+(t1+1)*10+rnd(0,3);b=c*100+t1*10+rnd(6,9);ty='olhou a unidade antes da dezena'}
    else{const c=rnd(1,C),t=rnd(0,9),u1=rnd(1,9);a=c*100+t*10+u1;b=a-rnd(1,u1);ty='escolheu o menor'}
    if(a===b)b=a-1;const q=pick(['MAIOR','MENOR']),r=q==='MAIOR'?a:b,w=q==='MAIOR'?b:a,ext=q==='MAIOR'?b-10>0?b-10:b+1:a+10;
    const ops=[{v:r,label:String(r),ok:true,type:null},{v:w,label:String(w),ok:false,type:q==='MAIOR'?ty:'escolheu o maior'}];if(ext!==r&&ext!==w)ops.push({v:ext,label:String(ext),ok:false,type:'outro erro'});
    return{skill:'Comparar até 1000',text:`Qual número é o ${q}?`,visual:`<div class="big" style="font-size:36px">${shuffle(ops.map(o=>o.label)).join('  ·  ')}</div>`,desc:`${q} entre ${ops.map(o=>o.v).sort((x,y)=>x-y).join(',')}`,
    options:shuffle(ops),hint:'Compare primeiro as centenas. Se forem iguais, compare as dezenas. Se ainda forem iguais, as unidades.',explain:`${a} é maior que ${b}${Math.floor(a/100)!==Math.floor(b/100)?' porque tem mais centenas':Math.floor(a/10)!==Math.floor(b/10)?': as centenas são iguais, mas tem mais dezenas':': centenas e dezenas iguais, mas tem mais unidades'}.`}},
  cmp3Ordem(){const L=LIM3[nv('Comparar até 1000')];const ns=new Set();while(ns.size<3)ns.add(rnd(100,L));const o=[...ns].sort((x,y)=>x-y),[x,y,z]=o;
    return{skill:'Comparar até 1000',text:'Qual fila está em ordem do MENOR para o MAIOR?',visual:'<div class="emo" style="font-size:40px">🐜 ➜ 🐘</div>',desc:`ordem ${x},${y},${z}`,optClass:'txt',
    options:txtOpts(`${x}, ${y}, ${z}`,[[`${z}, ${y}, ${x}`,'confundiu crescente com decrescente'],[`${y}, ${x}, ${z}`,'comparou só as unidades'],[`${x}, ${z}, ${y}`,'olhou a dezena antes da centena']]),
    hint:'Encontre o menor de todos para começar. Compare as centenas primeiro.',explain:`O menor é ${x}, depois ${y}, e o maior é ${z}.`}},
  cmp3Frase(){const L=LIM3[nv('Comparar até 1000')];const a=rnd(100,L-20);let b;do{b=Math.random()<.5?a+pick([1,9,10,90,100]):a-pick([1,9,10,90,99])}while(b<100||b>999||b===a);const r=a<b?'menor':'maior';
    return{skill:'Comparar até 1000',text:`${a} é ______ que ${b}.`,speak:`${a} é maior ou menor que ${b}?`,visual:`<div class="big" style="font-size:40px">${a} ❓ ${b}</div>`,desc:`${a} vs ${b}`,optClass:'txt',
    options:shuffle([{v:'menor',label:'menor',ok:r==='menor',type:r==='menor'?null:'confundiu maior com menor'},{v:'maior',label:'maior',ok:r==='maior',type:r==='maior'?null:'confundiu maior com menor'},{v:'igual',label:'igual',ok:false,type:'não comparou as casas'}]),
    hint:'Compare casa por casa, começando pelas centenas.',explain:`${a} é ${r} que ${b}.`}},
  /* Contar de 10 em 10 e de 100 em 100 */
  p100Seq:comoNum(()=>{const l=nv('Contar de 10 e de 100');let st,a;if(l===1){st=100;a=100*rnd(0,5)+pick([0,10,20,50])}else if(l===2){st=10;const c=rnd(1,8);a=c*100+10*rnd(0,5)}else{st=pick([10,100]);a=st===100?rnd(1,3)*100+pick([0,50]):rnd(1,8)*100+pick([70,80])}
    const seq=[a,a+st,a+2*st],r=a+3*st;return{skill:'Contar de 10 e de 100',text:`Contando de ${st} em ${st}, qual número vem depois?`,visual:numline([...seq,'?']),desc:`de ${st} em ${st}: ${seq.join(', ')}`,
    options:opts(r,[{v:a+2*st+1,type:'contou de 1 em 1'},{v:r+st,type:'pulou um número'},{v:st===10?a+2*st+100:a+2*st+10,type:'errou a casa do pulo'}]),hint:st===10?'De 10 em 10, só a dezena muda. Depois do 9 na dezena, a centena sobe!':'De 100 em 100, só a centena muda.',explain:`${a+2*st} mais ${st} dá ${r}.`}}),
  p100Falta:comoNum(()=>{const l=nv('Contar de 10 e de 100');const st=l===1?100:pick([10,100]),a=st===100?100*rnd(1,6):rnd(1,8)*100+10*rnd(1,7),r=a+st;
    return{skill:'Contar de 10 e de 100',text:'Qual número está faltando na fila?',visual:numline([a-st,a,'?',a+2*st]),desc:`fila ${st}: ${a-st},${a},?`,
    options:opts(r,[{v:a+1,type:'contou de 1 em 1'},{v:a+2*st,type:'repetiu o próximo'},{v:st===10?a+100:a+10,type:'errou a casa do pulo'}]),hint:'Descubra de quanto em quanto a fila pula.',explain:`A fila pula de ${st} em ${st}. Depois do ${a} vem ${r}.`}}),
  p100Mais:comoNum(()=>{const l=nv('Contar de 10 e de 100');const {n}=num3('Contar de 10 e de 100');const st=l===1?100:pick([10,100]),mais=n+st<=999&&Math.random()<.6,r=mais?n+st:n-st;if(r<0||r>999)return GEN.p100Seq();
    return{skill:'Contar de 10 e de 100',text:`Quanto é ${n} ${mais?'mais':'menos'} ${st}?`,visual:`<div class="big" style="font-size:40px">${n} ${mais?'+':'−'} ${st}</div>`,desc:`${n}${mais?'+':'-'}${st}`,
    options:opts(r,[{v:mais?n+1:n-1,type:'mudou a unidade'},{v:mais?(st===10?n+100:n+10):(st===10?n-100:n-10),type:'errou a casa do pulo'},{v:mais?n-st:n+st,type:mais?'subtraiu em vez de somar':'somou em vez de subtrair'}]),
    hint:st===10?'Mais ou menos 10: só a dezena muda (cuidado quando ela passa do 9).':'Mais ou menos 100: só a centena muda.',explain:`${n} ${mais?'+':'−'} ${st} = ${r}.`}}),
  /* Somar e subtrair com centenas */
  soma3:comoNum(()=>{const l=nv('Somar com centenas');let a,b;do{if(l===1){a=rnd(100,200);b=rnd(10,99)+100*rnd(0,1)}else if(l===2){a=rnd(100,400);b=rnd(10,199)}else{a=rnd(100,600);b=rnd(50,399)}}
      while(a+b>999||(l===1&&((a%10)+(b%10)>9||(Math.floor(a/10)%10)+(Math.floor(b/10)%10)>9))||(l===2&&(Math.floor(a/10)%10)+(Math.floor(b/10)%10)>9));
    const s=a+b,ru=(a%10)+(b%10)>9;return{skill:'Somar com centenas',text:`Quanto é ${a} mais ${b}?`,visual:cols(a,b,'+'),desc:`${a} + ${b}`,
    options:opts(s,[{v:s-10,type:'esqueceu o vai um'},{v:s+100,type:'errou nas centenas'},{v:s+1,type:'errou nas unidades'},{v:a-b,type:'subtraiu em vez de somar'}]),
    hint:'Some coluna por coluna: unidades, dezenas e centenas. Se passar de 9, vai um!',explain:`Unidades, dezenas e centenas somadas uma de cada vez${ru?' (com vai um)':''}: ${a} + ${b} = ${s}.`}}),
  sub3:comoNum(()=>{const l=nv('Subtrair com centenas');let a,b;do{if(l===1){a=rnd(150,300);b=rnd(10,140)}else if(l===2){a=rnd(200,600);b=rnd(10,199)}else{a=rnd(300,999);b=rnd(50,299)}}
      while(b>=a||(l===1&&((a%10)<(b%10)||(Math.floor(a/10)%10)<(Math.floor(b/10)%10)))||(l===2&&(Math.floor(a/10)%10)<(Math.floor(b/10)%10)));
    const r=a-b,emp=(a%10)<(b%10);return{skill:'Subtrair com centenas',text:`Quanto é ${a} menos ${b}?`,visual:cols(a,b,'−'),desc:`${a} − ${b}`,
    options:opts(r,[{v:r+10,type:'esqueceu de tirar a dezena emprestada'},{v:a+b,type:'somou em vez de subtrair'},{v:r-100,type:'errou nas centenas'},{v:r+1,type:'errou nas unidades'}]),
    hint:'Tire coluna por coluna: unidades, dezenas e centenas. Se em cima tiver menos, pegue 10 emprestado.',explain:`Tirando unidades, dezenas e centenas${emp?' (com empréstimo)':''}: ${a} − ${b} = ${r}.`}}),
  prob3:comoNum(()=>{const l=nv('Problemas com centenas'),[t,op,coisa]=pick(PROB3);let a,b;
    if(op==='+'){do{a=rnd(100,l===1?250:l===2?450:650);b=rnd(l===1?10:50,l===1?140:300)}while(a+b>999||(l===1&&(a%10)+(b%10)>9))}else{do{a=rnd(l===1?150:200,l===1?300:l===2?600:999);b=rnd(10,l===1?120:250)}while(b>=a||(l===1&&(a%10)<(b%10)))}
    const r=op==='+'?a+b:a-b;return{skill:'Problemas com centenas',text:t.replace('{a}',a).replace('{b}',b),visual:`<div class="big" style="font-size:30px">${a} ${op==='+'?'+':'−'} ${b} = ?</div>`,desc:`${coisa} ${a}${op}${b}`,
    options:opts(r,[{v:op==='+'?a-b:a+b,type:op==='+'?'subtraiu em vez de somar':'somou em vez de subtrair'},{v:op==='+'?r-10:r+10,type:op==='+'?'esqueceu o vai um':'esqueceu de tirar a dezena emprestada'},{v:r+100,type:'errou nas centenas'}]),
    hint:'Ganhou, chegou ou juntou: conta de mais. Perdeu, vendeu ou faltou: conta de menos.',explain:`É uma conta de ${op==='+'?'mais':'menos'}: ${a} ${op==='+'?'+':'−'} ${b} = ${r} ${coisa}.`}}),
});
MAT_LESSONS.push(
  {id:'centenas',titulo:'Centenas: contando até 1000',icone:'💯',bncc:'EF02MA01/04',
   slides:[{t:'Lembra? 10 cubinhos formam uma barra de 10, a dezena. E 10 barras juntas formam uma placa de 100: a CENTENA!',v:`<div class="blocks">${rep('<div class="ten">'+rep('<i></i>',10)+'</div>',10)}</div><div class="big" style="font-size:30px">= ${PLACA.replace('<div ','<div style="display:inline-block;vertical-align:middle" ')}</div>`},
    {t:'O número 347 tem 3 placas (300), 4 barras (40) e 7 cubinhos (7). As casas são: centenas, dezenas e unidades.',v:centenasHTML(3,4,7)+'<div class="big" style="font-size:34px">C D U<br>3 4 7</div>'},
    {t:'Com 10 placas de 100 chegamos ao 1000: mil! O zero guarda a casa vazia: em 405 não há dezenas.',v:'<div class="big" style="font-size:34px">10 × 💯 = 1000<br>405 = 4 centenas, 0 dezenas, 5 unidades</div>'}],
   practice:['cenBlocos','cenQuantas','cenValor','cenBlocos','cenEscrita','cenValor'],quiz:['cenBlocos','cenValor','cenQuantas','cenEscrita','cenBlocos']},
  {id:'decompor',titulo:'Compor e decompor números',icone:'🧱',bncc:'EF02MA04',
   slides:[{t:'Decompor é separar o número nas suas casas. 528 é 500 + 20 + 8.',v:'<div class="big" style="font-size:36px">528 = 500 + 20 + 8</div>'},
    {t:'Compor é o contrário: juntar as partes. 300 + 60 + 4 forma 364.',v:'<div class="big" style="font-size:36px">300 + 60 + 4 = 364</div>'}],
   practice:['decSoma','decEscolhe','decFalta','decSoma','decEscolhe','decFalta'],quiz:['decEscolhe','decSoma','decFalta','decEscolhe','decSoma']},
  {id:'comparar-1000',titulo:'Maior ou menor até 1000',icone:'⚖️',bncc:'EF02MA01',
   slides:[{t:'Para comparar números grandes, olhe primeiro as CENTENAS. Quem tem mais centenas é maior: 412 é maior que 389.',v:'<div class="big" style="font-size:36px"><b style="color:var(--pri)">4</b>12 &gt; <b style="color:var(--pri)">3</b>89</div>'},
    {t:'Se as centenas forem iguais, compare as dezenas. Se ainda forem iguais, compare as unidades.',v:'<div class="big" style="font-size:36px">2<b style="color:var(--pri)">7</b>5 &gt; 2<b style="color:var(--pri)">5</b>9</div>'}],
   practice:['cmp3Maior','cmp3Frase','cmp3Ordem','cmp3Maior','cmp3Frase','cmp3Ordem'],quiz:['cmp3Maior','cmp3Ordem','cmp3Frase','cmp3Maior','cmp3Ordem']},
  {id:'pular-100',titulo:'Contar de 10 em 10 e de 100 em 100',icone:'🦘',bncc:'EF02MA09/10',
   slides:[{t:'De 100 em 100, só a centena muda: 100, 200, 300, 400...',v:numline([100,200,300,400,500])},
    {t:'De 10 em 10, a dezena muda: 230, 240, 250. Quando a dezena passa do 9, a centena sobe: 280, 290, 300!',v:numline([270,280,290,300,310],3)}],
   practice:['p100Seq','p100Falta','p100Mais','p100Seq','p100Falta','p100Mais'],quiz:['p100Seq','p100Mais','p100Falta','p100Seq','p100Mais']},
  {id:'conta-centenas',titulo:'Somar e subtrair com centenas',icone:'➕',bncc:'EF02MA05/06',
   slides:[{t:'Para somar números grandes, arme a conta: unidades embaixo de unidades, dezenas embaixo de dezenas, centenas embaixo de centenas.',v:cols(243,125,'+',368)},
    {t:'Comece sempre pelas unidades. Se a soma passar de 9, junte 10 e leve 1 para a casa da esquerda: é o vai um.',v:cols(156,27,'+',183)},
    {t:'Na conta de menos, se em cima tiver menos, pegue 10 emprestado da casa vizinha.',v:cols(352,128,'−',224)}],
   practice:['soma3','sub3','soma3','sub3','soma3','sub3'],quiz:['soma3','sub3','soma3','sub3','soma3']},
  {id:'problemas-centenas',titulo:'Problemas com números grandes',icone:'🧮',bncc:'EF02MA06',
   slides:[{t:'Leia o problema com calma. Alguém ganhou, chegou ou juntou? Conta de MAIS. Perdeu, vendeu ou faltou? Conta de MENOS.',v:'<div class="emo" style="font-size:52px">📖 🤔 ➕➖</div>'},
    {t:'Depois arme a conta com as casas certinhas e confira o resultado: ele faz sentido?',v:cols(245,130,'+',375)}],
   practice:['prob3','prob3','prob3','prob3','prob3','prob3'],quiz:['prob3','prob3','prob3','prob3','prob3']},
);
/* ================= LOTE 16 · 30/11/2026 · Escrita no caderno (escrita.js) =================
   Ela escreve à mão; o app orienta e o papai confere e aprova na área dos pais.
   tipo: 'copia' (modelo = palavras para copiar), 'ditado' (ditado = o que a voz lê; NÃO aparece para ela) ou 'producao' (modelo = exemplo curto).
   Campos: id (único e fixo), titulo, icone, bncc, tipo, pede, passos[], modelo, ditado[], confira[] (checklist dela e do papai). */
const ESCRITA=[
  {id:'esc-copia-1',titulo:'Letra caprichada: copiar palavras',icone:'✏️',bncc:'EF02LP07',tipo:'copia',pede:'Copie no caderno as 6 palavras abaixo, com letra bem caprichada.',
   modelo:['janela','girafa','sorvete','bicicleta','abacaxi','tartaruga'],
   passos:['Escreva a data no alto da página.','Copie uma palavra em cada linha.','Escreva devagar, letra por letra, olhando a palavra na tela.','No fim, leia em voz alta o que você escreveu.'],
   confira:['Copiei as 6 palavras','Não faltou nenhuma letra','As letras ficaram em cima da linha']},
  {id:'esc-ditado-1',titulo:'Ditado de palavras',icone:'🎧',bncc:'EF02LP04',tipo:'ditado',pede:'Toque em cada botão, ouça a palavra e escreva no caderno.',
   ditado:['bola','casa','pato','dado','sapo','vela','mesa','foca'],
   passos:['Escreva a data e a palavra DITADO.','Numere as linhas de 1 a 8.','Toque no botão, ouça bem e escreva. Pode ouvir de novo!','Fale a palavra baixinho, pedacinho por pedacinho, enquanto escreve.'],
   confira:['Escrevi as 8 palavras','Toda sílaba tem uma vogal','Li de novo cada palavra']},
  {id:'esc-frases-1',titulo:'Frases com letra maiúscula e ponto',icone:'🐶',bncc:'EF02LP01/09',tipo:'producao',pede:'Escreva 3 frases sobre o seu animal favorito.',
   modelo:'O gato gosta de dormir no sol. Ele tem o pelo macio.',
   passos:['Pense no animal: como ele é? O que ele faz?','Comece cada frase com letra maiúscula.','Deixe um espacinho entre as palavras.','Termine cada frase com ponto final.'],
   confira:['Escrevi 3 frases','Cada frase começa com letra maiúscula','Cada frase termina com ponto','Deixei espaço entre as palavras']},
  {id:'esc-lista-1',titulo:'Lista de piquenique',icone:'🧺',bncc:'EF02LP16',tipo:'producao',pede:'Escreva uma lista com 6 coisas para levar num piquenique.',
   modelo:'Lista do piquenique:\n1. toalha\n2. suco\n3. ...',
   passos:['Escreva o título: Lista do piquenique.','Coloque um número antes de cada item.','Escreva um item em cada linha.'],
   confira:['Tem título','Tem 6 itens numerados','Um item em cada linha']},
  {id:'esc-ditado-2',titulo:'Ditado com NH, LH e CH',icone:'🐣',bncc:'EF02LP01/04',tipo:'ditado',pede:'Ouça cada palavra e escreva. Atenção aos sons de NH, LH e CH!',
   ditado:['ninho','palha','chuva','galinha','molho','chave','banho','olho'],
   passos:['Numere as linhas de 1 a 8.','Ouça a palavra quantas vezes precisar.','Pense: esse som é de NH (ninho), LH (folha) ou CH (chuva)?'],
   confira:['Escrevi as 8 palavras','Usei NH, LH ou CH onde precisava','Li de novo cada palavra']},
  {id:'esc-pergunta-1',titulo:'Perguntas e exclamações',icone:'❓',bncc:'EF02LP09',tipo:'producao',pede:'Escreva 2 perguntas para fazer a alguém da família e 2 frases de alegria ou surpresa.',
   modelo:'Qual é a sua comida favorita?\nQue dia lindo!',
   passos:['Pense em 2 coisas que você quer perguntar.','Termine as perguntas com o ponto de interrogação (?).','Escreva 2 frases de alegria ou surpresa e termine com o ponto de exclamação (!).','Depois, faça as perguntas de verdade para a pessoa!'],
   confira:['2 perguntas com ponto de interrogação','2 frases com ponto de exclamação','Comecei cada frase com letra maiúscula']},
  {id:'esc-bilhete-1',titulo:'Bilhete para alguém da família',icone:'💌',bncc:'EF02LP13/16',tipo:'producao',pede:'Escreva um bilhete para alguém da sua família.',
   modelo:'Vovó,\nobrigada pelo bolo de ontem. Estava delicioso!\nUm beijo,\n(o seu nome)',
   passos:['Comece com o nome de quem vai receber.','Escreva a mensagem: o que você quer dizer?','Termine com uma despedida, como "Um beijo" ou "Com carinho".','Assine com o seu nome e entregue o bilhete!'],
   confira:['Tem o nome de quem recebe','Tem a mensagem','Tem despedida e assinatura']},
  {id:'esc-ditado-3',titulo:'Ditado com R e RR, S e SS',icone:'🚗',bncc:'EF02LP03',tipo:'ditado',pede:'Ouça cada palavra e escreva. O som do R e do S é forte ou fraco?',
   ditado:['carro','caro','terra','pássaro','casa','osso','rato','assado'],
   passos:['Numere as linhas de 1 a 8.','Ouça bem cada palavra.','Entre duas vogais, som forte de R é RR e som de S é SS.'],
   confira:['Escrevi as 8 palavras','Pensei no som forte ou fraco','Li de novo cada palavra']},
  {id:'esc-cursiva-1',titulo:'Letra cursiva',icone:'✍️',bncc:'EF02LP07',tipo:'copia',pede:'Copie cada palavra duas vezes: uma em letra de forma e outra em letra cursiva (letra de mão).',
   modelo:['amor','bala','casa','dedo','uva','sol'],
   passos:['Escreva a palavra em letra de forma.','Ao lado, escreva a mesma palavra em letra cursiva, ligando as letras.','Se precisar, peça para um adulto mostrar como se faz cada letra cursiva.'],
   confira:['Copiei as 6 palavras','Escrevi em letra de forma e em letra cursiva','As letras cursivas ficaram ligadas']},
  {id:'esc-relato-1',titulo:'Relato: meu fim de semana',icone:'📅',bncc:'EF02LP14/17',tipo:'producao',pede:'Conte por escrito o que você fez no fim de semana, em 4 frases.',
   modelo:'No sábado, fui ao parque. Depois, tomei sorvete. No domingo, visitei a vovó. À noite, li um livro.',
   passos:['Pense no que aconteceu primeiro, depois e por último.','Use palavras de tempo: primeiro, depois, no sábado, no domingo, à noite.','Comece as frases com letra maiúscula e termine com ponto.'],
   confira:['Escrevi 4 frases','Usei palavras de tempo','Os fatos estão na ordem certa']},
  {id:'esc-ditado-4',titulo:'Ditado com M, N e til',icone:'🍬',bncc:'EF02LP05',tipo:'ditado',pede:'Ouça cada palavra e escreva. Atenção aos sons nasais!',
   ditado:['campo','bombom','lâmpada','tambor','limpo','pão','mãe','ponte'],
   passos:['Numere as linhas de 1 a 8.','Antes de P e de B, use M.','Lembre do til (~) em palavras como pão e mãe.'],
   confira:['Escrevi as 8 palavras','Usei M antes de P e B','Não esqueci o til']},
  {id:'esc-receita-1',titulo:'Receita de sanduíche',icone:'🥪',bncc:'EF02LP16',tipo:'producao',pede:'Escreva a receita do seu sanduíche favorito.',
   modelo:'Sanduíche de queijo\nIngredientes:\n- 2 fatias de pão\n- 1 fatia de queijo\nModo de fazer:\n1. Coloque o queijo no pão.\n2. ...',
   passos:['Escreva o nome da receita.','Escreva os ingredientes, um em cada linha.','Escreva o modo de fazer, com os passos numerados.'],
   confira:['Tem o título','Tem a lista de ingredientes','Tem o modo de fazer com passos numerados']},
  {id:'esc-ditado-5',titulo:'Ditado de frases',icone:'🗣️',bncc:'EF02LP08',tipo:'ditado',pede:'Ouça cada frase e escreva no caderno, separando bem as palavras.',
   ditado:['O gato bebe leite.','A menina pula corda.','Hoje vai chover.','Eu gosto de ler livros.'],
   passos:['Numere as linhas de 1 a 4.','Ouça a frase inteira antes de começar.','Deixe um espaço entre uma palavra e outra.','Comece com letra maiúscula e termine com ponto.'],
   confira:['Escrevi as 4 frases','Separei as palavras com espaço','Maiúscula no começo e ponto no fim']},
  {id:'esc-convite-1',titulo:'Convite de aniversário',icone:'🎉',bncc:'EF02LP16',tipo:'producao',pede:'Faça um convite para uma festa de aniversário. Pode ser uma festa de mentirinha!',
   modelo:'Convite\nVenha à festa do Ursinho!\nDia: 10 de maio\nHora: 4 da tarde\nLugar: na minha casa',
   passos:['Escreva para quem é o convite.','Diga de quem é a festa.','Escreva o dia, a hora e o lugar.','Assine e enfeite com um desenho.'],
   confira:['Tem o dia','Tem a hora','Tem o lugar','Tem quem convida']},
  {id:'esc-relato-exp-1',titulo:'Relato do experimento',icone:'🌱',bncc:'EF02LP22/24',tipo:'producao',pede:'Escreva o que aconteceu em um experimento que você fez (como o do feijão).',
   modelo:'O feijão que acorda\nUsei: copinho, algodão e feijão.\nFiz: molhei o algodão todo dia.\nAconteceu: o feijão abriu e nasceu uma raiz!',
   passos:['Escreva o nome do experimento.','O que você usou? Escreva os materiais.','O que você fez? Escreva os passos.','O que aconteceu no fim?'],
   confira:['Tem o nome','Tem os materiais','Tem o que aconteceu']},
  {id:'esc-fabula-1',titulo:'Recontar uma fábula',icone:'🐢',bncc:'EF02LP27',tipo:'producao',pede:'Peça para alguém ler ou contar a fábula "A lebre e a tartaruga". Depois, escreva a história com as suas palavras.',
   modelo:'Começo: quem eram os personagens?\nMeio: o que aconteceu?\nFim: como terminou?',
   passos:['Ouça a história com atenção.','Escreva o começo: quem eram os personagens?','Escreva o meio: o que aconteceu na corrida?','Escreva o fim: quem ganhou e por quê?'],
   confira:['Tem começo, meio e fim','Os personagens aparecem','Usei letra maiúscula e ponto']},
  {id:'esc-cartaz-1',titulo:'Cartaz: cuide da natureza',icone:'🌳',bncc:'EF02LP18',tipo:'producao',pede:'Faça um cartaz pedindo para as pessoas cuidarem da natureza.',
   modelo:'NÃO JOGUE LIXO NO CHÃO!\nLugar de lixo é no lixo.',
   passos:['Escreva um título grande e chamativo.','Escreva uma frase curta com o pedido.','Faça um desenho bem bonito.'],
   confira:['Tem título grande','Tem uma frase com o pedido','Tem desenho']},
  {id:'esc-noticia-1',titulo:'Notícia: aconteceu lá em casa',icone:'📰',bncc:'EF02LP19',tipo:'producao',pede:'Escreva uma notícia curtinha sobre algo que aconteceu na sua casa.',
   modelo:'GATO SOBE NA ÁRVORE\nOntem à tarde, o gato da vizinha subiu na mangueira. Ele só desceu com ajuda.',
   passos:['Invente um título para a notícia.','Conte o que aconteceu, quando e onde.','Conte quem estava lá.'],
   confira:['Tem título','Diz o que aconteceu','Diz quando e onde']},
];
/* ================= LOTE 17 · 30/11/2026 · Slides animados (anima.js) =================
   Um slide com v:'<div class="anim" data-anim="..."></div>' vira animação. Veja os tipos no começo de anima.js. */
{const L=[...MAT_LESSONS],ach=id=>L.find(l=>l.id===id),poe=(id,i,sl)=>{const l=ach(id);if(l)l.slides.splice(Math.min(i,l.slides.length),0,sl)},anim=(t,d)=>`<div class="anim" data-anim="${t}"${Object.entries(d||{}).map(([k,v])=>` data-${k}="${v}"`).join('')}></div>`;
  poe('dez-uni',1,{t:'Olhe: 10 cubinhos se juntam e formam uma barra. A barra de 10 é uma DEZENA!',v:anim('cubos10')});
  const c=ach('centenas');if(c)c.slides[0].v=anim('centena');
  poe('reta',1,{t:'O sapinho começa no 4 e pula 3 casas para a frente: 5, 6, 7. Então 4 mais 3 é 7!',v:anim('sapo',{a:4,b:3})});
  poe('antes-depois-sapo',1,{t:'Para achar quem vem DEPOIS, o sapinho pula uma casa para a frente: depois do 8 vem o 9.',v:anim('sapo',{a:8,b:1})});
  poe('soma',1,{t:'Somar é andar para a frente na reta: 3 mais 4. O sapinho sai do 3 e pula 4 vezes. Chega no 7!',v:anim('sapo',{a:3,b:4})});
  poe('sub',1,{t:'Subtrair é voltar na reta: 9 menos 3. O sapinho sai do 9 e pula 3 vezes para trás. Chega no 6!',v:anim('sapo',{a:9,b:-3})});
  poe('relogio',1,{t:'O ponteiro grande dá a volta inteira em uma hora. No 12 é hora certa; no 6 é meia hora.',v:anim('relogio',{seq:'3:00,3:30,8:00,8:30'})});}
/* ================= LOTE 18 · 03/12/2026 · Dicas do dia da Lumi (robo.js) =================
   Usadas quando não há habilidade para melhorar: dicas de estudo e desafios rápidos fora da tela. "@n" vira ", <nome>". Pode acrescentar mais. */
const LUMI_DICAS_DIA=[
  'Dica de estudo: quando errar, leia a explicação com calma. É errando e entendendo que a cabeça aprende@n! 🧠',
  'Desafio fora da tela: conte quantas janelas tem na sua casa. Depois conte de novo, de 2 em 2! 🪟',
  'Dica de estudo: antes de responder, leia a pergunta duas vezes. Muita resposta errada vem da pressa! 🐢',
  'Desafio fora da tela: escolha um objeto da casa e descubra se ele é feito de madeira, metal, vidro ou plástico. 🔍',
  'Dica de estudo: explique para alguém da família o que você aprendeu hoje. Quem ensina aprende duas vezes@n! 👩‍🏫',
  'Desafio fora da tela: olhe o relógio da casa agora e diga que horas são. Depois confira com um adulto! 🕒',
  'Dica de estudo: beber água e dormir bem ajudam o cérebro a guardar o que você estudou. 💧😴',
  'Desafio fora da tela: invente uma rima com o seu nome ou com o nome de um bicho. 🎵',
  'Dica de estudo: se ficar difícil, respire fundo três vezes e tente de novo. Você consegue@n! 🌬️',
  'Desafio fora da tela: procure em casa 3 coisas que começam com a letra M. 🔤',
  'Dica de estudo: use os dedos ou desenhe bolinhas para conferir uma conta. Os bons matemáticos conferem! ✍️',
  'Desafio fora da tela: some a idade de duas pessoas da sua família. Quanto dá? ➕',
  'Dica de estudo: ler um pouquinho todo dia deixa você mais rápida para entender as perguntas. 📚',
  'Desafio fora da tela: observe o céu hoje. Tem nuvens? Dá para ver a Lua ou o Sol? Conte para o papai! ☁️',
  'Dica de estudo: quando acertar, pense no porquê. Saber o porquê faz você acertar de novo amanhã! 💡',
  'Desafio fora da tela: arrume seus brinquedos em grupos de 5 e conte de 5 em 5. 🧸',
  'Dica de estudo: estude num lugar calmo, sem televisão ligada. A cabeça presta mais atenção@n. 🤫',
  'Desafio fora da tela: escreva num papel a lista do que você quer fazer amanhã. 📝',
  'Dica de estudo: errou a mesma coisa duas vezes? Peça para um adulto te mostrar outro jeito de pensar. 🤝',
  'Desafio fora da tela: no próximo lanche, divida algo em duas partes iguais. Cada parte é a metade! 🍎',
  'Dica de estudo: um pouquinho todo dia vale mais do que muito de uma vez só@n. 🌱',
  'Desafio fora da tela: ache em casa uma coisa maior que você e uma menor que a sua mão. 📏',
  'Dica de estudo: ficou com dúvida numa palavra? Pergunte o que ela quer dizer. Palavra nova é tesouro! 💎',
  'Desafio fora da tela: conte de 10 em 10 até 100 enquanto pula num pé só! 🦘',
  'Dica de estudo: depois de terminar, confira a sua resposta. Conferir é coisa de quem é caprichosa@n! ✅',
  'Desafio fora da tela: diga 3 palavras que rimam com "pão". 🍞',
  'Dica de estudo: seu cérebro é como um músculo: quanto mais você treina, mais forte ele fica! 💪',
  'Desafio fora da tela: descubra que dia da semana vai ser daqui a 3 dias. 📅',
  'Dica de estudo: agradeça a quem te ajuda a estudar. Um obrigado deixa todo mundo feliz@n! 💖',
  'Desafio fora da tela: escolha uma moeda e descubra quantas dela formam 1 real. 🪙',
];
/* ================= LOTE 19 · 06/12/2026 · materiais da natureza e fabricados, de onde vem o dinheiro, reforços (problemas de tirar, repetição, deuses e povos antigos), bancos ampliados ================= */
/* ---- Ciências: do que são feitos os objetos (EF02CI01) ---- */
Object.assign(GEN,{
  matOrigem:bk('De onde vêm os materiais','confundiu de onde vem o material',[
    ['A madeira vem...','Das árvores',['Das pedras','Do mar'],'🌳','A madeira é tirada do tronco das árvores.'],
    ['O vidro é feito com...','Areia derretida no fogo',['Folhas secas','Leite'],'🏖️','A areia é aquecida num fogo muito forte, derrete e vira vidro.'],
    ['A lã do casaco vem...','Do pelo da ovelha',['Das penas da galinha','Do tronco da árvore'],'🐑','A ovelha tem o pelo cortado, sem machucar, e ele vira fio de lã.'],
    ['O plástico é feito, quase sempre, a partir do...','Petróleo',['Algodão','Mel'],'🛢️','O plástico é fabricado com o petróleo, um óleo que fica bem fundo na terra.'],
    ['O algodão da camiseta vem...','De uma planta',['De um peixe','De uma pedra'],'👕','O algodão nasce numa planta, como uma bolinha branca e fofa.'],
    ['O papelão da caixa vem...','Da madeira das árvores',['Do petróleo','Da areia'],'📦','O papelão é feito com a madeira das árvores, bem moída.'],
    ['Os metais, como o ferro, são tirados...','De pedras do chão, nas minas',['Das folhas das plantas','Do leite da vaca'],'⛏️','Os metais estão misturados em pedras. As pessoas tiram essas pedras das minas.'],
    ['A borracha natural vem...','Do líquido de uma árvore, a seringueira',['Da areia da praia','Do pelo do gato'],'🌳','A seringueira solta um líquido branco, o látex, que vira borracha.'],
    ['Qual destes materiais vem direto da natureza, sem fábrica?','Pedra',['Plástico','Vidro'],'🪨','A pedra já está pronta na natureza. Plástico e vidro são fabricados.'],
    ['Qual destes materiais é fabricado pelas pessoas?','Plástico',['Madeira','Pedra'],'🏭','O plástico não existe na natureza: ele é feito na fábrica.'],
    ['O fio da seda é feito por...','Uma lagarta, o bicho-da-seda',['Uma aranha do jardim','Um peixe do mar'],'🐛','O bicho-da-seda faz um casulo com um fio fininho, e esse fio vira tecido.'],
    ['O barro para fazer vasos e tijolos vem...','Da terra molhada',['Das nuvens','Do plástico'],'🏺','O barro é terra misturada com água. Depois de ir ao forno, fica duro.'],
    ['O couro de um sapato vem...','Da pele de animais',['Da areia','Do vidro'],'👞','O couro é feito com a pele de animais, como o boi.']]),
  matJeito:bk('Propriedades dos materiais','confundiu as propriedades dos materiais',[
    ['Transparente é o material que...','Deixa ver o outro lado',['Estica muito','Faz barulho'],'🔍','Pelo material transparente, como o vidro, a luz passa e a gente vê através.'],
    ['Opaco é o material que...','Não deixa a luz passar',['Deixa ver através','Estica muito'],'🧱','A parede é opaca: a luz não atravessa e não dá para ver o outro lado.'],
    ['Qual destes é flexível, dobra sem quebrar?','Uma folha de papel',['Um prato de vidro','Um tijolo'],'📄','O papel dobra sem quebrar: é flexível.'],
    ['Qual destes é frágil, quebra fácil?','Um copo de vidro',['Uma bola de borracha','Uma meia'],'🥛','O vidro é frágil: se cair, pode quebrar.'],
    ['Qual material é bom para fazer uma janela?','Vidro',['Madeira','Tecido'],'🪟','A janela de vidro deixa a luz entrar e a gente ver lá fora.'],
    ['Qual material é bom para fazer um travesseiro?','Tecido com espuma',['Metal','Pedra'],'🛏️','O travesseiro precisa ser macio: tecido com espuma ou algodão.'],
    ['Por que a bola de futebol não é feita de vidro?','Porque precisa quicar sem quebrar',['Porque precisa ser transparente','Porque precisa pesar muito'],'⚽','A bola é chutada e quica. Vidro quebraria!'],
    ['A bota de chuva é de borracha porque...','Não deixa a água entrar',['Esquenta no fogo','Deixa a luz passar'],'🥾','A borracha é impermeável: o pé fica sequinho.'],
    ['Qual colher esquenta mais rápido na sopa quente?','A colher de metal',['A colher de madeira','A colher de plástico'],'🥄','O metal passa o calor bem rápido. A madeira e o plástico esquentam devagar.'],
    ['Qual destes é duro e resistente, bom para construir casas?','Tijolo',['Papel','Algodão'],'🏠','O tijolo é duro e aguenta peso. Por isso serve para construir paredes.'],
    ['Por que a capa de chuva não é feita de papel?','Porque o papel molha e rasga',['Porque o papel é pesado demais','Porque o papel é de metal'],'☔','O papel chupa a água e rasga. A capa de chuva precisa ser impermeável.'],
    ['O que acontece com o elástico quando soltamos, depois de esticar?','Volta ao tamanho de antes',['Fica esticado para sempre','Quebra como vidro'],'➰','A borracha do elástico é elástica: estica e depois volta.']]),
});
CIE_LESSONS.push(
  {id:'materiais-origem',titulo:'Do que são feitos os objetos',icone:'🧶',bncc:'EF02CI01',
   slides:[{t:'Alguns materiais vêm direto da natureza: a madeira vem das árvores, a lã vem da ovelha e a pedra vem do chão.',v:'<div class="emo" style="font-size:56px">🌳 🐑 🪨</div><div class="cap">madeira · lã · pedra</div>'},
    {t:'Outros materiais são fabricados pelas pessoas. O vidro é feito com areia derretida no fogo, e o plástico é feito com petróleo.',v:'<div class="emo" style="font-size:52px">🏖️🔥 → 🥛</div><div class="cap">areia + fogo = vidro</div>'},
    {t:'Cada material tem um jeito: transparente ou opaco, duro ou mole, que dobra, que estica ou que quebra. Por isso escolhemos o material certo para cada objeto.',v:'<div class="emo" style="font-size:52px">🪟 📄 ➰ 🧱</div>'}],
   practice:['matOrigem','matJeito','matObj','matOrigem','matJeito','matOrigem'],quiz:['matJeito','matOrigem','matObj','matJeito','matOrigem']});

/* ---- Dinheiro: de onde vem o dinheiro ---- */
Object.assign(GEN,{
  trabDinheiro:bk('Trabalho e dinheiro','confundiu de onde vem o dinheiro',[
    ['De onde vem o dinheiro que a família usa?','Do trabalho das pessoas',['Nasce nas árvores','Aparece sozinho na carteira'],'👷','Os adultos ganham dinheiro trabalhando.'],
    ['O que é salário?','O dinheiro que a pessoa recebe pelo trabalho',['Um tipo de salada','Uma moeda de chocolate'],'💵','Salário é o pagamento que a pessoa recebe por trabalhar.'],
    ['O padeiro ganha dinheiro...','Fazendo e vendendo pães',['Dormindo o dia todo','Jogando videogame'],'🥖','O padeiro trabalha fazendo pães, e as pessoas pagam para comprar.'],
    ['O caixa eletrônico do banco dá dinheiro de graça?','Não, ele entrega o dinheiro que a pessoa guardou no banco',['Sim, para quem apertar os botões','Sim, toda segunda-feira'],'🏧','O caixa só entrega o dinheiro que a pessoa ganhou e guardou na conta dela.'],
    ['O cartão do papai tem dinheiro que nunca acaba?','Não, ele usa o dinheiro que o papai ganhou trabalhando',['Sim, nunca acaba','Sim, se for colorido'],'💳','O cartão gasta o dinheiro do trabalho. Quando acaba, acabou.'],
    ['Por que apagamos a luz quando saímos do quarto?','Para não gastar dinheiro à toa na conta de luz',['Para a lâmpada descansar','Para o quarto crescer'],'💡','A luz acesa sem ninguém gasta energia, e a família paga a conta de luz.'],
    ['O agricultor ganha dinheiro...','Vendendo o que planta e colhe',['Pintando quadros','Consertando carros'],'🌽','O agricultor planta, colhe e vende os alimentos.'],
    ['Esforço quer dizer...','Fazer com vontade, mesmo quando é difícil',['Desistir no primeiro erro','Fazer tudo correndo, de qualquer jeito'],'💪','Quem se esforça continua tentando até conseguir.'],
    ['Uma criança pode ganhar um dinheirinho...','Fazendo uma tarefa extra combinada com os pais',['Pegando da bolsa sem pedir','Chorando na loja'],'🧹','Uma tarefa extra combinada é um jeito honesto de ganhar um dinheirinho.'],
    ['Todo trabalho honesto é importante?','Sim, cada trabalho ajuda outras pessoas',['Não, só os trabalhos famosos','Não, só quem trabalha em escritório'],'🤝','O gari, a professora, o médico: todos ajudam a cidade a funcionar.'],
    ['Com o dinheiro do trabalho, a família paga...','A casa, a comida, a luz e a água',['Só brinquedos','Nada, tudo é de graça'],'🏠','Quase tudo o que usamos em casa é pago com o dinheiro do trabalho.'],
    ['Se a gente quebra um brinquedo por descuido...','Precisa de dinheiro do trabalho para comprar outro',['Ele se conserta sozinho','Chega outro de graça'],'🧸','Cuidar bem das coisas é cuidar do trabalho de quem pagou por elas.'],
    ['Desperdiçar é...','Usar mais do que precisa e jogar fora',['Guardar no pote','Dividir com o irmão'],'🗑️','Desperdiçar comida, água ou luz é jogar fora o dinheiro do trabalho.']]),
  trabConta:comoNum(()=>{const l=nv('Ganhar e juntar'),L=l===1?10:l===2?20:30,f=rnd(1,3);
    if(f===1){const a=rnd(1,L-1),b=rnd(1,L-a),r=a+b,dias=pick([['no sábado','no domingo'],['na segunda','na terça'],['de manhã','de tarde']]);
      return{skill:'Ganhar e juntar',text:`Você vendeu desenhos para a família. Ganhou R$ ${a} ${dias[0]} e R$ ${b} ${dias[1]}. Quanto ganhou ao todo?`,visual:`<div class="emo" style="font-size:44px">🎨 🪙</div>`,desc:`trab soma ${a}+${b} ${dias[0]}`,
        options:opts(r,[{v:Math.abs(a-b),type:'subtraiu em vez de somar'},{v:Math.max(a,b),type:'esqueceu um dos dias'},{v:r+1,type:'errou a conta'}]),
        hint:'Ao todo quer dizer juntar: é conta de mais.',explain:`${a} mais ${b} dá ${r}. Ganhou R$ ${r}.`}}
    if(f===2){const k=rnd(2,Math.min(5,Math.floor(L/2))),r=2*k;
      return{skill:'Ganhar e juntar',text:`Você ganha R$ 2 por cada tarefa extra. Fez ${k} tarefas. Quanto ganhou?`,visual:`<div class="emo" style="font-size:40px">${rep('🪙🪙 ',k)}</div>`,desc:`trab tarefas ${k}`,
        options:opts(r,[{v:k,type:'contou as tarefas e não o dinheiro'},{v:r+2,type:'contou um grupo a mais'},{v:k+2,type:'errou a conta'}]),
        hint:'Cada tarefa vale 2. Conte de 2 em 2: 2, 4, 6…',explain:`${Array(k).fill(2).join(' + ')} = ${r}. Ganhou R$ ${r}.`}}
    const M=rnd(4,L),g=rnd(1,M-1),r=M-g,obj=pick(['um livro','uma bola','um jogo','uma boneca','um quebra-cabeça']);
    return{skill:'Ganhar e juntar',text:`Você quer ${obj} de R$ ${M}. Já ganhou R$ ${g} com tarefas. Quanto falta?`,visual:`<div class="emo" style="font-size:44px">🐷 🎯</div>`,desc:`trab falta ${M}-${g} ${obj}`,
      options:opts(r,[{v:M+g,type:'somou em vez de subtrair'},{v:g,type:'respondeu o que já tem'},{v:r+1,type:'errou a conta'}]),
      hint:'Quanto falta é o preço menos o que você já tem.',explain:`${M} menos ${g} dá ${r}. Faltam R$ ${r}.`}}),
});
FIN_LESSONS.push(
  {id:'trabalho-dinheiro',titulo:'De onde vem o dinheiro',icone:'👷',bncc:'Ed. financeira',
   slides:[{t:'O dinheiro não nasce em árvore! Os adultos ganham dinheiro trabalhando: o padeiro faz pão, a médica cuida das pessoas, o motorista dirige o ônibus.',v:'<div class="emo" style="font-size:52px">🥖 🩺 🚌</div>'},
    {t:'O pagamento do trabalho se chama salário. Com ele, a família paga a casa, a comida, a luz e a água. Por isso cuidamos das coisas e não desperdiçamos.',v:'<div class="emo" style="font-size:52px">🏠 🍚 💡 💧</div>'},
    {t:'Criança também pode se esforçar e ganhar um dinheirinho, com uma tarefa extra combinada com os pais. Se cada tarefa vale R$ 2, três tarefas dão 2 + 2 + 2 = R$ 6.',v:'<div class="emo" style="font-size:44px">🧹 🪙🪙 · 🧺 🪙🪙 · 🌱 🪙🪙</div>'}],
   practice:['trabDinheiro','trabConta','trabDinheiro','trabConta','trabDinheiro','trabConta'],quiz:['trabConta','trabDinheiro','trabConta','trabDinheiro','trabConta']});

/* ---- Reforço de Matemática: problemas de tirar, passo a passo (EF02MA06) ----
   Ela errou "Problemas de subtrair" (somou em vez de subtrair). Outra abordagem: primeiro decidir a conta pela palavra da história, depois contas pequenas com figuras, depois "quanto falta". */
const TIRA_VERBOS=[['perdeu','no parque'],['deu','para a prima'],['emprestou','para um colega'],['usou','num trabalho da escola'],['deixou','na casa da vovó']],
  JUNTA_VERBOS=[['ganhou','da tia'],['comprou mais','na papelaria'],['achou mais','na gaveta'],['recebeu','de presente']],
  TIRA_VIS=[['🍪','biscoitos',(n,b)=>`${cap1(n)} comeu ${b}`],['🎈','balões',(n,b)=>`${b} voaram`],['🍓','morangos',(n,b)=>`${cap1(n)} comeu ${b}`],['⭐','adesivos',(n,b)=>`${cap1(n)} deu ${b} para a amiga`],['🚗','carrinhos',(n,b)=>`${cap1(n)} emprestou ${b} para o primo`],['🐟','peixinhos de papel',(n,b)=>`${b} rasgaram`]];
Object.assign(GEN,{
  subQualConta(){const l=nv('Problemas de subtrair'),L=Math.min(LIM[l],60),n=pick(NOMES),c=pick(COISAS)[0],a=rnd(8,L),b=rnd(2,a-3),tira=Math.random()<.65,[vb,onde]=pick(tira?TIRA_VERBOS:JUNTA_VERBOS);
    const menos=`${a} − ${b}`,mais=`${a} + ${b}`,certo=tira?menos:mais;
    return{skill:'Problemas de subtrair',text:`${cap1(n)} tinha ${a} ${c} e ${vb} ${b} ${onde}. Que conta mostra com quantas ficou?`,visual:'',desc:`qual conta ${vb} ${a} ${b}`,optClass:'txt',
      options:shuffle([{v:menos,label:menos,ok:tira,type:tira?null:'subtraiu em vez de somar'},{v:mais,label:mais,ok:!tira,type:tira?'somou em vez de subtrair':null}]),
      hint:'A quantidade vai aumentar ou diminuir? Perdeu, deu, emprestou ou usou: diminui. Ganhou, comprou ou achou: aumenta.',
      explain:tira?`"${cap1(vb)}" quer dizer que saiu: ficou menos. A conta é ${menos} = ${a-b}.`:`"${cap1(vb)}" quer dizer que chegou mais: a conta é ${mais} = ${a+b}.`}},
  subTiraVer:comoNum(()=>{const l=nv('Problemas de subtrair'),n=pick(NOMES),[e,nome,frase]=pick(TIRA_VIS);let a,b;
    if(l===1){a=rnd(5,12);b=rnd(1,a-1)}else if(l===2){a=rnd(10,20);b=rnd(2,a-2)}else{const a0=rnd(2,9);a=rnd(2,Math.floor(LIM[3]/10))*10+a0;if(a>LIM[3])a=LIM[3];b=rnd(1,a%10||1)+(Math.random()<.5?10*rnd(1,Math.floor(a/10)-1):0)}
    const r=a-b;
    return{skill:'Problemas de subtrair',text:`${cap1(n)} tinha ${a} ${nome}. ${frase(n,b)}. Quantos ficaram?`,visual:a<=20?`<div class="emo">${rep(e,r)}<span class="fly">${rep(e,b)}</span></div>`:cols(a,b,'−'),desc:`tira ${nome} ${a}-${b}`,
      options:opts(r,[{v:a+b,type:'somou em vez de subtrair'},{v:b,type:'respondeu os que saíram'},{v:r+1,type:'errou a conta'}]),
      hint:'Comece com todos e tire os que saíram. Os apagadinhos já foram embora.',explain:`Tinha ${a} e saíram ${b}. ${a} menos ${b} dá ${r}. Ficaram ${r}.`}}),
  subFalta:comoNum(()=>{const l=nv('Problemas de subtrair'),L=l===1?15:l===2?30:60,n=pick(NOMES),c=pick(COISAS)[0],M=rnd(6,L),g=rnd(1,M-2),r=M-g;
    return{skill:'Problemas de subtrair',text:`${cap1(n)} quer juntar ${M} ${c}. Já tem ${g}. ${/(inhas|balas)$/.test(c)?'Quantas':'Quantos'} faltam?`,visual:M<=20?`<div class="emo">${rep('🟢',g)}${rep('⚪',r)}</div>`:cols(M,g,'−'),desc:`falta ${M}-${g} ${c}`,
      options:opts(r,[{v:M+g,type:'somou em vez de subtrair'},{v:g,type:'respondeu o que já tem'},{v:r+1,type:'errou a conta'}]),
      hint:'Quanto falta é o total que quer menos o que já tem. Você também pode contar do que tem até o total.',explain:`De ${g} até ${M} faltam ${r}: ${M} menos ${g} dá ${r}.`}}),
});
MAT_LESSONS.push(
  {id:'sub-problemas-reforco',titulo:'Reforço: problemas de tirar, passo a passo',icone:'🧺',bncc:'EF02MA06',
   slides:[{t:'Antes de fazer a conta, descubra se a quantidade aumenta ou diminui. Perdeu, deu, comeu, emprestou: diminui! É conta de MENOS.',v:'<div class="emo" style="font-size:44px">🍪🍪🍪<span class="fly">🍪🍪</span></div><div class="big" style="font-size:34px">5 − 2 = 3</div>'},
    {t:'Ganhou, comprou, achou, juntou: aumenta! É conta de MAIS. A palavra da história conta qual é a conta.',v:'<div class="big" style="font-size:30px">perdeu ➖ &nbsp; ganhou ➕</div>'},
    {t:'"Quanto falta" também é conta de menos. Quero 9 e tenho 6: conto do 6 até o 9, dá 3. Ou faço 9 − 6 = 3.',v:'<div class="emo" style="font-size:40px">🟢🟢🟢🟢🟢🟢⚪⚪⚪</div>'}],
   practice:['subQualConta','subTiraVer','subQualConta','subTiraVer','subFalta','subHist'],quiz:['subTiraVer','subQualConta','subFalta','subHist','subTiraVer']});

/* ---- Reforço de Lógica: repetição, passo a passo ----
   Ela errou "Repetição" (esqueceu de repetir, contou setas a mais ou a menos). Outra abordagem: abrir o bloco 🔁 em setas e andar numa trilha reta, antes da grade. */
const seqProg=p=>p.map(([s,n])=>rep(s,n)).join('');
const trilhaHTML=p=>'<div style="display:flex;gap:4px;justify-content:center;flex-wrap:nowrap;margin:6px auto">'+[0,1,2,3,4,5,6,7,8,9].map(i=>`<div style="display:flex;flex-direction:column;align-items:center;min-width:28px"><span style="font-size:28px;height:34px">${i===p?'🤖':''}</span><b style="display:block;width:100%;padding:6px 2px;border-radius:8px;font-size:20px;text-align:center;background:${i===p?'var(--pri)':'rgba(80,100,220,.13)'};color:${i===p?'#fff':'inherit'}">${i}</b></div>`).join('')+'</div>';
Object.assign(GEN,{
  repDesenrola(){const ks=Object.keys(SETAS),s=pick(ks),k=rnd(2,5),dois=Math.random()<.35,s2=pick(ks.filter(x=>x!==s)),prog=dois?[[s,k],[s2,rnd(2,3)]]:[[s,k]];
    const certo=seqProg(prog),uma=seqProg(prog.map(([a])=>[a,1])),ult=prog.length-1,muda=d=>seqProg(prog.map(([a,n],i)=>[a,i===ult?n+d:n]));
    let off=muda(Math.random()<.5?-1:1);if(off===uma||off===certo)off=muda(1);
    return{skill:'Repetição',text:'Qual fila de setas o robô faz com este programa?',visual:`<div class="emo" style="font-size:38px">${progTxt(prog)}</div>`,desc:`desenrola ${progTxt(prog)}`,optClass:'txt',
      options:shuffle([{v:certo,label:certo,ok:true,type:null},{v:off,label:off,ok:false,type:'contou uma seta a mais ou a menos'},{v:uma,label:uma,ok:false,type:'esqueceu de repetir a seta'}]),
      hint:'Abra o bloco: 🔁3 quer dizer escrever a seta 3 vezes. Conte nos dedos.',explain:`${prog.map(([a,n])=>`🔁${n} ${a} vira ${rep(a,n)}`).join(' e ')}. A fila é ${certo}.`}},
  repTrilha(){let p,prog,fim;
    for(;;){p=rnd(0,9);const d=pick(['➡️','⬅️']),o=d==='➡️'?'⬅️':'➡️',k=rnd(2,5);prog=Math.random()<.6?[[d,k]]:[[d,k],[o,rnd(1,k-1)]];
      fim=prog.reduce((x,[s,n])=>x+(s==='➡️'?n:-n),p);if(fim>=0&&fim<=9&&prog.every((_,i)=>{const y=prog.slice(0,i+1).reduce((x,[s,n])=>x+(s==='➡️'?n:-n),p);return y>=0&&y<=9}))break}
    const [d,k]=prog[0],sg=d==='➡️'?1:-1,umPasso=prog.reduce((x,[s])=>x+(s==='➡️'?1:-1),p),inv=prog.reduce((x,[s,n])=>x-(s==='➡️'?n:-n),p);
    const cand=[{v:umPasso,type:'esqueceu de repetir a seta'},{v:inv,type:'trocou a direção da seta'},{v:fim+1,type:'contou uma seta a mais ou a menos'},{v:fim-1,type:'contou uma seta a mais ou a menos'}].filter(c=>c.v>=0&&c.v<=9&&c.v!==fim);
    const m=new Map([[fim,null]]);for(const c of cand){if(m.size>=3)break;if(!m.has(c.v))m.set(c.v,c.type)}
    return{skill:'Repetição',text:`O robô 🤖 está no número ${p} da trilha. Onde ele para com este programa?`,visual:trilhaHTML(p)+`<div class="emo" style="font-size:36px">${progTxt(prog)}</div>`,desc:`trilha ${p} ${progTxt(prog)}`,optClass:'txt',
      options:shuffle([...m].map(([v,type])=>({v,label:String(v),ok:v===fim,type}))),
      hint:'Ponha o dedo no número do robô. A cada seta, pule uma casa e conte em voz alta.',explain:`Saindo do ${p}: ${prog.map(([s,n])=>`${n} pulo${n>1?'s':''} para ${s==='➡️'?'a direita':'a esquerda'}`).join(' e depois ')}. O robô para no ${fim}.`}},
});
LOG_LESSONS.push(
  {id:'repita-reforco',titulo:'Reforço: repetição, passo a passo',icone:'🤖',bncc:'Computação',
   slides:[{t:'🔁 quer dizer "repita". 🔁3 ➡️ é o mesmo que ➡️ ➡️ ➡️. Quando ficar difícil, abra o bloco e escreva todas as setas!',v:'<div class="emo" style="font-size:40px">🔁3 ➡️ = ➡️➡️➡️</div>'},
    {t:'Numa trilha, cada seta é um pulo. O robô está no 2 e faz 🔁3 ➡️: pula para o 3, o 4 e o 5. Ele para no 5!',v:trilhaHTML(2)+'<div class="emo" style="font-size:36px">🔁3 ➡️</div>'},
    {t:'Termine um bloco antes de começar o outro. 🔁2 ⬇️ e depois ➡️: primeiro desce duas vezes, depois anda uma para a direita.',v:'<div class="emo" style="font-size:40px">🔁2 ⬇️ ➡️ = ⬇️⬇️➡️</div>'}],
   practice:['repDesenrola','repTrilha','repDesenrola','repTrilha','repPassos','repDesenrola'],quiz:['repTrilha','repDesenrola','repRobo','repTrilha','repPassos']});

/* ---- Reforço do CC (ciclo 1, semana 3): deuses gregos e romanos e povos antigos, passo a passo ----
   Ela errou "Mitos gregos e romanos" e "Povos do Mediterrâneo". Outra abordagem: o truque dos planetas, duplas grego-romano e pistas de cada povo. Textos originais. */
const DEUSES7=DEUSES.slice(0,7),PLANETAS=['Júpiter','Marte','Vênus','Mercúrio','Netuno'];
DEUSES.push(['Deméter','Ceres','plantações e colheitas','🌾'],['Ártemis','Diana','caça e a Lua','🏹'],['Hefesto','Vulcano','fogo e ferreiros','🔨'],['Hades','Plutão','mundo debaixo da terra','🕳️']);
Object.assign(GEN,{
  deusPovo(){const d=pick(DEUSES7),rom=Math.random()<.5,nome=rom?d[1]:d[0],certo=rom?'Romano':'Grego';
    return{skill:'Mitos gregos e romanos',text:`${nome} é um nome grego ou romano?`,visual:`<div class="emo" style="font-size:52px">${d[3]}</div><div class="big" style="font-size:40px">${nome}</div>`,desc:`povo do nome ${nome}`,optClass:'txt',
      options:['Grego','Romano'].map(v=>({v,label:v==='Grego'?'🏛️ Grego':'🦅 Romano',ok:v===certo,type:v===certo?null:'confundiu os nomes gregos e romanos'})),
      hint:'Truque: os nomes romanos são nomes de planetas, como Júpiter, Marte, Vênus, Mercúrio e Netuno. Hera e Atena também são gregas.',
      explain:rom?`${d[1]} é o nome romano${PLANETAS.includes(d[1])?' (é nome de planeta!)':''}. Para os gregos, era ${d[0]}: ${d[2]}.`:`${d[0]} é o nome grego. Os romanos chamavam de ${d[1]}: ${d[2]}.`}},
  deusPar(){const d=pick(DEUSES7),fixaGr=Math.random()<.5,outros=shuffle(DEUSES7.filter(x=>x!==d)).slice(0,2),par=(g,r)=>`${g} e ${r}`;
    const ops=[{v:par(d[0],d[1]),ok:true,type:null},...outros.map(o=>({v:fixaGr?par(d[0],o[1]):par(o[0],d[1]),ok:false,type:'confundiu os nomes gregos e romanos'}))];
    return{skill:'Mitos gregos e romanos',text:'Qual dupla é do mesmo personagem, com o nome grego e o nome romano?',visual:`<div class="emo" style="font-size:52px">${d[3]}</div>`,desc:`dupla ${fixaGr?'gr':'rom'} ${d[0]}`,optClass:'txt',
      options:shuffle(ops.map(o=>({...o,label:o.v}))),hint:`Pense no símbolo ${d[3]}: de quem ele é?`,explain:`${d[0]} (grego) e ${d[1]} (romano) são o mesmo personagem: ${d[2]}.`}},
  ccPovoPista:bk('Povos do Mediterrâneo','confundiu os povos antigos',[
    ['Pista: viajavam de barco pelo Mar Mediterrâneo e vendiam tecidos cor de roxo. Que povo era?','Fenícios',['Olmecas','Egípcios'],'⛵','Os fenícios eram navegadores e comerciantes, famosos pelo tecido roxo.'],
    ['Pista: esculpiam cabeças gigantes de pedra, lá na América. Que povo era?','Olmecas',['Fenícios','Gregos'],'🗿','Os olmecas, do México antigo, fizeram as cabeças gigantes de pedra.'],
    ['Pista: contavam mitos de Zeus, Atena e Poseidon. Que povo era?','Gregos',['Olmecas','Fenícios'],'🏛️','Zeus, Atena e Poseidon são nomes dos mitos gregos.'],
    ['Pista: chamavam o rei dos deuses de Júpiter. Que povo era?','Romanos',['Gregos','Fenícios'],'🦅','Júpiter é o nome romano. Os gregos diziam Zeus.'],
    ['Pista: criaram um alfabeto com poucas letras, que os gregos aprenderam. Que povo era?','Fenícios',['Olmecas','Romanos'],'🔤','O alfabeto fenício passou para os gregos, depois para os romanos e chegou até nós.'],
    ['Pista: viviam no México antigo, há mais de 3 mil anos. Que povo era?','Olmecas',['Gregos','Fenícios'],'🌽','Os olmecas são um dos povos mais antigos da América.'],
    ['Onde ficava a Fenícia?','Na beira do Mar Mediterrâneo',['No meio da Floresta Amazônica','No Polo Norte'],'🌊','A Fenícia ficava na costa, bem pertinho do mar. Por isso eles viviam de barco.'],
    ['Em que continente viviam os olmecas?','América',['Europa','Ásia'],'🌎','Os olmecas viviam na América, no lugar que hoje é o México.'],
    ['Os fenícios tinham cidades na beira do mar, como Tiro e...','Sidom',['Londrina','Paris'],'🏙️','Tiro e Sidom eram cidades fenícias à beira do mar.'],
    ['Os gregos e os romanos contavam as mesmas histórias, mas com...','Nomes diferentes para os deuses',['Os mesmos nomes sempre','Desenhos animados'],'📖','Zeus e Júpiter, Ares e Marte: mesma história, nomes diferentes.'],
    ['Uma cabeça olmeca de pedra é...','Mais alta que um adulto',['Do tamanho de uma bolinha de gude','Feita de papel'],'🗿','Algumas cabeças olmecas são mais altas que uma pessoa grande!'],
    ['Por que os fenícios precisavam de bons barcos?','Para levar e vender mercadorias pelo mar',['Para pescar baleias no Polo Sul','Para morar embaixo da água'],'🚢','Eles levavam madeira, tecidos e vidro para vender em outros lugares.']]),
});
CC_APROF.push(
  {id:'cc-c1-s3-mundo-reforco',cc:'1|3',titulo:'Aprofunde: deuses e povos antigos, passo a passo',icone:'🪐',bncc:'CC',
   slides:[{t:'Truque dos planetas: os nomes ROMANOS dos deuses viraram nomes de planetas: Júpiter, Marte, Vênus, Mercúrio e Netuno. Se é nome de planeta, é romano!',v:'<div class="emo" style="font-size:48px">🪐</div><div class="cap">Júpiter · Marte · Vênus · Mercúrio · Netuno</div>'},
    {t:'Cada nome grego tem um par romano: Zeus e Júpiter, Hera e Juno, Ares e Marte, Afrodite e Vênus, Hermes e Mercúrio, Atena e Minerva, Poseidon e Netuno.',v:'<div class="big" style="font-size:22px;line-height:1.6">⚡ Zeus = Júpiter<br>🛡️ Ares = Marte<br>🌹 Afrodite = Vênus<br>🔱 Poseidon = Netuno</div>'},
    {t:'Uma pista para cada povo: os fenícios eram navegadores e criaram um alfabeto. Os olmecas, no México, esculpiam cabeças gigantes de pedra.',v:'<div class="emo" style="font-size:48px">⛵🔤 · 🗿</div>'}],
   practice:['deusPovo','deusPar','ccPovoPista','deusPovo','deusPar','ccPovoPista'],quiz:['deusPar','ccPovoPista','cc1s3Deuses','cc1s3Fatos','deusPovo']});

/* ---- Bancos ampliados (ela já viu metade ou mais das perguntas) ---- */
addBanco('animais',[
 ['Qual destes animais vive no Pantanal e é o maior roedor do mundo?','Capivara',['Elefante','Pinguim'],'🦫','A capivara é o maior roedor do mundo e vive perto de rios e lagoas.'],
 ['O que o beija-flor come?','O néctar das flores',['Carne','Pedrinhas'],'🌺','O beija-flor bebe o néctar, um líquido docinho das flores.'],
 ['Qual destes animais vive na água e na terra, um anfíbio?','Sapo',['Cachorro','Galinha'],'🐸','O sapo nasce na água como girino e, adulto, vive na terra e na água.'],
 ['O filhote do cavalo se chama...','Potro',['Bezerro','Pintinho'],'🐴','O filhote do cavalo é o potro.'],
 ['O filhote da ovelha se chama...','Cordeiro',['Potro','Leitão'],'🐑','O filhote da ovelha é o cordeiro.'],
 ['Qual destes animais é um réptil, com escamas?','Jacaré',['Coelho','Galinha'],'🐊','O jacaré é um réptil: tem a pele coberta de escamas duras.'],
 ['Qual destes animais é um inseto, com 6 patas?','Borboleta',['Aranha','Minhoca'],'🦋','A borboleta tem 6 patas: é inseto. A aranha tem 8 e não é inseto.'],
 ['Onde vive a onça-pintada?','Nas florestas e matas',['No fundo do mar','No Polo Norte'],'🐆','A onça-pintada vive nas florestas, matas e no Pantanal.'],
 ['O tatu se protege com...','Uma carapaça dura',['Penas coloridas','Uma tromba comprida'],'🛡️','O tatu tem uma carapaça dura nas costas, como uma armadura.'],
 ['Qual destes animais respira com pulmões, mesmo vivendo no mar?','Golfinho',['Tubarão','Sardinha'],'🐬','O golfinho é mamífero: sobe para respirar ar. Tubarão e sardinha respiram pelas brânquias.'],
 ['O que a galinha bota?','Ovos',['Leite','Mel'],'🐔','A galinha bota ovos. Leite vem da vaca e mel vem da abelha.']],'confundiu as características dos animais');
addBanco('sol',[
 ['De manhã, o Sol aparece do lado do...','Nascente (leste)',['Poente (oeste)','Fundo do mar'],'🌅','O Sol nasce do lado leste, que também chamamos de nascente.'],
 ['No fim da tarde, o Sol se põe do lado...','Poente (oeste)',['Nascente (leste)','Do meio do céu'],'🌇','O Sol se põe no oeste, o lado poente.'],
 ['Um relógio de sol mostra as horas usando...','A sombra de uma vareta',['Pilhas','Música'],'🕰️','A sombra da vareta muda de lugar durante o dia e mostra a hora.'],
 ['Por que a calçada fica quente num dia de sol?','Porque o Sol esquenta o chão',['Porque choveu','Porque é noite'],'🔥','A luz do Sol esquenta tudo o que ela toca.'],
 ['O Sol parece andar no céu, mas quem gira é...','A Terra',['O Sol em volta de nós','A Lua'],'🌍','A Terra gira como um pião. Por isso parece que o Sol anda no céu.'],
 ['De manhã cedinho, a sombra de uma árvore fica...','Comprida',['Bem curtinha','Invisível'],'🌳','Com o Sol baixinho, a sombra fica comprida. Ao meio-dia ela encolhe.'],
 ['Para brincar no sol com segurança, precisamos de...','Protetor solar, boné e água',['Casaco de lã','Um guarda-chuva fechado'],'🧢','Protetor, boné e água protegem do sol forte.'],
 ['Qual destes animais gosta de ficar no sol para se esquentar?','O lagarto',['O morcego','A coruja'],'🦎','O lagarto não esquenta o corpo sozinho. Ele toma sol para se aquecer.'],
 ['O que acontece com o gelo no sol?','Derrete',['Fica mais duro','Vira pedra'],'🧊','O calor do Sol derrete o gelo, e ele vira água.'],
 ['Quando a noite chega, a temperatura costuma...','Ficar mais fresca',['Ficar mais quente que ao meio-dia','Ficar sempre igual'],'🌙','Sem a luz do Sol, o ar vai esfriando à noite.'],
 ['Qual é a estrela mais perto da Terra?','O Sol',['A Lua','Marte'],'⭐','O Sol é a estrela mais perto de nós. A Lua e Marte não são estrelas.']],'confundiu dia, noite e sombra');
addBanco('segCasa',[
 ['A panela no fogão está com o cabo virado para fora. O que fazer?','Pedir a um adulto para virar o cabo para dentro',['Puxar o cabo','Pendurar-se no cabo'],'🍳','Cabo para fora pode ser esbarrado e a comida quente cair.'],
 ['Um fio elétrico está descascado. O que você faz?','Não encosta e avisa um adulto',['Pega para brincar','Corta com a tesoura'],'🔌','Fio descascado dá choque. Só um adulto conserta.'],
 ['Saco plástico serve para colocar na cabeça?','Não, pode sufocar',['Sim, é uma máscara','Sim, se for colorido'],'🛍️','Saco plástico na cabeça impede de respirar. Nunca faça isso.'],
 ['Por que não devemos correr com um lápis na mão?','Porque podemos cair e nos machucar',['Porque o lápis fica cansado','Porque a ponta cresce'],'✏️','Se cair, a ponta do lápis pode machucar.'],
 ['Moedas e bolinhas pequenas perto de um bebê são perigosas porque...','Ele pode engolir e se engasgar',['Ele vai ficar rico','Elas viram balas'],'👶','Bebês põem tudo na boca. Coisas pequenas engasgam.'],
 ['O que fazer se sentir cheiro de gás em casa?','Avisar um adulto e não acender nada',['Acender um fósforo para ver','Ligar o fogão'],'⚠️','Gás vazando com fogo pode explodir. Avise um adulto na hora.'],
 ['Como devemos descer a escada?','Com calma, segurando no corrimão',['Pulando degraus correndo','Escorregando de cabeça'],'🪜','Na escada, devagar e segurando no corrimão.'],
 ['Antes de ligar um aparelho na tomada, as mãos devem estar...','Secas',['Molhadas','Com sabão'],'🖐️','Água e eletricidade juntas dão choque. Mãos sempre secas.'],
 ['Brinquedos espalhados no chão podem...','Fazer alguém tropeçar e cair',['Deixar a casa mais segura','Limpar o chão'],'🧸','Guardar os brinquedos evita tombos.'],
 ['Onde os remédios devem ficar guardados?','Num lugar alto, longe das crianças',['Na caixa de brinquedos','No chão da sala'],'💊','Remédio guardado no alto evita que uma criança tome sem querer.'],
 ['Para chamar os bombeiros no Brasil, ligamos para o...','193',['100','500'],'🚒','O número dos bombeiros é 193. O da ambulância (SAMU) é 192.']],'não percebeu o perigo');
addBanco('famBank',[
 ['A filha da sua tia é a sua...','Prima',['Irmã','Avó'],'👧','Os filhos dos tios são os primos e as primas.'],
 ['O outro filho dos seus pais é o seu...','Irmão',['Primo','Tio'],'👦','Quem tem os mesmos pais que você é seu irmão ou sua irmã.'],
 ['A mãe da sua avó é a sua...','Bisavó',['Tia','Prima'],'👵','A mãe da avó é a bisavó.'],
 ['O marido da sua tia é o seu...','Tio',['Avô','Irmão'],'👨','O marido da tia também é tio.'],
 ['Para os seus avós, você é...','Neta ou neto',['Filha ou filho','Tia ou tio'],'👴','Os filhos dos filhos são os netos.'],
 ['Quem nasceu primeiro: o seu pai ou o seu avô?','O avô',['O pai','Os dois no mesmo dia'],'⏳','O avô é o pai do seu pai: nasceu muito antes.'],
 ['Uma tradição de família é...','Algo que a família faz junto há muito tempo, como um almoço especial',['Uma briga','Um brinquedo quebrado'],'🍲','Tradições passam dos avós para os pais e para os filhos.'],
 ['Em casa, as tarefas devem ser...','Divididas: cada um ajuda um pouco',['Feitas só por uma pessoa','Esquecidas'],'🧺','Dividindo as tarefas, ninguém fica cansado demais.'],
 ['Quando uma família adota uma criança, ela passa a ser...','Filha da família, com todo o amor',['Uma visita','Uma vizinha'],'💗','Filho adotivo é filho de verdade, amado do mesmo jeito.'],
 ['Os filhos dos seus filhos, um dia, serão os seus...','Netos',['Primos','Tios'],'🌳','Os filhos dos filhos são os netos. É assim que a família cresce.']],'confundiu os papéis na família');
addBanco('comBank',[
 ['Quem apaga incêndios e salva pessoas?','O bombeiro',['O padeiro','O carteiro'],'🚒','O bombeiro apaga incêndios e ajuda em acidentes.'],
 ['Quem faz o pão bem cedinho?','O padeiro',['O dentista','O pedreiro'],'🥖','O padeiro acorda cedo para o pão estar quentinho de manhã.'],
 ['Quem cuida dos animais quando ficam doentes?','O veterinário',['O motorista','O carteiro'],'🐶','O veterinário é o médico dos animais.'],
 ['Quem cuida das pessoas no hospital?','Médicos e enfermeiros',['Pedreiros','Carteiros'],'🏥','No hospital, médicos e enfermeiros cuidam da saúde.'],
 ['Quem ajuda a organizar o trânsito na rua?','O agente de trânsito',['O padeiro','A costureira'],'🚦','O agente de trânsito ajuda carros e pedestres a passarem com segurança.'],
 ['Quem conserta canos e torneiras que vazam?','O encanador',['O jardineiro','O professor'],'🚰','O encanador conserta canos, pias e torneiras.'],
 ['Quem conserta roupas e faz vestidos?','A costureira',['O bombeiro','O mecânico'],'🧵','A costureira costura e conserta roupas.'],
 ['Quem conserta carros?','O mecânico',['A costureira','O dentista'],'🔧','O mecânico conserta motores e carros.'],
 ['A biblioteca da comunidade serve para...','Ler e pegar livros emprestados',['Comprar comida','Consertar carros'],'📚','Na biblioteca, pegamos livros emprestados e depois devolvemos.'],
 ['O posto de saúde serve para...','Cuidar da saúde das pessoas do bairro',['Vender brinquedos','Guardar carros'],'🩺','No posto de saúde tomamos vacinas e passamos com o médico.']],'confundiu os trabalhos da comunidade');
addBanco('cc1s3Celula',[
 ['Qual destes é feito de células?','Um cachorro',['Uma pedra','Uma colher'],'🐕','Todo ser vivo é feito de células. Pedra e colher não são vivas.'],
 ['Uma planta também é feita de células?','Sim, todo ser vivo tem células',['Não, só os animais','Só as flores'],'🌱','Plantas, bichos e pessoas: todos são feitos de células.'],
 ['Se a célula fosse uma fábrica, a mitocôndria seria...','A máquina que dá energia',['O portão de entrada','O depósito'],'⚙️','A mitocôndria produz a energia que a célula usa.'],
 ['Se a célula fosse uma fábrica, o vacúolo seria...','O depósito que guarda coisas',['O chefe','O motor'],'🗄️','O vacúolo guarda água e outras substâncias.'],
 ['Se a célula fosse uma fábrica, o Golgi seria...','O setor que embala e entrega',['A parede de fora','O chefe'],'📦','O complexo de Golgi empacota e manda as substâncias.'],
 ['O que deixa as coisas entrarem e saírem da célula?','A membrana celular',['O núcleo','O vacúolo'],'🚪','A membrana é como uma porta com porteiro: escolhe o que entra e o que sai.'],
 ['Qual parte guarda as instruções da célula, como um livro de receitas?','O núcleo',['O vacúolo','A membrana'],'📕','O núcleo guarda as instruções e comanda a célula.'],
 ['A maioria das células é...','Tão pequena que só vemos no microscópio',['Do tamanho de uma bola','Do tamanho de uma casa'],'🔬','As células são pequeninas: precisamos do microscópio para ver.'],
 ['O citoplasma serve para...','Segurar as partes da célula, que boiam nele',['Comandar a célula','Fazer barulho'],'🟡','As partes da célula ficam boiando no citoplasma, como frutas na gelatina.'],
 ['Onde fica o núcleo?','Dentro da célula',['Fora da célula','Em cima da mesa'],'🎯','O núcleo fica lá dentro, no meio do citoplasma.']],'confundiu as partes da célula');
addBanco('cc1s3Fatos',[
 ['O Mar Morto fica num lugar...','Muito baixo, abaixo do nível do mar',['No alto de uma montanha','No Polo Sul'],'⬇️','O Mar Morto fica no lugar mais baixo de toda a terra firme do mundo.'],
 ['Quem entra no Mar Morto...','Boia com facilidade',['Afunda como pedra','Vira peixe'],'🏊','A água tem tanto sal que segura o corpo: a pessoa boia.'],
 ['O Rio Jordão corre em qual direção?','Do norte para o sul',['Do sul para o norte','Em círculo'],'🧭','O Jordão sai do norte, passa pelo Mar da Galileia e desce até o Mar Morto, no sul.'],
 ['Israel era o reino do...','Norte',['Sul','Oeste'],'🧭','Israel ficava no norte, e Judá no sul.'],
 ['Qual destes era um povo que vivia na América?','Olmecas',['Fenícios','Gregos'],'🌎','Os olmecas viviam no México. Fenícios e gregos viviam perto do Mar Mediterrâneo.'],
 ['Os gregos antigos viviam onde hoje fica a...','Grécia',['Índia','China'],'🏛️','Os gregos antigos moravam na Grécia e nas ilhas em volta.'],
 ['A cidade mais importante dos romanos era...','Roma',['Atenas','Tiro'],'🦅','Os romanos têm esse nome por causa da cidade de Roma.'],
 ['A tinta roxa famosa dos fenícios era tirada de...','Um caracol do mar',['Uma flor do deserto','Uma pedra mágica'],'🐚','Os fenícios faziam a tinta roxa com um caracol do mar. Era caríssima!'],
 ['As florestas da Fenícia tinham uma árvore famosa e cheirosa, o...','Cedro',['Ipê','Coqueiro'],'🌲','A madeira de cedro era vendida pelos fenícios para outros povos.'],
 ['O Mar da Galileia é, na verdade, um grande...','Lago',['Oceano','Deserto'],'🏞️','Apesar do nome, o Mar da Galileia é um lago de água doce.']],'confundiu os povos antigos');
L_RRR.push(['fe','rr','o','🔩','ferro'],['ga','rr','a','🦅','garra'],['ba','rr','aca','⛺','barraca'],['ca','rr','inho','🛒','carrinho'],['co','rr','ente','⛓️','corrente'],
  ['ca','r','amujo','🐌','caramujo'],['pa','r','ede','🧱','parede'],['fe','r','ida','🩹','ferida'],['ca','r','eta','😜','careta'],['a','r','ame','🪝','arame']);
L_SSS.push(['pe','ss','oa','🧍','pessoa'],['a','ss','ento','💺','assento'],['a','ss','ar','🍗','assar'],['pa','ss','arinho','🐤','passarinho'],['a','ss','inatura','✍️','assinatura'],
  ['ca','s','inha','🏡','casinha'],['pe','s','ado','🏋️','pesado'],['bra','s','a','🔥','brasa'],['cami','s','eta','👕','camiseta'],['va','s','ilha','🥣','vasilha']);
L_MN.push(['e','m','brulho','🎁','embrulho'],['xa','m','pu','🧴','xampu'],['co','m','putador','💻','computador'],['ca','m','painha','🔔','campainha'],['ca','m','peão','🏆','campeão'],
  ['ga','n','so','🪿','ganso'],['pi','n','tor','🎨','pintor'],['ba','n','co','🪑','banco'],['ca','n','guru','🦘','canguru'],['li','n','do','😍','lindo']);
ING_VOC.ola.push(['Good luck','boa sorte','🍀'],['Happy birthday','feliz aniversário','🎂'],['Merry Christmas','feliz Natal','🎄'],['Happy New Year','feliz Ano-Novo','🎆'],
  ['Have a nice day','tenha um bom dia','🌈'],['Good job','bom trabalho','👏'],['You are welcome','de nada','🫶'],['See you tomorrow','até amanhã','📅']);

MISSOES.push(
  {icone:'👷',materia:'Dinheiro',texto:'Converse com o papai sobre o trabalho dele: o que ele faz e quem ele ajuda. Depois desenhe uma pessoa trabalhando e escreva o nome da profissão.'},
  {icone:'🤖',materia:'Lógica',texto:'Brinque de robô: escreva num papel um programa com setas e 🔁 (por exemplo, 🔁3 passos para a frente e 🔁2 para a direita). O papai segue o programa. Depois troquem!'});

LUMI_CURIOSIDADES.push(
  'Os tubarões já nadavam nos mares antes de existirem os dinossauros!','O coala pode dormir até 20 horas por dia.',
  'A lula-gigante tem olhos enormes, do tamanho de um prato!','O tatu-bola, que vive no Brasil, se enrola todinho como uma bola para se proteger.',
  'O boto-cor-de-rosa vive nos rios da Amazônia.','A onça-pintada é o maior felino de toda a América.',
  'Quando sentimos frio, os pelinhos do braço ficam em pé: é o arrepio!','Mercúrio é o planeta mais perto do Sol e também o menor de todos.',
  'Netuno é o planeta mais longe do Sol. Lá venta muito, muito forte!','A Lua leva mais ou menos um mês para dar uma volta inteira em torno da Terra.',
  'O bambu é uma das plantas que crescem mais rápido no mundo.','A vitória-régia, da Amazônia, tem folhas redondas enormes, maiores que uma mesa.',
  'O Pantanal, no Brasil, é uma das maiores áreas alagadas do mundo.','A araucária, a árvore que dá o pinhão, é um símbolo do Paraná.',
  'O chocolate é feito com as sementes do cacau, um fruto que cresce grudado no tronco da árvore.',
);
LUMI_ADIVINHAS.push(['O que é, o que é? Tem cama, mas não dorme. Tem boca, mas não fala.','O rio!'],['O que é, o que é? Quanto mais quente, mais fresco.','O pão!']);
/* ================= LOTE 20 · 13/12/2026 · tirar, trocar e virar sílabas, o material certo, reforços do CC (duplas de deuses, mapa dos hititas, célula), bancos ampliados ================= */
/* ---- Português: trocar e tirar sílabas para criar palavras (EF02LP02) ---- */
Object.assign(GEN,{
  silTirar:bk('Tirar sílabas','tirou a sílaba errada',[
    ['Tire a sílaba SA de SAPATO. Que palavra fica?','PATO',['SATO','SAPA'],'👞','SA-PA-TO sem o SA fica PA-TO: PATO.'],
    ['Tire a sílaba MA de MACACO. Que palavra fica?','CACO',['MACO','MACA'],'🐒','MA-CA-CO sem o MA fica CA-CO: CACO.'],
    ['Tire a sílaba CO de MACACO. Que palavra fica?','MACA',['CACO','MACO'],'🐒','MA-CA-CO sem o CO fica MA-CA: MACA.'],
    ['Tire a sílaba GA de GALINHA. Que palavra fica?','LINHA',['GANHA','GALI'],'🐔','GA-LI-NHA sem o GA fica LI-NHA: LINHA.'],
    ['Tire a sílaba SOL de SOLDADO. Que palavra fica?','DADO',['SOLDO','SOLDA'],'💂','SOL-DA-DO sem o SOL fica DA-DO: DADO.'],
    ['Tire a sílaba BA de BARATA. Que palavra fica?','RATA',['BATA','BARA'],'🪳','BA-RA-TA sem o BA fica RA-TA: RATA.'],
    ['Tire a sílaba SA de SACOLA. Que palavra fica?','COLA',['SALA','SACO'],'🛍️','SA-CO-LA sem o SA fica CO-LA: COLA.'],
    ['Tire a sílaba ES de ESCOLA. Que palavra fica?','COLA',['ESLA','ESCO'],'🏫','ES-CO-LA sem o ES fica CO-LA: COLA.'],
    ['Tire a sílaba CA de CANETA. Que palavra fica?','NETA',['CATA','CANE'],'🖊️','CA-NE-TA sem o CA fica NE-TA: NETA.'],
    ['Tire a sílaba CA de CABELO. Que palavra fica?','BELO',['CALO','CABE'],'💇','CA-BE-LO sem o CA fica BE-LO: BELO.'],
    ['Tire a sílaba CA de CASACO. Que palavra fica?','SACO',['CACO','CASA'],'🧥','CA-SA-CO sem o CA fica SA-CO: SACO.'],
    ['Tire a sílaba CO de CASACO. Que palavra fica?','CASA',['SACO','CACO'],'🧥','CA-SA-CO sem o CO fica CA-SA: CASA.'],
    ['Tire a sílaba PI de PIRATA. Que palavra fica?','RATA',['PITA','PIRA'],'🏴‍☠️','PI-RA-TA sem o PI fica RA-TA: RATA.'],
    ['Tire as sílabas GI e RA de GIRASSOL. Que palavra fica?','SOL',['GISSOL','RASSOL'],'🌻','GI-RAS-SOL sem o GI e o RA fica SOL.'],
    ['Tire a sílaba NE de BONECA. Que palavra fica?','BOCA',['NECA','BONÉ'],'🪆','BO-NE-CA sem o NE fica BO-CA: BOCA.'],
    ['Tire a sílaba CA de BONECA. Que palavra fica?','BONÉ',['BOCA','NECA'],'🪆','BO-NE-CA sem o CA fica BO-NÉ: BONÉ.']]),
  silTrocar:bk('Trocar sílabas','trocou a sílaba errada',[
    ['Troque GA por PA em GATO. Que palavra forma?','PATO',['GAPA','MATO'],'🐱','GA-TO com PA no lugar do GA vira PA-TO: PATO.'],
    ['Troque GA por RA em GATO. Que palavra forma?','RATO',['GARA','PATO'],'🐱','GA-TO com RA no lugar do GA vira RA-TO: RATO.'],
    ['Troque MA por BA em MALA. Que palavra forma?','BALA',['MABA','SALA'],'🧳','MA-LA com BA no lugar do MA vira BA-LA: BALA.'],
    ['Troque BO por CO em BOLA. Que palavra forma?','COLA',['BOCO','MOLA'],'⚽','BO-LA com CO no lugar do BO vira CO-LA: COLA.'],
    ['Troque FA por VA em FACA. Que palavra forma?','VACA',['FAVA','MACA'],'🔪','FA-CA com VA no lugar do FA vira VA-CA: VACA.'],
    ['Troque JA por PA em JANELA. Que palavra forma?','PANELA',['JAPELA','CANELA'],'🪟','JA-NE-LA com PA no lugar do JA vira PA-NE-LA: PANELA.'],
    ['Troque DEN por PEN em DENTE. Que palavra forma?','PENTE',['DENPE','LENTE'],'🦷','DEN-TE com PEN no lugar do DEN vira PEN-TE: PENTE.'],
    ['Troque SA por MA em CASA. Que palavra forma?','CAMA',['MASA','CAPA'],'🏠','CA-SA com MA no lugar do SA vira CA-MA: CAMA.'],
    ['Troque LO por CA em BOLO. Que palavra forma?','BOCA',['CALO','BOTA'],'🎂','BO-LO com CA no lugar do LO vira BO-CA: BOCA.'],
    ['Troque CA por GO em FOCA. Que palavra forma?','FOGO',['GOCA','FOFO'],'🦭','FO-CA com GO no lugar do CA vira FO-GO: FOGO.'],
    ['Troque SE por GE em SELO. Que palavra forma?','GELO',['SEGE','BELO'],'✉️','SE-LO com GE no lugar do SE vira GE-LO: GELO.'],
    ['Troque VE por TE em VELA. Que palavra forma?','TELA',['VETE','SELA'],'🕯️','VE-LA com TE no lugar do VE vira TE-LA: TELA.'],
    ['Troque MA por CA em MAPA. Que palavra forma?','CAPA',['MACA','TAPA'],'🗺️','MA-PA com CA no lugar do MA vira CA-PA: CAPA.'],
    ['Troque SO por CO em SOPA. Que palavra forma?','COPA',['SOCO','LOPA'],'🍲','SO-PA com CO no lugar do SO vira CO-PA: COPA.'],
    ['Troque RU por LU em RUA. Que palavra forma?','LUA',['RULU','SUA'],'🛣️','RU-A com LU no lugar do RU vira LU-A: LUA.']]),
  silVirar:bk('Virar as sílabas','trocou a ordem das sílabas',[
    ['Vire as sílabas de BOLO (BO-LO). Que palavra forma?','LOBO',['OLOB','LOLO'],'🎂','BO-LO de trás para a frente: LO-BO. Viramos as sílabas, não as letras.'],
    ['Vire as sílabas de LOBO (LO-BO). Que palavra forma?','BOLO',['OBOL','BOLA'],'🐺','LO-BO de trás para a frente: BO-LO.'],
    ['Vire as sílabas de LAMA (LA-MA). Que palavra forma?','MALA',['AMAL','MALO'],'🟤','LA-MA de trás para a frente: MA-LA.'],
    ['Vire as sílabas de MALA (MA-LA). Que palavra forma?','LAMA',['ALAM','LAMO'],'🧳','MA-LA de trás para a frente: LA-MA.'],
    ['Vire as sílabas de CAMA (CA-MA). Que palavra forma?','MACA',['AMAC','MACO'],'🛏️','CA-MA de trás para a frente: MA-CA.'],
    ['Vire as sílabas de MACA (MA-CA). Que palavra forma?','CAMA',['ACAM','CAMO'],'🚑','MA-CA de trás para a frente: CA-MA.'],
    ['Vire as sílabas de TAPA (TA-PA). Que palavra forma?','PATA',['APAT','PATO'],'✋','TA-PA de trás para a frente: PA-TA.'],
    ['Vire as sílabas de PATA (PA-TA). Que palavra forma?','TAPA',['ATAP','TAPO'],'🐾','PA-TA de trás para a frente: TA-PA.'],
    ['Vire as sílabas de GOLA (GO-LA). Que palavra forma?','LAGO',['ALOG','LAGA'],'👔','GO-LA de trás para a frente: LA-GO.'],
    ['Vire as sílabas de LAGO (LA-GO). Que palavra forma?','GOLA',['OGAL','GOLO'],'🏞️','LA-GO de trás para a frente: GO-LA.'],
    ['Vire as sílabas de BOCA (BO-CA). Que palavra forma?','CABO',['ACOB','CABA'],'👄','BO-CA de trás para a frente: CA-BO.'],
    ['Vire as sílabas de CABO (CA-BO). Que palavra forma?','BOCA',['OBAC','BOCO'],'🔌','CA-BO de trás para a frente: BO-CA.']]),
});
POR_LESSONS.push(
  {id:'silabas-mudar',titulo:'Tirar, trocar e virar sílabas',icone:'🧩',bncc:'EF02LP02',
   slides:[{t:'As palavras são feitas de sílabas, como peças de montar. Se tiramos uma peça, pode nascer outra palavra: SA-PA-TO sem o SA vira PA-TO!',v:'<div class="big" style="font-size:32px"><s style="color:#C62828">SA</s>·PA·TO → PATO</div><div class="emo" style="font-size:44px">👞 → 🦆</div>'},
    {t:'Também dá para trocar uma peça: em GA-TO, trocando o GA pelo RA, nasce RA-TO.',v:'<div class="big" style="font-size:32px"><b style="color:var(--pri)">GA</b>·TO → <b style="color:var(--pri)">RA</b>·TO</div><div class="emo" style="font-size:44px">🐱 → 🐭</div>'},
    {t:'E dá para virar as peças: BO-LO, lido de trás para a frente, sílaba por sílaba, vira LO-BO. Dica: bata palmas em cada sílaba antes de mexer.',v:'<div class="big" style="font-size:32px">BO·LO ⇄ LO·BO</div><div class="emo" style="font-size:44px">🎂 ⇄ 🐺</div>'}],
   practice:['silTirar','silTrocar','silVirar','silTirar','silTrocar','silVirar'],quiz:['silTrocar','silTirar','silVirar','silTrocar','silTirar']});

/* ---- Ciências: o material certo para cada objeto (EF02CI02) ---- */
Object.assign(GEN,{
  matCerto:bk('Material certo','escolheu o material errado',[
    ['Qual material é melhor para fazer uma mesa firme?','Madeira',['Papel','Gelo'],'🪑','A madeira é dura e aguenta peso: a mesa fica firme.'],
    ['Qual material é melhor para o pneu da bicicleta?','Borracha',['Vidro','Papelão'],'🚲','A borracha amortece os buracos e não quebra.'],
    ['Qual material é melhor para uma toalha de enxugar?','Tecido de algodão',['Plástico','Metal'],'🛁','O algodão chupa a água do corpo.'],
    ['Qual material é melhor para uma garrafa em que dá para ver o suco?','Vidro transparente',['Madeira','Ferro'],'🍾','O vidro transparente deixa ver o que tem dentro.'],
    ['Qual material é melhor para a luva de pegar a forma quente?','Tecido grosso',['Papel fino','Metal'],'🧤','O tecido grosso não deixa o calor chegar na mão.'],
    ['Qual material é melhor para fazer um prego?','Metal',['Borracha','Papel'],'🔨','O prego precisa ser duro para entrar na madeira: metal.'],
    ['Qual material é melhor para o baldinho de areia da praia?','Plástico',['Vidro','Papel'],'🏖️','O plástico é leve, não quebra e não estraga com a água.'],
    ['Qual material é melhor para as folhas de um caderno?','Papel',['Ferro','Vidro'],'📓','No papel dá para escrever e virar as páginas.'],
    ['Qual material é melhor para um cobertor quentinho?','Lã',['Vidro','Metal'],'🛌','A lã segura o calor do corpo.'],
    ['Qual material é melhor para a sola do tênis, que não pode escorregar?','Borracha',['Papel','Vidro'],'👟','A borracha gruda no chão e não escorrega.'],
    ['Qual material é melhor para uma ponte onde passam carros?','Concreto e aço',['Papelão','Tecido'],'🌉','Concreto e aço são muito fortes e aguentam o peso dos carros.'],
    ['Qual material é melhor para um guarda-chuva?','Tecido que não deixa a água passar',['Papel','Algodão comum'],'☂️','O tecido impermeável segura a chuva. Papel rasgaria!'],
    ['Qual material é melhor para um vaso de planta que fica no sol e na chuva?','Barro cozido (cerâmica)',['Papelão','Tecido'],'🪴','O barro cozido é duro e aguenta água e sol.'],
    ['Qual material é melhor para uma corda de pular?','Fios trançados bem fortes',['Vidro','Pedra'],'🪢','A corda precisa dobrar e aguentar puxões: fios trançados.']]),
  matPorque:bk('Por que esse material','escolheu o motivo errado',[
    ['Por que o pneu é de borracha?','Porque é resistente e amortece os pulos',['Porque é transparente','Porque é doce'],'🛞','A borracha aguenta o peso e amortece os buracos.'],
    ['Por que a toalha é de algodão?','Porque chupa a água',['Porque é dura','Porque brilha no escuro'],'🛁','O algodão absorve a água: enxuga o corpo.'],
    ['Por que a latinha de suco é de metal?','Porque é leve, forte e fecha bem',['Porque é macia como pano','Porque é transparente'],'🥫','O alumínio é leve e forte, e guarda bem a bebida.'],
    ['Por que a casa é de tijolo e cimento, e não de papelão?','Porque aguentam chuva, vento e peso',['Porque são mais macios','Porque são transparentes'],'🏠','Tijolo e cimento são fortes e não estragam com a chuva.'],
    ['Por que o cobertor é de lã?','Porque guarda o calor do corpo',['Porque deixa a luz passar','Porque estica muito'],'🐑','A lã segura o calor e deixa a gente quentinho.'],
    ['Por que a sola do tênis é de borracha?','Para não escorregar',['Para brilhar no escuro','Para ficar mais pesada'],'👟','A borracha agarra no chão.'],
    ['Por que o prato de criança pequena muitas vezes é de plástico?','Porque não quebra se cair',['Porque é mais quente','Porque é transparente'],'🍽️','O plástico não quebra no chão: é mais seguro para os pequenos.'],
    ['Por que o miolo do lápis é de grafite?','Porque deixa marca no papel',['Porque é de chocolate','Porque é molhado'],'✏️','O grafite solta um pó escuro que fica no papel.'],
    ['Por que a colher de pau é boa para mexer a panela quente?','Porque não esquenta muito na mão',['Porque derrete','Porque é transparente'],'🥄','A madeira passa pouco calor: a mão não queima.'],
    ['Por que o aquário é de vidro?','Para ver os peixes e a água não vazar',['Para os peixes não verem nada','Porque é macio'],'🐠','O vidro é transparente e não deixa a água sair.'],
    ['Por que a capinha do celular é de borracha ou silicone?','Para amortecer se cair',['Para ficar mais quente','Para deixar a luz passar'],'📱','A borracha amortece a queda e protege o aparelho.'],
    ['Por que a colher de pedreiro é de metal?','Porque é dura e não entorta fácil',['Porque é macia','Porque é leve como papel'],'🧱','O metal é duro: aguenta mexer o cimento.']]),
});
CIE_LESSONS.push(
  {id:'material-certo',titulo:'O material certo para cada objeto',icone:'🛠️',bncc:'EF02CI02',
   slides:[{t:'Cada objeto precisa de um material com o jeito certo. A mesa precisa ser firme: madeira. O pneu precisa amortecer: borracha.',v:'<div class="emo" style="font-size:52px">🪑 🪵 · 🚲 🛞</div>'},
    {t:'Antes de escolher, pergunte: o objeto vai molhar? Vai esquentar? Pode cair? Precisa ser macio ou duro?',v:'<div class="emo" style="font-size:48px">💧 🔥 ⬇️ 🧸</div>'},
    {t:'O material errado estraga o objeto: um guarda-chuva de papel rasgaria na primeira chuva, e um copo de papel não vai ao fogo!',v:'<div class="emo" style="font-size:52px">☂️📄 = 😬</div>'}],
   practice:['matCerto','matPorque','matCerto','matPorque','matJeito','matCerto'],quiz:['matPorque','matCerto','matJeito','matPorque','matCerto']});

/* ---- Reforços do CC. Ela errou "Mitos gregos e romanos" (48%), "Mapa do Império Hitita" (64%) e "Célula animal" (67%).
   Outra abordagem: uma dupla de cada vez com 2 opções, ganchos de memória (planetas, apelidos) e o mapa com um lugar só. Textos originais. ---- */
const HITITA_PTS=[['a Ásia Menor',95,72,'A Ásia Menor é a grande península entre o Mar Negro e o Mar Mediterrâneo, onde hoje fica a Turquia.'],['Hattusa',140,58,'Hattusa era a capital dos hititas, no meio da Ásia Menor.'],['Chipre',110,137,'Chipre é uma ilha no Mar Mediterrâneo.'],['o Deserto da Arábia',245,168,'O Deserto da Arábia fica embaixo, à direita, com muita areia.'],['o Mar Mediterrâneo',45,155,'O Mar Mediterrâneo fica embaixo e à esquerda do mapa.'],['o Mar Negro',140,14,'O Mar Negro fica em cima, no norte.']];
const HITITA_LUGAR=['no meio, à esquerda','no meio, um pouco acima','embaixo, no meio do mar','embaixo, à direita','embaixo, à esquerda','em cima, no topo'];
const mapaUm=(fundo,x,y)=>`<svg viewBox="0 0 300 200" style="width:min(360px,90vw);border-radius:16px;border:3px solid #D5DDEE;background:#F3E9C9">${fundo}<circle cx="${x}" cy="${y}" r="13" fill="#E53935" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="16" font-weight="800" fill="#fff">?</text></svg>`;
const CEL_PARTES=[['o núcleo','comanda a célula','🧠','o chefe'],['a membrana','envolve e protege a célula','🚪','a porta com porteiro'],['a mitocôndria','produz energia','🔋','a pilha'],['o vacúolo','guarda água','💧','a caixa-d’água'],['o complexo de Golgi','empacota e envia substâncias','📦','o correio'],['o citoplasma','segura as partes, como gelatina','🟡','a gelatina']];
Object.assign(GEN,{
  deusDupla2(){const d=pick(DEUSES7),gr=Math.random()<.5,o=pick(DEUSES7.filter(x=>x!==d)),nome=gr?d[0]:d[1],cert=gr?d[1]:d[0],err=gr?o[1]:o[0];
    return{skill:'Mitos gregos e romanos',text:gr?`${d[0]} é grego. Qual é o nome romano dele?`:`${d[1]} é romano. Qual é o nome grego?`,visual:`<div class="emo" style="font-size:56px">${d[3]}</div><div class="big" style="font-size:36px">${nome}</div>`,
      desc:`dupla2 ${gr?'gr':'rom'} ${d[0]} x ${o[0]}`,optClass:'txt',
      options:shuffle([{v:cert,label:cert,ok:true,type:null},{v:err,label:err,ok:false,type:'confundiu os nomes gregos e romanos'}]),
      hint:`Olhe o símbolo ${d[3]} e lembre: ${d[2]}.`,explain:`${d[0]} e ${d[1]} são a mesma dupla ${d[3]}: ${d[2]}.`+(PLANETAS.includes(d[1])?` ${d[1]} também é nome de planeta.`:'')}},
  deusPista:bk('Mitos gregos e romanos','confundiu os nomes gregos e romanos',[
    ['Júpiter é o MAIOR planeta, e o rei dos deuses também se chama Júpiter. Qual é o nome grego dele?','Zeus',['Ares','Hermes'],'⚡','O maior planeta para o rei dos deuses: Júpiter, que os gregos chamavam de Zeus.'],
    ['Marte é o planeta VERMELHO, cor de briga. O deus da guerra, Marte, em grego se chama...','Ares',['Zeus','Poseidon'],'🛡️','Marte, o planeta vermelho, é o deus da guerra: Ares para os gregos.'],
    ['Vênus é o planeta que mais BRILHA no céu. A deusa da beleza, Vênus, em grego se chama...','Afrodite',['Atena','Hera'],'🌹','O planeta mais brilhante para a deusa da beleza: Vênus, ou Afrodite em grego.'],
    ['Mercúrio é o planeta mais RÁPIDO. O mensageiro veloz, Mercúrio, em grego se chama...','Hermes',['Ares','Zeus'],'🪽','O planeta mais rápido para o mensageiro com sandálias de asas: Mercúrio, ou Hermes.'],
    ['Netuno é um planeta AZUL, cor do mar. O deus do mar, Netuno, em grego se chama...','Poseidon',['Hermes','Zeus'],'🔱','O planeta azul para o deus do mar: Netuno, ou Poseidon.'],
    ['Zeus é o rei e tem os raios. Qual planeta, o maior de todos, tem o nome romano dele?','Júpiter',['Marte','Vênus'],'⚡','O rei dos deuses ganhou o maior planeta: Júpiter.'],
    ['Ares é o deus da guerra. Qual planeta vermelho tem o nome romano dele?','Marte',['Netuno','Mercúrio'],'🛡️','Ares é Marte, o planeta vermelho.'],
    ['Afrodite é a deusa da beleza. Qual planeta brilhante tem o nome romano dela?','Vênus',['Júpiter','Marte'],'🌹','Afrodite é Vênus, o planeta que mais brilha.'],
    ['Hermes tem sandálias de asas. Qual planeta rápido tem o nome romano dele?','Mercúrio',['Netuno','Vênus'],'🪽','Hermes é Mercúrio, o planeta mais rápido.'],
    ['Poseidon carrega um tridente. Qual planeta azul tem o nome romano dele?','Netuno',['Júpiter','Mercúrio'],'🔱','Poseidon é Netuno, o planeta azul.'],
    ['Atena tem uma coruja e é a deusa da sabedoria. Para os romanos, ela era...','Minerva',['Juno','Vênus'],'🦉','Atena é Minerva. Essa dupla não virou planeta: lembre da coruja sabida.'],
    ['Hera usa coroa: é a rainha dos deuses. Para os romanos, ela era...','Juno',['Minerva','Vênus'],'👑','Hera é Juno, a rainha, esposa de Zeus (Júpiter).']]),
  hititaUm(){const i=rnd(0,HITITA_PTS.length-1),j=pick(HITITA_PTS.map((_,k)=>k).filter(k=>k!==i)),[nome,x,y,exp]=HITITA_PTS[i];
    return{skill:'Mapa do Império Hitita',text:'O que está marcado com ? no mapa?',visual:mapaUm(FUNDO_C1S4,x,y),desc:`hitita um ${nome} x ${HITITA_PTS[j][0]}`,optClass:'sent',
      options:shuffle([{v:i,label:cap1(nome),ok:true,type:null},{v:j,label:cap1(HITITA_PTS[j][0]),ok:false,type:'confundiu os lugares do mapa'}]),
      hint:`O ponto está ${HITITA_LUGAR[i]}. Em cima é o norte; mares são manchas azuis.`,explain:`O ponto é ${nome}, ${HITITA_LUGAR[i]}. ${exp}`}},
  hititaPista:bk('Mapa do Império Hitita','confundiu os lugares do mapa',[
    ['Qual era a capital dos hititas?','Hattusa',['Chipre','Nínive'],'🏰','Hattusa era a capital do Império Hitita, no meio da Ásia Menor.'],
    ['Chipre é...','Uma ilha no Mar Mediterrâneo',['Um deserto de areia','Uma montanha de gelo'],'🏝️','Chipre tem água por todos os lados: é uma ilha.'],
    ['O Mar Negro fica em qual parte do mapa?','Em cima, no norte',['Embaixo, no sul','No meio do deserto'],'🧭','No mapa dos hititas, o Mar Negro fica lá em cima.'],
    ['O Deserto da Arábia fica no mapa...','Embaixo, à direita',['Em cima, no norte','Dentro do mar'],'🏜️','O deserto fica no canto de baixo, à direita (sudeste).'],
    ['A Ásia Menor é uma península. Península é...','Terra cercada de água por quase todos os lados',['Uma ilha no meio do mar','Um rio comprido'],'🗺️','Península é terra com água em volta, menos de um lado.'],
    ['Hoje, a Ásia Menor fica no país chamado...','Turquia',['Brasil','Japão'],'🌍','Onde ficava a Ásia Menor, hoje fica a Turquia.'],
    ['Hattusa ficava...','No meio da Ásia Menor',['Numa ilha','No Deserto da Arábia'],'📍','A capital ficava em terra, no meio da Ásia Menor.'],
    ['Entre quais mares fica a Ásia Menor?','O Mar Negro e o Mar Mediterrâneo',['O Mar Morto e o Mar Vermelho','Dois rios do Brasil'],'🌊','O Mar Negro fica em cima e o Mediterrâneo embaixo da Ásia Menor.'],
    ['No mapa, o que é pintado de azul?','A água: mares e rios',['Os desertos','As cidades'],'💧','Nos mapas, azul é água.'],
    ['No mapa, para cima é o...','Norte',['Sul','Oeste'],'⬆️','Nos mapas, o norte fica em cima e o sul embaixo.'],
    ['Uma terra com água por todos os lados se chama...','Ilha',['Deserto','Capital'],'🏝️','Ilha é terra cercada de água por todos os lados, como Chipre.'],
    ['O Mar Mediterrâneo fica, no mapa,...','Embaixo e à esquerda',['Em cima, no norte','À direita, no deserto'],'🌊','O Mediterrâneo fica no sul e no oeste do mapa.']]),
  celulaDupla(){const i=rnd(0,CEL_PARTES.length-1),o=pick(CEL_PARTES.filter((_,k)=>k!==i)),p=CEL_PARTES[i],faz=Math.random()<.5;
    return{skill:'Célula animal',text:faz?`O que faz ${p[0]}?`:`Quem ${p[1]}?`,visual:`<div class="emo" style="font-size:60px">${p[2]}</div>`,desc:`cel2 ${faz?'faz':'quem'} ${p[0]} x ${o[0]}`,optClass:'sent',
      options:shuffle(faz?[{v:p[1],label:cap1(p[1]),ok:true,type:null},{v:o[1],label:cap1(o[1]),ok:false,type:'confundiu as partes da célula'}]:[{v:p[0],label:cap1(p[0]),ok:true,type:null},{v:o[0],label:cap1(o[0]),ok:false,type:'confundiu as partes da célula'}]),
      hint:`Lembre do apelido: ${p[0]} é ${p[3]}.`,explain:`${cap1(p[0])} é ${p[3]} da célula: ${p[1]}.`}},
  celulaApelido:bk('Célula animal','confundiu as partes da célula',[
    ['A mitocôndria é a pilha da célula. O que ela dá?','Energia',['Água','Ordens'],'🔋','Como uma pilha, a mitocôndria dá energia para a célula.'],
    ['O núcleo é o chefe da célula. O que ele faz?','Dá as ordens',['Faz energia','Guarda água'],'🧠','O chefe manda: o núcleo comanda a célula.'],
    ['A membrana é a porta com porteiro. O que ela faz?','Escolhe o que entra e o que sai',['Faz energia','Dá as ordens'],'🚪','A membrana envolve a célula e controla a entrada e a saída.'],
    ['O vacúolo é a caixa-d’água da célula. O que ele faz?','Guarda água',['Dá as ordens','Faz energia'],'💧','Como uma caixa-d’água, o vacúolo guarda água e outras coisas.'],
    ['O complexo de Golgi é o correio da célula. O que ele faz?','Empacota e envia',['Guarda água','Dá as ordens'],'📦','Como o correio, o Golgi faz pacotes e manda para onde precisa.'],
    ['Você correu muito e cansou. Que parte das células trabalhou para fazer energia?','A mitocôndria',['O vacúolo','A membrana'],'🏃','Para correr, a mitocôndria faz muita energia.'],
    ['Qual parte é a pilha da célula?','A mitocôndria',['O núcleo','O vacúolo'],'🔋','A pilha dá energia: é a mitocôndria.'],
    ['Qual parte é o chefe da célula?','O núcleo',['A mitocôndria','O Golgi'],'🧠','O chefe que comanda é o núcleo.'],
    ['Qual parte é a porta da célula?','A membrana',['O vacúolo','A mitocôndria'],'🚪','A porta com porteiro é a membrana.'],
    ['Qual parte é a caixa-d’água da célula?','O vacúolo',['O núcleo','O Golgi'],'💧','A caixa-d’água é o vacúolo.'],
    ['Qual parte é o correio da célula?','O complexo de Golgi',['A membrana','O núcleo'],'📦','O correio que empacota e envia é o Golgi.'],
    ['Em que as partes da célula ficam boiando?','No citoplasma',['No núcleo','Na mitocôndria'],'🟡','Todas as partes boiam no citoplasma, como frutas na gelatina.']]),
});
CC_APROF.push(
  {id:'cc-c1-s3-deuses-duplas',cc:'1|3',titulo:'Aprofunde: duplas de deuses com o truque dos planetas',icone:'🪐',bncc:'CC',
   slides:[{t:'Vamos aprender as duplas uma de cada vez. Cada planeta combina com o seu deus: ⚡ Zeus é Júpiter, o MAIOR planeta, para o rei. 🛡️ Ares é Marte, o planeta VERMELHO, para a guerra.',v:'<div class="big" style="font-size:24px;line-height:1.7">⚡ Zeus → Júpiter (o maior)<br>🛡️ Ares → Marte (o vermelho)</div>'},
    {t:'🌹 Afrodite é Vênus, o planeta que mais BRILHA. 🪽 Hermes é Mercúrio, o planeta mais RÁPIDO. 🔱 Poseidon é Netuno, o planeta AZUL como o mar.',v:'<div class="big" style="font-size:24px;line-height:1.7">🌹 Afrodite → Vênus (brilha)<br>🪽 Hermes → Mercúrio (rápido)<br>🔱 Poseidon → Netuno (azul)</div>'},
    {t:'Duas não viraram planeta: 👑 Hera, a rainha, é Juno, e 🦉 Atena, com a coruja sabida, é Minerva.',v:'<div class="big" style="font-size:24px;line-height:1.7">👑 Hera → Juno<br>🦉 Atena → Minerva</div>'}],
   practice:['deusPista','deusDupla2','deusPovo','deusPista','deusDupla2','deusPista'],quiz:['deusDupla2','deusPista','deusDupla2','deusPista','deusPar']},
  {id:'cc-c1-s3-celula-reforco',cc:'1|3',titulo:'Aprofunde: a célula, uma parte de cada vez',icone:'🔬',bncc:'CC',
   slides:[{t:'Cada parte da célula tem um apelido: o núcleo é o chefe 🧠, a membrana é a porta com porteiro 🚪 e a mitocôndria é a pilha 🔋 que dá energia.',v:'<div class="big" style="font-size:24px;line-height:1.7">🧠 núcleo = chefe<br>🚪 membrana = porta<br>🔋 mitocôndria = pilha</div>'},
    {t:'O vacúolo é a caixa-d’água 💧, o Golgi é o correio 📦, e tudo boia no citoplasma, que é como uma gelatina 🟡.',v:'<div class="big" style="font-size:24px;line-height:1.7">💧 vacúolo = caixa-d’água<br>📦 Golgi = correio<br>🟡 citoplasma = gelatina</div>'}],
   practice:['celulaApelido','celulaDupla','celulaApelido','celulaDupla','celulaApelido','celulaDupla'],quiz:['celulaDupla','celulaApelido','cc1s3Celula','celulaDupla','celulaApelido']},
  {id:'cc-c1-s4-mapa-reforco',cc:'1|4',titulo:'Aprofunde: o mapa dos hititas, passo a passo',icone:'🧭',bncc:'CC',
   slides:[{t:'Para ler o mapa: em cima é o norte, embaixo é o sul. As manchas azuis são mares. Lá em cima fica o Mar Negro; embaixo, à esquerda, o Mar Mediterrâneo.',v:mapaSVG(FUNDO_C1S4,[HITITA_PTS[5],HITITA_PTS[4]])+'<div class="cap">1 Mar Negro · 2 Mar Mediterrâneo</div>'},
    {t:'Entre os dois mares fica a Ásia Menor, e no meio dela, Hattusa, a capital dos hititas. Chipre é a ilha no mar, e o Deserto da Arábia fica embaixo, à direita.',v:mapaSVG(FUNDO_C1S4,[HITITA_PTS[0],HITITA_PTS[1],HITITA_PTS[2],HITITA_PTS[3]])+'<div class="cap">1 Ásia Menor · 2 Hattusa · 3 Chipre · 4 Deserto da Arábia</div>'}],
   practice:['hititaUm','hititaPista','hititaUm','hititaPista','hititaUm','cc1s4Mapa'],quiz:['hititaUm','hititaPista','cc1s4Mapa','hititaUm','hititaPista']});

/* ---- Bancos ampliados (ela já viu metade ou mais das perguntas) ---- */
addBanco('animais',[
 ['Qual destes animais é um mamífero que bota ovos?','Ornitorrinco',['Galinha','Tartaruga'],'🦆','O ornitorrinco é diferente: bota ovos, e depois os filhotes mamam.'],
 ['O que o coelho gosta de comer?','Capim, folhas e verduras',['Carne','Peixe'],'🐇','O coelho só come plantas: é herbívoro.'],
 ['O filhote do porco se chama...','Leitão',['Potro','Bezerro'],'🐷','O filhote do porco é o leitão.'],
 ['Quantas patas tem uma centopeia?','Muitas, bem mais que 10',['Só 2','Só 4'],'🐛','A centopeia tem um par de patas em cada pedacinho do corpo: são muitas!'],
 ['Como nasce a tartaruga-marinha?','De um ovo enterrado na areia da praia',['Da barriga da mãe, no mar','De uma semente'],'🐢','A mamãe tartaruga cava um buraco na areia e bota os ovos lá.'],
 ['O que o pássaro joão-de-barro usa para fazer a casa?','Barro',['Vidro','Plástico'],'🐦','O joão-de-barro faz um ninho de barro que parece um forninho.'],
 ['Qual destes animais é noturno, sai para comer à noite?','Morcego',['Galinha','Borboleta'],'🦇','O morcego dorme de dia e sai à noite.'],
 ['Por que o pato não fica encharcado na água?','As penas dele têm uma camada de óleo',['Ele nunca entra na água','Ele é feito de plástico'],'🦆','O pato espalha um óleo do corpo nas penas, e a água escorre.'],
 ['A preguiça passa a maior parte do tempo...','Pendurada nas árvores',['Nadando no mar','Correndo no campo'],'🦥','A preguiça vive nas árvores e se mexe bem devagar.'],
 ['Qual destes animais carrega o filhote numa bolsa na barriga?','Canguru',['Leão','Galinha'],'🦘','A mamãe canguru carrega o filhote numa bolsa.'],
 ['O que o elefante faz para se refrescar?','Joga água no corpo com a tromba',['Bate as asas','Entra numa geladeira'],'🐘','O elefante joga água e até lama no corpo com a tromba.']],'confundiu as características dos animais');
addBanco('cc1s3Celula',[
 ['O sangue também tem células?','Sim, as células do sangue',['Não, o sangue é só água','Só quando a gente se machuca'],'🩸','O sangue tem células, como as vermelhas, que levam o ar pelo corpo.'],
 ['Como uma célula faz uma célula nova?','Ela se divide em duas',['Ela compra outra','Ela derrete'],'➗','A célula cresce e se divide em duas. É assim que a gente cresce!'],
 ['Quando a gente cresce, o número de células do corpo...','Aumenta',['Diminui','Fica igual ao de um bebê'],'📏','Crescer é ganhar mais células.'],
 ['A pele que descasca depois de muito sol é feita de...','Células velhas da pele',['Plástico','Areia'],'🧴','A pele troca células o tempo todo: as velhas saem e as novas aparecem.'],
 ['O que a mitocôndria usa para fazer energia?','O alimento e o ar que respiramos',['Só a luz de uma lanterna','Brinquedos'],'🍎','A mitocôndria usa o alimento e o oxigênio do ar para fazer energia.'],
 ['A célula animal tem uma parede dura em volta?','Não, só a membrana',['Sim, bem dura','Sim, de madeira'],'🫧','A célula animal tem só a membrana. A parede dura é das células das plantas.'],
 ['As células dos músculos ajudam a...','Mexer o corpo',['Enxergar as cores','Sentir cheiro'],'💪','As células dos músculos encolhem e esticam para a gente se mexer.'],
 ['As células dos nervos levam...','Mensagens pelo corpo',['Água para as plantas','Comida para o estômago'],'📨','As células dos nervos levam recados do cérebro para o corpo, bem rápido.'],
 ['Muitas bactérias são seres vivos feitos de...','Uma célula só',['Milhões de células','Nenhuma célula'],'🦠','Muitas bactérias têm uma única célula.'],
 ['O elefante é grande porque tem...','Muito mais células',['Células do tamanho de uma bola','Nenhuma célula'],'🐘','As células do elefante são pequenas como as nossas. Ele só tem muito mais delas!']],'confundiu as partes da célula');
addBanco('cc1s3Fatos',[
 ['Os fenícios olhavam as estrelas para...','Achar o caminho no mar à noite',['Acender fogueiras','Fazer bolos'],'⭐','Sem mapa de celular, os navegadores se guiavam pelas estrelas.'],
 ['Os gregos antigos criaram uma festa de esportes que existe até hoje:','Os Jogos Olímpicos',['A Copa do Mundo','O Carnaval'],'🏅','Os primeiros Jogos Olímpicos aconteceram na Grécia, há muito tempo.'],
 ['Os romanos construíram estradas compridas de...','Pedra',['Chocolate','Algodão'],'🛣️','As estradas romanas eram de pedra, e algumas existem até hoje.'],
 ['Os romanos levavam água para as cidades por pontes chamadas...','Aquedutos',['Telhados','Tobogãs'],'🌉','O aqueduto era um canal alto, como uma ponte, que levava água.'],
 ['Um alimento muito plantado pelos povos antigos do México era o...','Milho',['Trigo da Europa','Café'],'🌽','O milho era muito importante para os povos antigos do México.'],
 ['Os templos dos gregos antigos tinham muitas...','Colunas de pedra',['Janelas de vidro','Escadas rolantes'],'🏛️','Os templos gregos tinham fileiras de colunas.'],
 ['A língua dos romanos antigos se chamava...','Latim',['Inglês','Japonês'],'📜','O latim era a língua dos romanos. O português veio do latim!'],
 ['Atenas era uma cidade importante dos...','Gregos',['Olmecas','Fenícios'],'🏛️','Atenas fica na Grécia e era uma das cidades mais importantes.'],
 ['Os fenícios eram famosos por fazer e vender objetos de...','Vidro',['Plástico','Borracha'],'🫙','Os fenícios faziam objetos de vidro e vendiam pelo mar.'],
 ['Os gregos aprenderam o alfabeto com os fenícios e depois...','Escreveram muitas histórias e poemas',['Esqueceram tudo para sempre','Inventaram o computador'],'✍️','Com o alfabeto, os gregos escreveram muitas histórias.']],'confundiu os povos antigos');
addBanco('cc1s3Biblia',[
 ['Quem era o irmão de Moisés, que ajudava a falar com o faraó?','Arão',['Josué','Davi'],'🗣️','Arão, irmão de Moisés, falava junto com ele diante do faraó.'],
 ['Quem era a irmã de Moisés que vigiou o cesto no rio?','Miriã',['Raquel','Débora'],'👧','Miriã ficou de longe, cuidando do cesto do irmãozinho.'],
 ['No deserto, de onde Deus fez sair água para o povo beber?','De uma rocha',['De uma árvore','De uma nuvem de areia'],'🪨','Moisés bateu na rocha, como Deus mandou, e saiu água.'],
 ['Que caixa especial guardava as tábuas dos Mandamentos?','A arca da aliança',['A arca de Noé','Um baú de brinquedos'],'📦','A arca da aliança era uma caixa sagrada que guardava as tábuas da lei.'],
 ['Davi venceu Golias usando...','Uma funda e uma pedrinha',['Uma espada enorme','Um canhão'],'🎯','Davi confiou em Deus e usou só uma funda e uma pedra.'],
 ['Davi tocava qual instrumento para o rei Saul?','Harpa',['Bateria','Piano'],'🎵','Davi tocava harpa, e a música acalmava o rei Saul.'],
 ['Quem era o grande amigo de Davi, filho do rei Saul?','Jônatas',['Golias','Arão'],'🤝','Jônatas e Davi eram amigos leais.'],
 ['Quantos espiões Josué mandou para ver a cidade de Jericó?','Dois',['Dez','Cem'],'🕵️','Josué mandou dois espiões, e Raabe os escondeu.'],
 ['Gideão, um juiz de Israel, venceu a batalha com...','Só 300 homens, com a ajuda de Deus',['Mil carros de guerra','Um exército de gigantes'],'🎺','Deus mostrou que a vitória vinha d’Ele: Gideão venceu com só 300 homens.'],
 ['Sansão era um juiz famoso por ser...','Muito forte',['Muito pequeno','Um ótimo cozinheiro'],'💪','Sansão tinha uma força enorme, dada por Deus.']],'confundiu as histórias da Bíblia');
addBanco('cc1s4Biblia',[
 ['Quem foi o primeiro rei do reino do norte, Israel, depois da divisão?','Jeroboão',['Davi','Saul'],'👑','Depois de Salomão, Jeroboão virou rei das tribos do norte.'],
 ['Qual filho de Salomão era rei de Judá quando o reino se dividiu?','Roboão',['Golias','Jonas'],'👑','Roboão, filho de Salomão, ficou como rei de Judá, no sul.'],
 ['No monte Carmelo, Elias orou e pediu fogo do céu. O que aconteceu?','Deus mandou fogo, e o povo viu que Ele é o Deus verdadeiro',['Começou a nevar','Nada aconteceu'],'🔥','Deus respondeu à oração de Elias com fogo do céu.'],
 ['Quem levava comida para Elias quando ele estava escondido perto de um riacho?','Corvos',['Leões','Peixes'],'🐦','Deus mandou corvos levarem pão e carne para Elias.'],
 ['Quem foi o ajudante de Elias que continuou o trabalho dele?','Eliseu',['Jonas','Arão'],'🧥','Eliseu ficou com o manto de Elias e continuou como profeta.'],
 ['Quanto tempo Jonas ficou dentro do grande peixe?','Três dias e três noites',['Um minuto','Um ano'],'🐋','Jonas orou a Deus dentro do peixe durante três dias e três noites.'],
 ['Quando o povo de Nínive ouviu a mensagem de Jonas, ele...','Se arrependeu, e Deus perdoou',['Riu e fugiu','Construiu um barco'],'🙏','O povo de Nínive mudou de atitude, e Deus teve misericórdia.'],
 ['Para fugir de Deus, Jonas entrou num...','Navio',['Avião','Camelo'],'⛵','Jonas entrou num navio, mas veio uma grande tempestade.'],
 ['Isaías foi um...','Profeta de Judá',['Rei do Egito','Pescador da Grécia'],'📜','Isaías levou a mensagem de Deus ao povo de Judá.'],
 ['Que rei de Judá, ainda menino, mandou consertar o templo?','Josias',['Faraó','Golias'],'👦','Josias virou rei com 8 anos e ajudou o povo a voltar para Deus.']],'confundiu as histórias da Bíblia');
addBanco('cc1s3Exper',[
 ['Se colocarmos areia na água e mexermos, a areia...','Não se dissolve e vai para o fundo',['Some todinha','Vira sal'],'🏖️','A areia não se dissolve: ela afunda e fica lá embaixo.'],
 ['O que acontece com uma poça de água depois de um dia de sol?','Ela seca, porque a água evapora',['Fica maior','Vira gelo'],'☀️','O calor do Sol faz a água da poça evaporar.'],
 ['Como as salinas fazem sal com a água do mar?','Deixam a água do mar evaporar no sol',['Cozinham peixe','Pintam a areia de branco'],'🧂','Nas salinas, a água do mar evapora no sol e o sal fica.'],
 ['O açúcar se dissolve mais rápido no chá...','Quente',['Gelado','Que está na geladeira'],'🍵','No líquido quente, o açúcar se dissolve mais depressa.'],
 ['Depois que o sal se dissolve, a água fica...','Transparente, mas salgada',['Branca como leite','Dura como pedra'],'💧','Não vemos mais o sal, mas ele continua lá: a água fica salgada.'],
 ['De onde sobe o vapor de água na cozinha?','Da panela com água fervendo',['Do gelo no congelador','Da água gelada'],'♨️','A água bem quente vira vapor, que sobe.'],
 ['Um sorvete derrete mais rápido...','No sol',['Na sombra','No congelador'],'🍦','O sol esquenta mais que a sombra, então o sorvete derrete mais rápido.'],
 ['Para comparar a terra do sol e a da sombra, o mais justo é...','Usar o mesmo tipo de terra nos dois lugares',['Usar uma terra diferente em cada lugar','Olhar um lugar só'],'⚖️','Num experimento justo, só uma coisa muda: o lugar.'],
 ['As nuvens são feitas de...','Gotinhas de água',['Algodão','Fumaça de fogueira'],'☁️','A água evapora, sobe e forma as nuvens de gotinhas.'],
 ['Uma camiseta molhada seca mais rápido...','No sol e com vento',['Dentro de um saco fechado','Na geladeira'],'👕','Sol e vento ajudam a água da roupa a evaporar.']],'confundiu o que aconteceu no experimento');
addBanco('cc1s4Exper',[
 ['O que fazer com uma garrafa plástica vazia?','Colocar no lixo reciclável',['Jogar no rio','Enterrar na praia'],'♻️','A garrafa no lixo reciclável pode virar uma coisa nova.'],
 ['Por que fechamos a torneira ao escovar os dentes?','Para não desperdiçar água limpa',['Para a pia não ficar triste','Para a escova secar'],'🚰','Água limpa é preciosa: não deixe correr à toa.'],
 ['Antes de chegar na torneira de casa, a água passa por...','Uma estação de tratamento',['Um vulcão','Uma fábrica de doces'],'🏭','Na estação de tratamento, a água é limpa antes de chegar em casa.'],
 ['Para deixar a água boa para beber em casa, usamos...','Um filtro de água',['Um saco de lixo','Um pano sujo'],'🫗','O filtro de casa segura sujeirinhas que não vemos.'],
 ['Num filtro, camadas de areia e pedrinhas servem para...','Segurar a sujeira',['Deixar a água doce','Esquentar a água'],'🪨','A areia e as pedrinhas seguram pedacinhos de sujeira.'],
 ['Pilhas usadas devem ir para...','Um ponto de coleta especial',['O lixo da cozinha','O rio'],'🔋','Pilhas têm coisas que poluem a terra. Vão para coleta especial.'],
 ['Barulho alto demais também é um tipo de...','Poluição',['Comida','Plantação'],'🔊','O barulho exagerado é a poluição sonora: incomoda e faz mal.'],
 ['Andar de bicicleta em vez de carro ajuda o ar porque...','A bicicleta não solta fumaça',['Faz mais barulho','Gasta mais gasolina'],'🚲','A bicicleta não solta fumaça: o ar fica mais limpo.'],
 ['Cascas de frutas e restos de verduras podem virar...','Adubo para as plantas',['Plástico novo','Vidro'],'🍌','O lixo orgânico pode virar adubo e ajudar a terra.'],
 ['Por que não jogamos lixo na rua?','O lixo entope os bueiros e pode causar enchente',['O lixo some sozinho','O lixo vira flor'],'🌧️','O lixo da rua vai para os bueiros e rios, entope e polui.']],'confundiu o que aconteceu no experimento');
addBanco('cc1s4Celula',[
 ['O cloroplasto precisa de quê para fazer o alimento da planta?','Luz do Sol',['Escuridão','Barulho'],'☀️','O cloroplasto usa a luz do Sol para fazer o alimento.'],
 ['De que cor é o cloroplasto?','Verde',['Azul','Roxo'],'🟢','O cloroplasto é verde, e por isso as folhas são verdes.'],
 ['A raiz da cenoura tem muitos cloroplastos?','Não, porque cresce no escuro da terra',['Sim, é cheia deles','Sim, e por isso é verde'],'🥕','Embaixo da terra não tem luz, então a raiz quase não tem cloroplastos.'],
 ['A parede celular ajuda a árvore a...','Ficar em pé, firme',['Voar','Andar'],'🌳','As paredes das células deixam a planta firme.'],
 ['Qual célula NÃO tem parede celular?','A célula animal',['A célula da folha','A célula do caule'],'🐾','Só as células das plantas têm parede. A animal tem só membrana.'],
 ['Quando regamos uma planta murcha, ela fica em pé de novo porque...','Os vacúolos enchem de água outra vez',['A planta toma sorvete','As folhas viram pedra'],'💧','Com água, os vacúolos enchem e a planta fica firme.'],
 ['O alimento que a planta faz com a luz é um tipo de...','Açúcar',['Sal','Areia'],'🍬','A planta faz um açúcar com a luz, a água e o ar.'],
 ['Além de fazer o próprio alimento, as plantas soltam no ar o...','Oxigênio que respiramos',['Fumaça preta','Gás de cozinha'],'🌬️','As plantas soltam oxigênio, o ar que precisamos para respirar.'],
 ['Para ver as células de uma folha, usamos...','Um microscópio',['Um termômetro','Uma balança'],'🔬','As células são pequeninas: só o microscópio mostra.'],
 ['Qual parte da célula vegetal é como um muro forte por fora?','A parede celular',['O vacúolo','O citoplasma'],'🧱','A parede celular é o muro firme da célula da planta.']],'confundiu as partes da célula vegetal');
addBanco('famBank',[
 ['O irmão do seu pai é o seu...','Tio',['Avô','Primo'],'👨','Os irmãos do pai e da mãe são os tios.'],
 ['A esposa do seu tio é a sua...','Tia',['Prima','Avó'],'👩','A esposa do tio também é tia.'],
 ['O pai do seu avô é o seu...','Bisavô',['Tio','Primo'],'👴','O pai do avô é o bisavô.'],
 ['Os filhos dos seus irmãos, um dia, serão os seus...','Sobrinhos',['Avós','Pais'],'👶','Os filhos dos irmãos são os sobrinhos.'],
 ['Irmãos que nasceram no mesmo dia, da mesma mãe, são...','Gêmeos',['Primos','Vizinhos'],'👯','Gêmeos nascem juntinhos, no mesmo parto.'],
 ['Uma receita de bolo que passou da bisavó para a avó e para a mãe é uma...','Tradição da família',['Briga de família','Regra da escola'],'🎂','Tradição é algo que passa de uma geração para outra.'],
 ['Quando a família se reúne no Natal, é um momento de...','Estar junto e agradecer',['Ficar cada um no seu canto','Brigar pelos presentes'],'🎄','Os encontros da família são para conviver, agradecer e celebrar.'],
 ['Quem é mais velho: o seu bisavô ou o seu avô?','O bisavô',['O avô','Os dois têm a mesma idade'],'⏳','O bisavô é o pai do avô: nasceu antes.'],
 ['Uma família pode ter...','Poucas ou muitas pessoas',['Só duas pessoas, sempre','Exatamente dez pessoas'],'🏠','Cada família tem o seu tamanho.'],
 ['O filho da sua irmã é o seu...','Sobrinho',['Primo','Avô'],'👦','O filho do irmão ou da irmã é o sobrinho.']],'confundiu os papéis na família');
addBanco('comBank',[
 ['Quem cuida das plantas e flores dos jardins?','O jardineiro',['O mecânico','O padeiro'],'🌷','O jardineiro planta, rega e poda os jardins.'],
 ['Quem pilota o avião?','O piloto',['O carteiro','O dentista'],'✈️','O piloto conduz o avião.'],
 ['Quem vende frutas e verduras na feira?','O feirante',['O bombeiro','O pedreiro'],'🍎','O feirante monta a barraca e vende na feira.'],
 ['Quem corta o cabelo das pessoas?','O cabeleireiro',['O encanador','O piloto'],'💇','O cabeleireiro corta e arruma o cabelo.'],
 ['Quem ajuda a cuidar da segurança das pessoas na cidade?','O policial',['A costureira','O jardineiro'],'👮','O policial ajuda a manter a cidade segura.'],
 ['Quem faz e conserta móveis de madeira?','O marceneiro',['O dentista','O piloto'],'🪚','O marceneiro trabalha com madeira: faz mesas, cadeiras e armários.'],
 ['Quem prepara a comida num restaurante?','O cozinheiro',['O carteiro','O policial'],'🧑‍🍳','O cozinheiro prepara os pratos do restaurante.'],
 ['Quem conserta os fios e as tomadas de uma casa?','O eletricista',['O padeiro','O jardineiro'],'💡','O eletricista cuida da eletricidade com segurança.'],
 ['A escola, a igreja e a praça são lugares da...','Comunidade',['Floresta','Lua'],'🏘️','São lugares onde as pessoas da comunidade se encontram.'],
 ['Quando os vizinhos se juntam para limpar a praça, isso se chama...','Mutirão',['Briga','Férias'],'🧹','Mutirão é quando muita gente se junta para ajudar num trabalho.']],'confundiu os trabalhos da comunidade');
addBanco('poteQual',[
 ['Você quer um sorvete hoje no parque. Usa o dinheiro de qual pote?','Gastar',['Investir','Guardar'],'🍦','Coisas para hoje saem do pote Gastar.'],
 ['Você está juntando para um jogo que custa R$ 30. Que pote é esse?','Guardar',['Gastar','Investir'],'🎮','Juntar para comprar algo depois é o pote Guardar.'],
 ['Por que não mexemos no pote Investir toda hora?','Porque o dinheiro precisa de tempo para crescer',['Porque o pote morde','Porque o pote é de vidro'],'⏳','O dinheiro investido cresce devagar, com o tempo.'],
 ['Quando a mesada chega, o primeiro passo é...','Dividir o dinheiro entre os três potes',['Gastar tudo na hora','Esconder no sofá'],'🫙','Primeiro dividimos; depois usamos cada pote para o seu objetivo.'],
 ['Um passeio no cinema no sábado sai de qual pote?','Gastar',['Investir','Guardar'],'🎬','Um passeio de agora sai do pote Gastar.'],
 ['Juntar dinheiro durante muitas semanas para uma viagem é...','Guardar',['Gastar','Investir'],'🧳','Juntar para um objetivo é o pote Guardar.'],
 ['O pote Investir ganhou R$ 1 a mais este mês. Esse dinheiro a mais se chama...','Rendimento',['Troco','Preço'],'📈','O dinheirinho que o investimento ganha é o rendimento.'],
 ['O pote Gastar ficou vazio antes do fim do mês. O melhor é...','Esperar a próxima mesada',['Pegar do pote Investir','Pegar do pote Guardar sem pensar'],'🗓️','Cada pote tem o seu objetivo. Esperar também é aprender!'],
 ['Você tem R$ 10 no Guardar e a meta é R$ 15. Quanto falta?','R$ 5',['R$ 25','R$ 10'],'🎯','15 − 10 = 5. Faltam R$ 5 para a meta.'],
 ['Juntar para o presente de aniversário da mamãe, daqui a um mês, é qual pote?','Guardar',['Investir','Gastar hoje mesmo'],'🎁','Para comprar mais adiante, usamos o pote Guardar.']],'confundiu os potes');
addBanco('matOrigem',[
 ['O mel vem...','Das abelhas',['Das vacas','Das pedras'],'🍯','As abelhas fazem o mel com o néctar das flores.'],
 ['O leite que tomamos vem, quase sempre,...','Da vaca',['Das árvores','Da areia'],'🥛','O leite vem da vaca e de outros animais, como a cabra.'],
 ['O sal de cozinha pode vir...','Da água do mar',['Do algodão','Das penas'],'🧂','Nas salinas, a água do mar evapora e sobra o sal.'],
 ['A rolha de cortiça vem...','Da casca de uma árvore',['Do petróleo','Do vidro'],'🍾','A cortiça é a casca grossa de uma árvore, o sobreiro.'],
 ['O alumínio da latinha é...','Um metal tirado de pedras do chão',['Uma planta','A pele de um animal'],'🥫','O alumínio vem de uma pedra chamada bauxita, tirada das minas.'],
 ['O carvão pode vir...','Da madeira queimada ou de dentro da terra',['Do mar','Das nuvens'],'⚫','O carvão vegetal vem da madeira; o carvão mineral fica embaixo da terra.'],
 ['Os tijolos são fabricados com...','Barro cozido no forno',['Algodão','Mel'],'🧱','O barro é moldado e vai ao forno até ficar duro.'],
 ['O papel reciclado é feito com...','Papel usado',['Areia nova','Leite'],'♻️','O papel usado é molhado, moído e vira papel de novo.'],
 ['O ouro e a prata são...','Metais tirados de minas',['Plantas da floresta','Tecidos'],'💍','Ouro e prata são metais que ficam escondidos nas pedras.'],
 ['A gasolina dos carros é feita do...','Petróleo',['Algodão','Mel'],'⛽','A gasolina é fabricada com o petróleo, como o plástico.']],'confundiu de onde vem o material');

MISSOES.push(
  {icone:'🧩',materia:'Português',texto:'Brincadeira das sílabas: escreva SA-PA-TO, CA-SA-CO e BO-NE-CA em papeizinhos, uma sílaba em cada. Tire ou troque um papelzinho e descubra a palavra nova!'},
  {icone:'🛠️',materia:'Ciências',texto:'Caça aos materiais: ache em casa 5 objetos e conte ao papai de que material cada um é feito e por que esse material foi escolhido.'});

LUMI_CURIOSIDADES.push(
  'O hipopótamo não sabe nadar: ele anda pelo fundo do rio e dá pulinhos!','O pica-pau bate o bico na árvore muitas vezes por segundo, e não fica com dor de cabeça.',
  'O peixe-boi, que vive no Brasil, come plantas da água e passa muitas horas por dia comendo.','O lobo-guará, o lobo de pernas compridas do Brasil, adora comer uma fruta chamada lobeira.',
  'A língua tem milhares de pontinhos que sentem o gosto da comida.','Quando a gente fica com vergonha, o rosto fica vermelho porque chega mais sangue nele.',
  'O maior osso do nosso corpo é o fêmur, o osso da coxa.','Saturno é tão leve para o seu tamanho que, numa banheira gigante, ele boiaria!',
  'Em Vênus, um dia dura mais que um ano inteiro de lá!','Plutão já foi chamado de planeta. Hoje ele é chamado de planeta anão.',
  'O Monte Everest é a montanha mais alta do mundo.','O cacto guarda água dentro do caule para aguentar o calor do deserto.',
  'Brasília, a capital do Brasil, ficou pronta em 1960.','O Rio São Francisco atravessa cinco estados do Brasil.',
  'O tucano usa o bico enorme para pegar frutas e também para se refrescar no calor.',
);
LUMI_ADIVINHAS.push(['O que é, o que é? Tem muitas cabeças, mas não sabe pensar.','A caixa de fósforos!'],['O que é, o que é? É surdo e mudo, mas conta tudo.','O livro!']);
/* ================= LOTE 21 · 20/12/2026 · sílabas mais difíceis, acidentes em casa, comparar preços, classificar por cor/forma/tamanho, bancos ampliados ================= */
/* ---- Português: sílabas mais difíceis, como PRA-TO, POR-TA e BLU-SA (EF02LP04) ---- */
/* [figura, começo, sílaba certa, fim, sem a 2ª consoante, letras invertidas] */
const SIL_CCV=[['🍽️','','PRA','TO','PA','PAR'],['💪','','BRA','ÇO','BA','BAR'],['🌱','','GRA','MA','GA','GAR'],['🌾','','TRI','GO','TI','TIR'],['🏹','','FLE','CHA','FE','FEL'],
  ['👚','','BLU','SA','BU','BUL'],['🪧','','PLA','CA','PA','PAL'],['📎','','CLI','PE','CI','CIL'],['🌍','','GLO','BO','GO','GOL'],['🍓','','FRU','TA','FU','FUR'],
  ['🐉','','DRA','GÃO','DA','DAR'],['⚫','','PRE','TO','PE','PER'],['📖','LI','VRO','','VO','VOR'],['🦓','ZE','BRA','','BA','BAR'],['🐍','CO','BRA','','BA','BAR'],['🧒','','CRI','ANÇA','CI','CIR']];
/* [figura, sílaba certa, fim, sem a consoante do fim, letras invertidas] */
const SIL_CVC=[['🚪','POR','TA','PO','PRO'],['✉️','CAR','TA','CA','CRA'],['🦵','PER','NA','PE','PRE'],['🍴','GAR','FO','GA','GRA'],['🎪','CIR','CO','CI','CRI'],
  ['⛵','BAR','CO','BA','BRA'],['🐢','TAR','TARUGA','TA','TRA'],['💂','SOL','DADO','SO','SLO'],['👖','CAL','ÇA','CA','CLA'],['🐜','FOR','MIGA','FO','FRO'],
  ['🪢','COR','DA','CO','CRO'],['🥧','TOR','TA','TO','TRO'],['🐷','POR','CO','PO','PRO'],['🦋','BOR','BOLETA','BO','BRO']];
/* [figura, certa, sem uma consoante, letras invertidas, sílaba difícil] */
const SIL_ESCR=[['🚲','BICICLETA','BICILETA','BICICELTA','CLE'],['🪐','PLANETA','PANETA','PALNETA','PLA'],['⭐','ESTRELA','ESTELA','ESTERLA','TRE'],['🎁','PRESENTE','PESENTE','PERSENTE','PRE'],
  ['🐐','CABRA','CABA','CABAR','BRA'],['🐯','TIGRE','TIGE','TIGER','GRE'],['🪨','PEDRA','PEDA','PEDAR','DRA'],['🦗','GRILO','GILO','GIRLO','GRI'],['🏆','TROFÉU','TOFÉU','TORFÉU','TRO'],
  ['🌸','FLOR','FOR','FOLR','FLOR'],['🪴','PLANTA','PANTA','PALNTA','PLAN'],['🍦','SORVETE','SOVETE','SROVETE','SOR'],['🦇','MORCEGO','MOCEGO','MROCEGO','MOR'],['🤸','BRINCAR','BINCAR','BIRNCAR','BRIN']];
const silVisual=(e,pre,pos)=>`<div class="emo" style="font-size:64px">${e}</div><div class="big" style="font-size:42px;letter-spacing:3px">${pre}<span style="color:var(--pri);border-bottom:4px solid var(--pri);padding:0 8px">?</span>${pos}</div>`;
Object.assign(GEN,{
  silCCV(){const [e,pre,t,pos,w1,w2]=pick(SIL_CCV),pal=pre+t+pos;
    return{skill:'Sílabas com duas consoantes',text:'Qual sílaba completa a palavra?',speak:`Qual sílaba completa a palavra ${pal.toLowerCase()}?`,visual:silVisual(e,pre,pos),desc:'ccv '+pal,optClass:'txt',
      options:shuffle([{v:t,label:t,ok:true,type:null},{v:w1,label:w1,ok:false,type:'esqueceu a segunda consoante'},{v:w2,label:w2,ok:false,type:'inverteu as letras da sílaba'}]),
      hint:'Fale a palavra bem devagar, esticando cada som. Quantos sons você escuta antes da vogal?',
      explain:`Escreve-se ${pal}. Na sílaba ${t} tem duas consoantes juntinhas, ${t[0]} e ${t[1]}, e depois a vogal.`,respFala:pal.toLowerCase()}},
  silCVC(){const [e,t,pos,w1,w2]=pick(SIL_CVC),pal=t+pos;
    return{skill:'Sílabas com consoante no fim',text:'Qual sílaba completa a palavra?',speak:`Qual sílaba completa a palavra ${pal.toLowerCase()}?`,visual:silVisual(e,'',pos),desc:'cvc '+pal,optClass:'txt',
      options:shuffle([{v:t,label:t,ok:true,type:null},{v:w1,label:w1,ok:false,type:'esqueceu a consoante do fim da sílaba'},{v:w2,label:w2,ok:false,type:'inverteu as letras da sílaba'}]),
      hint:'Fale devagar a primeira sílaba. Ela termina com a vogal ou tem mais um som depois?',
      explain:`Escreve-se ${pal}. A sílaba ${t} termina com ${t[t.length-1]}: primeiro vem ${t.slice(0,2)}, depois o ${t[t.length-1]}.`,respFala:pal.toLowerCase()}},
  silEscrita(){const [e,c,w1,w2,s]=pick(SIL_ESCR);
    return{skill:'Escrever sílabas difíceis',text:'Qual palavra está escrita certa?',speak:`Qual palavra está escrita certa? ${c.toLowerCase()}.`,visual:`<div class="emo" style="font-size:72px">${e}</div>`,desc:'escrita '+c,optClass:'txt',
      options:shuffle([{v:c,label:c,ok:true,type:null},{v:w1,label:w1,ok:false,type:'esqueceu a segunda consoante'},{v:w2,label:w2,ok:false,type:'inverteu as letras da sílaba'}]),
      hint:'Leia cada opção em voz alta, bem devagar. Qual soa igual à palavra?',
      explain:`O certo é ${c}. Repare na parte ${s}: todas as letras aparecem, na ordem em que a gente fala.`,respFala:c.toLowerCase()}},
});
POR_LESSONS.push(
  {id:'silabas-dificeis',titulo:'Sílabas mais difíceis: prato, porta, blusa',icone:'🔠',bncc:'EF02LP04',
   slides:[{t:'Muitas sílabas têm uma consoante e uma vogal, como PA e TO. Mas algumas têm duas consoantes juntinhas antes da vogal: PRA de PRATO, BLU de BLUSA.',v:'<div class="big" style="font-size:34px"><b style="color:var(--pri)">PRA</b>·TO &nbsp; <b style="color:var(--pri)">BLU</b>·SA</div><div class="emo" style="font-size:44px">🍽️ 👚</div>'},
    {t:'Outras sílabas têm uma consoante no fim, depois da vogal: POR de PORTA, SOL de SOLDADO.',v:'<div class="big" style="font-size:34px"><b style="color:var(--pri)">POR</b>·TA &nbsp; <b style="color:var(--pri)">SOL</b>·DADO</div><div class="emo" style="font-size:44px">🚪 💂</div>'},
    {t:'O truque: fale bem devagar, esticando os sons. PRRRA tem o R logo depois do P. POORR tem o R no fim. Escreva as letras na ordem em que você escuta!',v:'<div class="big" style="font-size:30px">P + R + A = PRA<br>P + O + R = POR</div>'}],
   practice:['silCCV','silCVC','silEscrita','silCCV','silCVC','silEscrita'],quiz:['silCVC','silCCV','silEscrita','silCCV','silCVC']});

/* ---- Ciências: acidentes em casa, como prevenir (EF02CI03) ---- */
Object.assign(GEN,{
  acidPrevenir:bk('Prevenir acidentes','não percebeu o perigo',[
    ['O cabo da panela no fogão deve ficar...','Virado para dentro do fogão',['Virado para fora, onde alguém pode bater','Pendurado para a criança alcançar'],'🍳','Com o cabo para dentro, ninguém esbarra e a panela quente não cai.'],
    ['Seus brinquedos ficaram espalhados no meio da escada. O que fazer?','Guardar, para ninguém tropeçar',['Deixar lá, que alguém guarda','Colocar mais brinquedos'],'🧸','Brinquedo no chão ou na escada faz a gente tropeçar e cair.'],
    ['Por que não corremos dentro de casa de meia, no chão liso?','Porque a meia escorrega e podemos cair',['Porque a meia fica triste','Porque o chão fica mais quente'],'🧦','Meia no chão liso escorrega muito. Ande devagar ou use chinelo.'],
    ['Um saco plástico grande é perigoso para brincar porque...','Pode tampar o nariz e a boca e sufocar',['É muito pesado','Faz cócegas'],'🛍️','Nunca coloque saco plástico na cabeça: ele impede de respirar.'],
    ['Por que a criança não deve colocar moedinhas e botões na boca?','Porque pode engasgar',['Porque são gostosos','Porque crescem na barriga'],'🪙','Objetos pequenos podem entalar na garganta. Boca é só para comida.'],
    ['A tomada sem uso perto do chão fica mais segura com...','Um protetor de tomada',['Um garfo enfiado','Um pedaço de papel molhado'],'🔌','O protetor tampa os buracos da tomada e evita choque.'],
    ['Os remédios e produtos de limpeza devem ficar...','Guardados no alto ou trancados',['No chão, junto dos brinquedos','Dentro da geladeira com o suco'],'🧴','Longe do alcance das crianças, ninguém toma ou bebe por engano.'],
    ['Para pegar um livro na prateleira alta, o certo é...','Pedir ajuda a um adulto',['Subir numa pilha de cadeiras','Escalar a prateleira'],'📚','Subir em coisas que balançam pode fazer a gente cair. Peça ajuda!'],
    ['Ao andar de bicicleta ou patinete, usamos...','Capacete',['Chapéu de festa','Óculos de natação'],'🚲','O capacete protege a cabeça se a gente cair.'],
    ['Por que a criança não fica sozinha perto de balde ou piscina com água?','Porque pode cair e se afogar',['Porque a água fica brava','Porque a água esfria'],'🪣','Mesmo pouca água é perigosa para crianças pequenas. Sempre com um adulto olhando.'],
    ['O fio do carregador ficou atravessado no caminho. O que pode acontecer?','Alguém pode tropeçar',['O fio vira cobra','Nada, fio não faz mal'],'🔋','Fios no caminho fazem tropeçar. Deixe-os encostados na parede.'],
    ['Por que não brincamos com bola dentro da cozinha?','Porque tem coisas quentes e que quebram',['Porque a bola não gosta de cozinha','Porque a bola some'],'⚽','Na cozinha tem fogão, panelas e copos. Bola é lá fora!'],
    ['Antes de atravessar a garagem de casa, a criança deve...','Ver se não tem carro manobrando',['Sair correndo sem olhar','Fechar os olhos'],'🚗','O motorista pode não ver uma criança pequena atrás do carro.'],
    ['Por que fechamos o portão e o portãozinho da escada para o irmão bebê?','Para ele não cair nem sair para a rua',['Para ele ficar bravo','Para o portão não enferrujar'],'👶','Bebês ainda não percebem o perigo. Os adultos protegem com portõezinhos.']]),
  acidSocorro:bk('Se acontecer um acidente','fez a coisa errada no acidente',[
    ['Você queimou um pouquinho o dedo. O que fazer primeiro?','Colocar o dedo na água corrente e avisar um adulto',['Passar manteiga','Passar pasta de dente'],'💧','Água corrente fresca alivia a queimadura. Manteiga e pasta de dente não ajudam.'],
    ['Você cortou o dedo de leve. O que fazer?','Avisar um adulto, lavar e colocar um curativo',['Esconder e não contar','Colocar terra em cima'],'🩹','Lavar tira a sujeira, e o curativo protege enquanto sara.'],
    ['Qual é o número para chamar a ambulância, o SAMU?','192',['190','193'],'🚑','O SAMU atende no 192. Os bombeiros, no 193, e a polícia, no 190.'],
    ['Qual é o número dos bombeiros?','193',['192','190'],'🚒','Os bombeiros atendem no 193.'],
    ['Qual é o número da polícia?','190',['192','193'],'🚓','A polícia atende no 190.'],
    ['Alguém levou um choque e ainda está encostado no fio. O que a criança faz?','Não encosta na pessoa e chama um adulto correndo',['Puxa a pessoa com a mão','Joga água no fio'],'⚡','Quem encosta pode levar choque também. Chame um adulto, que desliga a energia.'],
    ['Você viu fumaça saindo do quarto. O que fazer?','Sair de perto e avisar um adulto',['Ir lá ver de perto','Se esconder debaixo da cama'],'💨','Fumaça pode ser fogo. Saia e avise um adulto para chamar os bombeiros.'],
    ['Você bateu a cabeça com força. O que fazer?','Contar para um adulto',['Não contar para ninguém','Voltar a pular na hora'],'🤕','Batida forte na cabeça precisa que um adulto veja.'],
    ['Seu irmãozinho colocou um produto de limpeza na boca. O que fazer?','Chamar um adulto na hora',['Dar mais um pouco para ele','Esperar para ver'],'☎️','O adulto sabe a quem ligar e o que fazer. Avise rápido!'],
    ['Para ligar pedindo ajuda, é importante saber...','O endereço de casa',['O nome do desenho preferido','A cor do sofá'],'🏠','Com o endereço, a ajuda sabe onde chegar.'],
    ['O joelho ralou e saiu um pouco de sangue. Primeiro...','Lavar com água e sabão',['Passar areia','Lamber o machucado'],'🦵','Água e sabão tiram a sujeira e ajudam a não infeccionar.'],
    ['Por que não ligamos para o 192 de brincadeira?','Porque alguém de verdade pode precisar da ambulância',['Porque a ligação é muito cara','Porque o telefone quebra'],'📞','Os números de emergência são para ajudar quem está em perigo.']]),
  acidOnde:bk('Lugar seguro','guardou no lugar perigoso',[
    ['Onde é mais seguro deixar a faca depois de usar?','Na gaveta, com a ponta para baixo ou guardada',['Na beira da mesa','No sofá'],'🔪','Guardada, ninguém se corta sem querer.'],
    ['Onde guardar a água sanitária?','Num armário alto ou trancado',['Numa garrafa de refrigerante','No chão do quarto'],'🧴','Nunca coloque produto de limpeza em garrafa de bebida: alguém pode beber.'],
    ['Onde deve ficar o copo de vidro com suco?','No meio da mesa',['Na beiradinha da mesa','No chão do corredor'],'🥛','No meio da mesa, o copo não cai tão fácil.'],
    ['Onde é melhor colocar a panela quente que saiu do fogo?','Em cima de um descanso de panela, longe das crianças',['No chão da sala','Na cadeira'],'🍲','A panela quente queima. Ela fica num lugar alto e firme.'],
    ['Onde guardar os fósforos?','Num lugar alto, longe das crianças',['Na caixa de brinquedos','Na mochila da escola'],'🔥','Fósforo é coisa de adulto e fica longe das crianças.'],
    ['Os remédios ficam mais seguros...','Na caixa de remédios, no alto',['Na mesinha de cabeceira da criança','No meio dos doces'],'💊','No alto, a criança não pega por engano.'],
    ['Onde estender o fio do ferro de passar?','Longe do caminho, sem ficar pendurado',['Atravessado na porta','Pendurado onde a criança puxa'],'👕','Se alguém puxa o fio, o ferro quente pode cair.'],
    ['Onde deixar a tesoura de ponta depois de cortar?','No estojo ou na gaveta',['No chão da sala','Na cama'],'✂️','Guardada, a tesoura não machuca ninguém.'],
    ['Onde é seguro brincar de pular?','No chão, num lugar livre',['Na beirada da janela','Em cima da mesa de vidro'],'🤸','Longe de janelas e vidros, a brincadeira fica segura.'],
    ['Os sacos plásticos devem ficar...','Guardados, longe dos bebês',['No berço do bebê','Na cabeça, como chapéu'],'🛍️','Saco plástico pode sufocar. Fica longe dos pequenos.'],
    ['A escada de pintar paredes, depois de usada, fica...','Fechada e guardada',['Aberta para as crianças subirem','No meio do corredor'],'🪜','Escada aberta convida a subir e pode cair.'],
    ['Onde ficam as pilhas pequenas, redondinhas, do controle?','Guardadas longe das crianças',['Soltas no tapete','Na boca, para não perder'],'🔋','Pilhas pequenas são perigosas se forem engolidas.']]),
});
CIE_LESSONS.push(
  {id:'acidentes-casa',titulo:'Acidentes em casa: como prevenir',icone:'🦺',bncc:'EF02CI03',
   slides:[{t:'A maioria dos acidentes em casa pode ser evitada! Brinquedo guardado não faz tropeçar, e o cabo da panela virado para dentro não deixa ninguém esbarrar.',v:'<div class="emo" style="font-size:52px">🧸📦 · 🍳↩️</div>'},
    {t:'Coisas perigosas ficam guardadas no alto ou trancadas: remédios, produtos de limpeza, fósforos, facas e sacos plásticos.',v:'<div class="emo" style="font-size:48px">💊 🧴 🔥 🔪 🛍️ ⬆️🔒</div>'},
    {t:'Se acontecer um acidente, chame um adulto. Números de ajuda: 192 é a ambulância, 193 os bombeiros e 190 a polícia. Nunca ligue de brincadeira!',v:'<div class="big" style="font-size:28px;line-height:1.7">🚑 192 · 🚒 193 · 🚓 190</div>'}],
   practice:['acidPrevenir','acidOnde','acidSocorro','acidPrevenir','acidOnde','acidSocorro'],quiz:['acidSocorro','acidPrevenir','acidOnde','segCasa','acidSocorro']});

/* ---- Dinheiro: comparar preços e escolher ---- */
const LOJAS3=[['🔴','Loja Vermelha'],['🔵','Loja Azul'],['🟢','Loja Verde']];
Object.assign(GEN,{
  precoBarato(){const L=LIM[nv('Mais barato')],it=pick(ITENS_LOJA);let p;do{p=[rnd(2,L),rnd(2,L),rnd(2,L)]}while(new Set(p).size<3);
    const ord=[...p].sort((a,b)=>a-b),i=p.indexOf(ord[0]);
    return{skill:'Mais barato',text:`${cap1(it[1])}: o mesmo produto em três lojas. Onde está mais barato?`,speak:`${cap1(it[1])} em três lojas. Onde está mais barato?`,
      visual:`<div class="emo" style="font-size:52px">${it[0]}</div><div class="big" style="font-size:24px;line-height:1.7">${LOJAS3.map((l,k)=>`${l[0]} R$ ${p[k]}`).join('<br>')}</div>`,
      desc:`barato ${it[1]} ${p.join('-')}`,optClass:'sent',
      options:LOJAS3.map((l,k)=>({v:k,label:`${l[0]} ${l[1]}`,ok:k===i,type:k===i?null:(p[k]===ord[2]?'escolheu o preço maior':'escolheu o preço do meio')})),
      hint:'Mais barato é o menor preço. Compare os números um por um.',explain:`Os preços são ${p.join(', ')} reais. O menor é ${ord[0]}: na ${LOJAS3[i][1]} está mais barato.`}},
  precoEconomia:comoNum(()=>{const L=LIM[nv('Economizar')],a=rnd(4,L),b=rnd(2,a-1),r=a-b,it=pick(ITENS_LOJA);
    return{skill:'Economizar',text:`${cap1(it[1])} custa R$ ${a} numa loja e R$ ${b} em outra. Quanto você economiza comprando na mais barata?`,speak:`${it[1]} custa ${a} reais numa loja e ${b} reais em outra. Quanto você economiza comprando na mais barata?`,
      visual:`<div class="emo" style="font-size:52px">${it[0]}</div><div class="big" style="font-size:26px">R$ ${a} &nbsp;×&nbsp; R$ ${b}</div>`,desc:`economia ${a} − ${b}`,
      options:opts(r,[{v:a+b,type:'somou em vez de subtrair'},{v:b,type:'respondeu o preço'},{v:r+1,type:'errou a conta'}]),
      hint:'Economizar é a diferença: o preço maior menos o preço menor.',explain:`${a} menos ${b} dá ${r}. Comprando na loja mais barata, sobram R$ ${r} no bolso.`}}),
  precoEscolher:bk('Escolher bem','escolheu sem comparar',[
    ['Antes de comprar um brinquedo, o que é bom fazer?','Ver o preço em mais de uma loja',['Comprar no primeiro lugar sem olhar','Pagar o dobro'],'🔍','Pesquisar preço ajuda a pagar menos pela mesma coisa.'],
    ['Dois sucos iguais: um custa R$ 5 e o outro R$ 3. Qual é a melhor escolha?','O de R$ 3',['O de R$ 5','Os dois juntos'],'🧃','Se são iguais, o mais barato deixa mais dinheiro para depois.'],
    ['Para comparar preços de verdade, os produtos precisam ser...','Iguais ou do mesmo tamanho',['De cores diferentes','De tamanhos bem diferentes'],'⚖️','Só dá para comparar direito coisas iguais, ou do mesmo tamanho.'],
    ['Uma caixa com 6 lápis custa R$ 6. Uma com 12 lápis iguais custa R$ 6 também. Qual vale mais a pena?','A de 12 lápis',['A de 6 lápis','Tanto faz'],'✏️','Pelo mesmo preço, a caixa de 12 lápis traz o dobro.'],
    ['O que quer dizer "promoção"?','Um preço mais baixo por um tempo',['Um preço mais alto','Uma loja fechada'],'🏷️','Na promoção, a loja abaixa o preço por alguns dias.'],
    ['Um brinquedo está em promoção, mas você não precisa nem quer ele. O melhor é...','Não comprar',['Comprar só porque está barato','Comprar dois'],'🤔','Barato não quer dizer necessário. Guarde o dinheiro para o que importa.'],
    ['Onde ver o preço de um produto no mercado?','Na etiqueta ou na prateleira',['No céu','Na sola do sapato'],'🏪','O preço fica na etiqueta do produto ou na plaquinha da prateleira.'],
    ['Um tênis barato que estraga em uma semana é uma boa compra?','Não, porque vai precisar comprar outro logo',['Sim, porque é barato','Sim, porque é colorido'],'👟','Às vezes o mais barato sai caro: vale olhar se a coisa é boa e dura.'],
    ['Na feira, no fim do dia, as frutas muitas vezes ficam...','Mais baratas',['Mais caras','De graça para sempre'],'🍎','No fim da feira, os feirantes costumam baixar o preço para vender tudo.'],
    ['Você tem R$ 10. A bola custa R$ 8 numa loja e R$ 12 na outra. Onde você consegue comprar?','Na loja de R$ 8',['Na loja de R$ 12','Em nenhuma'],'⚽','Com R$ 10, só dá para comprar na loja em que a bola custa R$ 8.'],
    ['Comparar preços serve para...','Pagar menos e sobrar dinheiro',['Gastar mais rápido','Perder tempo à toa'],'💰','O que sobra pode ir para o pote Guardar!'],
    ['Um caderno custa R$ 7 na papelaria e R$ 9 no mercado. Onde ele é mais caro?','No mercado',['Na papelaria','Custa igual'],'📒','9 é maior que 7: no mercado o caderno é mais caro.']]),
});
FIN_LESSONS.push(
  {id:'comparar-precos',titulo:'Comparar preços e escolher',icone:'🏷️',bncc:'EF02MA20',
   slides:[{t:'A mesma coisa pode ter preços diferentes em lojas diferentes. Comparar é olhar os preços antes de comprar.',v:'<div class="emo" style="font-size:52px">🧸</div><div class="big" style="font-size:26px;line-height:1.6">🔴 R$ 15 · 🔵 R$ 12 · 🟢 R$ 18</div>'},
    {t:'O mais barato é o menor preço. Aqui, R$ 12. E quanto economizamos em vez de pagar R$ 15? 15 menos 12: R$ 3!',v:'<div class="big" style="font-size:30px">15 − 12 = 3</div><div class="emo" style="font-size:44px">🐷 +3</div>'},
    {t:'Mas atenção: compare coisas iguais, veja se é boa e dura, e pense se você precisa mesmo. Barato não é motivo para comprar!',v:'<div class="emo" style="font-size:48px">⚖️ 👀 🤔</div>'}],
   practice:['precoBarato','precoEconomia','precoEscolher','precoBarato','precoEconomia','precoEscolher'],quiz:['precoEconomia','precoBarato','precoEscolher','precoEconomia','precoBarato']});

/* ---- Lógica: classificar por cor, forma e tamanho ---- */
const CL_CORES=[['vermelho','🔴','🟥','❤️'],['laranja','🟠','🟧','🧡'],['amarelo','🟡','🟨','💛'],['verde','🟢','🟩','💚'],['azul','🔵','🟦','💙'],['roxo','🟣','🟪','💜']];
const CL_FORMAS=['círculo','quadrado','coração'];
const clFig=(c,f,g)=>`<span style="font-size:${g?64:34}px;display:inline-block;vertical-align:middle;margin:0 6px">${CL_CORES[c][f+1]}</span>`;
const clLinha=(its,num)=>`<div style="display:flex;justify-content:center;align-items:flex-end;flex-wrap:wrap;gap:6px">${its.map((x,k)=>`<div style="text-align:center">${clFig(...x)}${num?`<div style="font-weight:800;font-size:18px">${k+1}</div>`:''}</div>`).join('')}</div>`;
const outro=(n,ex)=>{let v;do{v=rnd(0,n-1)}while(v===ex);return v};
Object.assign(GEN,{
  classDiferente(){const at=pick(['cor','forma','tamanho']),pos=rnd(0,3),its=[];
    const bc=rnd(0,5),bf=rnd(0,2),bg=Math.random()<.5;
    for(let k=0;k<4;k++){const odd=k===pos;
      if(at==='cor')its.push([odd?outro(6,bc):bc,rnd(0,2),Math.random()<.5]);
      else if(at==='forma')its.push([rnd(0,5),odd?outro(3,bf):bf,Math.random()<.5]);
      else its.push([rnd(0,5),rnd(0,2),odd?!bg:bg])}
    const nome={cor:'a COR',forma:'a FORMA',tamanho:'o TAMANHO'}[at],o=its[pos];
    const exp=at==='cor'?`Três são de cor ${CL_CORES[bc][0]}. O número ${pos+1} é ${CL_CORES[o[0]][0]}.`:at==='forma'?`Três têm a forma de ${CL_FORMAS[bf]}. O número ${pos+1} é um ${CL_FORMAS[o[1]]}.`:`Três são ${bg?'grandes':'pequenos'}. O número ${pos+1} é ${o[2]?'grande':'pequeno'}.`;
    return{skill:'Classificar',text:`Qual tem ${nome} diferente dos outros?`,visual:clLinha(its,true),desc:`dif ${at} ${its.map(x=>x.join('')).join(' ')}`,optClass:'txt',
      options:[0,1,2,3].map(k=>({v:k,label:String(k+1),ok:k===pos,type:k===pos?null:'não viu a regra do grupo'})),
      hint:`Olhe só ${nome.toLowerCase()} de cada figura. Esqueça o resto!`,explain:exp}},
  classRegra(){const r=pick(['cor','forma','tamanho']),c=rnd(0,5),f=rnd(0,2),fs=shuffle([0,1,2]),cs=shuffle([0,1,2,3,4,5]).slice(0,3),g=Math.random()<.5,gs=shuffle(Math.random()<.5?[true,true,false]:[true,false,false]);
    const its=r==='cor'?fs.map((x,k)=>[c,x,gs[k]]):r==='forma'?cs.map((x,k)=>[x,f,gs[k]]):cs.map((x,k)=>[x,fs[k],g]);
    const cert={cor:'A mesma cor',forma:'A mesma forma',tamanho:'O mesmo tamanho'}[r];
    const exp=r==='cor'?`Todas são de cor ${CL_CORES[c][0]}, mas as formas e os tamanhos mudam.`:r==='forma'?`Todas têm a forma de ${CL_FORMAS[f]}, mas as cores e os tamanhos mudam.`:`Todas são ${g?'grandes':'pequenas'}, mas as cores e as formas mudam.`;
    return{skill:'Regra do grupo',text:'O que estas figuras têm em comum?',visual:clLinha(its,false),desc:`regra ${r} ${its.map(x=>x.join('')).join(' ')}`,optClass:'sent',
      options:shuffle(['A mesma cor','A mesma forma','O mesmo tamanho'].map(v=>({v,label:v,ok:v===cert,type:v===cert?null:'não viu a regra do grupo'}))),
      hint:'Pergunte uma coisa de cada vez: as cores são iguais? As formas? Os tamanhos?',explain:exp}},
  classGrupo:bk('Separar em grupos','não viu a regra do grupo',[
    ['Qual destes NÃO é uma fruta?','🚗 Carro',['🍎 Maçã','🍌 Banana'],'🧺','Maçã e banana são frutas. Carro é um meio de transporte.'],
    ['Qual destes NÃO é um animal que voa?','🐄 Vaca',['🦅 Águia','🐝 Abelha'],'🪽','Águia e abelha voam. A vaca anda no pasto.'],
    ['Qual destes NÃO é uma roupa?','🥄 Colher',['👕 Camiseta','🧦 Meia'],'👗','Camiseta e meia vestimos. Colher é de comer.'],
    ['Qual destes NÃO vive na água?','🦒 Girafa',['🐟 Peixe','🐙 Polvo'],'🌊','Peixe e polvo vivem na água. A girafa vive na savana.'],
    ['Qual destes NÃO é um meio de transporte?','🍕 Pizza',['🚌 Ônibus','🚲 Bicicleta'],'🛣️','Ônibus e bicicleta levam pessoas. Pizza é comida!'],
    ['Qual destes NÃO é material da escola?','🛁 Banheira',['✏️ Lápis','📏 Régua'],'🎒','Lápis e régua vão na mochila. Banheira fica no banheiro.'],
    ['Qual destes NÃO é um instrumento musical?','🧹 Vassoura',['🥁 Tambor','🎸 Violão'],'🎵','Tambor e violão fazem música. A vassoura varre.'],
    ['Qual destes NÃO é redondo?','📏 Régua',['⚽ Bola','🍊 Laranja'],'⚪','Bola e laranja são redondas. A régua é comprida e reta.'],
    ['Qual destes NÃO é gelado?','☕ Café quentinho',['🍦 Sorvete','🧊 Gelo'],'❄️','Sorvete e gelo são gelados. O café quentinho é quente.'],
    ['Qual destes NÃO tem rodas?','🪑 Cadeira comum',['🚗 Carro','🛹 Skate'],'🛞','Carro e skate têm rodas. A cadeira comum tem pés.'],
    ['Qual destes NÃO é um legume ou verdura?','🍬 Bala',['🥕 Cenoura','🥬 Alface'],'🥗','Cenoura e alface vêm da horta. Bala é doce de fábrica.'],
    ['Qual destes NÃO tem penas?','🐶 Cachorro',['🐔 Galinha','🦜 Papagaio'],'🪶','Galinha e papagaio são aves e têm penas. O cachorro tem pelos.'],
    ['Qual destes NÃO serve para escrever?','🍴 Garfo',['🖊️ Caneta','🖍️ Giz de cera'],'📝','Caneta e giz de cera escrevem. O garfo é para comer.'],
    ['Qual destes NÃO é usado na chuva?','🕶️ Óculos de sol',['☂️ Guarda-chuva','🥾 Bota de borracha'],'🌧️','Guarda-chuva e bota protegem da chuva. Óculos de sol são para dias de sol.']]),
});
LOG_LESSONS.push(
  {id:'classificar',titulo:'Classificar por cor, forma e tamanho',icone:'🔷',bncc:'EF02MA10',
   slides:[{t:'Classificar é juntar as coisas que se parecem. Podemos juntar pela cor: todos os vermelhos juntos!',v:clLinha([[0,0,true],[0,1,false],[0,2,true]],false)},
    {t:'Também podemos juntar pela forma, como todos os corações, mesmo de cores diferentes. Ou pelo tamanho: os grandes de um lado, os pequenos do outro.',v:clLinha([[4,2,true],[3,2,false],[2,2,true]],false)+clLinha([[1,0,true],[5,1,true],[3,0,true]],false)},
    {t:'O truque: olhe uma coisa de cada vez. Primeiro só a cor. Depois só a forma. Depois só o tamanho.',v:'<div class="emo" style="font-size:48px">🎨 → 🔷 → 📏</div>'}],
   practice:['classDiferente','classRegra','classGrupo','classDiferente','classRegra','classGrupo'],quiz:['classRegra','classDiferente','classGrupo','classDiferente','classRegra']});

/* ---- Bancos ampliados (ela já viu metade ou mais das perguntas) ---- */
L_SSS.push(['a','ss','ustar','😨','assustar'],['pa','ss','ear','🚶','passear'],['ma','ss','agem','💆','massagem'],['o','ss','inho','🦴','ossinho'],['a','ss','oprar','💨','assoprar'],['pa','ss','agem','🎫','passagem'],['so','ss','egado','😌','sossegado'],
  ['ro','s','eira','🌹','roseira'],['ca','s','amento','💒','casamento'],['pre','s','ilha','🎀','presilha'],['ca','s','ulo','🐛','casulo'],['me','s','inha','🪑','mesinha'],['vi','s','ita','🙋','visita'],['mu','s','eu','🏛️','museu'],['ga','s','olina','⛽','gasolina'],['lou','s','a','🧑‍🏫','lousa']);
FRASES_PONT.push(['Você viu o meu gato','?'],['Por que o céu é azul','?'],['Quando vamos viajar','?'],['Onde mora a sua avó','?'],
  ['Que dia lindo','!'],['Ai, que dor','!'],['Uau, que castelo enorme','!'],['Que delícia de pipoca','!'],
  ['A vaca dá leite','.'],['Eu escovo os dentes depois do almoço','.'],['O cachorro late no quintal','.'],['Minha mãe faz bolo de cenoura','.']);
PLURAL.push(['papel','papéis','papels','m'],['anel','anéis','anels','m'],['jornal','jornais','jornals','m'],['animal','animais','animals','m'],['nariz','narizes','narizs','m'],['luz','luzes','luzs','f'],
  ['cor','cores','cors','f'],['limão','limões','limãos','m'],['irmão','irmãos','irmões','m'],['caminhão','caminhões','caminhãos','m'],['pastel','pastéis','pastels','m'],['tênis','tênis','tênises','m']);
PREPOS.push(['Fui à praia ___ meus pais.','com',['contra','desde']],['Eu nasci ___ dezembro.','em',['contra','entre']],['Corri ___ o portão.','até',['com','desde']],['A casa é ___ madeira.','de',['contra','após']],
  ['Choveu ___ a manhã.','desde',['contra','entre']],['A bola bateu ___ a parede.','contra',['entre','desde']],['A ponte fica ___ as duas margens do rio.','entre',['contra','desde']],['Ela escreve ___ lápis.','com',['contra','desde']],
  ['Vamos ao cinema ___ o jantar.','após',['contra','entre']],['O gatinho dormiu ___ os dois travesseiros.','entre',['contra','desde']],['O copo é ___ vidro.','de',['após','contra']]);
addBanco('cc1s4Fatos',[
 ['A Grande Muralha foi construída na...','China',['Grécia','Itália'],'🧱','A Grande Muralha da China é enorme e foi feita para proteger o país.'],
 ['Os romanos se divertiam vendo corridas de carrinhos puxados por...','Cavalos',['Elefantes','Cachorros'],'🐎','Nas corridas romanas, os carros eram puxados por cavalos.'],
 ['O Coliseu, um grande estádio antigo, fica na cidade de...','Roma',['Atenas','Babilônia'],'🏟️','O Coliseu foi construído pelos romanos e ainda está lá, em Roma.'],
 ['Os egípcios antigos escreviam em folhas feitas de uma planta chamada...','Papiro',['Bambu','Algodão'],'📜','O papiro crescia na beira do rio Nilo e virava folhas para escrever.'],
 ['Alexandre, o Grande, foi um rei que veio da...','Macedônia, perto da Grécia',['China','América'],'👑','Alexandre era da Macedônia e conquistou muitas terras.'],
 ['Os fenícios faziam uma tinta famosa para tecidos, da cor...','Roxa',['Verde-limão','Prateada'],'🟣','A tinta roxa dos fenícios era tão cara que só os reis usavam.'],
 ['Depois das cheias do rio Nilo, a terra do Egito ficava...','Boa para plantar',['Cheia de neve','Dura como vidro'],'🌾','A cheia deixava uma lama boa na terra, e as plantações cresciam.'],
 ['Os romanos chamavam o Mar Mediterrâneo de "nosso mar" porque...','O império deles ficava todo em volta dele',['Eles inventaram o mar','O mar era pequeno como um lago'],'🌊','As terras dos romanos rodeavam o Mediterrâneo.'],
 ['Na Grécia antiga, a cidade de Esparta era famosa pelos seus...','Soldados',['Pianos','Aviões'],'🛡️','Os espartanos treinavam muito e eram soldados fortes.'],
 ['As múmias do Egito eram corpos...','Guardados com cuidado, enrolados em faixas',['Feitos de chocolate','De pessoas de hoje'],'🧻','Os egípcios enrolavam os corpos em faixas para guardá-los por muito tempo.']],'confundiu os povos antigos');
addBanco('poteQual',[
 ['Você ganhou R$ 5 de presente. Qual é uma boa ideia?','Dividir entre os três potes',['Gastar tudo agora','Deixar cair no caminho'],'🎁','Dividindo, um pouco serve para hoje, um pouco para a meta e um pouco cresce.'],
 ['Comprar pipoca no circo hoje sai de qual pote?','Gastar',['Investir','Guardar'],'🍿','Coisas para agora saem do pote Gastar.'],
 ['Juntar para comprar patins daqui a dois meses é qual pote?','Guardar',['Gastar','Investir'],'🛼','Juntar para uma compra futura é o pote Guardar.'],
 ['O dinheiro do pote Investir fica parado, sem mudar?','Não, ele vai crescendo com o rendimento',['Sim, ele dorme','Ele diminui sozinho'],'🌱','O investimento ganha um pouquinho a mais com o tempo.'],
 ['Se você tirar dinheiro do pote Guardar para comprar balas, a meta...','Demora mais para chegar',['Chega mais rápido','Não muda nada'],'🍬','Tirando do Guardar, o pote fica mais vazio e a meta fica mais longe.'],
 ['Quem cuida do pote Investir junto com você?','Um adulto da família',['Um desconhecido','Ninguém'],'👨‍👧','Investir é coisa séria: um adulto da família ajuda.'],
 ['Você guardou R$ 3 por semana durante 3 semanas. Quanto juntou?','R$ 9',['R$ 6','R$ 33'],'🐷','3 + 3 + 3 = 9. Você juntou R$ 9.'],
 ['Usar o pote Gastar com cuidado quer dizer...','Pensar antes de comprar',['Comprar a primeira coisa que vê','Esconder o pote'],'🤔','Pensar antes ajuda a gastar com o que vale a pena.'],
 ['Escrever o nome em cada pote ajuda a...','Lembrar para que serve aquele dinheiro',['Deixar o dinheiro mais pesado','Fazer o dinheiro sumir'],'🏷️','Com o nome no pote, a gente lembra o objetivo de cada um.'],
 ['Repartir um pouquinho com quem precisa é um bom jeito de usar o dinheiro?','Sim, repartir é um gesto de amor',['Não, nunca','Só se ganhar algo em troca'],'💝','Ajudar quem precisa também é usar bem o dinheiro.']],'confundiu os potes');
GEN.precisarQuerer.P.push(['🛏️','Cama para dormir'],['🧼','Sabonete para o banho'],['🥦','Verduras no jantar'],['🎒','Mochila para levar o material da escola'],['☂️','Guarda-chuva num dia de chuva forte'],['🩹','Curativo num machucado']);
GEN.precisarQuerer.Q.push(['🎈','Mais um balão colorido'],['🍿','Pipoca no cinema'],['🦄','Uma pelúcia gigante'],['💅','Esmalte com brilho'],['🛝','Um escorregador no quintal'],['🍭','Um pirulito gigante']);

MISSOES.push(
  {icone:'🏷️',materia:'Dinheiro',texto:'No mercado ou na farmácia, escolha um produto e procure o preço dele em duas marcas ou dois lugares. Qual é mais barato? Quanto economiza?'},
  {icone:'🔷',materia:'Lógica',texto:'Junte botões, tampinhas ou blocos e separe em grupos: primeiro pela cor, depois pela forma, depois pelo tamanho. Peça para alguém adivinhar a sua regra!'});

LUMI_CURIOSIDADES.push(
  'A aranha não é um inseto: ela tem oito patas, e os insetos têm seis.','A joaninha come pulgões, bichinhos que estragam as plantas. Por isso os jardineiros gostam dela!',
  'O vaga-lume acende uma luzinha no próprio corpo para conversar com outros vaga-lumes.','Não existem duas zebras com as listras iguaizinhas.',
  'O caranguejo costuma andar de lado.','O cheiro ajuda a sentir o gosto da comida. Com o nariz entupido, a comida parece sem graça!',
  'A barriga ronca porque o estômago e o intestino se mexem, empurrando ar e comida.','A Terra é chamada de planeta azul porque a maior parte dela é coberta de água.',
  'As estrelas parecem piscar por causa do ar que se mexe em volta da Terra.','O girassol novinho vira a cabeça seguindo o Sol durante o dia.',
  'No caju, a parte que comemos é o pedúnculo. A fruta de verdade é a castanha!','O Pico da Neblina, no Amazonas, é a montanha mais alta do Brasil.',
);
LUMI_ADIVINHAS.push(['O que é, o que é? Anda sempre com você, mas some quando fica escuro.','A sombra!'],['O que é, o que é? Tem uma perna só e roda sem parar.','O pião!']);
MAT_LESSONS.forEach(l=>l.subject='Matemática');POR_LESSONS.forEach(l=>l.subject='Português');CIE_LESSONS.forEach(l=>l.subject='Ciências');FIN_LESSONS.forEach(l=>l.subject='Dinheiro');LOG_LESSONS.forEach(l=>l.subject='Lógica');ING_LESSONS.forEach(l=>l.subject='Inglês');HIS_LESSONS.forEach(l=>l.subject='História');GEO_LESSONS.forEach(l=>l.subject='Geografia');
SUBJECTS[0].lessons=MAT_LESSONS;Object.assign(SUBJECTS[1],{lessons:POR_LESSONS,ready:true,ano:'2º ano'});
Object.assign(SUBJECTS[2],{lessons:CIE_LESSONS,ready:true,ano:'2º ano'});
Object.assign(SUBJECTS.find(x=>x.id==='his'),{lessons:HIS_LESSONS,ready:true,ano:'2º ano'});Object.assign(SUBJECTS.find(x=>x.id==='geo'),{lessons:GEO_LESSONS,ready:true,ano:'2º ano'});
SUBJECTS.splice(SUBJECTS.findIndex(x=>x.id==='mem'),0,
  {id:'fin',nome:'Dinheiro',ic:'🪙',ano:'2º ano',ready:true,lessons:FIN_LESSONS},
  {id:'log',nome:'Lógica',ic:'🧩',ano:'2º ano',ready:true,lessons:LOG_LESSONS},
  {id:'ing',nome:'Inglês',ic:'🌎',ano:'2º ano',ready:true,lessons:ING_LESSONS});
const LESSONS=[...MAT_LESSONS,...POR_LESSONS,...CIE_LESSONS,...FIN_LESSONS,...LOG_LESSONS,...ING_LESSONS,...HIS_LESSONS,...GEO_LESSONS];
/* matérias que já têm lições do ano seguinte (campo ano:3) mostram os dois anos no botão */
SUBJECTS.forEach(x=>{const an=[...new Set((x.lessons||[]).map(l=>Number(l.ano||2)))].sort();if(an.length>1)x.ano=an.map(n=>n+'º').join(' e ')+' ano';else if(an.length&&an[0]!==2)x.ano=an[0]+'º ano'});
const PRAISE=['Muito bem!','Isso aí!','Arrasou!','Perfeito!','Você acertou!'];
