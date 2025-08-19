"use strict";

const BannerSchema  = require("../../model/BannerSchema");
const { Media } = require("../../utils/helpers/Media");

const UPLOAD_FOLDER_PATH = "public/uploads/banners/";

const exportFuns = {};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

exportFuns.create = async (createPattern) => {
    try {
        const createRes = await BannerSchema.create(createPattern);
        return createRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.updateOne = async (findPattern, updatePattern) => {
    try {
        const updateRes = await BannerSchema.updateOne(findPattern, updatePattern);
        return updateRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.findOneAndUpdate = async (findPattern, updatePattern) => {
    const options = { new: true, runValidators: true };
    try {
        const updatedData = await BannerSchema.findOneAndUpdate(findPattern, updatePattern, options);
        return updatedData;
    } catch (err) {
        throw err;
    }
};

exportFuns.findOne = async (findPattern) => {
    try {
        const resultData = await BannerSchema.findOne(findPattern);
        return resultData;
    } catch (err) {
        throw err;
    }
};

exportFuns.deleteOne = async (deletePattern) => {
    try {
        const deleteRes = await BannerSchema.deleteOne(deletePattern);
        return deleteRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.countDocuments = async (findPattern) => {
    try {
        const count = await BannerSchema.countDocuments(findPattern);
        return count;
    } catch (err) {
        throw err;
    }
};

// exportFuns.getPaginatedData = async (findPattern, sortPattern, page_no, limit) => {
//     const options = {
//         sort: sortPattern,
//         page: page_no,
//         limit: limit,
//     };

//     try {
//         const paginatedData = await BannerSchema.paginate(findPattern, options);
//         return paginatedData;
//     } catch (err) {
//         throw err;
//     }
// };


exportFuns.getPaginatedData = async function (findPattern, selectPattern = "", sortPattern = {}, page, limit) {
    try {
        const options = {
            select: selectPattern,
            sort: sortPattern,
            page: page,
            limit: limit
        };
        return await BannerSchema.paginate(findPattern, options);
    } catch (err) {
        throw err;
    }
};

exportFuns.getAggregatePaginatedData = async (queryPattern, sortPattern, page_no, limit) => {
    const query = BannerSchema.aggregate(queryPattern);
    const options = {
        sort: sortPattern,
        page: page_no,
        limit: limit,
    };

    try {
        const resultData = await BannerSchema.aggregatePaginate(query, options);
        return resultData;
    } catch (err) {
        throw err;
    }
};

exportFuns.aggregateFindOne = async (queryPattern, sortPattern) => {
    const query = BannerSchema.aggregate(queryPattern);
    const options = {
        sort: sortPattern,
        page: 1,
        limit: 1,
    };

    try {
        const resultData = await BannerSchema.aggregatePaginate(query, options);
        return resultData.docs.length > 0 ? resultData.docs[0] : null;
    } catch (err) {
        throw err;
    }
};

exportFuns.updateImage = async (itemData, imageData, deleteExiting = true) => {
    if (imageData) {
        const destination = `${UPLOAD_FOLDER_PATH}${itemData._id}`;
        await Media.createDirectory(destination);

        // Upload file
        const fileName = await Media.uploadFile(imageData, destination);

        // Create thumbnail
        const filePath = `${destination}/${fileName}`;
        const thumbPath = `${destination}/thumb_${fileName}`;
        await Media.createThumbnail(filePath, thumbPath, 200, 200);

        // Delete existing files if needed
        if (deleteExiting && itemData.user_image !== "") {
            await Media.deleteFile(`${destination}/${itemData.user_image}`);
            await Media.deleteFile(`${destination}/thumb_${itemData.user_image}`);
        }

        return fileName;
    } else {
        return itemData.user_image;
    }
};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;
