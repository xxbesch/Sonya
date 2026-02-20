const counter = document.querySelector('.otchet');
const sonya = document.querySelector('.sonya');

let time = 3;
let timer = null;

sonya.addEventListener('click', () => {
  if (timer !== null) return;

  time = 3;
  counter.textContent = time;

  timer = setInterval(() => {
    time--;

    if (time > 0) {
      counter.textContent = time;
    } else {
      counter.textContent = 'забыла';

      setTimeout(() => {
        document.body.style.display = 'none';
      }, 500);

      clearInterval(timer);
      timer = null;
    }
  }, 1000);
});
const plate = document.querySelector('.plate');
const music = document.querySelector('#music');

plate.addEventListener('click', () => {
  plate.classList.add('onplayer');
  plate.classList.add('spin');
  music.currentTime = 0;
  music.play();
});
