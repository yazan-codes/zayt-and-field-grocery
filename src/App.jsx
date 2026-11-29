import { useContext, useEffect, useLayoutEffect, useRef } from "react";
import { Navigate, Route, Routes, useLocation, useNavigationType } from "react-router";
import { ToastContainer } from "react-toastify";
import "./styles/toasts.css";
import Home from "./pages/Home/Home.jsx";
import Shop from "./pages/Shop/Shop.jsx";
import ProductDetails from "./pages/ProductDetails/ProductDetails.jsx";
import NavbarOne from "./Components/Navigation/NavbarOne.jsx";
import NavbarTwo from "./Components/Navigation/NavbarTwo.jsx";
// import Wishlist from "./pages/Wishlist/WishlistPage.jsx";
import Footer from "./Components/Footer/Footer.jsx";
import Cart from "./pages/Cart/Cart.jsx";
import WishlistPage from "./pages/Wishlist/WishlistPage.jsx";
import Checkout from "./pages/Checkout/Checkout.jsx";
import Blog from "./pages/Blog/Blog.jsx";
import BlogDetails from "./pages/Blog/BlogDetails.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Faqs from "./pages/Faqs/Faqs.jsx";
import NotFound from "./pages/NotFound/NotFound.jsx";
import Login from "./pages/Login/Login.jsx";
import Register from "./pages/Register/Register.jsx";
import AccountLayout from "./pages/my Account/AccountLayout/AccountLayout.jsx";
import Orders from "./pages/my Account/Orders/Orders.jsx";
import OrderDetails from "./pages/my Account/OrderDetails/OrderDetails.jsx";
import Address from "./pages/my Account/Address/Address.jsx";
import Notification from "./pages/my Account/Notification/Notification.jsx";
import Setting from "./pages/my Account/Setting/Setting.jsx";
import { AuthContext } from "./context/Context";

function App() {
  const { user } = useContext(AuthContext);
  const { pathname, hash } = useLocation();
  
  const navigationType = useNavigationType();
  const previousPathname = useRef(pathname);

  useLayoutEffect(() => {
    const pageChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    if (pageChanged && navigationType !== "POP") {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, navigationType]);

  useLayoutEffect(() => {
    if (!hash) return;

    let sectionId = hash.slice(1);
    try {
      sectionId = decodeURIComponent(sectionId);
    } catch {
      // Keep the original ID when the URL contains an invalid escape.
    }

    function scrollToSection() {
      const section = document.getElementById(sectionId);
      if (!section) return false;

      section.scrollIntoView({ block: "start", behavior: "instant" });
      return true;
    }

    if (scrollToSection()) return;

    // Some section headings are rendered after product data arrives.
    const observer = new MutationObserver(() => {
      if (scrollToSection()) observer.disconnect();
    });
    observer.observe(document.getElementById("root"), { childList: true, subtree: true });
    return () => observer.disconnect();
  }, [pathname, hash]);

  // console.log(location);
  // useEffect(() => {
  //   window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  // }, [pathname]);
  return (
    <>
      <nav>
        <NavbarOne />
        <NavbarTwo />
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />

        <Route path="/shop/:productId" element={<ProductDetails />} />
        {/* <Route path="/product/:id" element={<ProductDetails />} /> */}
        <Route path="/about-us" element={<About />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact-us" element={<Contact />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/faqs" element={<Faqs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        
        <Route path="/my-wishlist" element={<WishlistPage />} />

        <Route path="/shopping-cart" element={<Cart />} />
        <Route
          path="/checkout"
          element={
            user?.id != null ? (
              <Checkout />
            ) : (
              <Navigate to="/login" state={{ returnToCheckout: true }} replace />
            )
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/account/:id" element={<AccountLayout />}>
          <Route index element={<Navigate to="orders" replace />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:orderId" element={<OrderDetails />} />

          <Route path="address" element={<Address />} />
          <Route path="notification" element={<Notification />} />
          <Route path="setting" element={<Setting />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <ToastContainer
        className="zayt-field-toasts"
        position="top-right"
        autoClose={3000}
      />
    </>
  );
}



export default App
