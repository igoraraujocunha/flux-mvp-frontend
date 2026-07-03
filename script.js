const API_URL = 'http://127.0.0.1:5000/projetos';

async function carregarProjetos() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('Falha ao buscar projetos');
        
        const projetos = await response.json();
        const container = document.getElementById('container-projetos');
        container.innerHTML = ''; 

        projetos.forEach(projeto => {
            const card = document.createElement('div');
            card.className = 'card';
            card.innerHTML = `
                <h3>${projeto.titulo}</h3>
                <p><strong>Stack:</strong> ${projeto.stack}</p>
                <a href="${projeto.repo_url}" target="_blank">Ver Repositório</a>
                <button class="btn-detalhes" onclick="buscarProjeto(${projeto.id})">Ver Detalhes (API)</button>
                <button class="btn-deletar" onclick="deletarProjeto(${projeto.id})">Deletar</button>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
    }
}

document.getElementById('form-projeto').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const payload = {
        titulo: document.getElementById('titulo').value,
        stack: document.getElementById('stack').value,
        repo_url: document.getElementById('repo_url').value
    };

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error('Falha ao cadastrar projeto');

        e.target.reset();
        carregarProjetos();
    } catch (error) {
        console.error(error);
        alert("Erro ao cadastrar projeto.");
    }
});

async function deletarProjeto(id) {
    if (!confirm("Tem certeza que deseja deletar este projeto?")) return;

    try {
        const response = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Falha ao deletar projeto');
        
        carregarProjetos();
    } catch (error) {
        console.error(error);
        alert("Erro ao deletar projeto.");
    }
}

async function buscarProjeto(id) {
    try {
        const response = await fetch(`${API_URL}/${id}`);
        if (!response.ok) throw new Error('Projeto não encontrado');
        
        const projeto = await response.json();
        alert(`Detalhes da API:\nTítulo: ${projeto.titulo}\nStack: ${projeto.stack}\nURL: ${projeto.repo_url}`);
    } catch (error) {
        console.error(error);
        alert("Erro ao buscar detalhes do projeto.");
    }
}

carregarProjetos();