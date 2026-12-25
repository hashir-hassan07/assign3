import { EntitySchema } from "typeorm";
export default new EntitySchema({
  name: "Product",
  tableName: "products",
  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String },
    description: { type: String },
    price: { type: "decimal", precision: 10, scale: 2 },
    image_url: { type: String },
    stock: { type: Number, default: 0 },
    created_at: { type: Date, createDate: true },
  },
  relations: {
    category: {
      type: "many-to-one",
      target: "Category",
      joinColumn: { name: "category_id" },
      onDelete: "RESTRICT",
    },
    cartItems: {
      type: "one-to-many",
      target: "CartItem",
      inverseSide: "product",
    },
  },
});
