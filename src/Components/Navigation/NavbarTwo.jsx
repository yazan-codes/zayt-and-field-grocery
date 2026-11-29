import { useContext, useState } from "react";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import { calculateCartSubtotal } from "../../data/orderPricing";
import "./Navigation.css";
import { Link, useLocation, useMatch, useNavigate } from "react-router";
import { AuthContext, Category_Product_Context } from "../../context/Context";
import useDesktopLayout from "../../hooks/useDesktopLayout";

function NavbarTwo() {
  const SearchIcon = zaytFieldIcons.search;
  const WishlistIcon = zaytFieldIcons.wishlist;
  const CartIcon = zaytFieldIcons.cart;
  const MenuIcon = zaytFieldIcons.listView;
  const CloseIcon = zaytFieldIcons.remove;
  const Account = zaytFieldIcons.account;
  const AccountChevron = zaytFieldIcons.dropdown;
  const LogoutIcon = zaytFieldIcons.next;
  // const DropdownIcon = zaytFieldIcons.dropdown;
  const PhoneIcon = zaytFieldIcons.phone;


   let { user, handleLogout } = useContext(AuthContext);
   

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const isDesktop = useDesktopLayout();
  const drawerOpen = isDrawerOpen && !isDesktop;
  const closeDrawer = () => setIsDrawerOpen(false);

  
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const isShopPage = useMatch("/shop") !== null;
  const shopQuery = isShopPage ? new URLSearchParams(search).get("q") ?? "" : "";

  function handleProductSearch(event) {
    event.preventDefault();
    const query = new FormData(event.currentTarget).get("q").trim();
    const params = new URLSearchParams(isShopPage ? search : "");

    if (query) params.set("q", query);
    else params.delete("q");

    navigate({ pathname: "/shop", search: params.toString() });
    closeDrawer();
  }

  let navbarLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "FAQs", href: "/faqs" },

    { name: "Blog", href: "/blog" },

    { name: "About Us", href: "/about-us", alias: "/about" },

    { name: "Contact Us", href: "/contact-us", alias: "/contact" },
  ];

  function isCurrentPage(link) {
    return pathname === link.href
      || pathname === link.alias
      || pathname.startsWith(`${link.href}/`);
  }

   let { cartItems, favoriteProducts } = useContext(Category_Product_Context);
  const cartTotal = calculateCartSubtotal(cartItems ?? []).toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <nav className="navbar-two">
      <div className="container d-flex flex-wrap flex-lg-nowrap align-items-center justify-content-between gap-2 gap-sm-4">
        <Link
          className="navbar-two__brand d-flex align-items-center gap-2"
          to="/"
        >
          <img className="navbar-two__brand-icon" src="/images/zayt-field/mark.png" alt="" />
          <span className="navbar-two__brand-name">Zayt &amp; Field</span>
        </Link>
        <form
          className="navbar-two__search input-group order-3 order-lg-0"
          onSubmit={handleProductSearch}
        >
          <input
            key={shopQuery}
            name="q"
            className="form-control navbar-two__search-input"
            type="search"
            placeholder="Search products"
            defaultValue={shopQuery}
          />
          <button
            className="navbar-two__search-button"
            type="submit"
          >
            <SearchIcon />
          </button>
        </form>
        <div className="navbar-two__tools d-flex flex-row align-items-center gap-1 gap-sm-3">
          <div className="navbar-two__actions d-flex align-items-center gap-1 gap-sm-3">
            <Link to="/my-wishlist">
              <span
                className="navbar-two__icon-button"
              >
                {/*  asdasDASDsaSAdasDSA */}
                <WishlistIcon />
                <span className="navbar-two__badge">
                  {favoriteProducts ? favoriteProducts.length : 0}
                </span>
              </span>
            </Link>

            {user ? (
              <details className="navbar-two__account position-relative">
                <summary
                  className="navbar-two__account-trigger d-flex align-items-center gap-2"
                >
                  <Account
                    className="navbar-two__account-icon"
                  />
                  <span className="navbar-two__account-name d-none d-sm-inline">
                    Hi, {user.firstName || "customer"}
                  </span>
                  <AccountChevron
                    className="navbar-two__account-chevron d-none d-sm-block"
                  />
                </summary>
                <div className="navbar-two__account-menu">
                  <Link
                    to={`/account/${user.id}`}
                    className="navbar-two__account-item d-flex align-items-center gap-2"
                  >
                    <Account />
                    <span>My Account</span>
                  </Link>
                  <div className="navbar-two__account-separator" />
                  {/* Presentation only; the existing authentication logic is unchanged. */}
                  <button
                    className="navbar-two__account-item navbar-two__account-logout d-flex align-items-center gap-2 w-100"
                    type="button"
                    onClick={() => handleLogout()}
                  >
                    <LogoutIcon />
                    <span>Log out</span>
                  </button>
                </div>
              </details>
            ) : (
              <Link
                to="/login"
                className="navbar-two__sign-in d-flex align-items-center gap-2"
              >
                <Account
                  className="navbar-two__account-icon"
                />
                <span className="d-none d-sm-inline">Sign In</span>
              </Link>
            )}
            <span
              className="navbar-two__divider d-none d-sm-block"
            />
            <Link to="/shopping-cart">
              <div className="d-flex gap-3">
                <span
                  className="navbar-two__icon-button"
                >
                  <CartIcon />
                  <span className="navbar-two__badge">
                    {cartItems ? cartItems.length : 0}
                  </span>
                </span>
                <div className="navbar-two__cart-total d-none d-sm-block">
                  <span className="navbar-two__cart-label">Shopping cart:</span>
                  <strong>{cartTotal}</strong>
                </div>
              </div>
            </Link>
          </div>

          <button
            className="navbar-two__mobile-trigger d-lg-none"
            type="button"
            onClick={() => setIsDrawerOpen(true)}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <div className="navbar-two__menu-bar">
        <div className="container">
          <div className="navbar-two__menu-content d-lg-flex align-items-lg-center justify-content-lg-between gap-lg-4">
            <ul className="navbar-two__menu-links d-flex flex-column flex-lg-row align-items-lg-center gap-1 gap-lg-4 mb-0">
              {navbarLinks.map((link) => {
                return (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="navbar-two__menu-link d-flex align-items-center gap-1"
                      data-current={isCurrentPage(link) ? "page" : undefined}
                    >
                      <span>{link.name}</span>
                      {/* <DropdownIcon
                        className="navbar-two__menu-arrow"
                      /> */}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <a
              className="navbar-two__phone d-none d-lg-flex align-items-center gap-2"
              href="tel:+12195550114"
            >
              <PhoneIcon />
              <span>(219) 555-0114</span>
            </a>
          </div>
        </div>
      </div>
      
        {/* nav on phone */}
      <div
        className={`navbar-two__drawer-overlay ${drawerOpen ? "is-open" : ""}`}
        onClick={closeDrawer}
      />

      <aside
        id="navbar-two-mobile-drawer"
        className={`navbar-two__drawer ${drawerOpen ? "is-open" : ""}`}
        data-scroll-lock={drawerOpen ? "true" : undefined}
      >
        <div className="navbar-two__drawer-header d-flex align-items-center justify-content-between gap-3">
          <Link
            className="navbar-two__brand d-flex align-items-center gap-2"
            to="/"
            onClick={closeDrawer}
          >
            <img className="navbar-two__brand-icon" src="/images/zayt-field/mark.png" alt="" />
            <span className="navbar-two__brand-name">Zayt &amp; Field</span>
          </Link>
          <button
            className="navbar-two__drawer-close"
            type="button"
            onClick={closeDrawer}
          >
            <CloseIcon />
          </button>
        </div>

        <form className="navbar-two__drawer-search input-group" onSubmit={handleProductSearch}>
          <input
            key={shopQuery}
            name="q"
            className="form-control navbar-two__drawer-search-input"
            type="search"
            placeholder="Search for products"
            defaultValue={shopQuery}
          />
          <button
            className="navbar-two__drawer-search-button"
            type="submit"
          >
            <SearchIcon />
          </button>
        </form>

        <ul className="navbar-two__drawer-links d-flex flex-column gap-1 mb-0">
          {navbarLinks.map((link) => {
            return (
              <li key={link.name}>
                <Link
                  className="navbar-two__drawer-link d-flex align-items-center justify-content-between gap-3"
                  to={link.href}
                  data-current={isCurrentPage(link) ? "page" : undefined}
                  onClick={closeDrawer}
                >
                  <span>{link.name}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>
    </nav>
  );
}

export default NavbarTwo;
