using System.ComponentModel.DataAnnotations;

namespace Libros.Application.Dtos;

// Lo que entra y sale por la API. Las validaciones (atributos) las aplica [ApiController] antes de llamar al servicio.
public class LibroDto
{
    public int? Id { get; set; }
    [Required(ErrorMessage = "Titulo es obligatorio.")]
    [MaxLength(150, ErrorMessage = "Titulo admite maximo 150 caracteres.")]
    public string Titulo { get; set; } = string.Empty;
    [MaxLength(20, ErrorMessage = "Isbn admite maximo 20 caracteres.")]
    public string? Isbn { get; set; }
    public int? Anio { get; set; }
    public bool Disponible { get; set; }
    [Required(ErrorMessage = "Seleccione autor.")]
    public int? AutorId { get; set; }
    [Required(ErrorMessage = "Seleccione categoria.")]
    public int? CategoriaId { get; set; }
}