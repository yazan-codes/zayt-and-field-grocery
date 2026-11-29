import { Link } from "react-router";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import "./ProductCard.css";
import { useContext } from "react";
import { Category_Product_Context } from "../../context/Context";
import { getAvailableStock, getMinimumQuantity } from "../../data/cartQuantity";

const formatPrice = (value) => {
  if (value === undefined || value === null || value === "") return "";
  return `$${Number(value).toFixed(2)}`;
};

function ProductCard({product}) {
  // console.log(product.id)
 let { handleAddToCart, isProductInCart, favoriteProducts, toggleFavorite } =
   useContext(Category_Product_Context);



  const CartIcon = zaytFieldIcons.addToCart;
  const WishlistIcon = zaytFieldIcons.wishlist;
  const QuickViewIcon = zaytFieldIcons.quickView;
  const RatingIcon = zaytFieldIcons.ratingStar;


const {
  id,
  title,
  category,
  thumbnail,
  price,
  rating = 0,
  discountPercentage,
} = product;




const discountedPrice = price - price * (discountPercentage / 100);
  const isInCart = isProductInCart(id);
  const isFavorite = favoriteProducts.includes(id);


  return (
      <article className="product-card h-100">
        <div className="product-card__media">
          {discountPercentage ? (
            <span className="product-card__sale">
              {typeof discountPercentage === "number"
                ? `Sale ${discountPercentage}%`
                : discountPercentage}
            </span>
          ) : null}

          <img
            className="product-card__image"
            src={thumbnail}
            alt=""
            loading="lazy"
          />

          <div
            className={`product-card__actions ${isFavorite ? "active" : ""}`}
          >
            {/*   `${favoriteProducts.includes(product.id) ? "active" : 'Add to'} wishlist` */}
            <button
              className={`product-card__action ${isFavorite ? "active" : ""}`}
              type="button"
              onClick={() => {
                toggleFavorite(id);
              }}
            >
              <WishlistIcon />
            </button>
            <Link
              className="product-card__action"
              to={`/shop/${id}`}
            >
              <QuickViewIcon />
            </Link>
          </div>
        </div>

        <div
          className="product-card__body"
        >
            {category ? (
              <p className="product-card__category">{category}</p>
            ) : null}
            <h3 className="product-card__name">
              <Link to={`/shop/${id}`} className="stretched-link" title={title}>
                {title}
              </Link>
            </h3>

            <div
              className="product-card__price"
            >
              {discountPercentage ? (
                <>
                  <span>{formatPrice(discountedPrice)}</span>
                  <del>{formatPrice(price)}</del>
                </>
              ) : (
                <span>{formatPrice(price)}</span>
              )}
            </div>

            <div
              className="product-card__rating"
            >
              {Array.from({ length: 5 }, (_, index) => (
                <RatingIcon
                  key={`${title}-star-${index}`}
                  className={
                    index < Math.floor(rating) ? "is-filled" : "is-empty"
                  }
                />
              ))}
            </div>

          {isInCart ? (
            <Link
              className="product-card_ViewCart d-inline-flex align-items-center justify-content-center gap-1"
              to="/shopping-cart"
              title="View cart"
            >
              <CartIcon />
              <span>View Cart</span>
            </Link>
          ) : (
            <button
              // is-active
              className="product-card__cart"
              type="button"
              disabled={getAvailableStock(product) < getMinimumQuantity(product)}
              onClick={() => handleAddToCart(product)}
            >
              <CartIcon />
            </button>
          )}
        </div>
      </article>
  );
}

export default ProductCard;
