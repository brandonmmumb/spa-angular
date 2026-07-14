import { Component, OnInit, inject, signal, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { CategoriaService } from '../../core/services/categoria.service';
import { Categoria, mapCategoria } from '../../core/models/categoria.model';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss',
})
export class MenuComponent implements OnInit {
  private categoriaService = inject(CategoriaService);

  categorias = signal<Categoria[]>([]);
  seleccionada = signal<number | null>(null);
  cargando = signal<boolean>(false);
  error = signal<string | null>(null);

  /** Emite el id de categoría seleccionada al componente principal */
  categoriaSeleccionada = output<number>();

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.categoriaService.getCategorias().subscribe({
      next: (resp) => {
        if (resp.error) {
          this.error.set(resp.message || 'Error al obtener categorías');
          return;
        }
        const categorias = resp.menuItems.map(mapCategoria);
        this.categorias.set(categorias);

        // Seleccionamos por defecto la primera categoría (ej. "Featured")
        if (categorias.length && this.seleccionada() === null) {
          this.seleccionar(categorias[0].id);
        }
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.cargando.set(false);
      },
      complete: () => {
        this.cargando.set(false);
      },
    });
  }

  seleccionar(id: number): void {
    this.seleccionada.set(id);
    this.categoriaSeleccionada.emit(id);
  }

  /** Determina el estado visual del botón: activo | neutro (el hover lo maneja el CSS) */
  estadoBoton(id: number): 'activo' | 'neutro' {
    return this.seleccionada() === id ? 'activo' : 'neutro';
  }
}
