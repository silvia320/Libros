using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Libros.Application.Exceptions;

namespace Libros.Filters;

// BusinessException -> 409 { "message": "..." } (el front muestra el mensaje).
public class BusinessExceptionFilter : IExceptionFilter
{
    public void OnException(ExceptionContext context)
    {
        if (context.Exception is not BusinessException ex) return;
        context.Result = new ConflictObjectResult(new { message = ex.Message });
        context.ExceptionHandled = true;
    }
}