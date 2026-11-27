using Libros.Application.Dtos;

namespace Libros.Application.Interfaces;

public interface ICategoriaService
{
    // Lista; los parametros por llave foranea filtran (ej. las cuentas de un cliente). En null no filtran.
    Task<List<CategoriaDto>> GetAllAsync(CancellationToken ct = default);
    Task<CategoriaDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<CategoriaDto> CreateAsync(CategoriaDto dto, CancellationToken ct = default);
    Task<CategoriaDto?> UpdateAsync(int id, CategoriaDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
    // Id + texto para los <select> del front.
    Task<List<LookupDto>> LookupAsync(CancellationToken ct = default);
}