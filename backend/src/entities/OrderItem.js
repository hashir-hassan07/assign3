import { EntitySchema } from "typeorm";
export default new EntitySchema({
  name: "OrderItem",
  tableName: "order_items",
  columns: {
    id: { type: Number, primary: true, generated: true },
    quantity: { type: Number, nullable: true },
    unit_price: { type: "decimal", precision: 10, scale: 2, nullable: true },
  },
  relations: {
    order: {
      type: "many-to-one",
      target: "Order",
      joinColumn: { name: "order_id" },
      onDelete: "CASCADE",
      nullable: true,
    },
    product: {
      type: "many-to-one",
      target: "Product",
      joinColumn: { name: "product_id" },
      onDelete: "SET NULL",
      nullable: true,
    },
  },
});
