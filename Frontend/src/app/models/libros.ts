export interface Libro {
  Id?: number;
  Titulo: string;
  Isbn?: string | null;
  Anio?: number | null;
  Disponible?: boolean;
  AutorId: number;
  CategoriaId: number;
}