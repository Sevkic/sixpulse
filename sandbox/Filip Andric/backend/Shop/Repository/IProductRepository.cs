using Shop.Models;

namespace Shop.Repository
{
    public interface IProductRepository
    {
        ICollection<Models.Product> GetProducts();

        void AddProduct(Product product);

        Product UpdateProduct(Product product);

        void DeleteProduct(long id);
    }
}
