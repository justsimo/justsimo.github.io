// Chiude il menu a comparsa (popover) quando si sceglie una sezione.
const menu = document.getElementById('menu');
menu?.addEventListener('click', (e) => {
  if (e.target.closest('a') && menu.matches(':popover-open')) menu.hidePopover();
});
