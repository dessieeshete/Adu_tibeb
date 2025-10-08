// server/routes/productRoutes.js
const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const { protect, authorize } = require("../middlewares/authMiddleware"); // protect for auth, authorize for roles
const upload = require("../middlewares/uploadMiddleware"); // For image uploads

// Public routes
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.post("/:id/review", protect, productController.addProductReview); // Add review requires login

// Admin routes
router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("image"),
  productController.createProduct
);
router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("image"),
  productController.updateProduct
);
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  productController.deleteProduct
);

module.exports = router;
