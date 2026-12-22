const Product = require("../models/Product");

// Convert uploaded file into URL
const getImagePath = (file) => {
  return file ? `/uploads/Products/${file.filename}` : "";
};

// Parse sizes from FormData
const parseSizes = (sizes) => {
  if (!sizes) return [];

  try {
    return typeof sizes === "string" ? JSON.parse(sizes) : sizes;
  } catch (error) {
    return [];
  }
};

// Create Product
const createProduct = async (req, res, next) => {
  try {
    const mainImage = req.files?.image?.[0];

    const additionalImages = req.files?.images?.map(getImagePath) || [];

    const productData = {
      ...req.body,

      image: getImagePath(mainImage) || req.body.image || "",

      images: additionalImages,

      sizes: parseSizes(req.body.sizes),

      isFeatured: req.body.isFeatured === "true",
    };

    const product = await Product.create(productData);

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Products
const getProducts = async (req, res, next) => {
  try {
    const products = await Product.find().populate("category", "name");

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

// Get Single Product
const getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "category",
      "name",
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(product);
  } catch (error) {
    next(error);
  }
};

// Update Product
const updateProduct = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const mainImage = req.files?.image?.[0];

    const additionalImages = req.files?.images?.map(getImagePath) || [];

    const updateData = {
      ...req.body,
    };

    if (mainImage) {
      updateData.image = getImagePath(mainImage);
    }

    if (req.body.sizes !== undefined) {
      updateData.sizes = parseSizes(req.body.sizes);
    }

    if (req.body.isFeatured !== undefined) {
      updateData.isFeatured = req.body.isFeatured === "true";
    }

    if (additionalImages.length > 0) {
      updateData.images = [...(product.images || []), ...additionalImages];
    }

    Object.assign(product, updateData);

    await product.save();

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Product
const deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Search Products
const searchProducts = async (req, res, next) => {
  try {
    const keyword = req.query.keyword || "";

    const products = await Product.find({
      name: {
        $regex: keyword,
        $options: "i",
      },
    }).populate("category", "name");

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

// Featured Products
const getFeaturedProducts = async (req, res, next) => {
  try {
    const products = await Product.find({
      isFeatured: true,
    }).populate("category", "name");

    res.status(200).json(products);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProducts,
  getFeaturedProducts,
};
