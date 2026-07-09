const AppDataSource = require("../config/database");
const { deleteImageFile } = require("../utils/deleteImage");

const getCategories = async (req, res) => {
  try {
    const categoryRepo = AppDataSource.getRepository("Category");

    const categories = await categoryRepo.find({
      order: {
        displayOrder: "ASC",
      },
    });

    res.json(categories);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const getCategoryById = async (req, res) => {
  try {
    const categoryRepo = AppDataSource.getRepository("Category");

    const category = await categoryRepo.findOne({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    res.json(category);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const createCategory = async (req, res) => {
  try {
    const categoryRepo = AppDataSource.getRepository("Category");

    const category = categoryRepo.create(req.body);

    await categoryRepo.save(category);

    res.status(201).json(category);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const updateCategory = async (req, res) => {
  try {
    const categoryRepo = AppDataSource.getRepository("Category");

    const category = await categoryRepo.findOne({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    // If the image is being replaced with a different one, delete the old file
    const oldImage = category.image;
    const newImage = req.body.image;

    if (oldImage && newImage && oldImage !== newImage) {
      deleteImageFile(oldImage, "categories");
    }

    categoryRepo.merge(category, req.body);

    await categoryRepo.save(category);

    res.json(category);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const categoryRepo = AppDataSource.getRepository("Category");

    const category = await categoryRepo.findOne({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!category) {
      return res.status(404).json({
        message: "Category not found",
      });
    }

    if (category.image) {
      deleteImageFile(category.image, "categories");
    }

    await categoryRepo.remove(category);

    res.json({
      message: "Category deleted",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
