import { findProducts } from "../models/productModel.js";

/**
 * Returns paginated, sorted, and filtered products for the product catalog and table.
 */
export async function getProducts(request, response, next) {
  try {
    const page = Math.max(1, Number.parseInt(request.query.page, 10) || 1);
    const pageSize = Math.min(50, Math.max(1, Number.parseInt(request.query.pageSize, 10) || 8));
    const search = typeof request.query.search === "string" ? request.query.search.trim() : "";
    const category = Number.parseInt(request.query.category, 10);

    const { products, total } = await findProducts({
      page,
      pageSize,
      search,
      category,
      sortBy: request.query.sortBy,
      sortOrder: request.query.sortOrder,
    });

    response.json({ products, total, page, pageSize });
  } catch (error) {
    next(error);
  }
}
