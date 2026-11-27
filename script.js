// ===== الإعدادات: غيّري رقم واتساب من هنا بس =====
const WA_NUMBER='966500000000';
const wa=t=>`https://wa.me/${WA_NUMBER}${t?`?text=${encodeURIComponent(t)}`:''}`;
document.querySelector('.wa').href=wa('السلام عليكم، أرغب في الاستفسار');

// دول الاستقدام (عدّلي القائمة: [الاسم, كود الدولة])
const countries=[["بنجلاديش","bd"],["كينيا","ke"],["الفلبين","ph"],["الهند","in"],["سريلانكا","lk"],["أوغندا","ug"],["إثيوبيا","et"],["بوروندي","bi"]];
document.getElementById('ring').innerHTML=countries.map(([n,c],i)=>
  `<div class="fl" style="--a:${i*360/countries.length}deg"><span><img src="https://flagcdn.com/w160/${c}.png" alt="علم ${n}"><em>${n}</em></span></div>`).join('');

// الهيدر العلوي + شريط التقدم
const topEl=document.getElementById('top'),pg=document.getElementById('pg');
function onScroll(){
  const h=document.documentElement.scrollHeight-innerHeight;
  topEl.classList.toggle('scrolled',scrollY>40);
  pg.style.transform=`scaleX(${h>0?scrollY/h:0})`;
}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const menu=document.getElementById('mainNav');
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>bootstrap.Collapse.getInstance(menu)?.hide()));

// أنيميشن الظهور لكل سكشن (بتأخير متدرج)
document.querySelectorAll('.rv').forEach(el=>{
  const sibs=[...el.parentElement.children].filter(c=>c.classList.contains('rv'));
  el.style.setProperty('--d',sibs.indexOf(el)*130);
});
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  e.target.classList.add('in');io.unobserve(e.target);
  setTimeout(()=>e.target.style.setProperty('--d',0),1600);
}),{threshold:.15});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));

// لايف شات (Bootstrap Collapse): الأزرار بتفتح واتساب برسالة جاهزة
const chat=document.getElementById('chat'),fab=document.getElementById('chatFab');
chat.addEventListener('show.bs.collapse',()=>fab.classList.add('seen'));
chat.querySelectorAll('[data-msg]').forEach(b=>b.addEventListener('click',()=>{
  window.open(wa(b.dataset.msg),'_blank','noopener');
  bootstrap.Collapse.getOrCreateInstance(chat).hide();
}));

// فورم التواصل (واجهة فقط، اربطيه بالـ backend)
document.getElementById('cForm').addEventListener('submit',e=>{
  e.preventDefault();const f=e.target;f.classList.add('was-validated');
  if(f.checkValidity()){document.getElementById('ok').hidden=false;f.reset();f.classList.remove('was-validated')}
});
// END script.js