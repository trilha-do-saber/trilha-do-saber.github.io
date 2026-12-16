/* Trilha do Saber · mais jogos do tempo livre (dezembro/2026, para as férias):
   mercadinho, lojinha do troco, farmácia, posto de vacinação, cientista, escolinha, casinha de boneca,
   confeitaria, hortinha e pet shop. Usam o motor de jogos.js (JG, jogoTopo, jogoFim, sons, arrastar ferramentas).
   Não contam como estudo. */

const sorteia=a=>a[Math.floor(Math.random()*a.length)];
const CLIENTES=[['🐻','o ursinho'],['🐰','a coelhinha'],['🐱','a gatinha'],['🐶','o cachorrinho'],['🐼','o panda'],['🦊','a raposa'],['🐷','a porquinha'],['🐵','o macaquinho'],['🐨','o coala'],['🦁','o leão'],['🐸','o sapinho'],['🐧','o pinguim']];
const reais=v=>`R$ ${v}`;
const caixaTopo=(t,cont)=>jogoTopo(t,`<span class="pill ok" style="font-size:16px">${cont}</span>`);

/* ---------- Pagar com notas e moedas (mercadinho, lojinha, farmácia, confeitaria) ---------- */
const NOTAS_PAGAR=[1,2,5,10,20];
function pagarHTML(alvo,pago,titulo){const soma=pago.reduce((a,b)=>a+b,0);
  return `<div class="card col" style="gap:10px;align-items:center;text-align:center;margin-top:12px">
    <b style="font-size:20px">${titulo}</b>
    <div style="min-height:66px;width:100%;background:#F5F8FF;border-radius:16px;padding:8px">${pago.length?dinheiroHTML(pago):'<span class="muted">Toque no dinheiro para colocar aqui.</span>'}</div>
    <div style="font-size:22px;font-weight:900">${reais(soma)} de ${reais(alvo)}</div>
    <div class="dinheiro">${NOTAS_PAGAR.map(v=>`<button data-act="gpaga" data-arg="${v}" style="border:0;background:none;padding:0">${dinheiroHTML([v]).replace(/<\/?div[^>]*>/g,'')}</button>`).join('')}</div>
    ${pago.length?'<button class="btn small ghost" data-act="gtira">↩️ Tirar o último</button>':''}</div>`}
function pagaToque(v){const J=JG;if(!J||!J.pagar)return;v=Number(v);J.pagar.pago.push(v);somPop();
  const s=J.pagar.pago.reduce((a,b)=>a+b,0);
  if(s>J.pagar.alvo){somErro();toast(`Passou de ${reais(J.pagar.alvo)}! Tire o último.`)}
  J.redesenha();
  if(s===J.pagar.alvo){const ok=J.pagar.ok;J.pagar=null;setTimeout(ok,350)}}

/* ---------- 1. Mercadinho: pegar o que está na lista e pagar no caixa ---------- */
const PRODUTOS=[['🍎','maçã',2],['🍌','banana',1],['🥛','leite',4],['🍞','pão',3],['🧀','queijo',6],['🥚','ovos',5],['🍉','melancia',8],['🥕','cenoura',1],['🍅','tomate',2],['🍇','uva',5],['🧃','suco',3],['🍪','biscoito',4],['🥔','batata',2],['🍓','morango',6],['🧈','manteiga',7],['🍚','arroz',9],['🥦','brócolis',3],['🍫','chocolate',5]];
function novoMercado(){const ant=JG&&JG.tipo==='mercado'?JG:null,n=Math.min(4,2+Math.floor(((ant&&ant.feitas)||0)/2));
  const prat=embaralha(PRODUTOS).slice(0,9),lista=prat.slice(0,n);
  JG={tipo:'mercado',feitas:ant?ant.feitas:0,prat:embaralha(prat),lista,cesta:[],fase:'pegar',redesenha:()=>desenhaMercado()}}
function desenhaMercado(chegou){const J=JG,total=J.lista.reduce((a,p)=>a+p[2],0);
  let h=caixaTopo('🛒 Mercadinho',`🛍️ ${J.feitas} compras`);
  h+=`<div class="card col" style="gap:6px;margin-top:10px;background:#FFFBEA"><b>📝 Lista de compras</b>${J.lista.map(p=>`<span style="font-size:20px">${J.cesta.includes(p[1])?'✅':'⬜'} ${p[0]} ${p[1]}</span>`).join('')}</div>`;
  if(J.fase==='pegar'){
    h+=`<p class="muted" style="text-align:center;margin:10px 0 6px">Toque nos produtos da lista para pôr na cesta.</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">
    ${J.prat.map(p=>`<button class="mini jpop" data-act="mercpega" data-arg="${p[1]}" style="flex-direction:column;align-items:center;text-align:center;gap:2px;${J.cesta.includes(p[1])?'opacity:.35':''}"><span style="font-size:44px">${p[0]}</span><b style="font-size:15px">${p[1]}</b><span class="pill" style="font-size:14px">${reais(p[2])}</span></button>`).join('')}</div>`}
  else if(J.fase==='pagar')h+=`<div class="note" style="margin-top:10px;font-size:18px;text-align:center">🧾 ${J.lista.map(p=>p[2]).join(' + ')} = <b>${reais(total)}</b></div>`+pagarHTML(total,J.pagar.pago,'Pague o caixa com o valor certinho:');
  else h+=`<div class="card col" style="align-items:center;gap:10px;margin-top:12px"><div class="jflutua" style="font-size:80px">🛍️</div><b style="font-size:22px">Compras feitas!</b><button class="btn okb" data-act="mercnovo">Nova lista ➡️</button></div>`;
  app.innerHTML=h;if(chegou)speak('Vamos ao mercado! Pegue: '+J.lista.map(p=>p[1]).join(', ')+'.')}
function mercPega(nome){const J=JG;if(J.fase!=='pegar'||J.cesta.includes(nome))return;
  if(!J.lista.some(p=>p[1]===nome)){somErro();toast(`${cap1(nome)} não está na lista.`);return}
  J.cesta.push(nome);somAcerto();
  if(J.cesta.length===J.lista.length){const total=J.lista.reduce((a,p)=>a+p[2],0);J.fase='pagar';
    J.pagar={alvo:total,pago:[],ok:()=>{J.fase='fim';J.feitas++;desenhaMercado();jogoFim('Compras pagas! Obrigada, volte sempre!')}};speak(`Tudo na cesta! A conta deu ${total} reais. Agora pague.`)}
  desenhaMercado()}

/* ---------- 2. Lojinha do troco: ela vende e devolve o troco ---------- */
const BRINQ=[['🧸','o ursinho'],['🪀','o ioiô'],['🪁','a pipa'],['⚽','a bola'],['🎨','as tintas'],['🧩','o quebra-cabeça'],['🪆','a boneca'],['🚗','o carrinho'],['📚','o livro'],['🎲','o dado'],['🖍️','o giz de cera'],['🎺','a cornetinha']];
function novaLoja(){const ant=JG&&JG.tipo==='loja'?JG:null,feitas=ant?ant.feitas:0,c=sorteia(CLIENTES),b=sorteia(BRINQ);
  const nota=feitas<3?10:sorteia([10,20]),preco=1+Math.floor(Math.random()*(nota-2));
  JG={tipo:'loja',feitas,c,b,nota,preco,fase:'troco',dica:false,redesenha:()=>desenhaLoja()};
  JG.pagar={alvo:nota-preco,pago:[],ok:()=>{JG.fase='fim';JG.feitas++;desenhaLoja();jogoFim('Troco certinho! O cliente saiu feliz.')}}}
function desenhaLoja(chegou){const J=JG,[e,nome]=J.c,troco=J.nota-J.preco;
  let h=caixaTopo('🧸 Lojinha do troco',`🧾 ${J.feitas} vendas`)+`<div class="card col" style="align-items:center;gap:8px;text-align:center;margin-top:10px">
    <div class="row" style="gap:16px;justify-content:center;align-items:center"><span class="jpop" style="font-size:72px">${e}</span><span style="font-size:60px">${J.b[0]}</span></div>
    <div class="note" style="margin:0;font-size:18px">${cap1(nome)} comprou ${J.b[1]} de <b>${reais(J.preco)}</b> e pagou com ${dinheiroHTML([J.nota]).replace(/<\/?div[^>]*>/g,'')}</div>
    ${J.fase==='fim'?`<b style="font-size:22px">Troco de ${reais(troco)} entregue! 🎉</b><button class="btn okb" data-act="lojanovo">Próximo cliente ➡️</button>`:
      `<button class="btn small ghost" data-act="lojadica">💡 Dica: contar até ${J.nota}</button>${J.dica?`<div class="note" style="margin:0;background:#FFF6E0">Do ${J.preco} até o ${J.nota}: ${Array.from({length:troco},(_,i)=>J.preco+i+1).map((n,i)=>`<b>${n}</b><small>(${i+1})</small>`).join(' → ')}. Faltam <b>${troco}</b>.</div>`:''}`}</div>`;
  if(J.fase!=='fim')h+=pagarHTML(troco,J.pagar.pago,'Dê o troco:');
  app.innerHTML=h;if(chegou)speak(`${cap1(nome)} comprou por ${J.preco} reais e pagou com ${J.nota}. Qual é o troco?`)}

/* ---------- 3. Farmácia: entender o que o cliente precisa ---------- */
const FARMA=[
  {it:'🧴',nome:'protetor solar',pede:'Vou à praia e não quero me queimar no sol.',diz:'O protetor solar protege a pele do sol forte.'},
  {it:'🩹',nome:'curativo',pede:'Ralei o joelho andando de bicicleta.',diz:'O curativo protege o machucado enquanto ele sara.'},
  {it:'🪥',nome:'escova de dentes',pede:'Minha escova de dentes ficou velhinha.',diz:'A escova deve ser trocada quando as cerdas abrem.'},
  {it:'🧼',nome:'sabonete',pede:'Quero lavar bem as mãos antes do almoço.',diz:'Água e sabão tiram a sujeira e os germes.'},
  {it:'🌡️',nome:'termômetro',pede:'Acho que estou quente. Quero medir a febre.',diz:'O termômetro mede a temperatura do corpo.'},
  {it:'💊',nome:'remédio da receita',pede:'O médico escreveu este remédio na receita. 📄',diz:'Remédio só com receita do médico e sempre com um adulto.'},
  {it:'😷',nome:'máscara',pede:'Estou espirrando e não quero passar para os outros.',diz:'A máscara segura os espirros e protege os outros.'},
  {it:'🧻',nome:'lenço de papel',pede:'Meu nariz está escorrendo.',diz:'Assoe o nariz no lenço e depois lave as mãos.'},
  {it:'🍼',nome:'mamadeira',pede:'Meu bebê precisa de uma mamadeira nova.',diz:'Mamadeira limpinha é muito importante para o bebê.'},
  {it:'🕶️',nome:'óculos de sol',pede:'O sol está batendo forte nos meus olhos.',diz:'Os óculos de sol protegem os olhos da luz forte.'},
];
function novaFarma(){const ant=JG&&JG.tipo==='farma'?JG:null,c=sorteia(CLIENTES),x=sorteia(FARMA);
  JG={tipo:'farma',feitas:ant?ant.feitas:0,c,x,prat:embaralha([x,...embaralha(FARMA.filter(f=>f!==x)).slice(0,5)]),ok:false,redesenha:()=>desenhaFarma()}}
function desenhaFarma(chegou){const J=JG,[e,nome]=J.c;
  app.innerHTML=caixaTopo('💊 Farmácia',`🧾 ${J.feitas} atendidos`)+`<div class="card col" style="align-items:center;gap:8px;text-align:center;margin-top:10px">
    <span class="jpop ${J.ok?'jflutua':''}" style="font-size:80px">${e}</span>
    <div class="note" style="margin:0;font-size:19px">${J.ok?`😊 ${esc(J.x.diz)}`:`💬 "${esc(J.x.pede)}"`}</div>
    ${J.ok?`<span class="jpop" style="font-size:64px">${J.x.it}</span><button class="btn okb" data-act="farmanovo">Próximo cliente ➡️</button>`:''}</div>
    ${J.ok?'':`<p class="muted" style="text-align:center;margin:10px 0 6px">Toque no produto certo da prateleira.</p><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">${J.prat.map((p,i)=>`<button class="mini" data-act="farmapega" data-arg="${i}" style="flex-direction:column;align-items:center;text-align:center;gap:2px"><span style="font-size:44px">${p.it}</span><b style="font-size:15px">${p.nome}</b></button>`).join('')}</div>`}`;
  if(chegou)speak(`${cap1(nome)} diz: ${J.x.pede}`)}
function farmaPega(i){const J=JG,p=J.prat[Number(i)];if(J.ok||!p)return;
  if(p!==J.x){somErro();toast(`Hum... ${p.nome} não resolve isso. Leia de novo o pedido.`);return}
  J.ok=true;J.feitas++;desenhaFarma();jogoFim(J.x.diz)}

/* ---------- 4. Posto de vacinação (arrastar, uma etapa por vez) ---------- */
const PAC_VAC=[['👧','a menina'],['👦','o menino'],['👵','a vovó'],['👴','o vovô'],['🐶','o cachorrinho'],['🐱','a gatinha'],['🐰','o coelhinho'],['🐻','o ursinho']];
const VACINAS=['gripe','sarampo','febre amarela','paralisia infantil','catapora'];
const FERR_VAC=[['algodao','🧴','Algodão com álcool'],['vacina','💉','Vacina'],['curativo','🩹','Curativo'],['carimbo','🖍️','Carimbo']];
function novaVacina(){const ant=JG&&JG.tipo==='vacina'?JG:null,[emo,nome]=sorteia(PAC_VAC),vac=sorteia(VACINAS);
  const alvos=[
    ...[0,1,2].map(i=>({id:'lim'+i,etapa:1,ic:'🦠',need:'algodao',tnome:'o algodão com álcool',tipo:'scrub',hp:3,hp0:3,x:[38,50,62][i],y:[48,40,50][i],ok:false,fala:i===2?'Primeiro limpamos o braço com álcool.':''})),
    {id:'pica',etapa:2,ic:'🎯',need:'vacina',tnome:'a vacina',tipo:'drop',x:50,y:46,ok:false,fala:'Pronto! Foi só uma picadinha. A vacina ensina o corpo a se defender.'},
    {id:'cur',etapa:3,ic:'🔴',need:'curativo',tnome:'o curativo',tipo:'drop',x:50,y:46,ok:false,fala:'O curativo protege o lugar da picada.'},
    {id:'cart',etapa:4,ic:'📒',need:'carimbo',tnome:'o carimbo',tipo:'drop',x:50,y:84,ok:false,fala:`Carimbado! A vacina da ${vac} está na caderneta.`}];
  JG={tipo:'vacina',emo,nome,vac,alvos,sel:null,feitas:ant?ant.feitas:0,feliz:false,redesenha:()=>desenhaVacina(),
    terminou:()=>{JG.feliz=true;JG.feitas++;desenhaVacina();jogoFim(`${cap1(nome)} ganhou o adesivo de coragem! ⭐`)}}}
function desenhaVacina(chegou){const J=JG,et=Math.min(...J.alvos.filter(a=>!a.ok).map(a=>a.etapa),9);
  const passos=['Limpe o braço','Dê a vacina','Ponha o curativo','Carimbe a caderneta'];
  app.innerHTML=caixaTopo('💉 Posto de vacinação',`⭐ ${J.feitas} vacinados`)+`<div class="card col" style="align-items:center;gap:8px;text-align:center;margin-top:10px">
    <div class="note" style="margin:0;font-size:18px">${J.feliz?`⭐ ${cap1(J.nome)} está protegido contra ${J.vac}!`:`${cap1(J.nome)} veio tomar a vacina da <b>${J.vac}</b>. ${et<=4?`Passo ${et}: <b>${passos[et-1]}</b>.`:''}`}</div>
    <div style="position:relative;width:min(340px,86vw);aspect-ratio:1;background:radial-gradient(circle at 50% 45%,#EAF7EF 0 58%,#fff 59%);border-radius:28px;border:4px solid #CDEBDA">
      <div style="position:absolute;left:50%;top:3%;translate:-50% 0;font-size:62px" class="${chegou?'jpop':''} ${J.feliz?'jflutua':''}">${J.emo}</div>
      <div style="position:absolute;left:20%;right:20%;top:38%;height:20%;background:#F4C7A1;border-radius:40px;border:3px solid #E0A97E"></div>
      ${J.alvos.some(a=>a.id==='cur'&&a.ok)?'<div style="position:absolute;left:50%;top:46%;translate:-50% -50%;font-size:34px">🩹</div>':''}
      <div style="position:absolute;left:28%;right:28%;top:72%;height:22%;background:#FFF6D6;border:3px solid #E8C45A;border-radius:10px;display:grid;place-items:center;font-size:15px;font-weight:800">📒 Caderneta${J.alvos.find(a=>a.id==='cart').ok?'<span style="color:var(--ok)">✅ '+J.vac+'</span>':''}</div>
      ${J.feliz?'<div class="jpop" style="position:absolute;right:6%;top:6%;font-size:52px">⭐</div>':J.alvos.filter(a=>!a.ok&&a.etapa===et).map(a=>`<div class="alvo" data-alvo="${a.id}" style="left:${a.x}%;top:${a.y}%;${a.tipo==='scrub'?`opacity:${Math.max(.15,a.hp/a.hp0)}`:''}">${a.ic}</div>`).join('')}
    </div>
    ${J.feliz?'<button class="btn okb" data-act="vacnovo">Próximo ➡️</button>':ferrHTML(FERR_VAC)}</div>`;
  if(chegou){speak(`${cap1(J.nome)} veio tomar a vacina da ${J.vac}. Primeiro, limpe o braço.`);pedeDica()}}

/* ---------- 5. Cientista: misturar cores e afunda ou flutua ---------- */
const CORES_LAB={vermelho:'#E5484D',amarelo:'#FFC83D',azul:'#3B6FE8',branco:'#FFFFFF'};
const MISTURAS={'amarelo+vermelho':['laranja','#FF8A1F'],'azul+amarelo':['verde','#2FAF5A'],'azul+vermelho':['roxo','#8E44C9'],'branco+vermelho':['rosa','#FF9EB5'],'azul+branco':['azul-claro','#9CC3FF'],'amarelo+branco':['amarelo-clarinho','#FFF0A8']};
const chaveMist=(a,b)=>MISTURAS[a+'+'+b]?a+'+'+b:b+'+'+a;
const FLUTUA=[['🪨','pedra',0,'A pedra é pesada para o tamanho dela.'],['🪶','pena',1,'A pena é levinha.'],['🍎','maçã',1,'A maçã tem ar dentro dela.'],['🔑','chave',0,'A chave é de metal, pesado.'],['🪵','pedaço de madeira',1,'A madeira é leve e boia.'],['🥄','colher de metal',0,'O metal afunda.'],['🧽','esponja',1,'A esponja tem muitos buraquinhos com ar.'],['🪙','moeda',0,'A moeda é pequena, mas é de metal pesado.'],['🏀','bola',1,'A bola é cheia de ar.'],['⚓','âncora',0,'A âncora é feita para afundar e segurar o barco.'],['🦆','patinho de borracha',1,'O patinho de borracha é oco e cheio de ar.'],['🍋','limão',1,'O limão tem ar na casca e boia.'],['🧲','ímã',0,'O ímã é de metal.'],['🥚','ovo',0,'O ovo cru afunda na água doce.'],['🍃','folha',1,'A folha é fininha e leve.']];
function novoLab(modo){const ant=JG&&JG.tipo==='lab'?JG:null;modo=modo||(ant&&ant.modo)||'cores';
  JG={tipo:'lab',modo,achou:LS.get('labCores',[]),sel:[],palpite:null,res:null,pts:ant?ant.pts:0,obj:sorteia(FLUTUA)}}
function labHTML(){const J=JG,tub=c=>`<button data-act="labtubo" data-arg="${c}" style="border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:4px;${J.sel.includes(c)?'transform:translateY(-10px)':''}">
    <span style="width:42px;height:110px;border:4px solid #9AA8C7;border-top:0;border-radius:0 0 24px 24px;background:linear-gradient(to top,${CORES_LAB[c]} 70%,transparent 70%);display:block"></span><b style="font-size:14px">${c}</b></button>`;
  let h=jogoTopo('🔬 Laboratório da cientista',`<span class="pill ok" style="font-size:16px">🧪 ${J.modo==='cores'?J.achou.length+' de 6 cores':J.pts+' acertos'}</span>`)+
    `<div class="row" style="gap:6px;margin:10px 0"><button class="btn small ${J.modo==='cores'?'':'ghost'}" data-act="labmodo" data-arg="cores">🎨 Misturar cores</button><button class="btn small ${J.modo==='agua'?'':'ghost'}" data-act="labmodo" data-arg="agua">💧 Afunda ou flutua?</button></div>`;
  if(J.modo==='cores'){const k=J.sel.length===2?chaveMist(J.sel[0],J.sel[1]):null,m=k&&MISTURAS[k];
    h+=`<div class="card col" style="align-items:center;gap:10px;text-align:center">
      <p style="margin:0">${J.sel.length<2?'Escolha <b>duas</b> tintas para misturar.':J.res?'':'O que você acha que vai sair? Toque no seu palpite!'}</p>
      <div class="row" style="gap:14px;justify-content:center;align-items:flex-end">${Object.keys(CORES_LAB).map(tub).join('')}</div>
      <div style="width:120px;height:120px;border-radius:0 0 60px 60px;border:5px solid #9AA8C7;border-top-width:2px;background:${J.res?m[1]:'#F5F8FF'};transition:background 1.2s" class="${J.res?'jpop':''}"></div>
      ${m&&!J.res?`<div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center">${embaralha([m,...embaralha(Object.values(MISTURAS).filter(x=>x!==m)).slice(0,2)]).map(x=>`<button class="btn small ghost" data-act="labpalpite" data-arg="${x[0]}"><span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${x[1]};border:2px solid #ccc;vertical-align:middle"></span> ${x[0]}</button>`).join('')}</div>`:''}
      ${J.res?`<div class="note jpop" style="margin:0;font-size:18px">${J.res}</div><button class="btn okb" data-act="labmais">Nova mistura ➡️</button>`:''}
      <small class="muted">Descobertas: ${J.achou.map(n=>{const x=Object.values(MISTURAS).find(y=>y[0]===n);return `<span style="display:inline-block;width:16px;height:16px;border-radius:50%;background:${x?x[1]:'#ccc'};border:1px solid #bbb;vertical-align:middle"></span> ${n}`}).join(' · ')||'nenhuma ainda'}</small></div>`}
  else{const[o,nome]=J.obj;
    h+=`<div class="card col" style="align-items:center;gap:10px;text-align:center"><p style="margin:0;font-size:19px">Vamos colocar <b>${o} ${nome}</b> na água. O que você acha que vai acontecer?</p>
      <div style="position:relative;width:min(300px,80vw);height:220px;border:5px solid #9AA8C7;border-top:0;border-radius:0 0 26px 26px;overflow:hidden">
        <div style="position:absolute;left:0;right:0;bottom:0;height:70%;background:linear-gradient(#8EC9FF,#3B8FE0)"></div>
        <div style="position:absolute;left:50%;translate:-50% 0;font-size:56px;transition:top 1.4s ease-in;top:${J.res==null?'2%':J.obj[2]?'22%':'68%'}">${o}</div></div>
      ${J.res==null?`<div class="row" style="gap:10px"><button class="btn" data-act="labagua" data-arg="1">🛟 Flutua</button><button class="btn" data-act="labagua" data-arg="0">⬇️ Afunda</button></div>`:
        `<div class="note jpop" style="margin:0;font-size:18px">${J.res}</div><button class="btn okb" data-act="labnovoobj">Outro objeto ➡️</button>`}</div>`}
  return h}
function labTubo(c){const J=JG;if(J.res)return;if(J.sel.includes(c))J.sel=J.sel.filter(x=>x!==c);else{if(J.sel.length>=2)J.sel.shift();J.sel.push(c)}somPop();app.innerHTML=labHTML()}
function labPalpite(p){const J=JG,m=MISTURAS[chaveMist(J.sel[0],J.sel[1])];const certo=p===m[0];
  J.res=`${cap1(J.sel[0])} com ${J.sel[1]} deu <b>${m[0]}</b>! ${certo?'Seu palpite estava certo! 🎉':'Seu palpite era '+p+'. Cientista também aprende com o erro!'}`;
  if(!J.achou.includes(m[0])){J.achou.push(m[0]);LS.set('labCores',J.achou)}
  app.innerHTML=labHTML();speak(`${J.sel[0]} com ${J.sel[1]} deu ${m[0]}!`);
  if(J.achou.length===6&&!LS.get('labCoresFim',false)){LS.set('labCoresFim',true);jogoFim('Você descobriu as 6 cores! Que cientista!')}else if(certo){somAcerto();ganhaEstrela()}}
function labAgua(v){const J=JG,[o,nome,fl,porq]=J.obj,certo=Number(v)===fl;
  J.res=`${fl?'Flutua! 🛟':'Afunda! ⬇️'} ${porq} ${certo?'Você acertou! 🎉':''}`;if(certo){J.pts++;somAcerto();ganhaEstrela()}else somErro();
  app.innerHTML=labHTML();speak((fl?'Flutua! ':'Afunda! ')+porq)}

/* ---------- 6. Escolinha: ela é a professora e corrige os alunos ---------- */
const ALUNOS=[['🐻','Urso'],['🐰','Coelha'],['🐱','Gata'],['🐶','Cão'],['🐼','Panda'],['🦊','Raposa']];
function questaoEscola(){const t=sorteia(['soma','sub','dobro','depois','maior','silaba']),r=n=>1+Math.floor(Math.random()*n);let q,c;
  if(t==='soma'){const a=r(10),b=r(9);q=`${a} + ${b} = ?`;c=a+b}
  else if(t==='sub'){const a=5+r(14),b=r(a-1);q=`${a} − ${b} = ?`;c=a-b}
  else if(t==='dobro'){const a=r(10);q=`Qual é o dobro de ${a}?`;c=2*a}
  else if(t==='depois'){const a=r(98);q=`Que número vem depois do ${a}?`;c=a+1}
  else if(t==='maior'){const a=r(99);let b=r(99);if(b===a)b=a+1;return {q:`Qual é maior: ${a} ou ${b}?`,c:Math.max(a,b),erro:Math.min(a,b),ops:[a,b]}}
  else{const w=sorteia([['🐱','GATO','GA'],['🦆','PATO','PA'],['🍌','BANANA','BA'],['🐢','TARTARUGA','TA'],['🦁','LEÃO','LE'],['🐮','VACA','VA'],['🍞','PÃO','PÃO'],['🎈','BOLA','BO'],['🐭','RATO','RA'],['🦋','BORBOLETA','BOR'],['🐊','JACARÉ','JA'],['🍓','MORANGO','MO']]);
    const ops=embaralha([w[2],...embaralha(['MA','PI','LU','CA','TE','SO','FI','NE','DU'].filter(x=>x!==w[2])).slice(0,2)]);
    return {q:`Qual é a primeira sílaba de ${w[0]} ${w[1]}?`,c:w[2],ops,erro:sorteia(ops.filter(x=>x!==w[2]))}}
  const errados=[c+1,c-1,c+2,c-2,c+10].filter(x=>x>=0&&x!==c);const erro=sorteia(errados);
  return {q,c,erro,ops:embaralha([c,...embaralha(errados).slice(0,2)])}}
function novaEscola(){JG={tipo:'escola',n:0,tot:5,ok:0,redesenha:()=>desenhaEscola()};proxAluno()}
function proxAluno(){const J=JG,x=questaoEscola();J.q=x;J.al=sorteia(ALUNOS);J.certoAluno=Math.random()<.5;J.resp=J.certoAluno?x.c:x.erro;J.fase='julgar';J.msg=''}
function desenhaEscola(chegou){const J=JG,[e,nome]=J.al;
  let h=jogoTopo('🏫 Escolinha',`<span class="pill ok" style="font-size:16px">📚 ${J.n} de ${J.tot}</span>`)+
  `<div class="card col" style="align-items:center;gap:10px;text-align:center;margin-top:10px">
    <p class="muted" style="margin:0">Você é a professora! Veja a resposta do aluno e corrija.</p>
    <div style="background:#1F5E3B;color:#fff;border:8px solid #A0702A;border-radius:14px;padding:18px 14px;width:100%;font-size:26px;font-weight:900;font-family:var(--display)">${esc(J.q.q)}</div>
    <div class="row" style="gap:10px;align-items:center;justify-content:center"><span class="${chegou?'jpop':''}" style="font-size:64px">${e}</span><div class="note" style="margin:0;font-size:22px">🙋 ${nome}: <b>${J.resp}</b></div></div>`;
  if(J.fase==='julgar')h+=`<div class="row" style="gap:12px"><button class="btn okb" data-act="escjulga" data-arg="1" style="font-size:22px">✅ Certo</button><button class="btn" data-act="escjulga" data-arg="0" style="font-size:22px;background:var(--bad)">❌ Errado</button></div>`;
  else if(J.fase==='ensinar')h+=`<p style="margin:0;font-size:18px">Isso! Está errado. Qual é a resposta certa? Ensine ${nome}:</p><div class="row" style="gap:10px;flex-wrap:wrap;justify-content:center">${J.q.ops.map(o=>`<button class="btn ghost" data-act="escensina" data-arg="${o}" style="font-size:22px;min-width:70px">${o}</button>`).join('')}</div>`;
  else if(J.fase==='fim')h+=`<div class="jflutua" style="font-size:60px">🍎</div><b style="font-size:22px">A aula acabou! Você corrigiu ${J.ok} de ${J.tot} certinho.</b><button class="btn okb" data-act="escnovo">Nova aula ➡️</button>`;
  else h+=`<div class="note jpop" style="margin:0;font-size:18px">${J.msg}</div><button class="btn okb" data-act="escprox">Próximo aluno ➡️</button>`;
  app.innerHTML=h+'</div>';if(chegou)speak(`${J.q.q.replace('?','').replace('−','menos').replace('=','é igual a')}. ${nome} respondeu ${J.resp}. Está certo ou errado?`)}
function escJulga(v){const J=JG,disse=v==='1';
  if(disse===J.certoAluno){somAcerto();if(J.certoAluno){J.ok++;J.msg=`Muito bem, professora! ${J.resp} está certo. Parabéns para ${J.al[1]}! 👏`;J.fase='ok'}else{J.fase='ensinar'}}
  else{somErro();J.msg=J.certoAluno?`Olhe de novo: ${J.resp} estava certo! A conta está certinha.`:`Ops! ${J.resp} estava errado. A resposta certa é ${J.q.c}.`;J.fase='ok'}
  J.n++;desenhaEscola();if(J.fase==='ok')speak(J.msg.replace(/[👏]/g,''))}
function escEnsina(o){const J=JG;if(String(o)===String(J.q.c)){J.ok++;J.msg=`Isso! A resposta certa é ${J.q.c}. ${J.al[1]} aprendeu com você! 🍎`;somAcerto()}else{J.msg=`Ainda não. A resposta certa é ${J.q.c}.`;somErro()}J.fase='ok';desenhaEscola();speak(J.msg.replace('🍎',''))}

/* ---------- 7. Casinha de boneca: arrastar móveis e bonecos (fica salva no aparelho) ---------- */
const COMODOS={sala:{nome:'🛋️ Sala',fundo:'linear-gradient(#FFF3E0 62%,#C9A27A 62%)',it:['🛋️','📺','🪴','🖼️','🕰️','🪑','💡','📚','🎹','🧸','🐶','🐱']},
  quarto:{nome:'🛏️ Quarto',fundo:'linear-gradient(#FCE4F1 62%,#D7B9E8 62%)',it:['🛏️','🧸','🪆','🪞','👗','🎀','🌙','⭐','📖','🪀','🎒','🐰']},
  cozinha:{nome:'🍳 Cozinha',fundo:'linear-gradient(#E8F6FF 62%,#F2F2F2 62%)',it:['🍳','🫖','🍽️','🧁','🍎','🥛','🍞','🧊','🥕','🍉','🧂','🍪']},
  banheiro:{nome:'🛁 Banheiro',fundo:'linear-gradient(#E0F7F4 62%,#B8E1F0 62%)',it:['🛁','🚿','🧼','🪥','🧴','🪞','🧻','🦆','🫧','🌷','🧽','🐟']},
  jardim:{nome:'🌳 Jardim',fundo:'linear-gradient(#BFE6FF 55%,#8BD17C 55%)',it:['🌳','🌷','🌻','🏡','⛲','🦋','🐝','🐦','🛝','☀️','☁️','🐞']}};
const BONECOS=['👩','👨','👧','👦','👶','👵','👴'];
function novaCasa(c){const casa=LS.get('casinha',{});JG={tipo:'casa',c:c||'sala',casa,apagar:false}}
function casaHTML(){const J=JG,C=COMODOS[J.c],its=J.casa[J.c]||[];
  return jogoTopo('🏠 Casinha de boneca',`<button class="btn small ${J.apagar?'':'ghost'}" data-act="casaapaga">🗑️ ${J.apagar?'Apagando: toque no objeto':'Tirar'}</button>`)+
  `<div class="row" style="gap:6px;flex-wrap:wrap;margin:10px 0">${Object.entries(COMODOS).map(([k,v])=>`<button class="btn small ${k===J.c?'':'ghost'}" data-act="casacom" data-arg="${k}">${v.nome}</button>`).join('')}</div>
   <div id="casa" style="position:relative;width:100%;aspect-ratio:4/3;background:${C.fundo};border-radius:22px;border:5px solid #E8D5B5;overflow:hidden;touch-action:none">
     ${its.map((o,i)=>`<div data-casa="${i}" style="position:absolute;left:${o.x}%;top:${o.y}%;translate:-50% -50%;font-size:${o.s||48}px;line-height:1;cursor:grab;user-select:none;touch-action:none">${o.e}</div>`).join('')}
     ${its.length?'':'<p class="muted" style="position:absolute;inset:0;display:grid;place-items:center;text-align:center;margin:0;padding:20px">Toque nos objetos lá embaixo para enfeitar. Depois arraste para onde quiser!</p>'}</div>
   <p class="muted" style="margin:10px 0 4px">Móveis e enfeites</p><div class="row" style="gap:6px;flex-wrap:wrap">${C.it.map(e=>`<button class="btn ghost" data-act="casapoe" data-arg="${e}" style="font-size:30px;min-width:56px;padding:6px">${e}</button>`).join('')}</div>
   <p class="muted" style="margin:10px 0 4px">Família</p><div class="row" style="gap:6px;flex-wrap:wrap">${BONECOS.map(e=>`<button class="btn ghost" data-act="casapoe" data-arg="${e}" style="font-size:30px;min-width:56px;padding:6px">${e}</button>`).join('')}</div>`}
function casaSalva(){LS.set('casinha',JG.casa)}
let casaArr=null;
document.addEventListener('pointerdown',e=>{if(!JG||JG.tipo!=='casa')return;const t=e.target.closest('[data-casa]');if(!t)return;e.preventDefault();const i=Number(t.dataset.casa);
  if(JG.apagar){JG.casa[JG.c].splice(i,1);casaSalva();somPop();app.innerHTML=casaHTML();return}
  casaArr={i,el:t,box:document.getElementById('casa').getBoundingClientRect()}},{passive:false});
document.addEventListener('pointermove',e=>{if(!casaArr)return;e.preventDefault();const b=casaArr.box,x=Math.max(3,Math.min(97,(e.clientX-b.left)/b.width*100)),y=Math.max(3,Math.min(97,(e.clientY-b.top)/b.height*100));
  casaArr.el.style.left=x+'%';casaArr.el.style.top=y+'%';const o=JG.casa[JG.c][casaArr.i];o.x=Math.round(x);o.y=Math.round(y)},{passive:false});
document.addEventListener('pointerup',()=>{if(casaArr){casaArr=null;casaSalva()}});
function casaPoe(e){const J=JG,l=J.casa[J.c]=J.casa[J.c]||[];if(l.length>=40){toast('O cômodo está cheio! Tire alguma coisa.');return}
  const grande=['🛋️','🛏️','🛁','🌳','🏡','⛲','🎹','🛝'].includes(e);l.push({e,x:20+Math.round(Math.random()*60),y:grande?70:40+Math.round(Math.random()*40),s:grande?72:48});casaSalva();somPop();app.innerHTML=casaHTML();
  const n=Object.values(J.casa).reduce((a,x)=>a+x.length,0);if(n===10&&!LS.get('casaEstrela',false)){LS.set('casaEstrela',true);jogoFim('Que casinha linda!')}}

/* ---------- 8. Confeitaria: montar o bolo igual ao pedido ---------- */
const MASSAS={chocolate:'#6B3E26',baunilha:'#F6E3B4',morango:'#F7A1B5',limão:'#D8EE8A'};
const COBERTURAS={'chantili':'#FFFFFF','brigadeiro':'#4A2716','glacê rosa':'#FF8FB1','glacê azul':'#8EC5FF'};
const ENFEITES=['🍓','🍒','🕯️','⭐','🌸','🍫'];
function novoBolo(){const ant=JG&&JG.tipo==='bolo'?JG:null,feitas=ant?ant.feitas:0,n=feitas<2?2:3,c=sorteia(CLIENTES);
  const ped={massas:Array.from({length:n},()=>sorteia(Object.keys(MASSAS))),cob:sorteia(Object.keys(COBERTURAS)),enf:sorteia(ENFEITES)};
  const preco=n*3+2;
  JG={tipo:'bolo',feitas,c,ped,preco,bolo:{massas:[],cob:null,enf:null},esconde:false,fase:'montar',redesenha:()=>desenhaBolo()}}
function boloDesenho(b,px){const h=px/5;return `<div style="display:flex;flex-direction:column-reverse;align-items:center;width:${px}px">
  <div style="width:${px}px;height:${h/2}px;background:#C9D3E8;border-radius:50%"></div>
  ${b.massas.map((m,i)=>`<div style="width:${px-16-i*14}px;height:${h}px;background:${MASSAS[m]};border-radius:8px;margin-bottom:-2px;${i===b.massas.length-1&&b.cob?`border-top:${h/3}px solid ${COBERTURAS[b.cob]}`:''};box-shadow:inset 0 -4px 0 rgba(0,0,0,.12)"></div>`).join('')}
  ${b.enf?`<div style="font-size:${h*1.1}px;line-height:1;margin-bottom:-4px">${b.enf}${b.enf}${b.enf}</div>`:''}</div>`}
function desenhaBolo(chegou){const J=JG,[e,nome]=J.c,b=J.bolo,p=J.ped;
  let h=caixaTopo('🎂 Confeitaria',`🎂 ${J.feitas} bolos`)+`<div class="card col" style="gap:8px;margin-top:10px;align-items:center;text-align:center">
    <div class="row" style="gap:12px;align-items:center;justify-content:center"><span style="font-size:56px">${e}</span><div class="note" style="margin:0;text-align:left">📝 Pedido de ${nome}:<br>${J.esconde&&J.fase==='montar'?'<i>(escondido: lembre de cabeça!)</i>':`${p.massas.map((m,i)=>`${i+1}º andar: <b>${m}</b>`).join('<br>')}<br>Cobertura: <b>${p.cob}</b><br>Enfeite: ${p.enf}`}</div>
    ${J.fase==='montar'?'':`<div>${boloDesenho(p,110)}</div>`}</div>
    ${J.fase==='montar'?`<label class="check" style="font-size:15px"><input type="checkbox" data-act="boloesconde" ${J.esconde?'checked':''}> Desafio: esconder o pedido</label>`:''}</div>`;
  if(J.fase==='montar'){const passo=b.massas.length<p.massas.length?'massa':!b.cob?'cob':'enf';
    h+=`<div class="card col" style="align-items:center;gap:10px;margin-top:10px">${boloDesenho(b,220)}
      <b>${passo==='massa'?`Escolha a massa do ${b.massas.length+1}º andar`:passo==='cob'?'Escolha a cobertura':'Escolha o enfeite'}</b>
      <div class="row" style="gap:8px;flex-wrap:wrap;justify-content:center">${passo==='massa'?Object.entries(MASSAS).map(([k,c])=>`<button class="btn ghost" data-act="bolopoe" data-arg="massa|${k}"><span style="display:inline-block;width:22px;height:22px;border-radius:6px;background:${c};border:2px solid #ccc;vertical-align:middle"></span> ${k}</button>`).join('')
        :passo==='cob'?Object.entries(COBERTURAS).map(([k,c])=>`<button class="btn ghost" data-act="bolopoe" data-arg="cob|${k}"><span style="display:inline-block;width:22px;height:22px;border-radius:50%;background:${c};border:2px solid #ccc;vertical-align:middle"></span> ${k}</button>`).join('')
        :ENFEITES.map(x=>`<button class="btn ghost" data-act="bolopoe" data-arg="enf|${x}" style="font-size:30px">${x}</button>`).join('')}</div>
      ${b.massas.length?'<button class="btn small ghost" data-act="bolodesfaz">↩️ Desfazer</button>':''}</div>`}
  else if(J.fase==='pagar')h+=pagarHTML(J.preco,J.pagar.pago,`O bolo custa ${reais(J.preco)}. Você é ${nome}: pague a confeiteira!`);
  else if(J.fase==='errou')h+=`<div class="card col" style="align-items:center;gap:10px;margin-top:10px">${boloDesenho(b,160)}<b style="font-size:20px">Hum... ficou diferente do pedido. Compare os dois!</b><button class="btn" data-act="bolorefaz">Fazer de novo</button></div>`;
  else h+=`<div class="card col" style="align-items:center;gap:10px;margin-top:10px"><div class="jflutua">${boloDesenho(b,180)}</div><b style="font-size:22px">Bolo entregue! 🎉</b><button class="btn okb" data-act="bolonovo">Próximo pedido ➡️</button></div>`;
  app.innerHTML=h;if(chegou)speak(`${cap1(nome)} quer um bolo de ${p.massas.length} andares: ${p.massas.join(', ')}, cobertura de ${p.cob}.`)}
function boloPoe(arg){const J=JG,[t,v]=arg.split('|'),b=J.bolo;somPop();
  if(t==='massa')b.massas.push(v);else if(t==='cob')b.cob=v;else{b.enf=v;
    const ok=JSON.stringify(b.massas)===JSON.stringify(J.ped.massas)&&b.cob===J.ped.cob&&b.enf===J.ped.enf;
    if(ok){J.fase='pagar';somAcerto();J.pagar={alvo:J.preco,pago:[],ok:()=>{J.fase='fim';J.feitas++;desenhaBolo();jogoFim('Que bolo lindo! Igualzinho ao pedido!')}};speak('Igualzinho ao pedido! Agora o pagamento.')}
    else{J.fase='errou';somErro()}}
  desenhaBolo()}

/* ---------- 9. Hortinha: plantar, regar, sol e colher ---------- */
const SEMENTES=[['🥕','cenoura'],['🍅','tomate'],['🌻','girassol'],['🍓','morango'],['🌽','milho'],['🥬','alface']];
const FASE_HORTA=['🟫','🌰','🌱','🌿'];
function novaHorta(){const h=LS.get('horta',null)||{b:Array.from({length:6},()=>({f:0,p:null,agua:false,sol:false})),colh:0};JG={tipo:'horta',h,ferr:'semente',sem:SEMENTES[0][0]}}
function hortaHTML(){const J=JG,H=J.h;
  const f=(k,ic,t)=>`<button class="ferr ${J.ferr===k?'sel':''}" data-act="hortaferr" data-arg="${k}" style="cursor:pointer"><span>${ic}</span><small>${t}</small></button>`;
  return jogoTopo('🌱 Hortinha',`<span class="pill ok" style="font-size:16px">🧺 ${H.colh} colhidos</span>`)+
  `<p class="muted" style="text-align:center;margin:10px 0">A planta precisa de <b>água</b> e de <b>sol</b> para crescer. Escolha a ferramenta e toque no canteiro.</p>
   <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px;background:#B8E4A0;padding:12px;border-radius:22px">
   ${H.b.map((c,i)=>{const pronto=c.f===4;return `<button data-act="hortatoca" data-arg="${i}" style="aspect-ratio:1;border:0;border-radius:18px;background:${c.agua?'#6E4A2E':'#9A6B43'};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font-size:46px;position:relative" class="${pronto?'jbalanca':''}">
     <span>${pronto?c.p:FASE_HORTA[c.f]}</span><small style="font-size:13px;color:#fff;font-weight:800">${c.f===0?'vazio':pronto?'colher!':`${c.agua?'💧':'—'} ${c.sol?'☀️':'—'}`}</small></button>`}).join('')}</div>
   <div class="ferramentas">${f('semente','🌰','Semente')}${f('agua','🚿','Regador')}${f('sol','☀️','Sol')}${f('cesta','🧺','Colher')}</div>
   ${J.ferr==='semente'?`<div class="row" style="gap:6px;justify-content:center;margin-top:8px">${SEMENTES.map(([e,n])=>`<button class="btn small ${J.sem===e?'':'ghost'}" data-act="hortasem" data-arg="${e}" style="font-size:22px">${e}</button>`).join('')}</div>`:''}`}
function hortaToca(i){const J=JG,c=J.h.b[Number(i)],nm=(SEMENTES.find(s=>s[0]===c.p)||[])[1];
  if(J.ferr==='semente'){if(c.f){toast('Este canteiro já tem planta.');return}c.f=1;c.p=J.sem;somPop();speak('Semente plantada! Agora ela precisa de água e de sol.')}
  else if(J.ferr==='agua'||J.ferr==='sol'){if(!c.f||c.f===4){toast(c.f?'Já está pronta para colher!':'Primeiro plante uma semente.');return}
    c[J.ferr]=true;somEsfrega();if(c.agua&&c.sol){c.f++;c.agua=false;c.sol=false;somAcerto();if(c.f===4)speak(`O pé de ${nm} cresceu! Pode colher.`)}}
  else{if(c.f!==4){toast(c.f?'Ainda está crescendo. Dê água e sol.':'Não tem nada para colher aqui.');return}
    J.h.colh++;c.f=0;c.p=null;somVitoria();speak(`Você colheu ${nm}!`);if(J.h.colh%6===0)jogoFim(`Você já colheu ${J.h.colh} vezes! Que horta bonita!`)}
  LS.set('horta',J.h);app.innerHTML=hortaHTML()}

/* ---------- 10. Pet shop: banho e tosa, uma etapa por vez ---------- */
const PETS=[['🐶','o cachorrinho'],['🐩','a poodle'],['🐱','o gatinho'],['🐰','a coelhinha'],['🐹','o hamster'],['🐕','o cachorrão']];
const FERR_PET=[['sabao','🧼','Sabão'],['chuveiro','🚿','Chuveiro'],['secador','💨','Secador'],['pente','🪮','Pente'],['laco','🎀','Laço'],['petisco','🦴','Petisco']];
function novoPet(){const ant=JG&&JG.tipo==='pet'?JG:null,[emo,nome]=sorteia(PETS),pos=embaralha([[25,30],[75,32],[30,72],[72,70],[50,20]]);
  const alvos=[...[0,1,2].map(i=>({id:'suj'+i,etapa:1,ic:'🟤',need:'sabao',tnome:'o sabão',tipo:'scrub',hp:3,hp0:3,x:pos[i][0],y:pos[i][1],ok:false,fala:i===2?'Que espuma! Agora tire o sabão.':''})),
    {id:'enx',etapa:2,ic:'🫧',need:'chuveiro',tnome:'o chuveiro',tipo:'drop',x:50,y:22,ok:false,fala:'Tudo enxaguado!'},
    {id:'seca',etapa:3,ic:'💧',need:'secador',tnome:'o secador',tipo:'scrub',hp:4,hp0:4,x:50,y:55,ok:false,fala:'Sequinho e quentinho!'},
    ...[0,1].map(i=>({id:'no'+i,etapa:4,ic:'〰️',need:'pente',tnome:'o pente',tipo:'scrub',hp:3,hp0:3,x:[30,70][i],y:[45,48][i],ok:false,fala:i===1?'Pelos penteados!':''})),
    {id:'laco',etapa:5,ic:'✨',need:'laco',tnome:'o laço',tipo:'drop',x:62,y:14,ok:false,fala:'Que lindo com o laço!'},
    {id:'come',etapa:6,ic:'😋',need:'petisco',tnome:'o petisco',tipo:'drop',x:50,y:62,ok:false,fala:'Um petisco de prêmio por ficar quietinho!'}];
  JG={tipo:'pet',emo,nome,alvos,sel:null,feitas:ant?ant.feitas:0,feliz:false,redesenha:()=>desenhaPet(),terminou:()=>{JG.feliz=true;JG.feitas++;desenhaPet();jogoFim(`${cap1(nome)} está cheiroso e lindo!`)}}}
function desenhaPet(chegou){const J=JG,et=Math.min(...J.alvos.filter(a=>!a.ok).map(a=>a.etapa),9),passos=['Ensaboe a sujeira','Enxágue com o chuveiro','Seque com o secador','Penteie os nós','Coloque o laço','Dê o petisco'];
  app.innerHTML=caixaTopo('🐾 Pet shop',`🛁 ${J.feitas} banhos`)+`<div class="card col" style="align-items:center;gap:8px;text-align:center;margin-top:10px">
    <div class="note" style="margin:0;font-size:18px">${J.feliz?`✨ ${cap1(J.nome)} saiu cheiroso!`:`Passo ${et} de 6: <b>${passos[et-1]}</b>.`}</div>
    <div style="position:relative;width:min(340px,86vw);aspect-ratio:1;background:radial-gradient(circle at 50% 60%,#E3F4FF 0 55%,#fff 56%);border-radius:28px;border:4px solid #CFE6F7">
      <div style="position:absolute;left:50%;top:50%;translate:-50% -50%;font-size:min(150px,36vw);line-height:1" class="${chegou?'jpop':''} ${J.feliz?'jflutua':''}">${J.emo}</div>
      ${J.alvos.some(a=>a.id==='laco'&&a.ok)?'<div style="position:absolute;left:62%;top:14%;translate:-50% -50%;font-size:44px">🎀</div>':''}
      ${J.feliz?'':J.alvos.filter(a=>!a.ok&&a.etapa===et).map(a=>`<div class="alvo" data-alvo="${a.id}" style="left:${a.x}%;top:${a.y}%;${a.tipo==='scrub'?`opacity:${Math.max(.15,a.hp/a.hp0)}`:''}">${a.ic}</div>`).join('')}
    </div>${J.feliz?'<button class="btn okb" data-act="petnovo">Próximo cliente ➡️</button>':ferrHTML(FERR_PET)}</div>`;
  if(chegou){speak(`${cap1(J.nome)} chegou para o banho! Primeiro, ensaboe a sujeira.`);pedeDica()}}

/* ---------- Lista de jogos e ações ---------- */
const _jogosHTML0=jogosHTML;
jogosHTML=function(){const j=(id,ic,t,s)=>`<button class="mini jogo-card" data-act="jogo" data-arg="${id}"><span class="ic">${ic}</span><span><b>${t}</b><small>${s}</small></span></button>`;
  return _jogosHTML0().replace(/<\/div>$/,`
    ${j('mercado','🛒','Mercadinho','Pegue o que está na lista e pague')}
    ${j('loja','🧸','Lojinha do troco','Venda brinquedos e dê o troco')}
    ${j('farma','💊','Farmácia','Descubra do que o cliente precisa')}
    ${j('vacina','💉','Posto de vacinação','Vacine e carimbe a caderneta')}
    ${j('lab','🔬','Laboratório da cientista','Misture cores e teste o que flutua')}
    ${j('escola','🏫','Escolinha','Você é a professora!')}
    ${j('casa','🏠','Casinha de boneca','Monte e enfeite a casinha')}
    ${j('bolo','🎂','Confeitaria','Monte o bolo igual ao pedido')}
    ${j('horta','🌱','Hortinha','Plante, regue e colha')}
    ${j('pet','🐾','Pet shop','Dê banho e deixe o bichinho lindo')}</div>`)};
const _jogo0=ACT.jogo;
Object.assign(ACT,{
  jogo(t){const novos={mercado:()=>{novoMercado();desenhaMercado(true)},loja:()=>{novaLoja();desenhaLoja(true)},farma:()=>{novaFarma();desenhaFarma(true)},vacina:()=>{novaVacina();desenhaVacina(true)},
      lab:()=>{novoLab();app.innerHTML=labHTML()},escola:()=>{novaEscola();desenhaEscola(true)},casa:()=>{novaCasa();app.innerHTML=casaHTML()},bolo:()=>{novoBolo();desenhaBolo(true)},horta:()=>{novaHorta();app.innerHTML=hortaHTML()},pet:()=>{novoPet();desenhaPet(true)}};
    if(!novos[t])return _jogo0(t);S.view='jogo';clearTimeout(dicaT);novos[t]();window.scrollTo(0,0)},
  gpaga(v){pagaToque(v)},gtira(){if(JG&&JG.pagar){JG.pagar.pago.pop();somPop();JG.redesenha()}},
  mercpega(n){mercPega(n)},mercnovo(){novoMercado();desenhaMercado(true)},
  lojadica(){JG.dica=true;desenhaLoja()},lojanovo(){novaLoja();desenhaLoja(true)},
  farmapega(i){farmaPega(i)},farmanovo(){novaFarma();desenhaFarma(true)},
  vacnovo(){novaVacina();desenhaVacina(true)},
  labmodo(m){novoLab(m);app.innerHTML=labHTML()},labtubo(c){labTubo(c)},labpalpite(p){labPalpite(p)},labagua(v){labAgua(v)},
  labmais(){JG.sel=[];JG.res=null;app.innerHTML=labHTML()},labnovoobj(){let o;do o=sorteia(FLUTUA);while(o===JG.obj);JG.obj=o;JG.res=null;app.innerHTML=labHTML()},
  escjulga(v){escJulga(v)},escensina(o){escEnsina(o)},escprox(){if(JG.n>=JG.tot){JG.fase='fim';desenhaEscola();if(JG.ok>=4)jogoFim('Que professora caprichosa!')}else{proxAluno();desenhaEscola(true)}},escnovo(){novaEscola();desenhaEscola(true)},
  casacom(c){JG.c=c;JG.apagar=false;app.innerHTML=casaHTML()},casapoe(e){casaPoe(e)},casaapaga(){JG.apagar=!JG.apagar;app.innerHTML=casaHTML()},
  bolopoe(a){boloPoe(a)},bolodesfaz(){const b=JG.bolo;if(b.cob)b.cob=null;else b.massas.pop();desenhaBolo()},bolorefaz(){JG.bolo={massas:[],cob:null,enf:null};JG.fase='montar';desenhaBolo()},
  boloesconde(a,el){JG.esconde=el.checked;desenhaBolo()},bolonovo(){novoBolo();desenhaBolo(true)},
  hortaferr(k){JG.ferr=k;app.innerHTML=hortaHTML()},hortasem(e){JG.sem=e;app.innerHTML=hortaHTML()},hortatoca(i){hortaToca(i)},
  petnovo(){novoPet();desenhaPet(true)},
});
if(S.view==='map'&&!R)renderMap();
