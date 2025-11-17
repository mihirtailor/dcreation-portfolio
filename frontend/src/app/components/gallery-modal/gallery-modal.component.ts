import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GalleryItem } from '../../services/api.service';

@Component({
  selector: 'app-gallery-modal',
  standalone: true,
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './gallery-modal.component.html',
  styleUrl: './gallery-modal.component.scss'
})
export class GalleryModalComponent {
  imageLoading = true;
  imageError = false;

  constructor(
    public dialogRef: MatDialogRef<GalleryModalComponent>,
    @Inject(MAT_DIALOG_DATA) public data: GalleryItem
  ) {}

  close() {
    this.dialogRef.close();
  }

  contactUs() {
    // Close modal and navigate to contact page
    this.dialogRef.close();
    window.location.href = '/contact';
  }

  onImageLoad() {
    this.imageLoading = false;
    this.imageError = false;
  }

  onImageError() {
    this.imageLoading = false;
    this.imageError = true;
  }
}
