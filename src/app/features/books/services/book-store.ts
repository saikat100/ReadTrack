import { Service, signal } from '@angular/core';
import { Book } from '../models/book';

@Service()
export class BookStore {
  private readonly list = signal<Book[]>(this.load());

  readonly books = this.list.asReadonly();

  add(title: string) {
    this.list.update((books) => [...books, { title, isRead: false }]);
    this.save();
  }

  remove(index: number) {
    this.list.update((books) => books.filter((_, i) => i !== index));
    this.save();
  }

  toggleRead(index: number) {
    this.list.update((books) =>
      books.map((book, i) => (i === index ? { ...book, isRead: !book.isRead } : book)),
    );
    this.save();
  }

  private save() {
    localStorage.setItem('books', JSON.stringify(this.list()));
  }

  private load(): Book[] {
    const saved = localStorage.getItem('books');
    return saved ? JSON.parse(saved) : [];
  }
}
