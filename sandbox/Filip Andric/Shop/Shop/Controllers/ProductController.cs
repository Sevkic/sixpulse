using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Shop.Models;
using Shop.Repository;
using System.ComponentModel.DataAnnotations.Schema;

namespace Shop.Controllers
{
    [Route("product")]
    [ApiController]
    public class ProductController : ControllerBase
    {

        private readonly IProductRepository productRepository;

        public ProductController(IProductRepository repository) 
        {
            this.productRepository = repository;
        }

        [HttpGet]
        public IActionResult getProducts()
        {
            var products = productRepository.GetProducts();
            if (ModelState.IsValid)
            {
                return Ok(products);
            }
            else
            {
                return BadRequest(ModelState);
            }
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Product>> getProduct(long id)
        {
            return new Product
            {
                Name = "p2",
                Price = 200
            };
        }

        [HttpPost]
        public async void createProduct(Product p)
        {
            Console.WriteLine("Product created");
        }

        [HttpPut("{id}")]
        public async void updateProduct(long id)
        {
            Console.WriteLine("Product with id = " + id + " updated");
        }

        [HttpDelete("{id}")]
        public async void deleteProduct(long id)
        {
            Console.WriteLine("Product with id = " + id + " deleted");
        }
    }
}
