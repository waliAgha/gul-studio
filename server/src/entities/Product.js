const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Product",
  tableName: "products",

  columns: {
    id: {
      primary: true,
      generated: true,
      type: "int",
    },

    title: {
      type: "varchar",
    },

    slug: {
      type: "varchar",
      unique: true,
    },

    description: {
      type: "text",
    },

    price: {
      type: "decimal",
    },

    image: {
      type: "text", // keep this as the "main"/fallback image
    },

    images: {
      type: "text",
      array: true,
      default: () => "'{}'",
    },

    stock: {
      type: "int",
      default: 0,
    },

    featured: {
      type: "boolean",
      default: false,
    },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },

  relations: {
    category: {
      target: "Category",
      type: "many-to-one",
      joinColumn: true,
      eager: true,
    },
  },
});
