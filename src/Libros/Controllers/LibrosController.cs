using Microsoft.AspNetCore.Mvc;
using Libros.Application.Dtos;
using Libros.Application.Interfaces;

namespace Libros.Controllers;

[ApiController]
[Route("api/libros")]
public class LibrosController : ControllerBase
{
    private readonly ILibroService _service;

    public LibrosController(ILibroService service) => _service = service;

    // GET api/libros            (opcional: ?FkId=5 para filtrar por una llave foranea)
    [HttpGet]
    public async Task<ActionResult<List<LibroDto>>> GetAll([FromQuery] int? AutorId = null, [FromQuery] int? CategoriaId = null, CancellationToken ct = default)
        => await _service.GetAllAsync(AutorId, CategoriaId, ct);

    // GET api/libros/lookup     (id + texto para los selects)
    [HttpGet("lookup")]
    public async Task<ActionResult<List<LookupDto>>> Lookup(CancellationToken ct = default)
        => await _service.LookupAsync(ct);

    [HttpGet("{id:int}")]
    public async Task<ActionResult<LibroDto>> GetById(int id, CancellationToken ct = default)
    {
        var item = await _service.GetByIdAsync(id, ct);
        if (item is null) return NotFound();
        return item;
    }

    [HttpPost]
    public async Task<ActionResult<LibroDto>> Create(LibroDto dto, CancellationToken ct = default)
    {
        var created = await _service.CreateAsync(dto, ct);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<LibroDto>> Update(int id, LibroDto dto, CancellationToken ct = default)
    {
        var updated = await _service.UpdateAsync(id, dto, ct);
        if (updated is null) return NotFound();
        return updated;
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct = default)
        => await _service.DeleteAsync(id, ct) ? NoContent() : NotFound();
}