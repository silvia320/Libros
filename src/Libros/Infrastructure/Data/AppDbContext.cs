using Microsoft.EntityFrameworkCore;

namespace Libros.Infrastructure.Data;

// Las tablas se registran solas: EF busca todas las clases *Configuration de este proyecto.
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
        => modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
}