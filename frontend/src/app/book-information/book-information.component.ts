import { Component } from '@angular/core';
import { BookService } from '../book.service';


@Component({
  selector: 'app-book-information',
  templateUrl: './book-information.component.html',
  styleUrls: ['./book-information.component.css']
})
export class BookInformationComponent {
  authorName: string = '';
  bookName: string = '';
  publisherName: string = '';
  publishDate: string = '';
  subjectCategory: string = '';
  subjectSubCategory: string = '';
  bindingType: string = '';

  message = '';
  saving = false;
  constructor(private service: BookService) {}
clearFields(): void {
  this.authorName = '';
  this.bookName = '';
  this.publisherName = '';
  this.publishDate = '';
  this.subjectCategory = '';
  this.subjectSubCategory = '';
  this.bindingType = '';
}

  saveBook() {
    if (this.saving) return;
    this.saving = true;
    const bookData = {
      "author_name": this.authorName,
      "book_name": this.bookName,
      "publisher_name": this.publisherName,
      "publish_date": this.publishDate,
      "subject_category": this.subjectCategory,
      "subject_subcategory": this.subjectSubCategory,
      "binding_type": this.bindingType
    };
    this.service.saveBookInformation(bookData).subscribe({
      next: () => {
        this.clearFields();
        this.message = 'Book saved.';
        this.saving = false;
      },
      error: () => {
        this.message = 'Could not save. Check the fields and API connection.';
        this.saving = false;
      }
    });
  }
}
