function ProductDetails({ product, onClose }) {
    if (!product) {
      return null;
    }
  
    return (
      <div className="modal-overlay">
        <div className="product-details">
          <img
            className="details-image"
            src={product.image}
            alt={product.name}
          />
  
          <div className="details-content">
            <p className="product-category">{product.category}</p>
  
            <h2>{product.name}</h2>
  
            <strong>{product.price}</strong>
  
            <p>{product.fullDescription}</p>
  
            <p>{product.additionalInfo}</p>
  
            <button
              className="close-button"
              onClick={onClose}
              aria-label="Close"
            >
              ×
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  export default ProductDetails;