
const Order = require("../models/Order");
const Cart = require("../models/Cart");

// Place Order
const createOrder = async (req, res, next) => {
  try {
    const { address } = req.body;

    if (!address || !address.trim()) {
      return res.status(400).json({
        message: "Delivery address is required"
      });
    }

    const cart = await Cart.findOne({
      user: req.user._id
    }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty"
      });
    }

    let total = 0;

    const orderItems = cart.items.map(item => {
      const product = item.product;

      if (!product) {
        throw new Error("Product not found");
      }

      const price = product.price;

      total += price * item.quantity;

      return {
        product: product._id,
        name: product.name,
        price: price,
        quantity: item.quantity
      };
    });

    const order = await Order.create({
      user: req.user._id,
      items: orderItems,
      totalAmount: total,
      address: address
    });

    cart.items = [];
    await cart.save();

    res.status(201).json({
      message: "Order placed successfully",
      order
    });

  } catch (error) {
    next(error);
  }
};

// Get My Orders
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({
      user: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json(orders);

  } catch (error) {
    next(error);
  }
};

module.exports = {
  createOrder,
  getMyOrders
};
