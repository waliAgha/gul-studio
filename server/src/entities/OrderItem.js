const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "OrderItem",

  tableName: "order_items",

  columns: {
    id: {
      primary: true,
      generated: true,
      type: "int",
    },

    quantity: {
      type: "int",
    },

    price: {
      type: "decimal",
    },
  },

  relations: {
    order: {
      target: "Order",
      type: "many-to-one",
      joinColumn: true,
    },

    product: {
      target: "Product",
      type: "many-to-one",
      eager: true,
      joinColumn: true,
    },
  },
});
