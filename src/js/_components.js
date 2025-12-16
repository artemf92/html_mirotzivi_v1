// Данный файл - лишь собрание подключений готовых компонентов.
// Рекомендуется создавать отдельный файл в папке components и подключать все там

// Компоненты лендинга
import initFAQ from './components/faq.js';
import initHeader from './components/header.js';
import initPackages from './components/packages.js';
import initScroll from './components/scroll.js';
import initOrderForm from './components/order-form.js';
import initWhyReviewsTabs from './components/why-reviews.js';
import initAOS from './components/aos.js';

// Initialize all components
const initComponents = () => {
  initAOS();
  initFAQ();
  initHeader();
  initPackages();
  initScroll();
  initOrderForm();
  initWhyReviewsTabs();
};

// Run on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initComponents);
} else {
  initComponents();
}
