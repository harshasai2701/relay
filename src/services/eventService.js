import { createEvent } from "../repositories/eventRepository.js";
import AppError from "../utils/AppError.js";
import {randomUUID} from "node:crypto";

async function eventService(parsedData) {
    if (!parsedData.type || !parsedData.payload) {
      throw new AppError("Type and Payload are required", 400);
    }
    const event = {
      id : randomUUID(),
      type : parsedData.type,
      payload : parsedData.payload,
    }

    const result = await createEvent(event);
    return result;
};

export default eventService;