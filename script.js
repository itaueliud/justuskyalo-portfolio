// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
hamburger && hamburger.addEventListener('click', ()=>{
  navMenu.classList.toggle('open');
  if(navMenu.classList.contains('open')){
    navMenu.style.display = 'flex';
    navMenu.style.flexDirection = 'column';
    navMenu.style.gap = '0.6rem';
  } else {
    navMenu.style.display = '';
  }
});

// Smooth scroll for internal links
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', e=>{
    const href = a.getAttribute('href');
    if(href.startsWith('#')){
      e.preventDefault();
      const el = document.querySelector(href);
      if(el) el.scrollIntoView({behavior:'smooth',block:'start'});
      if(navMenu.classList.contains('open')){ navMenu.classList.remove('open'); navMenu.style.display=''; }
    }
  })
});

// Contact form handlers
const contactForm = document.getElementById('contactForm');
const sendEmailBtn = document.getElementById('sendEmail');
const sendWhatsAppBtn = document.getElementById('sendWhatsApp');

function getFormData(){
  return {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    message: document.getElementById('message').value.trim()
  };
}

function validate(data){
  if(!data.name || !data.email || !data.message) return false;
  // rudimentary email check
  return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email);
}

sendEmailBtn && sendEmailBtn.addEventListener('click', ()=>{
  const data = getFormData();
  if(!validate(data)){ alert('Please complete the form with a valid email.'); return; }
  const subject = encodeURIComponent(`Portfolio contact from ${data.name}`);
  const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
  window.location.href = `mailto:justuskyalomusembi@gmail.com?subject=${subject}&body=${body}`;
  contactForm.reset();
});

const sendPhoneBtn = document.getElementById('sendWhatsApp');
sendPhoneBtn && sendPhoneBtn.addEventListener('click', ()=>{
  const data = getFormData();
  if(!validate(data)){ alert('Please complete the form with a valid email.'); return; }
  const rawPhone = '0113288346';
  const phoneDigits = rawPhone.replace(/\D/g,'');
  const message = `${data.message}\n\n— ${data.name} (${data.email})`;
  const encoded = encodeURIComponent(message);

  // Preferred: open wa.me link (works on mobile and desktop if WhatsApp installed)
  const waMe = `https://wa.me/${phoneDigits}?text=${encoded}`;
  const apiUrl = `https://api.whatsapp.com/send?phone=${phoneDigits}&text=${encoded}`;
  const webShare = `https://web.whatsapp.com/send?text=${encoded}`; // fallback (user picks recipient)

  // Try opening wa.me (best UX). This will open in a new tab/window.
  // If the number requires an international country code, replace the leading 0 with the correct country code before use.
  window.open(waMe, '_blank');

  // Reset form locally; user can cancel on WhatsApp if they want.
  contactForm.reset();
});
