
import { useEffect, useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cart from "./components/Cart";
import Register from "./components/Register";
import Login from "./components/Login";
import Checkout from "./components/Checkout";
import OrderTracking from "./components/OrderTracking";

function CartNotification({ notice, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onDismiss(notice.id);
    }, 2000);

    return () => clearTimeout(timer);
  }, [notice.id]);

  return (
    <div
      style={{
        background: "#fffaf5",
        color: "#4b2e20",
        border: "1px solid #d7c3b1",
        borderLeft: "5px solid #6f8c57",
        borderRadius: 12,
        padding: "14px 18px",
        boxShadow: "0 6px 20px rgba(0,0,0,0.16)",
        fontSize: 14
      }}
    >
      <strong>✓ Added to Cart!</strong>
      <div style={{ marginTop: 5 }}>
        {notice.name}
      </div>
      <div style={{ marginTop: 4, opacity: 0.8 }}>
        Quantity in cart: {notice.quantity}
      </div>
    </div>
  );
}

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const [registeredUser, setRegisteredUser] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState([]);
  const [currentPage, setCurrentPage] = useState("home");

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  const demoUser = {
    fullName: "Demo User",
    email: "demo@caspian.com",
    password: "coffee123"
  };

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const dismissNotification = (id) => {
    setNotifications((current) =>
      current.filter((notice) => notice.id !== id)
    );
  };

  const addToCart = (product) => {
    const existing = cart.find(
      (item) => item.name === product.name
    );

    const quantity = existing
      ? existing.quantity + 1
      : 1;

    setCart((currentCart) => {
      const existingProduct = currentCart.find(
        (item) => item.name === product.name
      );

      if (existingProduct) {
        return currentCart.map((item) =>
          item.name === product.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...currentCart,
        { ...product, quantity: 1 }
      ];
    });

    setNotifications((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        name: product.name,
        quantity
      }
    ]);
  };

  const buyNow = (product) => {
    addToCart(product);
    setIsCartOpen(true);
  };

  const handleRegister = (user) => {
    setRegisteredUser(user);
    setIsRegisterOpen(false);
    setIsLoginOpen(true);
    alert("Registration successful!");
  };

  const handleLogin = (email, password, setError) => {
    if (
      email === demoUser.email &&
      password === demoUser.password
    ) {
      setCurrentUser(demoUser);
      setIsLoginOpen(false);
      alert("Login successful!");
      return;
    }

    if (
      registeredUser &&
      registeredUser.email === email &&
      registeredUser.password === password
    ) {
      setCurrentUser(registeredUser);
      setIsLoginOpen(false);
      alert("Login successful!");
      return;
    }

    setError("Incorrect email or password.");
  };

  const increaseQuantity = (productName) => {
    setCart((current) =>
      current.map((item) =>
        item.name === productName
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (productName) => {
    setCart((current) =>
      current.map((item) =>
        item.name === productName && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const removeFromCart = (productName) => {
    setCart((current) =>
      current.filter((item) => item.name !== productName)
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  const handleCheckout = () => {
    if (cart.length === 0) return;

    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  const handleOrderSuccess = () => {
    setCart([]);
  };

  const openTracking = () => {
    setCurrentPage("tracking");
    setIsCartOpen(false);
    setIsCheckoutOpen(false);
    window.scrollTo(0, 0);
  };

  const goHome = () => {
    setCurrentPage("home");

    requestAnimationFrame(() => {
      const section = document.getElementById(
        window.location.hash.slice(1) || "home"
      );

      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      } else {
        window.scrollTo(0, 0);
      }
    });
  };

  return (
    <>
      <Header
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        currentUser={currentUser}
        onOpenRegister={() => {
          setIsLoginOpen(false);
          setIsRegisterOpen(true);
        }}
        onOpenLogin={() => {
          setIsRegisterOpen(false);
          setIsLoginOpen(true);
        }}
        onLogout={handleLogout}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenTracking={openTracking}
        onGoHome={goHome}
      />

      <div hidden={currentPage !== "home"}>
        <Hero />

        <Menu
          onAddToCart={addToCart}
          onBuyNow={buyNow}
        />

        <About />
        <Contact />
      </div>

      {currentPage === "tracking" && (
        <OrderTracking
          onBack={() => {
            setCurrentPage("home");
            window.scrollTo(0, 0);
          }}
        />
      )}

      {notifications.length > 0 && (
        <div
          aria-live="polite"
          style={{
            position: "fixed",
            top: 85,
            right: 20,
            zIndex: 999999,
            width: 280,
            maxWidth: "calc(100vw - 40px)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            pointerEvents: "none"
          }}
        >
          {notifications.map((notice) => (
            <CartNotification
              key={notice.id}
              notice={notice}
              onDismiss={dismissNotification}
            />
          ))}
        </div>
      )}

      {isCartOpen && (
        <Cart
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onIncrease={increaseQuantity}
          onDecrease={decreaseQuantity}
          onRemove={removeFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {isCheckoutOpen && (
        <Checkout
          cart={cart}
          onClose={() => setIsCheckoutOpen(false)}
          onClearCart={clearCart}
          onOrderSuccess={handleOrderSuccess}
          onTrackOrder={openTracking}
        />
      )}

      {isRegisterOpen && (
        <Register
          onRegister={handleRegister}
          onClose={() => setIsRegisterOpen(false)}
          onShowLogin={() => {
            setIsRegisterOpen(false);
            setIsLoginOpen(true);
          }}
        />
      )}

      {isLoginOpen && (
        <Login
          onLogin={handleLogin}
          onClose={() => setIsLoginOpen(false)}
          onShowRegister={() => {
            setIsLoginOpen(false);
            setIsRegisterOpen(true);
          }}
        />
      )}

      <Footer />
    </>
  );
}

export default App;
