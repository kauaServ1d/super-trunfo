const cartas=[
{nome:"Bugatti Chiron Super Sport",emoji:"🏎️",velocidade:440,potencia:1600,aceleracao:2.4,preco:3.9},
{nome:"Ferrari SF90 Stradale",emoji:"🐎",velocidade:340,potencia:1000,aceleracao:2.5,preco:0.6},
{nome:"Lamborghini Revuelto",emoji:"🐂",velocidade:350,potencia:1015,aceleracao:2.5,preco:0.6},
{nome:"McLaren P1",emoji:"🧡",velocidade:350,potencia:916,aceleracao:2.8,preco:1.1},
{nome:"Porsche 918 Spyder",emoji:"⚡",velocidade:345,potencia:887,aceleracao:2.6,preco:0.8},
{nome:"Koenigsegg Jesko",emoji:"👑",velocidade:480,potencia:1600,aceleracao:2.5,preco:3.0},
{nome:"Aston Martin Valkyrie",emoji:"💚",velocidade:355,potencia:1160,aceleracao:2.5,preco:3.5},
{nome:"Rimac Nevera",emoji:"🔋",velocidade:412,potencia:1914,aceleracao:1.8,preco:2.4},
{nome:"Pagani Huayra R",emoji:"🌪️",velocidade:350,potencia:850,aceleracao:2.7,preco:3.1},
{nome:"Nissan GT-R Nismo",emoji:"🇯🇵",velocidade:315,potencia:600,aceleracao:2.8,preco:0.2}];
const attrs=[["velocidade","Velocidade máxima","km/h",1],["potencia","Potência","cv",1],["aceleracao","0–100 km/h","s",-1],["preco","Preço","mi US$",1]];
let player=[],cpu=[],round=1,locked=false;
const $=id=>document.getElementById(id);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function cardHTML(c,clickable){return `<div class="emoji">${c.emoji}</div><h2>${c.nome}</h2>`+attrs.map(a=>`<button class="attr" data-attr="${a[0]}" ${clickable?'':'disabled'}><span>${a[1]}</span><strong>${c[a[0]]} ${a[2]}</strong></button>`).join('')}
function render(reveal=false){
 $('ps').textContent=player.length;$('cs').textContent=cpu.length;$('round').textContent=round;
 $('player').innerHTML=player[0]?cardHTML(player[0],!locked):'<h2>Sem cartas</h2>';
 $('cpu').innerHTML=cpu[0]?(reveal?cardHTML(cpu[0],false):'<div class="emoji">🃏</div><h2>SUPER TRUNFO</h2><p>Aguardando sua jogada...</p>'):'<h2>Sem cartas</h2>';
 document.querySelectorAll('#player .attr').forEach(b=>b.onclick=()=>play(b.dataset.attr));
}
function play(attr){
 if(locked||!player[0]||!cpu[0])return;locked=true;
 const a=attrs.find(x=>x[0]===attr),pv=player[0][attr],cv=cpu[0][attr];
 const win=(pv-cv)*a[3]>0,draw=pv===cv;
 render(true);
 $('msg').textContent=draw?'Empate! Cada um mantém sua carta.':win?`Você venceu no atributo ${a[1]}!`:`CPU venceu no atributo ${a[1]}.`;
 if(!draw){const pc=player.shift(),cc=cpu.shift();if(win)player.push(pc,cc);else cpu.push(cc,pc)}
 else{player.push(player.shift());cpu.push(cpu.shift())}
 $('next').hidden=false;
 if(!player.length||!cpu.length)$('msg').textContent=player.length?'🏆 VITÓRIA! Você conquistou todas as cartas!':'CPU venceu o jogo. Jogue novamente!';
}
function start(){const d=shuffle([...cartas]);player=d.slice(0,5);cpu=d.slice(5);round=1;locked=false;$('msg').textContent='Sua vez! Escolha um atributo.';$('next').hidden=true;render()}
$('next').onclick=()=>{round++;locked=false;$('next').hidden=true;$('msg').textContent='Sua vez! Escolha um atributo.';render()};
$('restart').onclick=start;start();
