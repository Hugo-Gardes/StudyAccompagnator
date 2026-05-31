export let isRunning = false;

let timerInterval: number | undefined;
let timeLeft = 25 * 60;
let currentModeTime = 25 * 60;

export function initTimer(): void {
  const timerDisplay = document.getElementById('timer-display');
  const startBtn = document.getElementById('start-btn');
  const resetBtn = document.getElementById('reset-btn');
  const modeBtns = document.querySelectorAll('.mode-btn');

  updateTimerDisplay();
  
  if (startBtn) startBtn.addEventListener('click', toggleTimer);
  if (resetBtn) resetBtn.addEventListener('click', resetTimer);
  
  if (timerDisplay) {
    timerDisplay.addEventListener('click', (e: Event) => {
      const target = e.target as HTMLElement;
      if (!isRunning && !timerDisplay.querySelector('input')) {
        editTimer();
      }
    });
    timerDisplay.classList.add('editable');
  }
  
  modeBtns.forEach(btn => {
    btn.addEventListener('click', (e: Event) => {
      const targetBtn = e.target as HTMLElement;
      modeBtns.forEach(b => b.classList.remove('active'));
      targetBtn.classList.add('active');
      
      if (targetBtn.hasAttribute('data-seconds')) {
        currentModeTime = parseInt(targetBtn.getAttribute('data-seconds') || '1500', 10);
      } else {
        currentModeTime = parseInt(targetBtn.getAttribute('data-time') || '25', 10) * 60;
      }
      
      timeLeft = currentModeTime;
      resetTimer();
    });
  });
}

export function toggleTimer(): void {
  const startBtn = document.getElementById('start-btn');
  const timerDisplay = document.getElementById('timer-display');
  if (!startBtn || !timerDisplay) return;

  if (isRunning) {
    clearInterval(timerInterval);
    startBtn.innerText = 'Start';
    startBtn.style.background = 'var(--accent-color)';
    timerDisplay.classList.add('editable');
  } else {
    timerInterval = window.setInterval(updateTimer, 1000);
    startBtn.innerText = 'Pause';
    startBtn.style.background = '#f59e0b';
    timerDisplay.classList.remove('editable');
  }
  isRunning = !isRunning;
}

export function resetTimer(): void {
  const startBtn = document.getElementById('start-btn');
  const timerDisplay = document.getElementById('timer-display');
  if (!startBtn || !timerDisplay) return;

  clearInterval(timerInterval);
  isRunning = false;
  timeLeft = currentModeTime;
  startBtn.innerText = 'Start';
  startBtn.style.background = 'var(--accent-color)';
  timerDisplay.classList.add('editable');
  updateTimerDisplay();
  setProgress(1);
}

function updateTimer(): void {
  const startBtn = document.getElementById('start-btn');
  
  if (timeLeft > 0) {
    timeLeft--;
    updateTimerDisplay();
    setProgress(timeLeft / currentModeTime);
  } else {
    clearInterval(timerInterval);
    isRunning = false;
    if (startBtn) startBtn.innerText = 'Start';
    setProgress(0);
    
    playChime();
    setTimeout(() => {
      alert("Time is up! Great job focusing.");
    }, 300);
  }
}

export function playChime(): void {
  const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioContext) return;
  const ctx = new AudioContext();
  
  const playTone = (freq: number, startTime: number, duration: number) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
    
    gain.gain.setValueAtTime(0, ctx.currentTime + startTime);
    gain.gain.linearRampToValueAtTime(0.5, ctx.currentTime + startTime + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + startTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(ctx.currentTime + startTime);
    osc.stop(ctx.currentTime + startTime + duration);
  };

  playTone(523.25, 0, 1.5);
  playTone(659.25, 0.1, 1.5);
  playTone(783.99, 0.2, 2.0);
  playTone(1046.50, 0.3, 2.5);
}

export function updateTimerDisplay(): void {
  const timerDisplay = document.getElementById('timer-display');
  if (!timerDisplay) return;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  timerDisplay.innerText = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

export function setProgress(percent: number): void {
  const circle = document.querySelector('.progress-ring__circle') as SVGCircleElement;
  if (!circle) return;

  const circumference = 2 * Math.PI * 70;
  const offset = circumference - (percent * circumference);
  circle.style.strokeDashoffset = offset.toString();
}

function editTimer(): void {
  const timerDisplay = document.getElementById('timer-display');
  if (!timerDisplay) return;

  const currentText = timerDisplay.innerText;
  timerDisplay.innerHTML = `<input type="text" class="timer-edit-input" value="${currentText}">`;
  const input = timerDisplay.querySelector('input');
  if (!input) return;

  input.focus();
  
  input.addEventListener('blur', saveTimerEdit);
  input.addEventListener('keydown', (e: KeyboardEvent) => {
    if (e.key === 'Enter') saveTimerEdit.call(input);
  });
}

function saveTimerEdit(this: HTMLInputElement): void {
  const val = this.value.trim().replace(/[.,;]/g, ':');
  const parts = val.split(':');
  let mins = 0;
  let secs = 0;
  
  if (parts.length === 2 && !isNaN(parseInt(parts[0])) && !isNaN(parseInt(parts[1]))) {
    mins = parseInt(parts[0]);
    secs = parseInt(parts[1]);
  } else if (parts.length === 1 && !isNaN(parseInt(parts[0])) && val !== '') {
    mins = parseInt(parts[0]);
  } else {
    updateTimerDisplay();
    return;
  }
  
  timeLeft = Math.round(mins * 60 + secs);
  currentModeTime = timeLeft;
  
  const activeBtn = document.querySelector('.mode-btn.active');
  if (activeBtn) {
    activeBtn.setAttribute('data-seconds', currentModeTime.toString());
  }
  
  updateTimerDisplay();
  setProgress(1);
}

export function forceSetTimer(mins: number, secs: number): void {
  timeLeft = Math.round(mins * 60 + secs);
  currentModeTime = timeLeft;
  
  const activeBtn = document.querySelector('.mode-btn.active');
  if (activeBtn) {
    activeBtn.setAttribute('data-seconds', currentModeTime.toString());
  }
  
  updateTimerDisplay();
  setProgress(1);
}
