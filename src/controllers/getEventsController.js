import { getAllEvents } from "../repositories/eventRepository.js";
import sendJsonResponse from "../utils/sendJsonResponse.js";

async function getEventsController(req, res) {
  try {
    const events = await getAllEvents();
    sendJsonResponse(res, 200, {
      message: "Events Retrieved",
      events,
    });
  } catch (error) {
    console.error("Event controller error : ", error);
    const statusCode = error.statusCode || 500;
    sendJsonResponse(res, statusCode, {
      message: statusCode === 500 ? "Internal Server Error" : error.message,
    });
  }
}

export default getEventsController;
