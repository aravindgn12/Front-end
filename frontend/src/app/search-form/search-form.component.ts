import { Component } from '@angular/core';
import { BookService, Book } from '../book.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-search-form',
  templateUrl: './search-form.component.html',
  styleUrls: ['./search-form.component.css']
})
export class SearchFormComponent {
  searchKeyword = '';
  message = '';
  searchResults: Book[] = [];
  searchSubscription: Subscription | undefined;

  constructor(private bookService: BookService) { }

  searchBooks(): void {
    this.searchSubscription?.unsubscribe();
    this.searchResults = [];
    this.message = 'Enter a keyword.';
    if (this.searchKeyword.trim() !== '') {
      this.message = 'Searching…';
      this.searchSubscription = this.bookService.searchBooks(this.searchKeyword.trim()).subscribe({
        next: (data) => {
          this.searchResults = data.books;
          this.message = data.books.length ? '' : 'No matching books.';
        },
        error: (error) => {
          this.message = 'Search unavailable. Check the API connection.';
        }
      });
    }
  }

  ngOnDestroy(): void {
    if (this.searchSubscription) {
      this.searchSubscription.unsubscribe();
    }
  }
}
