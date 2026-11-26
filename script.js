const myLibrary = [];
const addBookBtn = document.querySelector("#add-book");
const form = document.querySelector("#bookForm");
const bookAddDialog = document.querySelector("dialog");

function Book(id, bookName = "unkwon", genre = "unknown", author = "unknown", read = false) {
    this.id = id;
    this.bookName = bookName;
    this.author = author;
    this.genre = genre;
    this.read = read;
};

Book.prototype.toggleRead = function() {
    this.read = !this.read;
}

function addBookToLibrary(e){
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const id = self.crypto.randomUUID();
    const checkbox = document.querySelector("#read");
    formData.set('read', checkbox.checked);
    const formValues = Array.from(formData, ([key, value]) => (value));
    formValues[3] === "true" ? formValues[3] = true : formValues[3] = false;
    const book = new Book(id, ...formValues);
    
    myLibrary.push(book);
    displayBooks(myLibrary, book);
    e.target.reset();
    bookAddDialog.close();
};

function displayBooks(myLibrary, book) {
    const parent = document.querySelector(".card-section")
    parent.innerHTML = "";
    myLibrary.forEach(element => {
        const newCard = document.createElement('div');
        newCard.classList.add('card');
        newCard.id = element.id;
        
        const titleDiv = document.createElement('div');
        titleDiv.classList.add('title');
        
        const bookTitle = document.createElement('h1');
        bookTitle.textContent = element.bookName;
        const author = document.createElement('p');
        author.textContent = `by: ${element.author}`;

        titleDiv.append(bookTitle, author);
        newCard.appendChild(titleDiv);
        
        const genreDiv = document.createElement('div');
        
        const genreLabel = document.createElement('h2');
        genreLabel.textContent = "Genre:";
        const genre = document.createElement('p')
        genre.textContent = element.genre;

        genreDiv.append(genreLabel, genre);
        newCard.appendChild(genreDiv);

        const isReadDiv = document.createElement('div');
        isReadDiv.classList.add('checkbox');
        
        const isReadLabel = document.createElement('h4');
        isReadLabel.textContent = "Book Read?";    
        
        const isRead = document.createElement('input');
        isRead.type = 'checkbox';
        isRead.checked = element.read;

        isRead.addEventListener("change", () => {
            book.toggleRead();
        });

        isReadDiv.append(isReadLabel, isRead);
        newCard.appendChild(isReadDiv);

        const removeItemDiv = document.createElement('div');
        removeItemDiv.classList.add('remove');
        
        const removeBtn = document.createElement('button');

        removeBtn.addEventListener("click", () => {
            deleteBook(newCard.id);
            parent.removeChild(document.getElementById(`${newCard.id}`));
        });
        
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
        svg.setAttribute("viewBox", "0 0 24 24");
        svg.setAttribute("fill", "currentColor");

        const path = document.createElementNS('http://www.w3.org/2000/svg', "path");
        path.setAttribute(
            "d",
            "M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z"
        );

        svg.appendChild(path);
        removeItemDiv.append(removeBtn);
        removeBtn.append(svg);
        newCard.append(removeItemDiv);

        parent.appendChild(newCard);
    });
}

addBookBtn.addEventListener("click", () => {
    bookAddDialog.showModal();
});

function deleteBook(id) {
    let index = myLibrary.findIndex(bookId => bookId.id === id);
    myLibrary.splice(index, 1);
}

form.addEventListener("submit", addBookToLibrary);
