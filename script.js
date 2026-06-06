const inputTarefa = document.getElementById("novaTarefa");
const btnAdicionar = document.getElementById("adicionarBtn");
const listaTarefas = document.getElementById("listaTarefas");

btnAdicionar.addEventListener("click", adicionarTarefa);

function adicionarTarefa() {
    const textoTarefa = inputTarefa.value.trim();

    if (textoTarefa === "") {
        alert("Digite uma tarefa!");
        return;
    }

    const itemLista = document.createElement("li");

    const texto = document.createElement("span");
    texto.textContent = textoTarefa;

    texto.addEventListener("click", function () {
        texto.classList.toggle("concluida");
    });

    const btnRemover = document.createElement("button");
    btnRemover.textContent = "Remover";
    btnRemover.classList.add("remover");

    btnRemover.addEventListener("click", function () {
        listaTarefas.removeChild(itemLista);
    });

    itemLista.appendChild(texto);
    itemLista.appendChild(btnRemover);

    listaTarefas.appendChild(itemLista);

    inputTarefa.value = "";
}