import { Component, signal } from '@angular/core';
import { ConverterPage } from './bin2dec/converter-page';

@Component({
  selector: 'app-root',
  imports: [ConverterPage],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bin2dec-v2');
}
