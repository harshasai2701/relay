import eventStore from "./services/eventStore.js";

const eventStore1 = eventStore();
const event1 = eventStore1.createEvent("order.created", {
    orderId: "ORD-123"
});

const event2 = eventStore1.createEvent("order.awaiting",{
    orderId : " ORD-453"
});

const event3 = eventStore1.createEvent("order.pending",{
    orderId : " ORD-222"
});

const event4 = eventStore1.createEvent("order.awaiting",{
    orderId : " ORD-111"
});

const event5 = eventStore1.createEvent("order.created",{
    orderId : " ORD-999"
});

console.log(eventStore1.getEventById("event-1"));
console.log(eventStore1.getEventById("event-9")); // undefined
console.log(eventStore1.events); // undefined

console.log(eventStore1.getAllEvents());