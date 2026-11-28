import { Component, input, output } from '@angular/core';

interface Conversion{
  binary: string;
  dec: number;
}

@Component({
  selector: 'section[app-converter-history]',
  imports: [],
  templateUrl: './converter-history.html',
  styleUrl: './converter-history.css',
  host: {
    'class': 'flex flex-col gap-3 border-t border-line pt-6 sm:pt-8',
    'aria-labelledby': 'history-title'
  }
})
export class ConverterHistory {
  // Histórico de todas as conversões 
  conversionHistory = input.required<Conversion[]>();
  // Evento para limpar o histório de conversões em converter-page.ts
  cleanHistory = output<void>();

  // Emit o evento de evento de limpeza de histórico para o converter-page.ts
  onClean(){
    this.cleanHistory.emit();
  }
}
