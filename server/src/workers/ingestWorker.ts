import "dotenv/config";
import { DistrictPerformance } from "../models/perfSchema";

/**
 * Fetch MGNREGA data from the API
 */
export async function fetchMGNREGAData() {
  const url = `${process.env.GOV_API_BASE}?api-key=${process.env.GOV_API_KEY}&format=json`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.error(`❌ Fetch failed: ${response.status} ${response.statusText}`);
      return [];
    }

    const data = await response.json();
    return data.records || [];
  } catch (err) {
    console.error("❌ Error fetching MGNREGA data:", err);
    return [];
  }
}

/**
 * Save or update fetched records in MongoDB
 */
export async function runIngestion(records: any[]) {
  for (const record of records) {
    try {
      await DistrictPerformance.updateOne(
        {
          district: record.district,
          year: record.year,
          month: record.month,
        },
        { $set: record },
        { upsert: true }
      );
    } catch (err) {
      console.error(`❌ Failed to save record for ${record.district} ${record.month}/${record.year}:`, err);
    }
  }
}

