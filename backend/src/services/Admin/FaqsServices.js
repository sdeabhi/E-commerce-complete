"use strict";

const FaqsSchema = require("../../model/FaqsSchema");

var exportFuns = {};

exportFuns.create = async (createPattern) => {
    try {
        return await FaqsSchema.create(createPattern);
    } catch (err) {
        throw err;
    }
};

exportFuns.updateOne = async (findPattern, updatePattern) => {
    try {
        return await FaqsSchema.updateOne(findPattern, updatePattern);
    } catch (err) {
        throw err;
    }
};

exportFuns.updateMany = async (findPattern, updatePattern) => {
    try {
        return await FaqsSchema.updateMany(findPattern, updatePattern);
    } catch (err) {
        throw err;
    }
};

exportFuns.findOneAndUpdate = async (findPattern, updatePattern) => {
    try {
        return await FaqsSchema.findOneAndUpdate(findPattern, updatePattern, { new: true, runValidators: true });
    } catch (err) {
        throw err;
    }
};

exportFuns.findOne = async (findPattern, selectPattern = "", populatePattern = null) => {
    try {
        const query = FaqsSchema.findOne(findPattern, selectPattern);
        if (populatePattern) query.populate(populatePattern);
        return await query;
    } catch (err) {
        throw err;
    }
};

exportFuns.find = async (findPattern, selectPattern = "", populatePattern = null) => {
    try {
        const query = FaqsSchema.find(findPattern, selectPattern);
        if (populatePattern) query.populate(populatePattern);
        return await query;
    } catch (err) {
        throw err;
    }
};

exportFuns.deleteOne = async (deletePattern) => {
    try {
        return await FaqsSchema.deleteOne(deletePattern);
    } catch (err) {
        throw err;
    }
};

exportFuns.countDocuments = async (findPattern) => {
    try {
        return await FaqsSchema.countDocuments(findPattern);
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
        return await FaqsSchema.paginate(findPattern, options);
    } catch (err) {
        throw err;
    }
};


exportFuns.getAggregatePaginatedData = async (queryPattern, sortPattern, page, limit) => {
    try {
        const query = FaqsSchema.aggregate(queryPattern);
        const options = {
            sort: sortPattern,
            page: parseInt(page, 10) || 1,
            limit: parseInt(limit, 10) || 10
        };
        return await FaqsSchema.aggregatePaginate(query, options);
    } catch (err) {
        throw err;
    }
};

exportFuns.aggregateFindOne = async (queryPattern, sortPattern) => {
    try {
        const query = FaqsSchema.aggregate(queryPattern).sort(sortPattern).limit(1);
        const result = await FaqsSchema.aggregatePaginate(query, { page: 1, limit: 1 });
        return result.docs.length > 0 ? result.docs[0] : null;
    } catch (err) {
        throw err;
    }
};

// ++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++

module.exports = exportFuns;
