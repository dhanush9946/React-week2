import React, { useReducer, useState } from "react";

// Step 1: Reducer function
const productReducer = (state, action) => {
  switch (action.type) {
    case "ADD_PRODUCT":
      return [...state, { id: Date.now(), name: action.payload }];
    case "UPDATE_PRODUCT":
      return state.map((p) =>
        p.id === action.payload.id ? { ...p, name: action.payload.name } : p
      );
    case "DELETE_PRODUCT":
      return state.filter((p) => p.id !== action.payload);
    default:
      return state;
  }
};

export default function ProductManager() {
  // Step 2: Initialize reducer
  const [products, dispatch] = useReducer(productReducer, []);

  // State for input fields
  const [newProduct, setNewProduct] = useState("");
  const [editId, setEditId] = useState(null);
  const [editName, setEditName] = useState("");

  // Step 3: Handlers
  const handleAdd = () => {
    if (newProduct.trim() !== "") {
      dispatch({ type: "ADD_PRODUCT", payload: newProduct });
      setNewProduct("");
    }
  };

  const handleUpdate = (id) => {
    if (editName.trim() !== "") {
      dispatch({ type: "UPDATE_PRODUCT", payload: { id, name: editName } });
      setEditId(null);
      setEditName("");
    }
  };

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_PRODUCT", payload: id });
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>🛍 Product Manager (useReducer)</h2>

      {/* Add Product */}
      <input
        type="text"
        placeholder="Enter product name"
        value={newProduct}
        onChange={(e) => setNewProduct(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>

      {/* List of Products */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((product) => (
          <li key={product.id} style={{ marginTop: "10px" }}>
            {editId === product.id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button onClick={() => handleUpdate(product.id)}>Save</button>
                <button onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                {product.name}
                <button
                  onClick={() => {
                    setEditId(product.id);
                    setEditName(product.name);
                  }}
                  style={{ marginLeft: "10px" }}
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={() => handleDelete(product.id)}
                  style={{ marginLeft: "10px" }}
                >
                  ❌ Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
