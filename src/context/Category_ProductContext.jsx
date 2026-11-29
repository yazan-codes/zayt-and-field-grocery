import { API_BASE_URL } from "../data/apiBaseUrl";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { toastIcons } from "../data/toastIcons.js";
import { Category_Product_Context } from "./Context";
import { restoreCartItemImages } from "../data/productImages.js";
import { getAvailableStock, getMinimumQuantity, isValidCartQuantity } from "../data/cartQuantity";

function isProductId(id) {
  return typeof id === "string" || typeof id === "number";
}

export default function Category_ProductContext({children}){
  let [products, setProducts] = useState([]);
  let [loading, setLoading] = useState(true);
  let [error, setError] = useState(false);

  useEffect(() => {
    async function fetchProdect() {
      try {
        let response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }
        let data = await response.json();
        setProducts(data);
      } catch (error) {
        setError(true);
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProdect();
  }, []);

  let [categorys, setCategorys] = useState([]);
  let [loadingCategory, setLoadingCategory] = useState(true);
  let [errorCategory, setErrorCategory] = useState(false);

  useEffect(() => {
    async function dataCategory() {
      try {
        let responseDataCategory = await fetch(
          `${API_BASE_URL}/categories`,
        );
        if (!responseDataCategory.ok) {
          throw new Error("Failed to fetch products");
        }
        let data = await responseDataCategory.json();

        setCategorys(data);
      } catch (error) {
        setErrorCategory(true);
        console.log(error);
      } finally {
        setLoadingCategory(false);
      }
    }
    dataCategory();
  }, []);

  // Add to Cart

  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem("cartItems");
      if (!saved) return [];

      const items = JSON.parse(saved);
      if (!Array.isArray(items)) return [];

      const validItems = items.filter((item) =>
        item && isProductId(item.id) &&
        typeof item.title === "string" && Number.isFinite(item.price) &&
        Number.isSafeInteger(item.quantity) && item.quantity > 0
      );
      return validItems.map(restoreCartItemImages);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    } catch {
      // The cart still works in memory when storage is unavailable.
    }
  }, [cartItems]);

  function handleAddToCart(product, count = getMinimumQuantity(product)) {
    if (!Number.isSafeInteger(count) || count < 1) return;

    const existingItem = cartItems.find((item) => item.id === product.id);
    const quantity = (existingItem?.quantity ?? 0) + count;
    if (!isValidCartQuantity(product, quantity)) {
      toast.warn("The requested quantity is unavailable.", {
        toastId: `cart-stock-${product.id}`,
        icon: toastIcons.stockUnavailable,
      });
      return;
    }

    if (existingItem) {
      setCartItems(cartItems.map((item) =>
        item.id === product.id ? { ...item, ...product, quantity } : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }

    const toastId = `cart-added-${product.id}`;
    const message = `Added to cart · Quantity: ${quantity}`;
    if (toast.isActive(toastId)) {
      toast.update(toastId, { render: message, delay: 0 });
    } else {
      toast.success(message, { toastId, icon: toastIcons.cartAdded });
    }
  }

  function isProductInCart(productId) {
    return cartItems.some((item) => item.id === productId);
  }

  function IncreaseQuantity(item) {
    setCartItems((currentItems) =>
      currentItems.map((product) => {
        if (product.id !== item.id) return product;
        const quantity = Math.max(getMinimumQuantity(product), product.quantity + 1);
        return isValidCartQuantity(product, quantity) ? { ...product, quantity } : product;
      }),
    );
  }
  function DecreaseQuantity(item) {
    setCartItems((currentItems) =>
      currentItems.map((product) => {
        if (product.id !== item.id) return product;
        const quantity = Math.min(product.quantity - 1, getAvailableStock(product));
        return isValidCartQuantity(product, quantity) ? { ...product, quantity } : product;
      }),
    );
  }

  function RemoveProductFromCart(product) {
    if (!isProductInCart(product.id)) return;

    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== product.id)
    );
    toast.success("Product removed from your cart.", {
      toastId: `cart-removed-${product.id}`,
      icon: toastIcons.cartRemoved,
    });
  }

  // Add to favorites

  const [favoriteProducts, setFavoriteProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("favoriteProducts");
      if (!saved) return [];

      const ids = JSON.parse(saved);
      if (!Array.isArray(ids)) return [];
      return ids.filter(isProductId);
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("favoriteProducts", JSON.stringify(favoriteProducts));
    } catch {
      // Favorites still work in memory when storage is unavailable.
    }
  }, [favoriteProducts]);

  function toggleFavorite(itemProductId) {
    if (favoriteProducts.includes(itemProductId)) {
      RemoveFromFavorites(itemProductId);
      return;
    }

    setFavoriteProducts((favorites) =>
      favorites.includes(itemProductId) ? favorites : [...favorites, itemProductId]
    );
    notifyWishlistChange(itemProductId, true);
  }

  function RemoveFromFavorites(itemProductId) {
    if (!favoriteProducts.includes(itemProductId)) return;

    setFavoriteProducts((favorites) =>
      favorites.filter((id) => id !== itemProductId),
    );
    notifyWishlistChange(itemProductId, false);
  }

  function notifyWishlistChange(productId, isFavorite) {
    const toastId = `wishlist-${productId}`;
    const message = isFavorite ? "Product added to your wishlist." : "Product removed from your wishlist.";
    const icon = isFavorite ? toastIcons.wishlistAdded : toastIcons.wishlistRemoved;
    if (toast.isActive(toastId)) {
      toast.update(toastId, { render: message, icon, delay: 0 });
    } else {
      toast.success(message, { toastId, icon });
    }
  }
  const wishlistProducts = products.filter((product) =>
    favoriteProducts.includes(product.id),
  );
  // console.log(favoriteProducts);

  return (
    <>
      <Category_Product_Context
        value={{
          products,
          loading,
          error,
          categorys,
          loadingCategory,
          errorCategory,
          cartItems,
          setCartItems,
          handleAddToCart,
          isProductInCart,
          IncreaseQuantity,
          DecreaseQuantity,
          RemoveProductFromCart,
          favoriteProducts,
          toggleFavorite,
          RemoveFromFavorites,
          wishlistProducts,
        }}
      >
        {children}
      </Category_Product_Context>
    </>
  );
}
