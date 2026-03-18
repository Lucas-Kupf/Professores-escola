function carregarPortal(cors) {
    const URL_API = "https://sua-api-aqui.com/dados";

    const dados = {
        alunos: [
            { nome: "Arthur Duque", info: "arthur@gmail.com" },
            { nome: "Pedro Sperati", info: "pedro@gmail.com" },
            { nome: "Julia Lopes", info: "julia@gmail.com" }
        ],
        professores: [
            { nome: "Elioenai Piovezan", info: "Língua Portuguesa" },
            { nome: "Ana Maria", info: "Inglês" }
        ]
    };

    renderizarLista(dados.alunos, 'lista-alunos');
    renderizarLista(dados.professores, 'lista-professores');
}

function renderizarLista(itens, containerId) {
    const container = document.getElementById(containerId);

    container.innerHTML = itens.map(item => `
        <div class="item">
            <strong>${item.nome}</strong>
            <span>${item.info}</span>
        </div>
    `).join('');
}

carregarPortal();