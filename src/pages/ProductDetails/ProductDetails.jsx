import { useParams } from "react-router";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import "./ProductDetails.css";
import { useContext, useState } from "react";
import { Category_Product_Context } from "../../context/Context";
import { getAvailableStock, getMinimumQuantity } from "../../data/cartQuantity";
import SectionTitle from "../../Components/SectionTitle/SectionTitle";
import ProductShowcase from "../../Components/ProductShowcase/ProductShowcase";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";
;

// const productDescription = [
//   "These crisp organic green apples are selected for their bright color, firm texture, and naturally refreshing tart flavor. They are a versatile everyday fruit for lunch boxes, salads, baking, or fresh juices.",
//   "Carefully handled and packed to preserve their quality, each apple brings a clean, juicy bite and the dependable freshness expected from Zayt & Field Organics.",
// ];


  const CartIcon = zaytFieldIcons.addToCart;
  const WishlistIcon = zaytFieldIcons.addToWishlist;
  const RatingIcon = zaytFieldIcons.ratingStar;
  const MinusIcon = zaytFieldIcons.decrease;
  const PlusIcon = zaytFieldIcons.increase;
  // const ChevronIcon = zaytFieldIcons.dropdown;
  const FacebookIcon = zaytFieldIcons.facebook;
  const TwitterIcon = zaytFieldIcons.twitter;
  const PinterestIcon = zaytFieldIcons.pinterest;
  const InstagramIcon = zaytFieldIcons.instagram;
  // const TagIcon = zaytFieldIcons.saleTag;
  const LeafIcon = zaytFieldIcons.leaf;
  // const PlayIcon = zaytFieldIcons.next;
  // const CheckIcon = zaytFieldIcons.success;

function ProductDetails() {
  const { productId } = useParams();
  return <ProductDetailsContent key={productId} productId={productId} />;
}

function ProductDetailsContent({ productId }) {
  
  let { products, loading, error } = useContext(Category_Product_Context);
  
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedQuantity, setSelectedQuantity] = useState(null);
let { cartItems, handleAddToCart, isProductInCart, favoriteProducts, toggleFavorite } = useContext(
  Category_Product_Context,
);


if (loading) {
  return <div>Loading...</div>;
}

if (error) {
  return (
    <main className="product-details">
      <div className="container py-5">
        Unable to load product details. Please try again later.
      </div>
    </main>
  );
}

   
  let productDetails = products.find((product) => product.id == productId);

if (!productDetails) {
  return (
    <main className="product-details">
      <div className="container py-5">
        Product not found.
      </div>
    </main>
  );
}

 
 
 
 

  const discountedPrice =
    productDetails.price - productDetails.price * (productDetails.discountPercentage / 100);



 
   
  const inCartQuantity = cartItems.find((item) => item.id === productDetails.id)?.quantity ?? 0;
  const minimumToAdd = Math.max(1, getMinimumQuantity(productDetails) - inCartQuantity);
  const remainingStock = Math.max(0, getAvailableStock(productDetails) - inCartQuantity);
  const canAddToCart = remainingStock >= minimumToAdd;
  const cartCount = Math.max(minimumToAdd, Math.min(selectedQuantity ?? minimumToAdd, remainingStock));


const relatedProducts = products
  .filter(
    (product) =>
      product.category === productDetails?.category &&
      product.id !== productDetails?.id,
  )
  .slice(0, 4);

  return (
    <main className="product-details">
      <Breadcrumb items={[{ label: "Shop", to: "/shop" }, { label: productDetails.title }]} />
      <section
        className="product-details__overview container"
      >
        <div className="row g-3 g-lg-4">
          <div className="col-12 col-lg-6">
            <div className="product-gallery">
              <div
                className="product-gallery__rail"
              >
                <div className="product-gallery__thumbnails">
                  {productDetails.images.map((image, index) => (
                    <button
                      className={`product-gallery__thumbnail${
                        index === (selectedImage?.index ?? 0) ? " is-active" : ""
                      }`}
                      onClick={() => setSelectedImage({ url: image, index })}
                      type="button"
                      key={image}
                    >
                      <img
                        src={image}
                        alt={`${productDetails.title} view ${index + 1}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="product-gallery__main">
                <img
                  src={selectedImage?.url ?? productDetails.thumbnail}
                  alt={productDetails.title}
                />
              </div>
            </div>
          </div>

          <div className="col-12 col-lg-6">
            <article className="product-info">
              <header className="product-info__header">
                <div className="product-info__title-row d-flex flex-wrap align-items-center">
                  <h1 id="product-details-title">{productDetails.title}</h1>
                  <span className="product-info__stock">
                    {productDetails.availabilityStatus}
                  </span>
                </div>

                <div className="product-info__rating-row d-flex flex-wrap align-items-center">
                  <span
                    className="product-info__stars d-flex align-items-center"
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <RatingIcon
                        key={`product-rating-${index}`}
                        className={
                          index < Math.round(productDetails.rating)
                            ? "is-filled"
                            : "is-empty"
                        }
                      />
                    ))}
                  </span>
                  <span className="product-info__review-count">
                    {productDetails.reviews.length}
                    {productDetails.reviews.length === 1
                      ? " Review"
                      : " Reviews"}
                  </span>
                  <span className="product-info__separator">
                    •
                  </span>
                  <span className="product-info__sku">
                    <strong>SKU:</strong> {productDetails.sku}
                  </span>
                </div>

                <div className="product-info__price-row d-flex flex-wrap align-items-center">
                  {productDetails.discountPercentage && (
                    <del>${productDetails.price.toFixed(2)}</del>
                  )}

                  <strong>${discountedPrice.toFixed(2)}</strong>

                  {productDetails.discountPercentage && (
                    <span>{productDetails.discountPercentage}% Off</span>
                  )}
                </div>
              </header>

              <div className="product-info__summary">
                <div className="product-info__brand-share d-flex flex-wrap align-items-center justify-content-between">
                  <div className="product-info__brand d-flex align-items-center">
                    <strong>Brand:</strong>
                    <span className="product-info__brand-mark d-inline-flex align-items-center">
                      <LeafIcon />
                      <span>{productDetails.brand}</span>
                    </span>
                  </div>

                  <div className="product-info__share d-flex align-items-center">
                    <strong>Share item:</strong>
                    <span className="product-info__socials d-flex align-items-center">
                      <span className="product-info__social">
                        <FacebookIcon />
                      </span>
                      <span className="product-info__social">
                        <TwitterIcon />
                      </span>
                      <span className="product-info__social">
                        <PinterestIcon />
                      </span>
                      <span className="product-info__social">
                        <InstagramIcon />
                      </span>
                    </span>
                  </div>
                </div>

                <p className="product-info__description">
                  {productDetails.description}
                </p>
              </div>

              <div className="product-info__cta d-flex align-items-center">
                <div className="product-info__quantity d-flex align-items-center justify-content-between">
                  <button
                    type="button"
                    disabled={!canAddToCart || cartCount <= minimumToAdd}
                    onClick={() => setSelectedQuantity(cartCount - 1)}
                  >
                    <MinusIcon />
                  </button>
                  <span>{cartCount}</span>
                  <button
                    type="button"
                    disabled={!canAddToCart || cartCount >= remainingStock}
                    onClick={() => setSelectedQuantity(cartCount + 1)}
                  >
                    <PlusIcon />
                  </button>
                </div>

                <button
                  className="product-info__cart d-inline-flex align-items-center justify-content-center"
                  type="button"
                  disabled={!canAddToCart}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    handleAddToCart(productDetails, cartCount);
                  }}
                  // disabled={handleClick(productDetails) ? true : false}
                >
                  <span>
                    {isProductInCart(productDetails.id)
                      ? "Add More to Cart"
                      : "Add to Cart"}
                  </span>
                  <CartIcon />
                </button>

                <button
                  className={`product-info__wishlist d-inline-flex align-items-center justify-content-center ${
                    favoriteProducts.includes(productDetails.id)
                      ? "is-favorite"
                      : ""
                  }`}
                  type="button"
                  onClick={()=>{
                    toggleFavorite(productDetails.id)
                  }}
                >
                  <WishlistIcon />
                </button>
              </div>

              <dl className="product-info__details">
                <div className="d-flex flex-wrap">
                  <dt>Category:</dt>
                  <dd>{productDetails.category}</dd>
                </div>
                <div className="d-flex flex-wrap">
                  <dt>Tag:</dt>
                  <dd className="product-info__tags d-flex flex-wrap">
                    {productDetails.tags.map((tag) => (
                      <span
                        className={tag === "apples" ? "is-active" : ""}
                        key={tag}
                      >
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </article>
          </div>
        </div>
      </section>

      {/* <section className="product-description">
        <nav
          className="product-description__tabs"
        >
          <button className="is-active" type="button">
            Descriptions
          </button>
          <button type="button">Additional Information</button>
          <button type="button">Customer Feedback</button>
        </nav>

        <div className="product-description__content container">
          <div className="product-description__copy">
            {productDescription.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <ul className="product-description__features">
              <li>
                <CheckIcon />
                Fresh organic apples selected for consistent color and texture.
              </li>
              <li>
                <CheckIcon />
                Bright tart flavor for snacking, salads, baking, and juices.
              </li>
              <li>
                <CheckIcon />
                Packed with care to help preserve natural freshness.
              </li>
              <li>
                <CheckIcon />
                One kilogram of quality fruit from Zayt &amp; Field Organics.
              </li>
            </ul>

            <p>
              Store in a cool place or refrigerate after delivery for the best
              texture and flavor.
            </p>
          </div>

          <aside className="product-description__aside">
            <div className="product-description__media">
              <img
                src="/images/delivery-man-box-vegetables-02.png"
                alt="Fresh organic groceries prepared for delivery"
              />
              <span className="product-description__play">
                <PlayIcon />
              </span>
            </div>

            <div className="product-description__benefits d-flex">
              <div className="product-description__benefit d-flex align-items-center">
                <TagIcon />
                <span>
                  <strong>{productDetails.discountPercentage}% Discount</strong>
                  <small>
                    Save your {productDetails.discountPercentage}% money with us
                  </small>
                </span>
              </div>
              <div className="product-description__benefit d-flex align-items-center">
                <LeafIcon />
                <span>
                  <strong>100% Organic</strong>
                  <small>100% Organic fresh fruit</small>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section> */}
      <section className="product-details__related">
        <div className="text-center">
          <SectionTitle title="Related Products" />
        </div>
        <ProductShowcase productShow={relatedProducts} />
      </section>
    </main>
  );
}

export default ProductDetails;
