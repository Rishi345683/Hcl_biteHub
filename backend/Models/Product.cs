namespace BiteHub.API.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Category { get; set; }
        public string Brand { get; set; }
        public string Packaging { get; set; }
        public decimal Price { get; set; }
        public int Stock { get; set; }
    }
}
