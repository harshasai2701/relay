import test from "node:test";
import assert from "node:assert";

import eventStore from "../src/services/eventStore.js";
test("Creating event, Status and type check",()=>{
    const store= eventStore();
    const orderIdTest = "ORD12"
    store.createEvent("creation",{ orderId : orderIdTest});
    const event = store.getEventById("event-1");
    assert.strictEqual("pending", event.status);
    assert.strictEqual("creation",event.type);
});

test("Unique Id generation",()=>{
    const store= eventStore();
    const orderIdTest = "ORD12"
    store.createEvent("creation",{ orderId : orderIdTest});
    store.createEvent("awaiting approval",{ orderId : orderIdTest});
    const event1 = store.getEventById("event-1");
    const event2 = store.getEventById("event-2");
    assert.notStrictEqual(event1.id, event2.id);

});

test("Searching for a valid ID returns correct event",()=>{
    const store= eventStore();
    const orderIdTest = "ORD12"
    store.createEvent("creation",{ orderId : orderIdTest});
    const event1 = store.getEventById("event-1");
    assert.ok(event1.id, "event-1");
})

test("Search for a non existing event id ",()=>{
    const store = eventStore();
    const orderIdTest = "ORD12"
    store.createEvent("creation",{ orderId : orderIdTest});
    assert.equal(store.getEventById("event-999"), undefined);
})
