import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

interface FilaTabla {
  id: string;
  labelKey: string;
}

type Opcion = 'recomendado' | 'personalizado';

@Component({
  selector: 'app-table',
  standalone: true,
  imports: [CommonModule, TranslateModule],
  templateUrl: './table.component.html',
  styleUrl: './table.component.scss',
})
export class TableComponent {
  filas: FilaTabla[] = [
    { id: 'row1', labelKey: 'TABLE.ROW_1' },
    { id: 'row2', labelKey: 'TABLE.ROW_2' },
    { id: 'row3', labelKey: 'TABLE.ROW_3' },
    { id: 'row4', labelKey: 'TABLE.ROW_4' },
    { id: 'row5', labelKey: 'TABLE.ROW_5' },
  ];

  /** Selección por fila: 'recomendado' | 'personalizado' */
  selecciones = signal<Record<string, Opcion>>(
    Object.fromEntries(this.filas.map((f) => [f.id, 'recomendado' as Opcion]))
  );

  seleccionar(filaId: string, opcion: Opcion): void {
    this.selecciones.update((actual) => ({ ...actual, [filaId]: opcion }));
  }

  estaSeleccionado(filaId: string, opcion: Opcion): boolean {
    return this.selecciones()[filaId] === opcion;
  }

  confirmar(): void {
    // Aquí se conectaría con el endpoint de guardado si existiera.
    console.log('Selecciones confirmadas', this.selecciones());
  }
}
