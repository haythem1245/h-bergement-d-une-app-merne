const express = require("express");
const router = express.Router();
const productController = require("../controllers/ProductController");

// CRUD Routes
router.post("/", productController.createProduct);       // Create
router.get("/", productController.getProducts);          // Read all
router.get("/:id", productController.getProductById);    // Read by id
router.put("/:id", productController.updateProduct);     // Update
router.delete("/:id", productController.deleteProduct);  // Delete

module.exports = router;
