
import { useState } from "react";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  paymentMethod: "card",
  cardHolder: "",
  cardNumber: "",
  expiryDate: "",
  cvv: "",
  comment: ""
};

function Checkout({
  cart,
  onClose,
  onClearCart,
  onOrderSuccess,
  onTrackOrder
}) {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [orderInfo, setOrderInfo] = useState(null);

  const total = cart.reduce((sum, item) => {
    const price = Number(
      String(item.price).replace(/\D/g, "")
    );

    return sum + price * item.quantity;
  }, 0);

  const formatPhone = (value) => {
    let digits = value.replace(/\D/g, "");

    if (!digits) return "";

    if (digits.startsWith("8")) {
      digits = "7" + digits.slice(1);
    } else if (!digits.startsWith("7")) {
      digits = "7" + digits;
    }

    digits = digits.slice(0, 11);

    const number = digits.slice(1);
    let formatted = "+7";

    if (number.length > 0) {
      formatted += " (" + number.slice(0, 3);
    }

    if (number.length >= 3) {
      formatted += ")";
    }

    if (number.length > 3) {
      formatted += " " + number.slice(3, 6);
    }

    if (number.length > 6) {
      formatted += "-" + number.slice(6, 8);
    }

    if (number.length > 8) {
      formatted += "-" + number.slice(8, 10);
    }

    return formatted;
  };

  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);

    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const formatExpiry = (value) => {
    const digits = value.replace(/\D/g, "").slice(0, 4);

    if (digits.length <= 2) {
      return digits;
    }

    return digits.slice(0, 2) + "/" + digits.slice(2);
  };

  const isExpired = (value) => {
    if (!/^\d{2}\/\d{2}$/.test(value)) {
      return false;
    }

    const [month, year] = value.split("/").map(Number);

    if (month < 1 || month > 12) {
      return false;
    }

    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth() + 1;

    const fullYear = 2000 + year;

    return (
      fullYear < currentYear ||
      (fullYear === currentYear && month < currentMonth)
    );
  };

  const expiryError = () => {
    const value = formData.expiryDate;

    if (!value) return "";

    const digits = value.replace(/\D/g, "");

    if (digits.length >= 2) {
      const month = Number(digits.slice(0, 2));

      if (month < 1 || month > 12) {
        return "Invalid month!";
      }
    }

    if (digits.length === 4 && isExpired(value)) {
      return "Card has expired!";
    }

    return "";
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    let nextValue = value;

    if (name === "phone") {
      nextValue = formatPhone(value);
    }

    if (name === "cardNumber") {
      nextValue = formatCardNumber(value);
    }

    if (name === "expiryDate") {
      nextValue = formatExpiry(value);
    }

    if (name === "cvv") {
      nextValue = value.replace(/\D/g, "").slice(0, 3);
    }

    setFormData((current) => ({
      ...current,
      [name]: nextValue
    }));

    setErrors((current) => ({
      ...current,
      [name]: ""
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email.";
    }

    const phoneDigits = formData.phone.replace(/\D/g, "");

    if (!formData.phone) {
      newErrors.phone = "Phone number is required.";
    } else if (!/^7\d{10}$/.test(phoneDigits)) {
      newErrors.phone =
        "Enter a valid Kazakhstan phone number.";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required.";
    }

    if (formData.paymentMethod === "card") {
      if (!formData.cardHolder.trim()) {
        newErrors.cardHolder =
          "Cardholder name is required.";
      }

      const cardDigits = formData.cardNumber.replace(/\D/g, "");

      if (!cardDigits) {
        newErrors.cardNumber = "Card number is required.";
      } else if (cardDigits.length !== 16) {
        newErrors.cardNumber =
          "Card number must contain 16 digits.";
      }

      if (!formData.expiryDate) {
        newErrors.expiryDate = "Expiry date is required.";
      } else if (
        !/^(0[1-9]|1[0-2])\/\d{2}$/.test(formData.expiryDate)
      ) {
        newErrors.expiryDate =
          "Enter a valid date (MM/YY).";
      } else if (isExpired(formData.expiryDate)) {
        newErrors.expiryDate = "Card has expired!";
      }

      if (!formData.cvv) {
        newErrors.cvv = "CVV is required.";
      } else if (!/^\d{3}$/.test(formData.cvv)) {
        newErrors.cvv = "CVV must contain 3 digits.";
      }
    }

    if (cart.length === 0) {
      newErrors.cart = "Your shopping cart is empty.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      setSuccessMessage("");
      return;
    }

    const createdAt = new Date().toISOString();

    const orderId =
      "CSP-" + crypto.randomUUID().toUpperCase();

    const completedOrder = {
      id: orderId,
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      city: formData.city,
      paymentMethod: formData.paymentMethod,
      products: [...cart],
      total,
      createdAt,
      status: "Processing",
      history: [
        {
          status: "Processing",
          date: createdAt
        }
      ]
    };

    const trackingOrder = {
      id: orderId,
      products: cart.map((item) => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity
      })),
      total,
      createdAt,
      status: "Processing",
      history: [
        {
          status: "Processing",
          date: createdAt
        }
      ]
    };

    try {
      const savedOrders = JSON.parse(
        localStorage.getItem("caspianOrders") || "[]"
      );

      localStorage.setItem(
        "caspianOrders",
        JSON.stringify([...savedOrders, trackingOrder])
      );
    } catch {
      setErrors({
        storage: "Unable to save your order. Please try again."
      });
      return;
    }

    setOrderInfo(completedOrder);
    setSuccessMessage("Order successfully placed!");

    onOrderSuccess();

    setFormData(initialForm);
    setErrors({});
  };

  const resetForm = () => {
    setFormData(initialForm);
    setErrors({});
    setSuccessMessage("");
    setOrderInfo(null);
  };

  return (
    <div className="lab8-overlay">
      <div className="lab8-box">
        <button
          type="button"
          className="lab8-close"
          onClick={onClose}
        >
          ×
        </button>

        <h2 className="lab8-title">Order Checkout</h2>

        {!orderInfo && (
          <form
            className="lab8-form"
            onSubmit={handleSubmit}
          >
            <div className="lab8-field">
              <label>Full Name</label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
              />

              {errors.fullName && (
                <p className="lab8-error">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div className="lab8-field">
              <label>Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />

              {errors.email && (
                <p className="lab8-error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="lab8-field">
              <label>Phone</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+7 (777) 123-45-67"
                maxLength={18}
                inputMode="tel"
              />

              {errors.phone && (
                <p className="lab8-error">
                  {errors.phone}
                </p>
              )}
            </div>

            <div className="lab8-field">
              <label>Delivery Address</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Enter delivery address"
              />

              {errors.address && (
                <p className="lab8-error">
                  {errors.address}
                </p>
              )}
            </div>

            <div className="lab8-field">
              <label>City</label>
              <input
                type="text"
                name="city"
                value={formData.city}
                onChange={handleChange}
                placeholder="Enter city"
              />

              {errors.city && (
                <p className="lab8-error">
                  {errors.city}
                </p>
              )}
            </div>

            <div className="lab8-field">
              <label>Payment Method</label>

              <div className="lab8-payment">
                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={
                      formData.paymentMethod === "card"
                    }
                    onChange={handleChange}
                  />
                  Bank Card
                </label>

                <label>
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cash"
                    checked={
                      formData.paymentMethod === "cash"
                    }
                    onChange={handleChange}
                  />
                  Cash on Delivery
                </label>
              </div>
            </div>

            {formData.paymentMethod === "card" && (
              <>
                <div className="lab8-field">
                  <label>Cardholder Name</label>
                  <input
                    type="text"
                    name="cardHolder"
                    value={formData.cardHolder}
                    onChange={handleChange}
                    placeholder="Name on card"
                  />

                  {errors.cardHolder && (
                    <p className="lab8-error">
                      {errors.cardHolder}
                    </p>
                  )}
                </div>

                <div className="lab8-field">
                  <label>Card Number</label>
                  <input
                    type="text"
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={handleChange}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    inputMode="numeric"
                  />

                  {errors.cardNumber && (
                    <p className="lab8-error">
                      {errors.cardNumber}
                    </p>
                  )}
                </div>

                <div className="lab8-card-row">
                  <div className="lab8-field">
                    <label>Expiry Date</label>
                    <input
                      type="text"
                      name="expiryDate"
                      value={formData.expiryDate}
                      onChange={handleChange}
                      placeholder="MM/YY"
                      maxLength={5}
                      inputMode="numeric"
                    />

                    {(expiryError() ||
                      errors.expiryDate) && (
                      <p className="lab8-error">
                        {expiryError() ||
                          errors.expiryDate}
                      </p>
                    )}
                  </div>

                  <div className="lab8-field">
                    <label>CVV</label>
                    <input
                      type="password"
                      name="cvv"
                      value={formData.cvv}
                      onChange={handleChange}
                      placeholder="123"
                      maxLength={3}
                      inputMode="numeric"
                    />

                    {errors.cvv && (
                      <p className="lab8-error">
                        {errors.cvv}
                      </p>
                    )}
                  </div>
                </div>
              </>
            )}

            <div className="lab8-field">
              <label>Comment</label>
              <textarea
                name="comment"
                value={formData.comment}
                onChange={handleChange}
                placeholder="Comment for your order"
              />
            </div>

            {errors.cart && (
              <p className="lab8-error">
                {errors.cart}
              </p>
            )}

            {errors.storage && (
              <p className="lab8-error">
                {errors.storage}
              </p>
            )}

            <div className="lab8-total">
              Total: {total.toLocaleString()} ₸
            </div>

            <div className="lab8-buttons">
              <button
                type="submit"
                className="lab8-place"
              >
                Place Order
              </button>

              <button
                type="button"
                onClick={resetForm}
              >
                Reset Form
              </button>

              <button
                type="button"
                onClick={onClearCart}
              >
                Clear Cart
              </button>
            </div>
          </form>
        )}

        {successMessage && (
          <div className="lab8-success">
            {successMessage}
          </div>
        )}

        {orderInfo && (
          <div className="lab8-order">
            <h2>Your Order</h2>

            <div className="checkout-order-id">
              <p>Order ID</p>
              <h3>{orderInfo.id}</h3>

              <button
                type="button"
                onClick={() =>
                  navigator.clipboard.writeText(
                    orderInfo.id
                  )
                }
              >
                Copy Order ID
              </button>
            </div>

            <p>
              <strong>Status:</strong> Processing
            </p>

            <p>
              <strong>Order Date:</strong>{" "}
              {new Date(
                orderInfo.createdAt
              ).toLocaleString("en-GB")}
            </p>

            <p>
              <strong>Customer:</strong>{" "}
              {orderInfo.fullName}
            </p>

            <p>
              <strong>Email:</strong>{" "}
              {orderInfo.email}
            </p>

            <p>
              <strong>Phone:</strong>{" "}
              {orderInfo.phone}
            </p>

            <p>
              <strong>Delivery Address:</strong>{" "}
              {orderInfo.address}, {orderInfo.city}
            </p>

            <h3>Products</h3>

            {orderInfo.products.map((item) => (
              <p key={item.name}>
                {item.name} × {item.quantity} — {item.price}
              </p>
            ))}

            <p>
              <strong>Total:</strong>{" "}
              {orderInfo.total.toLocaleString()} ₸
            </p>

            <p>
              <strong>Payment:</strong>{" "}
              {orderInfo.paymentMethod === "card"
                ? "Bank Card"
                : "Cash on Delivery"}
            </p>

            <div className="lab8-buttons">
              <button
                type="button"
                className="lab8-place"
                onClick={onTrackOrder}
              >
                Track My Order
              </button>

              <button
                type="button"
                onClick={onClose}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Checkout;
