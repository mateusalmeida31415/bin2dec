import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-length-counter',
  imports: [],
  templateUrl: './length-counter.html',
  styleUrl: './length-counter.css',
  host: {
    'id': 'binary-count',
    'class': 'font-mono text-sm font-medium',
    'aria-hidden': 'true',
    '[class.text-ok]': 'isOk()',
    '[class.text-danger]': 'isDanger()',
    '[class.text-muted]': 'isMuted()'
  }
})
export class LengthCounter {
  textLength = input.required<number>();
  isOk = computed(() => this.textLength() > 0 && this.textLength() <= 8);
  isDanger = computed(() => this.textLength() > 8);
  isMuted = computed(() => this.textLength() === 0);
}
