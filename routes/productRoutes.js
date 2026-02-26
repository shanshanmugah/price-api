const express = require("express");
const router = express.Router();

const Product = require("../models/Products");

/* ADD PRODUCT */
router.post("/add", async (req, res) => {
    const product = new Product(req.body);
    const savedProduct = await product.save();
    res.json(savedProduct);
});

/* GET PRODUCTS */
router.get("/", async (req, res) => {
    const products = await Product.find();
    res.json(products);
});
/* BULK INSERT PRODUCTS */
router.post("/bulk", async (req, res) => {
    try {
        const products = await Product.insertMany(req.body);
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
router.put("/:name", async (req, res) => {
    try {
        const updated = await Product.findOneAndUpdate(
            { name: req.params.name },
            {
                price: req.body.price,
                priceUpdatedAt: new Date()
            },
            { new: true }
        );

        if (!updated) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.json(updated);

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;