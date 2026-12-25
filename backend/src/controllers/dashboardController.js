import { findUserDashboardSummary } from "../models/userModel.js";

/**
 * Returns summary profile, order count, and cart count for the authenticated user.
 */
export async function getDashboard(request, response, next) {
  try {
    const user = await findUserDashboardSummary(request.user.id);
    response.json({ user });
  } catch (error) {
    next(error);
  }
}
