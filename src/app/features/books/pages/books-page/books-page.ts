import { Component, inject } from '@angular/core';
import { BookForm } from '../../components/book-form/book-form';
import { BookList } from '../../components/book-list/book-list';
import { BookStore } from '../../services/book-store';

@Component({
  imports: [BookForm, BookList],
  selector: 'app-books-page',
  styleUrl: './books-page.scss',
  templateUrl: './books-page.html',
})
export class BooksPage {
  protected readonly store = inject(BookStore);
}
