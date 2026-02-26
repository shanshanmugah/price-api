require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const productRoutes = require("./routes/productRoutes");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* MongoDB Connection */
mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log(err));

/* Routes */
app.use("/products", productRoutes);

/* Test API */
app.get("/", (req, res) => {
    res.send("API Running Successfully");
});

/* Server */
app.listen(process.env.PORT, () =>
    console.log(`🚀 Server running on ${process.env.PORT}`)
);