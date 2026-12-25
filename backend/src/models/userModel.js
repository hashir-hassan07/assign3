import { AppDataSource } from "../config/dataSource.js";

/**
 * Inserts a new user account and returns safe profile fields.
 */
export async function createUser({ name, email, passwordHash }) {
  const user = await AppDataSource.getRepository("User").save({ name, email, password_hash: passwordHash });
  return { id: user.id, name: user.name, email: user.email };
}

/**
 * Finds a user by email, including password_hash for login verification.
 */
export async function findUserByEmail(email) {
  return AppDataSource.getRepository("User").findOneBy({ email });
}

/**
 * Fetches a user's profile along with total order and cart item counts for the dashboard.
 */
export async function findUserDashboardSummary(userId) {
  const user = await AppDataSource.getRepository("User").findOne({ where: { id: userId }, relations: { orders: true, cartItems: true } });
  return user && { id: user.id, name: user.name, email: user.email, order_count: user.orders.length, cart_count: user.cartItems.length };
}
