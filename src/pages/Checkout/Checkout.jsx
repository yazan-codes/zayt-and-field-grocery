import { API_BASE_URL } from "../../data/apiBaseUrl";
import { useContext, useRef, useState } from "react";
import { Link } from "react-router";
import { toast } from "react-toastify";
import { toastIcons } from "../../data/toastIcons.js";
import { AuthContext, Category_Product_Context } from "../../context/Context";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";
import FormField from "../../Components/Forms/FormField";
import "../../styles/content-pages.css";
import "./Checkout.css";
import Address from "../my Account/Address/Address";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import { calculateCartSubtotal, getCartUnitPrice } from "../../data/orderPricing";
import { getAvailableStock, getMinimumQuantity, isValidCartQuantity } from "../../data/cartQuantity";

const formatPrice = (price) => `$${price.toFixed(2)}`;

const paymentMethods = [
  {
    id: "paypal",
    title: "Payment with PayPal",
    description: "PayPal is currently unavailable.",
  },
  {
    id: "card",
    title: "Credit / Debit Card",
    description: "Card payment is currently unavailable.",
  },
  {
    id: "amazon",
    title: "Amazon Pay",
    description: "Amazon Pay is currently unavailable.",
  },
  {
    id: "cash",
    title: "Cash on Delivery",
    description: "Pay with cash when your order is delivered.",
  },
];

function Checkout() {
  const { cartItems = [], setCartItems } = useContext(Category_Product_Context);
  const { user, isDemoAccount, accountFetch } = useContext(AuthContext);
  const userId = user?.id == null ? null : String(user.id);
  const [status, setStatus] = useState("");
  const [openSection, setOpenSection] = useState("address");
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [addressSelection, setAddressSelection] = useState(null);
  const [deliveryInstructions, setDeliveryInstructions] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const orderInProgress = useRef(false);
  const selectedAddress = addressSelection?.userId === userId ? addressSelection.address : null;

  const LocationIcon = zaytFieldIcons.location;
  const InstructionsIcon = zaytFieldIcons.comment;
  const PaymentIcon = zaytFieldIcons.checkout;
  const ChevronIcon = zaytFieldIcons.dropdown;
  
  const items = cartItems;
  const subtotal = calculateCartSubtotal(items);
  const orderDetailsPath = placedOrder && userId != null && placedOrder.userId === userId
    ? `/account/${encodeURIComponent(userId)}/orders/${encodeURIComponent(placedOrder.id)}`
    : null;

  function selectAddress(address) {
    setAddressSelection(address ? { userId, address } : null);
    setStatus("");
  }

  function toggleSection(section) {
    if (section !== "address" && !hasDeliveryAddress()) return;
    setOpenSection((current) => (current === section ? "" : section));
  }

  function hasDeliveryAddress() {
    if (selectedAddress) return true;

    setOpenSection("address");
    setStatus("Add and select a delivery address before continuing.");
    return false;
  }

  function continueTo(section) {
    if (hasDeliveryAddress()) setOpenSection(section);
  }

  async function handlePlaceOrder(event) {
    event.preventDefault();
    if (userId == null || orderInProgress.current || items.length === 0 || !hasDeliveryAddress()) return;
    if (paymentMethod !== "cash") {
      setStatus("Choose Cash on Delivery to place your order.");
      return;
    }

    orderInProgress.current = true;
    setPlacingOrder(true);
    setStatus("");
    try {
      const catalogResponse = await fetch(`${API_BASE_URL}/products`, { cache: "no-store" });
      if (!catalogResponse.ok) throw new Error("Could not check product availability");
      const catalog = await catalogResponse.json();
      const currentProducts = new Map(catalog.map((product) => [String(product.id), product]));
      const unavailable = items.find((item) => {
        const current = currentProducts.get(String(item.id));
        return !current || !isValidCartQuantity(current, item.quantity);
      });
      const catalogChanged = items.some((item) => {
        const current = currentProducts.get(String(item.id));
        return current && (getCartUnitPrice(current) !== getCartUnitPrice(item) ||
          getAvailableStock(current) !== getAvailableStock(item) || getMinimumQuantity(current) !== getMinimumQuantity(item));
      });

      if (catalogChanged) {
        setCartItems((currentItems) => currentItems.map((item) => {
          const current = currentProducts.get(String(item.id));
          return current ? { ...item, ...current, quantity: item.quantity } : item;
        }));
      }
      if (unavailable) {
        setStatus(`The selected quantity of ${unavailable.title} is unavailable. Adjust your shopping cart before placing the order.`);
        return;
      }
      if (catalogChanged) {
        setStatus("Product prices or stock changed. Review the updated order and place it again.");
        return;
      }

      const orderItems = items.map((item) => ({
        productId: String(item.id),
        name: item.title,
        size: item.size ?? "",
        image: item.thumbnail,
        price: getCartUnitPrice(item),
        quantity: item.quantity,
      }));
      // The order keeps a copy so later address edits do not change its history.
      const address = {
        name: `${selectedAddress.firstName} ${selectedAddress.lastName}`.trim(),
        street: selectedAddress.street,
        city: selectedAddress.city,
        state: selectedAddress.state,
        country: selectedAddress.country,
        zipCode: selectedAddress.zipCode,
        company: selectedAddress.company,
        email: selectedAddress.email,
        phone: selectedAddress.phone,
      };
      const order = {
        userId,
        date: new Date().toISOString(),
        status: "Processing",
        paymentMethod: "Cash on Delivery",
        deliveryInstructions: deliveryInstructions.trim(),
        shippingAddress: address,
        billingAddress: address,
        shipping: 0,
        discount: 0,
        items: orderItems,
      };
      const response = await accountFetch("/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(order),
      });
      if (!response.ok) throw new Error("Could not place the order");

      const savedOrder = await response.json();
      setPlacedOrder(savedOrder);
      const orderedQuantities = new Map(orderItems.map((item) => [item.productId, item.quantity]));
      setCartItems((currentItems) => currentItems.map((item) => ({
        ...item,
        quantity: item.quantity - (orderedQuantities.get(String(item.id)) ?? 0),
      })).filter((item) => item.quantity > 0));
      toast.success("Your order has been placed.", { icon: toastIcons.orderPlaced });
    } catch {
      setStatus("Could not place your order. Please try again.");
    } finally {
      orderInProgress.current = false;
      setPlacingOrder(false);
    }
  }

  return (
    <main className="zayt-field-content-page checkout-page">
      <Breadcrumb
        items={[
          { label: "Shopping Cart", to: "/shopping-cart" },
          { label: "Checkout" },
        ]}
      />

      <div className="container checkout-page__content">
        <h1 className="checkout-page__title">Checkout</h1>
        {isDemoAccount && (
          <p className="zayt-field-form-status mb-3">Demo checkout. Orders stay in this browser session.</p>
        )}
        {placedOrder ? (
          <div className="text-center py-5">
            <h2 className="checkout-page__heading">Order placed</h2>
            <p className="mb-4">Your order number is #{placedOrder.id}.</p>
            <Link className="zayt-field-button" to={orderDetailsPath ?? "/shop"}>
              {orderDetailsPath ? "View Order Details" : "Continue Shopping"}
            </Link>
          </div>
        ) : items.length === 0 ? (
          <div className="text-center py-5">
            <h2 className="checkout-page__heading">Your cart is empty</h2>
            <p className="mb-4">
              Add products to your cart before continuing to checkout.
            </p>
            <Link className="zayt-field-button" to="/shop">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="checkout-page__layout">
            <div className="checkout-page__steps">
              <section className="checkout-step">
                <h2>
                  <button
                    type="button"
                    className={`checkout-step__toggle ${openSection === "address" ? "is-open" : ""}`}
                    onClick={() => toggleSection("address")}
                  >
                    <LocationIcon />
                    <span>Add delivery address</span>
                    <ChevronIcon className="checkout-step__chevron ms-auto" />
                  </button>
                </h2>
                <div
                  id="checkout-address"
                  className="checkout-step__body"
                  hidden={openSection !== "address"}
                >
                  <Address
                    key={userId}
                    checkout
                    selectedAddressId={selectedAddress?.id ?? null}
                    onSelectAddress={selectAddress}
                  />
                  <div className="d-flex justify-content-end mt-4">
                    <button
                      type="button"
                      className="zayt-field-button"
                      onClick={() => continueTo("instructions")}
                    >
                      Continue
                    </button>
                  </div>
                </div>
              </section>
              <section className="checkout-step">
                <h2>
                  <button
                    type="button"
                    className={`checkout-step__toggle ${openSection === "instructions" ? "is-open" : ""}`}
                    onClick={() => toggleSection("instructions")}
                  >
                    <InstructionsIcon />
                    <span>Delivery instructions</span>
                    <ChevronIcon className="checkout-step__chevron ms-auto" />
                  </button>
                </h2>
                <div
                  id="checkout-instructions"
                  className="checkout-step__body"
                  hidden={openSection !== "instructions"}
                >
                  <FormField
                    as="textarea"
                    id="order-notes"
                    label="Delivery instructions (optional)"
                    placeholder="Add any instructions for your delivery, e.g. leave at the front door."
                    rows={3}
                    value={deliveryInstructions}
                    onChange={(event) => setDeliveryInstructions(event.target.value)}
                  />
                  <p className="checkout-step__hint mt-2">
                    Let us know where to leave your order or how to reach you.
                  </p>
                  <div className="d-flex justify-content-end gap-3 mt-4">
                    <button
                      type="button"
                      className="checkout-step__previous"
                      onClick={() => setOpenSection("address")}
                    >
                      Prev
                    </button>
                    <button
                      type="button"
                      className="zayt-field-button"
                      onClick={() => continueTo("payment")}
                    >
                      Continue to Payment
                    </button>
                  </div>
                </div>
              </section>
              <section className="checkout-step">
                <h2>
                  <button
                    type="button"
                    className={`checkout-step__toggle ${openSection === "payment" ? "is-open" : ""}`}
                    onClick={() => toggleSection("payment")}
                  >
                    <PaymentIcon />
                    <span>Payment Method</span>
                    <ChevronIcon className="checkout-step__chevron ms-auto" />
                  </button>
                </h2>
                <div
                  id="checkout-payment"
                  className="checkout-step__body"
                  hidden={openSection !== "payment"}
                >
                  <form id="checkout-payment-form" onSubmit={handlePlaceOrder}>
                    <div className="d-flex flex-column gap-3">
                      {paymentMethods.map((method) => (
                        <div
                          className={`checkout-payment ${paymentMethod === method.id ? "is-selected" : ""}`}
                          key={method.id}
                        >
                          <label
                            className="checkout-payment__choice d-flex align-items-start gap-3"
                            htmlFor={`payment-${method.id}`}
                          >
                            <input
                              className="form-check-input"
                              type="radio"
                              name="payment"
                              id={`payment-${method.id}`}
                              value={method.id}
                              checked={paymentMethod === method.id}
                              disabled={method.id !== "cash" || placingOrder}
                              onChange={() => {
                                setPaymentMethod(method.id);
                                setStatus("");
                              }}
                            />
                            <span>
                              <strong>{method.title}</strong>
                              <span className="checkout-step__hint d-block mt-1">
                                {method.description}
                              </span>
                            </span>
                          </label>
                          {method.id === "card" && paymentMethod === "card" && (
                            <div className="row g-3 checkout-payment__fields mt-1">
                              <FormField
                                className="col-12"
                                id="checkout-card-number"
                                label="Card number"
                                placeholder="0000 0000 0000 0000"
                                inputMode="numeric"
                                autoComplete="off"
                                maxLength={23}
                                pattern="[0-9 ]{13,23}"
                                required
                              />
                              <FormField
                                className="col-12"
                                id="checkout-card-name"
                                label="Name on card"
                                placeholder="Name as shown on card"
                                autoComplete="off"
                                required
                              />
                              <FormField
                                className="col-12 col-sm-6"
                                id="checkout-card-expiry"
                                label="Expiry date"
                                placeholder="MM/YY"
                                inputMode="numeric"
                                autoComplete="off"
                                maxLength={5}
                                pattern="(0[1-9]|1[0-2])/[0-9]{2}"
                                title="Use MM/YY, for example 12/29"
                                required
                              />
                              <FormField
                                className="col-12 col-sm-6"
                                id="checkout-card-cvv"
                                label="CVV code"
                                placeholder="3 or 4 digits"
                                type="password"
                                inputMode="numeric"
                                autoComplete="off"
                                maxLength={4}
                                pattern="[0-9]{3,4}"
                                required
                              />
                              <p className="checkout-step__hint col-12">
                                Preview only. Use fictional card details; online
                                payments are not connected yet.
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </form>
                </div>
              </section>
              {status && (
                <p className="zayt-field-form-status checkout-page__status">
                  {status}
                </p>
              )}
            </div>
              <aside className="checkout-summary">
                <h2
                  id="order-summary-title"
                  className="checkout-summary__heading"
                >
                  Order Summary
                </h2>
                <ul className="checkout-summary__products">
                  {items.map((item) => (
                    <li key={item.id} className="d-flex align-items-center">
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        width="60"
                        height="60"
                      />
                      <span className="checkout-summary__product-name">
                        {item.title}
                      </span>
                      <span className="checkout-summary__quantity">
                        {item.quantity}
                      </span>
                      <strong className="ms-auto text-nowrap">
                        {formatPrice(getCartUnitPrice(item) * item.quantity)}
                      </strong>
                    </li>
                  ))}
                </ul>
                <dl className="checkout-summary__totals">
                  <div>
                    <dt>Subtotal:</dt>
                    <dd>{formatPrice(subtotal)}</dd>
                  </div>
                  <div>
                    <dt>Shipping:</dt>
                    <dd>Free</dd>
                  </div>
                  <div className="checkout-summary__total">
                    <dt>Total:</dt>
                    <dd>{formatPrice(subtotal)}</dd>
                  </div>
                </dl>
              </aside>
            {openSection === "payment" && (
              <div className="checkout-page__submit d-flex justify-content-end gap-3">
                <button
                  type="button"
                  className="checkout-step__previous"
                  onClick={() => setOpenSection("instructions")}
                >
                  Previous
                </button>
                <button
                  className="zayt-field-button"
                  type="submit"
                  form="checkout-payment-form"
                  disabled={placingOrder}
                >
                  {placingOrder ? "Placing Order..." : "Place Order"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default Checkout;
