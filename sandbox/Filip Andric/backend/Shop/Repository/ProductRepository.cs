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

        public void AddProduct(Product product)
        {
            context.Products.Add(product);
            context.SaveChanges();
        }

        public ICollection<Product> GetProducts()
        {
            return context.Products.ToList();
        }

        public Product UpdateProduct(Product newProduct)
        {
            Product product = GetById(newProduct.Id);
            if (product == null)
            {
                return null;
            }
            product.Name = newProduct.Name;
            product.Price = newProduct.Price;

            context.SaveChanges();
            return product;
        }

        public void DeleteProduct(long id)
        {
            Product p = GetById(id);
            if (p != null)
            {
                context.Products.Remove(p);
                context.SaveChanges();
            }
        }

        private Product GetById(long id)
        {
            List<Product> list = context.Products.ToList();
            foreach (Product p in list)
            {
                if (p.Id == id)
                {
                    return p;
                }
            }
            return null;
        }
    }
}
