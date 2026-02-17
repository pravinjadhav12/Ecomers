import axios from "axios";
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom"; // ✅ useNavigate
import { useCart } from "./CartContext";

function ProductDetails() {
  const { productId } = useParams();
  const { addToCart } = useCart(); 
  const navigate = useNavigate(); // ✅ must be at top level of component

  const [product, setProduct] = useState(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const resp = await axios.get(
          `https://fakestoreapi.com/products/${productId}`
        );
        setProduct(resp.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProductDetails();
  }, [productId]);

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.image
    });
    alert(`${product.title} added to cart!`);
    navigate("/cart");
  };
  
  if (!product) return <div>Loading product...</div>;

  return (
    <div className="container mt-4">
      <h3>{product.title}</h3>
      <img
        src={product.image}
        alt={product.title}
        style={{ width: "200px" }}
      />
      <p>{product.description}</p>
      <p>
        <strong>${product.price}</strong>
      </p>
      <button
        className="btn btn-success"
        onClick={handleAddToCart} // ✅ call handler directly
      >
        🛒 Add to Cart
      </button>
    </div>
  );
}

export default ProductDetails;
