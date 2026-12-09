import { Component, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-book-form',
  styleUrl: './book-form.scss',
  templateUrl: './book-form.html',
})
export class BookForm {
  readonly bookAdded = output<string>();

  protected add(input: HTMLInputElement) {
    const name = input.value.trim();
    if (name === '') {
      return;
    }
    this.bookAdded.emit(name);
    input.value = '';
  }
}
