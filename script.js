{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* Menu on phones and tablets */
const menu=$('#menu'), nav=$('nav');
const setMenu=o=>{nav.classList.toggle('open',o);menu.setAttribute('aria-expanded',o);menu.textContent=o?'Close':'Menu'};
menu.onclick=()=>setMenu(!nav.classList.contains('open'));
nav.onclick=e=>{if(e.target.closest('a'))setMenu(false)};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))setMenu(false)});

/* Light and dark mode: follows the device until the visitor chooses */
const root=document.documentElement, theme=$('#theme'), sys=matchMedia('(prefers-color-scheme: dark)');
const isDark=()=>root.dataset.theme?root.dataset.theme==='dark':sys.matches;
const label=()=>theme.textContent=isDark()?'Light mode':'Dark mode';
theme.onclick=()=>{root.dataset.theme=isDark()?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch{}label()};
sys.onchange=label;new MutationObserver(label).observe(root,{attributes:true,attributeFilter:['data-theme']});label();

/* Highlight the current section in the menu */
const links=$$('nav a');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);on?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')})}),{rootMargin:'-25% 0px -70% 0px'});
$$('main section').forEach(s=>spy.observe(s));

/* Publication filter */
$('.tabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  $$('.tabs button').forEach(x=>x.setAttribute('aria-pressed',x===b));
  $$('.group').forEach(g=>g.hidden=b.dataset.show!=='all'&&g.dataset.group!==b.dataset.show)};

/* Copy email address */
$('#copy').onclick=async e=>{const b=e.target;try{await navigator.clipboard.writeText($('#mail').textContent.trim());b.textContent='Copied'}catch{b.textContent='Select the address to copy'}setTimeout(()=>b.textContent='Copy address',2500)};
}
