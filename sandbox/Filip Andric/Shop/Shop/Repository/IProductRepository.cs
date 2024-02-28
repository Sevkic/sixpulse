namespace Shop.Repository
{
    public interface IProductRepository
    {
        ICollection<Models.Product> GetProducts();
    }
}
