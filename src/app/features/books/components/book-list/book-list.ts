import { Component, input, output } from '@angular/core';
import { LucideTrash2 } from '@lucide/angular';
import { Book } from '../../models/book';

@Component({
  imports: [LucideTrash2],
  selector: 'app-book-list',
  styleUrl: './book-list.scss',
  templateUrl: './book-list.html',
})
export class BookList {
  readonly books = input.required<Book[]>();
  readonly bookRemoved = output<number>();
  readonly bookToggled = output<number>();
}
