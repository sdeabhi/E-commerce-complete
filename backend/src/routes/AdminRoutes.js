// FaqsRoutes.js
"use strict";

const express = require("express");
const FaqsController = require("../controllers/Admin/FaqsController.js");
const BannerController = require("../controllers/Admin/BannerController.js");
const AuthController = require("../controllers/Admin/AuthController.js");
const CategoryController = require("../controllers/Admin/CategoryController.js");
const { upload, validateImage } = require("../middleware/multer.js");
const { ValidateRequest, CheckRole } = require("../middleware/ValidateRequest.js");

const router = express.Router();

// FAQ routes
router.get("/faqs", FaqsController.get_faqs);
router.post("/faqs", FaqsController.create_faq);
router.get("/faqs/:item_id", FaqsController.get_faq);
router.put("/faqs/:item_id", FaqsController.update_faq);
router.delete("/faqs/:item_id", FaqsController.delete_faq);


// Banners routes
router.get("/banner", BannerController.get_banners);
router.post('/banner', upload.single('image'), validateImage, BannerController.create_banner);
router.get("/banner/:item_id", BannerController.get_banner);
router.put("/banner/:item_id", upload.single('image'), BannerController.update_banner);
router.delete("/banner/:item_id", BannerController.delete_banner);

// Admin Auth routes
router.post("/register", AuthController.register_admin);
router.post('/login', AuthController.login_admin);
router.put('/update_profile', ValidateRequest, AuthController.update_profile);
router.put('/logout', ValidateRequest, AuthController.Logout);


// Category routes
router.get("/category", CategoryController.get_categories);
router.post('/category', upload.single('image'), validateImage, CategoryController.create_category);
router.get("/category/:item_id", CategoryController.get_category);
router.put("/category/:item_id", upload.single('image'), CategoryController.update_category);
router.delete("/category/:item_id", CategoryController.delete_category);

module.exports = router;
