(() => {
  const receipt = document.getElementById('receipt');
  const reset = document.getElementById('receipt-reset');
  const onHand = document.getElementById('stock-total');
  const available = document.getElementById('available-total');
  const status = document.getElementById('receipt-status');
  const stage = document.getElementById('stock-stage');
  const ready = status.querySelector('[data-stock-ready]');
  const received = status.querySelector('[data-stock-received]');
  let hasReceipt = false;

  function showReceipt(isReceived) {
    hasReceipt = isReceived;
    onHand.textContent = isReceived ? '132' : '120';
    available.textContent = isReceived ? '108' : '96';
    ready.hidden = isReceived;
    received.hidden = !isReceived;
    stage.classList.toggle('is-received', isReceived);
    receipt.setAttribute('aria-disabled', String(isReceived));
    reset.setAttribute('aria-disabled', String(!isReceived));
  }

  receipt.addEventListener('click', () => {
    if (!hasReceipt) showReceipt(true);
  });
  reset.addEventListener('click', () => {
    if (hasReceipt) showReceipt(false);
  });
  receipt.disabled = false;
  reset.disabled = false;
  showReceipt(false);

  const replay = document.getElementById('chat-replay');
  const sequence = document.querySelector('#jod-jai .chat-sequence');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function playChat() {
    if (reducedMotion.matches) return;
    sequence.classList.remove('chat-playing');
    void sequence.offsetWidth;
    sequence.classList.add('chat-playing');
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        playChat();
      }
    }, { threshold: 0.5 });
    observer.observe(sequence);
  }

  replay.addEventListener('click', playChat);
  function updateMotionPreference() {
    replay.hidden = reducedMotion.matches;
  }
  replay.disabled = false;
  updateMotionPreference();
  reducedMotion.addEventListener('change', updateMotionPreference);

  const reveal = document.getElementById('introduction');
  const revealStage = reveal.querySelector('[data-reveal-stage]');
  const revealViewport = window.matchMedia('(min-width: 64rem) and (min-height: 650px) and (prefers-reduced-motion: no-preference)');
  let revealFrame = 0;

  function updateReveal() {
    revealFrame = 0;
    if (!revealViewport.matches) return;

    const rect = reveal.getBoundingClientRect();
    const distance = Math.max(1, rect.height - revealStage.offsetHeight - 80);
    const progress = Math.max(0, Math.min(1, (100 - rect.top) / distance));
    revealStage.style.setProperty('--reveal-progress', progress.toFixed(3));
  }

  function queueReveal() {
    if (revealViewport.matches && !revealFrame) revealFrame = requestAnimationFrame(updateReveal);
  }

  function updateRevealViewport() {
    reveal.classList.toggle('creator-motion', revealViewport.matches);
    queueReveal();
  }
  revealViewport.addEventListener('change', updateRevealViewport);
  window.addEventListener('scroll', queueReveal, { passive: true });
  window.addEventListener('resize', queueReveal);
  updateRevealViewport();
})();

document.addEventListener('DOMContentLoaded', () => {
  if (!('IntersectionObserver' in window)) return;

  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motion.matches) return;

  const pending = new Set();
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) reveal(entry.target);
    }
  }, { rootMargin: '0px 0px -4% 0px' });

  function reveal(element, animate = true) {
    if (!pending.delete(element)) return;
    observer.unobserve(element);
    element.classList.remove('is-reveal-ready');
    if (animate) element.classList.add('is-revealed');
  }

  for (const element of document.querySelectorAll('[data-reveal]')) {
    if (element.getBoundingClientRect().top <= window.innerHeight) continue;
    pending.add(element);
    element.classList.add('is-reveal-ready');
    observer.observe(element);
    element.addEventListener('focusin', () => reveal(element, false), { once: true });
  }

  motion.addEventListener('change', () => {
    if (motion.matches) {
      for (const element of pending) reveal(element, false);
    }
  });
});
