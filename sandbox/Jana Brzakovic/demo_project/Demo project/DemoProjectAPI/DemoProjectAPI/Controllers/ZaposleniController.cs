using DemoProjectAPI.Data;
using DemoProjectAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace DemoProjectAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ZaposleniController : Controller
    {
        private readonly DemoProjectDbContext _demoProjectDbContext;
        public ZaposleniController(DemoProjectDbContext demoProjectDbContext)
        {
            _demoProjectDbContext = demoProjectDbContext;
        }

        [HttpGet]
        public async Task<IActionResult> GetAllZaposleni()
        {
            var zaposleni = await _demoProjectDbContext.Zaposleni.ToListAsync();

            return Ok(zaposleni);
        }

        [HttpPost]
        public async Task<IActionResult> AddZaposleni([FromBody] Zaposleni zaposleniRequest)
        {
            zaposleniRequest.Id = Guid.NewGuid();

            await _demoProjectDbContext.Zaposleni.AddAsync(zaposleniRequest);
            await _demoProjectDbContext.SaveChangesAsync();

            return Ok(zaposleniRequest);
        }

        [HttpGet]
        [Route("{id:Guid}")]
        public async Task<IActionResult> GetZaposleni([FromRoute] Guid id)
        {
            var employee = await _demoProjectDbContext.Zaposleni.FirstOrDefaultAsync(x => x.Id == id);
        
            if(employee == null)
            {
                return NotFound();
            }

            return Ok(employee);
        }

        [HttpPut]
        [Route("{id:Guid}")]
        public async Task<IActionResult> UpdateZaposleni([FromRoute] Guid id, Zaposleni updateZaposleniRequest)
        {
            var employee = await _demoProjectDbContext.Zaposleni.FindAsync(id);
            
            if(employee == null)
            {
                return NotFound();
            }

            employee.Ime = updateZaposleniRequest.Ime;
            employee.Email = updateZaposleniRequest.Email;
            employee.Plata = updateZaposleniRequest.Plata;
            employee.Telefon = updateZaposleniRequest.Telefon;
            employee.Odeljenje = updateZaposleniRequest.Odeljenje;

            await _demoProjectDbContext.SaveChangesAsync();

            return Ok(employee);
        }

        [HttpDelete]
        [Route("{id:Guid}")]
        public async Task<IActionResult> DeleteZaposleni([FromRoute] Guid id)
        {
            var employee = await _demoProjectDbContext.Zaposleni.FindAsync(id);

            if (employee == null)
            {
                return NotFound();
            }

            _demoProjectDbContext.Zaposleni.Remove(employee);
            await _demoProjectDbContext.SaveChangesAsync();
            return Ok(employee);
        }
    }
}
