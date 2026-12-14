import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Book {
  BookName: string;
  AuthorName: string;
  PublisherName: string;
  PublishDate: string;
  SubjectCategory: string;
  SubjectSubCategory: string;
  Binding: string;
}

@Injectable({ providedIn: 'root' })
export class BookService {
  private readonly apiUrl = '/api/bookmaster';

  constructor(private http: HttpClient) {}

  saveBookInformation(book: Record<string, string>) {
    return this.http.post<{ message: string }>(`${this.apiUrl}/save`, book);
  }

  searchBooks(keyword: string) {
    return this.http.get<{ books: Book[] }>(`${this.apiUrl}/search`, {
      params: { search_keyword: keyword }
    });
  }
}
