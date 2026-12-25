import { findAllCategories } from "../models/categoryModel.js";

/**
 * Lists all available product categories.
 */
export async function getCategories(_request, response, next) {
  try {
    const categories = await findAllCategories();
    response.json({ categories });
  } catch (error) {
    next(error);
  }
}
