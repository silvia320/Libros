using Microsoft.EntityFrameworkCore;
using Npgsql;
using Libros.Application.Interfaces;
using Libros.Infrastructure.Data;
using Libros.Infrastructure.Repositories;

namespace Libros.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration config)
    {
        var cs = new NpgsqlConnectionStringBuilder
        {
            Host = config["DB_HOST"] ?? "localhost",
            Port = int.TryParse(config["DB_PORT"], out var p) ? p : 5432,
            Database = config["DB_NAME"] ?? throw new InvalidOperationException("Falta DB_NAME (ver sample.env)"),
            Username = config["DB_USER"] ?? throw new InvalidOperationException("Falta DB_USER (ver sample.env)"),
            Password = config["DB_PASSWORD"] ?? throw new InvalidOperationException("Falta DB_PASSWORD (ver sample.env)")
        }.ConnectionString;

        services.AddDbContext<AppDbContext>(opt => opt.UseNpgsql(cs));
        services.AddScoped(typeof(IRepository<>), typeof(Repository<>));
        return services;
    }

    // Aplica las migraciones al arrancar. En Docker la BD puede tardar unos segundos: por eso reintenta.
    public static async Task ApplyMigrationsAsync(this WebApplication app)
    {
        using var scope = app.Services.CreateScope();
        var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
        for (var attempt = 1; ; attempt++)
        {
            try { await db.Database.MigrateAsync(); return; }
            catch (NpgsqlException) when (attempt < 10) { await Task.Delay(TimeSpan.FromSeconds(2)); }
        }
    }
}