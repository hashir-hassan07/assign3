import { EntitySchema } from "typeorm";
export default new EntitySchema({
  name: "Category",
  tableName: "categories",
  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String, unique: true, nullable: true },
  },
  relations: {
    products: {
      type: "one-to-many",
      target: "Product",
      inverseSide: "category",
    },
  },
});
