import { Component } from '@angular/core';
import { PricingService} from '../services/pricing.service';

@Component({
  selector: 'app-upload',
  templateUrl: './upload.component.html'
})
export class UploadComponent {

  selectedFile!: File;
  message = '';

  constructor(private pricingService: PricingService) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  upload() {

    if (!this.selectedFile) {
      alert("Select file first");
      return;
    }

    this.pricingService.uploadFile(this.selectedFile)
      .subscribe({
        next: (res:any) => {
          this.message = res.message;
        },
        error: err => {
          console.log(err);
        }
      });

  }

}