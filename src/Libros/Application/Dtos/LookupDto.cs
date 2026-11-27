namespace Libros.Application.Dtos;

// Id + texto: alimenta los <select> del front (GET api/<tabla>/lookup).
public record LookupDto(object Id, string Label);