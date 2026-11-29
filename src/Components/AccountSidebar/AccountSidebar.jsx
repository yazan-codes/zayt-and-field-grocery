import { NavLink, useParams } from "react-router";
import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../context/Context";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import "./AccountSidebar.css";

const accountLinks = [
  { path: "orders", label: "Your Orders", icon: zaytFieldIcons.accountOrders },
  { path: "setting", label: "Settings", icon: zaytFieldIcons.accountSettings },
  { path: "address", label: "Address", icon: zaytFieldIcons.location },
  { label: "Payment Method", icon: zaytFieldIcons.checkout },
  {
    path: "notification",
    label: "Notification",
    icon: zaytFieldIcons.accountNotification,
  },
];

function AccountSidebar() {
  const { id } = useParams();
  const { handleLogout } = useContext(AuthContext);
  const LogoutIcon = zaytFieldIcons.accountLogout;
  const MenuIcon = zaytFieldIcons.listView;
  const CloseIcon = zaytFieldIcons.remove;
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const closeDrawer = () => setIsDrawerOpen(false);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const tabletLayout = window.matchMedia("(min-width: 768px)");
    function closeOnResize(event) {
      if (event.matches) setIsDrawerOpen(false);
    }
    tabletLayout.addEventListener("change", closeOnResize);
    return () => tabletLayout.removeEventListener("change", closeOnResize);
  }, [isDrawerOpen]);

  return (
    <div className="account-sidebar-shell flex-shrink-0 ">
      <button
        type="button"
        className="account-sidebar__toggle d-inline-flex d-md-none align-items-center gap-2 my-3  "
        onClick={() => setIsDrawerOpen(true)}
      >
        <MenuIcon className="account-sidebar__icon" />
        <span>Account menu</span>
      </button>
      {isDrawerOpen && (
        <div
          className="offcanvas-backdrop fade show d-md-none"
          onClick={closeDrawer}
        />
      )}
      <div
        id="account-sidebar-drawer"
        className={`offcanvas-md offcanvas-end account-sidebar__drawer${isDrawerOpen ? " show" : ""}`}
        data-scroll-lock={isDrawerOpen ? "true" : undefined}
      >
        <div className="offcanvas-header  d-md-none gap-3">
          <h2 id="account-sidebar-title" className="account-sidebar__title">
            My Account
          </h2>
          <button
            type="button"
            className="account-sidebar__close d-inline-flex align-items-center justify-content-center ms-auto"
            onClick={closeDrawer}
          >
            <CloseIcon className="account-sidebar__icon" />
          </button>
        </div>
        <div className="offcanvas-body p-0">
          <nav className="account-sidebar w-100 ps-0 p-3">
            <ul className="nav flex-column gap-1">
              {accountLinks.map(({ path, label, icon: Icon }) => (
                <li className="nav-item" key={label}>
                  {path ? (
                    <NavLink
                      to={`/account/${encodeURIComponent(id)}/${path}`}
                      onClick={() => setIsDrawerOpen(false)}
                      className={({ isActive }) =>
                        `account-sidebar__item d-flex align-items-center gap-3${isActive ? " account-sidebar__item--active" : ""}`
                      }
                    >
                      <Icon className="account-sidebar__icon flex-shrink-0" />
                      <span>{label}</span>
                    </NavLink>
                  ) : (
                    <span
                      className="account-sidebar__item account-sidebar__item--disabled d-flex align-items-center gap-3"
                      title="Payment methods are not available yet"
                    >
                      <Icon className="account-sidebar__icon flex-shrink-0" />
                      <span>{label}</span>
                    </span>
                  )}
                </li>
              ))}
            </ul>
            <div className="account-sidebar__logout mt-4 pt-3">
              <button
                type="button"
                className="account-sidebar__item d-flex align-items-center gap-3 w-100 text-start"
                onClick={() => {
                  setIsDrawerOpen(false);
                  handleLogout();
                }}
              >
                <LogoutIcon className="account-sidebar__icon flex-shrink-0" />
                <span>Log out</span>
              </button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default AccountSidebar;
