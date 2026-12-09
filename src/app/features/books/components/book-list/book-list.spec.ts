import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookList } from './book-list';

describe('BookList', () => {
  let fixture: ComponentFixture<BookList>;
  let page: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookList],
    }).compileComponents();

    fixture = TestBed.createComponent(BookList);
    fixture.componentRef.setInput('books', ['Gora', 'Debdas']);
    await fixture.whenStable();
    page = fixture.nativeElement as HTMLElement;
  });

  it('should show every book', () => {
    const items = page.querySelectorAll('li');

    expect(items.length).toBe(2);
    expect(items[0].textContent).toContain('Gora');
    expect(items[1].textContent).toContain('Debdas');
  });

  it('should send the index when Delete is clicked', () => {
    const indexes: number[] = [];
    fixture.componentInstance.bookRemoved.subscribe((index) => indexes.push(index));

    (page.querySelectorAll('li button')[1] as HTMLButtonElement).click();

    expect(indexes).toEqual([1]);
  });
});
