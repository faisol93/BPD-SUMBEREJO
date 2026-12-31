const menuBtn=document.getElementById('menuBtn');
const nav=document.getElementById('nav');
menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const modal=document.getElementById('loginModal');
document.getElementById('loginOpen').addEventListener('click',()=>{modal.classList.add('show');modal.setAttribute('aria-hidden','false')});
function closeModal(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}
document.getElementById('loginClose').addEventListener('click',closeModal);
document.getElementById('loginOk').addEventListener('click',closeModal);
modal.addEventListener('click',e=>{if(e.target===modal)closeModal()});
document.getElementById('aspirationForm').addEventListener('submit',e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  const list=JSON.parse(localStorage.getItem('bpd_sumberejo_demo_aspirasi')||'[]');
  list.push({...data,tanggal:new Date().toISOString()});
  localStorage.setItem('bpd_sumberejo_demo_aspirasi',JSON.stringify(list));
  document.getElementById('formStatus').textContent='Contoh berhasil disimpan di browser/perangkat ini saja. Pengurus belum dapat melihatnya dari perangkat lain.';
  e.currentTarget.reset();
});
