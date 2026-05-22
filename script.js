// Global Variables
let myLibrary = [];

// DOM Selections 
const libraryContainer = document.querySelector(".library-container");
const mainForm = document.querySelector(".form");
const formModal = document.getElementById("form-modal")
const newBook = document.getElementById("new-book-btn")
const closeBtn = document.getElementById("close-button")

// FUNCTIONS
function Book(title, author, pages, isRead) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();
    this.isRead = isRead;
}

function addBookToLibrary (title, author, pages, isRead) {
    let tempBook = new Book(title, author, pages, isRead);
    myLibrary.push(tempBook); 
}

Book.prototype.toggleRead = function () {
    this.isRead = !this.isRead;
}

function displayBooks () {
    libraryContainer.innerHTML = "";
    myLibrary.forEach(book => {
        let bookCard = document.createElement('div');
        bookCard.classList.add('book-card');
        bookCard.dataset.id = book.id;  // act as a digital stamp

        let titleHeading = document.createElement('h3');
        titleHeading.textContent = book.title;

        let authorPara = document.createElement('p');
        authorPara.textContent = `By: ${book.author}`;

        let pageNum = document.createElement('p');
        pageNum.textContent = `Total Pages ${book.pages}`;

        let readStatus = document.createElement('p');
        readStatus.textContent = book.isRead ? "Read" : "Not Read";

        let readToggle = document.createElement('button')
        readToggle.textContent = "Toggle Read";

        readToggle.addEventListener('click', (e) => {
            book.toggleRead();
            displayBooks();
        })
        

        let btnDelete = document.createElement('button');
        btnDelete.textContent = "Delete";
        btnDelete.addEventListener('click', (e) => {
            myLibrary = myLibrary.filter(item => item.id !==book.id)
            displayBooks();
        })

        bookCard.appendChild(titleHeading);
        bookCard.appendChild(authorPara);
        bookCard.appendChild(pageNum);
        bookCard.appendChild(btnDelete);
        bookCard.appendChild(readStatus);
        bookCard.appendChild(readToggle);
        
        libraryContainer.appendChild(bookCard);
    });
}


// Event Listeners

newBook.addEventListener("click", (e)=> {
    formModal.showModal();
});
closeBtn.addEventListener("click", (e)=> {
    formModal.close();
})


mainForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const data = new FormData(mainForm);

    const title = data.get("title");
    const author = data.get("author");
    const pages = data.get("pages");
    const isRead = data.get("read") === "on";

    addBookToLibrary(title, author, pages, isRead);
    displayBooks();

    mainForm.reset();
    formModal.close();
})




