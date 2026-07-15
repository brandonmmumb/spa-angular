export interface MarcaItemApi {
  idItem: number;
  nombreMarca: string;
  imagen: string; 
  descripción: string; 
}

export interface MarcasResponse {
  error: boolean;
  codigo: string;
  message: string;
  menuItems: MarcaItemApi[];
}

export interface Marca {
  id: number;
  nombreMarca: string;
  imagen: string;
  promo: string;
}
export const MARCA_DUMMY_IMAGE = 'https://imgs.search.brave.com/BNfBbGgwzgEIuY8-sx2hvQB5zsc8DpgO1RamoIz3xl8/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMDkv/NTY1LzE1OS9zbWFs/bC93b29kZW4tZHVt/bXktaXNvbGF0ZWQt/b24td2hpdGUtYmFj/a2dyb3VuZC1mcmVl/LXBob3RvLmpwZw';
export function mapMarca(item: MarcaItemApi): Marca {
  return {
    id: item.idItem,
    nombreMarca: item.nombreMarca,
    imagen: item.imagen?.trim() ? item.imagen : MARCA_DUMMY_IMAGE,
    promo: item.descripción,
  };
}

export type ViewMode = 'mosaico' | 'galeria';
export type SortField = 'nombre' | 'descripcion';
export type SortDir = 'asc' | 'desc';
