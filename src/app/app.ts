import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  protected readonly books = signal<string[]>(this.loadBooks());

  protected addBook(input: HTMLInputElement) {
    const name = input.value.trim();
    if (name === '') {
      return;
    }
    this.books.update((list) => [...list, name]);
    this.saveBooks();
    input.value = '';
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
