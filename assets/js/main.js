// Theme toggle
const toggle = document.getElementById('theme-toggle');
if (toggle) {
  toggle.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem('theme', next);
  });
}

// Lightbox for publication preview
const lightbox = document.getElementById('lightbox');
const previewBtn = document.getElementById('pub-preview-btn');
if (lightbox && previewBtn) {
  const lightboxImg = lightbox.querySelector('img');
  previewBtn.addEventListener('click', () => {
    lightboxImg.src = previewBtn.querySelector('img').src;
    lightbox.hidden = false;
  });
  const close = () => { lightbox.hidden = true; lightboxImg.src = ''; };
  lightbox.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !lightbox.hidden) close();
  });
}
