import generateId from "../utils/idGenerator.js";

function eventStore() {
  const events = [];
  let generateEventId = generateId();
  return {
    createEvent(type, payload) {
      const event = {
        id: generateEventId(),
        type: type,
        payload: payload,
        status: "pending",
        createdAt: new Date().toISOString(),
      };
      events.push(event);
      
      return event;
    },

    getEventById(eventId){
        return events.find((event=> event.id === eventId));
    },

    getAllEvents() {
        return events.map(event => ({ ...event }));
    }
  };
};

export default eventStore;
