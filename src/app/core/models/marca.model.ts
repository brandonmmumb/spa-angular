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

export function mapMarca(item: MarcaItemApi): Marca {
  return {
    id: item.idItem,
    nombreMarca: item.nombreMarca,
    imagen: item.imagen,
    promo: item.descripción,
  };
}

export type ViewMode = 'mosaico' | 'galeria';
export type SortField = 'nombre' | 'descripcion';
export type SortDir = 'asc' | 'desc';
