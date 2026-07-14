import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError, timeout } from 'rxjs';
import { MarcasResponse } from '../models/marca.model';
import { environment } from '../../../environments/environment';


@Injectable({ providedIn: 'root' })
export class MarcaService {
  private http = inject(HttpClient);
  private readonly api = environment.api
 
 
  getMarcasByCategoria(idMenu: number): Observable<MarcasResponse> {
    const params = new HttpParams().set('idMenu', idMenu);
    return this.http.get<MarcasResponse>(`${this.api.url}/Marcas`, { params }).pipe(
      timeout(this.api.requestTimeout),
      catchError((err: HttpErrorResponse) => this.handleError(err, 'getMarcasByCategoria'))
    );
  }

  private handleError(error: HttpErrorResponse, origin: string) {
    let message = 'Ocurrió un error inesperado al consultar marcas.';
    if (error.error instanceof ErrorEvent) {
      message = `Error de red: ${error.error.message}`;
    } else if (error.status === 0) {
      message = 'No se pudo conectar con el servidor. Verifica tu conexión.';
    } else {
      message = `El servidor respondió con código ${error.status}: ${error.message}`;
    }
    console.error(`[MarcaService.${origin}]`, error);
    return throwError(() => new Error(message));
  }
}
