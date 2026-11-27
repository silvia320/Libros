namespace Libros.Application.Exceptions;

// Error "esperado" (duplicado, registro con hijos...). La API lo convierte en 409 { "message": "..." }.
public class BusinessException : Exception
{
    public BusinessException(string message) : base(message) { }
}