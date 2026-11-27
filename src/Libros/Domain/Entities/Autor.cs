namespace Libros.Domain.Entities;

public class Autor
{
    public int Id { get; set; }
    public string Nombre { get; set; } = string.Empty;
    public string? Pais { get; set; }
}