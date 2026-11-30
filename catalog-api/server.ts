import { createServer } from "node:http";
import { Service } from "json-server/lib/service.js";
import { Low, Memory } from "lowdb";
import catalog from "./catalog.json" with { type: "json" };
import demoAccount from "./demo-account.json" with { type: "json" };

const service = new Service(new Low(new Memory(), { ...catalog, "demo-account": demoAccount }));
const resources = new Set(["products", "categories", "demo-account"]);

const server = createServer((request, response) => {
  const resource = (request.url ?? "/").split("?", 1)[0].slice(1);
  response.setHeader("Access-Control-Allow-Origin", "*");

  if (!resources.has(resource)) {
    response.writeHead(404).end();
    return;
  }

  if (request.method === "OPTIONS") {
    response.writeHead(204, { "Access-Control-Allow-Methods": "GET" }).end();
    return;
  }

  if (request.method !== "GET") {
    response.writeHead(405, { Allow: "GET, OPTIONS" }).end();
    return;
  }

  response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  response.end(JSON.stringify(service.find(resource, { where: {} })));
});

server.listen(Number(process.env.PORT ?? 3000));
