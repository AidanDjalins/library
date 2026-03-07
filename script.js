const addBtn = document.querySelector("#addBtn");
addBtn.addEventListener('click', addBookToLibrary);

const newBtn = document.querySelector('#newBtn');
newBtn.addEventListener('click', () => formModal.style.display = 'block');

const formModal = document.getElementById('form-modal');
const closeForm = document.getElementsByTagName('span')[0];
closeForm.addEventListener('click', () => formModal.style.display = 'none');

const myLibrary = [];

class Book {
  constructor(title, author, pages, hasRead) {
    if (!new.target) {
      throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
  }
}

function addBookToLibrary(e) {
  e.preventDefault()

  const title = form.title.value;
  const author = form.author.value;
  const pages = form.pages.value + ' pages';
  const hasRead = form.hasRead.checked;

  myLibrary.push(new Book(title, author, pages, hasRead));

  form.reset();
  formModal.style.display = 'none';

  renderBooks();
}

function renderBooks() {
  const bookshelf = document.getElementById('books-container');
  bookshelf.innerHTML = '';

  myLibrary.forEach((book) => {
    createBook(book);
  });
}

function createBook(item) {
  const library = document.querySelector('#books-container');
  const bookDiv = document.createElement('div');
  const titleDiv = document.createElement('div');
  const authDiv = document.createElement('div');
  const pageDiv = document.createElement('div');
  const removeBtn = document.createElement('button');
  const hasReadBtn = document.createElement('button');
    
  bookDiv.classList.add('book');
  bookDiv.setAttribute('id', myLibrary.indexOf(item));

  titleDiv.textContent = item.title;
  titleDiv.classList.add('title');
  bookDiv.appendChild(titleDiv);

  authDiv.textContent = item.author;
  authDiv.classList.add('author');
  bookDiv.appendChild(authDiv);

  pageDiv.textContent = item.pages;
  pageDiv.classList.add('pages');
  bookDiv.appendChild(pageDiv);

  hasReadBtn.classList.add('hasReadBtn')    
  bookDiv.appendChild(hasReadBtn);
  if (item.read === false) {
    hasReadBtn.textContent = 'Not Read';
    hasReadBtn.style.backgroundColor = '#e04f63';
  } else {
    hasReadBtn.textContent = 'Read';
    hasReadBtn.style.backgroundColor = '#63da63'
  }

  removeBtn.textContent = 'Remove'; 
  removeBtn.setAttribute('id', 'removeBtn');
  bookDiv.appendChild(removeBtn);
    
  library.appendChild(bookDiv);

  removeBtn.addEventListener('click', () => {
    myLibrary.splice(myLibrary.indexOf(item), 1);
    renderBooks();
  });

  hasReadBtn.addEventListener('click', () => { 
    item.read = !item.read; 
    renderBooks();
  }); 
};
