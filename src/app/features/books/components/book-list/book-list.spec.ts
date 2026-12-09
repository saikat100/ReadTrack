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
    fixture.componentRef.setInput('books', [
      { title: 'Gora', isRead: true },
      { title: 'Debdas', isRead: false },
    ]);
    await fixture.whenStable();
    page = fixture.nativeElement as HTMLElement;
  });

  it('should show every book', () => {
    const items = page.querySelectorAll('li');

    expect(items.length).toBe(2);
    expect(items[0].textContent).toContain('Gora');
    expect(items[1].textContent).toContain('Debdas');
  });

  it('should tick the checkbox only for read books', () => {
    const boxes = page.querySelectorAll<HTMLInputElement>('li input[type="checkbox"]');

    expect(boxes[0].checked).toBe(true);
    expect(boxes[1].checked).toBe(false);
  });

  it('should send the index when a checkbox is clicked', () => {
    const indexes: number[] = [];
    fixture.componentInstance.bookToggled.subscribe((index) => indexes.push(index));

    page.querySelectorAll<HTMLInputElement>('li input[type="checkbox"]')[1].click();

    expect(indexes).toEqual([1]);
  });

  it('should send the index when Delete is clicked', () => {
    const indexes: number[] = [];
    fixture.componentInstance.bookRemoved.subscribe((index) => indexes.push(index));

    (page.querySelector('li button') as HTMLButtonElement).click();

    expect(indexes).toEqual([0]);
  });

  it('should show a trash icon on the Delete button of a read book', () => {
    const icons = page.querySelectorAll('li button svg');

    expect(icons.length).toBe(1);
    expect(page.querySelector('li button')?.getAttribute('aria-label')).toBe('Delete book');
  });

  it('should show the Delete button only for read books', () => {
    const items = page.querySelectorAll('li');

    expect(items[0].querySelector('button')).toBeTruthy();
    expect(items[1].querySelector('button')).toBeNull();
  });

  it('should mark only read books with the read style', () => {
    const titles = page.querySelectorAll('li .title');

    expect(titles[0].classList.contains('read')).toBe(true);
    expect(titles[1].classList.contains('read')).toBe(false);
  });

  it('should not show the empty message when there are books', () => {
    expect(page.querySelector('.empty')).toBeNull();
  });

  it('should show the empty message when there are no books', async () => {
    fixture.componentRef.setInput('books', []);
    await fixture.whenStable();

    const items = page.querySelectorAll('li');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain('No Books Added');
  });
});
