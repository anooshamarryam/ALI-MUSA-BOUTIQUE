const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Get Cart
const getCart = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({
      user: req.user._id,
    }).populate("items.product");

    res.status(200).json(cart || { items: [] });
  } catch (error) {
    next(error);
  }
};

// Add Product to Cart
const addToCart = async (req, res, next) => {
  try {
    const { productId, size } = req.body;

    if (!productId || !size) {
      return res.status(400).json({
        message: "Product and size are required.",
      });
    }

    const product = await Product.findById(productId);

    if (!product || !product.isActive) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    const selectedSize = product.sizes.find((item) => item.size === size);

    if (!selectedSize || selectedSize.stock <= 0) {
      return res.status(400).json({
        message: "This size is sold out.",
      });
    }

    let cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      cart = await Cart.create({
        user: req.user._id,
        items: [],
      });
    }

    const existingItem = cart.items.find(
      (item) => item.product.toString() === productId && item.size === size,
    );

    if (existingItem) {
      if (existingItem.quantity + 1 > selectedSize.stock) {
        return res.status(400).json({
          message: `Only ${selectedSize.stock} units available in size ${size}.`,
        });
      }

      existingItem.quantity += 1;
    } else {
      cart.items.push({
        product: productId,
        size,
        quantity: 1,
      });
    }

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate("items.product");

    res.status(200).json(updatedCart);
  } catch (error) {
    next(error);
  }
};

// Update Quantity
const updateCartQuantity = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { quantity, size } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        message: "Quantity must be at least 1.",
      });
    }

    if (!size) {
      return res.status(400).json({
        message: "Please provide the selected size.",
      });
    }

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found.",
      });
    }

    const selectedSize = product.sizes.find((item) => item.size === size);

    if (!selectedSize || quantity > selectedSize.stock) {
      return res.status(400).json({
        message: "Requested quantity exceeds available stock.",
      });
    }

    const cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found.",
      });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId && item.size === size,
    );

    if (!item) {
      return res.status(404).json({
        message: "Product size not found in cart.",
      });
    }

    item.quantity = quantity;

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate("items.product");

    res.status(200).json(updatedCart);
  } catch (error) {
    next(error);
  }
};

// Remove Product from Cart
const removeFromCart = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { size } = req.body;

    const cart = await Cart.findOne({
      user: req.user._id,
    });

    if (!cart) {
      return res.status(404).json({
        message: "Cart not found.",
      });
    }

    cart.items = cart.items.filter((item) => {
      const sameProduct = item.product.toString() === productId;

      if (size) {
        return !(sameProduct && item.size === size);
      }

      return !sameProduct;
    });

    await cart.save();

    const updatedCart = await Cart.findById(cart._id).populate("items.product");

    res.status(200).json({
      message: "Product removed from cart.",
      cart: updatedCart,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
};
