import csvParser from "csv-parser";
import fs from "fs";
import XLSX from "xlsx";

export const parseFile = (filePath, mimeType) => {
  return new Promise((resolve, reject) => {
    // For CSV
    if (mimeType === "text/csv") {
      const results = [];
      fs.createReadStream(filePath)
        .pipe(csvParser())
        .on("data", (data) => results.push(data))
        .on("end", () => resolve(results))
        .on("error", (err) => reject(err));
      return;
    }
    // For Excel - use xlsx
    try {
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const json = XLSX.utils.sheet_to_json(sheet);
      resolve(json);
    } catch (err) {
      reject(err);
    }
  });
};

export const validateRows = (rows) => {
  // Expect columns: FirstName, Phone, Notes (case-insensitive)
  const normalized = rows.map(r => {
    const keys = Object.keys(r);
    const map = {};
    // attempt to map flexible column names
    map.firstName = r.FirstName ?? r.firstname ?? r.first_name ?? r["First Name"] ?? r.first ?? r["first"] ?? "";
    map.phone = r.Phone ?? r.phone ?? r["Phone Number"] ?? r.phoneNumber ?? r["phone number"] ?? "";
    map.notes = r.Notes ?? r.notes ?? r.note ?? "";
    return map;
  });
  // Validate each
  for (let i=0; i<normalized.length; i++){
    const r = normalized[i];
    if (!r.firstName || !r.phone) {
      return { valid: false, message: `Row ${i+1} missing required FirstName or Phone` };
    }
  }
  return { valid: true, rows: normalized };
};
