const views = document.querySelectorAll('.view');
const toast = document.getElementById('toast');

function showView(id) {
  views.forEach(v => v.hidden = v.id !== id);
  document.querySelectorAll('nav button').forEach(b => b.classList.toggle('active', b.dataset.target === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showToast(msg, time = 2500) {
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), time);
}

document.querySelectorAll('[data-target]').forEach(btn =>
  btn.addEventListener('click', e => showView(e.target.dataset.target))
);

(function init() {
  renderDestinos();
  renderOfertas();
  fillDestinoSelect();
  showView('home');
})();
