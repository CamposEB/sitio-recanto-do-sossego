// Header esconde ao descer, volta ao subir
let ultimoY=0;const topo=document.getElementById('topo');
addEventListener('scroll',()=>{const y=scrollY;topo.classList.toggle('oculto',y>140&&y>ultimoY);ultimoY=y},{passive:true});

// Formulário -> WhatsApp
document.getElementById('form-orcamento').addEventListener('submit',e=>{
  e.preventDefault();
  const f=new FormData(e.target);
  const data=f.get('data')?new Date(f.get('data')+'T12:00').toLocaleDateString('pt-BR'):'a combinar';
  const linhas=[`Olá! Meu nome é ${f.get('nome')}.`,`Quero um orçamento para: ${f.get('tipo')}`,`Data prevista: ${data}`];
  if(f.get('pessoas'))linhas.push(`Pessoas: aproximadamente ${f.get('pessoas')}`);
  if(f.get('obs'))linhas.push(`Observações: ${f.get('obs')}`);
  open('https://wa.me/5521988026297?text='+encodeURIComponent(linhas.join('\n')),'_blank');
});

// Lightbox da galeria
const figs=[...document.querySelectorAll('.galeria figure')];
const lb=document.getElementById('lightbox'),lbImg=lb.querySelector('img'),lbCap=document.getElementById('lb-legenda');
let atual=0;
function mostrar(i){atual=(i+figs.length)%figs.length;const img=figs[atual].querySelector('img');lbImg.src=img.src;lbImg.alt=img.alt;lbCap.textContent=figs[atual].querySelector('figcaption').textContent+` · ${atual+1} de ${figs.length}`;lb.hidden=false}
figs.forEach((f,i)=>f.addEventListener('click',()=>mostrar(i)));
document.getElementById('lb-fechar').onclick=()=>lb.hidden=true;
document.getElementById('lb-ant').onclick=e=>{e.stopPropagation();mostrar(atual-1)};
document.getElementById('lb-prox').onclick=e=>{e.stopPropagation();mostrar(atual+1)};
lb.addEventListener('click',e=>{if(e.target===lb)lb.hidden=true});
addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')lb.hidden=true;if(e.key==='ArrowLeft')mostrar(atual-1);if(e.key==='ArrowRight')mostrar(atual+1)});
let toqueX=null;
lb.addEventListener('touchstart',e=>toqueX=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{if(toqueX===null)return;const dx=e.changedTouches[0].clientX-toqueX;if(Math.abs(dx)>45)mostrar(atual+(dx<0?1:-1));toqueX=null},{passive:true});
