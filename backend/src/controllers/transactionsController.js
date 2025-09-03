import { sql } from "../config/db.js";

export async function getAllCDRRecords(req, res) {
  try {
    const records = await sql`
      SELECT
        call_timestamp,
        call_end_time,
        call_duration,
        caller_number,
        callee_number,
        call_type,
        release_cause,
        imsi,
        imei,
        mcc,
        mnc,
        lac,
        cell_id,
        recent_callee_count,
        hour,
        call_duration_min,
        predicted_fraud_type,
        confidence
      FROM cdr_records
      ORDER BY id ASC
    `;
    
    console.log(records); // 👉 ça va s’afficher dans la console serveur
    res.json(records);    // 👉 ça renvoie les données au navigateur ou Postman
  } catch (error) {
    console.error("Erreur lors de la récupération des enregistrements :", error);
    res.status(500).json({ error: "Erreur serveur lors de la récupération des données" });
  }
}


