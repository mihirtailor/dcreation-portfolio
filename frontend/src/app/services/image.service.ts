import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

export interface ImageConfig {
  path: string;
  alt: string;
  width?: number;
  height?: number;
}

@Injectable({
  providedIn: 'root'
})
export class ImageService {
  private readonly baseImagePath = 'assets/images';
  
  // In production, you might use a CDN
  private readonly imageBaseUrl = environment.production 
    ? 'assets/images'  // Could be 'https://cdn.yourdomain.com/images' in production
    : 'assets/images';

  /**
   * Get hero section images
   */
  getHeroImages() {
    return {
      mainBanner: this.getImagePath('hero/main-banner.jpg')
    };
  }

  /**
   * Get team member images
   */
  getTeamImages() {
    return {
      parixitTopiwala: this.getImagePath('team/parixit-topiwala.jpg'),
      mihirTailor: this.getImagePath('team/mihir-tailor.jpg')
    };
  }

  /**
   * Get about page images
   */
  getAboutImages() {
    return {
      designProcess: this.getImagePath('about/design-process.jpg')
    };
  }

  /**
   * Get service category images
   */
  getServiceImages() {
    return {
      businessCards: this.getImagePath('services/business-cards.jpg'),
      brochures: this.getImagePath('services/brochures.jpg'),
      menus: this.getImagePath('services/menus.jpg'),
      customDesign: this.getImagePath('services/custom-design.jpg'),
      largeFormat: this.getImagePath('services/large-format.jpg')
    };
  }

  /**
   * Get gallery/portfolio images
   */
  getGalleryImages() {
    return {
      businessCard1: {
        full: this.getImagePath('gallery/business-card-1.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/business-card-1-thumb.jpg')
      },
      menu1: {
        full: this.getImagePath('gallery/menu-1.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/menu-1-thumb.jpg')
      },
      brochure1: {
        full: this.getImagePath('gallery/brochure-1.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/brochure-1-thumb.jpg')
      },
      flyer1: {
        full: this.getImagePath('gallery/flyer-1.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/flyer-1-thumb.jpg')
      },
      weddingInvitation: {
        full: this.getImagePath('gallery/wedding-invitation.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/wedding-invitation-thumb.jpg')
      },
      realEstateBrochure: {
        full: this.getImagePath('gallery/real-estate-brochure.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/real-estate-brochure-thumb.jpg')
      },
      techBusinessCard: {
        full: this.getImagePath('gallery/tech-business-card.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/tech-business-card-thumb.jpg')
      },
      coffeeMenu: {
        full: this.getImagePath('gallery/coffee-menu.jpg'),
        thumbnail: this.getImagePath('gallery/thumbs/coffee-menu-thumb.jpg')
      }
    };
  }

  /**
   * Get fallback/placeholder images for missing assets
   */
  getPlaceholderImages() {
    return {
      portfolio: this.getImagePath('placeholders/portfolio-placeholder.jpg'),
      service: this.getImagePath('placeholders/service-placeholder.jpg'),
      team: this.getImagePath('placeholders/team-placeholder.jpg'),
      hero: this.getImagePath('placeholders/hero-placeholder.jpg')
    };
  }

  /**
   * Build complete image path
   */
  private getImagePath(imagePath: string): string {
    return `${this.imageBaseUrl}/${imagePath}`;
  }

  /**
   * Get optimized image URL with parameters (for future CDN integration)
   */
  getOptimizedImage(imagePath: string, width?: number, height?: number, quality: number = 80): string {
    const basePath = this.getImagePath(imagePath);
    
    // For future CDN integration, you can add query parameters
    if (environment.production && (width || height)) {
      const params = new URLSearchParams();
      if (width) params.set('w', width.toString());
      if (height) params.set('h', height.toString());
      params.set('q', quality.toString());
      
      return `${basePath}?${params.toString()}`;
    }
    
    return basePath;
  }

  /**
   * Preload critical images for better performance
   */
  preloadCriticalImages(): void {
    const criticalImages = [
      this.getHeroImages().mainBanner,
      // Add other critical images that should load immediately
    ];

    criticalImages.forEach(imagePath => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = imagePath;
      document.head.appendChild(link);
    });
  }

  /**
   * Check if image exists (for fallback handling)
   */
  imageExists(imagePath: string): Promise<boolean> {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = imagePath;
    });
  }

  /**
   * Get responsive image srcset for different screen sizes
   */
  getResponsiveImageSet(basePath: string): string {
    const path = basePath.replace(/\.[^/.]+$/, ''); // Remove extension
    const extension = basePath.match(/\.[^/.]+$/)?.[0] || '.jpg';
    
    return [
      `${path}-400w${extension} 400w`,
      `${path}-800w${extension} 800w`,
      `${path}-1200w${extension} 1200w`
    ].join(', ');
  }
}





