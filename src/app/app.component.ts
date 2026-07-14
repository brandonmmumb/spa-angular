import { Component, inject, signal } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { HeaderComponent } from './components/header/header.component';
import { TableComponent } from './components/table/table.component';
import { MenuComponent } from './components/menu/menu.component';
import { MarcaComponent } from './components/marca/marca.component';
import { DetalleComponent } from './components/detalle/detalle.component';
import { FooterComponent } from './components/footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    HeaderComponent,
    TableComponent,
    MenuComponent,
    MarcaComponent,
    DetalleComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private translate = inject(TranslateService);

  /** Categoría activa seleccionada en el Menu, se pasa como input al Marca */
  idCategoriaActiva = signal<number | null>(null);

  constructor() {
    this.translate.addLangs(['es', 'en']);
    this.translate.setDefaultLang('es');
    this.translate.use('es');
  }

  onCategoriaSeleccionada(id: number): void {
    this.idCategoriaActiva.set(id);
  }
}
