const { EntitySchema } = require("typeorm");

module.exports = new EntitySchema({
  name: "HomepageSection",
  tableName: "homepage_sections",

  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },

    section: {
      type: "varchar",
      unique: true,
    },

    data: {
      type: "json",
    },

    createdAt: {
      type: "timestamp",
      createDate: true,
    },

    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },
});
