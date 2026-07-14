import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TranslateModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  private fb = inject(FormBuilder);

  mostrarModal = signal<boolean>(false);
  errorLogin = signal<string | null>(null);
  sesionIniciada = signal<boolean>(false);
  usuarioActual = signal<string>('');

  loginForm: FormGroup = this.fb.group({
    usuario: ['', [Validators.required, Validators.minLength(3)]],
    contrasena: ['', [Validators.required, Validators.minLength(8)]],
  });

  get usuarioCtrl() {
    return this.loginForm.get('usuario');
  }

  get contrasenaCtrl() {
    return this.loginForm.get('contrasena');
  }

  abrirModal(): void {
    this.mostrarModal.set(true);
  }

  cerrarModal(): void {
    this.mostrarModal.set(false);
    this.errorLogin.set(null);
    this.loginForm.reset();
  }

  iniciarSesion(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.errorLogin.set('Usuario y contraseña son obligatorios.');
      return;
    }

    const { usuario } = this.loginForm.value;

    this.sesionIniciada.set(true);
    this.usuarioActual.set(usuario);
    this.errorLogin.set(null);
    this.cerrarModal();
  }

  cerrarSesion(): void {
    this.sesionIniciada.set(false);
    this.usuarioActual.set('');
    this.loginForm.reset();
  }
}