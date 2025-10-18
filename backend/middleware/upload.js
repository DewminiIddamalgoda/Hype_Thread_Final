// // const multer = require('multer');
// // const path = require('path');
// // const fs = require('fs');

// // const UPLOAD_DIR = process.env.UPLOAD_PATH || 'uploads';
// // if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

// // const storage = multer.diskStorage({
// //   destination: (req, file, cb) => cb(null, UPLOAD_DIR),
// //   filename: (req, file, cb) => {
// //     const safe = Date.now() + '-' + file.originalname.replace(/\s+/g, '-');
// //     cb(null, safe);
// //   }
// // });

// // const fileFilter = (req, file, cb) => {
// //   // allow images only
// //   const ext = path.extname(file.originalname).toLowerCase();
// //   if (['.png', '.jpg', '.jpeg', '.webp'].includes(ext)) cb(null, true);
// //   else cb(new Error('Only image files are allowed'), false);
// // };

// // const upload = multer({ storage, fileFilter });

// // module.exports = upload;


// import multer from "multer";
// import path from "path";
// import { fileURLToPath } from "url";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// const storage = multer.diskStorage({
//   destination: (_req, _file, cb) => {
//     cb(null, path.join(__dirname, "..", "uploads"));
//   },
//   filename: (_req, file, cb) => {
//     const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     const ext = path.extname(file.originalname) || ".png";
//     cb(null, `${unique}${ext}`);
//   },
// });

// const fileFilter = (_req, file, cb) => {
//   // accept basic image types
//   if (/^image\/(png|jpeg|jpg|webp)$/.test(file.mimetype)) return cb(null, true);
//   cb(new Error("Only image files are allowed"));
// };

// const upload = multer({
//   storage,
//   fileFilter,
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
// });

// export default upload;

import multer from "multer";
import fs from "fs";
import path from "path";

// Absolute directory for disk storage
const UPLOAD_DIR = path.resolve(
  process.cwd(),
  process.env.UPLOAD_PATH || "uploads"
);

// Ensure folder exists
if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = (path.extname(file.originalname) || ".png").toLowerCase();
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-z0-9-_]+/gi, "-")
      .toLowerCase();
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${base}-${unique}${ext}`);
  }
});

const fileFilter = (_req, file, cb) => {
  if (/^image\/(png|jpe?g|webp)$/i.test(file.mimetype)) return cb(null, true);
  cb(new Error("Only image files (png/jpg/jpeg/webp) are allowed"));
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB
});

export default upload;
export { UPLOAD_DIR };