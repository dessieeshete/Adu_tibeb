import React, { useState } from "react";
import styles from "./Admin.module.css"; // Shared styles for admin pages

const ManageProducts = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Traditional Kemis",
      price: 1200,
      stock: 10,
      discount: 0,
      imageUrl: "https://via.placeholder.com/50?text=P1",
    },
    {
      id: 2,
      name: "Modern Habesha Dress",
      price: 1500,
      stock: 5,
      discount: 100,
      imageUrl: "https://via.placeholder.com/50?text=P2",
    },
    {
      id: 3,
      name: "Men's Habesha Shirt",
      price: 800,
      stock: 20,
      discount: 0,
      imageUrl: "https://via.placeholder.com/50?text=P3",
    },
  ]);
  const [newProduct, setNewProduct] = useState({
    name: "",
    description: "",
    price: "",
    discount: "",
    stock_quantity: "",
    image: null,
  });
  const [editingProduct, setEditingProduct] = useState(null); // Product being edited

  const handleNewProductChange = (e) => {
    const { name, value, files } = e.target;
    setNewProduct((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    // In a real app: upload image, then send product data to backend
    const productId =
      products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    const productToAdd = {
      ...newProduct,
      id: productId,
      imageUrl: newProduct.image
        ? URL.createObjectURL(newProduct.image)
        : "https://via.placeholder.com/50?text=New",
    };
    setProducts((prev) => [...prev, productToAdd]);
    setNewProduct({
      name: "",
      description: "",
      price: "",
      discount: "",
      stock_quantity: "",
      image: null,
    });
    alert("Product added (placeholder)!");
  };

  const handleEditClick = (product) => {
    setEditingProduct({ ...product, image: null }); // Don't pre-fill image input
  };

  const handleEditChange = (e) => {
    const { name, value, files } = e.target;
    setEditingProduct((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    // In a real app: handle image update, send data to backend
    setProducts(
      products.map((p) =>
        p.id === editingProduct.id
          ? {
              ...editingProduct,
              imageUrl: editingProduct.image
                ? URL.createObjectURL(editingProduct.image)
                : editingProduct.imageUrl,
            }
          : p
      )
    );
    setEditingProduct(null);
    alert("Product updated (placeholder)!");
  };

  const handleDeleteProduct = (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setProducts(products.filter((p) => p.id !== id));
      alert("Product deleted (placeholder)!");
      // In a real app: send delete request to backend
    }
  };

  return (
    <div className={styles.adminPage}>
      <h1>Manage Products</h1>

      <section className={styles.adminSection}>
        <h2>{editingProduct ? "Edit Product" : "Add New Product"}</h2>
        <form
          onSubmit={editingProduct ? handleUpdateProduct : handleAddProduct}
          className={styles.adminForm}
        >
          <div className={styles.formGroup}>
            <label>Name</label>
            <input
              type="text"
              name="name"
              value={editingProduct ? editingProduct.name : newProduct.name}
              onChange={
                editingProduct ? handleEditChange : handleNewProductChange
              }
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label>Description</label>
            <textarea
              name="description"
              value={
                editingProduct
                  ? editingProduct.description
                  : newProduct.description
              }
              onChange={
                editingProduct ? handleEditChange : handleNewProductChange
              }
            ></textarea>
          </div>
          <div className={styles.formGroup}>
            <label>Price (ETB)</label>
            <input
              type="number"
              name="price"
              value={editingProduct ? editingProduct.price : newProduct.price}
              onChange={
                editingProduct ? handleEditChange : handleNewProductChange
              }
              required
              step="0.01"
            />
          </div>
          <div className={styles.formGroup}>
            <label>Discount Price (Optional)</label>
            <input
              type="number"
              name="discount"
              value={
                editingProduct ? editingProduct.discount : newProduct.discount
              }
              onChange={
                editingProduct ? handleEditChange : handleNewProductChange
              }
              step="0.01"
            />
          </div>
          <div className={styles.formGroup}>
            <label>Stock Quantity</label>
            <input
              type="number"
              name="stock_quantity"
              value={
                editingProduct
                  ? editingProduct.stock
                  : newProduct.stock_quantity
              }
              onChange={
                editingProduct ? handleEditChange : handleNewProductChange
              }
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label>Product Image</label>
            <input
              type="file"
              name="image"
              onChange={
                editingProduct ? handleEditChange : handleNewProductChange
              }
            />
            {editingProduct &&
              editingProduct.imageUrl &&
              !editingProduct.image && (
                <img
                  src={editingProduct.imageUrl}
                  alt="Current Product"
                  className={styles.currentProductImage}
                />
              )}
            {/* If no current image and adding, or if new image selected, preview here */}
            {newProduct.image && !editingProduct && (
              <img
                src={URL.createObjectURL(newProduct.image)}
                alt="New Product Preview"
                className={styles.currentProductImage}
              />
            )}
          </div>
          <button type="submit" className={styles.adminButton}>
            {editingProduct ? "Update Product" : "Add Product"}
          </button>
          {editingProduct && (
            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              className={styles.cancelButton}
            >
              Cancel Edit
            </button>
          )}
        </form>
      </section>

      <section className={styles.adminSection}>
        <h2>Existing Products</h2>
        <table className={styles.dataTable}>
          <thead>
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Discount</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className={styles.tableImage}
                  />
                </td>
                <td>{product.name}</td>
                <td>ETB {product.price.toFixed(2)}</td>
                <td>{product.stock}</td>
                <td>
                  {product.discount > 0
                    ? `ETB ${product.discount.toFixed(2)}`
                    : "N/A"}
                </td>
                <td>
                  <button
                    onClick={() => handleEditClick(product)}
                    className={styles.actionButton}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDeleteProduct(product.id)}
                    className={styles.deleteButton}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default ManageProducts;
