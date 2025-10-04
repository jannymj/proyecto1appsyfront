import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Dog } from '../../models/dog';
import { DogListComponent } from '../../components/dog-list/dog-list.component';
import { DogDetailComponent } from '../../components/dog-detail/dog-detail.component';

@Component({
  selector: 'app-main',
  standalone: true,
  imports: [CommonModule, DogListComponent, DogDetailComponent],
  styles: [`
    :root { --pink:#ff1493; }

   .topbar {
  position: sticky;
  top: 0;
  z-index: 5;
  height: 60px;
  background: linear-gradient(90deg, #ff1493, #ff6fb5);
  color: black; /* letras negras */
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  letter-spacing: .3px;
  box-shadow: 0 8px 24px rgba(255, 20, 147, 0.3); /* sombra rosada */
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}

    /* glow rosita bajo la barra */
    .topbar::after {
      content:"";
      position: absolute; left: 0; right: 0; bottom: -8px; height: 16px;
      background: radial-gradient(40px 12px at 50% 0, rgba(255,20,147,.25), transparent 70%);
      filter: blur(6px);
      pointer-events: none;
    }

    .page {
      max-width: 1120px;
      margin: 0 auto;
      padding: 16px;
    }
  `],
  template: `
    <div class="topbar">Hola: {{ username || 'Usuario' }}</div>

    <div class="page">
      <div class="row g-4">
        <div class="col-12 col-lg-6">
          <app-dog-list
            [selectedId]="selectedDog?.id ?? null"
            (dogSelected)="onDogSelected($event)">
          </app-dog-list>
        </div>

        <div class="col-12 col-lg-6">
          <app-dog-detail [dog]="selectedDog"></app-dog-detail>
        </div>
      </div>
    </div>
  `
})
export class MainComponent {
  username = '';
  selectedDog: Dog | null = null;

  constructor(private router: Router) {
    this.username = history.state?.username ?? '';
  }
  onDogSelected(d: Dog) { this.selectedDog = d; }
}
