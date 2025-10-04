import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DogsService } from '../../services/dogs.service';
import { Dog } from '../../models/dog';

@Component({
  selector: 'app-dog-list',
  standalone: true,
  imports: [CommonModule],
  styles: [`
    :root { --pink:#ff1493; }

    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
    @media (max-width: 576px){ .grid { grid-template-columns: 1fr; } }

    .dog-card{
      position: relative;
      background:#fff;
      border:1px solid #f0f0f0;
      border-radius:12px;
      overflow:hidden;
      cursor:pointer;
      transition: transform .12s ease, box-shadow .2s ease, border-color .2s ease;
      box-shadow:0 6px 18px rgba(0,0,0,.06);
    }
    .dog-card:hover{ transform: translateY(-2px); }
    .dog-card.selected{
      border-color: var(--pink);
      box-shadow:0 14px 34px rgba(255,20,147,.22);
    }
    .dog-card.selected::after{
      content:""; position:absolute; left:18px; right:18px; bottom:-14px; height:26px;
      background: radial-gradient(48px 20px at 50% 0, rgba(255,20,147,.32), transparent 70%);
      filter: blur(8px); pointer-events:none;
    }

    .dog-img{
      width:100%;
      height:180px;             
      object-fit:cover;
      display:block;
    }

    .body{
      padding:12px 14px;
    }
    .name{
      margin:0;
      font-weight:600;
      color:#222;
      font-size:16px;
    }
  `],
  template: `
    <div class="grid">
      @for (d of dogs; track d.id) {
        <div class="dog-card" [class.selected]="d.id === selectedId" (click)="select(d)">
          <img class="dog-img" [src]="d.image" [alt]="d.name">
          <div class="body">
            <h6 class="name">{{ d.name }}</h6>
          </div>
        </div>
      }
    </div>
  `
})
export class DogListComponent {
  @Input() selectedId: number | null = null;
  @Output() dogSelected = new EventEmitter<Dog>();
  dogs: Dog[] = [];

  constructor(private dogsService: DogsService) {
    this.dogs = this.dogsService.getAll();
  }
  select(d: Dog) { this.dogSelected.emit(d); }
}
