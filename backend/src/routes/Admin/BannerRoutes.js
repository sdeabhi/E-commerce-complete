// Admin/BannerRoutes.js
"use strict";

const express = require("express");
const BannerController = require("../../controllers/Admin/BannerController.js");

const router = express.Router();

// Banner routes (not FAQ routes)
router.get("/banner", BannerController.get_banners);

module.exports = router;
