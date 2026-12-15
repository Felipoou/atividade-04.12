
const form = document.querySelector("form");
const inputTarefa = document.getElementById("minha-tarefa");
const btnTodas = document.getElementById("todas");
const btnPendentes = document.getElementById("pendentes");
const btnConcluidas = document.getElementById("concluidas");
const listaTarefas = document.getElementById("task-list");
const contadorPendentes = document.getElementById("contador-pendentes");
const btnLimparConcluidas = document.getElementById("limpar-concluidas");

const task_key="meus produtos";

function salvarProdutos(){
  localStorage.setItem(task_key, JSON.stringify(tarefas));
}
function carregarProdutos(){
  const dadosSalvos= localStorage.getItem(task_key);
  if (!dadosSalvos){
    return[];
  }
  return JSON.parse(dadosSalvos);
}


let tarefas = carregarProdutos();
let filtroAtual = "todas"; 
let proximoId = 1;

for (let i = 0; i < tarefas.length; i++) {
  if (tarefas[i].id >= proximoId) {
    proximoId = tarefas[i].id + 1;
  }
}

function adicionarTarefa(textoDigitado) {
  const textoLimpo = textoDigitado.trim();

  
  if (textoLimpo === "") {
    return;
  }

  const novaTarefa = {
    id: proximoId,
    texto: textoLimpo,
    concluida: false
  };

  proximoId = proximoId + 1;
  tarefas.push(novaTarefa);

  salvarProdutos()
  renderizar();
}


function alternarConcluida(id) {
  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].id === id) {
      tarefas[i].concluida = !tarefas[i].concluida;
      break;
    }
  }
  salvarProdutos()
  renderizar();
}


function editarTarefa(id) {
  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].id === id) {
      const novoTexto = prompt("Digite o novo texto da tarefa:", tarefas[i].texto);

      
      if (novoTexto !== null && novoTexto.trim() !== "") {
        tarefas[i].texto = novoTexto.trim();
        salvarProdutos()
        renderizar();
      }
      break;
    }
  }
}


function excluirTarefa(id) {
  const novaLista = [];

  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].id !== id) {
      novaLista.push(tarefas[i]);
    }
  }

  tarefas = novaLista;
  salvarProdutos()
  renderizar();
}


function limparConcluidas() {
  const tarefasRestantes = [];

  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].concluida === false) {
      tarefasRestantes.push(tarefas[i]);
    }
  }

  tarefas = tarefasRestantes;
  salvarProdutos()
  renderizar();
}


function atualizarRodape() {
  let qtdPendentes = 0;

  for (let i = 0; i < tarefas.length; i++) {
    if (tarefas[i].concluida === false) {
      qtdPendentes++;
    }
  }

  if (contadorPendentes) {
    if (qtdPendentes === 1) {
      contadorPendentes.textContent = "1 tarefa pendente";
    } else {
      contadorPendentes.textContent = qtdPendentes + " tarefas pendentes";
    }
  }
}


function renderizar() {
 
  listaTarefas.innerHTML = "";

  for (let i = 0; i < tarefas.length; i++) {
    const tarefa = tarefas[i];

    
    if (filtroAtual === "pendentes" && tarefa.concluida === true) {
      continue;
    }
    if (filtroAtual === "concluidas" && tarefa.concluida === false) {
      continue;
    }

   
    const li = document.createElement("li");
    li.classList.add("item-tarefa");

    if (tarefa.concluida === true) {
      li.classList.add("concluida");
    }

    
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarefa.concluida;
    checkbox.addEventListener("change", function () {
      alternarConcluida(tarefa.id);
    });

    
    const spanTexto = document.createElement("span");
    spanTexto.textContent = tarefa.texto;

    
    const btnEditar = document.createElement("button");
    btnEditar.type = "button";
    btnEditar.textContent = "Editar";
    btnEditar.addEventListener("click", function () {
      editarTarefa(tarefa.id);
    });

    
    const btnExcluir = document.createElement("button");
    btnExcluir.type = "button";
    btnExcluir.textContent = "Excluir";
    btnExcluir.addEventListener("click", function () {
      excluirTarefa(tarefa.id);
    });

   
    li.appendChild(checkbox);
    li.appendChild(spanTexto);
    li.appendChild(btnEditar);
    li.appendChild(btnExcluir);

    listaTarefas.appendChild(li);
  }

  atualizarRodape();
}


form.addEventListener("submit", function (evento) {
  evento.preventDefault(); 
  adicionarTarefa(inputTarefa.value);
  inputTarefa.value = ""; 
  inputTarefa.focus(); 
});

btnTodas.addEventListener("click", function () {
  filtroAtual = "todas";
  renderizar();
});

btnPendentes.addEventListener("click", function () {
  filtroAtual = "pendentes";
  renderizar();
});

btnConcluidas.addEventListener("click", function () {
  filtroAtual = "concluidas";
  renderizar();
});

if (btnLimparConcluidas) {
  btnLimparConcluidas.addEventListener("click", limparConcluidas);
}


renderizar();