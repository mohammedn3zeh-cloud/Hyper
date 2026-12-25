document.addEventListener('DOMContentLoaded', () => {
  const canUseCustomCursor = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!canUseCustomCursor || prefersReducedMotion) return;

  const cursor = document.createElement('div');
  cursor.id = 'hyper-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  cursor.innerHTML = `
    <span class="hyper-cursor-ring-position"><span class="hyper-cursor-ring"></span></span>
    <span class="hyper-cursor-dot-position"><span class="hyper-cursor-dot"></span></span>
  `;
  document.body.appendChild(cursor);
  document.body.classList.add('has-hyper-cursor');

  const ringPosition = cursor.querySelector('.hyper-cursor-ring-position');
  const dotPosition = cursor.querySelector('.hyper-cursor-dot-position');
  const interactiveSelector = 'a, button, [role="button"], input[type="button"], input[type="submit"], summary';
  const textInputSelector = 'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]), textarea, select, [contenteditable="true"]';

  let targetX = 0;
  let targetY = 0;
  let ringX = 0;
  let ringY = 0;
  let frame = null;
  let hasPosition = false;

  function animateCursor() {
    frame = null;
    ringX += (targetX - ringX) * 0.22;
    ringY += (targetY - ringY) * 0.22;

    dotPosition.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
    ringPosition.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;

    if (Math.abs(targetX - ringX) > 0.35 || Math.abs(targetY - ringY) > 0.35) {
      frame = requestAnimationFrame(animateCursor);
    } else {
      ringX = targetX;
      ringY = targetY;
    }
  }

  function queueCursorFrame() {
    if (frame === null) frame = requestAnimationFrame(animateCursor);
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;

    targetX = event.clientX;
    targetY = event.clientY;
    if (!hasPosition) {
      ringX = targetX;
      ringY = targetY;
      hasPosition = true;
    }

    cursor.classList.add('is-visible');
    const target = event.target instanceof Element ? event.target : null;
    const isTextInput = Boolean(target && target.closest(textInputSelector));
    cursor.classList.toggle('is-hidden', isTextInput);
    cursor.classList.toggle('is-hovering', Boolean(target && target.closest(interactiveSelector)));
    queueCursorFrame();
  }, { passive: true });

  document.addEventListener('pointerdown', () => cursor.classList.add('is-pressed'), { passive: true });
  window.addEventListener('pointerup', () => cursor.classList.remove('is-pressed'), { passive: true });
  window.addEventListener('blur', () => cursor.classList.remove('is-visible', 'is-pressed'));
  window.addEventListener('pointerout', event => {
    if (!event.relatedTarget) cursor.classList.remove('is-visible', 'is-pressed');
  });
});
