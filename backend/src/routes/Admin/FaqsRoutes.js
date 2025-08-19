// FaqsRoutes.js
"use strict";

const express = require("express");
const FaqsController = require("../../controllers/Admin/FaqsController.js");

const router = express.Router();

// FAQ routes
router.get("/faqs", FaqsController.get_faqs);
router.post("/faqs", FaqsController.create_faq);
router.get("/faqs/:item_id", FaqsController.get_faq);
router.put("/faqs/:item_id", FaqsController.update_faq);
router.delete("/faqs/:item_id", FaqsController.delete_faq);

module.exports = router;
