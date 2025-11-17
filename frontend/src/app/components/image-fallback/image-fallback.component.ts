import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-image-fallback',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './image-fallback.component.html',
  styleUrl: './image-fallback.component.scss'
})
export class ImageFallbackComponent implements OnInit {
  @Input() src: string = '';
  @Input() fallbackSrc: string = '';
  @Input() alt: string = '';
  @Input() class: string = '';
  @Input() lazy: boolean = true;
  @Input() width?: number;
  @Input() height?: number;
  @Input() placeholderColor: string = '#f0f0f0';

  currentSrc: string = '';
  isLoading: boolean = true;
  hasError: boolean = false;
  isVisible: boolean = false;

  private observer?: IntersectionObserver;

  ngOnInit() {
    if (this.lazy) {
      this.setupLazyLoading();
    } else {
      this.loadImage();
    }
  }

  ngOnDestroy() {
    if (this.observer) {
      this.observer.disconnect();
    }
  }

  private setupLazyLoading() {
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.isVisible = true;
          this.loadImage();
          this.observer?.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '50px' // Load images 50px before they come into view
    });
  }

  onImageElementLoad(element: HTMLElement) {
    if (this.lazy && this.observer) {
      this.observer.observe(element);
    }
  }

  private loadImage() {
    this.currentSrc = this.src;
  }

  onImageLoad() {
    this.isLoading = false;
    this.hasError = false;
  }

  onImageError() {
    this.hasError = true;
    this.isLoading = false;
    
    // Try fallback image if available
    if (this.fallbackSrc && this.currentSrc !== this.fallbackSrc) {
      this.currentSrc = this.fallbackSrc;
      this.hasError = false;
      this.isLoading = true;
    }
  }

  get containerStyles() {
    const styles: any = {};
    if (this.width) styles.width = `${this.width}px`;
    if (this.height) styles.height = `${this.height}px`;
    return styles;
  }

  get placeholderStyles() {
    return {
      backgroundColor: this.placeholderColor,
      ...this.containerStyles
    };
  }
}





