import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ScrollService } from '../../services/scroll.service';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './scroll-to-top.component.html',
  styleUrl: './scroll-to-top.component.scss'
})
export class ScrollToTopComponent implements OnInit, OnDestroy {
  isVisible = false;
  private scrollListener?: () => void;

  constructor(private scrollService: ScrollService) {}

  ngOnInit() {
    // Create scroll listener with proper cleanup
    this.scrollListener = () => {
      this.isVisible = this.scrollService.hasScrolledPast(300); // Show after scrolling 300px
    };
    
    // Add event listener with passive flag for better performance
    window.addEventListener('scroll', this.scrollListener, { passive: true });
  }

  ngOnDestroy() {
    // Clean up event listener to prevent memory leaks
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }

  scrollToTop() {
    // Use the scroll service for consistent smooth scrolling
    this.scrollService.scrollToTop();
  }
}
