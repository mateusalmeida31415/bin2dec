import { Component } from '@angular/core';

@Component({
  selector: 'button[appTheme]',
  imports: [],
  templateUrl: './button-theme.html',
  styleUrl: './button-theme.css',
  host: {
    'id': 'theme-toggle',
    'type': 'button',
    'aria-pressed': 'false',
    'aria-label': 'Alternar tema claro/escuro',
    'class': '-mr-2 -mt-2 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-line text-ink hover:bg-well focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-accent active:bg-well motion-safe:transition-colors [touch-action:manipulation]'
  }
})
export class ButtonTheme {}