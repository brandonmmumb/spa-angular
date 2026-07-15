import {
  Component,
  inject,
  input,
  effect,
  signal,
  computed,
  DestroyRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MarcaService } from '../../core/services/marca.service';
import { Marca, mapMarca, ViewMode, SortField, SortDir, MARCA_DUMMY_IMAGE } from '../../core/models/marca.model';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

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
  private destroyRef = inject(DestroyRef)
  idCategoria = input<number | null>(null);

  marcas = signal<Marca[]>([]);
  cargando = signal<boolean>(false);
  error = signal<string | null>(null);

  viewMode = signal<ViewMode>('mosaico');
  sortField = signal<SortField>('nombre');
  sortDir = signal<SortDir>('asc');
  displayCount = signal<number>(PAGE_SIZE_INICIAL);

  onImagenError(event: Event): void {
    const img = event.target as HTMLImageElement;
  if (img.src !== MARCA_DUMMY_IMAGE) {
    img.src = MARCA_DUMMY_IMAGE;
  }
  }

  /** Marcas ordenadas según el criterio elegido */
  marcasOrdenadas = computed<Marca[]>(() => {
  const items = [...this.marcas()];
  const field = this.sortField();
  const dir = this.sortDir();

  items.sort((a, b) => {
    const valA = (field === 'nombre' ? a.nombreMarca : a.promo) ?? '';
    const valB = (field === 'nombre' ? b.nombreMarca : b.promo) ?? '';
    const cmp = valA.toLowerCase().localeCompare(valB.toLowerCase());
    return dir === 'asc' ? cmp : -cmp;
  });

  return items;
});

  /** Marcas visibles según el paginado actual */
  marcasVisibles = computed<Marca[]>(() =>
  (this.marcasOrdenadas() ?? []).slice(0, this.displayCount())
);

  hayMasElementos = computed<boolean>(() => this.displayCount() < this.marcas().length);

  constructor() {
    // Cada vez que cambia la categoría seleccionada, se recargan las marcas
    effect(() => {
      const id = this.idCategoria();
      if (id != null) {
        this.cargarMarcas(id);
      }
    });
  }

  private cargarMarcas(idMenu: number): void {
    this.cargando.set(true);
    this.error.set(null);
    this.displayCount.set(PAGE_SIZE_INICIAL);

    this.marcaService.getMarcasByCategoria(idMenu)
    .pipe
    (takeUntilDestroyed(this.destroyRef))
    .subscribe({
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
