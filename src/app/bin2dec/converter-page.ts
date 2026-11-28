import { Component, effect, signal } from '@angular/core';
import { ConverterHeader } from './converter-header/converter-header';
import { ButtonTheme } from '../components/button-theme/button-theme';
import { ConverterForm } from './converter-form/converter-form';
import { ConverterHistory } from './converter-history/converter-history';

interface Conversion{
  binary: string;
  dec: number;
}

type Theme = 'light' | 'dark';


@Component({
  selector: 'app-converter-page',
  imports: [ConverterHeader, ButtonTheme, ConverterForm, ConverterHistory],
  templateUrl: './converter-page.html',
  styleUrl: './converter-page.css',
  host: {
    'class': 'flex min-h-dvh items-start justify-center px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(1.5rem,env(safe-area-inset-top))] sm:items-center sm:px-8 sm:py-12'
  }
})
export class ConverterPage {
  // Historico de todas as conversões feitas
  conversionHistory = signal<Conversion[]>([]);
  // Tema da página
  theme = signal<Theme>("light");

  // Aplica o tema ao carregar a página
  constructor() {
    effect(() => {
      const currentTheme = this.theme();
      document.documentElement.setAttribute('data-theme', currentTheme);
    });
  }
  // Muda o thema da página
  onToggleTheme(){
    this.theme.update((current) => current === "light" ? "dark" : "light");
  }

  // Quando uma conversão nova é feita o valor será salvo em conversion history 
  onNewConversionHistory(conversion: Conversion){
    this.conversionHistory.update(current => [...current, conversion]);
  }

  // Quando o botão de limpar o historico de conversões é clicado
  onClearHistory(){
    this.conversionHistory.set([]);
  }
}
