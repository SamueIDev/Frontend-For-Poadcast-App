const dotContainer = document.getElementById('dotContainer');
const randomNumberElement = document.getElementById('randomNumber');
const audio = document.getElementById('voiceOver');

// Create dots dynamically
function createDots() {
  const dotCount = 200;
  const dotSize = 10;
  const screenWidth = window.innerWidth;
  const screenHeight = window.innerHeight * 0.75;

  for (let i = 0; i < dotCount; i++) {
    const dot = document.createElement('div');
    dot.classList.add('dot');
    // Randomize animation delay for each dot
    dot.style.animationDelay = `${Math.random() * 1.5}s`;
    dotContainer.appendChild(dot);
  }
}

// Generate a realistic random number (within a set range)
let currentNumber = 50000;
function getRealisticRandomNumber() {
  const minChange = -250;
  const maxChange = 150;
  const change = Math.floor(Math.random() * (maxChange - minChange + 1)) + minChange;
  currentNumber = Math.min(Math.max(currentNumber + change, 500), 1342);
  return currentNumber;
}

// Update the random number text
function updateRandomNumber() {
  const randomNumber = getRealisticRandomNumber();
  randomNumberElement.textContent = `est. ${randomNumber.toLocaleString()} listening...`;
}
setInterval(updateRandomNumber, 3000);

// Sync audio wave animation with audio playback
const audioWaves = document.querySelectorAll('.audioWave');
const founderTexts = document.querySelectorAll('.founderText');

audio.addEventListener('play', () => {
  audioWaves.forEach(wave => wave.style.opacity = '0.5');
});
audio.addEventListener('pause', () => {
  audioWaves.forEach(wave => wave.style.opacity = '0');
});

// Typing animation loop for founder texts
function startTypingAnimation() {
  founderTexts.forEach(text => {
    text.style.animation = 'none';
    void text.offsetWidth; // Trigger reflow to restart animation
    text.style.animation = null;
    text.style.opacity = '0.8';
  });
}
setInterval(startTypingAnimation, 5000);

// Initialize on page load
window.addEventListener('load', () => {
  createDots();
  updateRandomNumber();
  startTypingAnimation();
});

// Start audio on first user interaction
function startAudioOnInteraction() {
  window.removeEventListener('click', startAudioOnInteraction);
  window.removeEventListener('keydown', startAudioOnInteraction);
  window.removeEventListener('touchstart', startAudioOnInteraction);
  audio.play().catch((error) => {
    console.error('Audio playback failed:', error);
  });
}
window.addEventListener('click', startAudioOnInteraction);
window.addEventListener('keydown', startAudioOnInteraction);
window.addEventListener('touchstart', startAudioOnInteraction);
