import {
  PiMagnifyingGlass,
  PiHeart,
  PiHeartBreak,
  PiShoppingBag,
  PiShoppingCart,
  PiUser,
  PiUserPlus,
  PiUserMinus,
  PiEye,
  PiPlus,
  PiMinus,
  PiX,
  PiCaretDown,
  PiCaretRight,
  PiArrowRight,
  PiArrowLeft,
  PiTruck,
  PiHeadset,
  PiShieldCheck,
  PiPackage,
  PiStarFill,
  PiMapPin,
  PiMapPinPlus,
  PiPencilSimple,
  PiPhoneCall,
  PiEnvelopeSimple,
  PiCalendarBlank,
  PiTag,
  PiChatCircleText,
  PiQuotes,
  PiTrash,
  PiFunnel,
  PiSlidersHorizontal,
  PiGridFour,
  PiListBullets,
  PiHouse,
  PiCheckCircle,
  PiCreditCard,
  PiLockKey,
  PiLeaf,
  PiPlayFill,
  PiLinkSimple,
  PiGearSix,
  PiBell,
  PiSignIn,
  PiSignOut,
  PiWarningCircle,
} from "react-icons/pi";

import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaYoutube,
} from "react-icons/fa";

import { IoIosArrowDown } from "react-icons/io";
export const zaytFieldIcons = {

  IoIosArrowDown:IoIosArrowDown,
  // Header / Navigation
  search: PiMagnifyingGlass,
  wishlist: PiHeart,
  cart: PiShoppingBag,
  shoppingCart: PiShoppingCart,
  account: PiUser,
  dropdown: PiCaretDown,
  breadcrumbNext: PiCaretRight,
  home: PiHouse,

  // Customer account navigation
  accountOrders: PiPackage,
  accountSettings: PiGearSix,
  accountNotification: PiBell,
  accountSignIn: PiSignIn,
  accountLogout: PiSignOut,
  accountCreate: PiUserPlus,
  accountDelete: PiUserMinus,

  // Product cards
  addToCart: PiShoppingBag,
  quickView: PiEye,
  addToWishlist: PiHeart,
  removeFromWishlist: PiHeartBreak,
  ratingStar: PiStarFill,
  saleTag: PiTag,

  // Feature strip
  freeShipping: PiTruck,
  support: PiHeadset,
  securePayment: PiShieldCheck,
  moneyBack: PiPackage,

  // Shop / Listing
  filter: PiFunnel,
  filterControls: PiSlidersHorizontal,
  gridView: PiGridFour,
  listView: PiListBullets,
  next: PiArrowRight,
  previous: PiArrowLeft,

  // Cart / Checkout
  increase: PiPlus,
  decrease: PiMinus,
  remove: PiX,
  delete: PiTrash,
  checkout: PiCreditCard,
  secureCheckout: PiLockKey,
  success: PiCheckCircle,
  warning: PiWarningCircle,

  // Contact / Footer
  location: PiMapPin,
  addAddress: PiMapPinPlus,
  editAddress: PiPencilSimple,
  phone: PiPhoneCall,
  email: PiEnvelopeSimple,

  // Blog / News
  calendar: PiCalendarBlank,
  comment: PiChatCircleText,
  play: PiPlayFill,
  link: PiLinkSimple,

  // Testimonials
  quote: PiQuotes,

  // Brand / organic theme
  leaf: PiLeaf,

  // Social
  facebook: FaFacebookF,
  twitter: FaTwitter,
  pinterest: FaPinterestP,
  instagram: FaInstagram,
  youtube: FaYoutube,
};
