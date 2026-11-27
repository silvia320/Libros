using System.ComponentModel.DataAnnotations;

namespace Libros.Application.Dtos;

// Lo que entra y sale por la API. Las validaciones (atributos) las aplica [ApiController] antes de llamar al servicio.
public class AutorDto
{
    public int? Id { get; set; }
    [Required(ErrorMessage = "Nombre es obligatorio.")]
    [MaxLength(100, ErrorMessage = "Nombre admite maximo 100 caracteres.")]
    public string Nombre { get; set; } = string.Empty;
    [MaxLength(60, ErrorMessage = "Pais admite maximo 60 caracteres.")]
    public string? Pais { get; set; }
}