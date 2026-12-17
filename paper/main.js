const button = document.getElementById('copy-citation');
const status = document.getElementById('copy-status');
button.addEventListener('click', async () => {
  const citation = document.getElementById('bibtex');
  try {
    await navigator.clipboard.writeText(citation.textContent);
    button.textContent = 'Copied!';
    status.textContent = 'Citation copied to clipboard.';
    setTimeout(() => { button.textContent = 'Copy citation'; }, 2000);
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = 'Citation selected. Press Command+C or Control+C to copy.';
  }
});

const sceneTabs = [...document.querySelectorAll('.comparison-tabs [role="tab"]')];
const panels = [...document.querySelectorAll('.comparison-panel')];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
function selectScene(button) {
  sceneTabs.forEach(tab => { const active=tab===button;tab.setAttribute('aria-selected',String(active));tab.tabIndex=active?0:-1; });
  panels.forEach(panel => { panel.hidden=panel.id!==button.getAttribute('aria-controls');const video=panel.querySelector('video');if(panel.hidden)video.pause();else if(!reduceMotion.matches)video.play().catch(()=>{}); });
}
sceneTabs.forEach((tab,index) => {
  tab.addEventListener('click',()=>selectScene(tab));
  tab.addEventListener('keydown',event=>{
    let next=null;if(event.key==='ArrowRight')next=(index+1)%sceneTabs.length;if(event.key==='ArrowLeft')next=(index-1+sceneTabs.length)%sceneTabs.length;
    if(next!==null){event.preventDefault();sceneTabs[next].focus();selectScene(sceneTabs[next]);}
  });
});
if ('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{const video=entry.target.querySelector('video');if(entry.isIntersecting&&!entry.target.hidden&&!reduceMotion.matches)video.play().catch(()=>{});else video.pause();}),{threshold:.25});
  panels.forEach(panel=>observer.observe(panel));
}
