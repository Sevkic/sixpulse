namespace DemoProjectAPI.Models
{
    public class Zaposleni
    {
        public Guid Id { get; set; }
        public string Ime { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public long Telefon { get; set; } = long.MinValue;
        public long Plata { get; set; } = long.MinValue;
        public string Odeljenje { get; set; } = string.Empty;
    }
}
