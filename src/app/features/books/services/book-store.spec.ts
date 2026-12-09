import { TestBed } from '@angular/core/testing';
import { BookStore } from './book-store';

describe('BookStore', () => {
  let store: BookStore;

  beforeEach(() => {
    localStorage.clear();
    store = TestBed.inject(BookStore);
  });

  it('should start with no books', () => {
    expect(store.books()).toEqual([]);
  });

  it('should add a book', () => {
    store.add('Gora');
    store.add('Debdas');

    expect(store.books()).toEqual(['Gora', 'Debdas']);
  });

  it('should remove only the book at the given index', () => {
    store.add('Gora');
    store.add('Debdas');

    store.remove(0);

    expect(store.books()).toEqual(['Debdas']);
  });

  it('should keep added books after a refresh', () => {
    store.add('Gora');

    TestBed.resetTestingModule();
    const newStore = TestBed.inject(BookStore);

    expect(newStore.books()).toEqual(['Gora']);
  });

  it('should keep the deletion after a refresh', () => {
    store.add('Gora');
    store.remove(0);

    TestBed.resetTestingModule();
    const newStore = TestBed.inject(BookStore);

    expect(newStore.books()).toEqual([]);
  });
});
