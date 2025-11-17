import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { ImageService } from '../../services/image.service';

interface Service {
  id: number;
  title: string;
  description: string;
  features: string[];
  imageUrl: string;
  startingPrice?: string;
  turnaround: string;
  icon: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule, MatIconModule, MatCardModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  private serviceImages = this.imageService.getServiceImages();
  
  constructor(private imageService: ImageService) {}

  services: Service[] = [
    {
      id: 1,
      title: 'Business Cards',
      description: 'Professional business cards that make a lasting first impression. High-quality printing on premium cardstock with various finishing options.',
      imageUrl: this.serviceImages.businessCards,
      startingPrice: '$49',
      turnaround: '3-5 days',
      icon: 'badge',
      features: [
        'Custom design consultation',
        'Premium cardstock options',
        'Matte or glossy finish',
        'Standard or rounded corners',
        'Free revisions included',
        'Bulk pricing available'
      ]
    },
    {
      id: 2,
      title: 'Brochures & Flyers',
      description: 'Eye-catching brochures and flyers that effectively communicate your message. Perfect for marketing campaigns, events, and product promotions.',
      imageUrl: this.serviceImages.brochures,
      startingPrice: '$79',
      turnaround: '5-7 days',
      icon: 'description',
      features: [
        'Bi-fold, tri-fold, or custom layouts',
        'Full-color printing',
        'Various paper weights',
        'Professional copywriting support',
        'Free design consultation',
        'Rush orders available'
      ]
    },
    {
      id: 3,
      title: 'Menu Design',
      description: 'Appetizing menu designs for restaurants, cafes, and food businesses. Clean layouts that showcase your offerings and enhance customer experience.',
      imageUrl: this.serviceImages.menus,
      startingPrice: '$99',
      turnaround: '7-10 days',
      icon: 'restaurant_menu',
      features: [
        'Custom layout design',
        'Food photography integration',
        'Laminated finish options',
        'Table tent and poster formats',
        'Easy-to-update templates',
        'Seasonal menu updates'
      ]
    },
    {
      id: 4,
      title: 'Custom Design Projects',
      description: 'Comprehensive design solutions for unique projects. From brand identity packages to specialized marketing materials.',
      imageUrl: this.serviceImages.customDesign,
      startingPrice: 'Quote',
      turnaround: '1-3 weeks',
      icon: 'palette',
      features: [
        'Logo and brand identity',
        'Marketing material suites',
        'Packaging design',
        'Signage and banners',
        'Digital design assets',
        'Brand guideline creation'
      ]
    },
    {
      id: 5,
      title: 'Large Format Printing',
      description: 'High-impact large format printing for banners, posters, and signage. Perfect for events, retail displays, and outdoor advertising.',
      imageUrl: this.serviceImages.largeFormat,
      startingPrice: '$149',
      turnaround: '3-7 days',
      icon: 'print',
      features: [
        'Banners and signs',
        'Poster printing',
        'Vehicle wraps',
        'Window graphics',
        'Trade show displays',
        'Weather-resistant materials'
      ]
    }
  ];

  processSteps = [
    {
      title: 'Consultation',
      description: 'We discuss your needs, vision, and requirements to understand your project goals.',
      icon: 'chat'
    },
    {
      title: 'Design',
      description: 'Our team creates initial designs based on your specifications and brand guidelines.',
      icon: 'design_services'
    },
    {
      title: 'Review & Revise',
      description: 'We present the designs for your feedback and make any necessary revisions.',
      icon: 'rate_review'
    },
    {
      title: 'Production',
      description: 'Once approved, we move to production using high-quality materials and printing.',
      icon: 'print'
    },
    {
      title: 'Delivery',
      description: 'Your finished project is carefully packaged and delivered on time.',
      icon: 'local_shipping'
    }
  ];

  benefits = [
    {
      title: 'Professional Quality',
      description: 'State-of-the-art equipment and premium materials ensure every project meets the highest standards.',
      icon: 'verified'
    },
    {
      title: 'Fast Turnaround',
      description: 'Efficient processes and dedicated team ensure your projects are completed on schedule.',
      icon: 'speed'
    },
    {
      title: 'Competitive Pricing',
      description: 'Fair, transparent pricing with no hidden fees. Bulk discounts available for larger orders.',
      icon: 'attach_money'
    },
    {
      title: 'Personal Service',
      description: 'Direct communication with our team throughout your project for the best possible experience.',
      icon: 'support_agent'
    },
    {
      title: 'Local Expertise',
      description: 'Based in Canada, we understand local market needs and provide personalized service.',
      icon: 'location_on'
    },
    {
      title: 'Satisfaction Guarantee',
      description: 'We stand behind our work with a satisfaction guarantee on all projects.',
      icon: 'thumb_up'
    }
  ];
}