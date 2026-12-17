import healthController from "../controllers/healthController.js";
import eventController from "../controllers/eventController.js";

function router(req, res, store) {
  if (req.method === "GET" && req.url === "/health") {
    healthController(req, res);
    return;
  }

  if (req.method === "POST" && req.url === "/events") {
    eventController(req, res, store);
    return;
  }

  res.writeHead(404, { "content-type": "application/json" });
  res.end(JSON.stringify({ message: "Route not found" }));
}

export default router;
