import { Injectable, signal } from '@angular/core';

export type AvailableLocals = 'es' | 'fr' | 'en';

@Injectable({
  providedIn: 'root'
})
export class LocalService {

  private currentLocal = signal<AvailableLocals>('fr');

  constructor() {
    this.currentLocal.set(
      localStorage.getItem('locale') as AvailableLocals || 'es'
    )
  }

  get getLocale() {
    return this.currentLocal();
  }

  changeLocal(local: AvailableLocals) {
    localStorage.setItem('locale', local);
    this.currentLocal.set(local);
    window.location.reload();
  }

}
