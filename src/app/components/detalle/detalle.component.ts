import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { forkJoin, of } from 'rxjs';
import { catchError, switchMap, map } from 'rxjs/operators';
import { CategoriaService } from '../../core/services/categoria.service';
import { MarcaService } from '../../core/services/marca.service';
import { mapCategoria } from '../../core/models/categoria.model';
import { Marca, mapMarca } from '../../core/models/marca.model';

const MIN_CATEGORIAS = 4;

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './detalle.component.html',
  styleUrl: './detalle.component.scss',
})
export class DetalleComponent implements OnInit {
  private categoriaService = inject(CategoriaService);
  private marcaService = inject(MarcaService);

  destacados = signal<Marca[]>([]);
  cargando = signal<boolean>(false);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargarDestacados();
  }

  cargarDestacados(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.categoriaService
      .getCategorias()
      .pipe(
        switchMap((resp) => {
          if (resp.error) {
            throw new Error(resp.message || 'Error al obtener categorías');
          }
          const categorias = resp.menuItems.map(mapCategoria).slice(0, MIN_CATEGORIAS);

          // Por cada categoría, tomamos su primera marca disponible
          const peticiones = categorias.map((cat) =>
            this.marcaService.getMarcasByCategoria(cat.id).pipe(
              map((marcasResp) =>
                !marcasResp.error && marcasResp.menuItems.length
                  ? mapMarca(marcasResp.menuItems[0])
                  : null
              ),
              catchError(() => of(null))
            )
          );

          return forkJoin(peticiones);
        })
      )
      .subscribe({
        next: (resultados) => {
          this.destacados.set(resultados.filter((m): m is Marca => m !== null));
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
}
