const { test, describe } = require('node:test');
const assert = require('node:assert');
const { Book, EBook } = require('./script.js');

describe('Book', () => {
    test('конструктор сохраняет название и автора', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        assert.strictEqual(book.title, '1984');
        assert.strictEqual(book.author, 'Джордж Оруэлл');
    });

    test('getInfo() возвращает название и автора', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        const info = book.getInfo();
        assert.ok(info.includes('1984'));
        assert.ok(info.includes('Джордж Оруэлл'));
    });

    test('changeTitle() изменяет название', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        book.changeTitle('Скотный двор');
        assert.strictEqual(book.title, 'Скотный двор');
    });

    test('после changeTitle() getInfo() содержит новое название', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        book.changeTitle('Скотный двор');
        assert.ok(book.getInfo().includes('Скотный двор'));
        assert.ok(!book.getInfo().includes('1984'));
    });

    test('changeTitle() не меняет автора', () => {
        const book = new Book('1984', 'Джордж Оруэлл');
        book.changeTitle('Скотный двор');
        assert.strictEqual(book.author, 'Джордж Оруэлл');
    });
});

describe('EBook', () => {
    test('является наследником Book', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'epub');
        assert.ok(ebook instanceof Book);
        assert.ok(ebook instanceof EBook);
    });

    test('конструктор сохраняет title, author и format', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'epub');
        assert.strictEqual(ebook.title, 'Дюна');
        assert.strictEqual(ebook.author, 'Фрэнк Герберт');
        assert.strictEqual(ebook.format, 'epub');
    });

    test('getFileName() возвращает название с форматом', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'epub');
        assert.strictEqual(ebook.getFileName(), 'Дюна.epub');
    });

    test('унаследованный getInfo() работает', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'epub');
        const info = ebook.getInfo();
        assert.ok(info.includes('Дюна'));
        assert.ok(info.includes('Фрэнк Герберт'));
    });

    test('унаследованный changeTitle() влияет на getFileName()', () => {
        const ebook = new EBook('Дюна', 'Фрэнк Герберт', 'pdf');
        ebook.changeTitle('Мессия Дюны');
        assert.strictEqual(ebook.getFileName(), 'Мессия Дюны.pdf');
    });
});
