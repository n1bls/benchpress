const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const user = tg.initDataUnsafe?.user;
if (user) {
  document.getElementById('greeting').textContent = `Привет, ${user.first_name}!`;
}

const weightInput = document.getElementById('weight');
const repsInput = document.getElementById('reps');
const maxWeightInput = document.getElementById('maxWeight');
const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', () => {
  const weight = Number(weightInput.value)  ||  0;
  const reps = Number(repsInput.value) || 0;

  const total = weight * reps * 0.0333 + weight;

  maxWeightInput.value = Number(total.toFixed(2));