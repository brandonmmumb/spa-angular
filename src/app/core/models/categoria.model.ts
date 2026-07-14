export interface MenuItemApi {
  idMenu: number;
  descripción: string;
}

export interface CategoriaResponse {
  error: boolean;
  codigo: string;
  message: string;
  menuItems: MenuItemApi[];
}
export interface Categoria {
  id: number;
  nombre: string;
}

export function mapCategoria(item: MenuItemApi): Categoria {
  return { id: item.idMenu, nombre: item.descripción };
}
