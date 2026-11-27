using Libros.Application.Dtos;
using Libros.Application.Interfaces;
using Libros.Domain.Entities;

namespace Libros.Application.Services;

// Logica de la aplicacion para Autor. Habla con la base solo a traves de IRepository (no conoce EF Core).
public class AutorService : IAutorService
{
    private readonly IRepository<Autor> _repository;

    public AutorService(IRepository<Autor> repository) => _repository = repository;

    public async Task<List<AutorDto>> GetAllAsync(CancellationToken ct = default)
    {
        var items = await _repository.GetAllAsync(null, ct);
        return items.OrderBy(x => x.Id).Select(ToDto).ToList();
    }

    public async Task<AutorDto?> GetByIdAsync(int id, CancellationToken ct = default)
    {
        var e = await _repository.GetByIdAsync(id, ct);
        return e is null ? null : ToDto(e);
    }

    public async Task<AutorDto> CreateAsync(AutorDto dto, CancellationToken ct = default)
    {
        var e = new Autor();
        Apply(e, dto, true);
        await _repository.AddAsync(e, ct);
        return ToDto(e);
    }

    public async Task<AutorDto?> UpdateAsync(int id, AutorDto dto, CancellationToken ct = default)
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
        return items.OrderBy(x => x.Nombre).Select(x => new LookupDto(x.Id, x.Nombre)).ToList();
    }

    // DTO -> entidad
    private static void Apply(Autor e, AutorDto d, bool isNew)
    {
        e.Nombre = d.Nombre.Trim();
        e.Pais = d.Pais;
    }

    // entidad -> DTO
    private static AutorDto ToDto(Autor e) => new()
    {
            Id = e.Id,
            Nombre = e.Nombre,
            Pais = e.Pais,
    };
}