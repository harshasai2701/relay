import healthController from "../controllers/healthController.js";
import eventController from "../controllers/eventController.js";
import getEventsController from "../controllers/getEventsController.js";
import getEventByIdController from "../controllers/getEventByIdController.js";

function router(req, res, store) {
  const url = new URL(req.url, "http://localhost:3000");

  if (req.method === "GET" && req.url === "/health") {
    healthController(req, res);
    return;
  }

  if (req.method === "POST" && req.url === "/events") {
    eventController(req, res, store);
    return;
  }

  if (req.method === "GET" && req.url === "/events") {
    getEventsController(req, res, store);
    return;
  }

  if (req.method === "GET" && url.pathname === "/events"){
    getEventByIdController(req, res, store);
    return;
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
}

export default router;
