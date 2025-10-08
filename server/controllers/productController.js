// server/controllers/productController.js
const pool = require("../config/db");
const path = require("path");
const fs = require("fs");

// @desc    Get all products
// @route   GET /api/products
// @access  Public
const getAllProducts = async (req, res) => {
  try {
    const [products] = await pool.execute(`
            SELECT p.*, AVG(pr.rating) AS average_rating
            FROM products p
            LEFT JOIN product_reviews pr ON p.id = pr.product_id
            GROUP BY p.id
        `);
    res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Get single product by ID
// @route   GET /api/products/:id
// @access  Public
const getProductById = async (req, res) => {
  const productId = req.params.id;
  try {
    const [products] = await pool.execute(
      `
            SELECT p.*, AVG(pr.rating) AS average_rating
            FROM products p
            LEFT JOIN product_reviews pr ON p.id = pr.product_id
            WHERE p.id = ?
            GROUP BY p.id
        `,
      [productId]
    );

    if (products.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    res.status(200).json(products[0]);
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Add a product review
// @route   POST /api/products/:id/review
// @access  Private
const addProductReview = async (req, res) => {
  const productId = req.params.id;
  const { rating, comment } = req.body;
  const userId = req.user.id; // From protect middleware

  if (!rating) {
    return res.status(400).json({ message: "Please provide a rating" });
  }
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ message: "Rating must be between 1 and 5" });
  }

  try {
    // Check if product exists
    const [products] = await pool.execute(
      "SELECT id FROM products WHERE id = ?",
      [productId]
    );
    if (products.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Check if user already reviewed this product
    const [existingReview] = await pool.execute(
      "SELECT id FROM product_reviews WHERE product_id = ? AND user_id = ?",
      [productId, userId]
    );
    if (existingReview.length > 0) {
      return res
        .status(400)
        .json({ message: "You have already reviewed this product" });
    }

    const [result] = await pool.execute(
      "INSERT INTO product_reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?)",
      [productId, userId, rating, comment]
    );

    res
      .status(201)
      .json({
        message: "Review added successfully",
        reviewId: result.insertId,
      });
  } catch (error) {
    console.error("Error adding product review:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Create a new product (Admin only)
// @route   POST /api/products
// @access  Private/Admin
const createProduct = async (req, res) => {
  const { name, description, price, discount_price, stock_quantity } = req.body;
  const imageUrl = req.file ? `/uploads/${req.file.filename}` : null; // Path relative to server root

  if (!name || !price || !stock_quantity || !imageUrl) {
    // If image upload is mandatory, include imageUrl in this check
    if (imageUrl === null) {
      // If imageUrl is null, and it's mandatory, respond with specific message
      return res
        .status(400)
        .json({
          message:
            "Please include an image file and all required text fields (name, price, stock_quantity).",
        });
    }
    return res
      .status(400)
      .json({
        message:
          "Please include all required fields: name, price, stock_quantity.",
      });
  }

  try {
    const [result] = await pool.execute(
      "INSERT INTO products (name, description, price, discount_price, image_url, stock_quantity) VALUES (?, ?, ?, ?, ?, ?)",
      [name, description, price, discount_price, imageUrl, stock_quantity]
    );
    res
      .status(201)
      .json({
        message: "Product created successfully",
        productId: result.insertId,
        imageUrl,
      });
  } catch (error) {
    console.error("Error creating product:", error);
    // If file was uploaded but DB insert failed, attempt to delete the file
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Update a product (Admin only)
// @route   PUT /api/products/:id
// @access  Private/Admin
const updateProduct = async (req, res) => {
  const productId = req.params.id;
  const { name, description, price, discount_price, stock_quantity } = req.body;
  const newImageUrl = req.file ? `/uploads/${req.file.filename}` : null;

  try {
    // Get existing product to check for image update
    const [existingProducts] = await pool.execute(
      "SELECT image_url FROM products WHERE id = ?",
      [productId]
    );
    if (existingProducts.length === 0) {
      // If new image was uploaded but product not found, delete it
      if (newImageUrl && req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res.status(404).json({ message: "Product not found" });
    }
    const oldImageUrl = existingProducts[0].image_url;

    let updateQuery =
      "UPDATE products SET name = ?, description = ?, price = ?, discount_price = ?, stock_quantity = ?";
    const queryParams = [
      name,
      description,
      price,
      discount_price,
      stock_quantity,
    ];

    if (newImageUrl) {
      updateQuery += ", image_url = ?";
      queryParams.push(newImageUrl);
    }
    updateQuery += " WHERE id = ?";
    queryParams.push(productId);

    const [result] = await pool.execute(updateQuery, queryParams);

    if (result.affectedRows === 0) {
      // If new image was uploaded but product not updated, delete it
      if (newImageUrl && req.file && fs.existsSync(req.file.path)) {
        fs.unlinkSync(req.file.path);
      }
      return res
        .status(404)
        .json({ message: "Product not found or no changes made" });
    }

    // If a new image was uploaded and product updated, delete the old image
    if (newImageUrl && oldImageUrl) {
      const oldImagePath = path.join(__dirname, "..", oldImageUrl);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }

    res
      .status(200)
      .json({ message: "Product updated successfully", newImageUrl });
  } catch (error) {
    console.error("Error updating product:", error);
    // If file was uploaded but DB update failed, attempt to delete the file
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }
    res.status(500).json({ message: "Server error" });
  }
};

// @desc    Delete a product (Admin only)
// @route   DELETE /api/products/:id
// @access  Private/Admin
const deleteProduct = async (req, res) => {
  const productId = req.params.id;
  try {
    const [products] = await pool.execute(
      "SELECT image_url FROM products WHERE id = ?",
      [productId]
    );
    if (products.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }
    const imageUrl = products[0].image_url;

    const [result] = await pool.execute("DELETE FROM products WHERE id = ?", [
      productId,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Delete the associated image file
    if (imageUrl) {
      const imagePath = path.join(__dirname, "..", imageUrl);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }

    res.status(200).json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error deleting product:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  addProductReview,
  createProduct,
  updateProduct,
  deleteProduct,
};
