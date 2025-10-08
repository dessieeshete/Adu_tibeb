// server/controllers/cartController.js
const pool = require('../config/db');

// @desc    Get user's cart items
// @route   GET /api/cart
// @access  Private
const getCart = async (req, res) => {
    const userId = req.user.id;
    try {
        const [cartItems] = await pool.execute(`
            SELECT ci.*, p.name, p.price, p.image_url
            FROM cart_items ci
            JOIN products p ON ci.product_id = p.id
            WHERE ci.user_id = ?
        `, [userId]);
        res.status(200).json(cartItems);
    } catch (error) {
        console.error('Error fetching cart items:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Add item to cart or update quantity if exists
// @route   POST /api/cart
// @access  Private
const addToCart = async (req, res) => {
    const userId = req.user.id;
    const { productId, quantity, size_shoulder_to_shoulder, size_shoulder_to_waist, size_waist_to_leg, size_around_waist, size_around_breast } = req.body;

    if (!productId || !quantity || quantity <= 0) {
        return res.status(400).json({ message: 'Invalid product ID or quantity' });
    }

    try {
        // Check if product exists and is in stock
        const [products] = await pool.execute('SELECT stock_quantity FROM products WHERE id = ?', [productId]);
        if (products.length === 0) {
            return res.status(404).json({ message: 'Product not found' });
        }
        const productStock = products[0].stock_quantity;
        if (productStock < quantity) {
            return res.status(400).json({ message: `Not enough stock for ${quantity} items. Available: ${productStock}` });
        }

        // Check if item with exact size already exists in cart for this user
        const [existingItem] = await pool.execute(
            `SELECT id, quantity FROM cart_items
             WHERE user_id = ? AND product_id = ?
             AND (size_shoulder_to_shoulder = ? OR (size_shoulder_to_shoulder IS NULL AND ? IS NULL))
             AND (size_shoulder_to_waist = ? OR (size_shoulder_to_waist IS NULL AND ? IS NULL))
             AND (size_waist_to_leg = ? OR (size_waist_to_leg IS NULL AND ? IS NULL))
             AND (size_around_waist = ? OR (size_around_waist IS NULL AND ? IS NULL))
             AND (size_around_breast = ? OR (size_around_breast IS NULL AND ? IS NULL))`,
            [
                userId, productId,
                size_shoulder_to_shoulder, size_shoulder_to_shoulder,
                size_shoulder_to_waist, size_shoulder_to_waist,
                size_waist_to_leg, size_waist_to_leg,
                size_around_waist, size_around_waist,
                size_around_breast, size_around_breast
            ]
        );

        if (existingItem.length > 0) {
            // Update quantity of existing item
            const newQuantity = existingItem[0].quantity + quantity;
            if (productStock < newQuantity) {
                 return res.status(400).json({ message: `Not enough stock to add more. Current in cart: ${existingItem[0].quantity}, Available: ${productStock}` });
            }
            await pool.execute('UPDATE cart_items SET quantity = ? WHERE id = ?', [newQuantity, existingItem[0].id]);
            res.status(200).json({ message: 'Cart item quantity updated' });
        } else {
            // Add new item to cart
            const [result] = await pool.execute(
                `INSERT INTO cart_items (user_id, product_id, quantity, size_shoulder_to_shoulder, size_shoulder_to_waist, size_waist_to_leg, size_around_waist, size_around_breast)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [userId, productId, quantity, size_shoulder_to_shoulder, size_shoulder_to_waist, size_waist_to_leg, size_around_waist, size_around_breast]
            );
            res.status(201).json({ message: 'Item added to cart', cartItemId: result.insertId });
        }
    } catch (error) {
        console.error('Error adding/updating cart item:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Update quantity of an item in cart
// @route   PUT /api/cart/:id
// @access  Private
const updateCartItemQuantity = async (req, res) => {
    const cartItemId = req.params.id;
    const { quantity } = req.body;
    const userId = req.user.id;

    if (!quantity || quantity <= 0) {
        return res.status(400).json({ message: 'Quantity must be a positive number' });
    }

    try {
        const [cartItems] = await pool.execute('SELECT product_id FROM cart_items WHERE id = ? AND user_id = ?', [cartItemId, userId]);
        if (cartItems.length === 0) {
            return res.status(404).json({ message: 'Cart item not found' });
        }

        const productId = cartItems[0].product_id;
        const [products] = await pool.execute('SELECT stock_quantity FROM products WHERE id = ?', [productId]);
        const productStock = products[0].stock_quantity;

        if (productStock < quantity) {
            return res.status(400).json({ message: `Not enough stock for ${quantity} items. Available: ${productStock}` });
        }

        const [result] = await pool.execute('UPDATE cart_items SET quantity = ? WHERE id = ? AND user_id = ?', [quantity, cartItemId, userId]);
        if (result.affectedRows === 0) {
            return res.status(404).json({ message: 'Cart item not found or not owned by user' });
        }
        res.status(200).json({ message: 'Cart item quantity updated' });
    } catch (error) {
        console.error('Error updating cart item quantity:', error);
        res.status(500).json({ message: 'Server error' });
    }
};

// @desc    Remove item from cart
// @route   DELETE /api/cart/:id
// @access  Private
const removeCartItem = async (req, res) => {
    const cartItemId = req.params.id;
    const userId = req.user.id;
    try {
                const [result] = await pool.execute('DELETE FROM cart_items WHERE id = ? AND user_id = ?', [cartItemId, userId]);
                if (result.affectedRows === 0) {
                    return res.status(404).json({ message: 'Cart item not found or not owned by user' });
                }
                res.status(200).json({ message: 'Cart item removed' });
            } catch (error) {
                console.error('Error removing cart item:', error);
                res.status(500).json({ message: 'Server error' });
            }
        };