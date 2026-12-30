import parseRequestBody from "../utils/parseRequestBody.js";
import sendJsonResponse from "../utils/sendJsonResponse.js";
import eventService from "../services/eventService.js";

async function eventController(req, res) {

  try {
    const parsedData = await parseRequestBody(req);
    const result = await eventService(parsedData);
    sendJsonResponse(res,201,{
      message : "Event Created",
      result
    });
  } catch (error) {
    console.error("Event controller error : ", error);
    const statusCode = error.statusCode || 500;
    sendJsonResponse(res, statusCode, {
        message: statusCode === 500
            ? "Internal Server Error"
            : error.message
    });
}
};

export default eventController;
