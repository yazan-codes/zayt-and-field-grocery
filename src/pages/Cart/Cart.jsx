import { useContext } from "react";
import { Link } from "react-router";
import { AuthContext, Category_Product_Context } from "../../context/Context";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import { calculateCartSubtotal, getCartUnitPrice } from "../../data/orderPricing";
import { getAvailableStock, getMinimumQuantity, isValidCartQuantity } from "../../data/cartQuantity";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";
import "./Cart.css";

const currencyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const MinusIcon = zaytFieldIcons.decrease;
const PlusIcon = zaytFieldIcons.increase;
const RemoveIcon = zaytFieldIcons.remove;

function Cart() {
  const { user } = useContext(AuthContext);
  const isSignedIn = user?.id != null;
  const {
    cartItems,
    IncreaseQuantity,
    DecreaseQuantity,
    RemoveProductFromCart,
  } = useContext(Category_Product_Context);


  const TotalAmount = calculateCartSubtotal(cartItems);
  const hasInvalidQuantity = cartItems.some((item) => !isValidCartQuantity(item, item.quantity));
  const temporaryCartSummary = {
    subtotal: currencyFormatter.format(TotalAmount ?? 0),
    shipping: "Free",
    total: currencyFormatter.format(TotalAmount ?? 0),
  };

  // console.log(cartItems);

  
  

  if (cartItems.length === 0) {
    return (
      <main className="cart-page">
        <Breadcrumb items={[{ label: "Shopping Cart" }]} />
        <section className="cart-empty d-flex flex-column align-items-center justify-content-center">
          <h1 id="empty-cart-title" className="cart-empty__title">
            My Shopping Cart
          </h1>
          <p className="cart-empty__message">Your cart is empty</p>
          <Link to="/shop" className="cart-empty__button">
            Visit Our Shop
          </Link>
        </section>
      </main>
    );
  }
  return (
    <main className="cart-page">
      <Breadcrumb items={[{ label: "Shopping Cart" }]} />
      <section
        className="cart-page__content container"
      >
        <h1 id="cart-page-title" className="cart-page__title text-center">
          My Shopping Cart
        </h1>
        {hasInvalidQuantity && <p className="text-center">Adjust quantities or remove unavailable products before checking out.</p>}

        <div className="row g-4 align-items-start">
          <div className="col-12 col-lg-8">
            <div className="cart-page__left-column d-flex flex-column gap-4">
              <section
                className="cart-table-card"
              >
                <div className="table-responsive">
                  <table className="cart-table w-100">
                    <thead>
                      <tr>
                        <th scope="col">Product</th>
                        <th scope="col">Price</th>
                        <th scope="col">Quantity</th>
                        <th scope="col">Subtotal</th>
                        <th scope="col">
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {cartItems.map((item) => (
                        <tr key={item.id}>
                          <td className="cart-table__product">
                            <img
                              src={item.thumbnail}
                              alt={item.title}
                              loading="lazy"
                            />
                            <span>{item.title}</span>
                          </td>
                          <td data-label="Price">
                            {currencyFormatter.format(
                              getCartUnitPrice(item),
                            )}
                          </td>
                          <td data-label="Quantity">
                            <div
                              className="cart-quantity d-inline-flex align-items-center justify-content-between"
                            >
                              <button
                                type="button"
                                disabled={item.quantity <= getMinimumQuantity(item) || getAvailableStock(item) < getMinimumQuantity(item)}
                                onClick={() => {
                                  DecreaseQuantity(item);
                                }}
                              >
                                <MinusIcon />
                              </button>
                              <span>{item.quantity}</span>
                              <button
                                type="button"
                                disabled={Math.max(item.quantity + 1, getMinimumQuantity(item)) > getAvailableStock(item)}
                                onClick={() => {
                                  IncreaseQuantity(item);
                                }}
                              >
                                <PlusIcon />
                              </button>
                            </div>
                          </td>
                          <td
                            className="cart-table__subtotal"
                            data-label="Subtotal"
                          >
                            {currencyFormatter.format(
                              getCartUnitPrice(item) * item.quantity,
                            )}
                          </td>
                          <td className="cart-table__remove-cell">
                            <button
                              className="cart-table__remove d-inline-flex align-items-center justify-content-center"
                              type="button"
                              onClick={() => {
                                RemoveProductFromCart(item);
                              }}
                            >
                              <RemoveIcon />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="cart-table-card__actions d-flex flex-column flex-sm-row justify-content-between gap-3">
                  <Link
                    to="/shop"
                    className="cart-page__secondary-button"
                    type="button"
                  >
                    Return to shop
                  </Link>
                </div>
              </section>

              <section
                className="cart-coupon d-flex flex-column flex-md-row align-items-md-center gap-3 gap-xl-4"
              >
                <h2 id="cart-coupon-title">Coupon Code</h2>
                <div className="cart-coupon__field input-group flex-grow-1">
                  <input
                    id="coupon-code"
                    className="form-control"
                    type="text"
                    placeholder="Enter code"
                  />
                  <button type="button">Apply Coupon</button>
                </div>
              </section>
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <aside
              className="cart-summary"
            >
              <h2 id="cart-summary-title">Cart Total</h2>
              <dl className="cart-summary__list mb-0">
                <div className="d-flex align-items-center justify-content-between">
                  <dt>Subtotal:</dt>
                  <dd>{temporaryCartSummary.subtotal}</dd>
                </div>
                <div className="d-flex align-items-center justify-content-between">
                  <dt>Shipping:</dt>
                  <dd>{temporaryCartSummary.shipping}</dd>
                </div>
                <div className="cart-summary__total d-flex align-items-center justify-content-between">
                  <dt>Total:</dt>
                  <dd>{temporaryCartSummary.total}</dd>
                </div>
              </dl>
              <Link
                to={isSignedIn ? "/checkout" : "/login"}
                state={isSignedIn ? undefined : { returnToCheckout: true }}
                className="cart-summary__checkout d-flex align-items-center justify-content-center w-100"
              >
                {isSignedIn ? "Proceed to checkout" : "Sign in to continue"}
              </Link>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Cart;
