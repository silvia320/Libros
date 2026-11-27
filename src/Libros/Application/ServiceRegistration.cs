using Libros.Application.Interfaces;
using Libros.Application.Services;

namespace Libros.Application;

// LISTA GENERADA: registra el servicio de cada tabla (se refresca con -Regenerate).
// Si creas un servicio a mano, registralo en Program.cs o aqui debajo de la lista.
public static class ServiceRegistration
{
    public static IServiceCollection AddApplicationServices(this IServiceCollection services)
    {
        services.AddScoped<IAutorService, AutorService>();
        services.AddScoped<ICategoriaService, CategoriaService>();
        services.AddScoped<ILibroService, LibroService>();
        return services;
    }
}