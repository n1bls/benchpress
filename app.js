const unitToggle = document.getElementById('unit-toggle');
const unitLabel = document.querySelector('.unit-label');

// Коэффициент перевода: 1 кг = 2.20462 lbs
let isLbs = false;

unitToggle.addEventListener('change', () => {
  isLbs = unitToggle.checked;

  // Меняем подсветку текста КГ / LBS
  if (isLbs) {
    unitLabel.innerHTML = 'КГ / <span class="active-unit">LBS</span>';
  } else {
    unitLabel.innerHTML = '<span class="active-unit">КГ</span> / LBS';
  }

  // Вызываем твою функцию пересчёта 1ПМ и таблицы
  calculateAll();
});