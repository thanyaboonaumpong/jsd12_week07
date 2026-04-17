const bikerBtn = document.getElementById('biker-btn');
const scoredisplay = document.getElementById('score-display');

let score = 0;

bikerBtn.addEventListener('click', () => {
    score = score + 1;
    scoredisplay.innerText = `${score} KM`;
});