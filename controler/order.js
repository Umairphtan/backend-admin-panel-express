// controllers/orderController.js
const Order = require("../modals/order");

// User create order
exports.createOrder = async (req, res) => {
    try {
        const { products, totalPrice } = req.body;
        const order = new Order({
            userId: req.user._id, // assuming user auth middleware adds req.user
            products,
            totalPrice,
        });

        await order.save();
        res.status(201).json({ success: true, order });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin get all orders
exports.getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find().populate("userId", "name email").populate("products.productId", "name price");
        res.status(200).json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
