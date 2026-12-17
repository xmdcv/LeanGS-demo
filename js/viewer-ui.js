const statistics = document.getElementById('hud');
document.getElementById('toggle-stats').addEventListener('click', event => {
  statistics.hidden = !statistics.hidden;
  event.currentTarget.setAttribute('aria-expanded', String(!statistics.hidden));
});
const fullscreenButton = document.getElementById('fullscreen');
if (!document.fullscreenEnabled) fullscreenButton.hidden = true;
fullscreenButton.addEventListener('click', async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch { fullscreenButton.textContent = 'Full screen unavailable'; }
});
document.addEventListener('fullscreenchange', () => {
  fullscreenButton.textContent = document.fullscreenElement ? 'Exit full screen ↙' : 'Full screen ↗';
});
