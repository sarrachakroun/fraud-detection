import { neon } from "@neondatabase/serverless";
import "dotenv/config";

// Creates a SQL connection using our DB URL
export const sql = neon(process.env.DATABASE_URL);

export async function initDB() {
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS cdr_records (
        id SERIAL PRIMARY KEY,
        call_timestamp TIMESTAMP,
        call_end_time TIMESTAMP,
        call_duration INT,
        caller_number VARCHAR,
        callee_number VARCHAR,
        call_type VARCHAR,
        release_cause INT,
        imsi VARCHAR,
        imei VARCHAR,
        mcc INT,
        mnc INT,
        lac INT,
        cell_id INT,
        recent_callee_count DOUBLE PRECISION,
        hour INT,
        call_duration_min DOUBLE PRECISION,
        shared_imei_flag BOOLEAN,
        sim_cloning_flag BOOLEAN,
        predicted_fraud_type VARCHAR,
        confidence DOUBLE PRECISION
      )
    `;

    console.log("✅ Database initialized successfully");
  } catch (error) {
    console.error("❌ Error initializing DB:", error.message);
    process.exit(1); // status code 1 means failure, 0 success
  }
}
