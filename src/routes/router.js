import healthController from "../controllers/healthController.js";
import eventController from "../controllers/eventController.js";
import getEventsController from "../controllers/getEventsController.js";
import getEventByIdController from "../controllers/getEventByIdController.js";

function router(req, res) {
  const url = new URL(req.url, "http://localhost:3000");

  if (req.method === "GET" && url.pathname === "/health") {
    healthController(req, res);
    return;
  }

  if (req.method === "POST" && url.pathname === "/events") {
    eventController(req, res);
    return;
  }

  if (req.method === "GET" && url.pathname === "/events") {
    getEventsController(req, res);
    return;
  }

  if (req.method === "GET" && /^\/events\/[^/]+$/.test(url.pathname)) {
    getEventByIdController(req, res);
    return;
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
}

export default router;
