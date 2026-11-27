namespace Libros.Domain.Entities;

public class Libro
{
    public int Id { get; set; }
    public string Titulo { get; set; } = string.Empty;
    public string? Isbn { get; set; }
    public int? Anio { get; set; }
    public bool Disponible { get; set; }
    public int AutorId { get; set; }
    public int CategoriaId { get; set; }

    // Relaciones (FOREIGN KEY): la tabla padre
    public Autor? Autor { get; set; }
    public Categoria? Categoria { get; set; }
}