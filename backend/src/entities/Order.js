import { EntitySchema } from "typeorm";
export default new EntitySchema({
  name: "Order",
  tableName: "orders",
  columns: {
    id: { type: Number, primary: true, generated: true },
    total: { type: "decimal", precision: 10, scale: 2, nullable: true },
    status: { type: String, default: "confirmed", nullable: true },
    created_at: { type: Date, createDate: true, nullable: true },
  },
  relations: {
    user: {
      type: "many-to-one",
      target: "User",
      joinColumn: { name: "user_id" },
      onDelete: "CASCADE",
      nullable: true,
    },
    items: { type: "one-to-many", target: "OrderItem", inverseSide: "order" },
  },
});
