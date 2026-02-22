import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private isDark = new BehaviorSubject<boolean>(true);
  isDark$ = this.isDark.asObservable();

  toggle() {
    this.isDark.next(!this.isDark.value);
    document.body.classList.toggle('light-mode', !this.isDark.value);
  }

  get current() {
    return this.isDark.value;
  }
}