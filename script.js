const inputTitle = document.getElementById("inputTitle");
const inputAuthor = document.getElementById("inputAuthor");
const inputPages = document.getElementById("inputPages");
const inputRead = document.getElementById("inputRead");
const button = document.getElementById("addBook");
const estante = document.getElementById("estante");

let myLibrary = [];

function Book(Titulo, Autor, Paginas, lido) {
  this.id = crypto.randomUUID();
  this.titulo = Titulo;
  this.autor = Autor;
  this.paginas = Paginas;
  this.lido = lido;
}

Book.prototype.toggleRead = function () {
  this.lido = this.lido === "Sim" ? "Não" : "Sim";
};

function addBook() {
  if (!inputTitle.value.trim() || !inputAuthor.value.trim()) {
    alert("Preencha pelo menos o título e o autor!");
    return;
  }

  const novoLivro = new Book(
    inputTitle.value,
    inputAuthor.value,
    inputPages.value || 0,
    inputRead.value,
  );

  myLibrary.push(novoLivro);

  inputTitle.value = "";
  inputAuthor.value = "";
  inputPages.value = "";
  inputRead.value = "Sim";
}

function renderizarEstante() {
  estante.innerHTML = "";

  myLibrary.forEach((livro) => {
    const card = document.createElement("div");
    card.classList.add("book-card");

    const titulo = document.createElement("h3");
    titulo.textContent = livro.titulo;

    const autor = document.createElement("p");
    autor.textContent = `Autor: ${livro.autor}`;

    const paginas = document.createElement("p");
    paginas.textContent = `Páginas: ${livro.paginas}`;

    const status = document.createElement("p");
    status.textContent = `Lido: ${livro.lido}`;

    const divBotoes = document.createElement("div");
    divBotoes.classList.add("card-buttons");

    const btnRead = document.createElement("button");
    btnRead.classList.add("btn-read");
    btnRead.textContent = "Alterar Leitura";
    btnRead.addEventListener("click", () => {
      livro.toggleRead();
      renderizarEstante();
    });

    const btnRemove = document.createElement("button");
    btnRemove.classList.add("btn-remove");
    btnRemove.textContent = "Remover";
    btnRemove.addEventListener("click", () => {
      myLibrary = myLibrary.filter((item) => item.id !== livro.id);
      renderizarEstante();
    });

    divBotoes.appendChild(btnRead);
    divBotoes.appendChild(btnRemove);

    card.appendChild(titulo);
    card.appendChild(autor);
    card.appendChild(paginas);
    card.appendChild(status);
    card.appendChild(divBotoes);

    estante.appendChild(card);
  });
}

button.addEventListener("click", () => {
  addBook();
  renderizarEstante();
});
