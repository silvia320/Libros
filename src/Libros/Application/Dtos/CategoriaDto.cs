using System.ComponentModel.DataAnnotations;

namespace Libros.Application.Dtos;

// Lo que entra y sale por la API. Las validaciones (atributos) las aplica [ApiController] antes de llamar al servicio.
public class CategoriaDto
{
    public int? Id { get; set; }
    [Required(ErrorMessage = "Nombre es obligatorio.")]
    [MaxLength(60, ErrorMessage = "Nombre admite maximo 60 caracteres.")]
    public string Nombre { get; set; } = string.Empty;
}