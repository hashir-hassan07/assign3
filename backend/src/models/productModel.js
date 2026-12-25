import { AppDataSource } from "../config/dataSource.js";

const PRODUCT_FIELDS =
  "p.id, p.name, p.description, p.price, p.image_url, p.stock, c.id AS category_id, c.name AS category_name";

const SORT_COLUMNS = {
  id: "p.id",
  name: "p.name",
  price: "p.price",
  category_name: "c.name",
  stock: "p.stock",
};

/**
 * Queries products joined with categories using search, category filter, sorting, and pagination.
 */
export async function findProducts({ page, pageSize, search, category, sortBy, sortOrder }) {
  const columns = { id: "p.id", name: "p.name", price: "p.price", category_name: "c.name", stock: "p.stock" };
  const query = AppDataSource.getRepository("Product").createQueryBuilder("p").leftJoinAndSelect("p.category", "c");
  if (search) query.andWhere("(p.name ILIKE :search OR p.description ILIKE :search)", { search: `%${search}%` });
  if (Number.isInteger(category) && category > 0) query.andWhere("c.id = :category", { category });
  query.orderBy(columns[sortBy] || "p.name", sortOrder === "desc" ? "DESC" : "ASC").addOrderBy("p.id", "ASC");
  const [items, total] = await query.skip((page - 1) * pageSize).take(pageSize).getManyAndCount();
  return { products: items.map((p) => ({ id: p.id, name: p.name, description: p.description, price: p.price, image_url: p.image_url, stock: p.stock, category_id: p.category?.id, category_name: p.category?.name })), total };
}

/**
 * Fetches available stock for a single product, or null if the product does not exist.
 */
export async function findProductStockById(productId) {
  const product = await AppDataSource.getRepository("Product").findOneBy({ id: productId });
  return product ? product.stock : null;
}
