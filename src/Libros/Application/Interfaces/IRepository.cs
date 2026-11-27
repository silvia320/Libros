using System.Linq.Expressions;

namespace Libros.Application.Interfaces;

// Contrato de acceso a datos. La capa Application depende de ESTA interfaz (no de EF Core):
// asi se puede cambiar la base de datos o probar los servicios sin tocar la logica.
public interface IRepository<T> where T : class
{
    Task<List<T>> GetAllAsync(Expression<Func<T, bool>>? filter = null, CancellationToken ct = default);
    Task<T?> GetByIdAsync(object id, CancellationToken ct = default);
    Task AddAsync(T entity, CancellationToken ct = default);
    Task UpdateAsync(T entity, CancellationToken ct = default);
    Task DeleteAsync(T entity, CancellationToken ct = default);
}