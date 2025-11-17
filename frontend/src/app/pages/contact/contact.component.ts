import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent implements OnInit {
  contactForm: FormGroup;
  submitting = false;

  faqs = [
    {
      question: 'What is your typical turnaround time?',
      answer: 'Turnaround times vary by project type. Business cards typically take 3-5 days, brochures 5-7 days, and custom projects 1-3 weeks. Rush orders are available for urgent deadlines.'
    },
    {
      question: 'Do you provide design services or just printing?',
      answer: 'We offer both! Our team includes experienced designers who can create everything from business cards to complete brand identity packages. We also print existing designs.'
    },
    {
      question: 'What file formats do you accept?',
      answer: 'We accept most common formats including PDF, AI, EPS, PSD, and high-resolution JPG/PNG files. For best results, we recommend vector formats (AI, EPS) or high-resolution PDFs.'
    },
    {
      question: 'Do you offer bulk discounts?',
      answer: 'Yes! We offer competitive pricing for bulk orders. The more you order, the better the price per unit. Contact us for a custom quote on large quantity orders.'
    },
    {
      question: 'Can I see a proof before printing?',
      answer: 'Absolutely! We provide digital proofs for all projects before going to print. We want to ensure you\'re completely satisfied with the design before production begins.'
    },
    {
      question: 'Do you ship across Canada?',
      answer: 'Yes, we ship nationwide across Canada. Shipping costs and delivery times vary by location. Local pickup is also available for Toronto-area customers.'
    }
  ];

  constructor(
    private fb: FormBuilder,
    private apiService: ApiService,
    private snackBar: MatSnackBar
  ) {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: [''],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {}

  onSubmit() {
    if (this.contactForm.valid && !this.submitting) {
      this.submitting = true;
      
      const formData = {
        name: this.contactForm.value.name,
        email: this.contactForm.value.email,
        phone: this.contactForm.value.phone || '',
        message: this.contactForm.value.message
      };

      this.apiService.submitContactForm(formData).subscribe({
        next: (response) => {
          this.submitting = false;
          this.snackBar.open(response || 'Message sent successfully!', 'Close', {
            duration: 5000,
            panelClass: ['success-snackbar']
          });
          this.contactForm.reset();
        },
        error: (error) => {
          this.submitting = false;
          this.snackBar.open(
            error.message || 'Failed to send message. Please try again.', 
            'Close', 
            {
              duration: 5000,
              panelClass: ['error-snackbar']
            }
          );
        }
      });
    }
  }
}