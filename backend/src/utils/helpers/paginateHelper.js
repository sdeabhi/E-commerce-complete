const mongoose = require("mongoose");


var exportFuns = {};


const paginate = async (model, query = {}, options = {}, isAggregate = false) => {
    try {
        const defaultOptions = {
            page: options.page || 1,
            limit: options.limit || 10,
            sort: options.sort || { createdAt: -1 },
            select: options.select || "",
        };

        // Use aggregate pagination if isAggregate is true
        if (isAggregate) {
            const aggregateQuery = model.aggregate(query);
            return await model.aggregatePaginate(aggregateQuery, defaultOptions);
        }

        // Use simple pagination
        return await model.paginate(query, defaultOptions);
    } catch (error) {
        throw new Error(error.message);
    }
};

module.exports = paginate;
