const unitToggle = document.getElementById('unit-toggle');
const unitLabel = document.querySelector('.unit-label');
const weightInput = document.getElementById('weight-input');
const repsInput = document.getElementById('reps-input');
const repsRange = document.getElementById('reps-range');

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

  calculateAll();
});

repsRange.addEventListener('input', () => {
  repsInput.value = repsRange.value;
  calculateAll();
});

repsInput.addEventListener('input', () => {
  const reps = Math.min(20, Math.max(1, Number(repsInput.value) || 1));
  repsRange.value = reps;
  calculateAll();
});

weightInput.addEventListener('input', calculateAll);

function calculateAll() {
  const weight = Number(weightInput.value) || 0;
  const reps = Number(repsInput.value) || 1;

  if (weight <= 0) {
    return;
  }

  const weightKg = isLbs ? weight / 2.20462 : weight;
  const oneRepMax = weightKg * (1 + reps / 30);

  document.documentElement.dataset.oneRepMaxKg = oneRepMax.toFixed(1);
  document.documentElement.dataset.oneRepMaxLbs = (oneRepMax * 2.20462).toFixed(1);
}