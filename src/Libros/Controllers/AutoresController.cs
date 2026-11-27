using Microsoft.AspNetCore.Mvc;
using Libros.Application.Dtos;
using Libros.Application.Interfaces;

namespace Libros.Controllers;

[ApiController]
[Route("api/autores")]
public class AutoresController : ControllerBase
{
    private readonly IAutorService _service;

    public AutoresController(IAutorService service) => _service = service;

    // GET api/autores            (opcional: ?FkId=5 para filtrar por una llave foranea)
    [HttpGet]
    public async Task<ActionResult<List<AutorDto>>> GetAll(CancellationToken ct = default)
        => await _service.GetAllAsync(ct);

    // GET api/autores/lookup     (id + texto para los selects)
    [HttpGet("lookup")]
    public async Task<ActionResult<List<LookupDto>>> Lookup(CancellationToken ct = default)
        => await _service.LookupAsync(ct);

    [HttpGet("{id:int}")]
    public async Task<ActionResult<AutorDto>> GetById(int id, CancellationToken ct = default)
    {
        var item = await _service.GetByIdAsync(id, ct);
        if (item is null) return NotFound();
        return item;
    }

    [HttpPost]
    public async Task<ActionResult<AutorDto>> Create(AutorDto dto, CancellationToken ct = default)
    {
        var created = await _service.CreateAsync(dto, ct);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<ActionResult<AutorDto>> Update(int id, AutorDto dto, CancellationToken ct = default)
    {
        var updated = await _service.UpdateAsync(id, dto, ct);
        if (updated is null) return NotFound();
        return updated;
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id, CancellationToken ct = default)
        => await _service.DeleteAsync(id, ct) ? NoContent() : NotFound();
}