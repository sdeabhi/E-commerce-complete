"use strict";

const _ = require("lodash");
const CategoryService = require("../../services/Admin/CategoryServices.js");
const { Response, Validation, Media } = require("../../utils/helpers/index.js");
const {
  uploadFileToS3,
  updateImageOnS3,
} = require("../../middleware/multer.js");
const { default: mongoose } = require("mongoose");

const exportFuns = {};

/**
 * @api {get} /api/admin/categories Category - Listing
 * @apiGroup Admin-Categories
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
 *    {
 *        "Content-Type": "multipart/form-data"
 *    }
 *
 * @apiParam {String} page No of the page (Optional, default: 1)
 * @apiParam {String} limit Number of items per page (Optional, default: 10)
 * @apiParam {String} sort Sort field (Optional, default: "createdAt")
 * @apiParam {String="asc","desc"} order Sort order (Optional, default: "desc")
 * @apiParam {String} search Search keyword (Optional)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "success": true,
 *        "data": {
 *            "docs": [
 *                {
 *                    "_id": "602258549e8981216da10274",
 *                    "name": "Electronics",
 *                    "description": "All kinds of electronic gadgets",
 *                    "image": "https://example.com/electronics.jpg",
 *                    "parentCategory": null,
 *                    "isActive": true,
 *                    "isFeatured": false,
 *                    "isDeleted": false,
 *                    "cat_id": "E123",
 *                    "sort_no": "01",
 *                    "meta_title": "Electronics Category",
 *                    "meta_keyword": "electronics, gadgets, tech",
 *                    "meta_description": "Browse through our electronics collection",
 *                    "children": ["Subcategory1", "Subcategory2"],
 *                    "createdAt": "2024-01-01T00:00:00Z",
 *                    "updatedAt": "2024-01-01T00:00:00Z"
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
 *    HTTP/1.1 500 Internal Server Error
 *    {
 *        "success": false,
 *        "message": "Error occurred."
 *    }
 */


exportFuns.get_categories = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sort = "createdAt",
      order = "desc",
      search = "",
    } = req.query;
    const findPattern = search
      ? { name: { $regex: search, $options: "i" } }
      : {};
    const sortPattern = { [sort]: order === "asc" ? 1 : -1 };

    const categories = await CategoryService.getPaginatedData(
      findPattern,
      "",
      sortPattern,
      Number(page),
      Number(limit)
    );
    res.status(200).json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

/**
 * @api {post} /api/admin/categories Category - Create
 * @apiGroup Admin-Categories
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
 *    {
 *        "Content-Type": "multipart/form-data"
 *    }
 *
 * @apiParam {String} name Name of the category (e.g., "Electronics")
 * @apiParam {String} description Description of the category (e.g., "All kinds of electronics and gadgets")
 * @apiParam {String} [parentCategory] ID of the parent category (optional, for subcategories)
 * @apiParam {Boolean} [isActive=true] Status of the category (true for active, false for inactive)
 * @apiParam {Boolean} [isFeatured=false] Whether the category is featured (true or false)
 * @apiParam {String} cat_id Unique identifier for the category (e.g., "cat-1234")
 * @apiParam {Number} [sort_no] Sort order for the category (optional)
 * @apiParam {String} [meta_title] Meta title for SEO (optional)
 * @apiParam {String} [meta_keyword] Meta keywords for SEO (optional)
 * @apiParam {String} [meta_description] Meta description for SEO (optional)
 * @apiParam {File} image Image file for the category (must be uploaded as part of the request)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 201 Created
 *    {
 *        "success": true,
 *        "data": {
 *            "_id": "602258549e8981216da10274",
 *            "name": "Electronics",
 *            "description": "All kinds of electronics and gadgets",
 *            "image": "http://example.com/category.jpg",
 *            "parentCategory": null,
 *            "isActive": true,
 *            "isFeatured": false,
 *            "cat_id": "cat-1234",
 *            "sort_no": 1,
 *            "meta_title": "Electronics Category",
 *            "meta_keyword": "electronics, gadgets",
 *            "meta_description": "Explore a wide range of electronics and gadgets."
 *        }
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Bad Request
 *    {
 *        "success": false,
 *        "message": "No image file uploaded."
 *    }
 */

// exportFuns.create_category = async (req, res) => {
//   try {
//     const {
//       name,
//       description,
//       parentCategory,
//       isActive,
//       isFeatured,
//       cat_id,
//       sort_no,
//       meta_title,
//       meta_keyword,
//       meta_description,
//     } = req.body;

//     if (!req.file) {
//         return res.status(400).json({ message: "No image file uploaded." });
//       }
  
//       // Upload to S3
//       const imageUrl = await uploadFileToS3(req.file);

//     const createPattern = {
//       name,
//       description,
//       image: imageUrl,
//       parentCategory,
//       isActive,
//       isFeatured,
//       cat_id,
//       sort_no,
//       meta_title,
//       meta_keyword,
//       meta_description,
//     };

//     console.log("@@@@@@@@@@",createPattern)

//     const category = await CategoryService.create(createPattern);
//     res.status(201).json({ success: true, data: category });
//   } catch (err) {
//     res.status(500).json({ success: false, message: err.message });
//   }
// };

exportFuns.create_category = async (req, res) => {
  try {
    const {
      name,
      description,
      parentCategory,
      isActive = true,
      isFeatured = false,
      cat_id,
      sort_no,
      meta_title,
      meta_keyword,
      meta_description,
    } = req.body;

    // Validate parentCategory if provided
    if (parentCategory && !mongoose.Types.ObjectId.isValid(parentCategory)) {
      return res.status(400).json({ success: false, message: "Invalid parentCategory ID." });
    }

    // if (parentCategory) {
    //   const parent = await Category.findById(parentCategory);
    //   if (!parent) {
    //     return res.status(404).json({ success: false, message: "Parent category not found." });
    //   }
    // }

    // Handle file upload
    if (!req.file) {
      return res.status(400).json({ message: "No image file uploaded." });
    }
    const imageUrl = await uploadFileToS3(req.file);

    // Create the category
    const createPattern = {
      name,
      description,
      image: imageUrl,
      parentCategory,
      isActive,
      isFeatured,
      cat_id,
      sort_no,
      meta_title,
      meta_keyword,
      meta_description,
    };

    const category = await CategoryService.create(createPattern);
    res.status(201).json({ success: true, data: category });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};



/**
 * @api {get} /api/admin/categories/:item_id Get Category - Get Single
 * @apiGroup Admin-Categories
 *
 * @apiHeaderExample {json} Header-Example
 *    {
 *        "Content-Type": "application/json"
 *    }
 *
 * @apiParam {String} item_id ID of the Category to retrieve (passed as a route parameter)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "SUCCESS",
 *        "data": {
 *            "_id": "602258549e8981216da10274",
 *            "name": "Electronics",
 *            "description": "All kinds of electronics and gadgets",
 *            "image": "http://example.com/category.jpg",
 *            "parentCategory": null,
 *            "isActive": true,
 *            "isFeatured": false,
 *            "cat_id": "cat-1234",
 *            "sort_no": 1,
 *            "meta_title": "Electronics Category",
 *            "meta_keyword": "electronics, gadgets",
 *            "meta_description": "Explore a wide range of electronics and gadgets."
 *        }
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Bad Request
 *    {
 *        "message": "CATEGORY_INVALID_REQUEST",
 *        "data": {}
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 500 Internal Server Error
 *    {
 *        "message": "Error message describing the issue.",
 *        "data": {}
 *    }
 */

exportFuns.get_category = async (req, res) => {
  try {
    const item_id = req.params.item_id;

    // Validate item_id
    if (!item_id) {
      return Response.send(req, res, 400, "CATEGORY_INVALID_REQUEST");
    }

    const findPattern = { _id: item_id, is_deleted: 0 };
    // const selectPattern =
    //   "title imageUrl altText description linkType linkUrl targetPage isActive displayOrder startDate endDate displayFrequency";

    const itemData = await CategoryService.findOne(findPattern);

    if (!itemData) {
      return Response.send(req, res, 400, "CATEGORY_INVALID_REQUEST");
    }
    return Response.send(req, res, 200, "SUCCESS", itemData);
  } catch (err) {
    const resMsg =
      err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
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

exportFuns.update_category = async (req, res) => {
  try {
    const item_id = req.params.item_id;

    // Validation: Ensure item_id is provided
    if (!item_id) {
      return res.status(400).json({ success: false, message: "CATEGORY_INVALID_REQUEST" });
    }

    // Extract and validate input fields
    const {
      name,
      description,
      parentCategory,
      isActive,
      isFeatured,
      cat_id,
      sort_no,
      meta_title,
      meta_keyword,
      meta_description,
    } = req.body;

    // Find the category to update
    const findPattern = { _id: item_id, is_deleted: 0 };
    const itemData = await CategoryService.findOne(findPattern);

    if (!itemData) {
      return res.status(404).json({ success: false, message: "CATEGORY_NOT_FOUND" });
    }

    // Handle file upload for image update
    let imageUrl = itemData.image;
    if (req.file) {
      // Use updateImageOnS3 to handle the new and old images
      imageUrl = await updateImageOnS3(req.file, itemData.image);
    }

    // Define the fields to update
    const updatePattern = {
      ...(name && { name }),
      ...(description && { description }),
      ...(parentCategory && { parentCategory }),
      ...(isActive !== undefined && { isActive }), // Update isActive if provided
      ...(isFeatured !== undefined && { isFeatured }), // Update isFeatured if provided
      ...(cat_id && { cat_id }),
      ...(sort_no !== undefined && { sort_no }), // Update sort_no if provided
      ...(meta_title && { meta_title }),
      ...(meta_keyword && { meta_keyword }),
      ...(meta_description && { meta_description }),
      ...(imageUrl && { image: imageUrl }), // Update image if a new one is uploaded
    };

    // Perform the update
    const updatedCategory = await CategoryService.findOneAndUpdate(
      findPattern,
      updatePattern,
      { new: true } // Return the updated document
    );

    // Respond with success
    return res.status(200).json({ success: true, message: "CATEGORY_UPDATE_SUCCESS", data: updatedCategory });
  } catch (err) {
    // Handle errors
    const resMsg = err.message || "An unexpected error occurred.";
    return res.status(500).json({ success: false, message: resMsg });
  }
};


/**
 * @api {delete} /api/admin/categories/:item_id Delete Category - Delete
 * @apiGroup Admin-Categories
 *
 * @apiHeaderExample {json} Header-Example
 *    {
 *        "Content-Type": "application/json"
 *    }
 *
 * @apiParam {String} item_id ID of the Category to delete (passed as a route parameter)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "Category has been deleted successfully.",
 *        "data": {}
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Bad Request
 *    {
 *        "message": "CATEGORY_ID_IS_REQUIRED",
 *        "data": {}
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Bad Request
 *    {
 *        "message": "CATEGORY_INVALID_REQUEST",
 *        "data": {}
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 500 Internal Server Error
 *    {
 *        "message": "ERROR_DELETING_CATEGORY",
 *        "data": {}
 *    }
 */

    exportFuns.delete_category = async (req, res) => {
  try {
    const item_id = req.params.item_id;

    // Validate if `item_id` is provided
    if (!item_id) {
      return Response.send(req, res, 400, "CATEGORY_ID_IS_REQUIRED");
    }

    // Define the search pattern to find the Banner
    const findPattern = { _id: item_id };

    // Fetch the Banner from the database
    const itemData = await CategoryService.findOne(findPattern);

    if (!itemData) {
      // If the Banner does not exist, send an error response
      return Response.send(req, res, 400, "CATEGORY_INVALID_REQUEST");
    }

    // Define the delete pattern
    const deletePattern = { _id: item_id };

    // Mark the Banner as deleted (soft delete approach)
    const deleteResponse = await CategoryService.deleteOne(deletePattern);

    // Check if the deletion was successful
    if (!deleteResponse) {
      return Response.send(req, res, 500, "ERROR_DELETING_CATEGORY");
    }

    // Send success response
    return Response.send(req, res, 200, "CATEGORY_DELETE_SUCCESS");
  } catch (err) {
    // Handle unexpected errors
    const resMsg =
      err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
    return Response.send(req, res, 500, resMsg);
  }
};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;
