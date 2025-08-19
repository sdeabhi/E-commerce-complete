"use strict";

const AdminSchema  = require("../../model/AdminSchema");

const exportFuns = {};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

exportFuns.create = async (createPattern) => {
    try {
        const createRes = await AdminSchema.create(createPattern);
        return createRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.updateOne = async (findPattern, updatePattern) => {
    try {
        const updateRes = await AdminSchema.updateOne(findPattern, updatePattern);
        return updateRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.findOneAndUpdate = async (findPattern, updatePattern) => {
    const options = { new: true, runValidators: true };
    try {
        const updatedData = await AdminSchema.findOneAndUpdate(findPattern, updatePattern, options);
        return updatedData;
    } catch (err) {
        throw err;
    }
};

exportFuns.findOne = async (findPattern) => {
    try {
        const resultData = await AdminSchema.findOne(findPattern);
        return resultData;
    } catch (err) {
        throw err;
    }
};

exportFuns.deleteOne = async (deletePattern) => {
    try {
        const deleteRes = await AdminSchema.deleteOne(deletePattern);
        return deleteRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.countDocuments = async (findPattern) => {
    try {
        const count = await AdminSchema.countDocuments(findPattern);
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
//         const paginatedData = await AdminSchema.paginate(findPattern, options);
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
        return await AdminSchema.paginate(findPattern, options);
    } catch (err) {
        throw err;
    }
};

exportFuns.getAggregatePaginatedData = async (queryPattern, sortPattern, page_no, limit) => {
    const query = AdminSchema.aggregate(queryPattern);
    const options = {
        sort: sortPattern,
        page: page_no,
        limit: limit,
    };

    try {
        const resultData = await AdminSchema.aggregatePaginate(query, options);
        return resultData;
    } catch (err) {
        throw err;
    }
};

exportFuns.aggregateFindOne = async (queryPattern, sortPattern) => {
    const query = AdminSchema.aggregate(queryPattern);
    const options = {
        sort: sortPattern,
        page: 1,
        limit: 1,
    };

    try {
        const resultData = await AdminSchema.aggregatePaginate(query, options);
        return resultData.docs.length > 0 ? resultData.docs[0] : null;
    } catch (err) {
        throw err;
    }
};



//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;
