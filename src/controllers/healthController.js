import sendJsonResponse from "../utils/sendJsonResponse.js";

function healthController(req, res) {
  sendJsonResponse(res, 200, {
    status: "healthy",
  });
}

export default healthController;