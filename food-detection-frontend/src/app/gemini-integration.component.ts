import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Importa CommonModule
import { FormsModule } from '@angular/forms';   // Importa FormsModule
import { GeminiService } from './gemini.service';

@Component({
  selector: 'app-gemini-integration',
  templateUrl: './gemini-integration.component.html',
  styleUrls: ['./gemini-integration.component.css'],
  standalone: true, // Asegúrate de que esto esté configurado como standalone
  imports: [CommonModule, FormsModule] // Añade CommonModule y FormsModule aquí
})
export class GeminiIntegrationComponent {
  selectedFile: File | null = null;
  detectionResult: any = null;
  loading: boolean = false;
  errorMessage: string | null = null;

  constructor(private geminiService: GeminiService) { }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0];
    this.detectionResult = null; // Clear previous results
    this.errorMessage = null;
  }

  async onSubmitDetection(): Promise<void> {
    if (!this.selectedFile) {
      this.errorMessage = 'Por favor, selecciona una imagen para la detección.';
      return;
    }

    this.loading = true;
    this.errorMessage = null;
    this.detectionResult = null;

    try {
      const result = await this.geminiService.testDetection(this.selectedFile).toPromise();
      this.detectionResult = result;
    } catch (error: any) {
      this.errorMessage = error.message || 'Error al realizar la detección de alimentos.';
      console.error('Error en la detección:', error);
    } finally {
      this.loading = false;
    }
  }
}
