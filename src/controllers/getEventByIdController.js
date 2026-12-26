import sendJsonResponse from "../utils/sendJsonResponse.js";

function getEventByIdController(req, res, eventStore) {
  try {
    const url = new URL(req.url, "http://localhost:3000");
    const urlDetails = url.pathname.match(/^\/events\/([^/]+)$/);
    const id = urlDetails[1];

    const eventDetails = eventStore.getEventById(id);

    if (eventDetails) {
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
    sendJsonResponse(res, 500, {
      message: "Internal Server Error",
    });
  }
}

export default getEventByIdController;
