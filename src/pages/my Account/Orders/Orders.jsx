import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../context/Context";
import { Link, useParams } from "react-router";
import { calculateOrderTotals } from "../../../data/orderPricing";
import { resolveProductImage } from "../../../data/productImages.js";
import "./Orders.css";

function OrderStatus({ status }) {
  return (
    <span className={`account-orders__status account-orders__status--${status.toLowerCase()} badge`}>
      {status}
    </span>
  );
}

function Orders() {
  const { id: userId } = useParams();
  const { accountFetch } = useContext(AuthContext);
  const [orderResult, setOrderResult] = useState(null);
  const result = orderResult?.userId === userId ? orderResult : null;
  const orders = result?.orders?.map((order) => ({
    ...order,
    dateLabel: new Date(order.date).toLocaleDateString("en-US", { dateStyle: "medium" }),
    amount: calculateOrderTotals(order).total.toFixed(2),
    itemCount: order.items.reduce((sum, item) => sum + item.quantity, 0),
    path: encodeURIComponent(order.id),
    previewImage: resolveProductImage(order.items[0]?.image),
  })) ?? [];

  useEffect(() => {
    let ignoreResponse = false;

    async function fetchOrders() {
      try {
        const filter = { userId: { eq: userId } };
        const query = new URLSearchParams({ _where: JSON.stringify(filter), _sort: "-date" });
        const response = await accountFetch(`/orders?${query}`);
        if (!response.ok) throw new Error("Could not load your orders");
        const orders = await response.json();
        if (!ignoreResponse) setOrderResult({ userId, orders });
      } catch {
        if (!ignoreResponse) setOrderResult({ userId, error: "Could not load your orders. Please try again." });
      }
    }

    fetchOrders();
    return () => { ignoreResponse = true; };
  }, [userId, accountFetch]);

  return (
    <section className="account-orders w-100">
      <h1 className="account-orders__title mb-4">Your Orders</h1>
      {!result && <p>Loading your orders...</p>}
      {result?.error && <p>{result.error}</p>}
      {result?.orders?.length === 0 && <p>You have no orders yet.</p>}
      {orders.length > 0 && <div className="table-responsive d-none d-xl-block">
        <table className="account-orders__table table align-middle mb-0">
          <thead>
            <tr>
              <th scope="col">Product</th>
              <th scope="col">Order</th>
              <th scope="col">Date</th>
              <th scope="col">Items</th>
              <th scope="col">Status</th>
              <th scope="col" className="text-end">Amount</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>
                  <div className="d-flex align-items-center gap-3">
                    {order.previewImage && <img className="account-orders__image flex-shrink-0" src={order.previewImage} alt="" />}
                    <div>
                      <p className="account-orders__product mb-1">{order.items[0]?.name}</p>
                      <span className="account-orders__size">{order.items.length > 1 ? `+${order.items.length - 1} more` : order.items[0]?.size}</span>
                    </div>
                  </div>
                </td>
                <td>#{order.id}</td>
                <td>{order.dateLabel}</td>
                <td>{order.itemCount}</td>
                <td>
                  <OrderStatus status={order.status} />
                </td>
                <td className="text-end">${order.amount}</td>
                <td><Link className="account-orders__details-link" to={order.path}>View Details</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>}
      {orders.length > 0 && (
        <ul className="account-orders__cards d-grid d-xl-none gap-3">
          {orders.map((order) => (
            <li className="account-orders__card p-3" key={order.id}>
              <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <h2 className="account-orders__product">Order #{order.id}</h2>
                <OrderStatus status={order.status} />
              </div>
              {order.items[0] && (
                <div className="d-flex align-items-center gap-3 mb-3">
                  {order.previewImage && <img className="account-orders__image flex-shrink-0" src={order.previewImage} alt="" />}
                  <p>{order.items[0].name}{order.items.length > 1 && ` +${order.items.length - 1} more`}</p>
                </div>
              )}
              <dl className="account-orders__card-data m-0">
                <div><dt>Date</dt><dd>{order.dateLabel}</dd></div>
                <div><dt>Items</dt><dd>{order.itemCount}</dd></div>
                <div><dt>Total</dt><dd>${order.amount}</dd></div>
              </dl>
              <Link className="account-orders__details-link" to={order.path}>View Details</Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default Orders
