let myLibrary = [];

function Book(Titulo, Autor, Paginas, lido) {
  this.titulo = Titulo;
  this.autor = Autor;
  this.paginas = Paginas;
  this.lido = lido;
}

// Para criar um objeto usando o molde:
const novoLivro = new Book(
  "Pequeno Príncipe",
  "Antoine de Saint-Exupéry",
  95,
  "sim",
);

// console.log(novoLivro.autor);

function addBook(Titulo, Autor, Paginas, lido) {
  let livro = novoLivro;

  myLibrary.push(livro);
}
