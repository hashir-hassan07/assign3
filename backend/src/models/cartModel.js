import { AppDataSource } from "../config/dataSource.js";

/**
 * Returns all cart items for a user along with calculated line totals and overall bag total.
 */
export async function getCartByUserId(userId) {
  const rows = await AppDataSource.getRepository("CartItem").find({ where: { user: { id: userId } }, relations: { product: { category: true } }, order: { product: { name: "ASC" } } });
  const items = rows.map((item) => ({ product_id: item.product.id, name: item.product.name, price: item.product.price, image_url: item.product.image_url, category_name: item.product.category.name, quantity: item.quantity, line_total: (Number(item.product.price) * item.quantity).toFixed(2) }));
  return { items, total: items.reduce((sum, item) => sum + Number(item.line_total), 0).toFixed(2) };
}

/**
 * Returns the current quantity of a product in the user's cart (0 if not present).
 */
export async function getCartItemQuantity(userId, productId) {
  const item = await AppDataSource.getRepository("CartItem").findOneBy({ user: { id: userId }, product: { id: productId } });
  return item?.quantity || 0;
}

/**
 * Inserts a cart item or increments its quantity if the product is already in the cart.
 */
export async function upsertCartItem(userId, productId, quantity) {
  const repository = AppDataSource.getRepository("CartItem");
  let item = await repository.findOneBy({ user: { id: userId }, product: { id: productId } });
  item = item ? Object.assign(item, { quantity: item.quantity + quantity }) : repository.create({ user: { id: userId }, product: { id: productId }, quantity });
  await repository.save(item);
}

/**
 * Updates a cart item's quantity only if the product has enough stock. Returns true if updated.
 */
export async function updateCartItemQuantity(userId, productId, quantity) {
  const repository = AppDataSource.getRepository("CartItem");
  const item = await repository.findOne({ where: { user: { id: userId }, product: { id: productId } }, relations: { product: true } });
  if (!item || item.product.stock < quantity) return false;
  item.quantity = quantity; await repository.save(item); return true;
}

/**
 * Deletes a single product from the user's cart.
 */
export async function deleteCartItem(userId, productId) {
  await AppDataSource.getRepository("CartItem").delete({ user: { id: userId }, product: { id: productId } });
}
