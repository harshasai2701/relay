import sendJsonResponse from "../utils/sendJsonResponse.js";

function getEventsController(req, res, eventStore) {
    const events = eventStore.getAllEvents();
    sendJsonResponse(res, 200, {
      message: "Events Retrieved",
      events,
    });
}

export default getEventsController;