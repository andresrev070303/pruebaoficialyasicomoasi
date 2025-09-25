import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms'; // Importa FormsModule

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { GeminiIntegrationComponent } from './gemini-integration.component'; // Importa el nuevo componente

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    GeminiIntegrationComponent // Importa el nuevo componente standalone aquí
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
