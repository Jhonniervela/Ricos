// WhatsApp CTA
(function(){
  const phone = '51987654321';
  const msg = "Hola, quiero hacer una reserva en Rico's";
  const wa = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
  document.querySelectorAll('[data-whatsapp]').forEach(a=>{
    a.href = wa;
    a.target = '_blank';
    a.rel = 'noopener';
  });
})();

// Año dinámico
document.getElementById('year').textContent = new Date().getFullYear();
