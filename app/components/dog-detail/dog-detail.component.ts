import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Dog } from '../../models/dog';

@Component({
  selector: 'app-dog-detail',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    :root { --pink:#ff1493; }

    .panel {
      background: #fff;
      border: 1px solid #f0f0f0;
      border-radius: 20px;
      box-shadow: 0 18px 48px rgba(0,0,0,.08);
      padding: 28px;
      max-width: 680px;           
      margin: 0 auto;
      transition: transform .3s ease, box-shadow .3s ease;
    }

    .panel:hover {
      transform: translateY(-2px);
      box-shadow: 0 24px 56px rgba(255, 20, 147, .15);
    }

    .thumb {
      width: 200px;             
      height: 200px;
      object-fit: cover;
      border-radius: 16px;
      border: 2px solid rgba(255,20,147,.3);
      box-shadow: 0 10px 24px rgba(255,20,147,.25);
    }

    h5 {
      font-weight: 800;
      font-size: 24px;           
      margin-bottom: 8px;
      color: #111;
    }

    strong {
      color: var(--pink);
      font-weight: 700;
    }

    p {
      font-size: 17px;
      line-height: 1.4;
      color: #333;
    }

    .flex {
      display: flex;
      align-items: center;
      gap: 24px;
      flex-wrap: wrap;
      justify-content: center;
    }
  `],
  template: `
    <div *ngIf="dog; else empty" class="panel">
      <div class="flex">
        <img [src]="dog.image" [alt]="dog.name" class="thumb">
        <div>
          <h5>{{ dog.name }}</h5>
          <p><strong>Esperanza de vida:</strong> {{ dog.lifeSpan }}</p>
          <p>{{ dog.description }}</p>
        </div>
      </div>
    </div>

    <ng-template #empty>
      <div class="panel text-muted text-center">
        Selecciona una tarjeta para ver los detalles aquí.
      </div>
    </ng-template>
  `
})
export class DogDetailComponent {
  @Input() dog: Dog | null = null;
}
