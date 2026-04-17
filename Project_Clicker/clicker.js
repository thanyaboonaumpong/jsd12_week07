//กดได้แต้ม
const bikerBtn = document.getElementById('biker-btn');
const scoredisplay = document.getElementById('score-display');
const revSound = new Audio('sound-click.mp3');

let torque = 1;
let score = 0;

bikerBtn.addEventListener('click', () => {
    revSound.currentTime = 0;
    revSound.play().catch(e => console.log("Sound Not Available"));
    score = score + torque; //เพิ่มกดแล้วอัปเกรด
    scoredisplay.innerText = `${score} KM`;

});
//เกี่ยวกับ Effect รูป
bikerBtn.addEventListener('mousedown', () => {
    bikerBtn.style.transform = 'scale(0.95)';
    bikerBtn.style.transition = '0.05s';
});
bikerBtn,addEventListener('mouseup', () => {
    bikerBtn.style.transform = 'scale(1.0)';
});
bikerBtn.addEventListener('mouseleave', () => {
    bikerBtn.style.transform = 'scale(1.0)';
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
//อ้างอิงความเร็ว 120-150km/h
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
        alert("โห่ พี่ได้ระยะทางแค่นี้จะจ้างผมแว้นเหรอ?");
    }
});

setInterval(() => {
    if (motopunks > 0) {
        score += motopunks; //เพิ่มระยะทางตามเด็กแว้นที่เราจ้าง (1แต้มต่อ1วิ)
        scoredisplay.innerText = `${score} KM`;
    }
}, 1000); //1000 มิลลิวินาที= 1วินาที

//จ้างคนขับช็อปเปอร์ให้ซิ่งเอาระยะทางแทนเรา แต้มจะขึ้นไวมาก แต่จำนวนแต้มต่อวิจะได้ไม่เยอะ เพราะเครื่องยนต์กลุ่มนี้เน้นรอบต้นจัดๆ
//อ้างอิงความเร็ว 170-200km/h
//แม้ค่าบำรุงรักษาอะไหล่ช็อปเปอร์จะแพง แต่ที่ราคาจ้างถูก เพราะUserเคยไปเลี้ยงเบียร์ในงานของกลุ่มช็อปเปอร์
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
}, 100);

//จ้างคนขับทัวริ่ง เครื่องยนต์ต้นไม่เท่าขับช็อปเปอร์ แต่ขับความเร็วสูงเดินทางไกลสบายๆได้มากกว่า
//อ้างอิงความเร็ว 200-250km/h
const buyTouringBikerBtn = document.getElementById('buy-touringbiker');
const touringbikerDisplay = document.getElementById('touringbiker-count');
const touringbikerCostDisplay = document.getElementById('touringbiker-cost-display');

let touringbikers = 0;
let touringbikerCost = 10000;

buyTouringBikerBtn.addEventListener('click', () => {
    if (score >= touringbikerCost) {
        score -= touringbikerCost;
        touringbikers += 1;
        touringbikerCost = Math.floor(touringbikerCost * 2);

        scoredisplay.innerText = `${score} KM`;
        touringbikerDisplay.innerText = touringbikers;
        touringbikerCostDisplay.innerText = touringbikerCost;
    } else {
        alert("อะไหล่พี่ไม่แพงเท่าพวกช็อปเปอร์ แต่พี่มีทักษะการขับขี่สูงนะ ขอค่าระยะทางเยอะๆหน่อยนะน้อง")
    }
});

setInterval(() => {
    if (touringbikers > 0) {
        score += (touringbikers * 50);//เพิ่มระยะทางตามคนขับทัวร์ริ่งที่เราจ้าง (10แต้มต่อ1วิ เร็วกลางๆเดินทางความเร็วสูง200สบายๆ)
        scoredisplay.innerText = `${score} KM`;
    }
}, 500);

//จ้างนักแข่งจากMotoGP_Rider รอบต้นอาจจะช้า แต่ความเร็วสูงมากๆ
//อ้างอิงความเร็ว 300+km/h
const buyMotoGP_RiderBtn = document.getElementById('buy-motogp_rider');
const motogp_riderDisplay = document.getElementById('motogp_rider-count');
const motogp_riderCostDisplay = document.getElementById('motogp_rider-cost-display');

let motogp_riders = 0;
let motogp_riderCost = 100000;

buyMotoGP_RiderBtn.addEventListener('click', () => {
    if (score >= motogp_riderCost) {
        score -= motogp_riderCost;
        motogp_riders += 1;
        motogp_riderCost = Math.floor(motogp_riderCost * 2);

        scoredisplay.innerText = `${score} KM`;
        motogp_riderDisplay.innerText = motogp_riders;
        motogp_riderCostDisplay.innerText = motogp_riderCost;
    } else {
        alert("ช่วงนี้ไม่มีรายการแข่งซะด้วย แต่ค่าตัวพี่แพงนะ ไปหามากกว่านี้หน่อย")
    }
});

setInterval(() => {
    if (motogp_riders > 0) {
        score += (motogp_riders * 100);//เพิ่มระยะทางตามนักแข่งMotoGPที่เราจ้าง โดยรอบเครื่องมาช้าเพราะ4สูบ แต่ความเร็วปลายเยอะมากๆ
        scoredisplay.innerText = `${score} KM`;
    }
}, 500);