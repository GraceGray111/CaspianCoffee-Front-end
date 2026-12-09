function Cart({
    cart,
    onClose,
    onIncrease,
    onDecrease,
    onRemove,
    onCheckout
  }) {
    const total = cart.reduce((sum, item) => {
      const price = Number(item.price.replace(/\D/g, ""));
      return sum + price * item.quantity;
    }, 0);
  
    return (
      <div className="cart-overlay">
        <div className="shopping-cart">
          <button className="cart-close" onClick={onClose}>
            ×
          </button>
  
          <h2>Shopping Cart</h2>
  
          {cart.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.name}>
                    <img src={item.image} alt={item.name} />
  
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.price}</p>
  
                      <div className="quantity-controls">
                        <button onClick={() => onDecrease(item.name)}>
                          −
                        </button>
  
                        <span>Quantity: {item.quantity}</span>
  
                        <button onClick={() => onIncrease(item.name)}>
                          +
                        </button>
                      </div>
  
                      <button
                        className="remove-button"
                        onClick={() => onRemove(item.name)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
  
              <div className="cart-total">
                <strong>
                  Total: {total.toLocaleString()} ₸
                </strong>
              </div>
  
              <button
                className="checkout-button"
                onClick={onCheckout}
              >
                Checkout
              </button>
            </>
          )}
        </div>
      </div>
    );
  }
  
  export default Cart;