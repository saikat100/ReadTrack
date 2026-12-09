import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BookForm } from './book-form';

describe('BookForm', () => {
  let fixture: ComponentFixture<BookForm>;
  let page: HTMLElement;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BookForm],
    }).compileComponents();

    fixture = TestBed.createComponent(BookForm);
    await fixture.whenStable();
    page = fixture.nativeElement as HTMLElement;
    input = page.querySelector('input') as HTMLInputElement;
  });

  it('should send the book name when Add is clicked', () => {
    const names: string[] = [];
    fixture.componentInstance.bookAdded.subscribe((name) => names.push(name));

    input.value = '  Gora  ';
    page.querySelector('button')?.click();

    expect(names).toEqual(['Gora']);
  });

  it('should clear the input after adding', () => {
    input.value = 'Debdas';
    page.querySelector('button')?.click();

    expect(input.value).toBe('');
  });

  it('should not send an empty name', () => {
    const names: string[] = [];
    fixture.componentInstance.bookAdded.subscribe((name) => names.push(name));

    input.value = '   ';
    page.querySelector('button')?.click();

    expect(names.length).toBe(0);
  });
});
