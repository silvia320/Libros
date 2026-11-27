using Libros.Application;
using Libros.Filters;
using Libros.Infrastructure;

// Carga .env (busca hacia arriba desde la carpeta actual). En Docker no existe y se usan las env del compose.
try { DotNetEnv.Env.NoClobber().TraversePath().Load(); } catch (FileNotFoundException) { }

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers(options =>
{
    options.SuppressImplicitRequiredAttributeForNonNullableReferenceTypes = true;
    options.Filters.Add<BusinessExceptionFilter>();
}).AddJsonOptions(o =>
{
    // El front usa los nombres de propiedad tal cual (Pascal), sin camelCase.
    o.JsonSerializerOptions.PropertyNamingPolicy = null;
    o.JsonSerializerOptions.DictionaryKeyPolicy = null;
});

builder.Services.AddApplicationServices();                    // servicios de cada tabla
builder.Services.AddInfrastructure(builder.Configuration);    // base de datos + repositorio
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Para ensenar/desarrollar: cualquier origen puede llamar a la API. En produccion restringe los origenes.
builder.Services.AddCors(o => o.AddDefaultPolicy(p => p.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();

await app.ApplyMigrationsAsync();

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors();
app.MapGet("/", () => Results.Redirect("/swagger")).ExcludeFromDescription();
app.MapControllers();

app.Run();