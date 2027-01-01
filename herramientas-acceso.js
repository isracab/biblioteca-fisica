(() => {
  const dialog = document.getElementById('tools-access-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const title = document.getElementById('tools-access-title');
  const next = document.getElementById('tools-access-continue');
  let previous;
  document.addEventListener('click', event => {
    const link = event.target.closest('[data-private-tool]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    previous = link;
    title.textContent = link.querySelector('strong').textContent;
    next.href = link.href;
    dialog.showModal();
  });
  next.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => previous?.focus());
  document.addEventListener('click', event => {
    const link = event.target.closest('.spotify-soon');
    if (!link) return;
    const parent = link.closest('dialog[open]');
    if (parent) parent.close();
  });
})();
