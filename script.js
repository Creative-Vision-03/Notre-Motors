
const H=document.querySelector('header'),N=document.querySelector('nav');
if('scrollRestoration' in history)history.scrollRestoration='manual';
addEventListener('pageshow',()=>{if(!document.querySelector('[data-page]'))scrollTo(0,0)});
const PG=document.querySelector('.pg');let tk=0;const sc=()=>{H.classList.toggle('solid',scrollY>40);PG.style.width=(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)*100)+'%';if(!tk){tk=1;requestAnimationFrame(()=>{tk=0;document.querySelectorAll('.hero>.wrap').forEach(w=>{w.style.transform='translateY('+Math.min(scrollY,900)*.16+'px)';w.style.opacity=Math.max(0,1-scrollY/750)})})}};addEventListener('scroll',sc,{passive:true});sc();
document.querySelector('.burger').onclick=e=>{N.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',N.classList.contains('open'))};
const io=new IntersectionObserver(es=>es.forEach(e=>{e.target.classList.toggle('in',e.isIntersecting);if(e.isIntersecting)setTimeout(()=>e.target.style.setProperty('--d','0s'),1500)}),{threshold:.1});
function rv(){document.querySelectorAll('.g3,.g4,.steps,.cs').forEach(g=>[...g.children].forEach((c,i)=>c.style.setProperty('--d',(i%4)*.1+'s')));document.querySelectorAll('.rv:not(.in)').forEach(x=>io.observe(x))}rv();
function route(){const p=(location.hash||'#home').slice(1);const pg=document.querySelectorAll('[data-page]');if(!pg.length)return;
const f=[...pg].some(s=>s.dataset.page==p)?p:'home';document.querySelectorAll('[data-page="'+f+'"] .rv').forEach(x=>{x.classList.remove('in');io.unobserve(x);x.style.removeProperty('--d')});pg.forEach(s=>s.hidden=s.dataset.page!=f);
document.querySelectorAll('nav a[data-l]').forEach(a=>a.classList.toggle('on',a.dataset.l==f));N.classList.remove('open');const R=document.documentElement;R.style.scrollBehavior='auto';scrollTo(0,0);R.style.scrollBehavior='';document.querySelectorAll('.hero>.wrap').forEach(w=>{w.style.transform='';w.style.opacity=''});sc();document.title=document.querySelector('[data-page="'+f+'"]').dataset.title;rv()}
if(document.querySelector('[data-page]')){addEventListener('hashchange',route);route()}
const UP=document.querySelector('.up');addEventListener('scroll',()=>UP.classList.toggle('show',scrollY>500));UP.onclick=()=>scrollTo({top:0,behavior:'smooth'});
const sl=[...document.querySelectorAll('.sl')];let si=0;if(sl.length>1)setInterval(()=>{sl[si].classList.remove('on');si=(si+1)%sl.length;sl[si].classList.add('on')},6000);
const NH=document.querySelector('.nh');if(NH)setInterval(()=>{NH.classList.add('show');setTimeout(()=>NH.classList.remove('show'),3200)},6000);
const F=document.getElementById('enq');
if(F)F.addEventListener('submit',e=>{e.preventDefault();let ok=true;
const chk=(id,t,test)=>{const el=F.elements[id],m=el.parentElement.querySelector('.err');const bad=!test(el.value.trim());m.textContent=bad?t:'';if(bad)ok=false};
chk('name','Please enter your full name.',v=>v.length>1);chk('email','Enter a valid email address.',v=>/^\S+@\S+\.\S+$/.test(v));
chk('phone','Enter a valid phone number.',v=>/^[+\d][\d\s-]{6,}$/.test(v));chk('subject','Please add a subject.',v=>v.length>2);chk('msg','Please tell us your requirements.',v=>v.length>9);
if(!ok)return;const d=Object.fromEntries(new FormData(F));
const body=`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\nType: ${d.type}\n\n${d.msg}`;
document.getElementById('ok').style.display='block';F.style.display='none';
location.href='mailto:notregenuineparts@gmail.com?subject='+encodeURIComponent(d.type+': '+d.subject)+'&body='+encodeURIComponent(body)});
