let participantes = [];
function adicionarAmigo() {
    const input = document.getElementById('amigo');
    const nome = input.value.trim();
    if (nome) {
        participantes.push(nome);
        atualizarLista();
        input.value = '';
    }
}

function atualizarLista() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    participantes.forEach((nome) => {
        const item = document.createElement('li');
        item.textContent = nome;
        lista.appendChild(item);
    });
}

function sortearAmigo() {
    if (participantes.length === 0) {
        alert('Adicione pelo menos um nome!');
        return;
    }
    const sorteado = participantes[Math.floor(Math.random() * participantes.length)];
    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>Sorteado: ${sorteado}</li>`;
}