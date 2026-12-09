import { useEffect, useState } from "react";

function ProductCard({
  product,
  onViewDetails,
  onAddToCart,
  onBuyNow
}) {
  const calculateTimeLeft = () => {
    if (!product.saleEnd) return 0;

    return Math.max(
      0,
      new Date(product.saleEnd).getTime() - Date.now()
    );
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  useEffect(() => {
    if (!product.saleEnd) return;

    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, [product.saleEnd]);

  const hasSale = Boolean(product.discount && product.saleEnd);
  const saleActive = hasSale && timeLeft > 0;
  const saleExpired = hasSale && timeLeft === 0;

  const originalPrice = Number(
    String(product.price).replace(/\D/g, "")
  );

  const discountedPrice = saleActive
    ? Math.round(originalPrice * (1 - product.discount / 100))
    : originalPrice;

  const displayProduct = {
    ...product,
    price: `${discountedPrice.toLocaleString("ru-RU")} ₸`
  };

  const seconds = Math.floor(timeLeft / 1000);

  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const formatTime = (value) =>
    String(value).padStart(2, "0");

  return (
    <article className="coffee-card">
      <div style={{ position: "relative" }}>
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
        />

        {saleActive && (
          <span
            style={{
              position: "absolute",
              top: 12,
              right: 12,
              background: "#b64a35",
              color: "white",
              padding: "7px 12px",
              borderRadius: 20,
              fontWeight: "bold"
            }}
          >
            -{product.discount}%
          </span>
        )}
      </div>

      <div>
        <p className="product-category">
          {product.category}
        </p>

        <h3>{product.name}</h3>
        <p>{product.description}</p>
      </div>

      <div>
        {saleActive ? (
          <>
            <span
              style={{
                textDecoration: "line-through",
                color: "#999",
                marginRight: 10
              }}
            >
              {product.price}
            </span>

            <strong
              style={{
                color: "#b64a35",
                fontSize: 20
              }}
            >
              {displayProduct.price}
            </strong>
          </>
        ) : (
          <strong>{product.price}</strong>
        )}
      </div>

      {saleActive && (
        <div
          style={{
            background: "#f5eee6",
            color: "#513726",
            padding: 12,
            borderRadius: 10,
            textAlign: "center"
          }}
        >
          <strong>SALE ENDS IN</strong>

          <p style={{ margin: "8px 0 0", fontWeight: "bold" }}>
            {formatTime(days)}d :{" "}
            {formatTime(hours)}h :{" "}
            {formatTime(minutes)}m :{" "}
            {formatTime(remainingSeconds)}s
          </p>
        </div>
      )}

      {saleExpired && (
        <p
          style={{
            color: "#b64a35",
            fontWeight: "bold",
            textAlign: "center"
          }}
        >
          Sale Expired
        </p>
      )}

      <div className="product-actions">
        <button
          className="product-button"
          onClick={() => onViewDetails(displayProduct)}
        >
          View Details
        </button>

        <button
          className="cart-button"
          onClick={() => onAddToCart(displayProduct)}
        >
          Add to Cart
        </button>

        <button
          className="buy-button"
          onClick={() => onBuyNow(displayProduct)}
        >
          Buy Now
        </button>
      </div>
    </article>
  );
}

export default ProductCard;