import { createOrderFromCart, findOrdersByUserId } from "../models/orderModel.js";

/**
 * Places a new order using the user's current cart with mock payment confirmation.
 */
export async function createOrder(request, response, next) {
  try {
    const result = await createOrderFromCart(request.user.id);
    if (result.error) {
      return response.status(result.error.status).json({ message: result.error.message });
    }

    response.status(201).json({
      order: result.order,
      payment: { status: "mock-approved" },
    });
  } catch (error) {
    next(error);
  }
}

/**
 * Lists all past orders for the authenticated user.
 */
export async function getOrders(request, response, next) {
  try {
    const orders = await findOrdersByUserId(request.user.id);
    response.json({ orders });
  } catch (error) {
    next(error);
  }
}
