const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Order",

  tableName: "orders",

  columns: {
    id: {
      primary: true,
      generated: true,
      type: "int",
    },

    customerName: {
      type: "varchar",
    },

    phone: {
      type: "varchar",
    },

    email: {
      type: "varchar",
    },

    address: {
      type: "text",
    },

    totalPrice: {
      type: "decimal",
    },

    status: {
      type: "varchar",
      default: "Pending",
    },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },

  relations: {
    user: {
      target: "User",
      type: "many-to-one",
      joinColumn: true,
      eager: true,
    },

    items: {
      target: "OrderItem",
      type: "one-to-many",
      inverseSide: "order",
      cascade: true,
      eager: true,
    },
  },
});
