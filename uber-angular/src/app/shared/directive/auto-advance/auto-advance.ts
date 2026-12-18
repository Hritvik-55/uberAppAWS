import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appAutoAdvance]',
  host: {
    '(input)': 'onInput()',
    '(keydown.backspace)': 'onBackspace()'
  }
})
export class AutoAdvance {
  private readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef);

  onInput() {
    const box = this.el.nativeElement;
    if (box.value) {
      const next = box.nextElementSibling as HTMLInputElement | null;
      next?.focus();
    }

  }

  onBackspace() {
    const box = this.el.nativeElement;
    if (!box.value) {
      const prev = box.previousElementSibling as HTMLInputElement | null;
      prev?.focus();
    }

  }
}
