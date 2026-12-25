import "reflect-metadata";
import { DataSource } from "typeorm";
import bcrypt from "bcryptjs";
import User from "../entities/User.js";
import Category from "../entities/Category.js";
import Product from "../entities/Product.js";
import CartItem from "../entities/CartItem.js";
import Order from "../entities/Order.js";
import OrderItem from "../entities/OrderItem.js";

const options = process.env.DATABASE_URL
  ? { url: process.env.DATABASE_URL }
  : { host: process.env.DB_HOST || "localhost", port: Number(process.env.DB_PORT) || 5432, username: process.env.DB_USER || "postgres", password: process.env.DB_PASSWORD || "postgres", database: process.env.DB_NAME || "common_goods" };

export const AppDataSource = new DataSource({
  type: "postgres",
  ...options,
  ssl: process.env.PGSSLMODE === "require" ? { rejectUnauthorized: false } : false,
  // The assignment database already contains the schema. TypeORM manages all
  // queries and relations without rewriting existing student data on startup.
  synchronize: false,
  logging: false,
  entities: [User, Category, Product, CartItem, Order, OrderItem],
});

export async function initializeDatabase() {
  if (!AppDataSource.isInitialized) await AppDataSource.initialize();
  const categoryRepository = AppDataSource.getRepository("Category");
  if (await categoryRepository.count() > 0) return;
  const categories = await categoryRepository.save([
    { name: "Kitchen" }, { name: "Home" }, { name: "Personal" },
  ]);
  const products = [
    ["Stoneware mug", "A quiet, everyday mug with a generous handle.", 24, "https://images.unsplash.com/photo-1514228742587-6b1558fcf93a?auto=format&fit=crop&w=700&q=80", 20, categories[0]],
    ["Linen throw", "Soft linen for slow mornings and cooler evenings.", 68, "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=700&q=80", 12, categories[1]],
    ["Oak serving board", "Solid oak, shaped for sharing something good.", 52, "https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=700&q=80", 15, categories[0]],
    ["Hand cream", "A nourishing daily essential with a clean finish.", 18, "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80", 30, categories[2]],
    ["Wool candle", "A warm, low light for the end of the day.", 32, "https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80", 18, categories[1]],
    ["Canvas tote", "A durable carry-all for the things worth keeping.", 29, "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=700&q=80", 25, categories[2]],
  ].map(([name, description, price, image_url, stock, category]) => ({ name, description, price, image_url, stock, category }));
  await AppDataSource.getRepository("Product").save(products);
  const userRepository = AppDataSource.getRepository("User");
  if (!(await userRepository.findOneBy({ email: "hello@example.com" }))) {
    await userRepository.save({ name: "Demo Shopper", email: "hello@example.com", password_hash: await bcrypt.hash("shop1234", 10) });
  }
}
