
const Category = require("../models/Category");

// Get all active categories
const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({
      isActive: true
    });

    res.status(200).json(categories);
  } catch (error) {
    next(error);
  }
};

// Get single category
const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        message: "Category not found"
      });
    }

    res.status(200).json(category);
  } catch (error) {
    next(error);
  }
};

// Add new category
const createCategory = async (req, res, next) => {
  try {
    const {
      name,
      description,
      image
    } = req.body;

    const category = await Category.create({
      name,
      description,
      image
    });

    res.status(201).json({
      message: "Category added successfully",
      category
    });
  } catch (error) {
    next(error);
  }
};

// Update category
const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!category) {
      return res.status(404).json({
        message: "Category not found"
      });
    }

    res.status(200).json({
      message: "Category updated successfully",
      category
    });
  } catch (error) {
    next(error);
  }
};

// Deactivate category
const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findByIdAndUpdate(
      req.params.id,
      { isActive: false },
      { new: true }
    );

    if (!category) {
      return res.status(404).json({
        message: "Category not found"
      });
    }

    res.status(200).json({
      message: "Category deactivated successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
};
