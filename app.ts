class Tarefa {
  titulo: string;
  descricao: string;
  criadaEm: Date;
  concluida: boolean;

  constructor(titulo: string, descricao: string) {
    this.titulo = titulo;
    this.descricao = descricao;
    this.criadaEm = new Date();
    this.concluida = false;
  }

  //Criação do <li> para cada tarefa
  renderizar(): HTMLLIElement {
    const li = document.createElement("li");
    li.className = "card-tarefa";

    //Cria um chackbox para cada tarefa
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    //Agrupamento de título, descrição e data
    const info = document.createElement("div");
    info.className = "info";

    const spanTitulo = document.createElement("span");
    spanTitulo.className = "titulo";
    spanTitulo.textContent = this.titulo;

    const spanDescricao = document.createElement("span");
    spanDescricao.className = "descricao";
    spanDescricao.textContent = this.descricao;

    const spanData = document.createElement("span");
    spanData.className = "data";
    //Formatação da data
    spanData.textContent = this.criadaEm.toLocaleString("pt-BR");

    //Monta o div .info
    info.appendChild(spanTitulo);
    if (this.descricao) info.appendChild(spanDescricao);
    info.appendChild(spanData);

    //Monta o <li>
    li.appendChild(checkbox);
    li.appendChild(info);

    //Adiciona ou remove a classe "concluída"
    checkbox.addEventListener("change", () => {
      if (checkbox.checked) {
        li.classList.add("concluida");
      } else {
        li.classList.remove("concluida");
      }
    });

    return li;
  }
}

class App {
  private tarefas: Tarefa[] = [];

  private inputTitulo = document.getElementById(
    "input-titulo",
  ) as HTMLInputElement;
  private inputDescricao = document.getElementById(
    "input-descricao",
  ) as HTMLTextAreaElement;
  private btnAdicionar = document.getElementById(
    "btn-adicionar",
  ) as HTMLButtonElement;
  private listaTarefas = document.getElementById(
    "lista-tarefas",
  ) as HTMLUListElement;

  //Registro inicial do cursor
  constructor() {
    this.btnAdicionar.addEventListener("click", () => this.adicionarTarefa());
  }

  private adicionarTarefa(): void {
    const titulo = this.inputTitulo.value.trim();
    const descricao = this.inputDescricao.value.trim();

    //Aviso sobre a necessidade de título
    if (!titulo) {
      alert("O título da tarefa é obrigatório.");
      return;
    }

    const tarefa = new Tarefa(titulo, descricao);
    this.tarefas.push(tarefa);

    //Renderização da lista
    const elemento = tarefa.renderizar();
    this.listaTarefas.appendChild(elemento);

    this.inputTitulo.value = "";
    this.inputDescricao.value = "";
    this.inputTitulo.focus();
  }
}

//Aguardo do carregamento do HTML
document.addEventListener("DOMContentLoaded", () => {
  new App();
});
