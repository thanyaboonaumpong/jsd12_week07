const pokeContainer = document.getElementById('pokemon-container');
const pokeInput = document.getElementById('pokemon-input');
const findBtn = document.getElementById('find-btn');
const randomBtn = document.getElementById('random-btn');
const removeBtn = document.getElementById('remove-btn');

// 1. ฟังก์ชันดึงข้อมูลจาก API
const fetchPokemon = (idOrName) => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${String(idOrName).toLowerCase()}`)
        .then(response => {
            if (!response.ok) throw new Error("No information");
            return response.json();
        })
        .then(data => renderPokemon(data))
        .catch(err => alert(err.message));
};

// 2. ฟังก์ชันสร้างการ์ดด้วย DOM
const renderPokemon = (data) => {
    const card = document.createElement("div");
    card.className = "pokemon-card";
    
    const img = document.createElement('img');
    img.src = data.sprites.front_default;
    
    const name = document.createElement('h3');
    name.textContent = data.name;

    card.appendChild(img);
    card.appendChild(name);
    pokeContainer.appendChild(card);
};

// 3. ปุ่ม Find
findBtn.addEventListener('click', () => {
    const value = pokeInput.value;
    if (value) fetchPokemon(value);
});

// 4. ปุ่ม Random
randomBtn.addEventListener('click', () => {
    const randomId = Math.floor(Math.random() * 1025) + 1;
    fetchPokemon(randomId);
});

// 5. ปุ่ม Remove
removeBtn.addEventListener('click', () => {
    pokeContainer.innerHTML = "";
});