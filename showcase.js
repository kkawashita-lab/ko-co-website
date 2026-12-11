(() => {
  const section = document.querySelector('.showcase');
  const title = section.querySelector('#showcase-title');
  const count = section.querySelector('#showcase-count');
  const limitedPlatforms = section.querySelectorAll('[data-limited]');
  const stage = section.querySelector('.showcase-stage');
  const cards = [...stage.querySelectorAll('.showcase-card')];
  const pages = section.querySelector('.showcase-pages');
  const toggle = section.querySelector('.showcase-toggle');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const cycle = 4000;
  let active = 0;
  let expandedTimer;
  let autoplayTimer;
  let progressAnimation;
  let visible = false;
  let playing = !motion.matches;
  let pointerStart;
  let swiped = false;

  const indicators = cards.map((card, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', card.getAttribute('aria-label'));
    const track = document.createElement('span');
    const fill = document.createElement('span');
    fill.className = 'showcase-progress-fill';
    track.append(fill);
    button.append(track);
    button.addEventListener('click', () => select(index));
    card.addEventListener('click', () => {
      if (!swiped) select(index);
    });
    pages.append(button);
    return button;
  });

  function schedule() {
    clearTimeout(autoplayTimer);
    progressAnimation?.cancel();
    if (playing && visible && !document.hidden) {
      if (!motion.matches) {
        const fill = indicators[active].querySelector('.showcase-progress-fill');
        progressAnimation = fill.animate(
          [{ transform: 'scaleX(.08)' }, { transform: 'scaleX(1)' }],
          { duration: cycle, fill: 'forwards' }
        );
      }
      autoplayTimer = setTimeout(() => select((active + 1) % cards.length), cycle);
    }
  }

  function render(index) {
    const card = cards[index];
    title.textContent = card.dataset.accountName;
    count.textContent = card.dataset.followers;
    const allPlatforms = card.hasAttribute('data-all-platforms');
    limitedPlatforms.forEach((logo) => {
      const source = `platforms/${logo.dataset.platform}${allPlatforms ? '' : '-gray'}.webp`;
      if (logo.getAttribute('src') !== source) logo.src = source;
      logo.alt = `${logo.dataset.platformName}（${allPlatforms ? '対応' : '非対応'}）`;
    });
    cards.forEach((card, position) => {
      const midpoint = Math.floor(cards.length / 2);
      const offset = (position - index + cards.length + midpoint) % cards.length - midpoint;
      card.style.setProperty('--offset', offset);
      card.classList.toggle('is-active', position === index);
      card.tabIndex = Math.abs(offset) <= 1 ? 0 : -1;
      indicators[position].setAttribute('aria-current', String(position === index));
    });
  }

  function select(index) {
    clearTimeout(expandedTimer);
    clearTimeout(autoplayTimer);
    progressAnimation?.cancel();
    if (index === active) {
      render(index);
      stage.classList.add('is-expanded');
      schedule();
      return;
    }
    stage.classList.remove('is-expanded', 'is-expanding');
    active = index;
    const change = () => {
      render(index);
      schedule();
      expandedTimer = setTimeout(() => {
        stage.classList.add('is-expanded');
        if (!motion.matches) stage.classList.add('is-expanding');
      }, motion.matches ? 0 : 600);
    };
    expandedTimer = setTimeout(change, motion.matches ? 0 : 350);
  }

  stage.addEventListener('animationend', (event) => {
    if (event.animationName === 'showcase-settle') stage.classList.remove('is-expanding');
  });

  function updatePlayback() {
    section.classList.toggle('is-paused', !playing);
    toggle.textContent = playing ? 'Ⅱ' : '▶';
    toggle.setAttribute('aria-label', playing ? '自動切り替えを停止' : '自動切り替えを再生');
    schedule();
  }

  toggle.addEventListener('click', () => {
    playing = !playing;
    updatePlayback();
  });
  stage.addEventListener('pointerdown', (event) => {
    swiped = false;
    pointerStart = event.clientX;
  });
  stage.addEventListener('pointerup', (event) => {
    if (pointerStart === undefined) return;
    const distance = event.clientX - pointerStart;
    pointerStart = undefined;
    if (Math.abs(distance) < 35) return;
    swiped = true;
    select((active + (distance < 0 ? 1 : -1) + cards.length) % cards.length);
  });
  stage.addEventListener('pointercancel', () => { pointerStart = undefined; });
  document.addEventListener('visibilitychange', schedule);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    schedule();
  }, { threshold: .3 }).observe(section);
  render(active);
  stage.classList.add('is-expanded');
  updatePlayback();
})();
