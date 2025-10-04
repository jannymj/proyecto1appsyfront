import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  styles: [`
    /* Barra superior */
    .topbar {
      height: 56px;
      background: #ff1493; /* rosa fuerte */
      position: relative;
    }

    .topbar-title {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #fff;
      font-weight: 600;
      font-size: 18px;
    }

    /* Tarjeta del login */
    .card {
      max-width: 520px;
      margin: 40px auto;
      border: none;
      border-radius: 12px;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
    }

    h5 {
      font-weight: 600;
      color: #333;
    }

    /* Inputs y etiquetas */
    .form-label {
      font-weight: 500;
    }

    .form-control {
      border-radius: 10px;
      border: 1px solid #ddd;
      padding: 10px 14px;
    }

    .form-control:focus {
      border-color: #ff1493;
      box-shadow: 0 0 5px rgba(255, 20, 147, 0.5);
    }

    /* Mensajes de error */
    .input-wrap {
      position: relative;
    }

    .error-text {
      position: absolute;
      right: 0;
      bottom: -18px;
      font-size: 12px;
      color: #dc3545;
    }

    /* Botón principal */
    .btn-primary {
      background-color: #ff1493;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      transition: all 0.3s ease;
    }

    .btn-primary:hover {
      background-color: #e01380;
      transform: scale(1.02);
    }

    body {
      background: #fdf5f8;
    }
  `],
  template: `
    <div class="topbar">
      <div class="topbar-title">Información de acceso</div>
    </div>

    <div class="container">
      <div class="card shadow-sm p-4 mt-4">
        <h5 class="mb-3 text-center">Login</h5>

        <!-- Campo de usuario -->
        <div class="mb-4 input-wrap">
          <label class="form-label">Nombre de usuario</label>
          <input
            class="form-control"
            [(ngModel)]="username"
            placeholder="Escribe tu usuario"
          >
          <span class="error-text" *ngIf="showErrors && !username">
            El usuario no puede estar vacío
          </span>
        </div>

        <!-- Campo de contraseña -->
        <div class="mb-4 input-wrap">
          <label class="form-label">Clave de acceso</label>
          <input
            class="form-control"
            type="password"
            [(ngModel)]="password"
            placeholder="Escribe tu clave"
          >
          <span class="error-text" *ngIf="showErrors && !password">
            La clave no puede estar vacía
          </span>
        </div>

        <!-- Botón -->
        <button class="btn btn-primary w-100" (click)="go()">Ingresar</button>
      </div>
    </div>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  showErrors = false;

  constructor(private router: Router) {}

  go() {
    this.showErrors = true;
    if (this.username && this.password) {
      this.router.navigate(['/main'], { state: { username: this.username } });
    }
  }
}
