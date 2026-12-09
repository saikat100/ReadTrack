import { Service, signal } from '@angular/core';

@Service()
export class BookStore {
  private readonly list = signal<string[]>(this.load());

  readonly books = this.list.asReadonly();

  add(name: string) {
    this.list.update((books) => [...books, name]);
    this.save();
  }

  remove(index: number) {
    this.list.update((books) => books.filter((_, i) => i !== index));
    this.save();
  }

  private save() {
    localStorage.setItem('books', JSON.stringify(this.list()));
  }

  private load(): string[] {
    const saved = localStorage.getItem('books');
    return saved ? JSON.parse(saved) : [];
  }
}
