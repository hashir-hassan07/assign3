import { AppDataSource } from "../config/dataSource.js";

export async function createOrderFromCart(userId) {
  return AppDataSource.transaction(async (manager) => {
    const cartRepository = manager.getRepository("CartItem");
    const cart = await cartRepository.find({ where: { user: { id: userId } }, relations: { product: true } });
    if (!cart.length) return { error: { status: 400, message: "Your bag is empty." } };
    if (cart.some((item) => item.quantity > item.product.stock)) return { error: { status: 409, message: "An item in your bag is no longer available in that quantity." } };
    const total = cart.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);
    const order = await manager.getRepository("Order").save({ user: { id: userId }, total: total.toFixed(2), status: "confirmed" });
    for (const item of cart) {
      await manager.getRepository("OrderItem").save({ order, product: { id: item.product.id }, quantity: item.quantity, unit_price: item.product.price });
      await manager.getRepository("Product").decrement({ id: item.product.id }, "stock", item.quantity);
    }
    await cartRepository.remove(cart);
    return { order: { id: order.id, total: order.total, status: order.status, created_at: order.created_at } };
  });
}

export async function findOrdersByUserId(userId) {
  const orders = await AppDataSource.getRepository("Order").find({ where: { user: { id: userId } }, relations: { items: { product: true } }, order: { created_at: "DESC" } });
  return orders.map((order) => ({ id: order.id, total: order.total, status: order.status, created_at: order.created_at, items: order.items.map((item) => ({ product_id: item.product?.id, name: item.product?.name || "Product", quantity: item.quantity, unit_price: item.unit_price })) }));
}
