import {
  Component,
  inject,
  input,
  effect,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MarcaService } from '../../core/services/marca.service';
import { Marca, mapMarca, ViewMode, SortField, SortDir } from '../../core/models/marca.model';

const PAGE_SIZE_INICIAL = 7;

@Component({
  selector: 'app-marca',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './marca.component.html',
  styleUrl: './marca.component.scss',
})
export class MarcaComponent {
  private marcaService = inject(MarcaService);

  /** Input signal: id de categoría seleccionada en el Menu */
  idCategoria = input<number | null>(null);

  marcas = signal<Marca[]>([]);
  cargando = signal<boolean>(false);
  error = signal<string | null>(null);

  viewMode = signal<ViewMode>('mosaico');
  sortField = signal<SortField>('nombre');
  sortDir = signal<SortDir>('asc');
  displayCount = signal<number>(PAGE_SIZE_INICIAL);

  /** Marcas ordenadas según el criterio elegido */
  marcasOrdenadas = computed<Marca[]>(() => {
    const items = [...this.marcas()];
    const field = this.sortField();
    const dir = this.sortDir();

    items.sort((a, b) => {
      const valA = (field === 'nombre' ? a.nombreMarca : a.promo).toLowerCase();
      const valB = (field === 'nombre' ? b.nombreMarca : b.promo).toLowerCase();
      const cmp = valA.localeCompare(valB);
      return dir === 'asc' ? cmp : -cmp;
    });

    return items;
  });

  /** Marcas visibles según el paginado actual */
  marcasVisibles = computed<Marca[]>(() => this.marcasOrdenadas().slice(0, this.displayCount()));

  hayMasElementos = computed<boolean>(() => this.displayCount() < this.marcas().length);

  constructor() {
    // Cada vez que cambia la categoría seleccionada, recargamos las marcas
    effect(() => {
      const id = this.idCategoria();
      if (id !== null) {
        this.cargarMarcas(id);
      }
    });
  }

  private cargarMarcas(idMenu: number): void {
    this.cargando.set(true);
    this.error.set(null);
    this.displayCount.set(PAGE_SIZE_INICIAL);

    this.marcaService.getMarcasByCategoria(idMenu).subscribe({
      next: (resp) => {
        if (resp.error) {
          this.error.set(resp.message || 'Error al obtener marcas');
          this.marcas.set([]);
          return;
        }
        this.marcas.set(resp.menuItems.map(mapMarca));
      },
      error: (err: Error) => {
        this.error.set(err.message);
        this.marcas.set([]);
        this.cargando.set(false);
      },
      complete: () => {
        this.cargando.set(false);
      },
    });
  }

  cambiarVista(modo: ViewMode): void {
    this.viewMode.set(modo);
  }

  cambiarOrden(campo: SortField): void {
    if (this.sortField() === campo) {
      // Si ya se ordena por ese campo, invertimos la dirección
      this.sortDir.set(this.sortDir() === 'asc' ? 'desc' : 'asc');
    } else {
      this.sortField.set(campo);
      this.sortDir.set('asc');
    }
  }

  verMas(): void {
    this.displayCount.set(this.marcas().length);
  }
}
