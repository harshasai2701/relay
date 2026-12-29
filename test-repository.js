import createEvent from "./src/repositories/eventRepository.js";
import pool from "./src/config/database.js";

async function testRepository(){
    try{
        const event = {
            id : "event-2",
            type :"order.created",
            payload : {orderId:102,customerId:502}
        }
        const res = await createEvent(event);
        console.log("Repository test result : ",res);
    }
    catch(error){
        console.log("Error : ", error.message);
    }
    finally{
        await pool.end();
    }
}

testRepository();