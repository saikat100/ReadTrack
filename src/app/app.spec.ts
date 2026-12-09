import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  async function addBookByClick(name: string) {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    const input = page.querySelector('input') as HTMLInputElement;

    input.value = name;
    page.querySelector('button')?.click();
    await fixture.whenStable();

    return { fixture, page };
  }

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should add a book to the list when Add is clicked', async () => {
    const { page } = await addBookByClick('Pother Panchali');

    const items = page.querySelectorAll('li');
    expect(items.length).toBe(1);
    expect(items[0].textContent).toContain('Pother Panchali');
  });

  it('should clear the input after adding', async () => {
    const { page } = await addBookByClick('Debdas');

    expect((page.querySelector('input') as HTMLInputElement).value).toBe('');
  });

  it('should not add an empty book', async () => {
    const { page } = await addBookByClick('   ');

    expect(page.querySelectorAll('li').length).toBe(0);
  });

  it('should keep the book after a refresh', async () => {
    await addBookByClick('Gora');

    const newFixture = TestBed.createComponent(App);
    await newFixture.whenStable();
    const page = newFixture.nativeElement as HTMLElement;

    expect(page.querySelector('li')?.textContent).toContain('Gora');
  });

  it('should delete a book when Delete is clicked', async () => {
    const { fixture, page } = await addBookByClick('Gora');

    (page.querySelector('li button') as HTMLButtonElement).click();
    await fixture.whenStable();

    expect(page.querySelectorAll('li').length).toBe(0);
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

  it('should keep the deletion after a refresh', async () => {
    const { fixture, page } = await addBookByClick('Gora');
    (page.querySelector('li button') as HTMLButtonElement).click();
    await fixture.whenStable();

    const newFixture = TestBed.createComponent(App);
    await newFixture.whenStable();
    const newPage = newFixture.nativeElement as HTMLElement;

    expect(newPage.querySelectorAll('li').length).toBe(0);
  });
});
