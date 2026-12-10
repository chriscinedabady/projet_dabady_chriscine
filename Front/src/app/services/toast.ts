import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ToastService {
  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  readonly message = signal<string | null>(null);

  show(text: string, durationMs = 2800): void {
    this.message.set(text);

    if (this.timeoutId) {
      clearTimeout(this.timeoutId);
    }

    this.timeoutId = setTimeout(() => {
      this.message.set(null);
      this.timeoutId = null;
    }, durationMs);
  }
}
