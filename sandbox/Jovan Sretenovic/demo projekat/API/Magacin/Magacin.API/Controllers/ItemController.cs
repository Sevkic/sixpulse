using Magacin.API.Data;
using Magacin.API.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Magacin.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ItemController : ControllerBase
    {
        private readonly AppDbContext appDbContext;

        public ItemController(AppDbContext appDbContext)
        {
            this.appDbContext = appDbContext;
        }

        //Create
        [HttpPost]
        public async Task<ActionResult<List<Item>>> AddItem(Item newItem)
        {
            if (newItem != null)
            {
                appDbContext.Items.Add(newItem);
                await appDbContext.SaveChangesAsync();
                return Ok(newItem);
            }
            return BadRequest("Object instance not set");
        }

        //Read all
        [HttpGet]
        public async Task<ActionResult<List<Item>>> GetAllItems()
        {
            var items = await appDbContext.Items.ToListAsync();
            return Ok(items);
        }

        //Read one
        [HttpGet("{id:int}")]
        public async Task<ActionResult<List<Item>>> GetSingleItem(int id)
        {
            var item = await appDbContext.Items.FirstOrDefaultAsync(e => e.Id == id);
            if(item != null)
                return Ok(item);

            return BadRequest("Item not available");
        }

        //Update
        [HttpPut]
        public async Task<ActionResult<List<Item>>> UpdateItem(Item updatedItem)
        {
            if(updatedItem != null)
            {
                var item= await appDbContext.Items.FirstOrDefaultAsync(e =>e.Id == updatedItem.Id);
                item!.Name = updatedItem.Name;
                item.Description = updatedItem.Description;
                item.Number = updatedItem.Number;
                await appDbContext.SaveChangesAsync();
                return Ok(item);
            }
            return BadRequest("Item not found");
        }

        //Delete
        [HttpDelete]
        public async Task<ActionResult<List<Item>>> DeleteItem(int id)
        {
            var item = await appDbContext.Items.FirstOrDefaultAsync(e => e.Id == id);
            if (item != null)
            {
                appDbContext.Items.Remove(item);
                await appDbContext.SaveChangesAsync();
                return Ok(await appDbContext.Items.ToListAsync());
            }
            return NotFound();
        }

    }
}
