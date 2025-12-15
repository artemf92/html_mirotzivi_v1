// Smooth Scroll Component
const initScroll = () => {
  const orderButton = document.querySelector('.hero__btn');

  if (orderButton) {
    orderButton.addEventListener('click', (e) => {
      e.preventDefault();
      const orderForm = document.querySelector('.order-form');
      if (orderForm) {
        orderForm.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    });
  }
};

export default initScroll;

