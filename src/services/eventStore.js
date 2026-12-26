import generateId from "../utils/idGenerator.js";

function eventStore() {
  const events = [];
  let generateEventId = generateId();
  return {
    createEvent(type, payload) {
      const event = {
        id: generateEventId(),
        type: type,
        payload: structuredClone(payload),
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      events.push(event);      
      return structuredClone(event);;
    },

    getEventById(eventId) {
      const event = events.find((event) => event.id === eventId);
      return event ? structuredClone(event) : undefined;
    },

    getAllEvents() {
      return events.map((event) => structuredClone(event));
    },
  };
}

export default eventStore;
