const btn_create = document.getElementById('btn_create');
const btn_execute = document.getElementById('btn_execute');
const container = document.getElementById("container");
const input_control = document.getElementById('input_control');
const select_algorithm = document.getElementById('select_algorithm');


const arrayGlobal = [];

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function render_container() {
    btn_create.disabled = true;
    container.innerHTML = ""
    arrayGlobal.length = 0

    for (let i = 0; i < 50; i++) {
        const tempo = document.getElementById("input_control").value;
        const height = Math.floor(Math.random() * 400) + 1
        const divBarra = document.createElement('div');
        divBarra.style.height = `${height}px`;
        divBarra.className = 'bar';
        container.appendChild(divBarra);

        arrayGlobal.push(height);
        await sleep(tempo);
    }
    btn_create.disabled = false;
}

btn_create.addEventListener('click', render_container);


