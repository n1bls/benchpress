const unitToggle = document.getElementById('unit-toggle');
const unitLabel = document.querySelector('.unit-label');
const unitTexts = document.querySelectorAll('.unit-text');
const weightInput = document.getElementById('weight-input');
const repsInput = document.getElementById('reps-input');
const repsRange = document.getElementById('reps-range');

const oneRepMaxOutput = document.getElementById('one-rep-max');
const epleyOutput = document.getElementById('epley-result');
const brzyckiOutput = document.getElementById('brzycki-result');
const landerOutput = document.getElementById('lander-result');
const oconnerOutput = document.getElementById('oconner-result');

const epleyBar = document.getElementById('epley-bar');
const brzyckiBar = document.getElementById('brzycki-bar');
const landerBar = document.getElementById('lander-bar');
const oconnerBar = document.getElementById('oconner-bar');
const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

// Перекрашиваем верхнюю системную шапку и фон в цвета приложения
tg.setHeaderColor('#131B26');
tg.setBackgroundColor('#0B1219');
const KG_TO_LBS = 2.20462;
let isLbs = false;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function formatWeight(value) {
  const displayValue = isLbs ? value * KG_TO_LBS : value;
  return displayValue.toFixed(1).replace('.0', '');
}

function calculateAll() {
  const enteredWeight = Number(weightInput.value) || 0;
  const reps = clamp(Number(repsInput.value) || 1, 1, 20);
  const weightKg = isLbs ? enteredWeight / KG_TO_LBS : enteredWeight;

  if (weightKg <= 0) {
    oneRepMaxOutput.textContent = '0';
    epleyOutput.textContent = '0';
    brzyckiOutput.textContent = '0';
    landerOutput.textContent = '0';
    oconnerOutput.textContent = '0';

    [epleyBar, brzyckiBar, landerBar, oconnerBar].forEach((bar) => {
      bar.value = 0;
    });

    document.querySelectorAll('[data-pct]').forEach((output) => {
      output.textContent = '0';
    });
    return;
  }

  const epley = weightKg * (1 + reps / 30);
  const brzycki = reps < 37 ? weightKg * (36 / (37 - reps)) : weightKg;
  const lander = weightKg * (100 / (101.3 - 2.67123 * reps));
  const oconner = weightKg * (1 + reps / 40);
  const average = (epley + brzycki + lander + oconner) / 4;

  oneRepMaxOutput.textContent = formatWeight(average);
  epleyOutput.textContent = formatWeight(epley);
  brzyckiOutput.textContent = formatWeight(brzycki);
  landerOutput.textContent = formatWeight(lander);
  oconnerOutput.textContent = formatWeight(oconner);

  epleyBar.value = isLbs ? epley * KG_TO_LBS : epley;
  brzyckiBar.value = isLbs ? brzycki * KG_TO_LBS : brzycki;
  landerBar.value = isLbs ? lander * KG_TO_LBS : lander;
  oconnerBar.value = isLbs ? oconner * KG_TO_LBS : oconner;

  document.querySelectorAll('[data-pct]').forEach((output) => {
    const percentage = Number(output.dataset.pct);
    output.textContent = formatWeight(average * percentage / 100);
  });
}

unitToggle.addEventListener('change', () => {
  const enteredWeight = Number(weightInput.value) || 0;
  const weightKg = isLbs ? enteredWeight / KG_TO_LBS : enteredWeight;

  isLbs = unitToggle.checked;
  weightInput.value = isLbs
    ? (weightKg * KG_TO_LBS).toFixed(1).replace('.0', '')
    : weightKg.toFixed(1).replace('.0', '');

  unitLabel.innerHTML = isLbs
    ? 'КГ / <span class="active-unit">LBS</span>'
    : '<span class="active-unit">КГ</span> / LBS';
  unitTexts.forEach((text) => {
    text.textContent = isLbs ? 'lbs' : 'кг';
  });

  calculateAll();
});

repsRange.addEventListener('input', () => {
  repsInput.value = repsRange.value;
  calculateAll();
});

repsInput.addEventListener('input', () => {
  const reps = clamp(Number(repsInput.value) || 1, 1, 20);
  repsInput.value = reps;
  repsRange.value = reps;
  calculateAll();
});

weightInput.addEventListener('input', calculateAll);

calculateAll();
