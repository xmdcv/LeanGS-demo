const filterButtons = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('.scene-card')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(other => other.setAttribute('aria-pressed', String(other === button)));
  let count = 0;
  cards.forEach(card => {
    card.hidden = button.dataset.filter !== 'all' && card.dataset.dataset !== button.dataset.filter;
    if (!card.hidden) count++;
  });
  document.getElementById('scene-count').textContent = `${count} scenes to explore`;
}));
const copyButton = document.getElementById('copy-citation');
copyButton.addEventListener('click', async () => {
  const citation = document.getElementById('bibtex');
  const message = document.getElementById('copy-status');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.querySelector('span').textContent = 'Copied!';
    message.textContent = 'Citation copied to clipboard.';
    setTimeout(() => { copyButton.querySelector('span').textContent = 'Copy citation'; }, 2000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.querySelector('span').textContent = 'Select & copy';
    message.textContent = 'Citation selected. Press Control+C or Command+C to copy.';
  }
});
if (location.protocol === 'file:') document.getElementById('protocol-banner').hidden = false;
