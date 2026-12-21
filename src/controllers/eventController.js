import parseRequestBody from "../utils/parseRequestBody.js";
import sendJsonResponse from "../utils/sendJsonResponse.js";

async function eventController(req, res, store) {

  try {
    const parsedData = await parseRequestBody(req);
    console.log("Body recieved : ", parsedData);
    if (!parsedData.type || !parsedData.payload) {
      sendJsonResponse(res,400,{
        message : "Type and Payload are required",
      });

      return;
    }

    const event = store.createEvent(parsedData.type, parsedData.payload);
    sendJsonResponse(res,201,{
      message : "Event Created",
      event
    });
  } catch (error) {
    sendJsonResponse(res,400,{
        message : "Bad Request",
    });
  }
};

export default eventController;
