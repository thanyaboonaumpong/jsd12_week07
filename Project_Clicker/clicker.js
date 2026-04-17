//กดได้แต้ม
const bikerBtn = document.getElementById('biker-btn');
const scoredisplay = document.getElementById('score-display');

let torque = 1;
let score = 0;

bikerBtn.addEventListener('click', () => { 
    score = score + torque; //เพิ่มกดแล้วอัปเกรด
    scoredisplay.innerText = `${score} KM`;
});
//อัปเกรดแรงบิด
const upgradeTorqueBtn = document.getElementById('upgrade-torque');
const torqueDisplay = document.getElementById('torque-display');
const torqueCostDisplay = document.getElementById('torque-cost');

let torqueCost = 50;

upgradeTorqueBtn.addEventListener('click', () => {
    if (score >= torqueCost) {
        score -= torqueCost;
        torque += 1;
        torqueCost =torqueCost * 2; // ยิงอัปเกรดแรงบิดยิ่งแพงขึ้น2เท่า

        //หน้าจอแสดงผล
        scoredisplay.innerText = `${score} KM`;
        torqueDisplay.innerText = torque;
        torqueCostDisplay.innerText = torqueCost;
    } else {
        alert("ระยะทางสะสมไม่พออัปเกรด ไปซิ่งเอา KM เพิ่มก่อน!");
    }
});



//จ้างเด็กแว้นให้ซิ่งเอาระยะทางแทนเรา
const buyMotopunkBtn = document.getElementById('buy-motopunk');
const motopunkDisplay = document.getElementById('motopunk-count');
const motopunkCostDisplay = document.getElementById('motopunk-cost-display');


let motopunks = 0;
let motopunkCost = 100;

buyMotopunkBtn.addEventListener('click', () => {
    if (score >= motopunkCost) { //ถ้าระยะทาง KM ของUserพอ
        score -= motopunkCost;   //หักระยะทาง KM ของUserออก
        motopunks += 1;         //เพิ่มจำนวนเด็กแว้น
        motopunkCost = Math.floor(motopunkCost * 2);

        scoredisplay.innerText = `${score} KM`;
        motopunkDisplay.innerText = motopunks;
        motopunkCostDisplay.innerText = motopunkCost;
    } else {
        alert("ระยะทางไม่พอ! ไปซิ่งมาอีก!");
    }
});

setInterval(() => {
    if (motopunks > 0) {
        score += motopunks; //เพิ่มระยะทางตามเด็กแว้นที่เราจ้าง (1แต้มต่อ1วิ)
        scoredisplay.innerText = `${score} KM`;
    }
}, 1000); //1000 มิลลิวินาที= 1วินาที

//จ้างคนขับช็อปเปอร์ให้ซิ่งเอาระยะทางแทนเรา แต้มจะขึ้นไวมาก แต่จำนวนแต้มต่อวิจะได้ไม่เยอะ เพราะเครื่องยนต์กลุ่มนี้เน้นรอบต้นจัดๆ
const buyChopperBikerBtn = document.getElementById('buy-chopperbiker');
const chopperbikerDisplay = document.getElementById('chopperbiker-count');
const chopperbikerCostDisplay = document.getElementById('chopperbiker-cost-display');

let chopperbikers = 0;
let chopperbikerCost = 1000;

buyChopperBikerBtn.addEventListener('click', () => {
    if (score >= chopperbikerCost) {
        score -= chopperbikerCost;
        chopperbikers += 1;
        chopperbikerCost = Math.floor(chopperbikerCost * 2);

        scoredisplay.innerText = `${score} KM`;
        chopperbikerDisplay.innerText = chopperbikers;
        chopperbikerCostDisplay.innerText = chopperbikerCost;
    } else {
        alert("อะไหล่พวกข้ามันแพงนะเด็กน้อย! ไปเก็บความเร็วให้ได้เยอะๆแล้วข้าจะคิดอีกที!")
    }
});

setInterval(() => {
    if (chopperbikers > 0) {
        score += (chopperbikers * 2);//เพิ่มระยะทางตามคนขับช็อปเปอร์ที่เราจ้าง (2แต้มต่อ1วิ แต่เร็วมากๆ)
        scoredisplay.innerText = `${score} KM`;
    }
}, 300);