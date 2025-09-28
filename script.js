const yesBtn   = document.getElementById('yesBtn');
const noBtn    = document.getElementById('noBtn');
const noCell   = document.getElementById('noCell');
const btns     = document.getElementById('btns');
const intro    = document.getElementById('intro');
const question = document.getElementById('question');
const footer   = document.getElementById('footer');
const cryWrap  = document.getElementById('cryWrap');
const lovePage = document.getElementById('lovePage');

let ys = 1;
let clickedNo = false;

noBtn.addEventListener('click', () => {
  if (!clickedNo) {
    clickedNo = true;
    if (intro) intro.style.display = 'none';
    if (question) question.style.display = 'none';
    if (footer) footer.style.display = 'none';
    cryWrap.style.display = 'block';
  }
  ys *= 1.35;
  yesBtn.style.setProperty('--ys', ys);
  if (ys >= 9) {
    yesBtn.style.width = '95vw';
    yesBtn.style.height = '70vh';
    yesBtn.style.fontSize = 'clamp(32px, 9vw, 80px)';
    yesBtn.style.display = 'block';
    yesBtn.style.margin = 'auto';
    if (noCell) noCell.remove();
  }
});

yesBtn.addEventListener('click', () => {
  if (intro) intro.style.display = 'none';
  if (question) question.style.display = 'none';
  if (cryWrap) cryWrap.style.display = 'none';
  if (btns) btns.style.display = 'none';
  if (footer) footer.style.display = 'none';
  lovePage.style.display = 'flex';

  for (let i = 0; i < 40; i++) {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '💖';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '100vh';
    heart.style.fontSize = (24 + Math.random()*32) + 'px';
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(), 3000);
  }
});