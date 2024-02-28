using Shop.Data;
using Shop.Models;

namespace Shop.Repository
{
    public class ProductRepository : IProductRepository
    {

        private readonly DataContext context;

        public ProductRepository(DataContext context) 
        {
            this.context = context;
        }

        public ICollection<Product> GetProducts()
        {
            return context.Products.ToList();
        }
    }
}
