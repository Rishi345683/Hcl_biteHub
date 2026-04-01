namespace BiteHub.API.DTOs
{
    public class CartItem
    {
        public int ProductId { get; set; }
        public int Quantity { get; set; }
    }

    public class OrderRequest
    {
        public int UserId { get; set; }
        public List<CartItem> Items { get; set; }
    }

    public class OrderResponse
    {
        public bool Success { get; set; }
        public string Message { get; set; }
        public int? OrderId { get; set; }
        public decimal? TotalAmount { get; set; }
    }
}
