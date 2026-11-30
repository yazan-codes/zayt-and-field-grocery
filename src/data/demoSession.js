import { v4 as uuidv4 } from "uuid";
import demoAccountTemplate from "../../catalog-api/demo-account.json" with { type: "json" };

export const DEMO_ACCOUNT_ID = demoAccountTemplate.user.id;
const storageKey = "zayt-and-field.demo-account";

function isDemoSession(session) {
  return session?.user?.id === DEMO_ACCOUNT_ID
    && Array.isArray(session.addresses)
    && Array.isArray(session.orders);
}

export function readDemoSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(storageKey));
    return isDemoSession(session) ? session : null;
  } catch {
    return null;
  }
}

function saveDemoSession(session) {
  sessionStorage.setItem(storageKey, JSON.stringify(session));
}

export async function openDemoSession(catalogUrl) {
  const existing = readDemoSession();
  if (existing) return existing;

  let session = demoAccountTemplate;
  if (catalogUrl) {
    const response = await fetch(`${catalogUrl}/demo-account`);
    if (!response.ok) throw new Error("Could not load the demo account");
    session = await response.json();
  }
  if (!isDemoSession(session)) throw new Error("Invalid demo account data");

  saveDemoSession(session);
  return session;
}

export function clearDemoSession() {
  if (readDemoSession()) sessionStorage.removeItem(storageKey);
}

function missingResource() {
  return new Response(null, { status: 404 });
}

function requestDemoAddress(session, id, method, body) {
  if (method === "GET" && !id) return Response.json(session.addresses);
  if (method === "POST" && !id) {
    const address = { ...JSON.parse(body), id: uuidv4(), userId: session.user.id };
    session.addresses.push(address);
    saveDemoSession(session);
    return Response.json(address, { status: 201 });
  }

  const address = session.addresses.find((entry) => entry.id === id);
  if (!address) return missingResource();
  if (method === "PATCH") {
    Object.assign(address, JSON.parse(body), { id, userId: session.user.id });
    saveDemoSession(session);
    return Response.json(address);
  }
  if (method === "DELETE") {
    session.addresses = session.addresses.filter((entry) => entry.id !== id);
    if (session.user.defaultAddressId === id) session.user.defaultAddressId = null;
    saveDemoSession(session);
    return new Response(null, { status: 204 });
  }
  return missingResource();
}

function requestDemoOrder(session, query, method, body) {
  if (method === "POST") {
    const order = { ...JSON.parse(body), id: uuidv4(), userId: session.user.id };
    session.orders.push(order);
    saveDemoSession(session);
    return Response.json(order, { status: 201 });
  }
  if (method !== "GET") return missingResource();

  const { id, userId } = JSON.parse(query.get("_where") ?? "{}");
  if (userId?.eq !== session.user.id) return Response.json([]);
  const orders = session.orders.filter((order) => !id || order.id === id.eq);
  return Response.json(orders.sort((a, b) => b.date.localeCompare(a.date)));
}

export function requestDemoAccount(path, { method = "GET", body } = {}) {
  const session = readDemoSession();
  if (!session) return new Response(null, { status: 401 });

  const url = new URL(path, "https://demo.invalid");
  const [, resource, rawId] = url.pathname.split("/");
  const id = rawId && decodeURIComponent(rawId);

  if (resource === "addresses") return requestDemoAddress(session, id, method, body);
  if (resource === "orders" && !id) return requestDemoOrder(session, url.searchParams, method, body);
  if (resource === "users" && id === session.user.id && method === "PATCH") {
    const changes = JSON.parse(body);
    for (const field of ["firstName", "lastName", "defaultAddressId", "notificationSettings"]) {
      if (Object.hasOwn(changes, field)) session.user[field] = changes[field];
    }
    saveDemoSession(session);
    return Response.json(session.user);
  }
  return missingResource();
}
