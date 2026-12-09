import { TestBed } from '@angular/core/testing';
import { BooksPage } from './books-page';

describe('BooksPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [BooksPage],
    }).compileComponents();
  });

  async function addBookByClick(name: string) {
    const fixture = TestBed.createComponent(BooksPage);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    (page.querySelector('input') as HTMLInputElement).value = name;
    page.querySelector('button')?.click();
    await fixture.whenStable();

    return { fixture, page };
  }

  it('should create the page', () => {
    const fixture = TestBed.createComponent(BooksPage);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should add a book to the list', async () => {
    const { page } = await addBookByClick('Pother Panchali');

    const items = page.querySelectorAll('li');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain('Pother Panchali');
  });

  it('should delete only the clicked book', async () => {
    const { fixture, page } = await addBookByClick('Gora');
    (page.querySelector('input') as HTMLInputElement).value = 'Debdas';
    page.querySelector('button')?.click();
    await fixture.whenStable();

    (page.querySelector('li button') as HTMLButtonElement).click();
    await fixture.whenStable();

    const items = page.querySelectorAll('li');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain('Debdas');
  });
});
