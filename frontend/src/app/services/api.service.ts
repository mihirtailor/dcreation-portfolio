import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  thumbnail: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  count?: number;
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = '/api';

  constructor(private http: HttpClient) {}

  /**
   * Get all gallery items or filter by category
   */
  getGalleryItems(category?: string): Observable<GalleryItem[]> {
    let url = `${this.baseUrl}/gallery`;
    if (category && category !== 'all') {
      url += `?category=${encodeURIComponent(category)}`;
    }

    return this.http.get<ApiResponse<GalleryItem[]>>(url).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data;
        }
        throw new Error(response.message || 'Failed to fetch gallery items');
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get a single gallery item by ID
   */
  getGalleryItem(id: number): Observable<GalleryItem> {
    return this.http.get<ApiResponse<GalleryItem>>(`${this.baseUrl}/gallery/${id}`).pipe(
      map(response => {
        if (response.success && response.data) {
          return response.data;
        }
        throw new Error(response.message || 'Failed to fetch gallery item');
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Submit contact form
   */
  submitContactForm(formData: ContactFormData): Observable<string> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}/contact`, formData).pipe(
      map(response => {
        if (response.success) {
          return response.message || 'Message sent successfully!';
        }
        throw new Error(response.message || 'Failed to send message');
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Get unique categories from gallery items
   */
  getGalleryCategories(): Observable<string[]> {
    return this.getGalleryItems().pipe(
      map(items => {
        const categories = items.map(item => item.category);
        return ['All', ...Array.from(new Set(categories))];
      }),
      catchError(this.handleError)
    );
  }

  /**
   * Handle HTTP errors
   */
  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An unexpected error occurred';

    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.error && error.error.message) {
        errorMessage = error.error.message;
      } else if (error.status === 0) {
        errorMessage = 'Unable to connect to server';
      } else if (error.status >= 500) {
        errorMessage = 'Server error occurred';
      } else if (error.status >= 400) {
        errorMessage = 'Bad request';
      }
    }

    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}
