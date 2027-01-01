import {
  createEvent,
  getPendingEvents,
  claimPendingEvents,
  markEventAsDelivered,
  markEventAsFailed
} from "../repositories/eventRepository.js";
import AppError from "../utils/AppError.js";
import { randomUUID } from "node:crypto";

async function createEventService(parsedData) {
  if (!parsedData.type || !parsedData.payload) {
    throw new AppError("Type and Payload are required", 400);
  }
  const event = {
    id: randomUUID(),
    type: parsedData.type,
    payload: parsedData.payload,
  };

  const result = await createEvent(event);
  return result;
}

async function getPendingEventsService() {
    return getPendingEvents();
}

async function claimPendingEventsService(batchSize, workerId) {
    return claimPendingEvents(batchSize, workerId);
}

async function markEventAsDeliveredService(eventId, workerId){
  return markEventAsDelivered(eventId, workerId);
}

async function markEventAsFailedService(eventId, workerId, errorMessage) {
  return markEventAsFailed(eventId, workerId, errorMessage);
}

export {createEventService, getPendingEventsService, claimPendingEventsService, markEventAsDeliveredService, markEventAsFailedService} ;
