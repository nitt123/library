const myLibrary = [];

function Book(title, author, pages, read) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
} 
Book.prototype.toggleRead = function() {
    this.read = !this.read;
};

function addBookToLibrary(title, author, pages, read) {
    // Змінюємо ім'я змінної тут:
    const newBook = new Book(title, author, pages, read);
    myLibrary.push(newBook);
    return newBook;
}
function removeBook(id) {
    const index = myLibrary.findIndex(book => book.id === id);
    
    // Якщо знайшли — видаляємо
    if (index !== -1) {
        myLibrary.splice(index, 1);
    }
    
    displayBooks();
}

addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 180, true);
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, false);

function displayBooks() {
    const container = document.querySelector('#library-container');
    
    // Очищуємо контейнер перед рендерингом, щоб книги не дублювалися
    container.innerHTML = '';

    myLibrary.forEach((book) => {
        // Створюємо елемент картки
        const bookCard = document.createElement('div');
        bookCard.classList.add('book-card');

        // Наповнюємо її текстом
        bookCard.innerHTML = `
            <h3>${book.title}</h3>
            <p>Автор: ${book.author}</p>
            <p>Сторінок: ${book.pages}</p>
            <input type="checkbox" class="read-checkbox" id="read-${book.id}" ${book.read ? 'checked' : ''}>
            <label for="read-${book.id}">Прочитано</label>
            <button class="remove-btn" data-id="${book.id}">Видалити</button>
        `;

        // Додаємо картку в контейнер
        container.appendChild(bookCard);
    });
}
displayBooks();
const dialog = document.querySelector('#book-dialog');
const showButton = document.querySelector('#new-book-btn');
const closeButton = document.querySelector('#close-btn');
const bookForm = document.querySelector('#book-form');

// Відкрити модалку
showButton.addEventListener('click', () => {
    dialog.showModal(); // Це спеціальний метод для <dialog>
});

// Закрити модалку
closeButton.addEventListener('click', () => {
    dialog.close();
});

// ОБРОБКА ФОРМИ
bookForm.addEventListener('submit', (event) => {
    // Зупиняємо перезавантаження сторінки!
    event.preventDefault();

    // 1. Беремо дані з полів форми
    const title = document.querySelector('#title').value;
    const author = document.querySelector('#author').value;
    const pages = document.querySelector('#pages').value;
    const read = document.querySelector('#read').checked;

    // 2. Викликаємо твою функцію створення книги
    addBookToLibrary(title, author, pages, read);

    // 3. Оновлюємо відображення на екрані
    displayBooks();

    // 4. Очищуємо форму та закриваємо вікно
    bookForm.reset();
    dialog.close();
});
const container = document.querySelector('#library-container');

// ... (решта твого коду з функціями) ...

// ОБРОБНИК ПОДІЙ ДЛЯ ВИДАЛЕННЯ
// Тепер container визначений, і ми можемо "слухати" кліки на ньому
container.addEventListener('click', (e) => {
    if (e.target.classList.contains('remove-btn')) {
        const id = e.target.dataset.id; // dataset.id зчитує data-id
        removeBook(id);
    }
    if (e.target.classList.contains('remove-btn')) {
        const id = e.target.dataset.id; // dataset.id зчитує data-id
        removeBook(id);
    }
    if (e.target.classList.contains('read-checkbox')) {
        const id = e.target.dataset.id; // dataset.id зчитує data-id
        const book = myLibrary.find(book => book.id === id);
        if (book) {
            book.toggleRead();
        }
    }
});