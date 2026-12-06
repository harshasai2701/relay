import eventStore from "./services/eventStore.js";
import persistEvent from "./services/event-persistence.js";
import deliverWebhook from "./services/deliverWebook.js";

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

// console.log(eventStore1.getEventById("event-1"));
// console.log(eventStore1.getEventById("event-9")); // undefined
// console.log(eventStore1.events); // undefined

console.log(eventStore1.getAllEvents());

// Implementing persistentEvent function using async await
async function main(event){
    try{
        console.log("Input event : ", event);
        console.log("Before event persistent line");
        const e1 = await persistEvent(event);
        console.log("Persisted Event : ",e1);
        console.log("After event persistent line");
        return e1;
    }
    catch(error){
        console.error(error);
    }
};

const persistedEvent = await main(event1);
console.log("Data : ", persistedEvent);

async function webHookDelivery(endpoint,event){
    try{
        const e1 = await deliverWebhook(endpoint, event);
        return e1;
    }
    catch(error){
        console.error(error);
    }
};

const endpoint1 = "/endpoint1";
console.time("timer1");
const eventDelivery = await webHookDelivery(endpoint1,event1);
console.log("Event detials and Delivery Status :",eventDelivery);
console.timeEnd("timer1");

// Sequential- delivery 
console.time("Sequential");
const result1 = await deliverWebhook("/endpoint1", event1);
const result2 = await deliverWebhook("/endpoint2", event1);
const result3 = await deliverWebhook("/endpoint3", event1);
console.log(result1,result2,result3);
console.timeEnd("Sequential");


// Concurrent Delivery
console.time("concurrent");
const results = await Promise.all([
    deliverWebhook("/endpoint1", event1),
    deliverWebhook("/endpoint2", event1),
    deliverWebhook("/endpoint3", event1),
]);
console.log(results);
console.timeEnd("concurrent");