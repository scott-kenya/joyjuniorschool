/**
 * JOY JUNIOR PRIVATE SCHOOL - INTERACTIVE JAVASCRIPT
 */

document.addEventListener('DOMContentLoaded', () => {
  // --------------------------------------------------------------------------
  // 1. Mobile Menu Toggle
  // --------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      const isExpanded = mainNav.classList.contains('active');
      mobileMenuBtn.setAttribute('aria-expanded', isExpanded);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!mainNav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
        mainNav.classList.remove('active');
      }
    });
  }

  // --------------------------------------------------------------------------
  // 2. Active Link Highlighting
  // --------------------------------------------------------------------------
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // --------------------------------------------------------------------------
  // 3. Multi-Step Admissions Form
  // --------------------------------------------------------------------------
  const admissionForm = document.getElementById('admissionForm');

  if (admissionForm) {
    const steps = admissionForm.querySelectorAll('.form-step');
    const nextBtns = admissionForm.querySelectorAll('.btn-next');
    const prevBtns = admissionForm.querySelectorAll('.btn-prev');
    const progressBarFill = document.getElementById('progressBarFill');
    const stepIndicators = document.querySelectorAll('.step-indicator');
    
    let currentStep = 0;

    function updateFormStep() {
      // Toggle form steps
      steps.forEach((step, index) => {
        step.classList.toggle('active', index === currentStep);
      });

      // Update progress bar
      if (progressBarFill) {
        const progressPercent = ((currentStep + 1) / steps.length) * 100;
        progressBarFill.style.width = `${progressPercent}%`;
      }

      // Update step indicators
      stepIndicators.forEach((indicator, index) => {
        indicator.classList.remove('active', 'completed');
        if (index === currentStep) {
          indicator.classList.add('active');
        } else if (index < currentStep) {
          indicator.classList.add('completed');
        }
      });

      // Scroll to form top smoothly
      admissionForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function validateCurrentStep() {
      const currentStepElement = steps[currentStep];
      const requiredInputs = currentStepElement.querySelectorAll('[required]');
      let isValid = true;

      requiredInputs.forEach(input => {
        if (!input.value.trim()) {
          isValid = false;
          input.classList.add('invalid');
          
          // Add inline error feedback if not present
          let errorMsg = input.nextElementSibling;
          if (!errorMsg || !errorMsg.classList.contains('input-error')) {
            errorMsg = document.createElement('span');
            errorMsg.className = 'input-error';
            errorMsg.style.color = '#ef4444';
            errorMsg.style.fontSize = '0.8rem';
            errorMsg.style.marginTop = '4px';
            errorMsg.style.display = 'block';
            errorMsg.textContent = 'Please fill out this field.';
            input.after(errorMsg);
          }
        } else {
          input.classList.remove('invalid');
          const errorMsg = input.nextElementSibling;
          if (errorMsg && errorMsg.classList.contains('input-error')) {
            errorMsg.remove();
          }
        }
      });

      return isValid;
    }

    nextBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (validateCurrentStep()) {
          if (currentStep < steps.length - 1) {
            currentStep++;
            updateFormStep();
          }
        }
      });
    });

    prevBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        if (currentStep > 0) {
          currentStep--;
          updateFormStep();
        }
      });
    });

    // Form Submission
    admissionForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateCurrentStep()) return;

      const submitBtn = admissionForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Submitting Application...';

      const formData = new FormData(admissionForm);

      try {
        const response = await fetch(admissionForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          admissionForm.innerHTML = `
            <div style="text-align: center; padding: 40px 20px;">
              <div style="width: 72px; height: 72px; background: #d1fae5; color: #10b981; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2.25rem; margin: 0 auto 20px auto;">✓</div>
              <h2 style="font-size: 1.75rem; color: #0f172a; margin-bottom: 12px; font-weight: 800;">Application Submitted 🎉</h2>
              <p style="font-size: 1.05rem; color: #475569; max-width: 500px; margin: 0 auto 24px auto;">
                Thank you for applying to <strong>Joy Junior Private School</strong>! Our admissions team has received your application and will reach out to you shortly.
              </p>
              <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <a href="https://wa.me/27715661879" target="_blank" class="btn btn-whatsapp">Direct WhatsApp Admission</a>
                <a href="index.html" class="btn btn-outline">Back to Home</a>
              </div>
            </div>
          `;
        } else {
          alert('There was an issue submitting your application. Please try again or contact us via WhatsApp.');
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      } catch (err) {
        alert('Submission failed. Please check your internet connection and try again.');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // --------------------------------------------------------------------------
  // 4. Contact Form Handler
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending Message...';

      const formData = new FormData(contactForm);

      try {
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          contactForm.innerHTML = `
            <div style="text-align: center; padding: 30px 10px;">
              <div style="width: 56px; height: 56px; background: #d1fae5; color: #10b981; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.75rem; margin: 0 auto 16px auto;">✓</div>
              <h3 style="font-size: 1.35rem; color: #0f172a; margin-bottom: 8px;">Message Sent!</h3>
              <p style="color: #64748b;">Thank you for contacting Joy Junior Private School. We will respond to your query promptly.</p>
            </div>
          `;
        } else {
          alert('Could not send message. Please try again or call us directly.');
          submitBtn.disabled = false;
          submitBtn.textContent = originalText;
        }
      } catch (err) {
        alert('Network error. Please try again.');
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }
    });
  }

  // --------------------------------------------------------------------------
  // 5. Lightbox Modal Gallery
  // --------------------------------------------------------------------------
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxClose = document.getElementById('lightboxClose');

  if (galleryItems.length > 0 && lightboxModal && lightboxImage) {
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').getAttribute('src');
        const altText = item.querySelector('img').getAttribute('alt');
        lightboxImage.setAttribute('src', imgSrc);
        lightboxImage.setAttribute('alt', altText);
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightboxModal.classList.remove('active');
      document.body.style.overflow = '';
    };

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightboxModal.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  // --------------------------------------------------------------------------
  // 6. FAQ Accordion Toggle
  // --------------------------------------------------------------------------
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const faqItem = question.parentElement;
      const isActive = faqItem.classList.contains('active');

      // Close all other items
      document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
      });

      // Toggle clicked item
      if (!isActive) {
        faqItem.classList.add('active');
      }
    });
  });
});
