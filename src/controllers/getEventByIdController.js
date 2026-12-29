import { getEventById } from "../repositories/eventRepository.js";
import sendJsonResponse from "../utils/sendJsonResponse.js";


async function getEventByIdController(req, res) {
  try {
    const url = new URL(req.url, "http://localhost:3000");
    const urlDetails = url.pathname.match(/^\/events\/([^/]+)$/);
    const id = urlDetails[1];

    const eventDetails = await getEventById(id)

    if (eventDetails!== undefined) {
      sendJsonResponse(res, 200, {
        message: `Event Retrieved with id ${id}`,
        eventDetails,
      });
    } else {
      sendJsonResponse(res, 404, {
        message: `Event Not Found with id ${id}`,
      });
    }
  } catch (error) {
    console.error("Get event controller error ", error);
    sendJsonResponse(res, 500, {
      message: "Internal Server Error",
    });
  }
}

export default getEventByIdController;
