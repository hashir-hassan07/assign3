import { EntitySchema } from "typeorm";
export default new EntitySchema({
  name: "CartItem",
  tableName: "cart_items",
  columns: {
    user_id: { type: Number, primary: true },
    product_id: { type: Number, primary: true },
    quantity: { type: Number, default: 1 },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id", referencedColumnName: "id" },
      onDelete: "CASCADE",
    },
    product: {
      type: "many-to-one",
      target: "Product",
      joinColumn: { name: "product_id", referencedColumnName: "id" },
      onDelete: "CASCADE",
    },
  },
});
