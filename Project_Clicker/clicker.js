//กดได้แต้ม
const bikerBtn = document.getElementById('biker-btn');
const scoredisplay = document.getElementById('score-display');

let score = 0;

bikerBtn.addEventListener('click', () => {
    score = score + 1;
    scoredisplay.innerText = `${score} KM`;
});

//จ้างเด็กแว้นให้ซิ่งเอาระยะทางแทนเรา
const buyMotopunkBtn = document.getElementById('buy-motopunk');
const motopunkDisplay = document.getElementById('motopunk-count');

let motopunks = 0;
let motopunkCost = 10;

buyMotopunkBtn.addEventListener('click', () => {
    if (score >= motopunkCost) { //ถ้าระยะทาง KM ของUserพอ
        score -= motopunkCost;   //หักระยะทาง KM ของUserออก
        motopunks += 1;         //เพิ่มจำนวนเด็กแว้น

        scoredisplay.innerText = `${score} KM`;
        motopunkDisplay.innerText = motopunks;
    } else {
        alert("ระยะทางไม่พอ! ไปซิ่งมาอีก!");
    }
});

setInterval(() => {
    if (motopunks > 0) {
        score += motopunks; //เพิ่มระยะทางตามเด็กแว้นที่เราจ้าง
        scoredisplay.innerText = `${score} KM`;
    }
}, 1000); //1000 มิลลิวินาที= 1วินาที