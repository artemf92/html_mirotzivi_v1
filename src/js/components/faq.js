// FAQ Accordion Component
const initFAQ = () => {
  const faqItems = document.querySelectorAll('.faq__item');
  const faqQuestions = document.querySelectorAll('.faq__question');

  if (!faqItems.length || !faqQuestions.length) {
    return;
  }

  faqQuestions.forEach((question, index) => {
    question.addEventListener('click', () => {
      const item = faqItems[index];
      const isActive = item.classList.contains('faq__item--active');

      // Close all items
      faqItems.forEach((faqItem) => {
        faqItem.classList.remove('faq__item--active');
        const btn = faqItem.querySelector('.faq__question');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
        }
      });

      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add('faq__item--active');
        question.setAttribute('aria-expanded', 'true');
      }
    });

    // Keyboard navigation
    question.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        question.click();
      }
    });
  });
};

export default initFAQ;

