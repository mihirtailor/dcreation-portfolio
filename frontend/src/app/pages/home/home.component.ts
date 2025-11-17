import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ApiService, GalleryItem } from '../../services/api.service';
import { ImageService } from '../../services/image.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  featuredItems: GalleryItem[] = [];
  heroImage: string;

  constructor(
    private apiService: ApiService,
    private imageService: ImageService
  ) {
    // Get hero image from service
    this.heroImage = this.imageService.getHeroImages().mainBanner;
  }

  ngOnInit() {
    this.loadFeaturedItems();
  }

  private loadFeaturedItems() {
    this.apiService.getGalleryItems().subscribe({
      next: (items) => {
        // Get first 3 items as featured
        this.featuredItems = items.slice(0, 3);
      },
      error: (error) => {
        console.error('Error loading featured items:', error);
      }
    });
  }

  viewGalleryItem(item: GalleryItem) {
    // For now, navigate to gallery page
    // In the future, this could open a modal or navigate to a detail page
    window.location.href = '/gallery';
  }
}