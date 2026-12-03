}
const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

const user = tg.initDataUnsafe?.user;
if (user) {
  document.getElementById('greeting').textContent = `Привет, ${user.first_name}!`;
}

const payloadInput = document.getElementById('payload');
const sendBtn = document.getElementById('sendBtn');

sendBtn.addEventListener('click', () => {
  const value = payloadInput.value.trim();

  if (!value) {
    tg.HapticFeedback.notificationOccurred('error');
    return;
  }

  tg.HapticFeedback.impactOccurred('medium');
  tg.sendData(JSON.stringify({ action: 'submit', text: value }));
});