const SK='#D3C6A6',GD='#C9A14A';
const mannequin=inner=>`<svg viewBox="24 0 152 350" xmlns="http://www.w3.org/2000/svg" role="img"><ellipse cx="100" cy="338" rx="44" ry="6" fill="#3a3329" opacity=".8"/><rect x="97" y="230" width="6" height="108" fill="#3a3329"/><ellipse cx="100" cy="40" rx="15" ry="19" fill="${SK}"/><rect x="93" y="54" width="14" height="20" fill="${SK}"/><path d="M66 74Q100 62 134 74L128 160H72Z" fill="${SK}"/>${inner}</svg>`;
const legs=(c,y)=>`<path d="M76 ${y}H124L122 322H103L100 ${y+16}L97 322H78Z" fill="${c}"/><ellipse cx="88" cy="325" rx="12" ry="4" fill="#222"/><ellipse cx="112" cy="325" rx="12" ry="4" fill="#222"/>`;

const native=b=>{const g='#2F5A45',d='#244838';
 return legs(d,220)+`<path d="M68 72Q100 62 132 72L136 238H64Z M68 72L44 80L34 176H56L68 112Z M132 72L156 80L166 176H144L132 112Z" fill="${g}"/><path d="M34 172H56M144 172H166M64 234H136" stroke="${GD}" stroke-width="4"/><path d="M84 30V22Q100 2 116 22V30Z" fill="${g}"/><path d="M84 28H116" stroke="${GD}" stroke-width="3"/>`+
 (b?`<path d="M86 66Q100 78 114 66M78 92H122M82 100H118" fill="none" stroke="${GD}" stroke-width="3"/><path d="M100 70V234" stroke="${d}" stroke-width="1.5"/><path d="M100 106l8 10-8 10-8-10z" fill="${GD}"/>`
   :`<path d="M88 66L100 100L112 66M82 108Q100 124 118 108" fill="none" stroke="${GD}" stroke-width="3"/><path d="M100 100V160" stroke="${GD}" stroke-width="2"/><circle cx="100" cy="118" r="2.5" fill="${GD}"/><circle cx="100" cy="134" r="2.5" fill="${GD}"/><circle cx="100" cy="150" r="2.5" fill="${GD}"/>`)};

const suit=b=>{const n='#2B3445',l='#374158',k='#161c28';
 return legs('#232B3A',200)+`<path d="M68 72Q100 62 132 72L140 214H60Z M68 72L46 80L40 200H60L68 120Z M132 72L154 80L160 200H140L132 120Z" fill="${n}"/>`+
 (b?`<path d="M88 66Q100 74 112 66L112 71Q100 79 88 71Z" fill="#F4F1EA"/><path d="M100 70V214M96 214V176M104 214V176" stroke="${k}" stroke-width="1.5" fill="none"/>`
   :`<path d="M90 68L100 140L110 68Z" fill="#F4F1EA"/><path d="M97 80H103L106 132L100 144L94 132Z" fill="${GD}"/><path d="M90 68L100 140L74 120L82 76Z M110 68L100 140L126 120L118 76Z" fill="${l}"/><path d="M100 140V214" stroke="${k}" stroke-width="1.5"/><circle cx="100" cy="162" r="2.5" fill="${GD}"/><circle cx="100" cy="182" r="2.5" fill="${GD}"/><path d="M114 128h10v6h-10z" fill="${GD}"/>`)};

const dress=b=>{const w='#7A2E3B';
 return `<path d="M68 76L52 150L60 154L76 92Z M132 76L148 150L140 154L124 92Z" fill="${SK}"/><path d="M74 76Q100 68 126 76L120 150H80Z M80 148H120L160 304Q100 316 40 304Z" fill="${w}"/><path d="M100 150V310M90 150L76 308M110 150L124 308" stroke="#5E2230" stroke-width="1.5"/><rect x="79" y="146" width="42" height="8" fill="${GD}"/><path d="M42 302Q100 314 158 302" stroke="${GD}" stroke-width="3" fill="none"/>`+
 (b?`<path d="M86 72L100 120L114 72Z" fill="${SK}"/><path d="M86 72L100 120L114 72" stroke="${GD}" stroke-width="2" fill="none"/><path d="M100 150L86 140V160Z M100 150L114 140V160Z" fill="${GD}"/>`
   :`<path d="M84 74Q100 98 116 74Z" fill="${SK}"/><path d="M84 74Q100 98 116 74" stroke="${GD}" stroke-width="2" fill="none"/>`)};

const outfits=[{name:'Native wear',fn:native,items:['Kaftan and senator','Native caps','Embroidered trims'],sw:['#2F5A45','#244838','#C9A14A']},
 {name:'English wear',fn:suit,items:['Suits and blazers','Corporate shirts','Tailored trousers'],sw:['#2B3445','#374158','#C9A14A']},
 {name:'Ladies wear',fn:dress,items:['Gowns and dresses','Ladies’ trousers','Made to your size'],sw:['#7A2E3B','#5E2230','#C9A14A']}];

// Our work gallery
document.getElementById('frames').innerHTML=outfits.map(o=>`<div class="frame">${mannequin(o.fn(false))}<span>${o.name}</span></div>`).join('');
document.getElementById('yr').textContent=new Date().getFullYear();

// Hero slider: one outfit at a time, each turns to show front then back
const stage=document.getElementById('stage'),cap=document.getElementById('cap');
const slides=outfits.map(o=>{const s=document.createElement('div');s.className='slide';
 s.innerHTML=`<div class="turn"><div class="face">${mannequin(o.fn(false))}</div><div class="face back">${mannequin(o.fn(true))}</div></div><aside class="tag"><h4>${o.name}</h4><ul>${o.items.map(i=>`<li>${i}</li>`).join('')}</ul><div class="sw">${o.sw.map(c=>`<b style="background:${c}"></b>`).join('')}</div></aside>`;
 stage.insertBefore(s,cap);return s;});
let idx=0,prev=null;
function play(){
 const s=slides[idx],t=s.firstChild,o=outfits[idx];
 t.style.transition='none';t.style.transform='rotateY(0deg)';void t.offsetWidth;t.style.transition='';
 if(prev){const p=prev;p.classList.remove('on');p.classList.add('out');setTimeout(()=>{p.style.transition='none';p.classList.remove('out');void p.offsetWidth;p.style.transition='';},1000);}
 s.classList.add('on');prev=s;
 cap.textContent=o.name+', front';
 setTimeout(()=>{t.style.transform='rotateY(180deg)';cap.textContent=o.name+', back';},3000);
 setTimeout(()=>{idx=(idx+1)%outfits.length;play();},6400);
}

// Welcome: emblem drops from above, settles, then the site opens by itself after 3 seconds
const w=document.getElementById('welcome');
document.body.style.overflow='hidden';
if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
 document.getElementById('emblem').animate([
  {transform:'translateY(-80vh) rotate(-12deg)',opacity:0,easing:'cubic-bezier(.55,0,1,.45)'},
  {transform:'translateY(0) rotate(0)',opacity:1,offset:.5,easing:'ease-out'},
  {transform:'translateY(-30px)',offset:.65,easing:'ease-in'},
  {transform:'translateY(0)',offset:.78,easing:'ease-out'},
  {transform:'translateY(-9px)',offset:.88,easing:'ease-in'},
  {transform:'translateY(0)'}],{duration:1500,fill:'both'});
 [['wh',1200],['wp',1450]].forEach(([id,d])=>document.getElementById(id).animate([{opacity:0,transform:'translateY(-18px)'},{opacity:1,transform:'none'}],{duration:700,delay:d,fill:'both',easing:'ease-out'}));
}else{document.getElementById('wh').style.opacity=document.getElementById('wp').style.opacity=1;}
setTimeout(()=>{w.classList.add('gone');document.body.style.overflow='';play();},3000);
