// routes/orderRoutes.js
const express = require("express");
const router = express.Router();
const { createOrder, getAllOrders } = require("../controler/order");
const auth = require("../middleware/auth");
const checkAdmin = require("../middleware/checkadmin");

// User creates order
router.post("/now", auth, createOrder);

// Admin views all orders
router.get("/all", auth, checkAdmin, getAllOrders);

module.exports = router;
