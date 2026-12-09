import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-book-list',
  templateUrl: './book-list.html',
})
export class BookList {
  readonly books = input.required<string[]>();
  readonly bookRemoved = output<number>();
}
