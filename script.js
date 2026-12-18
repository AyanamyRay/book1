// Задание 1. Класс Book
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }

    // Возвращает информацию о книге
    getInfo() {
        return `${this.title}, автор: ${this.author}`;
    }

    // Изменяет название книги
    changeTitle(newTitle) {
        this.title = newTitle;
    }
}

// Задание 2. Класс EBook наследуется от Book
class EBook extends Book {
    constructor(title, author, format) {
        super(title, author);
        this.format = format;
    }

    // Возвращает название книги с форматом файла
    getFileName() {
        return `${this.title}.${this.format}`;
    }
}

module.exports = { Book, EBook };
