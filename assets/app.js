// Año dinámico
document.getElementById('year').textContent = new Date().getFullYear();

// WhatsApp CTA (con encoding y fallback)
(function(){
  const phone = '51987654321'; // sin +, sin espacios
  const msg = "Hola, quiero hacer una reserva en Rico's";
  const encoded = encodeURIComponent(msg);
  const waLink = `https://wa.me/${phone}?text=${encoded}`;
  const fallback = `https://api.whatsapp.com/send?phone=${phone}&text=${encoded}`;
  document.querySelectorAll('[data-whatsapp]').forEach(a=>{
    a.setAttribute('href', waLink);
    a.setAttribute('target', '_blank');
    a.setAttribute('rel', 'noopener');
    // Fallback si algo bloquea wa.me
    a.addEventListener('click', function(e){
      // Si wa.me no abre, abrimos fallback
      const w = window.open(waLink, '_blank', 'noopener');
      if(!w || w.closed || typeof w.closed==='undefined'){
        window.location.href = fallback;
      }
      e.preventDefault();
    });
  });
})();

// Lightbox
const cards = Array.from(document.querySelectorAll('.card img'));
const lb = document.getElementById('lightbox');
const img = document.getElementById('lightboxImg');
const btnPrev = document.getElementById('btnPrev');
const btnNext = document.getElementById('btnNext');
const btnClose = document.getElementById('btnClose');
let index = 0;

function openAt(i){ index = i; img.src = cards[i].src; lb.classList.add('open'); document.body.style.overflow='hidden'; }
function closeLb(){ lb.classList.remove('open'); document.body.style.overflow='auto'; }
function prev(){ index = (index - 1 + cards.length) % cards.length; img.src = cards[index].src; }
function next(){ index = (index + 1) % cards.length; img.src = cards[index].src; }

document.querySelectorAll('[data-zoom]').forEach((btn, i)=>{
  btn.addEventListener('click', ()=> openAt(i));
  btn.previousElementSibling.addEventListener('click', ()=> openAt(i));
});

btnClose.addEventListener('click', closeLb);
btnPrev.addEventListener('click', prev);
btnNext.addEventListener('click', next);

window.addEventListener('keydown', (e)=>{
  if(!lb.classList.contains('open')) return;
  if(e.key==='Escape') closeLb();
  if(e.key==='ArrowLeft') prev();
  if(e.key==='ArrowRight') next();
});

// Animación de aparición
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.animate([{transform:'translateY(12px)', opacity:0},{transform:'translateY(0)', opacity:1}],{duration:420, easing:'cubic-bezier(.2,.8,.2,1)'});
      observer.unobserve(e.target);
    }
  })
}, {threshold: .2});
document.querySelectorAll('.card').forEach(el=>observer.observe(el));