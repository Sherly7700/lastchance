document.getElementById('year').textContent = new Date().getFullYear();
const form = document.getElementById('uploadForm');
const bar = document.getElementById('bar');
const progressWrap = document.getElementById('progressWrap');
const progressText = document.getElementById('progressText');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const own = document.getElementById('own').checked;
  const consent = document.getElementById('consent').checked;
  const minors = document.getElementById('minors').checked;
  const tos = document.getElementById('tos').checked;
  if (!own || !consent || !minors || !tos) {
    alert('Please tick all the checkboxes to continue.');
    return;
  }
  progressWrap.classList.remove('hidden');
  progressText.classList.remove('hidden');
  progressText.textContent = 'Simulating upload… 0%';
  let pct = 0;
  const t = setInterval(()=>{
    pct += 7;
    bar.style.width = pct + '%';
    progressText.textContent = 'Simulating upload… ' + Math.min(100, pct) + '%';
    if (pct >= 100) {
      clearInterval(t);
      progressText.textContent = 'Upload complete (demo). In the full version this sends to our server.';
      alert('Submitted (demo). In the full version we store your file and details.');
    }
  }, 80);
});
