import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';

type Idioma = 'es' | 'en';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  private translate = inject(TranslateService);

  idiomaActual = signal<Idioma>('es');
  anioActual = new Date().getFullYear();

  cambiarIdioma(idioma: Idioma): void {
    this.idiomaActual.set(idioma);
    // Este cambio afecta a TODA la aplicación, ya que TranslateService es un
    // servicio singleton (providedIn root vía forRoot) compartido por todos
    // los componentes que usan el translate".
    this.translate.use(idioma);
  }
}
