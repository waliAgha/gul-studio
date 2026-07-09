const AppDataSource = require("../config/database");
const { deleteImageFile } = require("../utils/deleteImage");

const createProduct = async (req, res) => {
  try {
    const {
      title,
      slug,
      description,
      price,
      image,
      images,
      stock,
      featured,
      categoryId,
    } = req.body;

    const productRepo = AppDataSource.getRepository("Product");

    const categoryRepo = AppDataSource.getRepository("Category");

    const category = await categoryRepo.findOne({
      where: { id: categoryId },
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    const product = productRepo.create({
      title,
      slug,
      description,
      price,
      image,
      images: images || [],
      stock,
      featured,
      category,
    });

    await productRepo.save(product);

    return res.status(201).json(product);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

const getProducts = async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository("Product");

    const products = await productRepo.find();

    return res.json(products);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

const getProductBySlug = async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository("Product");

    const product = await productRepo.findOne({
      where: {
        slug: req.params.slug,
      },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.json(product);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

const getProductById = async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository("Product");

    const product = await productRepo.findOne({
      where: {
        id: parseInt(req.params.id),
      },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    return res.json(product);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const {
      title,
      slug,
      description,
      price,
      image,
      images,
      stock,
      featured,
      categoryId,
    } = req.body;

    const productRepo = AppDataSource.getRepository("Product");

    const categoryRepo = AppDataSource.getRepository("Category");

    const product = await productRepo.findOne({
      where: {
        id: parseInt(req.params.id),
      },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    if (categoryId) {
      const category = await categoryRepo.findOne({
        where: {
          id: categoryId,
        },
      });

      if (!category) {
        return res.status(404).json({
          message: "Category not found",
        });
      }

      product.category = category;
    }

    // Figure out which images existed before this edit, so we can
    // delete any that were removed/replaced by the user in this update
    const oldImages =
      product.images && product.images.length > 0
        ? product.images
        : product.image
          ? [product.image]
          : [];

    const newImages = images || [];

    const removedImages = oldImages.filter(
      (oldImg) => !newImages.includes(oldImg),
    );

    removedImages.forEach((filename) => deleteImageFile(filename, "products"));

    product.title = title;
    product.slug = slug;
    product.description = description;
    product.price = price;
    product.image = image;
    product.images = newImages;
    product.stock = stock;
    product.featured = featured;

    await productRepo.save(product);

    return res.json(product);
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const productRepo = AppDataSource.getRepository("Product");
    const orderItemRepo = AppDataSource.getRepository("OrderItem");

    const product = await productRepo.findOne({
      where: {
        id: parseInt(req.params.id),
      },
    });

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const orderCount = await orderItemRepo.count({
      where: { product: { id: product.id } },
    });

    if (orderCount > 0) {
      return res.status(400).json({
        message:
          "This product can't be deleted because it has existing orders. Try marking it out of stock or unfeaturing it instead.",
      });
    }

    const imagesToDelete =
      product.images && product.images.length > 0
        ? product.images
        : product.image
          ? [product.image]
          : [];

    imagesToDelete.forEach((filename) => deleteImageFile(filename, "products"));

    await productRepo.remove(product);
    return res.json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductBySlug,
  getProductById,
  updateProduct,
  deleteProduct,
};
