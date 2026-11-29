import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import { Category_Product_Context } from "../../context/Context";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import { getAvailableStock, getMinimumQuantity } from "../../data/cartQuantity";
import "./ProductSection.css";

const formatPrice = (value) => `$${Number(value).toFixed(2)}`;

function ProductSectionCard({
  product,
  isActive = false,
}) {
  const { handleAddToCart, isProductInCart, favoriteProducts, toggleFavorite } =
    useContext(Category_Product_Context);
  const navigate = useNavigate();
  const { id, title, price, rating = 0, thumbnail } = product;
  const productPath = `/shop/${id}`;
  const isInCart = isProductInCart(id);
  const isFavorite = favoriteProducts.includes(id);
  const CartIcon = isInCart ? zaytFieldIcons.shoppingCart : zaytFieldIcons.addToCart;
  const QuickViewIcon = zaytFieldIcons.quickView;
  const WishlistIcon = zaytFieldIcons.addToWishlist;
  const RatingIcon = zaytFieldIcons.ratingStar;

  function handleCartClick() {
    if (isInCart) {
      navigate("/shopping-cart");
      return;
    }
    handleAddToCart(product);
  }

  return (
    <article
      className={`product-section-card d-flex align-items-center ${
        isActive ? "product-section-card--active" : ""
      }`}
    >
      <Link to={productPath} className="product-section-card__media flex-shrink-0">
        <img
          className="product-section-card__image"
          src={thumbnail}
          alt={title}
          loading="lazy"
        />
      </Link>

      <div className="product-section-card__content flex-grow-1">
        <h3 className="product-section-card__title">
          <Link to={productPath}>{title}</Link>
        </h3>

        <div className="product-section-card__meta">
          <p className="product-section-card__price">{formatPrice(price)}</p>
          <div className="product-section-card__rating d-flex align-items-center">
            {Array.from({ length: 5 }, (_, index) => (
              <RatingIcon
                key={`${id}-star-${index}`}
                className={index < Math.floor(rating) ? "is-filled" : "is-empty"}
              />
            ))}
          </div>
        </div>

        <div className="product-section-card__actions align-items-center gap-2">
          <button
            className={`product-section-card__action product-section-card__action--cart${isInCart ? " is-in-cart" : ""}`}
            type="button"
            disabled={!isInCart && getAvailableStock(product) < getMinimumQuantity(product)}
            title={isInCart ? "View cart" : "Add to cart"}
            onClick={handleCartClick}
          >
            <CartIcon />
          </button>
          <Link
            className="product-section-card__action"
            to={productPath}
            title="View product details"
          >
            <QuickViewIcon />
          </Link>
          <button
            className={`product-section-card__action${isFavorite ? " is-favorite" : ""}`}
            type="button"
            title={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
            onClick={() => toggleFavorite(id)}
          >
            <WishlistIcon />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductSectionCard;
