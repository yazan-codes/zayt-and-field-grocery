import { createElement } from "react";
import { zaytFieldIcons } from "./zaytFieldIcons.js";

function renderIcon(Icon) {
  return () => createElement(Icon, { size: "100%" });
}

export const toastIcons = {
  cartAdded: renderIcon(zaytFieldIcons.addToCart),
  cartRemoved: renderIcon(zaytFieldIcons.delete),
  stockUnavailable: renderIcon(zaytFieldIcons.warning),
  wishlistAdded: renderIcon(zaytFieldIcons.addToWishlist),
  wishlistRemoved: renderIcon(zaytFieldIcons.removeFromWishlist),
  signedIn: renderIcon(zaytFieldIcons.accountSignIn),
  signedOut: renderIcon(zaytFieldIcons.accountLogout),
  accountCreated: renderIcon(zaytFieldIcons.accountCreate),
  accountDeleted: renderIcon(zaytFieldIcons.accountDelete),
  profileSaved: renderIcon(zaytFieldIcons.accountSettings),
  passwordChanged: renderIcon(zaytFieldIcons.secureCheckout),
  preferencesSaved: renderIcon(zaytFieldIcons.accountNotification),
  addressAdded: renderIcon(zaytFieldIcons.addAddress),
  addressEdited: renderIcon(zaytFieldIcons.editAddress),
  addressRemoved: renderIcon(zaytFieldIcons.delete),
  defaultAddress: renderIcon(zaytFieldIcons.location),
  orderPlaced: renderIcon(zaytFieldIcons.accountOrders),
};
