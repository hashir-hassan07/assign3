import { EntitySchema } from "typeorm";
export default new EntitySchema({
  name: "User",
  tableName: "users",
  columns: {
    id: { type: Number, primary: true, generated: true },
    name: { type: String },
    email: { type: String, unique: true },
    password_hash: { type: String },
    created_at: { type: Date, createDate: true },
  },
  relations: {
    cartItems: { type: "one-to-many", target: "CartItem", inverseSide: "user" },
    orders: { type: "one-to-many", target: "Order", inverseSide: "user" },
  },
});
