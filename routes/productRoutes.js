const express = require("express");
const router = express.Router();

const authMiddleware = require("../middlewares/authMiddleware");
const isAdmin = require("../middlewares/adminMiddleware");
const upload = require("../middlewares/uploadMiddleware");

const {
  addProduct,
  getProducts,
  deleteProduct,
  updateProduct
} = require("../controllers/productController");

// ? GET all products (public OR protected - tum decide karo)
router.get("/", getProducts);

// ? POST product (Admin only)
router.post("/", authMiddleware, isAdmin, upload.single("image"), addProduct);

// ? DELETE product (Admin only)
router.delete("/:id", authMiddleware, isAdmin, deleteProduct);

// ? UPDATE product (Admin only)
router.put("/:id", authMiddleware, isAdmin, upload.single("image"), updateProduct);

module.exports = router;