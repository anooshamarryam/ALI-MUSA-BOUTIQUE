const mongoose = require("mongoose");

const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// Allowed order statuses
const allowedStatuses = [
  "Pending",
  "Processing",
  "Shipped",
  "Delivered",
  "Cancelled",
];

// ======================================
// PLACE ORDER + AUTOMATIC STOCK DEDUCTION
// ======================================

const createOrder = async (req, res, next) => {
  const session = await mongoose.startSession();

  try {
    const { address } = req.body;

    if (!address || !address.trim()) {
      return res.status(400).json({
        message: "Delivery address is required",
      });
    }

    let createdOrder;

    await session.withTransaction(async () => {
      const cart = await Cart.findOne({
        user: req.user._id,
      })
        .populate("items.product")
        .session(session);

      if (!cart || cart.items.length === 0) {
        throw new Error("Your cart is empty.");
      }

      let total = 0;
      const orderItems = [];

      // Validate products, sizes and stock
      for (const item of cart.items) {
        const product = item.product;

        if (!product || !product.isActive) {
          throw new Error("A product in your cart is unavailable.");
        }

        const selectedSize = product.sizes.find((s) => s.size === item.size);

        if (!selectedSize) {
          throw new Error(
            `Size ${item.size} is unavailable for ${product.name}.`,
          );
        }

        if (selectedSize.stock < item.quantity) {
          throw new Error(
            `Only ${selectedSize.stock} units of ${product.name} in size ${item.size} are available.`,
          );
        }

        const price = product.price;

        total += price * item.quantity;

        orderItems.push({
          product: product._id,
          name: product.name,
          price,
          quantity: item.quantity,
          size: item.size,
        });
      }

      // Decrease stock for each ordered size
      for (const item of orderItems) {
        const result = await Product.updateOne(
          {
            _id: item.product,
            sizes: {
              $elemMatch: {
                size: item.size,
                stock: {
                  $gte: item.quantity,
                },
              },
            },
          },
          {
            $inc: {
              "sizes.$.stock": -item.quantity,
            },
          },
          {
            session,
          },
        );

        if (result.modifiedCount !== 1) {
          throw new Error(
            `Stock changed for ${item.name}, size ${item.size}. Please try again.`,
          );
        }
      }

      // Create order
      const orders = await Order.create(
        [
          {
            user: req.user._id,
            items: orderItems,
            totalAmount: total,
            address: address.trim(),
          },
        ],
        {
          session,
        },
      );

      createdOrder = orders[0];

      // Empty cart after successful order creation
      cart.items = [];
      await cart.save({ session });
    });

    res.status(201).json({
      message: "Order placed successfully!",
      order: createdOrder,
    });
  } catch (error) {
    if (
      error.message === "Your cart is empty." ||
      error.message.includes("unavailable") ||
      error.message.includes("Only ") ||
      error.message.includes("Stock changed")
    ) {
      return res.status(400).json({
        message: error.message,
      });
    }

    next(error);
  } finally {
    await session.endSession();
  }
};

// ======================================
// GET CUSTOMER ORDERS
// ======================================

const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    })
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

// ======================================
// GET ALL ORDERS (ADMIN)
// ======================================

const getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("items.product")
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    next(error);
  }
};

// ======================================
// UPDATE ORDER STATUS (ADMIN)
// ======================================

const updateOrderStatus = async (req, res, next) => {
  const session = await mongoose.startSession();

  try {
    const { status } = req.body;
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        message: "Invalid order ID",
      });
    }

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid order status",
      });
    }

    let updatedOrder;

    await session.withTransaction(async () => {
      const order = await Order.findById(id).session(session);

      if (!order) {
        throw new Error("ORDER_NOT_FOUND");
      }

      if (order.status === "Cancelled") {
        throw new Error("CANCELLED_ORDER");
      }

      // Restore stock if admin cancels the order
      if (status === "Cancelled") {
        for (const item of order.items) {
          const result = await Product.updateOne(
            {
              _id: item.product,
              "sizes.size": item.size,
            },
            {
              $inc: {
                "sizes.$.stock": item.quantity,
              },
            },
            {
              session,
            },
          );

          if (result.modifiedCount !== 1) {
            throw new Error(
              `Could not restore stock for ${item.name}, size ${item.size}.`,
            );
          }
        }
      }

      order.status = status;

      await order.save({ session });

      updatedOrder = order;
    });

    const populatedOrder = await Order.findById(updatedOrder._id)
      .populate("user", "name email")
      .populate("items.product");

    res.status(200).json({
      message: "Order status updated successfully!",
      order: populatedOrder,
    });
  } catch (error) {
    if (error.message === "ORDER_NOT_FOUND") {
      return res.status(404).json({
        message: "Order not found",
      });
    }

    if (error.message === "CANCELLED_ORDER") {
      return res.status(400).json({
        message: "A cancelled order cannot be updated again.",
      });
    }

    if (error.message.startsWith("Could not restore stock")) {
      return res.status(400).json({
        message: error.message,
      });
    }

    next(error);
  } finally {
    await session.endSession();
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
};
