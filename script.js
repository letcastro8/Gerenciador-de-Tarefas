let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];

function salvar() {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function adicionarTarefa() {
    let titulo = document.getElementById("titulo").value;
    let descricao = document.getElementById("descricao").value;
    let prioridade = document.getElementById("prioridade").value; /**O elemento getElementById , ele vai retorna um eleemento espeecífico  que está dentro na "variável id." */

    if (titulo === "" || descricao === "") {
        alert("Preencha todos os campos!");
        return;/**Aqui peço que o usuário preencha os  campos ,caso ele não preeencha nada.  */
    }

    let tarefa = {
        titulo,
        descricao,
        prioridade,
        status: "Pendente",
        data: new Date().toLocaleDateString()/** Aqui transformamos um objeto int em um objeto String.*/
    };

    tarefas.push(tarefa);
    salvar();
    listarTarefas();
}

function listarTarefas() {
    let lista = document.getElementById("lista");
    let pesquisa = document.getElementById("pesquisa").value.toLowerCase();

    lista.innerHTML = "";  

    let filtradas = tarefas.filter(t => t.titulo.toLowerCase().includes(pesquisa));

    if (filtradas.length === 0) {
        lista.innerHTML = "<p>Nenhuma tarefa encontrada</p>";
        return;
    }

    filtradas.forEach((tarefa, index) => {
        lista.innerHTML += `
            <li>
                <strong>${tarefa.titulo}</strong><br>
                ${tarefa.descricao}<br>
                ${tarefa.data}<br>
                Prioridade: ${tarefa.prioridade}<br>
                Status: ${tarefa.status}<br>

                <button onclick="concluir(${index})">Concluir</button>
                <button onclick="editar(${index})">Editar</button>
                <button onclick="remover(${index})">Excluir</button>
            </li>
        `;
    });
}

function concluir(index) {
    tarefas[index].status = "Concluída";
    salvar();
    listarTarefas();
}

function remover(index) {
    tarefas.splice(index, 1);
    salvar();
    listarTarefas();
}

function editar(index) {
    let novoTitulo = prompt("Novo título:");
    let novaDesc = prompt("Nova descrição:");

    if (novoTitulo && novaDesc) {
        tarefas[index].titulo = novoTitulo;
        tarefas[index].descricao = novaDesc;
        salvar();
        listarTarefas();
    }
}

listarTarefas();