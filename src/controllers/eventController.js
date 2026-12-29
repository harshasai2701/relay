import parseRequestBody from "../utils/parseRequestBody.js";
import sendJsonResponse from "../utils/sendJsonResponse.js";
import {createEvent} from "../repositories/eventRepository.js";
import { randomUUID } from "node:crypto";
import AppError from "../utils/AppError.js";

async function eventController(req, res) {

  try {
    const parsedData = await parseRequestBody(req);
    console.log("Body recieved : ", parsedData);
    if (!parsedData.type || !parsedData.payload) {
      throw new AppError("Type and Payload are required", 400);
    }
    
    const event = {
      id : randomUUID(),
      type : parsedData.type,
      payload : parsedData.payload,
    }

    const result = await createEvent(event);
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
