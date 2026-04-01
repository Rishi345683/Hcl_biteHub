using BiteHub.API.Data;
using BiteHub.API.Models;
using BiteHub.API.DTOs;
using Microsoft.EntityFrameworkCore;

namespace BiteHub.API.Services
{
    public interface IOrderService
    {
        Task<OrderResponse> PlaceOrderAsync(OrderRequest request);
        Task<List<Order>> GetUserOrdersAsync(int userId);
    }

    public class OrderService : IOrderService
    {
        private readonly BiteHubDbContext _context;

        public OrderService(BiteHubDbContext context)
        {
            _context = context;
        }

        public async Task<OrderResponse> PlaceOrderAsync(OrderRequest request)
        {
            try
            {
                // Validate cart items
                if (request.Items == null || request.Items.Count == 0)
                {
                    return new OrderResponse
                    {
                        Success = false,
                        Message = "Cart is empty"
                    };
                }

                // Fetch products and validate stock
                var productIds = request.Items.Select(i => i.ProductId).ToList();
                var products = _context.Products.Where(p => productIds.Contains(p.Id)).ToList();

                foreach (var item in request.Items)
                {
                    var product = products.FirstOrDefault(p => p.Id == item.ProductId);
                    if (product == null)
                    {
                        return new OrderResponse
                        {
                            Success = false,
                            Message = $"Product {item.ProductId} not found"
                        };
                    }

                    if (product.Stock < item.Quantity)
                    {
                        return new OrderResponse
                        {
                            Success = false,
                            Message = $"Insufficient stock for {product.Name}. Available: {product.Stock}"
                        };
                    }
                }

                // Create order
                decimal totalAmount = 0;
                var order = new Order
                {
                    UserId = request.UserId,
                    CreatedAt = DateTime.Now
                };

                // Create order items and reduce stock
                foreach (var item in request.Items)
                {
                    var product = products.First(p => p.Id == item.ProductId);
                    
                    var orderItem = new OrderItem
                    {
                        ProductId = item.ProductId,
                        Quantity = item.Quantity,
                        Price = product.Price
                    };

                    order.OrderItems.Add(orderItem);
                    totalAmount += product.Price * item.Quantity;

                    // Reduce stock
                    product.Stock -= item.Quantity;
                    _context.Products.Update(product);
                }

                order.TotalAmount = totalAmount;
                _context.Orders.Add(order);
                await _context.SaveChangesAsync();

                return new OrderResponse
                {
                    Success = true,
                    Message = "Order placed successfully",
                    OrderId = order.Id,
                    TotalAmount = order.TotalAmount
                };
            }
            catch (Exception ex)
            {
                return new OrderResponse
                {
                    Success = false,
                    Message = $"Error placing order: {ex.Message}"
                };
            }
        }

        public async Task<List<Order>> GetUserOrdersAsync(int userId)
        {
            return await _context.Orders
                .Where(o => o.UserId == userId)
                .Include(o => o.OrderItems)
                .OrderByDescending(o => o.CreatedAt)
                .ToListAsync();
        }
    }
}
