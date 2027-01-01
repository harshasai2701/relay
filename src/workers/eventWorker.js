import {
  claimPendingEventsService,
  markEventAsDeliveredService,
  markEventAsFailedService,
} from "../services/eventService.js";
import deliverWebhook from "../services/deliveryHandler.js";
import dotenv from "dotenv";

dotenv.config();

const POLLING_INTERVAL = 2000;
const BATCH_SIZE = 2;
const WORKER_ID = process.env.WORKER_ID || "worker-1";
const destinationUrl = process.env.WEBHOOK_URL;

async function eventWorker() {
  if (!destinationUrl) {
    throw new Error("WEBHOOK_URL is not configured");
  }
  console.log("Starting Relay Event Worker...");
  while (true) {
    const result = await claimPendingEventsService(BATCH_SIZE, WORKER_ID);
    console.log("Pending Events found : ", result.length);

    for (const event of result) {
      try {
        console.log("Processing Candidate :");
        //console.log("Id :", event.id);
        console.log("Type :", event.type);
        const res = await deliverWebhook(event, destinationUrl);
        console.log("Event id : ", event.id);
        console.log("Delivery successful:", res.success);
        console.log("HTTP Status Code:", res.statusCode);
        if (res.success) {
          const updatedEvent = await markEventAsDeliveredService(
            event.id,
            WORKER_ID,
          );
          if (updatedEvent) {
            console.log("Event marked as delivered:", updatedEvent.id);
          } else {
            console.log(
              "Could not mark event as delivered. Ownership lost:",
              event.id,
            );
          }
        } else {
          const errorMessage = res.statusCode
            ? `Webhook returned HTTP ${res.statusCode}`
            : "Webhook request failed due to a network error";

          const failedEvent = await markEventAsFailedService(
            event.id,
            WORKER_ID,
            errorMessage,
          );

          if (failedEvent) {
            console.log("Event failure recorded:", failedEvent.id);
            console.log("Attempt count:", failedEvent.attempt_count);
            console.log("New status:", failedEvent.status);
            console.log("Next attempt:", failedEvent.next_attempt_at);
          } else {
            console.log("Could not record failure. Ownership lost:", event.id);
          }
        }
      } catch (error) {
        console.error("Unexpected error processing event:", event.id);
        console.error("Error:", error.message);
      }
    }

    //pause the while loop without blocking NodeJs event loop
    await new Promise((resolve) => {
      setTimeout(resolve, POLLING_INTERVAL);
    });
  }
}

eventWorker().catch((error) => {
  console.error("Worker failed:", error);
  process.exitCode = 1;
});

export default eventWorker;
