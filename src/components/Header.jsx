
function Header({
  cartCount,
  onOpenCart,
  onOpenRegister,
  onOpenLogin,
  currentUser,
  onLogout,
  theme,
  onToggleTheme,
  onOpenTracking,
  onGoHome
}) {
  return (
    <header className="header">
      <div className="logo">
        <span>☀</span>

        <div>
          <strong>Caspian</strong>
          <small>Coffee</small>
        </div>
      </div>

      <nav>
        <a href="#home" onClick={onGoHome}>Home</a>
        <a href="#menu" onClick={onGoHome}>Menu</a>
        <a href="#about" onClick={onGoHome}>About Us</a>
        <a href="#contact" onClick={onGoHome}>Contact</a>

        <button
          className="header-tracking-button"
          onClick={onOpenTracking}
        >
          Order Tracking
        </button>

        <button
          className="theme-button"
          onClick={onToggleTheme}
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button
          className="header-cart-button"
          onClick={onOpenCart}
        >
          🛒 Cart ({cartCount})
        </button>

        {currentUser ? (
          <>
            <span className="user-name">
              Hi, {currentUser.fullName}
            </span>

            <button
              className="header-auth-button"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <button
              className="header-auth-button"
              onClick={onOpenLogin}
            >
              Login
            </button>

            <button
              className="header-auth-button"
              onClick={onOpenRegister}
            >
              Register
            </button>
          </>
        )}
      </nav>
    </header>
  );
}

export default Header;
