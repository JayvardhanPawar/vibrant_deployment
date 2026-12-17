import { useState } from "react";
import { Link } from "react-router-dom";
import { ImageOff } from "lucide-react";

import { API_URL } from "../services/api";
import "./ProductCard.css";

const money = (value) =>
  `₹${Number(value || 0).toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

export default function ProductCard({ product }) {
  // Stores the id that failed, so a reused card retries for a new product.
  const [failedId, setFailedId] = useState(null);

  const showImage = product.image_type && failedId !== product.id;
  const price = Number(product.price || 0);
  const mrp = Number(product.mrp || 0);
  const discounted = mrp > price;

  return (
    <article className="pc-card">
      <div className="pc-image">
        {showImage ? (
          <img
            src={`${API_URL}/products/${product.id}/image`}
            alt={product.name}
            loading="lazy"
            onError={() => setFailedId(product.id)}
          />
        ) : (
          <div className="pc-placeholder">
            <ImageOff size={34} />
            <span>Image unavailable</span>
          </div>
        )}
        {discounted && (
          <span className="pc-off">{Math.round((1 - price / mrp) * 100)}% off</span>
        )}
      </div>

      <div className="pc-info">
        <h3 className="pc-name">
          {/* This link stretches over the whole card */}
          <Link to={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="pc-description">{product.description || "No description available"}</p>
        <div className="pc-price">
          <strong>{money(price)}</strong>
          {discounted && <del>{money(mrp)}</del>}
        </div>
      </div>
    </article>
  );
}