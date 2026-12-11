const hero = document.querySelector('.hero');
const opening = document.querySelector('.opening');
const progress = document.querySelector('.progress');
const foodRow = document.querySelector('.food-row');
const foods = [...foodRow.querySelectorAll('.food')];
let finishTimer;
let revealTimer;
let progressFrame;
let foodAnimations = [];

let letterIndex = 0;
for (const line of opening.querySelectorAll('.opening-line')) {
  const letters = Array.from(line.textContent, (character) => {
    const letter = document.createElement('span');
    letter.textContent = character;
    letter.style.setProperty('--letter', letterIndex++);
    return letter;
  });
  line.replaceChildren(...letters);
}

function finishOpening() {
  document.removeEventListener('visibilitychange', queueOpening);
  document.documentElement.classList.remove('opening-pending');
  if (isHomeReload && opening.classList.contains('is-ready')) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
  document.body.classList.remove('intro-running');
  opening.classList.remove('is-ready', 'playing', 'is-revealing');
  hero.classList.remove('animating');
  window.clearTimeout(finishTimer);
  window.clearTimeout(revealTimer);
  window.cancelAnimationFrame(progressFrame);
  foodAnimations.forEach((animation) => animation.cancel());
  foodAnimations = [];
}

function swirlFoods() {
  const center = foodRow.getBoundingClientRect().left + foodRow.offsetWidth / 2;

  return foods.map((food) => {
    const bounds = food.getBoundingClientRect();
    const startX = bounds.left + bounds.width / 2 - center;
    const radius = Math.abs(startX);
    const startAngle = startX < 0 ? Math.PI : 0;

    // Each ingredient traces one shrinking, slightly flattened orbit.
    const keyframes = Array.from({ length: 33 }, (_, index) => {
      const progress = index / 32;
      const angle = startAngle + Math.PI * 2 * progress;
      const distance = radius * (1 - progress ** 1.5);
      const x = Math.cos(angle) * distance - startX;
      const y = Math.sin(angle) * distance * 0.54;
      const tilt = Math.sin(Math.PI * 2 * progress) * 19;
      const scale = 1 - 0.92 * progress ** 2;

      return {
        transform: `translate(${x}px, ${y}px) rotate(${tilt}deg) scale(${scale})`,
        opacity: Math.min(1, (1 - progress) * 6)
      };
    });

    return food.animate(keyframes, {
      delay: 4620,
      duration: 1080,
      easing: 'cubic-bezier(.35,.05,.45,1)',
      fill: 'forwards'
    });
  });
}

function playOpening() {
  window.scrollTo({ top: 0, behavior: 'instant' });
  progress.textContent = '0%';
  opening.style.setProperty('--water-level', '0');
  opening.classList.remove('is-water-high');
  opening.classList.add('is-ready');
  document.addEventListener('visibilitychange', queueOpening);
  queueOpening();
}

function queueOpening() {
  window.cancelAnimationFrame(progressFrame);
  if (document.hidden) return;

  // Keep the initial screen across painted frames before starting the sequence.
  progressFrame = window.requestAnimationFrame((firstFrame) => {
    function holdZero(now) {
      if (now - firstFrame < 350) {
        progressFrame = window.requestAnimationFrame(holdZero);
        return;
      }
      startOpening(now);
    }

    progressFrame = window.requestAnimationFrame(holdZero);
  });
}

function startOpening(start) {
  document.removeEventListener('visibilitychange', queueOpening);
  document.documentElement.classList.remove('opening-pending');
  document.body.classList.add('intro-running');
  hero.classList.add('animating');
  opening.classList.add('playing');
  revealTimer = window.setTimeout(() => opening.classList.add('is-revealing'), 3600);
  finishTimer = window.setTimeout(finishOpening, 7950);
  foodAnimations = swirlFoods();

  function countProgress(now) {
    const fraction = Math.min(1, Math.max(0, (now - start) / 1160));
    const waterLevel = fraction * fraction * (3 - 2 * fraction);
    opening.style.setProperty('--water-level', String(waterLevel));
    opening.classList.toggle('is-water-high', waterLevel >= 0.53);
    progress.textContent = Math.floor(100 * waterLevel) + '%';
    if (fraction < 1) progressFrame = window.requestAnimationFrame(countProgress);
  }

  progressFrame = window.requestAnimationFrame(countProgress);
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') finishOpening();
});
if (!location.hash || location.hash === '#top') playOpening();

const gallery = document.querySelector('.hero-gallery');
const track = gallery.querySelector('.hero-track');
const photos = track.firstElementChild;
const repeatedPhotos = photos.cloneNode(true);
repeatedPhotos.setAttribute('aria-hidden', 'true');
track.append(repeatedPhotos);

function setGallerySpeed() {
  const laneWidth = gallery.getBoundingClientRect().width;
  if (!laneWidth) return;
  // The reference travels one viewport of the gallery every 40 seconds.
  const duration = 40 * photos.getBoundingClientRect().width / laneWidth;
  track.style.setProperty('--gallery-duration', `${duration}s`);
}

new ResizeObserver(setGallerySpeed).observe(gallery);
setGallerySpeed();
