using Shop.Data;
using Shop.Models;

namespace Shop
{
    public class Seed
    {
        private readonly DataContext db;

        public Seed(DataContext context)
        {
            this.db = context;
        }

        public void SeedDataContext()
        {
            if (!db.Products.Any())
            {
                List<Product> products = new List<Product>();

                products.Add(new Product("test1", 100));
                products.Add(new Product("test2", 160));
                products.Add(new Product("test3", 230));

                db.Products.AddRange(products);
                db.SaveChanges();
            }
        }
    }
}
