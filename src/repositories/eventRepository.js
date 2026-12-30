import pool from "../config/database.js";

async function createEvent(event) {
    try{
        const {id,type,payload}=event;
        const result = await pool.query(`INSERT INTO events (id, type, payload) VALUES ($1, $2, $3) RETURNING *`,[id,type,payload]);
        return result.rows[0];
    }
    catch(error){
        console.error("Error : ",error.message);
        throw error;
    }
}

async function getAllEvents() {
    try{
        const result = await pool.query(`SELECT * FROM events ORDER BY created_at DESC;`);
        return result.rows;
    }
    catch(error){
        console.error("Error : ",error.message);
        throw error;
    }
}

async function getEventById(id) {
    try{
        const result = await pool.query(`SELECT * FROM events WHERE id=$1`,[id]);
        if(result.rows.length === 0){
            return undefined;
        }
        return result.rows[0];
    }
    catch(error){
        console.error("Error : ",error.message);
        throw error;
    }
}

async function getPendingEvents() {
    try{
        const result = await pool.query(`SELECT * FROM events WHERE status='pending' ORDER BY created_at ASC`);
        return result.rows;
    }
    catch(error){
        console.error("Error : ",error.message);
        throw error;
    }
}


export { createEvent, getAllEvents, getEventById , getPendingEvents };