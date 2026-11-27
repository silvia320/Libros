using Libros.Application.Dtos;

namespace Libros.Application.Interfaces;

public interface ILibroService
{
    // Lista; los parametros por llave foranea filtran (ej. las cuentas de un cliente). En null no filtran.
    Task<List<LibroDto>> GetAllAsync(int? autorId = null, int? categoriaId = null, CancellationToken ct = default);
    Task<LibroDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<LibroDto> CreateAsync(LibroDto dto, CancellationToken ct = default);
    Task<LibroDto?> UpdateAsync(int id, LibroDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
    // Id + texto para los <select> del front.
    Task<List<LookupDto>> LookupAsync(CancellationToken ct = default);
}