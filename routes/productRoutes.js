const express = require("express");
const router = express.Router();
const isAdmin = require("../middlewares/adminMiddleware");

const authMiddleware = require("../middlewares/authMiddleware");
const upload = require("../middlewares/uploadMiddleware");

const {
  addProduct,
  getProducts,
  deleteProduct
} = require("../controllers/productController");

// GET all products
router.get("/", getProducts);

//  POST product (ONLY THIS ONE)
router.post("/", authMiddleware, isAdmin, upload.single("image"), addProduct);

//  DELETE product
router.delete("/:id", authMiddleware, isAdmin, deleteProduct);

module.exports = router;  

const { updateProduct } = require("../controllers/productController");

router.put(
  "/:id",
  authMiddleware,
  upload.single("image"),
  updateProduct
);