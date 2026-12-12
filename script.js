'use strict';
const audio = document.getElementById('songPlayer');
const gate = document.getElementById('gate');
const openBtn = document.getElementById('openGate');
const toggle = document.getElementById('soundToggle');
const status = document.getElementById('musicStatus');
let clicked = false, revealed = false;

function reveal() {
  if (revealed) return;
  revealed = true;
  document.body.classList.remove('locked');
  toggle.hidden = false;
  gate.classList.add('gone');
  setTimeout(() => gate.remove(), 1200);
}
function label() {
  toggle.textContent = audio.paused ? 'Play sound' : 'Pause sound';
  status.textContent = audio.paused ? 'Background music is paused.' : 'Background music is playing.';
}

// The tap on the seal is the user gesture browsers require, so play() runs inside it.
openBtn.addEventListener('click', () => {
  clicked = true;
  gate.classList.add('opening');
  const p = audio.play();
  if (p && p.catch) p.catch(() => {});
  setTimeout(reveal, 700);
});
toggle.addEventListener('click', () => {
  if (audio.paused) { const p = audio.play(); if (p && p.catch) p.catch(() => {}); }
  else audio.pause();
});
for (const e of ['play', 'playing', 'pause']) audio.addEventListener(e, label);
// If the browser already allows autoplay (e.g. local flag, allowed site), skip the gate.
audio.addEventListener('playing', () => { if (!clicked) reveal(); });
audio.addEventListener('error', () => { status.textContent = 'Background audio could not be loaded.'; reveal(); });
try { const p = audio.play(); if (p && p.catch) p.catch(() => {}); } catch (_) {}
openBtn.focus({ preventScroll: true });
label();
