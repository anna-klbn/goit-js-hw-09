const startBtn = document.querySelector('[data-start]');
const stopBtn = document.querySelector('[data-stop]');
const bodyEl = document.querySelector('body');
let interval = null;


function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, 0)}`;
}

startBtn.addEventListener('click', element => {

    element.target.setAttribute('disabled', true);
    stopBtn.removeAttribute('disabled');

    interval = setInterval(() => {
        bodyEl.style.backgroundColor = getRandomHexColor()
    }, 1000)

});

stopBtn.addEventListener('click', element => {
    element.target.setAttribute('disabled', true);
    startBtn.removeAttribute('disabled');

    clearInterval(interval);
});