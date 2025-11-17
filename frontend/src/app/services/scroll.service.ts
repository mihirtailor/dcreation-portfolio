import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class ScrollService {
  private readonly headerOffset = 80; // Height of fixed header

  constructor(private router: Router) {}

  /**
   * Smoothly scroll to the top of the page
   */
  scrollToTop(): void {
    this.scrollTo(0);
  }

  /**
   * Smoothly scroll to a specific Y position
   * @param position Y position to scroll to
   */
  scrollTo(position: number): void {
    if ('scrollBehavior' in document.documentElement.style) {
      // Modern browsers with smooth scrolling support
      window.scrollTo({
        top: position,
        left: 0,
        behavior: 'smooth'
      });
    } else {
      // Fallback for older browsers
      (window as any).scrollTo(0, position);
    }
  }

  /**
   * Smoothly scroll to an element by ID
   * @param elementId ID of the element to scroll to
   * @param offset Additional offset (default uses header offset)
   */
  scrollToElement(elementId: string, offset?: number): void {
    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - (offset ?? this.headerOffset);
      this.scrollTo(offsetPosition);
    }
  }

  /**
   * Navigate to a route and then scroll to an element
   * @param route Route to navigate to
   * @param elementId ID of the element to scroll to (optional)
   * @param delay Delay before scrolling (default 100ms)
   */
  navigateAndScroll(route: string, elementId?: string, delay: number = 100): void {
    this.router.navigate([route]).then(() => {
      if (elementId) {
        setTimeout(() => {
          this.scrollToElement(elementId);
        }, delay);
      } else {
        setTimeout(() => {
          this.scrollToTop();
        }, delay);
      }
    });
  }

  /**
   * Scroll to element with animation fallback
   * @param elementId ID of the element to scroll to
   * @param duration Animation duration in ms (for fallback)
   */
  scrollToElementAnimated(elementId: string, duration: number = 600): void {
    const element = document.getElementById(elementId);
    if (!element) return;

    const targetPosition = element.getBoundingClientRect().top + window.scrollY - this.headerOffset;

    // Check if browser supports smooth scrolling
    if ('scrollBehavior' in document.documentElement.style) {
      this.scrollTo(targetPosition);
    } else {
      // Fallback animation for older browsers
      this.animateScrollTo(targetPosition, duration);
    }
  }

  /**
   * Custom scroll animation for browsers that don't support smooth scrolling
   * @param targetPosition Target Y position
   * @param duration Animation duration in ms
   */
  private animateScrollTo(targetPosition: number, duration: number): void {
    const startPosition = window.scrollY;
    const distance = targetPosition - startPosition;
    let startTime: number;

    const easeInOutQuad = (t: number): number => {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
    };

    const animation = (currentTime: number) => {
      if (startTime === undefined) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const easing = easeInOutQuad(progress);
      
      window.scrollTo(0, startPosition + (distance * easing));

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  }

  /**
   * Get current scroll position
   */
  getCurrentScrollPosition(): number {
    return window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }

  /**
   * Check if user has scrolled past a certain threshold
   * @param threshold Scroll threshold in pixels
   */
  hasScrolledPast(threshold: number): boolean {
    return this.getCurrentScrollPosition() > threshold;
  }
}
