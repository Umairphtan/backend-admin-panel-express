const productmodel = require("../modals/addproduct")
const Product = require("../modals/addproduct");
const addProduct = async (req, res) => {

    try {

        const { title, desc, price, category } = req.body;

        if (!title || !desc || !price || !category) {
            return res.status(400).json({ message: "All fields required" });
        }

        const newProduct = await Product.create({
            title,
            desc,
            price,
            category,
        });

        res.status(201).json({
            message: "Product Added Successfully",
            product: newProduct,
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};



const getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.json({ success: true, products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        res.status(200).json({
            success: true,
            data: product,
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted",
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};



module.exports = {
    addProduct,
    getProducts,
    getProductById,
    deleteProduct,
};
