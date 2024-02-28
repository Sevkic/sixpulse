using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using DemoProjekat.Models;

namespace DemoProjekat.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PaymentCardController : ControllerBase
    {
        private readonly PaymentDetailContext _context;

        public PaymentCardController(PaymentDetailContext context)
        {
            _context = context;
        }

        // GET: api/PaymentCard
        [HttpGet]
        public async Task<ActionResult<IEnumerable<PaymentCard>>> GetPaymentCard()
        {
            return await _context.PaymentCard.ToListAsync();
        }

        // GET: api/PaymentCard/5
        [HttpGet("{id}")]
        public async Task<ActionResult<PaymentCard>> GetPaymentCard(int id)
        {
            var paymentCard = await _context.PaymentCard.FindAsync(id);

            if (paymentCard == null)
            {
                return NotFound();
            }

            return paymentCard;
        }

        // PUT: api/PaymentCard/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutPaymentCard(int id, PaymentCard paymentCard)
        {
            if (id != paymentCard.Id)
            {
                return BadRequest();
            }

            _context.Entry(paymentCard).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PaymentCardExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return Ok(await _context.PaymentCard.ToListAsync());
        }

        // POST: api/PaymentCard
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<PaymentCard>> PostPaymentCard(PaymentCard paymentCard)
        {
            _context.PaymentCard.Add(paymentCard);
            await _context.SaveChangesAsync();

            return Ok(await _context.PaymentCard.ToListAsync());
        }

        // DELETE: api/PaymentCard/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePaymentCard(int id)
        {
            var paymentCard = await _context.PaymentCard.FindAsync(id);
            if (paymentCard == null)
            {
                return NotFound();
            }

            _context.PaymentCard.Remove(paymentCard);
            await _context.SaveChangesAsync();

            return Ok(await _context.PaymentCard.ToListAsync());
        }

        private bool PaymentCardExists(int id)
        {
            return _context.PaymentCard.Any(e => e.Id == id);
        }
    }
}
