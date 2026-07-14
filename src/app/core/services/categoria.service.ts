import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { Observable, catchError, throwError, timeout } from 'rxjs';
import { CategoriaResponse } from '../models/categoria.model';
import { environment } from '../../../environments/environment';



@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private http = inject(HttpClient);
  private readonly api = environment.api
 
 
  getCategorias(): Observable<CategoriaResponse> {
    return this.http.get<CategoriaResponse>(`${this.api.url}/Categorias`).pipe(
      timeout(this.api.requestTimeout),
      catchError((err: HttpErrorResponse) => this.handleError(err, 'getCategorias'))
    );
  }

  getCategoriaById(idMenu: number): Observable<CategoriaResponse> {
    const params = new HttpParams().set('idMenu', idMenu);
    return this.http.get<CategoriaResponse>(`${this.api.url}/Categorias`, { params }).pipe(
      timeout(this.api.requestTimeout),
      catchError((err: HttpErrorResponse) => this.handleError(err, 'getCategoriaById'))
    );
  }

  private handleError(error: HttpErrorResponse, origin: string) {
    let message = 'Ocurrió un error inesperado al consultar categorías.';
    if (error.error instanceof ErrorEvent) {
      message = `Error de red: ${error.error.message}`;
    } else if (error.status === 0) {
      message = 'No se pudo conectar con el servidor. Verifica tu conexión.';
    } else {
      message = `El servidor respondió con código ${error.status}: ${error.message}`;
    }
    return throwError(() => new Error(message));
  }
}
