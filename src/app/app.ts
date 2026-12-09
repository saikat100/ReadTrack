import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BookForm } from './book-form/book-form';
import { BookList } from './book-list/book-list';

@Component({
  imports: [RouterOutlet, BookForm, BookList],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly books = signal<string[]>(this.loadBooks());

  protected addBook(name: string) {
    this.books.update((list) => [...list, name]);
    this.saveBooks();
  }

  protected removeBook(index: number) {
    this.books.update((list) => list.filter((_, i) => i !== index));
    this.saveBooks();
  }

  private saveBooks() {
    localStorage.setItem('books', JSON.stringify(this.books()));
  }

  private loadBooks(): string[] {
    const saved = localStorage.getItem('books');
    return saved ? JSON.parse(saved) : [];
  }
}
