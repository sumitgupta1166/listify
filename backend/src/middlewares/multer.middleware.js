import multer from "multer";
import fs from "fs";
import path from "path";

const tempDir = path.join(process.cwd(), "public", "temp");
if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir, { recursive: true });

const storage = multer.diskStorage({
  destination: function(req, file, cb) {
    cb(null, tempDir);
  },
  filename: function(req, file, cb) {
    // keep original name but add timestamp to avoid collisions
    const ts = Date.now();
    const name = `${ts}-${file.originalname}`;
    cb(null, name);
  }
});

export const upload = multer({ 
  storage,
  fileFilter: (req, file, cb) => {
    const allowed = ["text/csv", "application/vnd.ms-excel", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"];
    if (allowed.includes(file.mimetype)) cb(null, true);
    else cb(new Error("Invalid file type. Only csv, xls, xlsx allowed."));
  },
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});
