const User = require("../entities/User");
const Category = require("../entities/Category");
const Product = require("../entities/Product");
const Order = require("../entities/Order");
const OrderItem = require("../entities/OrderItem");
const HomepageSection = require("../entities/HomepageSection");

const { DataSource } = require("typeorm");

const AppDataSource = new DataSource({
  type: "postgres",

  host: process.env.DB_HOST,

  port: process.env.DB_PORT,

  username: process.env.DB_USERNAME,

  password: process.env.DB_PASSWORD,

  database: process.env.DB_NAME,

  synchronize: true,

  logging: false,

  ssl: {
    rejectUnauthorized: false, // required for Supabase's managed Postgres
  },

  entities: [User, Category, Product, Order, OrderItem, HomepageSection],
});

module.exports = AppDataSource;
