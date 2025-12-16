// Why Reviews Tabs Component
const initWhyReviewsTabs = () => {
  const tabButtons = document.querySelectorAll('.why-reviews__tab-item');
  const tabPanes = document.querySelectorAll('.why-reviews__tab-pane');

  if (!tabButtons.length || !tabPanes.length) {
    return;
  }

  tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const tabId = button.getAttribute('data-tab');

      // Remove active class from all buttons and panes
      tabButtons.forEach((btn) => {
        btn.classList.remove('why-reviews__tab-item--active');
      });

      tabPanes.forEach((pane) => {
        pane.classList.remove('why-reviews__tab-pane--active');
      });

      // Add active class to clicked button and corresponding pane
      button.classList.add('why-reviews__tab-item--active');
      const activePane = document.querySelector(`.why-reviews__tab-pane[data-tab="${tabId}"]`);
      if (activePane) {
        activePane.classList.add('why-reviews__tab-pane--active');
      }
    });

    // Keyboard navigation
    button.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        button.click();
      }
    });
  });
};

export default initWhyReviewsTabs;
