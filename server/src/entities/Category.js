const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "Category",

  tableName: "categories",

  columns: {
    id: {
      primary: true,
      generated: true,
      type: "int",
    },

    name: {
      type: "varchar",
      unique: true,
    },

    slug: {
      type: "varchar",
      unique: true,
    },

    image: {
      type: "text",
      nullable: true,
    },

    featured: {
      type: "boolean",
      default: true,
    },

    displayOrder: {
      type: "int",
      default: 0,
    },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },
  },

  relations: {
    products: {
      target: "Product",
      type: "one-to-many",
      inverseSide: "category",
    },
  },
});
