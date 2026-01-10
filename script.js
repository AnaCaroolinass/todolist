let incluido = [];
let concluido = [];
let inputPesq = document.getElementById("inputPesq");
let inputTarefa = document.getElementById("inputTarefa");

const listaIncluido = document.getElementById("listaIncluido");
const listaConcluido = document.getElementById("listaConcluido");
const mensagem = document.getElementById("mensagem");

//Salvar no LocalStorage
function salvarNoLocalStorage() {
  localStorage.setItem("incluido", JSON.stringify(incluido));
  localStorage.setItem("concluido", JSON.stringify(concluido));
}

//Carregar do LocalStorage
function carregarDoLocalStorage() {
  const dadosIncluido = localStorage.getItem("incluido");
  const dadosConcluido = localStorage.getItem("concluido");

  if (dadosIncluido) {
    incluido = JSON.parse(dadosIncluido);
  }
  if (dadosConcluido) {
    concluido = JSON.parse(dadosConcluido);
  }

  renderizarTarefa();
}

//Pesquisar
function pesquisarTarefa() {
  const termo = inputPesq.value.trim().toLowerCase();
  listaIncluido.innerHTML = "";
  listaConcluido.innerHTML = "";

  let filtradosIncluidos = incluido.filter((incl) =>
    incl.toLowerCase().includes(termo)
  );
  for (let i = 0; i < filtradosIncluidos.length; i++) {
    let novaTarefa = document.createElement("li");
    novaTarefa.textContent = filtradosIncluidos[i];
    let botaoConcluir = document.createElement("button");
    botaoConcluir.className = "bttConcluir";
    let iconeConcluir = document.createElement("i");
    iconeConcluir.className = "fa-solid fa-check";

    botaoConcluir.appendChild(iconeConcluir);

    let indexReal = incluido.indexOf(filtradosIncluidos[i]);
    botaoConcluir.onclick = () => concluirTarefa(indexReal);

    let botaoRemover = document.createElement("button");
    botaoRemover.className = "bttRemover";
    let iconeRemover = document.createElement("i");
    iconeRemover.className = "fa-solid fa-trash";
    botaoRemover.appendChild(iconeRemover);
    botaoRemover.onclick = () => removerTarefa(indexReal);

    let botaoEditar = document.createElement("button");
    botaoEditar.className = "bttEditar";
    let iconeEditar = document.createElement("i");
    iconeEditar.className = "fa-solid fa-pen";
    botaoEditar.appendChild(iconeEditar);
    botaoEditar.onclick = () => editarTarefa(indexReal);

    novaTarefa.appendChild(botaoConcluir);
    novaTarefa.appendChild(botaoRemover);
    novaTarefa.appendChild(botaoEditar);
    listaIncluido.appendChild(novaTarefa);
  }

  // Filtra os concluídos
  let filtradosConcluidos = concluido.filter((t) =>
    t.toLowerCase().includes(termo)
  );
  for (let c = 0; c < filtradosConcluidos.length; c++) {
    let novoConcluido = document.createElement("li");
    novoConcluido.textContent = filtradosConcluidos[c];
    novoConcluido.style.textDecoration = "line-through";
    listaConcluido.appendChild(novoConcluido);
  }
}

//Adicionar
function adicionarTarefa() {
  let tarefa = inputTarefa.value.trim();

  if (tarefa == "") {
    mensagem.textContent = `Digite uma Tarefa`;
  } else {
    incluido.push(tarefa);
    salvarNoLocalStorage();
    renderizarTarefa();
    mensagem.textContent = ``;
  }

  inputTarefa.value = "";
  inputTarefa.focus();
}

function renderizarTarefa() {
  listaIncluido.innerHTML = "";
  listaConcluido.innerHTML = "";

  for (let i = 0; i < incluido.length; i++) {
    let novaTarefa = document.createElement("li");
    novaTarefa.textContent = incluido[i];

    let botaoConcluir = document.createElement("button");
    botaoConcluir.className = "bttConcluir";
    let iconeConcluir = document.createElement("i");
    iconeConcluir.className = "fa-solid fa-check";

    botaoConcluir.appendChild(iconeConcluir);
    botaoConcluir.onclick = () => concluirTarefa(i);

    let botaoRemover = document.createElement("button");
    botaoRemover.className = "bttRemover";
    let iconeRemover = document.createElement("i");
    iconeRemover.className = "fa-solid fa-trash";

    botaoRemover.appendChild(iconeRemover);
    botaoRemover.onclick = () => removerTarefa(i);

    let botaoEditar = document.createElement("button");
    botaoEditar.className = "bttEditar";
    let iconeEditar = document.createElement("i");
    iconeEditar.className = "fa-solid fa-pen";

    botaoEditar.appendChild(iconeEditar);
    botaoEditar.onclick = () => editarTarefa(i);

    novaTarefa.appendChild(botaoConcluir);
    novaTarefa.appendChild(botaoRemover);
    novaTarefa.appendChild(botaoEditar);
    listaIncluido.appendChild(novaTarefa);
  }

  //Renderiza Concluídos
  for (let c = 0; c < concluido.length; c++) {
    let novoConcluido = document.createElement("li");
    novoConcluido.textContent = concluido[c];
    novoConcluido.style.textDecoration = "line-through";

    let botaoDesmarcar = document.createElement("button");
    botaoDesmarcar.className = "bttDesmarcar";
    let iconeDesmarcar = document.createElement("i");
    iconeDesmarcar.className = "fa-solid fa-rotate-left";

    botaoDesmarcar.appendChild(iconeDesmarcar);
    botaoDesmarcar.onclick = () => desmarcarTarefa(c);

    novoConcluido.appendChild(botaoDesmarcar);
    listaConcluido.appendChild(novoConcluido);
  }
}

function concluirTarefa(i) {
  let item = incluido[i];
  incluido.splice(i, 1);
  concluido.push(item);
  salvarNoLocalStorage();
  renderizarTarefa();
}

function removerTarefa(i) {
  incluido.splice(i, 1);
  salvarNoLocalStorage();
  renderizarTarefa();
}

function editarTarefa(i) {
  let tarefaEditada = prompt("Edite a Tarefa:");
  if (tarefaEditada !== null && tarefaEditada.trim() !== "") {
    incluido[i] = tarefaEditada;
    salvarNoLocalStorage();
    renderizarTarefa();
  }
}

function desmarcarTarefa(c) {
  let item = concluido[c];
  concluido.splice(c, 1);
  incluido.push(item);
  salvarNoLocalStorage();
  renderizarTarefa();
}

function limparTarefas() {
  incluido.length = 0;
  concluido.length = 0;
  salvarNoLocalStorage();
  renderizarTarefa();
  mensagem.textContent = ``;
  inputTarefa.focus();
}

//Buscar dados salvs no LocalStorage
carregarDoLocalStorage();
