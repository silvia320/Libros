using Libros.Application.Dtos;

namespace Libros.Application.Interfaces;

public interface IAutorService
{
    // Lista; los parametros por llave foranea filtran (ej. las cuentas de un cliente). En null no filtran.
    Task<List<AutorDto>> GetAllAsync(CancellationToken ct = default);
    Task<AutorDto?> GetByIdAsync(int id, CancellationToken ct = default);
    Task<AutorDto> CreateAsync(AutorDto dto, CancellationToken ct = default);
    Task<AutorDto?> UpdateAsync(int id, AutorDto dto, CancellationToken ct = default);
    Task<bool> DeleteAsync(int id, CancellationToken ct = default);
    // Id + texto para los <select> del front.
    Task<List<LookupDto>> LookupAsync(CancellationToken ct = default);
}