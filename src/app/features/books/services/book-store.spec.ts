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

  it('should add books as not read', () => {
    store.add('Gora');
    store.add('Debdas');

    expect(store.books()).toEqual([
      { title: 'Gora', isRead: false },
      { title: 'Debdas', isRead: false },
    ]);
  });

  it('should remove only the book at the given index', () => {
    store.add('Gora');
    store.add('Debdas');

    store.remove(0);

    expect(store.books()).toEqual([{ title: 'Debdas', isRead: false }]);
  });

  it('should mark a book as read and back to unread', () => {
    store.add('Gora');
    store.add('Debdas');

    store.toggleRead(1);
    expect(store.books()[0].isRead).toBe(false);
    expect(store.books()[1].isRead).toBe(true);

    store.toggleRead(1);
    expect(store.books()[1].isRead).toBe(false);
  });

  it('should keep added books after a refresh', () => {
    store.add('Gora');

    TestBed.resetTestingModule();
    const newStore = TestBed.inject(BookStore);

    expect(newStore.books()).toEqual([{ title: 'Gora', isRead: false }]);
  });

  it('should keep the read mark after a refresh', () => {
    store.add('Gora');
    store.toggleRead(0);

    TestBed.resetTestingModule();
    const newStore = TestBed.inject(BookStore);

    expect(newStore.books()[0].isRead).toBe(true);
  });

  it('should keep the deletion after a refresh', () => {
    store.add('Gora');
    store.remove(0);

    TestBed.resetTestingModule();
    const newStore = TestBed.inject(BookStore);

    expect(newStore.books()).toEqual([]);
  });
});
