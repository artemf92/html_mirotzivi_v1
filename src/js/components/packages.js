// Packages Selection Component
const initPackages = () => {
  const packageOptions = document.querySelectorAll('.packages__option');

  if (!packageOptions.length) {
    return;
  }

  packageOptions.forEach((option) => {
    option.addEventListener('click', () => {
      const platform = option.closest('.packages__platform');
      if (!platform) {
        return;
      }

      // Remove active class from all options in this platform
      const allOptions = platform.querySelectorAll('.packages__option');
      allOptions.forEach((opt) => {
        opt.classList.remove('packages__option--active');
      });

      // Add active class to clicked option
      option.classList.add('packages__option--active');

      // Update price based on selection (example logic)
      const count = parseInt(option.dataset.count, 10);
      const priceElement = platform.querySelector('.packages__platform-price');
      if (priceElement) {
        const basePrice = 1180; // Base price per review
        const newPrice = basePrice * count;
        priceElement.textContent = `${newPrice.toLocaleString('ru-RU')} руб.`;
      }
    });
  });
};

export default initPackages;

