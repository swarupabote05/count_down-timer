let timer;
let totalSeconds = 0;
let remainingSeconds = 0;
let isRunning = false;

function beep() {
  try {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);

    // Second beep
    const osc2 = audioContext.createOscillator();
    osc2.connect(gainNode);
    osc2.frequency.value = 1000;
    osc2.start(audioContext.currentTime + 0.35);
    osc2.stop(audioContext.currentTime + 0.65);
  } catch (e) {
    console.log('Audio not supported');
  }
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function updateDisplay() {
  document.getElementById('display').innerHTML = formatTime(remainingSeconds);
  document.getElementById('timeLeft').innerHTML = remainingSeconds + ' sec';
}

function startCountdown() {
  if (isRunning) return;
  
  const inputValue = document.getElementById('seconds').value;
  
  if (!inputValue || inputValue <= 0) {
    alert('⚠️ Invalid Input!\n\nPlease enter a valid number of seconds to start the countdown timer.\n\n✓ Enter a positive number (e.g., 60, 300, 3600)\n✓ Do not leave the field empty\n✓ Decimals are not supported\n\nClick Start button after entering the time.');
    return;
  }

  if (remainingSeconds === 0) {
    totalSeconds = parseInt(inputValue);
    remainingSeconds = totalSeconds;
    document.getElementById('totalTime').innerHTML = totalSeconds + ' sec';
  }

  isRunning = true;
  document.getElementById('status').innerHTML = '⏱️ Countdown in progress...';
  document.getElementById('status').style.color = '#f093fb';
  clearInterval(timer);

  timer = setInterval(() => {
    if (remainingSeconds <= 0) {
      clearInterval(timer);
      isRunning = false;
      document.getElementById('display').innerHTML = '⏰ TIME\'S UP!';
      document.getElementById('status').innerHTML = '✅ Countdown finished!';
      document.getElementById('status').style.color = '#667eea';
      document.getElementById('display').style.color = '#f5576c';
      beep();
    } else {
      updateDisplay();
      remainingSeconds--;
    }
  }, 1000);
}

function pauseCountdown() {
  if (isRunning) {
    clearInterval(timer);
    isRunning = false;
    document.getElementById('status').innerHTML = '⏸️ Paused';
    document.getElementById('status').style.color = '#f093fb';
  } else if (remainingSeconds > 0) {
    startCountdown();
  }
}

function resetCountdown() {
  clearInterval(timer);
  isRunning = false;
  remainingSeconds = 0;
  totalSeconds = 0;
  document.getElementById('seconds').value = '';
  document.getElementById('display').innerHTML = '00:00';
  document.getElementById('display').style.color = '#667eea';
  document.getElementById('status').innerHTML = 'Ready to start';
  document.getElementById('status').style.color = '#764ba2';
  document.getElementById('totalTime').innerHTML = '0 sec';
  document.getElementById('timeLeft').innerHTML = '0 sec';
}