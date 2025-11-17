import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ApiService, GalleryItem } from '../../services/api.service';
import { GalleryModalComponent } from '../../components/gallery-modal/gallery-modal.component';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [
    CommonModule, 
    MatButtonModule, 
    MatIconModule, 
    MatCardModule, 
    MatProgressSpinnerModule,
    MatChipsModule,
    MatDialogModule
  ],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.scss'
})
export class GalleryComponent implements OnInit {
  items: GalleryItem[] = [];
  filteredItems: GalleryItem[] = [];
  categories: string[] = [];
  selectedCategory = 'all';
  loading = true;

  constructor(
    private apiService: ApiService,
    private dialog: MatDialog
  ) {}

  ngOnInit() {
    this.loadGalleryData();
  }

  private loadGalleryData() {
    this.loading = true;
    
    // Load categories and gallery items
    this.apiService.getGalleryCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
      },
      error: (error) => {
        console.error('Error loading categories:', error);
      }
    });

    this.apiService.getGalleryItems().subscribe({
      next: (items) => {
        this.items = items;
        this.filteredItems = items;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading gallery items:', error);
        this.loading = false;
      }
    });
  }

  onCategoryChange(event?: any) {
    if (event && event.value) {
      this.selectedCategory = event.value;
    }
    this.filterItems();
  }

  private filterItems() {
    if (this.selectedCategory === 'all') {
      this.filteredItems = [...this.items];
    } else {
      this.filteredItems = this.items.filter(item => 
        item.category.toLowerCase() === this.selectedCategory
      );
    }
  }

  resetFilter() {
    this.selectedCategory = 'all';
    this.filteredItems = [...this.items];
  }

  openModal(item: GalleryItem) {
    this.dialog.open(GalleryModalComponent, {
      data: item,
      maxWidth: '90vw',
      maxHeight: '90vh',
      panelClass: 'gallery-modal-panel'
    });
  }

  trackByFn(index: number, item: GalleryItem): number {
    return item.id;
  }
}
