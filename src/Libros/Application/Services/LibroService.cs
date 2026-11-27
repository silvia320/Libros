using Libros.Application.Dtos;
using Libros.Application.Interfaces;
using Libros.Domain.Entities;

namespace Libros.Application.Services;

// Logica de la aplicacion para Libro. Habla con la base solo a traves de IRepository (no conoce EF Core).
public class LibroService : ILibroService
{
    private readonly IRepository<Libro> _repository;

    public LibroService(IRepository<Libro> repository) => _repository = repository;

    public async Task<List<LibroDto>> GetAllAsync(int? autorId = null, int? categoriaId = null, CancellationToken ct = default)
    {
        var items = await _repository.GetAllAsync(x => (autorId == null || x.AutorId == autorId) && (categoriaId == null || x.CategoriaId == categoriaId), ct);
        return items.OrderBy(x => x.Id).Select(ToDto).ToList();
    }

    public async Task<LibroDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repository.GetByIdAsync(id, ct);
        return e is null ? null : ToDto(e);
    }

    public async Task<LibroDto> CreateAsync(LibroDto dto, CancellationToken ct = default)
    {
        var e = new Libro();
        Apply(e, dto, true);
        await _repository.AddAsync(e, ct);
        return ToDto(e);
    }

    public async Task<LibroDto?> UpdateAsync(int id, LibroDto dto, CancellationToken ct = default)
    {
        var e = await _repository.GetByIdAsync(id, ct);
        if (e is null) return null;
        Apply(e, dto, false);
        await _repository.UpdateAsync(e, ct);
        return ToDto(e);
    }

    public async Task<bool> DeleteAsync(int id, CancellationToken ct = default)
    {
        var e = await _repository.GetByIdAsync(id, ct);
        if (e is null) return false;
        await _repository.DeleteAsync(e, ct);
        return true;
    }

    public async Task<List<LookupDto>> LookupAsync(CancellationToken ct = default)
    {
        var items = await _repository.GetAllAsync(null, ct);
        return items.OrderBy(x => x.Titulo).Select(x => new LookupDto(x.Id, x.Titulo)).ToList();
    }

    // DTO -> entidad
    private static void Apply(Libro e, LibroDto d, bool isNew)
    {
        e.Titulo = d.Titulo.Trim();
        e.Isbn = d.Isbn;
        e.Anio = d.Anio;
        e.Disponible = d.Disponible;
        e.AutorId = d.AutorId!.Value;
        e.CategoriaId = d.CategoriaId!.Value;
    }

    // entidad -> DTO
    private static LibroDto ToDto(Libro e) => new()
    {
            Id = e.Id,
            Titulo = e.Titulo,
            Isbn = e.Isbn,
            Anio = e.Anio,
            Disponible = e.Disponible,
            AutorId = e.AutorId,
            CategoriaId = e.CategoriaId,
    };
}