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

        [HttpPost]
        public void createProduct(Product p)
        {
            productRepository.AddProduct(p);
            Console.WriteLine("Product created");
        }

        [HttpPut]
        public void updateProduct(Product p)
        {
            productRepository.UpdateProduct(p);
        }

        [HttpDelete("{id}")]
        public void deleteProduct(long id)
        {
            productRepository.DeleteProduct(id);
        }
    }
}
