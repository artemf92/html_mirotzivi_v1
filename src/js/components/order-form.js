function initOrderForm() {
  const orderForm = document.querySelector('.order-form');
  const fields = orderForm.querySelectorAll('input, textarea');

  if (!orderForm) {
    return;
  }

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();


  });

  fields.forEach(field => {
    field.addEventListener('input', function() {
      activateLabel(field);
    });
    field.addEventListener('focus', function() {
      activateLabel(field);
    });
    field.addEventListener('blur', function() {
      deactivateLabel(field);
    });
  });
}

function activateLabel(field) {
  const label = field.parentElement.querySelector('.order-form__label');

  if (label) {
    label.classList.add('order-form__label--active');
  }
}

function deactivateLabel(field) {
  const label = field.parentElement.querySelector('.order-form__label');
  if (!field.value.length) {
    if (label) {
      label.classList.remove('order-form__label--active');
    }
  }
}

export default initOrderForm;
