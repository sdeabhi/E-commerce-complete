"use strict";

const CategorySchema  = require("../../model/CategorySchema")

const exportFuns = {};

//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

exportFuns.create = async (createPattern) => {
    try {
        const createRes = await CategorySchema.create(createPattern);
        return createRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.updateOne = async (findPattern, updatePattern) => {
    try {
        const updateRes = await CategorySchema.updateOne(findPattern, updatePattern);
        return updateRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.findOneAndUpdate = async (findPattern, updatePattern) => {
    const options = { new: true, runValidators: true };
    try {
        const updatedData = await CategorySchema.findOneAndUpdate(findPattern, updatePattern, options);
        return updatedData;
    } catch (err) {
        throw err;
    }
};

exportFuns.findOne = async (findPattern) => {
    try {
        const resultData = await CategorySchema.findOne(findPattern);
        return resultData;
    } catch (err) {
        throw err;
    }
};

exportFuns.deleteOne = async (deletePattern) => {
    try {
        const deleteRes = await CategorySchema.deleteOne(deletePattern);
        return deleteRes;
    } catch (err) {
        throw err;
    }
};

exportFuns.countDocuments = async (findPattern) => {
    try {
        const count = await CategorySchema.countDocuments(findPattern);
        return count;
    } catch (err) {
        throw err;
    }
};


exportFuns.getPaginatedData = async function (findPattern, selectPattern = "", sortPattern = {}, page, limit) {
    try {
        const options = {
            select: selectPattern,
            sort: sortPattern,
            page: page,
            limit: limit
        };
        return await CategorySchema.paginate(findPattern, options);
    } catch (err) {
        throw err;
    }
};

exportFuns.getAggregatePaginatedData = async (queryPattern, sortPattern, page_no, limit) => {
    const query = CategorySchema.aggregate(queryPattern);
    const options = {
        sort: sortPattern,
        page: page_no,
        limit: limit,
    };

    try {
        const resultData = await CategorySchema.aggregatePaginate(query, options);
        return resultData;
    } catch (err) {
        throw err;
    }
};

exportFuns.aggregateFindOne = async (queryPattern, sortPattern) => {
    const query = CategorySchema.aggregate(queryPattern);
    const options = {
        sort: sortPattern,
        page: 1,
        limit: 1,
    };

    try {
        const resultData = await CategorySchema.aggregatePaginate(query, options);
        return resultData.docs.length > 0 ? resultData.docs[0] : null;
    } catch (err) {
        throw err;
    }
};



//++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;
