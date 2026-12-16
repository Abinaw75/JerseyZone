import Order from "../models/Order.js";
import Product from "../models/Product.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const { items, shippingAddress } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        message: "Your cart is empty",
      });
    }

    const requiredFields = [
      "fullName",
      "phone",
      "address",
      "city",
      "state",
      "postalCode",
    ];

    const missingField = requiredFields.some(
      (field) =>
        typeof shippingAddress?.[field] !== "string" ||
        !shippingAddress[field].trim()
    );

    if (missingField) {
      return res.status(400).json({
        message: "Please provide complete delivery details",
      });
    }

    const orderItems = [];
    let totalAmount = 0;

    for (const item of items) {
      if (
        !item.id ||
        !item.size ||
        !Number.isInteger(item.quantity) ||
        item.quantity < 1 ||
        item.quantity > 10
      ) {
        return res.status(400).json({
          message: "Invalid cart item",
        });
      }

      const product = await Product.findById(item.id);

      if (!product || !product.isActive) {
        return res.status(404).json({
          message: `Product not available: ${item.name || item.id}`,
        });
      }

      if (!product.sizes.includes(item.size)) {
        return res.status(400).json({
          message: `Size ${item.size} is not available for ${product.name}`,
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for ${product.name}`,
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        image: product.image,
        size: item.size,
        quantity: item.quantity,
        price: product.price,
      });

      totalAmount += product.price * item.quantity;
    }

    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      shippingAddress,
      totalAmount,
      paymentMethod: "COD",
      paymentStatus: "Pending",
      deliveryStatus: "Processing",
    });

    res.status(201).json({
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// GET CUSTOMER ORDER HISTORY
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Order history fetched successfully",
      count: orders.length,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};