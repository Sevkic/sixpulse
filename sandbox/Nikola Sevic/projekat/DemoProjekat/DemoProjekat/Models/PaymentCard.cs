using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace DemoProjekat.Models
{
    public class PaymentCard
    {
        [Key]
        public int Id { get; set; }
        [Column(TypeName = "nvarchar(100)")]
        public string CardHolderName { get; set; } = "";

        [Column(TypeName = "nvarchar(100)")]
        public string CardNumber { get; set; } = "";

        [Column(TypeName = "nvarchar(5)")]
        public string ExpirationDate{ get; set; } = "";

        [Column(TypeName = "nvarchar(3)")]
        public string CVC { get; set; } = "";

    }
}
