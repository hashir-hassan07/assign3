import {
  deleteCartItem,
  getCartByUserId,
  getCartItemQuantity,
  updateCartItemQuantity,
  upsertCartItem,
} from "../models/cartModel.js";
import { findProductStockById } from "../models/productModel.js";

function isPositiveInt(value, max = Infinity) {
  return Number.isInteger(value) && value >= 1 && value <= max;
}

/**
 * Returns the authenticated user's cart items and total bill.
 */
export async function getCart(request, response, next) {
  try {
    const cart = await getCartByUserId(request.user.id);
    response.json(cart);
  } catch (error) {
    next(error);
  }
}

/**
 * Adds a product (or increments its quantity) in the authenticated user's cart.
 */
export async function addCartItem(request, response, next) {
  try {
    const productId = Number(request.body.productId);
    const quantity = Number(request.body.quantity ?? 1);
    if (!isPositiveInt(productId) || !isPositiveInt(quantity, 99)) {
      return response.status(400).json({ message: "Choose a valid product and quantity." });
    }

    const stock = await findProductStockById(productId);
    if (stock === null) {
      return response.status(404).json({ message: "That object could not be found." });
    }

    const currentQuantity = await getCartItemQuantity(request.user.id, productId);
    if (stock < currentQuantity + quantity) {
      return response.status(409).json({ message: "There isn’t enough stock for that quantity." });
    }

    await upsertCartItem(request.user.id, productId, quantity);
    const cart = await getCartByUserId(request.user.id);
    response.json(cart);
  } catch (error) {
    next(error);
  }
}

/**
 * Updates the quantity of an existing item in the authenticated user's cart.
 */
export async function updateCartItem(request, response, next) {
  try {
    const productId = Number(request.params.productId);
    const quantity = Number(request.body.quantity);
    if (!isPositiveInt(productId) || !isPositiveInt(quantity, 99)) {
      return response.status(400).json({ message: "Choose a valid quantity." });
    }

    const updated = await updateCartItemQuantity(request.user.id, productId, quantity);
    if (!updated) {
      return response.status(409).json({ message: "That quantity is unavailable." });
    }

    const cart = await getCartByUserId(request.user.id);
    response.json(cart);
  } catch (error) {
    next(error);
  }
}

/**
 * Removes a product from the authenticated user's cart.
 */
export async function removeCartItem(request, response, next) {
  try {
    const productId = Number(request.params.productId);
    if (!isPositiveInt(productId)) {
      return response.status(400).json({ message: "Invalid product ID." });
    }

    await deleteCartItem(request.user.id, productId);
    const cart = await getCartByUserId(request.user.id);
    response.json(cart);
  } catch (error) {
    next(error);
  }
}
