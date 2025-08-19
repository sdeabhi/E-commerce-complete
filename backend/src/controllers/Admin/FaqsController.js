"use strict";

const _ = require("lodash");
const config = require("../../config/db.js");
const  FaqsService  = require("../../services/Admin/FaqsServices.js");
const { Response, Validation } = require("../../utils/helpers/index.js");

const exportFuns = {};

/**
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "SUCCESS",
 *        "data": {
 *            "docs": [
 *                {
 *                    "isActive": true,
 *                    "_id": "602258549e8981216da10274",
 *                    "question": "What is the refund policy?",
 *                    "answer": "Refunds are processed within 5-7 business days.",
 *                    "category": "Policies",
 *                    "tags": ["refund", "policy"],
 *                    "displayOrder": 3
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
 */

exportFuns.get_faqs = async (req, res) => {
    try {
        const keyword = req.query.keyword || "";
        const page = parseInt(req.query.page, 10) || 1;
        const limit = [10, 20, 50].includes(parseInt(req.query.limit, 10)) ? parseInt(req.query.limit, 10) : 10;

        const findPattern = { isActive: true };

        if (keyword) {
            findPattern["$or"] = [
                { "question": { $regex: keyword, $options: "i" } },
                { "answer": { $regex: keyword, $options: "i" } },
                { "tags": { $regex: keyword, $options: "i" } }
            ];
        }

        const selectPattern = "question answer category displayOrder isActive tags";
        const sortPattern = { createdAt: -1, displayOrder: 1 };

        const paginatedData = await FaqsService.getPaginatedData(findPattern, selectPattern, sortPattern, page, limit);

        return Response.send(req, res, 200, "SUCCESS", paginatedData);

    } catch (err) {
        console.error("Error Occurred:", err);
        const resMsg = err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
        return Response.send(req, res, err.statusCode || 500, resMsg);
    }
};



/**
 * @api {post} /api/admin/faqs FAQ - Create
 * @apiGroup Admin-FAQs
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
 *    {
 *        "Content-Type": "multipart/form-data"
 *    }
 *
 * @apiParam {String} question Question in English (e.g., "What is the refund policy?")
 * @apiParam {String} answer Answer in English (e.g., "Refunds are processed within 5-7 business days.")
 * @apiParam {String} [category] Category of the FAQ (e.g., "Policies")
 * @apiParam {Array} [tags] Tags related to the FAQ (e.g., ["refund", "policy"])
 * @apiParam {Boolean} [isActive=true] Status of the FAQ (true for active, false for inactive)
 * @apiParam {Number} [displayOrder] Display order for the FAQ (optional)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "FAQ has been created successfully.",
 *        "data": {
 *            "_id": "602258549e8981216da10274",
 *            "question": "What is the refund policy?",
 *            "answer": "Refunds are processed within 5-7 business days.",
 *            "category": "Policies",
 *            "tags": ["refund", "policy"],
 *            "isActive": true,
 *            "displayOrder": 3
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

exportFuns.create_faq = async (req, res) => {
    try {
        // Parsing question and answer from request body (if they exist)
        const question = req.body.question || null;
        const answer = req.body.answer || null;
        const category = req.body.category || null;  // optional category
        const isActive = req.body.isActive || true;  // optional category
        const displayOrder = req.body.displayOrder || null;  // optional category
        const tags = req.body.tags || [];  // optional tags
        // const user_type = req.body.user_type || "";  // optional user_type
        // const createdBy = req.headers.login_user_id || null;  // Assuming login_user_id comes from the request headers

        // Defining the pattern for the new FAQ
        const createPattern = {
            question: question,
            answer: answer,
            category: category,
            tags: tags,
            // user_type: user_type,
            isActive: isActive,  // Assuming 'true' means active status (mapped to isActive)
            displayOrder: displayOrder
            // createdBy: createdBy,
            // updatedBy: createdBy, // Assuming the same user is updating the FAQ initially
        };

        // Calling the FaqsService to create the FAQ
        const createRes = await FaqsService.create(createPattern);

        // Sending success response after FAQ is created
        return Response.send(req, res, 200, "FAQ_CREATE_SUCCESS");

    } catch (err) {
        // If Validation has a method getErrorMessage
        const resMsg = Validation.getErrorMessage ? Validation.getErrorMessage(err) : err.message;
        return Response.send(req, res, 400, resMsg);
    }
};




/**
 * @api {get} /api/admin/faqs/:item_id FAQ - Get Single
 * @apiGroup Admin-FAQs
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
 *    {
 *        "Content-Type": "multipart/form-data"
 *    }
 *
 * @apiParam {String} item_id ID of the FAQ to retrieve (passed as a route parameter)
 *
 * @apiSuccessExample {json} Success-Example
 *    HTTP/1.1 200 OK
 *    {
 *        "message": "SUCCESS",
 *        "data": {
 *            "_id": "602258549e8981216da10274",
 *            "question": "Where shall I drop off my clothes?",
 *            "answer": "Please drop them off at our nearest location.",
 *            "category": "Policies",
 *            "tags": ["clothes", "drop-off", "locations"],
 *            "isActive": true,
 *            "displayOrder": 2
 *        }
 *    }
 *
 * @apiErrorExample {json} Error-Example
 *    HTTP/1.1 400 Error
 *    {
 *        "message": "Invalid FAQ Request",
 *        "data": {}
 *    }
 */

exportFuns.get_faq = async (req, res) => {
    try {
        const item_id = req.params.item_id;

        // Validate item_id
        if (!item_id) {
            return Response.send(req, res, 400, "INVALID_FAQ_REQUEST");
        }

        const findPattern = { _id: item_id, is_deleted: 0 };
        const selectPattern = "question answer category displayOrder isActive tags";

        const itemData = await FaqsService.findOne(findPattern, selectPattern);

        if (!itemData) {
            return Response.send(req, res, 400, "INVALID_FAQ_REQUEST");
        }
        return Response.send(req, res, 200, "SUCCESS", itemData);
    } catch (err) {
        const resMsg = err instanceof Validation ? Validation.getErrorMessage(err) : err.message;
        return Response.send(req, res, 500, resMsg);
    }
};


/**
 * @api {put} /api/admin/faqs/:item_id FAQ - Update
 * @apiGroup Admin-FAQs
 * @apiDescription Updates an existing FAQ by its ID.
 *
 * @apiHeader {String} Content-Type multipart/form-data
 *
 * @apiParam {String} item_id The unique identifier of the FAQ to be updated (passed in the URL as a path parameter).
 *
 * @apiBody {String} [question] The updated question for the FAQ.
 * @apiBody {String} [answer] The updated answer for the FAQ.
 * @apiBody {String} [category] The updated category for the FAQ.
 * @apiBody {Array} [tags] An array of tags associated with the FAQ.
 * @apiBody {Boolean} [isActive=true] The active status of the FAQ. Defaults to `true` if not provided.
 * @apiBody {Number} [displayOrder] The order in which the FAQ should appear.
 *
 * @apiSuccess {String} message Success message.
 * @apiSuccess {Object} data The updated FAQ details.
 *
 * @apiSuccessExample {json} Success-Example
 * HTTP/1.1 200 OK
 * {
 *     "message": "FAQ details have been updated successfully.",
 *     "data": {
 *         "_id": "64eaf12345678901234abcd",
 *         "question": "Updated question here",
 *         "answer": "Updated answer here",
 *         "category": "Updated category here",
 *         "tags": ["tag1", "tag2"],
 *         "isActive": true,
 *         "displayOrder": 5,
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
 *     "message": "Invalid FAQ Request",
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

exportFuns.update_faq = async (req, res) => {
    try {
        // const login_user_id = req.headers.login_user_id || null;
        const item_id = req.params.item_id;

        // Validation: Ensure item_id is provided
        if (!item_id) {
            return Response.send(req, res, 400, "INVALID_FAQ_REQUEST");
        }

        // Extract and validate input fields
        const {
            question,
            answer,
            category,
            tags = [],
            isActive,
            displayOrder,
        } = req.body;

        // Find the FAQ to update
        const findPattern = { _id: item_id, is_deleted: 0 };
        const itemData = await FaqsService.findOne(findPattern);

        if (!itemData) {
            return Response.send(req, res, 400, "INVALID_FAQ_REQUEST");
        }

        // Define the fields to update
        const updatePattern = {
            ...(question && { question }),
            ...(answer && { answer }),
            ...(category && { category }),
            ...(tags.length && { tags }), // Update tags if provided and not empty
            ...(isActive !== undefined && { isActive }), // Update isActive if provided
            ...(displayOrder !== undefined && { displayOrder }), // Update displayOrder if provided
            // updatedBy: login_user_id, // Assuming this field exists for tracking updates
        };

        // Perform the update
        const updatedRes = await FaqsService.findOneAndUpdate(findPattern, updatePattern, { new: true });

        // Respond with success
        return Response.send(req, res, 200, "FAQ_UPDATE_SUCCESS", updatedRes);
    } catch (err) {
        // Handle errors
        const resMsg = Validation.getErrorMessage ? Validation.getErrorMessage(err) : err.message;
        return Response.send(req, res, 500, resMsg);
    }
};


/**
 * @api {delete} /api/admin/faqs/:item_id FAQ - Delete
 * @apiGroup Admin-FAQs
 *
 * @apiHeaderExample {multipart/form-data} Header-Example
    {
        "Content-Type": "multipart/form-data"
    }
 *
 * @apiSuccessExample {json} Success-Example
    HTTP/1.1 200 OK
    {
        "message": "FAQ has deleted successfully.",
        "data": {}
    }
 *
 * @apiErrorExample {json} Error-Example
    HTTP/1.1 400 Error
    {
        "message": "Invalid FAQ Request",
        "data": {}
    }
*/
exportFuns.delete_faq = async (req, res) => {
    try {
        const item_id = req.params.item_id; // Extract item ID from the request parameters

        // Validate if `item_id` is provided
        if (!item_id) {
            return Response.send(req, res, 400, "FAQ ID is required");
        }

        // Define the search pattern to find the FAQ
        const findPattern = { _id: item_id, is_deleted: 0 };

        // Fetch the FAQ from the database
        const itemData = await FaqsService.findOne(findPattern);

        if (!itemData) {
            // If the FAQ does not exist, send an error response
            return Response.send(req, res, 400, "INVALID_FAQ_REQUEST");
        }

        // Define the delete pattern
        const deletePattern = { _id: item_id };

        // Delete the FAQ from the database
        await FaqsService.deleteOne(deletePattern);

        // Send success response
        return Response.send(req, res, 200, "FAQ_DELETE_SUCCESS");
    } catch (err) {
        // Handle unexpected errors
        const resMsg = Validation.getErrorMessage ? Validation.getErrorMessage(err) : err.message;
        return Response.send(req, res, 500, resMsg);
    }
};


//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;