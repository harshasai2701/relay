import pool from "../config/database.js";

async function createEvent(event) {
  try {
    const { id, type, payload } = event;
    const result = await pool.query(
      `INSERT INTO events (id, type, payload) VALUES ($1, $2, $3) RETURNING *`,
      [id, type, payload],
    );
    return result.rows[0];
  } catch (error) {
    console.error("Error : ", error.message);
    throw error;
  }
}

async function getAllEvents() {
  try {
    const result = await pool.query(
      `SELECT * FROM events ORDER BY created_at DESC;`,
    );
    return result.rows;
  } catch (error) {
    console.error("Error : ", error.message);
    throw error;
  }
}

async function getEventById(id) {
  try {
    const result = await pool.query(`SELECT * FROM events WHERE id=$1`, [id]);
    if (result.rows.length === 0) {
      return undefined;
    }
    return result.rows[0];
  } catch (error) {
    console.error("Error : ", error.message);
    throw error;
  }
}

async function getPendingEvents() {
  try {
    const result = await pool.query(
      `SELECT * FROM events WHERE status='pending' ORDER BY created_at ASC`,
    );
    return result.rows;
  } catch (error) {
    console.error("Error : ", error.message);
    throw error;
  }
}

async function claimPendingEvents(batchSize, workerId) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    // Step 2: Select eligible events and lock them.
    const result = await client.query(
      `SELECT * FROM events
       WHERE
      status = 'pending'
      OR (
        status = 'retry'
        AND next_attempt_at <= NOW()
      )
      OR (
        status = 'processing'
        AND lease_expires_at <= NOW()
      )
      ORDER BY created_at ASC
      LIMIT $1
      FOR UPDATE SKIP LOCKED`,
      [batchSize],
    );

    //If result.rows is empty, there are no eligible events to claim. We should skip the UPDATE and commit the transaction.
    if (result.rows.length === 0) {
      await client.query("COMMIT");
      return [];
    }

    // Step 3: Update their status and lease metadata.
    const eventIds = result.rows.map((event) => event.id);
    //parameterized query to update the db records
    const updateResult = await client.query(
      `UPDATE events
     SET
        status = 'processing',
        locked_by = $1,
        locked_at = NOW(),
        lease_expires_at = NOW() + INTERVAL '30 seconds',
        next_attempt_at = NULL
     WHERE id = ANY($2)
     RETURNING *`,
      [workerId, eventIds],
    );

    // Step 4: Commit the transaction.
    await client.query("COMMIT");
    return updateResult.rows;
  } catch (error) {
    try {
      await client.query("ROLLBACK");
    } catch (rollbackError) {
      console.error("Rollback failed:", rollbackError.message);
    }

    throw error;
  } finally {
    client.release();
  }
}

async function markEventAsDelivered(eventId, workerId) {
  const result = await pool.query(
    `UPDATE events
    SET
    status = 'delivered',
    locked_by = NULL,
    locked_at = NULL,
    lease_expires_at = NULL
    WHERE id = $1
    AND locked_by = $2
    AND status = 'processing'
    RETURNING *;`,
    [eventId, workerId],
  );

  return result.rows[0];
}

async function markEventAsFailed(eventId, workerId, errorMessage) {
  const res = await pool.query(
    `UPDATE events
SET
    attempt_count = attempt_count + 1,
    last_error = $3,

    next_attempt_at = CASE
      WHEN attempt_count+1 < 3 THEN NOW()+INTERVAL '1 second'*(5*power(2,attempt_count))
      ELSE NULL
    END,


    status = CASE
        WHEN attempt_count + 1 >= 3 THEN 'dead_letter'
        ELSE 'retry'
    END,

    locked_by = NULL,
    locked_at = NULL,
    lease_expires_at = NULL

WHERE id = $1
  AND locked_by = $2
  AND status = 'processing'

RETURNING *;`,
    [eventId, workerId, errorMessage],
  );

  return res.rows[0];
}

export {
  createEvent,
  getAllEvents,
  getEventById,
  getPendingEvents,
  claimPendingEvents,
  markEventAsDelivered,
  markEventAsFailed,
};
