// // const express = require('express');
// // const router = express.Router();
// // const upload = require('../middleware/upload');
// // const ctrl = require('../controllers/tshirtController');

// // // allow multiple files: frontTexture, backTexture
// // const multiUpload = upload.fields([
// //   { name: 'frontTexture', maxCount: 1 },
// //   { name: 'backTexture', maxCount: 1 }
// // ]);

// // router.get('/', ctrl.getTShirts);
// // router.post('/', multiUpload, ctrl.createTShirt);
// // router.put('/:id', multiUpload, ctrl.updateTShirt);
// // router.delete('/:id', ctrl.deleteTShirt);

// // module.exports = router;



// import express from "express";
// import upload from "../middleware/upload.js";
// import {
//   getTShirts,
//   createTShirt,
//   updateTShirt,
//   deleteTShirt,
// } from "../controllers/tshirtController.js";

// const router = express.Router();

// // allow multiple files: frontTexture, backTexture
// const multiUpload = upload.fields([
//   { name: "frontTexture", maxCount: 1 },
//   { name: "backTexture", maxCount: 1 },
// ]);

// router.get("/", getTShirts);
// router.post("/", multiUpload, createTShirt);
// router.put("/:id", multiUpload, updateTShirt);
// router.delete("/:id", deleteTShirt);

// export default router; // default export is the Router instance

import express from "express";
import upload from "../middleware/upload.js";
import {
  getTShirts,
  createTShirt,
  updateTShirt,
  deleteTShirt,
  getCustomizationReport
} from "../controllers/tshirtController.js";

const router = express.Router();

// Accept up to one file for each side, plus a general image field for product catalog
const multiUpload = upload.fields([
  { name: "frontTexture", maxCount: 1 },
  { name: "backTexture", maxCount: 1 },
  { name: "image", maxCount: 1 } // For product catalog uploads
]);

// Report endpoint MUST come before /:id routes
router.get("/report", getCustomizationReport);
router.get("/", getTShirts);
router.post("/", multiUpload, createTShirt);
router.put("/:id", multiUpload, updateTShirt);
router.delete("/:id", deleteTShirt);

export default router;
