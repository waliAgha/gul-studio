const AppDataSource = require("../config/database");

const createOrder = async (req, res) => {
  try {
    const { customerName, phone, email, address, items } = req.body;

    if (!items || items.length === 0) {
      return res.status(400).json({
        message: "Cart is empty",
      });
    }

    const orderRepo = AppDataSource.getRepository("Order");
    const orderItemRepo = AppDataSource.getRepository("OrderItem");
    const productRepo = AppDataSource.getRepository("Product");
    const userRepo = AppDataSource.getRepository("User");

    let user = null;

    // If logged in, use the logged-in user
    if (req.user) {
      user = await userRepo.findOne({
        where: {
          id: req.user.id,
        },
      });
    }
    // If guest, check if the entered email belongs to an existing account
    else {
      const existingUser = await userRepo.findOne({
        where: {
          email,
        },
      });

      if (existingUser) {
        user = existingUser;
      }
    }

    let totalPrice = 0;

    const orderItems = [];

    for (const item of items) {
      const product = await productRepo.findOne({
        where: {
          id: item.productId,
        },
      });

      if (!product) {
        return res.status(404).json({
          message: `Product ${item.productId} not found`,
        });
      }

      totalPrice += Number(product.price) * item.quantity;

      const orderItem = orderItemRepo.create({
        product,
        quantity: item.quantity,
        price: product.price,
      });

      orderItems.push(orderItem);
    }

    const order = orderRepo.create({
      customerName,
      phone,
      email,
      address,
      totalPrice,
      user,
      items: orderItems,
    });

    await orderRepo.save(order);

    res.status(201).json(order);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
const getOrders = async (req, res) => {
  try {
    const orderRepo = AppDataSource.getRepository("Order");

    const orders = await orderRepo.find({
      relations: {
        items: {
          product: true,
        },
      },

      order: {
        id: "DESC",
      },
    });

    res.json(orders);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
const getOrderById = async (req, res) => {
  try {
    const orderRepo = AppDataSource.getRepository("Order");

    const order = await orderRepo.findOne({
      where: {
        id: parseInt(req.params.id),
      },

      relations: {
        items: {
          product: true,
        },
      },
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    res.json(order);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const orderRepo = AppDataSource.getRepository("Order");

    const order = await orderRepo.findOne({
      where: {
        id: parseInt(req.params.id),
      },
    });

    if (!order) {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    order.status = status;

    await orderRepo.save(order);

    res.json(order);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orderRepo = AppDataSource.getRepository("Order");

    const orders = await orderRepo.find({
      where: {
        user: {
          id: req.user.id,
        },
      },
      order: {
        createdAt: "DESC",
      },
    });

    return res.json(orders);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createOrder,
  getOrders,
  getOrderById,
  updateOrderStatus,
  getMyOrders,
};
