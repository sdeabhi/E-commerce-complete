"use strict";

const _ = require("lodash");
const BannerService = require("../../services/Admin/BannerServices.js");
const { Response, Validation, Media } = require("../../utils/helpers/index.js");
const { uploadFileToS3, updateImageOnS3 } = require("../../middleware/multer.js");

const exportFuns = {};

/**
 * @api {get} /api/admin/banners Banner - Listing
 * @apiGroup Admin-Banners
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
 *    {
 *        "Content-Type": "multipart/form-data"
 *    }
 *
 * @apiParam {String} keyword Search Keyword (Optional)
 * @apiParam {String} page No of the page (Optional)
 * @apiParam {String} limit Number of items per page (Optional)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "SUCCESS",
 *        "data": {
 *            "docs": [
 *                {
 *                    "_id": "602258549e8981216da10274",
 *                    "title": "Special Promotion",
 *                    "imageUrl": "https://example.com/promotion.jpg",
 *                    "altText": "Special Promotion Banner",
 *                    "description": "Check out our special promotion!",
 *                    "linkType": "Product",
 *                    "linkUrl": "/product/123",
 *                    "targetPage": "ProductPage",
 *                    "isActive": true,
 *                    "displayOrder": 1,
 *                    "startDate": "2024-11-01T00:00:00Z",
 *                    "endDate": "2024-11-30T23:59:59Z",
 *                    "displayFrequency": "Always",
 *                    "clicks": 0,
 *                    "position": "Top",
 *                    "backgroundColor": "#ffcc00",
 *                    "textColor": "#000000",
 *                    "createdAt": "2024-11-01T00:00:00Z",
 *                    "updatedAt": "2024-11-01T00:00:00Z"
 *                }
 *            ],
 *            "totalDocs": 1,
 *            "limit": 10,
 *            "totalPages": 1,
 *            "page": 1,
 *            "pagingCounter": 1,
 *            "hasPrevPage": false,
 *            "hasNextPage": false,
 *            "prevPage": null,
 *            "nextPage": null
 *        }
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Error
 *    {
 *        "message": "Error occurred.",
 *        "data": {}
 *    }
 */

exportFuns.get_banners = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";
    const page = parseInt(req.query.page, 10) || 1;
    const limit = [10, 20, 50].includes(parseInt(req.query.limit, 10))
      ? parseInt(req.query.limit, 10)
      : 10;

    const findPattern = { isActive: true };

    if (keyword) {
      findPattern["$or"] = [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
        { tags: { $regex: keyword, $options: "i" } },
      ];
    }

    const selectPattern =
      "title imageUrl altText description linkType linkUrl targetPage isActive displayOrder startDate endDate displayFrequency clicks position backgroundColor textColor createdAt updatedAt";
    const sortPattern = { createdAt: -1, displayOrder: 1 };

    const paginatedData = await BannerService.getPaginatedData(
      findPattern,
      selectPattern,
      sortPattern,
      page,
      limit
    );

    return Response.send(req, res, 200, "SUCCESS", paginatedData);
  } catch (err) {
    console.error("Error Occurred:", err);
    const resMsg =
      err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
    return Response.send(req, res, err.statusCode || 500, resMsg);
  }
};

/**
 * @api {post} /api/admin/banners Banner - Create
 * @apiGroup Admin-Banners
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
 *    {
 *        "Content-Type": "multipart/form-data"
 *    }
 *
 * @apiParam {String} title Title of the banner (e.g., "Summer Sale Banner")
 * @apiParam {String} imageUrl URL of the banner image (e.g., "http://example.com/banner.jpg")
 * @apiParam {String} [altText] Alt text for the image (e.g., "Banner for summer sale")
 * @apiParam {String} [description] Description of the banner (e.g., "Save up to 50% off on all items!")
 * @apiParam {String="Product","Category","External","None"} [linkType="None"] Type of link associated with the banner
 * @apiParam {String} [linkUrl] URL for the banner's link (if `linkType` is set to "Product", "Category", or "External")
 * @apiParam {String="Home","CategoryPage","ProductPage","PromotionsPage"} [targetPage] Target page for the banner
 * @apiParam {Boolean} [isActive=true] Status of the banner (true for active, false for inactive)
 * @apiParam {Number} [displayOrder] Display order for the banner (optional)
 * @apiParam {Date} [startDate] Start date for the banner (optional)
 * @apiParam {Date} [endDate] End date for the banner (optional)
 * @apiParam {String="Always","OncePerSession","Daily","Weekly"} [displayFrequency="Always"] Frequency of the banner display
 * @apiParam {String="Top","Middle","Bottom","Sidebar"} [position="Top"] Position of the banner on the page
 * @apiParam {String} [backgroundColor] Background color of the banner
 * @apiParam {String} [textColor] Text color of the banner
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "Banner has been created successfully.",
 *        "data": {
 *            "_id": "602258549e8981216da10274",
 *            "title": "Summer Sale Banner",
 *            "imageUrl": "http://example.com/banner.jpg",
 *            "altText": "Banner for summer sale",
 *            "description": "Save up to 50% off on all items!",
 *            "linkType": "None",
 *            "isActive": true,
 *            "displayOrder": 1,
 *            "startDate": "2024-11-17T00:00:00.000Z",
 *            "endDate": "2024-12-17T00:00:00.000Z",
 *            "displayFrequency": "Always",
 *            "position": "Top",
 *            "backgroundColor": "#FF5733",
 *            "textColor": "#FFFFFF"
 *        }
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Error
 *    {
 *        "message": "Error message describing the issue.",
 *        "data": {}
 *    }
 */

exportFuns.create_banner = async (req, res) => {
  try {
    const {
      title,
      altText,
      description,
      linkType = "None",
      linkUrl,
      targetPage,
      isActive = true,
      displayOrder,
      startDate,
      endDate,
      displayFrequency = "Always",
    } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "No image file uploaded." });
    }

    // Upload to S3
    const imageUrl = await uploadFileToS3(req.file);

    // Prepare banner data
    const bannerData = {
      title,
      image: imageUrl,
      altText,
      description,
      linkType,
      linkUrl,
      targetPage,
      isActive,
      displayOrder,
      startDate,
      endDate,
      displayFrequency,
      clicks: 0,
    };

    // Save to database (via BannerService)
    await BannerService.create(bannerData);

    res.status(201).json({ message: "Banner created successfully.", data: bannerData });
  } catch (err) {
    console.error("Error creating banner:", err);
    res.status(500).json({ message: err.message });
  }
};


/**
 * @api {get} /api/admin/banner/:item_id Get Banner - Get Single
 * @apiGroup Admin-Banners
 *
 * @apiHeaderExample {json} Header-Example
 *    {
 *        "Content-Type": "application/json"
 *    }
 *
 * @apiParam {String} item_id ID of the Banner to retrieve (passed as a route parameter)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "SUCCESS",
 *        "data": {
 *            "_id": "602258549e8981216da10274",
 *            "title": "Summer Sale Banner",
 *            "imageUrl": "http://example.com/banner.jpg",
 *            "altText": "Banner for summer sale",
 *            "description": "Save up to 50% off on all items!",
 *            "linkType": "Product",
 *            "linkUrl": "http://example.com/product/12345",
 *            "targetPage": "ProductPage",
 *            "isActive": true,
 *            "displayOrder": 1,
 *            "startDate": "2024-11-17T00:00:00.000Z",
 *            "endDate": "2024-12-17T00:00:00.000Z",
 *            "displayFrequency": "Always"
 *        }
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Error
 *    {
 *        "message": "INVALID_FAQ_REQUEST",
 *        "data": {}
 *    }
 */

exportFuns.get_banner = async (req, res) => {
  try {
    const item_id = req.params.item_id;

    // Validate item_id
    if (!item_id) {
      return Response.send(req, res, 400, "BANNER_INVALID_REQUEST");
    }

    const findPattern = { _id: item_id, is_deleted: 0 };
    const selectPattern =
      "title imageUrl altText description linkType linkUrl targetPage isActive displayOrder startDate endDate displayFrequency";

    const itemData = await BannerService.findOne(findPattern, selectPattern);

    if (!itemData) {
      return Response.send(req, res, 400, "BANNER_INVALID_REQUEST");
    }
    return Response.send(req, res, 200, "SUCCESS", itemData);
  } catch (err) {
    const resMsg = err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
    return Response.send(req, res, 500, resMsg);
  }
};

/**
 * @api {put} /api/admin/banners/:item_id Update Banner
 * @apiGroup Admin-Banners
 * @apiDescription Updates an existing Banner by its ID.
 *
 * @apiHeader {String} Content-Type multipart/form-data
 *
 * @apiParam {String} item_id The unique identifier of the Banner to be updated (passed in the URL as a path parameter).
 *
 * @apiBody {String} [title] The updated title of the Banner.
 * @apiBody {String} [imageUrl] The updated image URL for the Banner.
 * @apiBody {String} [altText] The alt text for the image of the Banner.
 * @apiBody {String} [description] The updated description of the Banner.
 * @apiBody {String} [linkType] The type of link (e.g., internal or external).
 * @apiBody {String} [linkUrl] The URL the Banner should link to.
 * @apiBody {String} [targetPage] The page the link should target (e.g., '_blank' or '_self').
 * @apiBody {Boolean} [isActive=true] The active status of the Banner. Defaults to `true` if not provided.
 * @apiBody {Number} [displayOrder] The order in which the Banner should appear.
 * @apiBody {Date} [startDate] The start date for when the Banner should be displayed.
 * @apiBody {Date} [endDate] The end date for when the Banner should be displayed.
 * @apiBody {String} [displayFrequency] How often the Banner should be shown (e.g., daily, weekly, etc.).
 *
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Object} data The updated Banner details.
 *
 * @apiSuccessExample {json} Success-Example
 * HTTP/1.1 200 OK
 * {
 *     "message": "Banner details have been updated successfully.",
 *     "data": {
 *         "_id": "64eaf12345678901234abcd",
 *         "title": "Updated Banner Title",
 *         "imageUrl": "http://example.com/updated-image.jpg",
 *         "altText": "Updated Alt Text",
 *         "description": "Updated Banner Description",
 *         "linkType": "internal",
 *         "linkUrl": "/updated-link",
 *         "targetPage": "_self",
 *         "isActive": true,
 *         "displayOrder": 1,
 *         "startDate": "2024-11-17T00:00:00Z",
 *         "endDate": "2024-12-17T00:00:00Z",
 *         "displayFrequency": "daily",
 *         "updatedBy": "userId123456789"
 *     }
 * }
 *
 * @apiError {String} message Error message.
 * @apiError {Object} data Additional error details (if available).
 *
 * @apiErrorExample {json} Error-Example
 * HTTP/1.1 400 Bad Request
 * {
 *     "message": "Invalid Banner Request",
 *     "data": {}
 * }
 *
 * @apiErrorExample {json} Error-Example
 * HTTP/1.1 500 Internal Server Error
 * {
 *     "message": "An unexpected error occurred",
 *     "data": {}
 * }
 */

exportFuns.update_banner = async (req, res) => {
  try {
    const item_id = req.params.item_id;

    // Validation: Ensure item_id is provided
    if (!item_id) {
      return Response.send(req, res, 400, "BANNER_INVALID_REQUEST");
    }

    // Extract and validate input fields
    const {
      title,
      altText,
      description,
      linkType,
      linkUrl,
      targetPage,
      isActive,
      displayOrder,
      startDate,
      endDate,
      displayFrequency,
    } = req.body;

    // Find the banner to update
    const findPattern = { _id: item_id, is_deleted: 0 };
    const itemData = await BannerService.findOne(findPattern);

    if (!itemData) {
      return Response.send(req, res, 400, "BANNER_NOT_FOUND");
    }

    // Handle file upload for image update
    let imageUrl = itemData.image;
    if (req.file) {
      // Use updateImageOnS3 to handle the new and old images
      imageUrl = await updateImageOnS3(req.file, itemData.image);
    }
    

    // Define the fields to update
    const updatePattern = {
      ...(title && { title }),
      ...(imageUrl && { image: imageUrl }), // Use "image" to match the field name in the create API
      ...(altText && { altText }),
      ...(description && { description }),
      ...(linkType && { linkType }),
      ...(linkUrl && { linkUrl }),
      ...(targetPage && { targetPage }),
      ...(isActive !== undefined && { isActive }), // Update isActive if provided
      ...(displayOrder !== undefined && { displayOrder }), // Update displayOrder if provided
      ...(startDate && { startDate }),
      ...(endDate && { endDate }),
      ...(displayFrequency && { displayFrequency }),
    };
    // Perform the update
    const updatedRes = await BannerService.findOneAndUpdate(
      findPattern,
      updatePattern,
      { new: true } // Return the updated document
    );

    // Respond with success
    return Response.send(req, res, 200, "BANNER_UPDATE_SUCCESS", updatedRes);
  } catch (err) {
    // Handle errors
    const resMsg = err.message || "An unexpected error occurred.";
    return Response.send(req, res, 500, resMsg);
  }
};




/**
 * @api {delete} /api/admin/banners/:item_id Banner - Delete
 * @apiGroup Admin-Banners
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
    {
        "Content-Type": "multipart/form-data"
    }
 *
 * @apiSuccessExample {json} Success-Example
    HTTP/1.1 200 OK
    {
        "message": "Banner has been deleted successfully.",
        "data": {}
    }
 *
 * @apiErrorExample {json} Error-Example
    HTTP/1.1 400 Error
    {
        "message": "Invalid Banner Request",
        "data": {}
    }
 */
exportFuns.delete_banner = async (req, res) => {
  try {
    const item_id = req.params.item_id;

    // Validate if `item_id` is provided
    if (!item_id) {
      return Response.send(req, res, 400, "BANNER_ID_IS_REQUIRED");
    }

    // Define the search pattern to find the Banner
    const findPattern = { _id: item_id };

    // Fetch the Banner from the database
    const itemData = await BannerService.findOne(findPattern);

    if (!itemData) {
      // If the Banner does not exist, send an error response
      return Response.send(req, res, 400, "BANNER_INVALID_REQUEST");
    }

    // Define the delete pattern
    const deletePattern = { _id: item_id };

    // Mark the Banner as deleted (soft delete approach)
    const deleteResponse = await BannerService.deleteOne(deletePattern);

    // Check if the deletion was successful
    if (!deleteResponse) {
      return Response.send(req, res, 500, "ERROR_DELETING_BANNER");
    }

    // Send success response
    return Response.send(req, res, 200, "BANNER_DELETE_SUCCESS");
  } catch (err) {
    // Handle unexpected errors
    const resMsg =
      err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
    return Response.send(req, res, 500, resMsg);
  }
};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;
