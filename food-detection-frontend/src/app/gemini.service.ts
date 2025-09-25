import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeminiService {
  private apiUrl = 'http://localhost:8000/api/v1/ai'; // Ajusta la URL base de tu API

  constructor(private http: HttpClient) { }

  testDetection(imageFile: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', imageFile);
    return this.http.post(`${this.apiUrl}/test-detection`, formData);
  }

  getBodyAnalysis(imageFile: File, age?: number, height?: number, weight?: number, gender?: string, activity_level?: string, dietary_restrictions?: string): Observable<any> {
    const formData = new FormData();
    formData.append('file', imageFile);
    if (age) formData.append('age', age.toString());
    if (height) formData.append('height', height.toString());
    if (weight) formData.append('weight', weight.toString());
    if (gender) formData.append('gender', gender);
    if (activity_level) formData.append('activity_level', activity_level);
    if (dietary_restrictions) formData.append('dietary_restrictions', dietary_restrictions);

    return this.http.post(`${this.apiUrl}/body-analysis`, formData);
  }

  getModelInfo(): Observable<any> {
    return this.http.get(`${this.apiUrl}/model-info`);
  }

  getSupportedFoods(): Observable<any> {
    return this.http.get(`${this.apiUrl}/supported-foods`);
  }

  getNutritionDatabase(): Observable<any> {
    return this.http.get(`${this.apiUrl}/nutrition-database`);
  }

  getGeminiStatus(): Observable<any> {
    return this.http.get(`${this.apiUrl}/gemini-status`);
  }

  getOptimizationInfo(): Observable<any> {
    return this.http.get(`${this.apiUrl}/optimization-info`);
  }

  getSystemHealth(): Observable<any> {
    return this.http.get(`${this.apiUrl}/system-health`);
  }

  scanBarcode(imageFile: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', imageFile);
    return this.http.post(`${this.apiUrl}/barcode-scan`, formData);
  }

  analyzeBarcodeManual(barcode: string): Observable<any> {
    const formData = new FormData();
    formData.append('barcode', barcode);
    return this.http.post(`${this.apiUrl}/barcode-manual`, formData);
  }

  getBarcodeInfo(): Observable<any> {
    return this.http.get(`${this.apiUrl}/barcode-info`);
  }

  getBodyAnalysisInfo(): Observable<any> {
    return this.http.get(`${this.apiUrl}/body-analysis-info`);
  }

  getBodyMetricsInfo(): Observable<any> {
    return this.http.get(`${this.apiUrl}/body-metrics-info`);
  }
}
