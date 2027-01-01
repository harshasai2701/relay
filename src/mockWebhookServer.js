import http from "node:http";
import parseRequestBody from "./utils/parseRequestBody.js";
import sendJsonResponse from "./utils/sendJsonResponse.js";

const PORT = 4000;

const server = http.createServer(async (req, res) => {
  if (req.url !== "/webhook" || req.method !== "POST") {
    sendJsonResponse(res, 404, {
      message: "Route not found",
    });
    return;
  }

  const event = await parseRequestBody(req);
  console.log("Received Event :", event);
    sendJsonResponse(res, 200, {
      message: "Event received successfully",
    });
  // sendJsonResponse(res, 500, {
  //   message: "Internal Server Error",
  // });
});

server.listen(PORT, () => {
  console.log(`Mock Webhook Server listening on port ${PORT}`);
});
