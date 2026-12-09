import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import ProductDetails from "./ProductDetails";

import espresso from "../assets/coffee/Espresso.png";
import americano from "../assets/coffee/Americano.png";
import capuccino from "../assets/coffee/Capuccino.png";
import latte from "../assets/coffee/Latte.png";
import raf from "../assets/coffee/RAF.png";
import icedLatte from "../assets/coffee/Ice Latte.png";
import glace from "../assets/coffee/Glace.png";
import matcha from "../assets/coffee/Matcha.png";
import urbech from "../assets/coffee/Urbech peanut.png";
import coldBrew from "../assets/coffee/Cold Brew.png";

const SALE_DURATION = 30 * 1000;
const saleEnd = new Date(Date.now() + SALE_DURATION).toISOString();

const menu = [
  {
    name: "Espresso",
    price: "790 ₸",
    discount: 30,
    saleEnd,
    description: "A rich and aromatic classic coffee",
    icon: "☕",
    category: "Classic Coffee",
    image: espresso,
    fullDescription:
      "A classic espresso with a rich flavor and aroma. Perfect for those who enjoy the natural taste of coffee.",
    additionalInfo: "Size: 60 ml. Served hot."
  },
  {
    name: "Americano",
    price: "890 ₸",
    discount: 25,
    saleEnd,
    description: "A light and refreshing black coffee",
    icon: "☕",
    category: "Classic Coffee",
    image: americano,
    fullDescription:
      "A light black coffee made with espresso and hot water. It has a smooth taste and pleasant aroma.",
    additionalInfo: "Size: 250 ml. Served hot."
  },
  {
    name: "Capuccino",
    price: "1 490 ₸",
    discount: 20,
    saleEnd,
    description: "Aromatic coffee with soft milk foam",
    icon: "☕",
    category: "Milk Coffee",
    image: capuccino,
    fullDescription:
      "A classic coffee made with espresso, milk, and soft milk foam. It has a smooth and balanced taste.",
    additionalInfo: "Size: 300 ml. Served hot."
  },
  {
    name: "Latte",
    price: "1 590 ₸",
    discount: 15,
    saleEnd,
    description: "A smooth coffee with a delicate milky taste",
    icon: "🥛",
    category: "Milk Coffee",
    image: latte,
    fullDescription:
      "A smooth coffee made with espresso and plenty of milk. It is known for its delicate and milky taste.",
    additionalInfo: "Size: 350 ml. Served hot."
  },
  {
    name: "Raf Coffee",
    price: "2 390 ₸",
    discount: 10,
    saleEnd,
    description: "A creamy, sweet, and smooth coffee",
    icon: "☕",
    category: "Milk Coffee",
    image: raf,
    fullDescription:
      "A smooth and sweet coffee made with espresso and cream. It has a creamy texture and delicate flavor.",
    additionalInfo: "Size: 300 ml. Served hot."
  },
  {
    name: "Ice Latte / Ice Cappuccino",
    price: "1 590 ₸",
    description: "A cold and refreshing coffee with ice",
    icon: "🧊",
    category: "Cold Coffee",
    image: icedLatte,
    fullDescription:
      "A refreshing cold coffee made with espresso, milk, and ice. Perfect for warm days.",
    additionalInfo: "Size: 400 ml. Served cold with ice."
  },
  {
    name: "Glace",
    price: "1 790 ₸",
    description: "Cold coffee served with creamy vanilla ice cream",
    icon: "🍨",
    category: "Cold Coffee",
    image: glace,
    fullDescription:
      "A refreshing coffee drink served with a scoop of vanilla ice cream. It combines rich coffee flavor with a sweet and creamy taste.",
    additionalInfo: "Size: 350 ml. Served cold."
  },
  {
    name: "Matcha",
    price: "1 690 ₸",
    discount: 5,
    saleEnd,
    description: "A smooth and creamy drink made with matcha and milk",
    icon: "🍵",
    category: "Tea & Matcha",
    image: matcha,
    fullDescription:
      "A smooth drink made with matcha green tea and milk. It has a delicate taste and a creamy texture.",
    additionalInfo: "Size: 350 ml. Served hot or cold."
  },
  {
    name: "Urbech",
    price: "1 890 ₸",
    description: "A rich and creamy specialty drink with a nutty flavor",
    icon: "🥜",
    category: "Specialty Drinks",
    image: urbech,
    fullDescription:
      "A creamy specialty drink made with urbech. It has a rich texture and a distinctive nutty flavor.",
    additionalInfo: "Size: 300 ml. Served hot."
  },
  {
    name: "Cold Brew",
    price: "1 590 ₸",
    description: "Smooth cold-brewed coffee with a refreshing taste",
    icon: "🧊",
    category: "Cold Coffee",
    image: coldBrew,
    fullDescription:
      "Coffee brewed slowly with cold water for a smooth and refreshing flavor. It has a rich taste with less bitterness.",
    additionalInfo: "Size: 400 ml. Served cold with ice."
  }
];

function Menu({ onAddToCart, onBuyNow }) {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOption, setSortOption] = useState("");

  const [currentTime, setCurrentTime] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(Date.now());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const [customProducts, setCustomProducts] = useState(() => {
    const savedProducts = localStorage.getItem("customProducts");

    if (!savedProducts) return [];

    try {
      return JSON.parse(savedProducts);
    } catch {
      return [];
    }
  });

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: "",
    category: "Classic Coffee",
    description: ""
  });

  useEffect(() => {
    localStorage.setItem(
      "customProducts",
      JSON.stringify(customProducts)
    );
  }, [customProducts]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setSelectedProduct(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const handleAddProduct = (e) => {
    e.preventDefault();

    if (
      !newProduct.name.trim() ||
      !newProduct.price ||
      !newProduct.description.trim()
    ) {
      return;
    }

    const product = {
      ...newProduct,
      price: `${newProduct.price} ₸`,
      image: espresso,
      icon: "☕",
      fullDescription: newProduct.description,
      additionalInfo: "Custom product"
    };

    setCustomProducts((currentProducts) => [
      ...currentProducts,
      product
    ]);

    setNewProduct({
      name: "",
      price: "",
      category: "Classic Coffee",
      description: ""
    });
  };

  const allProducts = [...menu, ...customProducts];

  const filteredProducts = allProducts.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(debouncedSearch.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const getPrice = (product) => {
    const originalPrice = Number(
      String(product.price).replace(/\D/g, "")
    );

    const isActive =
      product.discount &&
      product.saleEnd &&
      new Date(product.saleEnd).getTime() > currentTime;

    return isActive
      ? Math.round(
          originalPrice * (1 - product.discount / 100)
        )
      : originalPrice;
  };

  const getDiscount = (product) => {
    const isActive =
      product.discount &&
      product.saleEnd &&
      new Date(product.saleEnd).getTime() > currentTime;

    return isActive ? product.discount : 0;
  };

  const sortedProducts = [...filteredProducts];

  if (sortOption === "price-low") {
    sortedProducts.sort(
      (a, b) => getPrice(a) - getPrice(b)
    );
  }

  if (sortOption === "price-high") {
    sortedProducts.sort(
      (a, b) => getPrice(b) - getPrice(a)
    );
  }

  if (sortOption === "discount-high") {
    sortedProducts.sort(
      (a, b) => getDiscount(b) - getDiscount(a)
    );
  }

  if (sortOption === "discount-low") {
    sortedProducts.sort((a, b) => {
      const discountA = getDiscount(a);
      const discountB = getDiscount(b);

      if (discountA === 0 && discountB === 0) return 0;
      if (discountA === 0) return 1;
      if (discountB === 0) return -1;

      return discountA - discountB;
    });
  }

  if (sortOption === "name-az") {
    sortedProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  if (sortOption === "name-za") {
    sortedProducts.sort((a, b) =>
      b.name.localeCompare(a.name)
    );
  }

  return (
    <section className="menu-section" id="menu">
      <div className="section-title">
        <p>OUR MENU</p>

        <h2>Choose Your Favorite Coffee</h2>

        <span>
          Warmth and a special seaside atmosphere in every cup.
        </span>
      </div>

      <form
        className="add-product-form"
        onSubmit={handleAddProduct}
      >
        <h3>Add New Product</h3>

        <input
          type="text"
          placeholder="Product name"
          value={newProduct.name}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              name: e.target.value
            })
          }
        />

        <input
          type="number"
          placeholder="Price"
          min="1"
          value={newProduct.price}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              price: e.target.value
            })
          }
        />

        <select
          value={newProduct.category}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              category: e.target.value
            })
          }
        >
          <option value="Classic Coffee">Classic Coffee</option>
          <option value="Milk Coffee">Milk Coffee</option>
          <option value="Cold Coffee">Cold Coffee</option>
          <option value="Tea & Matcha">Tea & Matcha</option>
          <option value="Specialty Drinks">
            Specialty Drinks
          </option>
        </select>

        <input
          type="text"
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) =>
            setNewProduct({
              ...newProduct,
              description: e.target.value
            })
          }
        />

        <button type="submit">Add Product</button>
      </form>

      <div className="catalog-controls">
        <div className="search-box">
          <span className="search-icon">🔍</span>

          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          value={selectedCategory}
          onChange={(e) =>
            setSelectedCategory(e.target.value)
          }
        >
          <option value="All">All Categories</option>
          <option value="Classic Coffee">Classic Coffee</option>
          <option value="Milk Coffee">Milk Coffee</option>
          <option value="Cold Coffee">Cold Coffee</option>
          <option value="Tea & Matcha">Tea & Matcha</option>
          <option value="Specialty Drinks">
            Specialty Drinks
          </option>
        </select>

        <select
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="price-low">Price: Low → High</option>
          <option value="price-high">Price: High → Low</option>
          <option value="discount-high">
            Discount: High → Low
          </option>
          <option value="discount-low">
            Discount: Low → High
          </option>
          <option value="name-az">Name: A → Z</option>
          <option value="name-za">Name: Z → A</option>
        </select>

        <button
          type="button"
          className="reset-button"
          onClick={() => {
            setSearchQuery("");
            setDebouncedSearch("");
            setSelectedCategory("All");
            setSortOption("");
          }}
        >
          Reset
        </button>
      </div>

      <div className="menu-grid">
        {sortedProducts.length === 0 && (
          <p className="no-products">
            No products found.
          </p>
        )}

        {sortedProducts.map((item, index) => (
          <ProductCard
            key={`${item.name}-${index}`}
            product={item}
            onViewDetails={setSelectedProduct}
            onAddToCart={onAddToCart}
            onBuyNow={onBuyNow}
          />
        ))}
      </div>

      {selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
}

export default Menu;