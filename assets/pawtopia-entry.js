(() => {
  const link = document.querySelector('[data-pawtopia-entry]');
  if (!link) return;

  function updateEntry() {
    const progress = window.PawtopiaSave?.read();
    if (progress?.companion && progress.battleMatch?.finished === false) {
      link.href = 'pawtopia-battle-arena.html#arena-play-area';
    } else {
      link.href = progress?.companion
        ? 'pawtopia-companions.html#companion-care'
        : 'pawtopia-companions.html#starter-guide';
    }
    link.textContent = progress?.companion ? 'Continue Playing' : 'Play Pawtopia';
  }

  updateEntry();
  window.addEventListener('pageshow', updateEntry);
})();
