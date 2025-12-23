const express = require("express");
const checkAdmin = require("../middleware/checkadmin");
const { getUsers } = require("../controler/admin");
const { addProduct, getProducts, getProductById, deleteProduct } = require("../controler/addproduct");
// const Product = require("../modals/addproduct");


const AdminRoute = express.Router();

// Users
AdminRoute.get("/getallusers", checkAdmin, getUsers);

// Add Product
AdminRoute.post("/add", checkAdmin, addProduct);

AdminRoute.get("/products", checkAdmin, getProducts);
AdminRoute.get("/products/:id", checkAdmin, getProductById);
AdminRoute.delete("/products/:id", checkAdmin, deleteProduct);
AdminRoute.get("/debug-products", async (req, res) => {
    try {
        const products = await Product.find({});
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});


// Logout
AdminRoute.post("/logout", (req, res) => {
    res.clearCookie("token");
    res.json({ success: true });
});

module.exports = AdminRoute;
