import { AppDataSource } from "../config/dataSource.js";
export async function findAllCategories() { return AppDataSource.getRepository("Category").find({ order: { name: "ASC" } }); }
