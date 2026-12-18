
const Wishlist = require("../models/Wishlist");
const Product = require("../models/Product");

// Get Wishlist
const getWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOne({
      user: req.user._id
    }).populate("products");

    res.status(200).json(
      wishlist || { products: [] }
    );

  } catch (error) {
    next(error);
  }
};

// Add to Wishlist
const addToWishlist = async (req, res, next) => {
  try {
    const { productId } = req.body;

    if (!productId) {
      return res.status(400).json({
        message: "Product ID is required"
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    const wishlist = await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      {
        $addToSet: { products: productId }
      },
      {
        new: true,
        upsert: true
      }
    );

    res.status(200).json({
      message: "Product added to wishlist",
      wishlist
    });

  } catch (error) {
    next(error);
  }
};

// Remove from Wishlist
const removeFromWishlist = async (req, res, next) => {
  try {
    const wishlist = await Wishlist.findOneAndUpdate(
      { user: req.user._id },
      {
        $pull: {
          products: req.params.productId
        }
      },
      { new: true }
    );

    res.status(200).json({
      message: "Product removed from wishlist",
      wishlist
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  getWishlist,
  addToWishlist,
  removeFromWishlist
};
