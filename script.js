
    // WhatsApp 
    const whatsappBtn = document.getElementById('whatsapp-btn');
    whatsappBtn.addEventListener('click', () => {
      const phone = '9779812345678'; 
      const url = `https://wa.me/${phone}`;
      window.open(url, '_blank');
    });

    // Newsletter form submission
    const newsletterForm = document.getElementById('newsletter-form');
    const newsletterMessage = document.getElementById('newsletter-message');
    newsletterForm.addEventListener('submit', e => {
      e.preventDefault();
      const emailInput = newsletterForm.querySelector('input[name="email"]');
      if(emailInput.value.trim() === '') return;
      newsletterMessage.style.display = 'block';
      newsletterForm.reset();
      setTimeout(() => newsletterMessage.style.display = 'none', 5000);
    });

    // Back to Top Button
    const backToTopBtn = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
      if(window.pageYOffset > 300) {
        backToTopBtn.style.display = 'flex';
      } else {
        backToTopBtn.style.display = 'none';
      }
    });
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({top: 0, behavior: 'smooth'});
    });

   
