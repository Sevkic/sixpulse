using project_api.Models;

namespace project_api.Data
{
    public class Seed
    {
        private readonly DataContext dataContext;
        public Seed(DataContext dataContext)
        {
            this.dataContext = dataContext;
        }

        public void SeedDataContext()
        {
            if(!dataContext.users.Any())
            {
                var users = new List<User>
                {
                    new User { UserId = 1, FirstName = "John", LastName = "Doe", Username = "johndoe", Password = BCrypt.Net.BCrypt.HashPassword("pasword1"), Email = "john@gmail.com" },
                    new User { UserId = 2, FirstName = "Jane", LastName = "Smith", Username = "janesmith", Password = BCrypt.Net.BCrypt.HashPassword("pasword2"), Email = "jane@gmail.com" },
                    new User { UserId = 3, FirstName = "Mike", LastName = "Johnson", Username = "mikejohnson", Password = BCrypt.Net.BCrypt.HashPassword("pasword3"), Email = "mike@gmail.com" }
                };

                dataContext.users.AddRange(users);
                dataContext.SaveChanges();
            }
        }

    }
}
